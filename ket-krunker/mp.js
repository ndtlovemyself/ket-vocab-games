(function () {
  /* ============================================================================
     KRUNKER.KET — Real-Time Online PvP Multiplayer over WSS MQTT 3.1.1
     - Pure WebSocket (Port 8084/8884): 100% firewall/4G/5G/WiFi/GitHub Pages ready!
     - Auto-failover across EMQX Cloud + HiveMQ Cloud public brokers.
     - Decentralized rooms: NO host-migration drops, instant Public Rooms & Friend Links!
     ============================================================================ */

  const BROKERS = [
    'wss://broker.hivemq.com:8884/mqtt',
    'wss://broker.emqx.io:8084/mqtt'
  ];
  const TOPIC_PREFIX = 'ketv26/krk/';
  const PUBLIC_URL = 'https://ndtlovemyself.github.io/ket-vocab-games/ket-krunker/';
  const COLORS = [0x0EA5E9, 0x22C55E, 0xF97316, 0xA855F7, 0xEC4899, 0xEAB308, 0xEF4444, 0x14B8A6];

  const enc = new TextEncoder();
  const dec = new TextDecoder();

  function cleanCode(raw) {
    return String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  }

  const MAX_REMOTE_PLAYERS = 12;

  function cleanText(v, maxLen) {
    return String(v == null ? '' : v).replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, maxLen || 64);
  }

  function sanitizeWordPacket(w) {
    if (!w || typeof w !== 'object') return null;
    const word = cleanText(w.w, 64);
    if (!word) return null;
    return { w: word, m: cleanText(w.m, 120), e: cleanText(w.e, 240) };
  }

  function genRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      const buf = new Uint8Array(6);
      window.crypto.getRandomValues(buf);
      for (let i = 0; i < buf.length; i++) out += chars[buf[i] % chars.length];
      return out;
    }
    for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function getInviteUrl(code) {
    const c = cleanCode(code) || genRoomCode();
    try {
      const loc = window.location;
      const isPublicHttps = loc.protocol === 'https:' && loc.hostname !== 'localhost' && loc.hostname !== '127.0.0.1';
      const u = new URL(isPublicHttps ? loc.href : PUBLIC_URL);
      u.hash = '';
      u.searchParams.set('room', c);
      return u.toString();
    } catch (_) {
      return `${PUBLIC_URL}?room=${encodeURIComponent(c)}`;
    }
  }

  function copyInvite(code) {
    const c = cleanCode(code) || genRoomCode();
    const url = getInviteUrl(c);
    let copied = false;
    try {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, url.length);
      copied = Boolean(document.execCommand && document.execCommand('copy'));
      document.body.removeChild(ta);
    } catch (_) {}
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    return { code: c, url, copied };
  }

  function readRoomFromUrl() {
    try {
      return cleanCode(new URLSearchParams(window.location.search).get('room') || '');
    } catch (_) {
      return '';
    }
  }

  /* ==================== MINIMAL ZERO-DEP MQTT 3.1.1 OVER WSS ==================== */
  function encodeRemLen(n) {
    const out = [];
    do {
      let b = n % 128;
      n = Math.floor(n / 128);
      if (n > 0) b |= 0x80;
      out.push(b);
    } while (n > 0);
    return out;
  }

  function encodeStr(s) {
    const bytes = enc.encode(s);
    const out = new Uint8Array(2 + bytes.length);
    out[0] = (bytes.length >> 8) & 0xFF;
    out[1] = bytes.length & 0xFF;
    out.set(bytes, 2);
    return out;
  }

  function buildPacket(typeByte, bodyParts) {
    let bodyLen = 0;
    for (const p of bodyParts) bodyLen += p.length;
    const rl = encodeRemLen(bodyLen);
    const pkt = new Uint8Array(1 + rl.length + bodyLen);
    pkt[0] = typeByte;
    for (let i = 0; i < rl.length; i++) pkt[1 + i] = rl[i];
    let off = 1 + rl.length;
    for (const p of bodyParts) { pkt.set(p, off); off += p.length; }
    return pkt;
  }

  function createMqttSocket(clientId, topicFilter, hooks) {
    let ws = null;
    let pingInt = null;
    let closed = false;
    let connected = false;
    let brokerIdx = 0;
    let rx = new Uint8Array(0);
    let pktId = 1;

    function concat(a, b) {
      const out = new Uint8Array(a.length + b.length);
      out.set(a, 0);
      out.set(b, a.length);
      return out;
    }

    function sendRaw(bytes) {
      if (ws && ws.readyState === WebSocket.OPEN) {
        try { ws.send(bytes); } catch (_) {}
      }
    }

    function parseIncoming(chunk) {
      rx = concat(rx, new Uint8Array(chunk));
      while (rx.length >= 2) {
        const b0 = rx[0];
        let mult = 1, remLen = 0, pos = 1, hasMore = false;
        while (pos < rx.length) {
          const byte = rx[pos++];
          remLen += (byte & 0x7F) * mult;
          if ((byte & 0x80) === 0) { hasMore = false; break; }
          hasMore = true;
          mult *= 128;
        }
        if (hasMore || rx.length < pos + remLen) break;

        const body = rx.subarray(pos, pos + remLen);
        rx = rx.subarray(pos + remLen);
        const type = b0 & 0xF0;

        if (type === 0x20) {
          // CONNACK
          if (body.length >= 2 && body[1] === 0) {
            connected = true;
            // Subscribe to room wildcard topic
            const pid = pktId++;
            const sub = buildPacket(0x82, [
              new Uint8Array([(pid >> 8) & 0xFF, pid & 0xFF]),
              encodeStr(topicFilter),
              new Uint8Array([0x00])
            ]);
            sendRaw(sub);
            if (pingInt) clearInterval(pingInt);
            pingInt = setInterval(() => sendRaw(new Uint8Array([0xC0, 0x00])), 24000);
            if (hooks.onOpen) hooks.onOpen();
          } else {
            tryNextBroker('CONNACK rejected');
          }
        } else if (type === 0x30) {
          // PUBLISH
          const qos = (b0 >> 1) & 0x03;
          if (body.length < 2) continue;
          const tLen = (body[0] << 8) | body[1];
          const topic = dec.decode(body.subarray(2, 2 + tLen));
          const pOff = 2 + tLen + (qos > 0 ? 2 : 0);
          const payloadStr = dec.decode(body.subarray(pOff));
          if (hooks.onMessage) hooks.onMessage(topic, payloadStr);
        }
      }
    }

    function tryNextBroker(reason) {
      if (closed) return;
      if (ws) { try { ws.close(); } catch (_) {} ws = null; }
      brokerIdx += 1;
      if (brokerIdx < BROKERS.length) {
        connectBroker();
      } else if (hooks.onError) {
        hooks.onError(reason || 'Không thể kết nối máy chủ PvP Online.');
      }
    }

    function connectBroker() {
      if (closed) return;
      const url = BROKERS[brokerIdx];
      rx = new Uint8Array(0);
      let connTo = setTimeout(() => {
        if (!connected && !closed) tryNextBroker('Hết thời gian kết nối máy chủ PvP.');
      }, 12000);

      try {
        ws = new WebSocket(url, ['mqtt']);
        ws.binaryType = 'arraybuffer';
      } catch (e) {
        clearTimeout(connTo);
        tryNextBroker(e.message);
        return;
      }

      ws.onopen = () => {
        if (closed) { ws.close(); return; }
        const vh = new Uint8Array([0x00, 0x04, 0x4D, 0x51, 0x54, 0x54, 0x04, 0x02, 0x00, 0x3C]);
        sendRaw(buildPacket(0x10, [vh, encodeStr(clientId)]));
      };
      ws.onmessage = (ev) => {
        if (!closed && ev.data instanceof ArrayBuffer) {
          clearTimeout(connTo);
          parseIncoming(ev.data);
        }
      };
      ws.onerror = () => {
        clearTimeout(connTo);
        if (!connected && !closed) tryNextBroker('Lỗi kết nối WebSocket PvP.');
      };
      ws.onclose = () => {
        clearTimeout(connTo);
        if (pingInt) { clearInterval(pingInt); pingInt = null; }
        if (!closed && !connected) tryNextBroker('Mất kết nối máy chủ.');
      };
    }

    connectBroker();

    return {
      publish(topic, obj) {
        if (!connected || closed) return;
        const payload = enc.encode(JSON.stringify(obj));
        sendRaw(buildPacket(0x30, [encodeStr(topic), payload]));
      },
      close() {
        closed = true;
        connected = false;
        if (pingInt) { clearInterval(pingInt); pingInt = null; }
        if (ws) {
          try {
            if (ws.readyState === WebSocket.OPEN) ws.send(new Uint8Array([0xE0, 0x00]));
            ws.close();
          } catch (_) {}
          ws = null;
        }
      }
    };
  }

  /* ==================== KRUNKER.KET PVP ROOM CLIENT ==================== */
  function createClient(callbacks) {
    let sock = null;
    let roomCode = '';
    let myId = '';
    let connected = false;
    let destroyed = false;
    let pruneInt = null;
    let matchTimeLeft = 180;
    let players = new Map();
    let me = null;

    function emit(name, payload) {
      if (callbacks && typeof callbacks[name] === 'function') {
        try { callbacks[name](payload); } catch (e) { console.error('[KNet]', name, e); }
      }
    }

    function colorForId(id) {
      let h = 0;
      for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
      return COLORS[h % COLORS.length];
    }

    function snapshotArray() {
      return Array.from(players.values()).map((p) => ({
        id: p.id,
        name: p.name,
        clsId: p.clsId,
        color: p.color,
        x: p.x,
        y: p.y,
        z: p.z,
        yaw: p.yaw,
        pitch: p.pitch,
        crouch: p.crouch,
        moving: p.moving,
        hp: p.hp,
        maxHp: p.maxHp,
        alive: p.alive,
        kills: p.kills,
        deaths: p.deaths,
        hs: p.hs,
        score: p.score,
        word: p.word
      }));
    }

    function topicState() { return `${TOPIC_PREFIX}${roomCode}/s`; }
    function topicEvt() { return `${TOPIC_PREFIX}${roomCode}/e`; }

    function handleIncoming(topic, raw) {
      if (destroyed) return;
      let msg;
      try { msg = JSON.parse(raw); } catch (_) { return; }
      if (!msg || typeof msg !== 'object') return;
      const now = Date.now();

      if (msg.t === 's') {
        const senderId = cleanText(msg.id, 40);
        if (!senderId || senderId === myId) return;
        const isNew = !players.has(senderId);
        if (isNew && players.size >= MAX_REMOTE_PLAYERS) return;
        const p = players.get(senderId) || {
          id: senderId,
          name: cleanText(msg.n || 'Player', 16) || 'Player',
          color: colorForId(senderId),
          kills: 0, deaths: 0, hs: 0, score: 0
        };
        p.name = cleanText(msg.n || p.name, 16) || p.name;
        p.clsId = cleanText(msg.cls || 'triggerman', 32) || 'triggerman';
        p.x = Number.isFinite(Number(msg.x)) ? Number(msg.x) : 0;
        p.y = Number.isFinite(Number(msg.y)) ? Number(msg.y) : 1.75;
        p.z = Number.isFinite(Number(msg.z)) ? Number(msg.z) : 0;
        p.yaw = Number.isFinite(Number(msg.yaw)) ? Number(msg.yaw) : 0;
        p.pitch = Number.isFinite(Number(msg.p)) ? Number(msg.p) : 0;
        p.crouch = Boolean(msg.cr);
        p.moving = Boolean(msg.mv);
        p.hp = Number.isFinite(Number(msg.hp)) ? Math.max(0, Math.min(500, Number(msg.hp))) : 0;
        p.maxHp = Number.isFinite(Number(msg.mhp)) ? Math.max(50, Math.min(500, Number(msg.mhp))) : 100;
        p.alive = msg.al !== false;
        p.kills = Number.isFinite(Number(msg.k)) ? Math.max(0, Number(msg.k)) : 0;
        p.deaths = Number.isFinite(Number(msg.d)) ? Math.max(0, Number(msg.d)) : 0;
        p.hs = Number.isFinite(Number(msg.hs)) ? Math.max(0, Number(msg.hs)) : 0;
        p.score = Number.isFinite(Number(msg.sc)) ? Math.max(0, Number(msg.sc)) : 0;
        if (msg.w) p.word = sanitizeWordPacket(msg.w);
        p.lastSeen = now;
        players.set(senderId, p);
        if (isNew) {
          emit('onSystemMsg', `🟢 ${p.name} đã vào phòng!`);
        }
        emit('onPlayersUpdate', snapshotArray());
        return;
      }

      if (msg.t === 'join') {
        if (msg.id && msg.id !== myId && sock && me) {
          // Immediately announce ourselves back so new joiner sees us within <100ms!
          publishStateNow();
        }
        return;
      }

      if (msg.t === 'bye') {
        if (msg.id && msg.id !== myId && players.has(msg.id)) {
          const left = players.get(msg.id);
          players.delete(msg.id);
          emit('onSystemMsg', `🔴 ${left.name} đã rời phòng`);
          emit('onPlayersUpdate', snapshotArray());
        }
        return;
      }

      if (msg.t === 'shot') {
        if (msg.from !== myId) {
          emit('onRemoteShot', { fromId: msg.from, p1: msg.p1, p2: msg.p2, col: msg.col });
        }
        return;
      }

      if (msg.t === 'hit') {
        if (msg.to === myId && me && me.alive) {
          const dmg = Math.max(5, Math.min(200, Number(msg.dmg) || 25));
          me.hp = Math.max(0, me.hp - dmg);
          me.lastHurtAt = now;
          emit('onDamaged', {
            victimId: myId,
            attackerId: msg.from,
            attackerName: msg.fromName || 'Player',
            dmg,
            hp: me.hp,
            isHs: Boolean(msg.isHs)
          });
          if (me.hp <= 0) {
            me.alive = false;
            me.deaths += 1;
            const pts = msg.isHs ? 150 : 100;
            const killEvt = {
              t: 'kill',
              killerId: msg.from,
              killerName: msg.fromName || 'Player',
              victimId: myId,
              victimName: me.name,
              gun: msg.gun || 'RIFLE',
              isHs: Boolean(msg.isHs),
              pts,
              word: me.word || null
            };
            if (sock) sock.publish(topicEvt(), killEvt);
            emit('onKill', killEvt);
          }
          publishStateNow();
          emit('onPlayersUpdate', snapshotArray());
        }
        return;
      }

      if (msg.t === 'kill') {
        if (msg.victimId === myId) return; // already handled locally above
        if (msg.killerId === myId && me) {
          me.kills += 1;
          if (msg.isHs) me.hs += 1;
          me.score += Number(msg.pts) || 100;
          publishStateNow();
        }
        const vic = players.get(msg.victimId);
        if (vic) { vic.alive = false; vic.hp = 0; }
        const safeKill = Object.assign({}, msg, {
          killerName: cleanText(msg.killerName || 'Player', 16),
          victimName: cleanText(msg.victimName || 'Player', 16),
          gun: cleanText(msg.gun || 'AR', 28),
          word: sanitizeWordPacket(msg.word)
        });
        emit('onKill', safeKill);
        emit('onPlayersUpdate', snapshotArray());
        return;
      }

      if (msg.t === 'chat') {
        emit('onChat', { name: cleanText(msg.name || 'Player', 16) || 'Player', text: cleanText(msg.text || '', 120) });
      }
    }

    function publishStateNow() {
      if (!sock || !connected || !me) return;
      sock.publish(topicState(), {
        t: 's',
        id: me.id,
        n: me.name,
        cls: me.clsId,
        x: Math.round(me.x * 100) / 100,
        y: Math.round(me.y * 100) / 100,
        z: Math.round(me.z * 100) / 100,
        yaw: Math.round(me.yaw * 1000) / 1000,
        p: Math.round(me.pitch * 1000) / 1000,
        cr: me.crouch ? 1 : 0,
        mv: me.moving ? 1 : 0,
        hp: Math.round(me.hp),
        mhp: me.maxHp,
        al: me.alive,
        k: me.kills,
        d: me.deaths,
        hs: me.hs,
        sc: me.score,
        w: me.word ? { w: me.word.w, m: me.word.m, e: me.word.e } : null
      });
    }

    function joinOrHost(code, meta) {
      disconnect();
      destroyed = false;
      roomCode = cleanCode(code) || genRoomCode();
      myId = 'kk_' + Math.random().toString(36).slice(2, 10);
      matchTimeLeft = 180;

      me = {
        id: myId,
        name: String((meta && meta.name) || 'Player').slice(0, 16),
        clsId: (meta && meta.clsId) || 'triggerman',
        color: colorForId(myId),
        x: 0, y: 1.75, z: 16, yaw: 0, pitch: 0,
        crouch: false, moving: false,
        hp: (meta && meta.maxHp) || 100,
        maxHp: (meta && meta.maxHp) || 100,
        alive: true,
        kills: 0, deaths: 0, hs: 0, score: 0,
        word: (meta && meta.word) || null,
        lastHurtAt: 0,
        lastSeen: Date.now()
      };
      players.clear();
      players.set(myId, me);

      emit('onStatus', `Đang vào phòng PvP ${roomCode}...`);
      sock = createMqttSocket(myId, `${TOPIC_PREFIX}${roomCode}/+`, {
        onOpen() {
          if (destroyed) return;
          connected = true;
          sock.publish(topicEvt(), { t: 'join', id: myId, name: me.name });
          publishStateNow();
          pruneInt = setInterval(() => {
            if (!connected || destroyed) return;
            const now = Date.now();
            // Gentle out-of-combat HP regen for local player
            if (me && me.alive && me.hp < me.maxHp && now - me.lastHurtAt > 4500) {
              me.hp = Math.min(me.maxHp, me.hp + 8);
            }
            let changed = false;
            for (const [id, p] of players.entries()) {
              if (id !== myId && now - (p.lastSeen || 0) > 12000) {
                players.delete(id);
                emit('onSystemMsg', `🔴 ${p.name} đã rời phòng`);
                changed = true;
              }
            }
            if (changed) emit('onPlayersUpdate', snapshotArray());
          }, 1200);

          emit('onConnected', { isHost: true, roomCode, myId, timeLeft: matchTimeLeft });
          emit('onPlayersUpdate', snapshotArray());
        },
        onMessage: handleIncoming,
        onError(msg) {
          emit('onError', msg);
        }
      });
    }

    function sendLocalState(st) {
      if (!connected || destroyed || !me) return;
      me.x = st.x; me.y = st.y; me.z = st.z;
      me.yaw = st.yaw; me.pitch = st.pitch;
      me.crouch = Boolean(st.crouch);
      me.moving = Boolean(st.moving);
      if (st.word) me.word = st.word;
      if (st.clsId) me.clsId = st.clsId;
      if (typeof st.alive === 'boolean' && st.alive && !me.alive) {
        me.alive = true;
        me.hp = me.maxHp;
      }
      me.lastSeen = Date.now();
      publishStateNow();
    }

    function sendShot(p1, p2, col) {
      if (!connected || destroyed || !sock) return;
      sock.publish(topicEvt(), { t: 'shot', from: myId, p1, p2, col });
    }

    function sendHit(targetId, dmg, isHs, gun) {
      if (!connected || destroyed || !sock || !me) return;
      sock.publish(topicEvt(), {
        t: 'hit',
        from: myId,
        fromName: me.name,
        to: targetId,
        dmg,
        isHs: Boolean(isHs),
        gun: gun || 'RIFLE'
      });
    }

    function sendChat(text) {
      if (!connected || destroyed || !sock || !me) return;
      const clean = String(text || '').trim().slice(0, 90);
      if (!clean) return;
      sock.publish(topicEvt(), { t: 'chat', from: myId, name: me.name, text: clean });
    }

    function disconnect() {
      if (sock && connected && myId) {
        try { sock.publish(topicEvt(), { t: 'bye', id: myId }); } catch (_) {}
      }
      destroyed = true;
      connected = false;
      if (pruneInt) { clearInterval(pruneInt); pruneInt = null; }
      if (sock) { sock.close(); sock = null; }
      players.clear();
    }

    return {
      joinOrHost,
      sendLocalState,
      sendShot,
      sendHit,
      sendChat,
      setHostTimer(t) { matchTimeLeft = t; },
      broadcastMatchEnd() {},
      disconnect,
      getState: () => ({ connected, isHost: true, roomCode, myId, players: snapshotArray() })
    };
  }

  window.KNet = { createClient, cleanCode, genRoomCode, getInviteUrl, copyInvite, readRoomFromUrl };
})();

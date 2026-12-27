(function () {
  /* ============================================================================
     KET FIRE — Real-Time Online PvP Multiplayer over WSS MQTT 3.1.1 (Bermuda)
     - Pure WebSocket (Port 8084/8884): works on 100% of WiFi/4G/5G/GitHub Pages!
     - Auto-failover across EMQX Cloud + HiveMQ Cloud public brokers.
     - Decentralized Bermuda rooms: shared Airdrops, Gloo Walls, real Vocab PvP hits!
     ============================================================================ */

  const BROKERS = [
    'wss://broker.hivemq.com:8884/mqtt',
    'wss://broker.emqx.io:8084/mqtt'
  ];
  const TOPIC_PREFIX = 'ketv26/fire/';
  const PUBLIC_URL = 'https://ndtlovemyself.github.io/ket-vocab-games/ket-fire/';
  const COLORS = ['#F59E0B', '#38BDF8', '#22C55E', '#EC4899', '#A855F7', '#F97316', '#14B8A6', '#EAB308'];

  const enc = new TextEncoder();
  const dec = new TextDecoder();

  function cleanCode(raw) {
    return String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  }

  const MAX_REMOTE_PLAYERS = 12;

  function cleanText(v, maxLen) {
    return String(v == null ? '' : v).replace(/[\x00-\x1F\x7F]/g, '').trim().slice(0, maxLen || 64);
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
          if (body.length >= 2 && body[1] === 0) {
            connected = true;
            const pid = pktId++;
            sendRaw(buildPacket(0x82, [
              new Uint8Array([(pid >> 8) & 0xFF, pid & 0xFF]),
              encodeStr(topicFilter),
              new Uint8Array([0x00])
            ]));
            if (pingInt) clearInterval(pingInt);
            pingInt = setInterval(() => sendRaw(new Uint8Array([0xC0, 0x00])), 24000);
            if (hooks.onOpen) hooks.onOpen();
          } else {
            tryNextBroker('CONNACK rejected');
          }
        } else if (type === 0x30) {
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
      if (brokerIdx < BROKERS.length) connectBroker();
      else if (hooks.onError) hooks.onError(reason || 'Không thể kết nối máy chủ PvP.');
    }

    function connectBroker() {
      if (closed) return;
      rx = new Uint8Array(0);
      let connTo = setTimeout(() => {
        if (!connected && !closed) tryNextBroker('Hết thời gian kết nối máy chủ PvP.');
      }, 12000);

      try {
        ws = new WebSocket(BROKERS[brokerIdx], ['mqtt']);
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
        if (!connected && !closed) tryNextBroker('Lỗi WebSocket PvP.');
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

  /* ==================== KET FIRE BERMUDA PVP CLIENT ==================== */
  function createClient(callbacks) {
    let sock = null;
    let roomCode = '';
    let myId = '';
    let connected = false;
    let destroyed = false;
    let pruneInt = null;
    let players = new Map();
    let me = null;
    let worldState = { boR: 860, timeLeft: 180, airdrops: [], gloos: [] };

    function emit(name, payload) {
      if (callbacks && typeof callbacks[name] === 'function') {
        try { callbacks[name](payload); } catch (e) { console.error('[FFNet]', name, e); }
      }
    }

    function colorForId(id) {
      let h = 0;
      for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
      return COLORS[h % COLORS.length];
    }

    function snapshotArray() {
      return Array.from(players.values()).map((p) => ({
        id: p.id, name: p.name, color: p.color,
        x: p.x, y: p.y, angle: p.angle,
        hp: p.hp, maxHp: p.maxHp, armor: p.armor,
        weaponLv: p.weaponLv, alive: p.alive,
        kills: p.kills, deaths: p.deaths, hs: p.hs
      }));
    }

    function topicState() { return `${TOPIC_PREFIX}${roomCode}/s`; }
    function topicEvt() { return `${TOPIC_PREFIX}${roomCode}/e`; }

    function publishStateNow() {
      if (!sock || !connected || !me) return;
      sock.publish(topicState(), {
        t: 's',
        id: me.id, n: me.name,
        x: Math.round(me.x), y: Math.round(me.y),
        a: Math.round(me.angle * 100) / 100,
        hp: Math.round(me.hp), ar: Math.round(me.armor),
        lv: me.weaponLv, al: me.alive,
        k: me.kills, d: me.deaths, hs: me.hs
      });
    }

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
          id: senderId, name: cleanText(msg.n || 'Soldier', 16) || 'Soldier',
          color: colorForId(senderId), maxHp: 200
        };
        p.name = cleanText(msg.n || p.name, 16) || p.name;
        p.x = Number.isFinite(Number(msg.x)) ? Number(msg.x) : 900;
        p.y = Number.isFinite(Number(msg.y)) ? Number(msg.y) : 1070;
        p.angle = Number.isFinite(Number(msg.a)) ? Number(msg.a) : 0;
        p.hp = Number.isFinite(Number(msg.hp)) ? Math.max(0, Math.min(500, Number(msg.hp))) : 0;
        p.armor = Number.isFinite(Number(msg.ar)) ? Math.max(0, Math.min(300, Number(msg.ar))) : 0;
        p.weaponLv = Number.isFinite(Number(msg.lv)) ? Math.max(1, Math.min(10, Number(msg.lv))) : 1;
        p.alive = msg.al !== false;
        p.kills = Number.isFinite(Number(msg.k)) ? Math.max(0, Number(msg.k)) : 0;
        p.deaths = Number.isFinite(Number(msg.d)) ? Math.max(0, Number(msg.d)) : 0;
        p.hs = Number.isFinite(Number(msg.hs)) ? Math.max(0, Number(msg.hs)) : 0;
        p.lastSeen = now;
        players.set(senderId, p);
        if (isNew) emit('onSystemMsg', `🪂 ${p.name} đã nhảy dù xuống đảo Bermuda!`);
        emit('onPlayersUpdate', snapshotArray());
        return;
      }

      if (msg.t === 'join') {
        if (msg.id && msg.id !== myId) publishStateNow();
        return;
      }

      if (msg.t === 'bye') {
        if (msg.id && msg.id !== myId && players.has(msg.id)) {
          const left = players.get(msg.id);
          players.delete(msg.id);
          emit('onSystemMsg', `🔴 ${left.name} đã rời trận`);
          emit('onPlayersUpdate', snapshotArray());
        }
        return;
      }

      if (msg.t === 'hit') {
        if (msg.to === myId && me && me.alive) {
          let dmg = Math.max(10, Math.min(350, Number(msg.dmg) || 75));
          if (me.armor > 0) {
            const abs = Math.min(me.armor, Math.round(dmg * 0.4));
            me.armor -= abs;
            dmg -= abs;
          }
          me.hp = Math.max(0, me.hp - dmg);
          const fx = {
            t: 'hit_fx',
            attackerId: msg.from,
            attackerName: msg.fromName || 'Player',
            victimId: myId,
            victimName: me.name,
            ax: msg.ax || 900, ay: msg.ay || 900,
            vx: me.x, vy: me.y,
            dmg: Math.round(dmg),
            hp: me.hp,
            armor: me.armor,
            isHs: Boolean(msg.isHs),
            weaponName: msg.weaponName || 'MP40'
          };
          if (sock) sock.publish(topicEvt(), fx);
          emit('onHitFx', fx);
          if (me.hp <= 0) {
            me.alive = false;
            me.deaths += 1;
            const killEvt = {
              t: 'kill',
              killerId: msg.from,
              killerName: msg.fromName || 'Player',
              victimId: myId,
              victimName: me.name,
              isHs: Boolean(msg.isHs),
              weaponName: msg.weaponName || 'MP40'
            };
            if (sock) sock.publish(topicEvt(), killEvt);
            emit('onKill', killEvt);
          }
          publishStateNow();
          emit('onPlayersUpdate', snapshotArray());
        }
        return;
      }

      if (msg.t === 'hit_fx') {
        if (msg.victimId !== myId) emit('onHitFx', msg);
        return;
      }

      if (msg.t === 'kill') {
        if (msg.victimId === myId) return;
        if (msg.killerId === myId && me) {
          me.kills += 1;
          if (msg.isHs) me.hs += 1;
          publishStateNow();
        }
        const vic = players.get(msg.victimId);
        if (vic) { vic.alive = false; vic.hp = 0; }
        emit('onKill', msg);
        emit('onPlayersUpdate', snapshotArray());
        return;
      }

      if (msg.t === 'gloo' && msg.from !== myId) {
        emit('onRemoteGloo', msg);
        return;
      }

      if (msg.t === 'drop' && msg.from !== myId) {
        if (worldState.airdrops[msg.idx]) worldState.airdrops[msg.idx].opened = true;
        emit('onAirdropOpened', { idx: msg.idx, byName: msg.byName || 'Player' });
      }
    }

    function joinOrHost(code, meta) {
      disconnect();
      destroyed = false;
      roomCode = cleanCode(code) || genRoomCode();
      const idRand = (window.crypto && typeof window.crypto.getRandomValues === 'function')
        ? Array.from(window.crypto.getRandomValues(new Uint8Array(6))).map(b => b.toString(36)).join('').slice(0, 8)
        : Math.random().toString(36).slice(2, 10);
      myId = 'ff_' + idRand;
      worldState = {
        boR: 860,
        timeLeft: 180,
        airdrops: (meta && meta.airdrops) || [],
        gloos: []
      };
      me = {
        id: myId,
        name: String((meta && meta.name) || 'FirePro').slice(0, 16),
        color: colorForId(myId),
        x: (meta && meta.x) || 900,
        y: (meta && meta.y) || 1070,
        angle: -Math.PI / 2,
        hp: 200, maxHp: 200, armor: 60,
        weaponLv: 1, alive: true,
        kills: 0, deaths: 0, hs: 0,
        lastSeen: Date.now()
      };
      players.clear();
      players.set(myId, me);

      emit('onStatus', `Đang nhảy dù vào phòng Bermuda ${roomCode}...`);
      sock = createMqttSocket(myId, `${TOPIC_PREFIX}${roomCode}/+`, {
        onOpen() {
          if (destroyed) return;
          connected = true;
          sock.publish(topicEvt(), { t: 'join', id: myId, name: me.name });
          publishStateNow();
          pruneInt = setInterval(() => {
            if (!connected || destroyed) return;
            const now = Date.now();
            let changed = false;
            for (const [id, p] of players.entries()) {
              if (id !== myId && now - (p.lastSeen || 0) > 12000) {
                players.delete(id);
                emit('onSystemMsg', `🔴 ${p.name} đã rời trận`);
                changed = true;
              }
            }
            if (changed) emit('onPlayersUpdate', snapshotArray());
          }, 1200);

          emit('onConnected', { isHost: true, roomCode, myId, worldState });
          emit('onPlayersUpdate', snapshotArray());
        },
        onMessage: handleIncoming,
        onError(msg) { emit('onError', msg); }
      });
    }

    function sendLocalState(st) {
      if (!connected || destroyed || !me) return;
      me.x = st.x; me.y = st.y; me.angle = st.angle;
      me.weaponLv = st.weaponLv || me.weaponLv;
      if (typeof st.hp === 'number' && st.hp > me.hp && me.alive) me.hp = Math.min(200, st.hp);
      if (typeof st.armor === 'number' && st.armor > me.armor && me.alive) me.armor = Math.min(100, st.armor);
      if (st.respawn && !me.alive) { me.alive = true; me.hp = 200; me.armor = 60; }
      me.lastSeen = Date.now();
      publishStateNow();
    }

    function sendHit(targetId, dmg, isHs, weaponName) {
      if (!connected || destroyed || !sock || !me) return;
      sock.publish(topicEvt(), {
        t: 'hit',
        from: myId,
        fromName: me.name,
        ax: me.x, ay: me.y,
        to: targetId,
        dmg,
        isHs: Boolean(isHs),
        weaponName: weaponName || 'MP40'
      });
    }

    function sendGloo(x, y, angle) {
      if (!connected || destroyed || !sock) return;
      sock.publish(topicEvt(), { t: 'gloo', from: myId, x, y, angle });
    }

    function sendAirdropOpen(idx) {
      if (!connected || destroyed || !sock || !me) return;
      if (worldState.airdrops[idx]) worldState.airdrops[idx].opened = true;
      sock.publish(topicEvt(), { t: 'drop', from: myId, idx, byName: me.name });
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
      sendHit,
      sendGloo,
      sendAirdropOpen,
      setHostWorld(boR, timeLeft) { worldState.boR = boR; worldState.timeLeft = timeLeft; },
      broadcastMatchEnd() {},
      disconnect,
      getState: () => ({ connected, isHost: true, roomCode, myId, players: snapshotArray(), worldState })
    };
  }

  window.FFNet = { createClient, cleanCode, genRoomCode, getInviteUrl, copyInvite, readRoomFromUrl };
})();

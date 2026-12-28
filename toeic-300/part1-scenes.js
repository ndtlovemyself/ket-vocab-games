/*
 * LMS Của NDT — TOEIC Part 1 Visual Scene Renderer (24 Crisp Editorial SVG Scenes)
 * Zero external image dependencies, 100% CSP safe, light & dark adaptive.
 */
(function () {
  "use strict";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var SCENE_ART = {
    office_typing:
      '<rect x="36" y="138" width="288" height="14" rx="4" fill="#94A3B8" opacity="0.45"/>' +
      '<rect x="52" y="152" width="12" height="44" fill="#64748B" opacity="0.5"/>' +
      '<rect x="296" y="152" width="12" height="44" fill="#64748B" opacity="0.5"/>' +
      '<circle cx="152" cy="64" r="19" fill="#0F766E"/>' +
      '<path d="M120 138 C120 96, 184 96, 184 138 Z" fill="#14B8A6"/>' +
      '<rect x="192" y="96" width="66" height="42" rx="5" fill="#1E293B" stroke="#38BDF8" stroke-width="2.5"/>' +
      '<rect x="180" y="134" width="84" height="6" rx="2" fill="#475569"/>' +
      '<rect x="76" y="124" width="34" height="14" rx="2" fill="#F8FAFC" stroke="#94A3B8"/>' +
      '<rect x="274" y="118" width="18" height="20" rx="4" fill="#F59E0B"/>',

    meeting_presentation:
      '<rect x="196" y="28" width="126" height="84" rx="6" fill="#F8FAFC" stroke="#0F766E" stroke-width="3"/>' +
      '<polyline points="212,92 238,70 264,78 302,46" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="164" cy="60" r="16" fill="#0F766E"/>' +
      '<path d="M142 138 L152 84 L176 84 L186 138 Z" fill="#0D9488"/>' +
      '<line x1="176" y1="92" x2="218" y2="70" stroke="#0F766E" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="34" y="148" width="292" height="14" rx="4" fill="#64748B" opacity="0.55"/>' +
      '<circle cx="72" cy="116" r="13" fill="#475569"/><path d="M52 148 C52 128,92 128,92 148 Z" fill="#64748B"/>' +
      '<circle cx="116" cy="116" r="13" fill="#475569"/><path d="M96 148 C96 128,136 128,136 148 Z" fill="#64748B"/>',

    phone_desk:
      '<rect x="44" y="142" width="272" height="12" rx="4" fill="#94A3B8" opacity="0.5"/>' +
      '<circle cx="160" cy="64" r="19" fill="#0F766E"/>' +
      '<path d="M126 142 C126 96, 194 96, 194 142 Z" fill="#0D9488"/>' +
      '<rect x="176" y="58" width="12" height="24" rx="4" fill="#1E293B"/>' +
      '<path d="M196 52 Q208 62 196 74" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="76" y="122" width="44" height="20" rx="3" fill="#F8FAFC" stroke="#94A3B8"/>' +
      '<line x1="84" y1="129" x2="112" y2="129" stroke="#64748B" stroke-width="2"/>' +
      '<rect x="228" y="96" width="60" height="46" rx="5" fill="#1E293B" stroke="#64748B" stroke-width="2"/>',

    printer_copier:
      '<rect x="168" y="88" width="118" height="92" rx="8" fill="#E2E8F0" stroke="#64748B" stroke-width="2.5"/>' +
      '<rect x="180" y="72" width="94" height="18" rx="4" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>' +
      '<rect x="190" y="112" width="74" height="14" rx="2" fill="#334155"/>' +
      '<rect x="200" y="138" width="54" height="28" rx="3" fill="#F8FAFC" stroke="#94A3B8"/>' +
      '<circle cx="116" cy="56" r="17" fill="#0F766E"/>' +
      '<path d="M92 140 L102 80 L130 80 L140 140 Z" fill="#14B8A6"/>' +
      '<rect x="132" y="96" width="28" height="34" rx="2" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>',

    filing_cabinets:
      '<rect x="194" y="34" width="110" height="150" rx="6" fill="#CBD5E1" stroke="#475569" stroke-width="2.5"/>' +
      '<rect x="204" y="46" width="90" height="36" rx="3" fill="#F8FAFC" stroke="#64748B"/>' +
      '<rect x="204" y="90" width="90" height="36" rx="3" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>' +
      '<rect x="204" y="134" width="90" height="36" rx="3" fill="#F8FAFC" stroke="#64748B"/>' +
      '<line x1="238" y1="64" x2="260" y2="64" stroke="#475569" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="238" y1="152" x2="260" y2="152" stroke="#475569" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="122" cy="58" r="17" fill="#0F766E"/>' +
      '<path d="M98 152 L108 82 L136 82 L146 152 Z" fill="#0D9488"/>' +
      '<rect x="148" y="96" width="44" height="24" rx="3" fill="#F59E0B"/>',

    cafe_counter:
      '<rect x="30" y="128" width="300" height="58" rx="6" fill="#78350F" opacity="0.82"/>' +
      '<rect x="30" y="120" width="300" height="12" rx="4" fill="#D97706"/>' +
      '<circle cx="116" cy="64" r="17" fill="#0F766E"/><path d="M90 120 C90 88,142 88,142 120 Z" fill="#14B8A6"/>' +
      '<circle cx="242" cy="64" r="17" fill="#B45309"/><path d="M216 120 C216 88,268 88,268 120 Z" fill="#F59E0B"/>' +
      '<rect x="166" y="98" width="22" height="22" rx="4" fill="#FFFFFF" stroke="#78350F" stroke-width="2"/>' +
      '<rect x="278" y="76" width="42" height="44" rx="5" fill="#334155"/>',

    restaurant_dining:
      '<rect x="82" y="126" width="196" height="14" rx="5" fill="#B45309"/>' +
      '<rect x="172" y="140" width="16" height="48" fill="#78350F"/>' +
      '<circle cx="112" cy="68" r="16" fill="#0F766E"/><path d="M88 126 C88 92,136 92,136 126 Z" fill="#14B8A6"/>' +
      '<circle cx="248" cy="68" r="16" fill="#0369A1"/><path d="M224 126 C224 92,272 92,272 126 Z" fill="#38BDF8"/>' +
      '<ellipse cx="152" cy="122" rx="18" ry="6" fill="#F8FAFC" stroke="#94A3B8"/>' +
      '<ellipse cx="208" cy="122" rx="18" ry="6" fill="#F8FAFC" stroke="#94A3B8"/>' +
      '<rect x="174" y="102" width="12" height="22" rx="3" fill="#22C55E"/>',

    shop_browsing:
      '<rect x="184" y="34" width="142" height="148" rx="6" fill="#E2E8F0" stroke="#64748B" stroke-width="2"/>' +
      '<line x1="184" y1="82" x2="326" y2="82" stroke="#64748B" stroke-width="3"/>' +
      '<line x1="184" y1="130" x2="326" y2="130" stroke="#64748B" stroke-width="3"/>' +
      '<rect x="198" y="50" width="24" height="30" rx="3" fill="#F59E0B"/>' +
      '<rect x="234" y="54" width="26" height="26" rx="3" fill="#0EA5E9"/>' +
      '<rect x="274" y="48" width="32" height="32" rx="3" fill="#10B981"/>' +
      '<rect x="202" y="96" width="34" height="32" rx="3" fill="#F43F5E"/>' +
      '<rect x="250" y="100" width="28" height="28" rx="3" fill="#8B5CF6"/>' +
      '<circle cx="112" cy="58" r="17" fill="#0F766E"/><path d="M88 156 L98 84 L126 84 L136 156 Z" fill="#14B8A6"/>' +
      '<rect x="64" y="120" width="30" height="36" rx="4" fill="#D97706"/>',

    cashier_checkout:
      '<rect x="34" y="124" width="292" height="58" rx="6" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>' +
      '<rect x="150" y="92" width="54" height="32" rx="5" fill="#1E293B"/>' +
      '<rect x="158" y="98" width="38" height="16" rx="2" fill="#38BDF8"/>' +
      '<circle cx="104" cy="64" r="16" fill="#0F766E"/><path d="M80 124 C80 90,128 90,128 124 Z" fill="#14B8A6"/>' +
      '<circle cx="256" cy="64" r="16" fill="#0369A1"/><path d="M232 124 C232 90,280 90,280 124 Z" fill="#38BDF8"/>' +
      '<rect x="210" y="102" width="24" height="22" rx="3" fill="#F59E0B"/>',

    airport_checkin:
      '<rect x="214" y="44" width="110" height="44" rx="6" fill="#0F172A"/>' +
      '<text x="269" y="71" text-anchor="middle" fill="#38BDF8" font-size="14" font-weight="800" font-family="sans-serif">GATE B4</text>' +
      '<circle cx="122" cy="56" r="17" fill="#0F766E"/><path d="M98 156 L108 82 L136 82 L146 156 Z" fill="#0D9488"/>' +
      '<rect x="154" y="112" width="36" height="54" rx="6" fill="#0284C7" stroke="#0369A1" stroke-width="2"/>' +
      '<line x1="172" y1="88" x2="172" y2="112" stroke="#334155" stroke-width="4"/>' +
      '<circle cx="162" cy="170" r="5" fill="#1E293B"/><circle cx="182" cy="170" r="5" fill="#1E293B"/>' +
      '<path d="M226 140 L316 126 L300 144 L240 150 Z" fill="#94A3B8"/>',

    train_platform:
      '<rect x="24" y="150" width="312" height="34" fill="#CBD5E1"/>' +
      '<line x1="24" y1="154" x2="336" y2="154" stroke="#F59E0B" stroke-width="5"/>' +
      '<rect x="172" y="56" width="164" height="86" rx="14" fill="#0284C7"/>' +
      '<rect x="190" y="72" width="46" height="32" rx="5" fill="#E0F2FE"/>' +
      '<rect x="250" y="72" width="46" height="32" rx="5" fill="#E0F2FE"/>' +
      '<circle cx="84" cy="74" r="15" fill="#0F766E"/><path d="M64 150 L72 96 L96 96 L104 150 Z" fill="#14B8A6"/>' +
      '<circle cx="132" cy="78" r="14" fill="#475569"/><path d="M114 150 L122 100 L142 100 L150 150 Z" fill="#64748B"/>',

    street_crosswalk:
      '<rect x="24" y="132" width="312" height="58" fill="#475569"/>' +
      '<rect x="86" y="142" width="32" height="8" fill="#F8FAFC"/>' +
      '<rect x="136" y="142" width="32" height="8" fill="#F8FAFC"/>' +
      '<rect x="186" y="142" width="32" height="8" fill="#F8FAFC"/>' +
      '<rect x="236" y="142" width="32" height="8" fill="#F8FAFC"/>' +
      '<rect x="34" y="34" width="66" height="98" rx="4" fill="#CBD5E1"/>' +
      '<rect x="260" y="46" width="66" height="86" rx="4" fill="#CBD5E1"/>' +
      '<circle cx="152" cy="76" r="15" fill="#0F766E"/><path d="M134 146 L142 98 L162 98 L170 146 Z" fill="#14B8A6"/>' +
      '<circle cx="204" cy="78" r="14" fill="#D97706"/><path d="M186 146 L194 100 L214 100 L222 146 Z" fill="#F59E0B"/>',

    bus_stop:
      '<rect x="64" y="42" width="164" height="10" rx="4" fill="#0F766E"/>' +
      '<rect x="74" y="52" width="8" height="118" fill="#64748B"/>' +
      '<rect x="210" y="52" width="8" height="118" fill="#64748B"/>' +
      '<rect x="96" y="132" width="98" height="10" rx="3" fill="#B45309"/>' +
      '<circle cx="122" cy="86" r="14" fill="#0284C7"/><path d="M104 132 C104 106,140 106,140 132 Z" fill="#38BDF8"/>' +
      '<circle cx="168" cy="86" r="14" fill="#0F766E"/><path d="M150 132 C150 106,186 106,186 132 Z" fill="#14B8A6"/>' +
      '<rect x="254" y="66" width="6" height="104" fill="#334155"/><circle cx="257" cy="60" r="16" fill="#0284C7"/>' +
      '<text x="257" y="65" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800" font-family="sans-serif">BUS</text>',

    warehouse_boxes:
      '<rect x="190" y="124" width="54" height="52" rx="4" fill="#D97706" stroke="#92400E" stroke-width="2"/>' +
      '<rect x="248" y="124" width="54" height="52" rx="4" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>' +
      '<rect x="218" y="72" width="54" height="52" rx="4" fill="#EAB308" stroke="#92400E" stroke-width="2"/>' +
      '<circle cx="108" cy="58" r="17" fill="#0F766E"/><path d="M84 162 L94 84 L122 84 L132 162 Z" fill="#0D9488"/>' +
      '<rect x="132" y="98" width="44" height="36" rx="4" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>',

    delivery_van:
      '<rect x="148" y="64" width="166" height="92" rx="10" fill="#E2E8F0" stroke="#475569" stroke-width="2.5"/>' +
      '<rect x="252" y="80" width="48" height="34" rx="5" fill="#38BDF8"/>' +
      '<circle cx="186" cy="160" r="16" fill="#1E293B"/><circle cx="276" cy="160" r="16" fill="#1E293B"/>' +
      '<circle cx="94" cy="70" r="15" fill="#0F766E"/><path d="M74 156 L82 94 L106 94 L114 156 Z" fill="#14B8A6"/>' +
      '<rect x="114" y="106" width="38" height="30" rx="4" fill="#D97706"/>',

    construction_site:
      '<path d="M98 54 C98 36, 134 36, 134 54 Z" fill="#FACC15" stroke="#A16207" stroke-width="2"/>' +
      '<circle cx="116" cy="64" r="14" fill="#0F766E"/>' +
      '<path d="M94 156 L102 88 L130 88 L138 156 Z" fill="#F97316"/>' +
      '<path d="M214 54 C214 36, 250 36, 250 54 Z" fill="#FACC15" stroke="#A16207" stroke-width="2"/>' +
      '<circle cx="232" cy="64" r="14" fill="#0369A1"/>' +
      '<path d="M210 156 L218 88 L246 88 L254 156 Z" fill="#0284C7"/>' +
      '<rect x="142" y="104" width="64" height="40" rx="3" fill="#F8FAFC" stroke="#0284C7" stroke-width="2"/>' +
      '<line x1="152" y1="118" x2="196" y2="118" stroke="#0284C7" stroke-width="2"/>' +
      '<line x1="152" y1="130" x2="188" y2="130" stroke="#0284C7" stroke-width="2"/>',

    library_reading:
      '<rect x="34" y="28" width="292" height="44" rx="4" fill="#CBD5E1"/>' +
      '<rect x="48" y="36" width="14" height="32" fill="#0F766E"/><rect x="66" y="36" width="14" height="32" fill="#D97706"/>' +
      '<rect x="84" y="36" width="14" height="32" fill="#0284C7"/><rect x="102" y="36" width="14" height="32" fill="#E11D48"/>' +
      '<rect x="242" y="36" width="14" height="32" fill="#7C3AED"/><rect x="260" y="36" width="14" height="32" fill="#059669"/>' +
      '<rect x="52" y="142" width="256" height="12" rx="4" fill="#92400E" opacity="0.75"/>' +
      '<circle cx="136" cy="96" r="16" fill="#0F766E"/><path d="M110 142 C110 114,162 114,162 142 Z" fill="#14B8A6"/>' +
      '<path d="M174 134 L204 126 L234 134 L234 142 L174 142 Z" fill="#F8FAFC" stroke="#64748B" stroke-width="2"/>',

    park_walkway:
      '<rect x="24" y="144" width="312" height="44" fill="#CBD5E1"/>' +
      '<circle cx="76" cy="70" r="32" fill="#16A34A" opacity="0.85"/><rect x="70" y="96" width="12" height="50" fill="#78350F"/>' +
      '<circle cx="288" cy="74" r="28" fill="#15803D" opacity="0.85"/><rect x="282" y="98" width="12" height="48" fill="#78350F"/>' +
      '<rect x="134" y="118" width="92" height="10" rx="3" fill="#B45309"/>' +
      '<rect x="142" y="128" width="8" height="20" fill="#78350F"/><rect x="210" y="128" width="8" height="20" fill="#78350F"/>' +
      '<circle cx="176" cy="84" r="14" fill="#0F766E"/><path d="M158 118 C158 96,194 96,194 118 Z" fill="#14B8A6"/>',

    kitchen_cooking:
      '<rect x="34" y="126" width="292" height="58" rx="6" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>' +
      '<circle cx="136" cy="64" r="17" fill="#0F766E"/><path d="M110 126 C110 90,162 90,162 126 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2"/>' +
      '<rect x="122" y="34" width="28" height="18" rx="6" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>' +
      '<rect x="196" y="102" width="54" height="24" rx="4" fill="#475569"/>' +
      '<path d="M210 92 Q214 80 210 72 M228 92 Q232 80 228 72" fill="none" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>',

    garden_plants:
      '<rect x="24" y="152" width="312" height="34" fill="#86EFAC" opacity="0.55"/>' +
      '<rect x="206" y="124" width="34" height="32" rx="4" fill="#C2410C"/>' +
      '<circle cx="223" cy="108" r="18" fill="#16A34A"/>' +
      '<rect x="256" y="128" width="32" height="28" rx="4" fill="#EA580C"/>' +
      '<circle cx="272" cy="112" r="16" fill="#22C55E"/>' +
      '<circle cx="120" cy="64" r="16" fill="#0F766E"/><path d="M96 154 L106 88 L134 88 L144 154 Z" fill="#14B8A6"/>' +
      '<rect x="148" y="100" width="34" height="22" rx="4" fill="#0284C7"/>' +
      '<line x1="182" y1="106" x2="202" y2="112" stroke="#38BDF8" stroke-width="4" stroke-dasharray="4 3"/>',

    empty_conference:
      '<rect x="66" y="96" width="228" height="34" rx="8" fill="#94A3B8" opacity="0.75"/>' +
      '<rect x="86" y="68" width="26" height="24" rx="5" fill="#0F766E"/>' +
      '<rect x="140" y="68" width="26" height="24" rx="5" fill="#0F766E"/>' +
      '<rect x="194" y="68" width="26" height="24" rx="5" fill="#0F766E"/>' +
      '<rect x="248" y="68" width="26" height="24" rx="5" fill="#0F766E"/>' +
      '<rect x="86" y="136" width="26" height="24" rx="5" fill="#0D9488"/>' +
      '<rect x="140" y="136" width="26" height="24" rx="5" fill="#0D9488"/>' +
      '<rect x="194" y="136" width="26" height="24" rx="5" fill="#0D9488"/>' +
      '<rect x="248" y="136" width="26" height="24" rx="5" fill="#0D9488"/>' +
      '<rect x="128" y="24" width="104" height="34" rx="4" fill="#1E293B"/>',

    empty_desk:
      '<rect x="44" y="134" width="272" height="14" rx="4" fill="#B45309" opacity="0.8"/>' +
      '<rect x="60" y="148" width="12" height="42" fill="#78350F"/><rect x="288" y="148" width="12" height="42" fill="#78350F"/>' +
      '<rect x="136" y="66" width="88" height="54" rx="6" fill="#1E293B" stroke="#38BDF8" stroke-width="2.5"/>' +
      '<rect x="168" y="120" width="24" height="14" fill="#475569"/>' +
      '<rect x="72" y="114" width="44" height="20" rx="3" fill="#F8FAFC" stroke="#94A3B8"/>' +
      '<line x1="262" y1="134" x2="274" y2="86" stroke="#334155" stroke-width="4"/><polygon points="256,88 292,88 282,70 266,70" fill="#F59E0B"/>',

    boats_harbor:
      '<rect x="24" y="132" width="312" height="56" fill="#0EA5E9" opacity="0.35"/>' +
      '<rect x="24" y="114" width="110" height="18" rx="3" fill="#92400E"/>' +
      '<path d="M150 128 L224 128 L212 146 L162 146 Z" fill="#F8FAFC" stroke="#0F766E" stroke-width="2.5"/>' +
      '<line x1="186" y1="74" x2="186" y2="128" stroke="#475569" stroke-width="3"/>' +
      '<polygon points="186,78 214,118 186,118" fill="#14B8A6"/>' +
      '<path d="M244 134 L314 134 L304 150 L254 150 Z" fill="#F8FAFC" stroke="#0284C7" stroke-width="2.5"/>' +
      '<line x1="278" y1="86" x2="278" y2="134" stroke="#475569" stroke-width="3"/>' +
      '<polygon points="278,90 302,124 278,124" fill="#38BDF8"/>',

    bikes_street:
      '<rect x="24" y="156" width="312" height="28" fill="#CBD5E1"/>' +
      '<line x1="44" y1="120" x2="316" y2="120" stroke="#64748B" stroke-width="4"/>' +
      '<circle cx="96" cy="144" r="18" fill="none" stroke="#0F766E" stroke-width="4"/>' +
      '<circle cx="144" cy="144" r="18" fill="none" stroke="#0F766E" stroke-width="4"/>' +
      '<polyline points="96,144 118,118 144,144" fill="none" stroke="#0F766E" stroke-width="3.5"/>' +
      '<circle cx="210" cy="144" r="18" fill="none" stroke="#0284C7" stroke-width="4"/>' +
      '<circle cx="258" cy="144" r="18" fill="none" stroke="#0284C7" stroke-width="4"/>' +
      '<polyline points="210,144 232,118 258,144" fill="none" stroke="#0284C7" stroke-width="3.5"/>'
  };

  function renderSvg(sceneId, cue) {
    var art = SCENE_ART[sceneId] || SCENE_ART.office_typing;
    return (
      '<figure class="te-p1-figure">' +
        '<svg class="te-p1-svg" viewBox="0 0 360 200" role="img" aria-label="' + esc(cue || "TOEIC Part 1 Photo") + '">' +
          '<rect x="0" y="0" width="360" height="200" rx="14" fill="currentColor" opacity="0.06"/>' +
          art +
        '</svg>' +
        (cue ? '<figcaption class="te-p1-cue">🖼️ ' + esc(cue) + '</figcaption>' : '') +
      '</figure>'
    );
  }

  window.TOEICPart1Scenes = {
    ALLOWED: Object.keys(SCENE_ART),
    renderSvg: renderSvg
  };
})();

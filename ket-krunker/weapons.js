(function () {
  const CATEGORIES = [
    { id: 'ar', label: 'Súng trường (AR)', short: 'AR', icon: '🔫' },
    { id: 'smg', label: 'Tiểu liên (SMG)', short: 'SMG', icon: '⚡' },
    { id: 'sniper', label: 'Bắn tỉa (Sniper)', short: 'SR', icon: '🎯' },
    { id: 'shotgun', label: 'Shotgun', short: 'SG', icon: '💥' },
    { id: 'lmg', label: 'Súng máy (LMG)', short: 'LMG', icon: '🛡️' },
    { id: 'dmr', label: 'Xạ thủ (DMR)', short: 'DMR', icon: '🔭' },
    { id: 'pistol', label: 'Súng lục (Pistol)', short: 'HG', icon: '🔸' },
    { id: 'special', label: 'Đặc biệt / Sci-Fi', short: 'SP', icon: '🚀' }
  ];

  const RARITY_META = {
    common: { label: 'Thường', color: '#94A3B8', bg: 'rgba(148,163,184,0.16)' },
    rare: { label: 'Hiếm', color: '#38BDF8', bg: 'rgba(56,189,248,0.16)' },
    epic: { label: 'Sử Thi', color: '#C084FC', bg: 'rgba(192,132,252,0.18)' },
    legendary: { label: 'Huyền Thoại', color: '#FACC15', bg: 'rgba(250,204,21,0.2)' }
  };

  const STARTER_IDS = ['ak47', 'p90', 'awm'];
  const MAX_LOADOUT = 3;
  const UNLOCK_WORDS = 20;

  // Compact tuple helper for 100 tightly-balanced, visually distinct weapons
  // [id, name, cat, rarity, hp, ammo, fireMs, reloadMs, dmg, hsDmg, speed, fovZoom, auto, pellets, spread, scope, primaryCol, accentCol, glowCol, silenced, barrelScale, rotary, tracerCol, pitch, desc]
  function mk(t, idx) {
    return {
      idx: idx + 1,
      id: t[0],
      name: t[1],
      cat: t[2],
      rarity: t[3],
      starter: STARTER_IDS.includes(t[0]),
      hp: t[4],
      ammo: t[5],
      fireMs: t[6],
      reloadMs: t[7],
      dmg: t[8],
      hsDmg: t[9],
      speed: t[10],
      fovZoom: t[11],
      auto: Boolean(t[12]),
      pellets: t[13],
      spread: t[14],
      scope: Boolean(t[15]),
      primaryCol: t[16],
      accentCol: t[17],
      glowCol: t[18],
      silenced: Boolean(t[19]),
      barrelScale: t[20],
      rotary: Boolean(t[21]),
      tracerCol: t[22],
      pitch: t[23],
      desc: t[24]
    };
  }

  const RAW = [
    // ===== 1. ASSAULT RIFLES (18) =====
    ['ak47', 'AK-47 Classic', 'ar', 'common', 100, 30, 115, 1100, 38, 76, 12.6, 52, 1, 1, 0, 0, 0x262C35, 0x6B3B1B, 0, 0, 1.0, 0, 0xFEF08A, 1.0, 'Huyền thoại cân bằng · Băng 30 viên (Khởi đầu)'],
    ['m4a1', 'M4A1-S Silent', 'ar', 'rare', 100, 25, 96, 1020, 32, 68, 13.0, 50, 1, 1, 0, 0, 0x1E2530, 0x38BDF8, 0, 1, 1.12, 0, 0xE0F2FE, 1.15, 'Giảm thanh êm ru · Sấy cực chuẩn tầm trung'],
    ['m4a4', 'M4A4 Tactical', 'ar', 'common', 100, 30, 92, 1050, 31, 64, 12.9, 52, 1, 1, 0, 0, 0x29323E, 0x94A3B8, 0, 0, 1.02, 0, 0xFEF08A, 1.08, 'Tốc bắn cao · Dễ kiểm soát liên thanh'],
    ['scar_h', 'SCAR-H Heavy', 'ar', 'rare', 105, 22, 132, 1150, 44, 88, 12.2, 48, 1, 1, 0, 0, 0xB89B6A, 0x3B2F22, 0, 0, 1.08, 0, 0xFDE047, 0.9, 'Đạn hạng nặng 7.62 · Đâm giáp cực gắt'],
    ['famas', 'FAMAS Pulse', 'ar', 'common', 100, 25, 88, 1000, 28, 58, 13.2, 54, 1, 1, 0, 0, 0x334155, 0x64748B, 0, 0, 0.9, 0, 0xFFFFFF, 1.18, 'Bullpup gọn nhẹ · Tốc bắn siêu mượt'],
    ['aug', 'AUG A3 Scope', 'ar', 'rare', 100, 30, 104, 1120, 35, 72, 12.7, 36, 1, 1, 0, 0, 0x3D4C30, 0x1E293B, 0, 0, 0.98, 0, 0xBEF264, 1.05, 'Zoom quang học sâu · Bắn xa cực đằm'],
    ['ak12', 'AK-12 Modern', 'ar', 'rare', 100, 30, 102, 1040, 37, 74, 12.9, 50, 1, 1, 0, 0, 0x1E222A, 0xEF4444, 0, 0, 1.04, 0, 0xFCA5A5, 0.98, 'Phiên bản AK hiện đại · Nhanh và chắc tay'],
    ['galil', 'Galil AR Desert', 'ar', 'common', 100, 35, 110, 1160, 32, 65, 12.6, 52, 1, 1, 0, 0, 0x8F6F45, 0x262C35, 0, 0, 1.0, 0, 0xFEF08A, 1.02, 'Băng rộng 35 viên · Chuyên thủ cứ điểm'],
    ['sig553', 'SG 553 Commando', 'ar', 'rare', 100, 30, 106, 1080, 36, 74, 12.6, 38, 1, 1, 0, 0, 0x2E3540, 0x10B981, 0, 0, 1.0, 0, 0xA7F3D0, 1.04, 'Nòng chính xác · Sát thương đầu cực ổn'],
    ['g36c', 'G36C Spec-Ops', 'ar', 'common', 100, 30, 95, 990, 30, 62, 13.3, 52, 1, 1, 0, 0, 0x252B33, 0x475569, 0, 0, 0.94, 0, 0xFFFFFF, 1.12, 'Nạp nhanh 1 giây · Di chuyển linh hoạt'],
    ['acr', 'ACR Viper', 'ar', 'epic', 105, 30, 94, 1000, 35, 72, 13.2, 46, 1, 1, 0, 0, 0xD6CEBE, 0x22C55E, 0, 1, 1.05, 0, 0x86EFAC, 1.1, 'Êm như tia laser · Giảm thanh gắn sẵn'],
    ['tar21', 'TAR-21 Phantom', 'ar', 'rare', 100, 30, 86, 1020, 29, 60, 13.4, 52, 1, 1, 0, 0, 0x3F463B, 0xF59E0B, 0, 0, 0.88, 0, 0xFDE68A, 1.16, 'Cự ly trung-gần xả đạn tốc độ cao'],
    ['hk416', 'HK416 Carbon', 'ar', 'epic', 105, 30, 90, 960, 34, 72, 13.2, 48, 1, 1, 0, 0, 0x191D24, 0x38BDF8, 0, 1, 1.08, 0, 0x7DD3FC, 1.14, 'Cân bằng hoàn hảo · Nạp siêu lẹ'],
    ['groza', 'OTs-14 Groza', 'ar', 'epic', 100, 30, 105, 1040, 42, 84, 13.1, 52, 1, 1, 0, 0, 0x2B2120, 0xEA580C, 0, 1, 0.86, 0, 0xFDBA74, 0.94, 'Đạn AK cực đau trong thân súng ngắn'],
    ['qbz95', 'QBZ-95 Jade', 'ar', 'common', 100, 30, 100, 1060, 33, 66, 13.0, 50, 1, 1, 0, 0, 0x26413C, 0x34D399, 0, 0, 0.96, 0, 0xA7F3D0, 1.08, 'Thiết kế gọn · Dễ ghìm tâm'],
    ['val', 'AS VAL Shadow', 'ar', 'epic', 100, 24, 78, 980, 34, 70, 13.5, 48, 1, 1, 0, 0, 0x171A21, 0x818CF8, 0, 1, 1.12, 0, 0xC4B5FD, 1.22, 'Sát thủ giảm thanh · RPM cực rát'],
    ['an94', 'AN-94 Hyper', 'ar', 'epic', 100, 30, 94, 1080, 38, 80, 12.8, 46, 1, 1, 0, 0, 0x30363D, 0xF43F5E, 0, 0, 1.06, 0, 0xFDA4AF, 1.04, 'Bắn điểm đầu cực thấm · Chuẩn xác cao'],
    ['ak_gold', 'AK-47 Emperor Gold', 'ar', 'legendary', 110, 35, 104, 960, 44, 92, 13.1, 48, 1, 1, 0, 0, 0xC69A3B, 0x7C2D12, 0xFACC15, 0, 1.05, 0, 0xFDE047, 0.96, 'Phiên bản Hoàng Kim · 35 viên cực mạnh'],

    // ===== 2. SMG / SUBMACHINE GUNS (16) =====
    ['p90', 'P90 PDW', 'smg', 'common', 100, 40, 74, 1120, 23, 48, 14.8, 56, 1, 1, 0, 0, 0x22272F, 0x9C6B2E, 0, 0, 0.9, 0, 0xFEF08A, 1.15, 'Băng 40 viên · Chạy & bắn cực nhanh (Khởi đầu)'],
    ['mp7', 'MP7 Rush', 'smg', 'common', 100, 34, 72, 950, 25, 52, 15.2, 56, 1, 1, 0, 0, 0x20252C, 0x38BDF8, 0, 0, 0.85, 0, 0xE0F2FE, 1.24, 'Slide-Hop thần tốc · Xả đạn sát vách'],
    ['mp5', 'MP5 Classic', 'smg', 'common', 100, 30, 80, 940, 26, 54, 14.9, 54, 1, 1, 0, 0, 0x1F242C, 0x64748B, 0, 0, 0.95, 0, 0xFFFFFF, 1.18, 'SMG quốc dân · Tâm ổn định tuyệt đối'],
    ['ump45', 'UMP-45 Heavy', 'smg', 'common', 100, 25, 96, 980, 33, 66, 14.3, 54, 1, 1, 0, 0, 0x272E38, 0xF59E0B, 0, 0, 0.92, 0, 0xFDE68A, 1.04, 'Đạn .45 to lực · Bắn ít tốn đạn'],
    ['vector', 'KRISS Vector', 'smg', 'epic', 95, 28, 56, 920, 22, 46, 15.6, 58, 1, 1, 0, 0, 0x1D232C, 0xF97316, 0, 0, 0.86, 0, 0xFDBA74, 1.32, 'Siêu tốc độ bắn · Quét bay đối thủ 0.5s'],
    ['thompson', 'Thompson M1928', 'smg', 'rare', 105, 50, 88, 1300, 24, 48, 13.9, 58, 1, 1, 0, 0, 0x2B2F36, 0x784421, 0, 0, 1.0, 0, 0xFDE047, 0.98, 'Băng tròn 50 viên · Đè cò không cần nhả'],
    ['mac10', 'MAC-10 Turbo', 'smg', 'common', 95, 32, 60, 900, 21, 44, 15.7, 60, 1, 1, 0, 0, 0x2D333C, 0xEF4444, 0, 0, 0.78, 0, 0xFCA5A5, 1.34, 'Tốc chạy nhanh bậc nhất · Cận chiến điên rồ'],
    ['bizon', 'PP-19 Bizon', 'smg', 'rare', 100, 64, 84, 1320, 20, 42, 14.5, 56, 1, 1, 0, 0, 0x242A33, 0x92400E, 0, 0, 0.96, 0, 0xFEF08A, 1.12, 'Băng ống 64 viên · Quét cả đội địch'],
    ['mp9', 'MP9 Stealth', 'smg', 'rare', 95, 30, 64, 890, 23, 49, 15.5, 56, 1, 1, 0, 0, 0x263238, 0x22C55E, 0, 1, 0.88, 0, 0x86EFAC, 1.28, 'Giảm thanh gọn · Nạp nhanh dưới 0.9s'],
    ['scorpion', 'Scorpion EVO', 'smg', 'epic', 100, 32, 62, 920, 24, 52, 15.3, 54, 1, 1, 0, 0, 0x334155, 0xEAB308, 0, 0, 0.9, 0, 0xFEF08A, 1.26, 'Bắn như mưa · Kiểm soát đường đạn mượt'],
    ['ppsh41', 'PPSh-41 Legend', 'smg', 'epic', 105, 71, 68, 1380, 19, 40, 14.4, 58, 1, 1, 0, 0, 0x2C2826, 0x8B4A23, 0, 0, 1.0, 0, 0xFDE047, 1.14, 'Hộp đạn 71 viên · Càng sấy càng phê'],
    ['uzipro', 'Uzi Pro Neon', 'smg', 'rare', 95, 36, 65, 910, 22, 46, 15.4, 58, 1, 1, 0, 0, 0x1E1B4B, 0x06B6D4, 0, 1, 0.82, 0, 0x67E8F9, 1.3, 'Gọn như súng lục · Sấy nhanh cực gắt'],
    ['mp5sd', 'MP5-SD Spec', 'smg', 'rare', 100, 30, 78, 960, 26, 56, 14.9, 52, 1, 1, 0, 0, 0x1A202C, 0x14B8A6, 0, 1, 1.06, 0, 0x99F6E4, 1.25, 'Bắn êm không lộ tiếng · Chuẩn sát thủ'],
    ['pdw57', 'PDW-57 Carbon', 'smg', 'rare', 100, 45, 76, 1080, 24, 50, 14.9, 55, 1, 1, 0, 0, 0x1F2937, 0xA855F7, 0, 0, 0.9, 0, 0xD8B4FE, 1.18, 'Bullpup 45 viên · Đầm hơn P90 thường'],
    ['krisssv', 'Vector Frost', 'smg', 'epic', 95, 32, 54, 900, 23, 50, 15.6, 56, 1, 1, 0, 0, 0xE2E8F0, 0x0284C7, 0, 1, 0.92, 0, 0x7DD3FC, 1.36, 'Băng 32 viên giảm thanh · Xé gió tầm gần'],
    ['p90_neon', 'P90 Cyber Overdrive', 'smg', 'legendary', 105, 50, 62, 950, 27, 56, 15.5, 54, 1, 1, 0, 0, 0x131722, 0x22D3EE, 0x22D3EE, 1, 0.96, 0, 0x22D3EE, 1.28, 'Siêu phẩm 50 viên phát sáng Neon Cyan'],

    // ===== 3. SNIPER RIFLES (14) =====
    ['awm', 'AWM Arctic', 'sniper', 'common', 85, 5, 680, 1300, 100, 165, 13.0, 22, 0, 1, 0, 1, 0x3D4C30, 0x1F242B, 0, 0, 1.0, 0, 0xFEF08A, 0.85, '1-Shot-1-Kill · Zoom ống ngắm chuột phải (Khởi đầu)'],
    ['kar98k', 'Kar98k Classic', 'sniper', 'common', 90, 5, 580, 1220, 88, 160, 13.5, 24, 0, 1, 0, 1, 0x6B3B1B, 0x262C35, 0, 0, 1.04, 0, 0xFDE68A, 0.92, 'Nhẹ & kéo tâm nhanh · Headshot 1 phát'],
    ['m24', 'M24 Woodland', 'sniper', 'rare', 90, 7, 560, 1180, 92, 165, 13.4, 22, 0, 1, 0, 1, 0x2F4034, 0x94A3B8, 0, 1, 1.08, 0, 0xE2E8F0, 0.96, 'Giảm thanh gọn · 7 viên mỗi băng'],
    ['barrett', 'Barrett .50 Cal', 'sniper', 'legendary', 95, 6, 780, 1550, 128, 220, 11.9, 18, 0, 1, 0, 1, 0x262C35, 0xF59E0B, 0, 0, 1.28, 0, 0xFBBF24, 0.65, 'Pháo bắn tỉa .50 · Xuyên thủng mọi giáp'],
    ['svd', 'SVD Dragunov', 'sniper', 'rare', 95, 10, 340, 1250, 68, 135, 12.9, 28, 0, 1, 0, 1, 0x5C3A21, 0x272E38, 0, 0, 1.06, 0, 0xFEF08A, 0.94, 'Bắn tỉa bán tự động · Bắn liên hoàn 10 viên'],
    ['scout', 'SSG 08 Scout', 'sniper', 'common', 95, 10, 500, 1080, 76, 155, 15.0, 26, 0, 1, 0, 1, 0x334155, 0x38BDF8, 0, 0, 0.96, 0, 0x7DD3FC, 1.08, 'Nhảy bắn cực bay · Tốc chạy ngang SMG'],
    ['intervention', 'M200 Intervention', 'sniper', 'epic', 90, 7, 640, 1280, 106, 180, 13.0, 20, 0, 1, 0, 1, 0x1E2530, 0x64748B, 0, 0, 1.18, 0, 0xFFFFFF, 0.78, 'Cây sniper quốc dân cho quick-scope'],
    ['dsr50', 'DSR-50 Titan', 'sniper', 'epic', 90, 6, 670, 1320, 112, 190, 12.6, 20, 0, 1, 0, 1, 0x3B2F22, 0xEF4444, 0, 0, 1.15, 0, 0xFCA5A5, 0.74, 'Độ ổn định cao · Trúng ngực là bay màu'],
    ['cheytac', 'CheyTac M300', 'sniper', 'epic', 90, 7, 620, 1260, 108, 185, 13.1, 20, 0, 1, 0, 1, 0x9C8462, 0x1F242B, 0, 1, 1.2, 0, 0xFDE68A, 0.82, 'Sniper sa mạc · Giảm thanh siêu êm'],
    ['l96a1', 'L96A1 Emerald', 'sniper', 'rare', 90, 6, 620, 1250, 98, 170, 13.1, 21, 0, 1, 0, 1, 0x166534, 0x1E293B, 0, 0, 1.06, 0, 0x86EFAC, 0.86, 'Tông xanh lục chiến · Chốt đạn siêu nhanh'],
    ['vss', 'VSS Vintorez', 'sniper', 'epic', 100, 15, 220, 1080, 52, 106, 13.6, 30, 1, 1, 0, 1, 0x4A3420, 0x20252C, 0, 1, 0.94, 0, 0xCBD5E1, 1.16, 'Sniper giảm thanh bắn tự động 15 viên'],
    ['m40a5', 'M40A5 Carbon', 'sniper', 'rare', 90, 6, 560, 1180, 94, 165, 13.6, 22, 0, 1, 0, 1, 0x1B2028, 0xF59E0B, 0, 0, 1.02, 0, 0xFDE047, 0.92, 'Thân carbon siêu nhẹ · Kéo tâm lướt gió'],
    ['amr2', 'AMR-2 Railbolt', 'sniper', 'epic', 90, 5, 720, 1400, 118, 200, 12.2, 18, 0, 1, 0, 1, 0x272E38, 0x38BDF8, 0, 0, 1.24, 0, 0x7DD3FC, 0.72, 'Nòng dài xuyên tâm · Đạn nặng hủy diệt'],
    ['awm_dragon', 'AWM Dragon Sovereign', 'sniper', 'legendary', 100, 8, 560, 1150, 122, 225, 13.6, 18, 0, 1, 0, 1, 0x7F1D1D, 0xFACC15, 0xF59E0B, 1, 1.16, 0, 0xFACC15, 0.78, 'Rồng Vàng 8 viên · Quick-scope huyền thoại'],

    // ===== 4. SHOTGUNS (12) =====
    ['m870', 'M870 Combat', 'shotgun', 'common', 105, 6, 560, 1180, 96, 150, 12.9, 58, 0, 6, 0.055, 0, 0x262C35, 0x6B3B1B, 0, 0, 1.0, 0, 0xFDE047, 0.95, 'Bắn chùm 6 mảnh · Dứt điểm 1 phát tầm gần'],
    ['spas12', 'SPAS-12 Tact', 'shotgun', 'rare', 105, 8, 430, 1250, 92, 145, 12.8, 58, 0, 6, 0.058, 0, 0x1F242C, 0xEF4444, 0, 0, 1.04, 0, 0xFCA5A5, 0.9, 'Bán tự động 8 viên · Quét gọn phòng hẹp'],
    ['aa12', 'AA-12 Auto', 'shotgun', 'legendary', 110, 16, 260, 1450, 68, 108, 12.2, 60, 1, 5, 0.068, 0, 0x29323E, 0xFACC15, 0, 0, 0.96, 0, 0xFEF08A, 0.98, 'Shotgun tự động 16 viên · Ác mộng cự ly gần'],
    ['saiga12', 'Saiga-12K', 'shotgun', 'epic', 105, 10, 320, 1280, 74, 120, 12.6, 58, 1, 5, 0.062, 0, 0x2B2F36, 0xEA580C, 0, 0, 1.02, 0, 0xFDBA74, 0.96, 'Băng rời 10 viên · Liên thanh uy lực'],
    ['nova', 'Benelli Nova', 'shotgun', 'common', 105, 8, 600, 1220, 104, 162, 12.8, 58, 0, 7, 0.052, 0, 0x334155, 0x94A3B8, 0, 0, 1.06, 0, 0xFFFFFF, 0.92, '7 mảnh đạn cực chụm · Bắn xa hơn M870'],
    ['mag7', 'MAG-7 Compact', 'shotgun', 'rare', 105, 5, 520, 1020, 102, 160, 13.7, 60, 0, 6, 0.06, 0, 0x1E293B, 0x38BDF8, 0, 0, 0.8, 0, 0x7DD3FC, 1.06, 'Nhảy bắn cực bá · Nạp băng siêu nhanh'],
    ['sawedoff', 'Sawed-Off Dual', 'shotgun', 'common', 100, 2, 340, 820, 124, 185, 14.5, 62, 0, 8, 0.085, 0, 0x5C3317, 0x262C35, 0, 0, 0.72, 0, 0xFDE047, 0.84, '2 nòng cụt 8 mảnh · Gần là bốc hơi ngay'],
    ['xm1014', 'XM1014 Breach', 'shotgun', 'rare', 105, 7, 360, 1200, 80, 126, 13.0, 58, 1, 5, 0.056, 0, 0x3F463B, 0xF59E0B, 0, 0, 1.0, 0, 0xFDE68A, 0.98, 'Liên thanh nhẹ nhàng · Dễ chơi nhất dòng SG'],
    ['ksg', 'KSG-12 Twin', 'shotgun', 'epic', 105, 12, 540, 1350, 108, 168, 12.9, 56, 0, 7, 0.05, 0, 0x1D222A, 0x10B981, 0, 0, 0.92, 0, 0x6EE7B7, 0.94, '2 ống đạn 12 viên · Đạn chụm như đinh'],
    ['m1014', 'M1014 Desert', 'shotgun', 'rare', 105, 7, 380, 1220, 84, 132, 12.9, 58, 1, 6, 0.058, 0, 0xA88E67, 0x262C35, 0, 0, 1.04, 0, 0xFEF08A, 0.96, 'Tông cát Sandstorm · 6 mảnh liên thanh'],
    ['breacher', 'Trench Breacher', 'shotgun', 'epic', 110, 6, 480, 1140, 112, 175, 13.0, 58, 0, 7, 0.052, 0, 0x3B2F22, 0xDC2626, 0, 0, 1.08, 0, 0xF87171, 0.88, 'Giáp dày +10 HP · Càn quét mọi ngóc ngách'],
    ['dragon_sg', 'Dragon Breath SG', 'shotgun', 'legendary', 110, 8, 410, 1150, 118, 186, 13.2, 56, 0, 8, 0.058, 0, 0x7C2D12, 0xFACC15, 0xF97316, 0, 1.06, 0, 0xFB923C, 0.86, 'Đạn lửa 8 mảnh · Rực sáng cả góc sân'],

    // ===== 5. LMG / HEAVY MACHINE GUNS (10) =====
    ['m249', 'M249 SAW', 'lmg', 'common', 115, 80, 108, 1750, 29, 58, 11.6, 52, 1, 1, 0, 0, 0x2D353C, 0x6B7280, 0, 0, 1.08, 0, 0xFEF08A, 0.92, '80 viên mỗi băng · HP tăng +15 cực trâu'],
    ['negev', 'Negev Storm', 'lmg', 'rare', 115, 100, 78, 1850, 24, 48, 11.4, 54, 1, 1, 0, 0, 0x242A33, 0xF59E0B, 0, 0, 1.1, 0, 0xFDE047, 1.02, '100 viên không ngừng · Khóa chặt hành lang'],
    ['pkm', 'PKM Iron', 'lmg', 'rare', 115, 75, 124, 1720, 36, 72, 11.5, 50, 1, 1, 0, 0, 0x2C2826, 0x8B4A23, 0, 0, 1.14, 0, 0xFDE68A, 0.86, 'Đạn 7.62 xuyên sâu · Áp đảo toàn tuyến'],
    ['mg42', 'MG-42 Buzzsaw', 'lmg', 'epic', 110, 90, 62, 1900, 22, 44, 11.6, 54, 1, 1, 0, 0, 0x22262C, 0x94A3B8, 0, 0, 1.18, 0, 0xFEF08A, 1.12, 'Tốc bắn máy cưa · 90 viên quét sạch'],
    ['rpd', 'RPD Classic', 'lmg', 'common', 112, 65, 105, 1520, 31, 62, 12.1, 52, 1, 1, 0, 0, 0x2B241E, 0x7C4722, 0, 0, 1.04, 0, 0xFEF08A, 0.94, 'Nhẹ hơn dòng LMG thường · Nạp khá nhanh'],
    ['m60', 'M60 Rambo', 'lmg', 'rare', 118, 70, 134, 1680, 40, 80, 11.5, 50, 1, 1, 0, 0, 0x3D4C30, 0xC69A3B, 0, 0, 1.16, 0, 0xFDE047, 0.82, 'Sức công phá dữ dội · Máu 118 siêu lì'],
    ['lsat', 'LSAT Tactical', 'lmg', 'epic', 115, 85, 92, 1560, 30, 60, 12.0, 48, 1, 1, 0, 0, 0x334155, 0x38BDF8, 0, 0, 1.08, 0, 0x7DD3FC, 0.98, 'Nòng ổn định hiện đại · Bắn xa không giật'],
    ['mg3', 'MG3 Heavy', 'lmg', 'epic', 115, 80, 74, 1780, 27, 54, 11.5, 52, 1, 1, 0, 0, 0x262C35, 0xEF4444, 0, 0, 1.14, 0, 0xFCA5A5, 1.04, 'Đạn dày đặc · Giáp thép +15 HP'],
    ['rpk', 'RPK-74 Squad', 'lmg', 'common', 110, 45, 98, 1280, 34, 68, 12.5, 50, 1, 1, 0, 0, 0x262C35, 0x8F5329, 0, 0, 1.08, 0, 0xFEF08A, 0.96, 'Lai giữa AK & LMG · Nhanh gọn băng 45'],
    ['minigun', 'M134 Minigun', 'lmg', 'legendary', 120, 150, 48, 2100, 18, 36, 10.9, 58, 1, 1, 0.014, 0, 0x1A1F28, 0xFACC15, 0xF59E0B, 0, 1.24, 1, 0xFDE047, 1.18, '6 nòng xoay · 150 viên · Quái vật phòng thủ'],

    // ===== 6. DMR / MARKSMAN RIFLES (10) =====
    ['sks', 'SKS Marksman', 'dmr', 'common', 100, 18, 235, 1120, 52, 108, 13.0, 32, 0, 1, 0, 0, 0x6B3B1B, 0x262C35, 0, 0, 1.04, 0, 0xFEF08A, 0.96, '2 viên bay đầu · Nhịp bắn mượt'],
    ['mk14', 'Mk14 EBR', 'dmr', 'epic', 100, 20, 195, 1160, 56, 116, 12.8, 30, 1, 1, 0, 0, 0x29323E, 0xC69A3B, 0, 0, 1.08, 0, 0xFDE68A, 0.92, 'DMR tự động hiếm · Sát thương tầm xa siêu gắt'],
    ['mini14', 'Mini-14 Scout', 'dmr', 'common', 100, 20, 185, 1060, 44, 90, 13.4, 34, 0, 1, 0, 0, 0x334155, 0x94A3B8, 0, 0, 1.0, 0, 0xFFFFFF, 1.08, 'Đạn bay nhanh · Rất dễ tap headshot liên tiếp'],
    ['slr', 'SLR Heavy', 'dmr', 'rare', 100, 15, 250, 1180, 58, 120, 12.7, 30, 0, 1, 0, 0, 0x3B2F22, 0xF59E0B, 0, 0, 1.1, 0, 0xFDE047, 0.88, 'Đòn đánh cực nặng · Chuyên gác góc xa'],
    ['qbu', 'QBU-88 Bullpup', 'dmr', 'rare', 100, 16, 205, 1080, 48, 100, 13.3, 32, 0, 1, 0, 0, 0x2D3B32, 0x22C55E, 0, 0, 0.98, 0, 0x86EFAC, 1.06, 'Gọn nhẹ cân bằng · Ít giật nhất nhóm DMR'],
    ['scar20', 'SCAR-20 Auto', 'dmr', 'epic', 100, 20, 220, 1240, 58, 118, 12.4, 24, 1, 1, 0, 1, 0xB89B6A, 0x1F242B, 0, 0, 1.16, 0, 0xFDE68A, 0.86, 'Có ống ngắm Sniper · Liên thanh 20 viên'],
    ['g3sg1', 'G3SG1 Precision', 'dmr', 'rare', 100, 20, 235, 1280, 56, 114, 12.5, 26, 1, 1, 0, 1, 0x252B33, 0x38BDF8, 0, 0, 1.12, 0, 0x7DD3FC, 0.9, 'Tự động bắn xa · Ổn định trên mọi cự ly'],
    ['sr25', 'SR-25 Ghost', 'dmr', 'epic', 100, 18, 210, 1100, 54, 112, 13.1, 28, 0, 1, 0, 0, 0x171A21, 0x818CF8, 0, 1, 1.16, 0, 0xC4B5FD, 1.14, 'Giảm thanh sắc lẹm · Gắn sẵn nòng dài'],
    ['fal', 'FN FAL Battle', 'dmr', 'rare', 105, 20, 215, 1160, 50, 102, 12.9, 34, 0, 1, 0, 0, 0x3A3027, 0xEAB308, 0, 0, 1.06, 0, 0xFEF08A, 0.92, 'Súng trường chiến đấu · HP 105 cứng cáp'],
    ['m110', 'M110 SASS Gold', 'dmr', 'legendary', 105, 20, 185, 1050, 62, 130, 13.2, 24, 1, 1, 0, 1, 0xA88E67, 0xFACC15, 0xF59E0B, 1, 1.18, 0, 0xFACC15, 0.94, 'Kiệt tác DMR giảm thanh · Zoom sniper cực bén'],

    // ===== 7. PISTOLS / SIDEARMS (10) =====
    ['deagle', 'Desert Eagle', 'pistol', 'rare', 100, 7, 320, 920, 64, 138, 15.6, 52, 0, 1, 0, 0, 0xB8C2CC, 0x1F242B, 0, 0, 1.14, 0, 0xFDE047, 0.84, 'Vua súng lục · Chạy siêu nhanh + 1-Tap HS'],
    ['glock18', 'Glock-18 Auto', 'pistol', 'common', 100, 20, 95, 780, 21, 44, 16.0, 58, 1, 1, 0, 0, 0x20252C, 0x64748B, 0, 0, 0.9, 0, 0xFFFFFF, 1.32, 'Chạy nhanh nhất game · Xả 20 viên liên thanh'],
    ['usp', 'USP-S Agent', 'pistol', 'common', 100, 12, 170, 760, 34, 78, 15.8, 56, 0, 1, 0, 0, 0x1F242C, 0x38BDF8, 0, 1, 1.12, 0, 0xE0F2FE, 1.26, 'Giảm thanh chuẩn điệp viên · Nạp 0.76s'],
    ['p250', 'P250 Pocket', 'pistol', 'common', 100, 13, 165, 780, 32, 70, 15.8, 58, 0, 1, 0, 0, 0x2E3540, 0x94A3B8, 0, 0, 0.92, 0, 0xFFFFFF, 1.22, 'Nhẹ như lông hồng · Dứt điểm địch yếu máu'],
    ['fiveseven', 'Five-seveN', 'pistol', 'rare', 100, 20, 145, 820, 30, 68, 15.7, 56, 0, 1, 0, 0, 0x334155, 0x22C55E, 0, 0, 0.98, 0, 0x86EFAC, 1.24, '20 viên xuyên giáp · Dự phòng hoàn hảo'],
    ['tec9', 'Tec-9 Blitz', 'pistol', 'rare', 100, 18, 118, 860, 28, 60, 15.9, 58, 1, 1, 0, 0, 0x262C35, 0xEA580C, 0, 0, 1.04, 0, 0xFDBA74, 1.18, 'Tốc độ di chuyển bá đạo · Bắn auto'],
    ['cz75', 'CZ75-Auto', 'pistol', 'epic', 100, 16, 68, 920, 24, 52, 15.6, 58, 1, 1, 0, 0, 0x1E2530, 0xF43F5E, 0, 0, 0.96, 0, 0xFDA4AF, 1.3, 'Tiểu liên bỏ túi · Xả siêu tốc'],
    ['revolver', 'R8 Revolver', 'pistol', 'epic', 100, 8, 420, 1120, 82, 164, 15.2, 50, 0, 1, 0, 0, 0xCBD5E1, 0x92400E, 0, 0, 1.18, 0, 0xFDE047, 0.78, 'Pháo ổ quay 8 viên · Đau ngang Sniper'],
    ['m1911', 'M1911 Brass', 'pistol', 'common', 100, 10, 185, 800, 38, 82, 15.7, 56, 0, 1, 0, 0, 0x3A3D45, 0xC69A3B, 0, 0, 1.0, 0, 0xFDE68A, 1.08, 'Cổ điển mạ đồng · Đạn .45 cực đằm'],
    ['dualies', 'Dual Gold Eagles', 'pistol', 'legendary', 105, 16, 150, 960, 52, 112, 15.8, 54, 1, 1, 0.008, 0, 0xC69A3B, 0xFACC15, 0xFACC15, 0, 1.16, 0, 0xFACC15, 0.92, 'Đại bàng Hoàng Kim 16 viên · Siêu tốc & đau'],

    // ===== 8. SPECIAL / SCI-FI (10) =====
    ['railgun', 'X-7 Railgun', 'special', 'legendary', 95, 6, 620, 1300, 125, 240, 13.6, 20, 0, 1, 0, 1, 0x162032, 0x38BDF8, 0x38BDF8, 0, 1.24, 0, 0x38BDF8, 1.38, 'Pháo từ trường tia xanh · 1-shot siêu tốc'],
    ['plasma_rifle', 'Plasma AR-99', 'special', 'epic', 105, 32, 92, 1020, 39, 80, 13.4, 48, 1, 1, 0, 0, 0x1E1B4B, 0xA855F7, 0xC084FC, 0, 1.04, 0, 0xC084FC, 1.32, 'Đạn Plasma tím · Tốc bắn đều như máy'],
    ['laser_smg', 'Laser SMG Zeta', 'special', 'epic', 100, 45, 60, 960, 26, 56, 15.2, 54, 1, 1, 0, 0, 0x13222A, 0x22D3EE, 0x22D3EE, 1, 0.92, 0, 0x22D3EE, 1.4, 'Tia laser liên thanh · 45 viên cực mượt'],
    ['ion_cannon', 'Ion Heavy Cannon', 'special', 'legendary', 115, 12, 420, 1380, 88, 165, 12.1, 42, 0, 1, 0, 0, 0x1C1917, 0xFB923C, 0xF97316, 0, 1.18, 0, 0xFB923C, 0.72, 'Pháo Ion cam · 115 HP & đạn hủy diệt'],
    ['gauss_sniper', 'Gauss Sniper V4', 'special', 'legendary', 95, 7, 540, 1180, 115, 220, 13.8, 18, 0, 1, 0, 1, 0x0F172A, 0x34D399, 0x10B981, 1, 1.22, 0, 0x34D399, 1.28, 'Sniper điện từ xanh ngọc · Im lặng & deadly'],
    ['pulse_shotgun', 'Pulse Shotgun', 'special', 'epic', 110, 8, 390, 1180, 108, 172, 13.4, 56, 1, 6, 0.052, 0, 0x1F1830, 0xEC4899, 0xF472B6, 0, 1.0, 0, 0xF472B6, 1.18, 'Shotgun xung hồng · Bắn chùm 6 tia plasma'],
    ['photon_lmg', 'Photon LMG-X', 'special', 'legendary', 118, 90, 74, 1560, 29, 60, 12.0, 50, 1, 1, 0, 0, 0x172033, 0xFACC15, 0x38BDF8, 0, 1.16, 1, 0x7DD3FC, 1.25, 'Súng máy quang tử 90 viên · Xoay nòng sáng'],
    ['volt_pistol', 'Volt Pistol Arc', 'special', 'rare', 100, 16, 130, 800, 36, 78, 16.0, 56, 1, 1, 0, 0, 0x182230, 0x06B6D4, 0x22D3EE, 1, 0.96, 0, 0x22D3EE, 1.38, 'Súng lục hồ quang điện · Chạy như bay'],
    ['crossbow', 'Tactical Crossbow', 'special', 'rare', 100, 4, 520, 980, 108, 195, 14.5, 28, 0, 1, 0, 1, 0x3B2F22, 0x22C55E, 0x4ADE80, 1, 1.05, 0, 0x4ADE80, 1.34, 'Nỏ sát thủ im lặng · Zoom bắn 1 mũi bay màu'],
    ['nova_blade_gun', 'Nova Starfire', 'special', 'legendary', 110, 40, 68, 980, 34, 72, 14.8, 48, 1, 1, 0, 0, 0x2A1215, 0xFACC15, 0xEF4444, 0, 1.06, 0, 0xFACC15, 1.3, 'Vũ khí tối thượng · Sát thương & tốc độ đỉnh']
  ];

  const LIST = RAW.map(mk);
  const MAP = new Map();
  LIST.forEach((w) => MAP.set(w.id, w));

  function byId(id) {
    return MAP.get(id) || MAP.get('ak47') || LIST[0];
  }

  function getByCat(cat) {
    if (!cat || cat === 'all') return LIST.slice();
    return LIST.filter((w) => w.cat === cat);
  }

  window.KWeapons = {
    CATEGORIES,
    RARITY_META,
    STARTER_IDS,
    MAX_LOADOUT,
    UNLOCK_WORDS,
    LIST,
    byId,
    getByCat
  };
})();

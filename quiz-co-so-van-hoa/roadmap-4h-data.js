/*
 * LMS Của NDT — Lộ trình 4 tiếng chinh phục Cơ Sở Văn Hóa Việt Nam (3 TC — 2026)
 * 240 phút · 4 Chặng × 60 phút · 12 Bước thực hành bám sát cấu trúc đề 2026:
 *   - 15 câu Trắc nghiệm cân bằng 4 chương (3,0đ)
 *   - Câu 1 Tự luận: 4 chủ đề Chương 1–2 (3,0đ)
 *   - Câu 2 Tự luận: 4 chủ đề Chương 3–4 (4,0đ)
 * Toàn bộ kiến thức đối chiếu 100% với study-data.js, mindmap-data.js & data.js.
 */
window.CSVH_ROADMAP_4H = {
  totalMinutes: 240,
  title: "Lộ trình 4 tiếng chinh phục Cơ Sở Văn Hóa Việt Nam",
  subtitle: "Ôn nước rút 240 phút chia làm 4 chặng × 60 phút (12 bước có bấm giờ & nút mở thẳng tài liệu, Mind Map, câu trắc nghiệm và đề thi thử). Bám sát cấu trúc đề 2026 hướng tới mục tiêu 8,5–10 điểm.",
  paretoChips: [
    "3,0đ · 15 câu TN cân bằng 4 chương (4–4–4–3)",
    "3,0đ · Câu 1 TL (4 chủ đề Ch.1–2)",
    "4,0đ · Câu 2 TL (4 chủ đề Ch.3–4)"
  ],
  stages: [
    {
      id: "st-1",
      hourLabel: "Chặng 1 · Giờ 1 (00:00–01:00 · 60 phút)",
      title: "Khung xương toàn khóa & Mở khóa Chương 1",
      badge: "Chủ đề 1–2 · 1,5–3,0đ TL + 4 câu TN",
      tone: "teal",
      breakNote: "Cuối bước 3 (sau ~30–60 phút học): đứng dậy vươn vai và cho mắt nghỉ 5 phút nhìn xa.",
      steps: [
        {
          id: "rm-1",
          minutes: 10,
          title: "Quét Mind Map Tổng hợp & cấu trúc đề 2026",
          goal: "Nắm toàn cảnh 8 chủ đề cốt lõi, biết rõ chủ đề nào thuộc Câu 1 (3,0đ), chủ đề nào thuộc Câu 2 (4,0đ) và rà khung đề cương 2026–2027.",
          keywords: ["8 chủ đề trọng tâm", "15 TN (3,0đ)", "Câu 1: Ch.1–2 (3,0đ)", "Câu 2: Ch.3–4 (4,0đ)"],
          actions: [
            { type: "mm", arg1: 0, label: "🗺️ Mind Map Tổng hợp" },
            { type: "study", arg1: "syllabus2026", label: "📑 Đề cương 2026–2027" }
          ]
        },
        {
          id: "rm-2",
          minutes: 25,
          title: "Nắm chắc Chủ đề 1 & Chủ đề 2 (Chương 1)",
          goal: "Hiểu mối liên hệ 4 đặc trưng → 4 chức năng văn hóa; phân biệt rõ Văn hóa – Văn vật – Văn hiến – Văn minh; đặc điểm loại hình văn hóa gốc nông nghiệp, 6 vùng văn hóa & 3 lớp tiến trình.",
          keywords: ["Hệ thống → Tổ chức", "Giá trị → Điều chỉnh", "Nhân sinh → Giao tiếp", "Lịch sử → Giáo dục", "Văn vật / Văn hiến / Văn minh", "6 vùng · 3 lớp văn hóa"],
          actions: [
            { type: "mm", arg1: 1, label: "🗺️ Mind Map CĐ 1" },
            { type: "mm", arg1: 2, label: "🗺️ Mind Map CĐ 2" },
            { type: "study", arg1: "study-ch1", label: "📖 Tài liệu Ch.1" }
          ]
        },
        {
          id: "rm-3",
          minutes: 25,
          title: "Luyện 25 câu TN Chương 1 & tự nhớ dàn ý CĐ 1–2",
          goal: "Phản xạ nhanh phần trắc nghiệm nặng nhất (492 câu Ch.1) và kiểm tra khả năng gọi lại luận điểm chính + ví dụ của Chủ đề 1 và Chủ đề 2. Nghỉ mắt 5 phút sau khi xong.",
          keywords: ["Trọng tình – đức – văn – nữ", "Tổng hợp & biện chứng", "Dung hợp", "Ví dụ thực tiễn"],
          actions: [
            { type: "drill", arg1: 1, arg2: 25, label: "🎯 Luyện 25 câu TN Ch.1" },
            { type: "essays", arg1: "ch12", arg2: true, label: "✍️ Tự nhớ Dàn ý CĐ 1–2" },
            { type: "study", arg1: "proverbs", label: "📜 Kho 50 Tục ngữ – Ca dao" }
          ]
        }
      ]
    },
    {
      id: "st-2",
      hourLabel: "Chặng 2 · Giờ 2 (01:00–02:00 · 60 phút)",
      title: "Chốt sạch Câu 1 Tự luận · Chương 2",
      badge: "Chủ đề 3–4 · Trọn 3,0đ TL + 4 câu TN",
      tone: "emerald",
      breakNote: "Cuối bước 6: đứng dậy đi lại, uống nước và nghỉ mắt 5 phút trước khi bước sang Câu 2.",
      steps: [
        {
          id: "rm-4",
          minutes: 25,
          title: "Chinh phục Chủ đề 3 (Âm Dương) & Chủ đề 4 (Ngũ Hành)",
          goal: "Thuộc chắc 2 quy luật Âm Dương (Tương hiện, Tương hóa), quy luật hướng hòa, Hà Đồ là cơ sở Ngũ Hành, vòng Tương sinh – Tương khắc và ví dụ ứng dụng trong phong tục.",
          keywords: ["Tương hiện (thành tố)", "Tương hóa (quan hệ)", "Hướng hòa quân bình", "Hà Đồ", "Tương sinh · Tương khắc", "Bánh chưng – Bánh giầy"],
          actions: [
            { type: "mm", arg1: 3, label: "🗺️ Mind Map CĐ 3" },
            { type: "mm", arg1: 4, label: "🗺️ Mind Map CĐ 4" },
            { type: "study", arg1: "study-ch2", label: "📖 Tài liệu Ch.2" }
          ]
        },
        {
          id: "rm-5",
          minutes: 15,
          title: "Khóa chặt Lịch Âm Dương & hệ đếm Can Chi",
          goal: "Ghi nhớ cấu trúc 10 Thiên can × 12 Địa chi = lục thập hoa giáp (60 năm), công thức năm nhuận âm lịch (chia 19 dư 0/3/6/9/11/14/17) và tháng đầu năm lịch Việt cổ.",
          keywords: ["10 Can × 12 Chi = 60 năm", "Chia 19 dư 0/3/6/9/11/14/17", "19 năm 7 tháng nhuận", "Tháng Dần / Tý (Việt cổ)"],
          actions: [
            { type: "study", arg1: "study-ch2", label: "📅 Đọc Lịch & Can Chi Ch.2" }
          ]
        },
        {
          id: "rm-6",
          minutes: 20,
          title: "Quét 25 câu TN Ch.2 & tự kiểm tra đủ 4 CĐ Câu 1",
          goal: "Ôn 25/93 câu Chương 2 (tỉ lệ ra đề cao nhất: 4/93 câu trong 1 đề!). Sau đó bật chế độ Che nội dung kiểm tra đủ 4 chủ đề Câu 1 (3,0đ). Nghỉ mắt 5 phút.",
          keywords: ["4/15 câu TN thuộc Ch.2", "Mở – Thân – Kết", "Đủ 4 CĐ Ch.1–2"],
          actions: [
            { type: "drill", arg1: 2, arg2: 25, label: "🎯 Luyện 25 câu TN Ch.2" },
            { type: "essays", arg1: "ch12", arg2: true, label: "✍️ Kiểm tra 4 CĐ Câu 1 (3,0đ)" }
          ]
        }
      ]
    },
    {
      id: "st-3",
      hourLabel: "Chặng 3 · Giờ 3 (02:00–03:00 · 60 phút)",
      title: "Bứt phá Câu 2 Tự luận · Chương 3–4–5",
      badge: "Trọng số lớn nhất: 4,0đ TL + 7 câu TN",
      tone: "amber",
      breakNote: "Cuối bước 9: nghỉ mắt 5 phút, thả lỏng cổ vai gáy trước chặng gỡ bẫy và thi thử.",
      steps: [
        {
          id: "rm-7",
          minutes: 20,
          title: "Nắm trọn Chủ đề 5 (Làng xã) & Chủ đề 6 (Tín ngưỡng)",
          goal: "So sánh Tính cộng đồng (Sân đình – Bến nước – Cây đa) và Tính tự trị (Lũy tre làng), mặt tích cực – hạn chế; Tín ngưỡng Phồn thực, Thờ Mẫu, 3 cấp độ sùng bái con người, Tứ bất tử & 9 dịp Lễ Tết.",
          keywords: ["Sân đình · Bến nước · Cây đa", "Lũy tre làng", "Phép vua thua lệ làng", "Phồn thực (Nõ nường)", "Tứ bất tử", "9 dịp Lễ Tết"],
          actions: [
            { type: "mm", arg1: 5, label: "🗺️ Mind Map CĐ 5" },
            { type: "mm", arg1: 6, label: "🗺️ Mind Map CĐ 6" },
            { type: "study", arg1: "study-ch3", label: "📖 Tài liệu Ch.3" },
            { type: "study", arg1: "deep", label: "⭐ 5 Chuyên đề sâu" }
          ]
        },
        {
          id: "rm-8",
          minutes: 20,
          title: "Nắm trọn Chủ đề 7 (Ẩm thực) & Chủ đề 8 (Chăm & Giao lưu)",
          goal: "Cơ cấu cơm – rau – cá – thịt, 5 đặc trưng ẩm thực, Mặc – Ở – Đi lại sông nước; Kiến trúc gạch nung Kalan, núi thiêng Mêru, Vũ nữ Trà Kiệu, Linga–Yoni; Tam giáo & Kitô giáo (1533, 1658).",
          keywords: ["Cơm – Rau – Cá (– Thịt)", "Tổng hợp · Biện chứng", "Đi lại sông nước", "Tháp Kalan · Mêru", "Linga–Yoni · Trà Kiệu", "Kitô giáo 1533 · 1658"],
          actions: [
            { type: "mm", arg1: 7, label: "🗺️ Mind Map CĐ 7" },
            { type: "mm", arg1: 8, label: "🗺️ Mind Map CĐ 8" },
            { type: "study", arg1: "study-ch4", label: "📖 Ch.4 MTTN" },
            { type: "study", arg1: "study-ch5", label: "📖 Ch.5 MTXH" },
            { type: "study", arg1: "deep", label: "⭐ 5 Chuyên đề sâu" }
          ]
        },
        {
          id: "rm-9",
          minutes: 20,
          title: "Luyện 20 câu Ch.3 + 20 câu Ch.4 & tự nhớ 4 CĐ Câu 2",
          goal: "Giữ nhịp phản xạ trên hai chương có tổng 595 câu TN (418 Ch.3 + 177 Ch.4), rồi che dàn ý kiểm tra thuộc 4 chủ đề Câu 2 (4,0đ). Nghỉ mắt 5 phút.",
          keywords: ["7/15 câu TN từ Ch.3–4", "Trọng tâm 4,0đ Tự luận", "Dẫn chứng tục ngữ & hiện vật"],
          actions: [
            { type: "drill", arg1: 3, arg2: 20, label: "🎯 Luyện 20 câu Ch.3" },
            { type: "drill", arg1: 4, arg2: 20, label: "🎯 Luyện 20 câu Ch.4" },
            { type: "essays", arg1: "ch34", arg2: true, label: "✍️ Tự nhớ 4 CĐ Câu 2 (4,0đ)" },
            { type: "study", arg1: "proverbs", label: "📜 Kho 50 Tục ngữ – Ca dao" }
          ]
        }
      ]
    },
    {
      id: "st-4",
      hourLabel: "Chặng 4 · Giờ 4 (03:00–04:00 · 60 phút)",
      title: "Gỡ 8 Bẫy Kinh Điển & Thực Chiến Chốt 8,5–10đ",
      badge: "Tổng duyệt & Thi thử chuẩn đề 2026",
      tone: "rose",
      breakNote: "Sau khi xong bước 12: nghỉ mắt 5 phút, không nhồi thêm trước giờ vào phòng thi thật.",
      steps: [
        {
          id: "rm-10",
          minutes: 10,
          title: "Quét 8 Bẫy Trắc Nghiệm & 3 nguyên tắc Tự luận",
          goal: "Khóa chặt 8 chỗ hay mất điểm nhất: định nghĩa VH Hồ Chí Minh, đặc trưng dương, Văn hiến/Văn vật/Văn minh, năm nhuận, tháng đầu năm, khăn tang, chùa Dâu và Thiền phái Trúc Lâm.",
          keywords: ["Hồ Chí Minh (1943)", "Văn hiến vs Văn vật", "Khăn tang", "Chùa Dâu (Tứ Pháp)", "Trúc Lâm (Trần Nhân Tông)"],
          actions: [
            { type: "study", arg1: "traps", label: "⚠️ Đọc 8 Bẫy Trắc Nghiệm" }
          ]
        },
        {
          id: "rm-11",
          minutes: 15,
          title: "Quét sạch câu làm sai hoặc thi nhanh 30 câu tổng hợp",
          goal: "Loại bỏ triệt để lỗ hổng vừa gặp ở 3 chặng trước; nếu chưa có câu sai thì làm nhanh 30 câu trộn toàn ngân hàng 1.180 câu.",
          keywords: ["Gỡ câu sai 100%", "Giữ độ chính xác ≥ 85%", "Không chọn theo cảm tính"],
          actions: [
            { type: "wrong", label: "🔁 Xử lý câu làm sai" },
            { type: "quick30", label: "⚡ Thi nhanh 30 câu tổng hợp" }
          ]
        },
        {
          id: "rm-12",
          minutes: 35,
          title: "Thực chiến 1 Đề thi thử chuẩn 2026 (thang 10 điểm)",
          goal: "Làm nghiêm túc 15 câu TN + lập nhanh dàn ý 2 câu TL đúng cấu trúc Mở – Thân – Kết + dẫn chứng rồi tự chấm Rubric. Mục tiêu ≥ 8,5/10đ.",
          keywords: ["15 TN = 3,0đ", "Câu 1 TL = 3,0đ", "Câu 2 TL = 4,0đ", "Mục tiêu ≥ 8,5/10đ"],
          actions: [
            { type: "exam2026", label: "🚀 Thi thử chuẩn Đề 2026 (10đ)" }
          ]
        }
      ]
    }
  ],
  examRoomStrategy: [
    { window: "00–10 phút", label: "15 câu Trắc nghiệm (3,0đ)", tip: "Làm câu chắc trước, gạch từ khóa bẫy (không, ngoại trừ, đầu tiên, sớm nhất), câu phân vân quay lại sau." },
    { window: "10–30 phút", label: "Câu 1 Tự luận · Ch.1–2 (3,0đ)", tip: "Phác dàn ý 2 phút → viết đủ Mở (định nghĩa) – Thân (luận điểm đánh số + in đậm từ khóa) – Kết (ý nghĩa)." },
    { window: "30–55 phút", label: "Câu 2 Tự luận · Ch.3–4 (4,0đ)", tip: "Đây là câu nặng điểm nhất: dành trọn 25 phút, mỗi ý gắn 1–2 câu ca dao/tục ngữ hoặc hiện vật cụ thể." },
    { window: "55–60 phút", label: "Rà soát & Chốt bài", tip: "Đếm lại đủ 15 đáp án TN, kiểm tra tên riêng/mốc năm/cặp từ khóa (tương hiện – tương hóa, Linga – Yoni, Thọ Mai gia lễ)." }
  ]
};

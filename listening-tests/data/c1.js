/*
 * CEFR Listening C1 — Authentic Exam Format (4 parts, 30 questions/test, 40 min).
 * 5 full original tests (150 questions total). Zero copyrighted text copied.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.C1 = [
  {
    "id": "c1-t1",
    "level": "C1",
    "index": 1,
    "free": true,
    "durationMin": 40,
    "title": "Algorithmic Journalism & Newsroom Ethics",
    "topic": "Media & Technology",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Multiple Choice (Three Paired Extracts)",
        "instructions": "You will hear three different extracts. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "qId": "c1-t1-q1",
            "extractGroup": "e1",
            "speaker": "Claire (Managing Editor)",
            "voice": "female_uk",
            "text": "I know the board wants us to automate overnight breaking-news briefs, Julian, and frankly I'm not objecting on the grounds of job security. What keeps me awake is how subtly a template smooths over uncertainty when the facts on the ground are still contested."
          },
          {
            "qId": "c1-t1-q1",
            "extractGroup": "e1",
            "speaker": "Julian (Digital Lead)",
            "voice": "male_uk",
            "text": "Fair point, though the prototype only pulls from verified wire feeds. Nobody's proposing letting it speculate on motives or publish uncorroborated eyewitness rumours at three in the morning."
          },
          {
            "qId": "c1-t1-q2",
            "extractGroup": "e1",
            "speaker": "Claire (Managing Editor)",
            "voice": "female_uk",
            "text": "Even verified wires contradict one another during a fast-moving rail outage or diplomatic walkout. When a junior sub-editor sees polished prose already waiting in the CMS, the temptation to hit publish rather than ring the regional bureau is enormous."
          },
          {
            "qId": "c1-t1-q2",
            "extractGroup": "e1",
            "speaker": "Julian (Digital Lead)",
            "voice": "male_uk",
            "text": "So maybe we're solving the wrong bottleneck. If the model flags discrepancies in bold instead of drafting slick paragraphs, it forces the check instead of encouraging complacency."
          },
          {
            "qId": "c1-t1-q3",
            "extractGroup": "e2",
            "speaker": "Tessa (Host)",
            "voice": "female_us",
            "text": "People assume publishers are holding out for astronomical windfalls when they refuse blanket AI scraping deals. How realistic are the licensing figures actually on the table right now?"
          },
          {
            "qId": "c1-t1-q3",
            "extractGroup": "e2",
            "speaker": "David (Media-Law Scholar)",
            "voice": "male_us",
            "text": "Far more modest than the headlines suggest. In the handful of settlements we've tracked, annual payouts typically replace roughly four to six percent of a regional paper's subscription base—hardly a rescue package, though welcome liquidity for archival digitisation."
          },
          {
            "qId": "c1-t1-q4",
            "extractGroup": "e2",
            "speaker": "Tessa (Host)",
            "voice": "female_us",
            "text": "Which raises the question of whether signing a lump-sum deal actually locks a newsroom out of future leverage."
          },
          {
            "qId": "c1-t1-q4",
            "extractGroup": "e2",
            "speaker": "David (Media-Law Scholar)",
            "voice": "male_us",
            "text": "Precisely. Once a publisher accepts a flat buyout without per-query attribution clauses, it surrenders visibility into how its back catalogue informs commercial answers downstream. You've monetised the archive once, yet forfeited any ongoing claim when user habits migrate away from your homepage."
          },
          {
            "qId": "c1-t1-q5",
            "extractGroup": "e3",
            "speaker": "Liam (Investigative Reporter)",
            "voice": "male_au",
            "text": "With ninety thousand leaked municipal invoices dumped on our server, there's no physical way two reporters can read them before the council vote. Using semantic clustering merely surfaces patterns we'd miss until next spring."
          },
          {
            "qId": "c1-t1-q5",
            "extractGroup": "e3",
            "speaker": "Priya (Senior Correspondent)",
            "voice": "female_uk",
            "text": "I'm fine using clustering to map recurring shell companies, Liam, provided we don't outsource the evidentiary judgement. Last autumn another outlet ran with a clustering alert that grouped unrelated charity refunds under the same contractor's postcode."
          },
          {
            "qId": "c1-t1-q6",
            "extractGroup": "e3",
            "speaker": "Liam (Investigative Reporter)",
            "voice": "male_au",
            "text": "Right, that's why I'm keeping raw OCR exports beside every summary. The software acts as an impatient intern handing us folders to interrogate, never as a source we quote in print."
          },
          {
            "qId": "c1-t1-q6",
            "extractGroup": "e3",
            "speaker": "Priya (Senior Correspondent)",
            "voice": "female_uk",
            "text": "Then we agree on the dividing line: accelerate the search, document the prompts in our methodology notes, and let human reporting bear the weight of every allegation."
          }
        ],
        "questions": [
          {
            "id": "c1-t1-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — Two editors discussing automated overnight briefs",
            "skill": "negation",
            "prompt": "Why does Claire say she is hesitant to automate overnight breaking-news briefs?",
            "options": [
              "Automated text can make uncertain reports sound deceptively settled.",
              "Newsroom reporters will soon be replaced across the night desk.",
              "The prototype routinely invents unverified eyewitness quotes."
            ],
            "answer": 0,
            "evidence": "how subtly a template smooths over uncertainty when the facts on the ground are still contested",
            "whyWrong": {
              "1": "Claire nói rõ cô không phản đối vì nỗi lo mất việc ('not objecting on the grounds of job security').",
              "2": "Julian giải thích bản mẫu chỉ lấy từ nguồn tin đã xác minh và không suy đoán hay đăng tin đồn chưa kiểm chứng."
            },
            "fixTip": "Nghe cấu trúc phủ định 'not objecting on the grounds of...' để loại bẫy về nhân sự, rồi tập trung vào phần sau 'What keeps me awake is...'.",
            "vocabTags": [
              "smooth over",
              "contested facts",
              "breaking-news brief"
            ]
          },
          {
            "id": "c1-t1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What do the two editors ultimately imply about newsroom workflows?",
            "options": [
              "Junior sub-editors should be banned from publishing overnight.",
              "Regional bureaus respond too slowly to rely on wire services.",
              "Tools designed for speed can weaken editorial verification habits."
            ],
            "answer": 2,
            "evidence": "If the model flags discrepancies in bold instead of drafting slick paragraphs, it forces the check instead of encouraging complacency.",
            "whyWrong": {
              "0": "Không ai đề xuất cấm biên tập viên trẻ xuất bản tin đêm, họ chỉ cảnh báo cám dỗ bấm đăng khi văn bản quá trau chuốt.",
              "1": "Bản gốc không hề chê văn phòng địa phương chậm; vấn đề là người biên tập ngại gọi kiểm chứng."
            },
            "fixTip": "Kết hợp lo lắng của Claire ('temptation to hit publish') và từ 'complacency' của Julian để suy ra nhận định ngầm về thói quen kiểm chứng.",
            "vocabTags": [
              "discrepancies",
              "complacency",
              "slick paragraphs"
            ]
          },
          {
            "id": "c1-t1-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — Podcast on AI licensing deals for news archives",
            "skill": "detail_num",
            "prompt": "According to David, how significant are typical annual licensing payouts for regional papers?",
            "options": [
              "They are large enough to cover entire newsroom budgets.",
              "They generally match only a small fraction of subscription revenue.",
              "They surpass the headlines publishers had originally demanded."
            ],
            "answer": 1,
            "evidence": "annual payouts typically replace roughly four to six percent of a regional paper's subscription base",
            "whyWrong": {
              "0": "David nói rõ đây 'hardly a rescue package', không thể trang trải toàn bộ ngân sách.",
              "2": "Ngược lại, con số thực tế khiêm tốn hơn nhiều so với những gì báo chí nêu ('Far more modest than the headlines suggest')."
            },
            "fixTip": "Bắt cụm số 'four to six percent' đi kèm 'subscription base' và đối chiếu với cách diễn đạt lại 'small fraction of subscription revenue'.",
            "vocabTags": [
              "annual payouts",
              "subscription base",
              "liquidity"
            ]
          },
          {
            "id": "c1-t1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What drawback of flat buyout agreements does David highlight?",
            "options": [
              "Publishers lose ongoing oversight and bargaining power as traffic shifts.",
              "Readers are barred from searching historical newspaper editions online.",
              "Media outlets must repay fees whenever commercial chatbots cite errors."
            ],
            "answer": 0,
            "evidence": "it surrenders visibility into how its back catalogue informs commercial answers downstream",
            "whyWrong": {
              "1": "Bài nghe không đề cập việc độc giả bị cấm tra cứu kho lưu trữ trực tuyến.",
              "2": "Không có điều khoản hoàn phí nào được nhắc đến trong phần trích đoạn này."
            },
            "fixTip": "Chú ý cặp đồng nghĩa học thuật: 'surrenders visibility' ↔ 'lose ongoing oversight' và 'forfeited any ongoing claim' ↔ 'bargaining power'.",
            "vocabTags": [
              "flat buyout",
              "back catalogue",
              "per-query attribution"
            ]
          },
          {
            "id": "c1-t1-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — Reporters debating automated leak triage",
            "skill": "distractor",
            "prompt": "Why does Priya mention a rival newsroom's mistake from the previous autumn?",
            "options": [
              "To argue that municipal invoice leaks are rarely worth investigating.",
              "To show why OCR exports should be deleted after clustering.",
              "To warn against treating automated groupings as verified proof."
            ],
            "answer": 2,
            "evidence": "provided we don't outsource the evidentiary judgement",
            "whyWrong": {
              "0": "Priya không hề phủ nhận giá trị cuộc điều tra; cô vẫn đồng ý dùng phần mềm phân nhóm công ty vỏ bọc.",
              "1": "Liam giữ bản gốc OCR để đối chiếu, không phải xóa đi sau khi phân nhóm."
            },
            "fixTip": "Nghe ví dụ lỗi hoàn tiền từ thiện bị gom sai theo mã bưu điện để hiểu nó minh họa cho câu điều kiện 'provided we don't outsource...'.",
            "vocabTags": [
              "semantic clustering",
              "evidentiary judgement",
              "shell companies"
            ]
          },
          {
            "id": "c1-t1-q6",
            "num": 6,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the main principle both reporters settle on at the end of Extract Three?",
            "options": [
              "Automated prompts must remain strictly confidential in investigative pieces.",
              "Software may speed up discovery, yet humans remain accountable for claims.",
              "Reporters should wait until next spring to examine leaked documents manually."
            ],
            "answer": 1,
            "evidence": "accelerate the search, document the prompts in our methodology notes, and let human reporting bear the weight of every allegation",
            "whyWrong": {
              "0": "Ngược lại, Priya nhấn mạnh cần công khai ghi chép prompt trong phần phương pháp ('document the prompts').",
              "2": "Đợi đến mùa xuân năm sau chỉ là viễn cảnh bất khả thi mà Liam dùng để giải thích lý do phải dùng công cụ lọc."
            },
            "fixTip": "Tóm tắt câu kết của Priya ('dividing line'): máy tăng tốc tìm kiếm, con người chịu trách nhiệm toàn bộ cho cáo buộc.",
            "vocabTags": [
              "dividing line",
              "methodology notes",
              "allegation"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion (Keynote Address)",
        "instructions": "You will hear Dr Hannah Gallagher speaking at a European journalism conference about algorithmic news curation. For questions 7–14, complete the sentences with a word or short phrase.",
        "formTitle": "Rebuilding Human Judgement in Algorithmic Newsrooms",
        "multiExtract": false,
        "script": [
          {
            "qId": "c1-t1-q7",
            "speaker": "Dr Hannah Gallagher",
            "voice": "female_uk",
            "text": "Good morning, everyone. When we audited twelve national outlets two winters ago, one figure startled even seasoned editors: fully 68 percent of mobile readers arrived at their first daily article through an algorithmic recommendation feed rather than the front page."
          },
          {
            "qId": "c1-t1-q8",
            "speaker": "Dr Hannah Gallagher",
            "voice": "female_uk",
            "text": "Naturally, engineering teams optimised for whatever kept phones lit. Yet raw clicks proved noisy, so most recommendation stacks pivoted quietly towards dwell time—a metric that sounded virtuous until editors noticed outrage threads hold attention far longer than nuanced budget explainers."
          },
          {
            "qId": "c1-t1-q9",
            "speaker": "Dr Hannah Gallagher",
            "voice": "female_uk",
            "text": "In our own newsroom pilot, we resisted the urge to add yet another personalisation widget. Instead, we scaled back and completely scrapped automated push alerts for opinion columns, keeping notifications strictly for major public-interest developments."
          },
          {
            "qId": "c1-t1-q10",
            "speaker": "Dr Hannah Gallagher",
            "voice": "female_uk",
            "text": "Before rolling out any ranking tweak, we convened a small panel pairing data scientists with desk editors. People kept calling it a compliance committee, which sounded dreadfully bureaucratic, so we formally titled the process an editorial audit to keep journalistic standards front and centre."
          },
          {
            "qId": "c1-t1-q11",
            "speaker": "Dr Hannah Gallagher",
            "voice": "female_uk",
            "text": "Early critics predicted that endless testing would paralyse daily publishing. In practice, every ranking change underwent a bounded trial lasting six weeks, long enough to capture weekday and weekend reading cycles without stalling urgent coverage."
          },
          {
            "qId": "c1-t1-q12",
            "speaker": "Dr Hannah Gallagher",
            "voice": "female_uk",
            "text": "I won't pretend the cultural shift felt effortless. Veterans rarely marched into my office shouting in open rebellion; rather, the initial mood was one of quiet resentment, particularly among reporters who feared losing direct contact with their regular readership."
          },
          {
            "qId": "c1-t1-q13",
            "speaker": "Dr Hannah Gallagher",
            "voice": "female_uk",
            "text": "What helped win sceptics over was greater candour with the audience itself. Whenever machine translation or summarisation touched a story, readers saw a concise confidence note directly beneath the byline explaining exactly what a reporter had cross-checked."
          },
          {
            "qId": "c1-t1-q14",
            "speaker": "Dr Hannah Gallagher",
            "voice": "female_uk",
            "text": "Traffic dipped marginally in the first quarter, I admit. Yet subscriptions renewed at record rates a year later—reminding us that a newsroom's real competitive asset in an automated era isn't viral reach, it's durable trust."
          }
        ],
        "questions": [
          {
            "id": "c1-t1-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "A study of twelve national outlets found that ______ of mobile readers began their daily reading via an algorithmic feed.",
            "hint": "Tỷ lệ phần trăm (vd: 68 percent)",
            "answer": "68 percent",
            "accept": [
              "68 percent",
              "68%",
              "sixty-eight percent",
              "sixty eight percent"
            ],
            "evidence": "fully 68 percent of mobile readers arrived at their first daily article through an algorithmic recommendation feed",
            "whyWrong": "Đừng nhầm số lượng 'twelve national outlets' (đã có trong đề) với tỷ lệ độc giả '68 percent'.",
            "fixTip": "Nghe dấu hiệu nhấn mạnh 'one figure startled even seasoned editors: fully...' để chép đúng con số và đơn vị phần trăm.",
            "vocabTags": [
              "recommendation feed",
              "seasoned editors"
            ]
          },
          {
            "id": "c1-t1-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Engineering teams moved away from raw clicks and prioritised ______ as a supposedly better engagement indicator.",
            "hint": "Cụm 2 từ chỉ thời lượng đọc",
            "answer": "dwell time",
            "accept": [
              "dwell time",
              "reading dwell time"
            ],
            "evidence": "so most recommendation stacks pivoted quietly towards dwell time",
            "whyWrong": "Bẫy là từ 'raw clicks' (đã bị bỏ qua vì nhiễu) hoặc 'outrage threads' (hệ quả tiêu cực của chỉ số này).",
            "fixTip": "Để ý cụm chuyển hướng 'pivoted quietly towards...' để điền đúng thuật ngữ đo lường tương tác.",
            "vocabTags": [
              "dwell time",
              "outrage threads",
              "raw clicks"
            ]
          },
          {
            "id": "c1-t1-q9",
            "num": 9,
            "type": "gap",
            "skill": "negation",
            "prompt": "During its pilot, the newsroom eliminated automated ______ specifically for opinion columns.",
            "hint": "Cụm 2 từ chỉ thông báo trên điện thoại",
            "answer": "push alerts",
            "accept": [
              "push alerts",
              "automated push alerts",
              "alerts"
            ],
            "evidence": "completely scrapped automated push alerts for opinion columns",
            "whyWrong": "Đừng điền 'personalisation widget' vì tòa soạn chỉ không thêm mới chứ không xóa tính năng đó cho chuyên mục bình luận.",
            "fixTip": "Nghe động từ mạnh 'completely scrapped' đồng nghĩa với 'eliminated' trong câu hỏi.",
            "vocabTags": [
              "push alerts",
              "opinion columns",
              "public-interest"
            ]
          },
          {
            "id": "c1-t1-q10",
            "num": 10,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Rather than a compliance committee, the cross-disciplinary review was officially called an ______.",
            "hint": "Cụm 2 từ chỉ quy trình rà soát báo chí",
            "answer": "editorial audit",
            "accept": [
              "editorial audit",
              "an editorial audit"
            ],
            "evidence": "so we formally titled the process an editorial audit",
            "whyWrong": "Tên 'compliance committee' chỉ là cách gọi cũ bị mọi người chê cứng nhắc; đáp án phải là tên chính thức sau cụm 'formally titled'.",
            "fixTip": "Khi câu có cấu trúc 'Rather than X, called Y', lắng nghe sự sửa lại ngay sau 'so we formally titled...'.",
            "vocabTags": [
              "editorial audit",
              "compliance committee",
              "bureaucratic"
            ]
          },
          {
            "id": "c1-t1-q11",
            "num": 11,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Every adjustment to ranking algorithms was tested over a fixed period of ______.",
            "hint": "Khoảng thời gian (vd: six weeks)",
            "answer": "six weeks",
            "accept": [
              "six weeks",
              "6 weeks"
            ],
            "evidence": "every ranking change underwent a bounded trial lasting six weeks",
            "whyWrong": "Tránh nhầm với 'two winters ago' (thời điểm khảo sát) hoặc 'first quarter' (đề cập ở cuối bài).",
            "fixTip": "Khớp từ khóa 'fixed period' với 'bounded trial lasting...' để bắt đúng thời lượng thử nghiệm.",
            "vocabTags": [
              "bounded trial",
              "ranking change"
            ]
          },
          {
            "id": "c1-t1-q12",
            "num": 12,
            "type": "gap",
            "skill": "inference",
            "prompt": "Instead of open protest, experienced staff largely responded with ______ towards the new workflow.",
            "hint": "Cụm 2 từ diễn tả thái độ ngầm",
            "answer": "quiet resentment",
            "accept": [
              "quiet resentment"
            ],
            "evidence": "the initial mood was one of quiet resentment",
            "whyWrong": "'Open rebellion' xuất hiện ngay trước đó để bác bỏ (họ không nổi loạn công khai).",
            "fixTip": "Bắt nhịp tương phản 'rarely... rather...' để nắm đúng sắc thái cảm xúc không bộc lộ ồn ào.",
            "vocabTags": [
              "quiet resentment",
              "open rebellion",
              "readership"
            ]
          },
          {
            "id": "c1-t1-q13",
            "num": 13,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Articles involving automated translation or summaries displayed a short ______ under the author's name.",
            "hint": "Cụm 2 từ chỉ chú thích minh bạch",
            "answer": "confidence note",
            "accept": [
              "confidence note",
              "concise confidence note"
            ],
            "evidence": "readers saw a concise confidence note directly beneath the byline",
            "whyWrong": "Không điền 'byline' vì đề bài đã paraphrase cụm 'directly beneath the byline' thành 'under the author's name'.",
            "fixTip": "Tìm danh từ đứng ngay sau 'a concise' — chính xác là thành phần hiển thị thêm cho độc giả.",
            "vocabTags": [
              "confidence note",
              "byline",
              "cross-checked"
            ]
          },
          {
            "id": "c1-t1-q14",
            "num": 14,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Gallagher concludes that ______ matters more than viral traffic for sustaining newsrooms today.",
            "hint": "Cụm 2 từ chỉ giá trị cốt lõi",
            "answer": "durable trust",
            "accept": [
              "durable trust",
              "trust"
            ],
            "evidence": "isn't viral reach, it's durable trust",
            "whyWrong": "'Viral reach' là vế bị phủ định ('isn't viral reach'), không phải điều diễn giả đề cao.",
            "fixTip": "Câu kết của bài diễn thuyết thường đối chiếu 'isn't A, it's B' — B chính là thông điệp trung tâm.",
            "vocabTags": [
              "durable trust",
              "viral reach",
              "competitive asset"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Multiple Choice (In-Depth Interview)",
        "instructions": "You will hear a radio interview with Dr Nadia Benali, director of the Civic Media Lab, about newsroom ethics in the age of AI. For questions 15–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "c1-t1-q15",
            "speaker": "Owen Mercer (Host)",
            "voice": "male_uk",
            "text": "Nadia, welcome. Your lab has spent three years shadowing regional newsrooms adopting AI tools. What's the single biggest misconception outsiders hold about that transition?"
          },
          {
            "qId": "c1-t1-q15",
            "speaker": "Dr Nadia Benali",
            "voice": "female_us",
            "text": "Probably that technology imposes an identical blueprint everywhere. In reality, software simply magnifies whichever culture already exists inside a building: a rushed, click-chasing newsroom gets louder and sloppier, while a deliberate one uses automation to buy back reporting hours."
          },
          {
            "qId": "c1-t1-q16",
            "speaker": "Owen Mercer (Host)",
            "voice": "male_uk",
            "text": "So the oft-repeated fear that AI inevitably flattens journalistic voice doesn't hold up in your fieldwork?"
          },
          {
            "qId": "c1-t1-q16",
            "speaker": "Dr Nadia Benali",
            "voice": "female_us",
            "text": "I wouldn't say voice is immune, Owen. Where editors stop defending their house style, prose turns noticeably interchangeable. What I'm pushing back against is the claim that flattening is somehow baked into the code itself rather than into under-resourced management."
          },
          {
            "qId": "c1-t1-q17",
            "speaker": "Owen Mercer (Host)",
            "voice": "male_uk",
            "text": "You also examined audience reaction to disclosure banners. Did readers reward outlets that were upfront about automation?"
          },
          {
            "qId": "c1-t1-q17",
            "speaker": "Dr Nadia Benali",
            "voice": "female_us",
            "text": "It depended entirely on wording. Generic disclaimers saying 'AI assisted this story' actually made readers more suspicious because they hid what the machine did. By contrast, concrete statements—for instance, 'Audio transcribed automatically; quotations verified by reporter'—left credibility virtually untouched."
          },
          {
            "qId": "c1-t1-q18",
            "speaker": "Owen Mercer (Host)",
            "voice": "male_uk",
            "text": "That sounds surprisingly pragmatic. Yet some ethicists insist disclosure alone misses a deeper structural problem: newsrooms shrinking their entry-level pipelines."
          },
          {
            "qId": "c1-t1-q18",
            "speaker": "Dr Nadia Benali",
            "voice": "female_us",
            "text": "And I share that unease, honestly. Writing routine court briefs or council minutes used to be how cubs learned to smell a weak alibi. If those apprenticeships evaporate, where on earth will we find senior editors capable of auditing synthetic drafts ten years from now?"
          },
          {
            "qId": "c1-t1-q19",
            "speaker": "Owen Mercer (Host)",
            "voice": "male_uk",
            "text": "You tracked recruitment figures across forty mid-sized papers, didn't you? How steep was the contraction?"
          },
          {
            "qId": "c1-t1-q19",
            "speaker": "Dr Nadia Benali",
            "voice": "female_us",
            "text": "Early headlines claimed half of trainee roles vanished, which was wildly overstated. Our panel data showed roughly a 22 percent drop in entry-level hires over four years—still deeply troubling, though concentrated mainly in syndicated sports and earnings rewrites."
          },
          {
            "qId": "c1-t1-q20",
            "speaker": "Owen Mercer (Host)",
            "voice": "male_uk",
            "text": "If a young editor asked for one practical benchmark to judge whether their newsroom's AI policy is working, what would you suggest?"
          },
          {
            "qId": "c1-t1-q20",
            "speaker": "Dr Nadia Benali",
            "voice": "female_us",
            "text": "Watch whether reporters feel empowered to switch a tool off on deadline without begging a product manager for permission. True governance shows up when newsroom judgement retains the final veto under pressure."
          }
        ],
        "questions": [
          {
            "id": "c1-t1-q15",
            "num": 15,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What central misconception does Nadia challenge about newsrooms adopting AI?",
            "options": [
              "Regional papers lack the funding to license modern software.",
              "Rushed newsrooms stand to benefit most from automation.",
              "AI inevitably produces the same outcome regardless of newsroom culture.",
              "Reporting hours automatically expand whenever new tools arrive."
            ],
            "answer": 2,
            "evidence": "technology imposes an identical blueprint everywhere. In reality, software simply magnifies whichever culture already exists",
            "whyWrong": {
              "0": "Nadia không nói thiếu kinh phí mua phần mềm là hiểu lầm phổ biến nhất.",
              "1": "Ngược lại, tòa soạn chạy theo click sẽ trở nên cẩu thả hơn khi dùng AI.",
              "3": "Chỉ những tòa soạn cẩn trọng mới dùng tự động hóa để giải phóng thời gian tác nghiệp, không phải tự động xảy ra."
            },
            "fixTip": "Tìm câu trả lời trực tiếp cho 'single biggest misconception' và cụm đối chiếu 'identical blueprint' vs 'magnifies whichever culture'.",
            "vocabTags": [
              "misconception",
              "magnifies",
              "click-chasing"
            ]
          },
          {
            "id": "c1-t1-q16",
            "num": 16,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Nadia reject in her response about journalistic voice becoming flattened?",
            "options": [
              "The possibility that house styles can erode when poorly defended.",
              "The idea that uniform writing is an unavoidable property of the software.",
              "The observation that interchangeable prose sometimes appears online.",
              "The value of editors reviewing automated outputs before publication."
            ],
            "answer": 1,
            "evidence": "the claim that flattening is somehow baked into the code itself rather than into under-resourced management",
            "whyWrong": {
              "0": "Cô thừa nhận giọng văn sẽ mất bản sắc nếu biên tập viên ngừng bảo vệ phong cách tòa soạn ('Where editors stop defending...').",
              "2": "Cô công nhận văn phong có lúc trở nên giống hệt nhau ('turns noticeably interchangeable').",
              "3": "Cô đề cao vai trò quản lý và biên tập viên, không hề phủ nhận giá trị của họ."
            },
            "fixTip": "Nghe cụm 'What I'm pushing back against is...' để tách phần cô đồng ý (câu đầu) và điều cô bác bỏ thực sự.",
            "vocabTags": [
              "house style",
              "baked into",
              "interchangeable"
            ]
          },
          {
            "id": "c1-t1-q17",
            "num": 17,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What did the lab discover about disclosure labels on AI-assisted journalism?",
            "options": [
              "Audiences routinely ignored banners regardless of their wording.",
              "Readers preferred articles that omitted any mention of automation.",
              "Short labels always outperformed detailed methodological notes.",
              "Specific descriptions preserved trust far better than vague disclaimers."
            ],
            "answer": 3,
            "evidence": "Generic disclaimers saying 'AI assisted this story' actually made readers more suspicious",
            "whyWrong": {
              "0": "Phản ứng của độc giả phụ thuộc hoàn toàn vào câu chữ ('depended entirely on wording'), không phải phớt lờ.",
              "1": "Khi ghi cụ thể vai trò của máy và người, uy tín bài báo hầu như không bị ảnh hưởng.",
              "2": "Bản gốc so sánh mơ hồ ('generic') với cụ thể ('concrete'), không khẳng định ngắn luôn tốt hơn chi tiết."
            },
            "fixTip": "Đối chiếu 2 vế: 'Generic disclaimers' gây nghi ngờ ↔ 'concrete statements' giữ được độ tin cậy.",
            "vocabTags": [
              "disclosure banners",
              "generic disclaimers",
              "credibility"
            ]
          },
          {
            "id": "c1-t1-q18",
            "num": 18,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What long-term consequence of shrinking entry-level roles worries Nadia?",
            "options": [
              "Future senior editors may lack the grounding needed to spot flawed AI drafts.",
              "Local courts and councils will stop inviting young reporters to hearings.",
              "Experienced journalists will refuse to train apprentices in fact-checking.",
              "Synthetic drafts will eventually become legally inadmissible as sources."
            ],
            "answer": 0,
            "evidence": "If those apprenticeships evaporate, where on earth will we find senior editors capable of auditing synthetic drafts",
            "whyWrong": {
              "1": "Không có chi tiết nào nói tòa án hay hội đồng ngừng cho phóng viên trẻ dự phiên họp.",
              "2": "Vấn đề không phải phóng viên kỳ cựu từ chối đào tạo mà là các vị trí tập sự cơ bản đang biến mất.",
              "3": "Bản ghi âm không nhắc đến tính hợp pháp pháp lý của bản thảo tổng hợp."
            },
            "fixTip": "Đọc hiểu câu hỏi tu từ 'where on earth will we find...' như một lo ngại ngầm về sự đứt gãy thế hệ kiểm duyệt.",
            "vocabTags": [
              "apprenticeships",
              "synthetic drafts",
              "entry-level pipeline"
            ]
          },
          {
            "id": "c1-t1-q19",
            "num": 19,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What did Nadia's panel data actually reveal about trainee recruitment over four years?",
            "options": [
              "A sharp fifty-percent collapse across investigative journalism desks.",
              "A modest increase outside syndicated financial coverage.",
              "A decline of roughly twenty-two percent, mostly in routine rewrite beats.",
              "Complete stagnation across all forty mid-sized newspapers surveyed."
            ],
            "answer": 2,
            "evidence": "roughly a 22 percent drop in entry-level hires over four years",
            "whyWrong": {
              "0": "Con số 50% ('half of trainee roles') bị cô gọi là 'wildly overstated' — phóng đại quá mức.",
              "1": "Dữ liệu cho thấy sụt giảm, không phải tăng nhẹ.",
              "3": "Dữ liệu không dậm chân tại chỗ; mức giảm 22% là đáng lo ngại."
            },
            "fixTip": "Loại con số bẫy 'half' bị phủ nhận trước đó và chốt đúng '22 percent drop' cùng phạm vi 'syndicated sports and earnings rewrites'.",
            "vocabTags": [
              "panel data",
              "contraction",
              "syndicated"
            ]
          },
          {
            "id": "c1-t1-q20",
            "num": 20,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What benchmark does Nadia propose for testing genuine AI governance in a newsroom?",
            "options": [
              "Product managers must co-sign every investigative report before deadline.",
              "Journalists retain practical authority to halt a tool even under time pressure.",
              "Automated software is disabled completely during major breaking news.",
              "Reporters receive annual technical training from the product department."
            ],
            "answer": 1,
            "evidence": "True governance shows up when newsroom judgement retains the final veto under pressure",
            "whyWrong": {
              "0": "Ngược lại, cô nói phóng viên KHÔNG nên phải xin phép product manager khi tắt công cụ.",
              "2": "Cô không yêu cầu tắt phần mềm ở mọi tin nóng, chỉ nhấn mạnh quyền quyết định khi cần thiết.",
              "3": "Đào tạo kỹ thuật hàng năm không được nêu làm thước đo."
            },
            "fixTip": "Khớp cách paraphrase giữa 'retains the final veto under pressure' và 'practical authority to halt a tool even under time pressure'.",
            "vocabTags": [
              "final veto",
              "governance",
              "empowered"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Multiple Matching (Two Tasks)",
        "instructions": "You will hear five short extracts in which media professionals talk about introducing automated tools in their workplaces. For questions 21–25, choose from list A–H the main reason each speaker first adopted automation. For questions 26–30, choose from list A–H the unexpected outcome each speaker noticed afterwards.",
        "taskOneTitle": "Task One — Reason for initially adopting automated tools",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "to free reporters from repetitive data-formatting work"
          },
          {
            "key": "B",
            "text": "to match the speed of rival breaking-news outlets"
          },
          {
            "key": "C",
            "text": "to cut night-shift staffing costs permanently"
          },
          {
            "key": "D",
            "text": "to translate regional stories for overseas subscribers"
          },
          {
            "key": "E",
            "text": "to cope with a sudden spike in public submissions"
          },
          {
            "key": "F",
            "text": "to identify underperforming topics in audience analytics"
          },
          {
            "key": "G",
            "text": "to standardise legal disclaimers across podcasts"
          },
          {
            "key": "H",
            "text": "to preserve historical archives for academic licensing"
          }
        ],
        "taskTwoTitle": "Task Two — Unexpected consequence observed afterwards",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "higher reader complaints over inaccurate local names"
          },
          {
            "key": "B",
            "text": "unexpectedly stronger engagement with longer features"
          },
          {
            "key": "C",
            "text": "junior staff taking less initiative during quiet shifts"
          },
          {
            "key": "D",
            "text": "colleagues spending extra time correcting tone and phrasing"
          },
          {
            "key": "E",
            "text": "increased tips arriving from previously silent communities"
          },
          {
            "key": "F",
            "text": "advertisers threatening to pause digital sponsorships"
          },
          {
            "key": "G",
            "text": "editors reversing the rollout within the first quarter"
          },
          {
            "key": "H",
            "text": "surprising friction between editorial and product teams"
          }
        ],
        "multiExtract": true,
        "script": [
          {
            "qId": "c1-t1-q21",
            "qIds": [
              "c1-t1-q21",
              "c1-t1-q26"
            ],
            "extractGroup": "s1",
            "speaker": "Speaker 1 — Regional Editor",
            "voice": "female_au",
            "text": "Our council inbox used to overflow after planning consultations, so we bought a sorting model purely to cope when public letters tripled overnight—not to slash staff, despite what the union assumed."
          },
          {
            "qId": "c1-t1-q21",
            "qIds": [
              "c1-t1-q21",
              "c1-t1-q26"
            ],
            "extractGroup": "s1",
            "speaker": "Speaker 1 — Regional Editor",
            "voice": "female_au",
            "text": "What caught us off guard wasn't accuracy at all; it was how many residents in outlying estates started emailing tips once our response times halved."
          },
          {
            "qId": "c1-t1-q22",
            "qIds": [
              "c1-t1-q22",
              "c1-t1-q27"
            ],
            "extractGroup": "s2",
            "speaker": "Speaker 2 — Sports Desk Producer",
            "voice": "male_us",
            "text": "Every Saturday afternoon our rivals posted league round-ups minutes after the whistle, and our web desk simply couldn't keep pace manually. That competitive lag was the sole trigger for trialling automated match summaries."
          },
          {
            "qId": "c1-t1-q22",
            "qIds": [
              "c1-t1-q22",
              "c1-t1-q27"
            ],
            "extractGroup": "s2",
            "speaker": "Speaker 2 — Sports Desk Producer",
            "voice": "male_us",
            "text": "Trouble is, subscribers bombarded our inbox whenever the bot mangled village club spellings or nicknamed venues awkwardly. We never predicted local pride would sting quite that hard."
          },
          {
            "qId": "c1-t1-q23",
            "qIds": [
              "c1-t1-q23",
              "c1-t1-q28"
            ],
            "extractGroup": "s3",
            "speaker": "Speaker 3 — Audience Analytics Lead",
            "voice": "female_uk",
            "text": "Honestly, I pitched topic-clustering software because spreadsheets were blind to which policy beats quietly lost readers mid-paragraph. Pinpointing those weak spots was the entire mandate."
          },
          {
            "qId": "c1-t1-q23",
            "qIds": [
              "c1-t1-q23",
              "c1-t1-q28"
            ],
            "extractGroup": "s3",
            "speaker": "Speaker 3 — Audience Analytics Lead",
            "voice": "female_uk",
            "text": "Once we pruned filler briefs, though, I expected overall pageviews to dip. Instead, readers lingered far longer on three-thousand-word investigative profiles—a rebound nobody in management saw coming."
          },
          {
            "qId": "c1-t1-q24",
            "qIds": [
              "c1-t1-q24",
              "c1-t1-q29"
            ],
            "extractGroup": "s4",
            "speaker": "Speaker 4 — Financial Wire Reporter",
            "voice": "male_uk",
            "text": "I'm fiercely sceptical of hype, yet converting quarterly earnings tables into uniform house templates was draining ten hours a week per beat. Automating that mechanical conversion seemed an obvious relief."
          },
          {
            "qId": "c1-t1-q24",
            "qIds": [
              "c1-t1-q24",
              "c1-t1-q29"
            ],
            "extractGroup": "s4",
            "speaker": "Speaker 4 — Financial Wire Reporter",
            "voice": "male_uk",
            "text": "Ironically, what baffled me wasn't coding glitches—it was watching sub-editors spend ages rewriting wooden headlines and stripping out misplaced American idioms before anything went live."
          },
          {
            "qId": "c1-t1-q25",
            "qIds": [
              "c1-t1-q25",
              "c1-t1-q30"
            ],
            "extractGroup": "s5",
            "speaker": "Speaker 5 — Fact-Checking Coordinator",
            "voice": "female_us",
            "text": "Everyone thinks we bought bilingual extraction tools for speed, whereas in truth we needed to render municipal briefings accurately for diaspora readers abroad paying full digital subscriptions."
          },
          {
            "qId": "c1-t1-q25",
            "qIds": [
              "c1-t1-q25",
              "c1-t1-q30"
            ],
            "extractGroup": "s5",
            "speaker": "Speaker 5 — Fact-Checking Coordinator",
            "voice": "female_us",
            "text": "What blindsided me wasn't linguistic error; it was the icy stand-off that erupted when product engineers insisted on shipping prompt updates without running them past our verification desk first."
          }
        ],
        "questions": [
          {
            "id": "c1-t1-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "negation",
            "prompt": "Speaker 1 — Task 1: Main reason for adopting automation",
            "answer": "E",
            "evidence": "bought a sorting model purely to cope when public letters tripled overnight",
            "whyWrong": "Bẫy C ('cut staffing costs') bị người nói bác bỏ trực tiếp qua cụm 'not to slash staff, despite what the union assumed'.",
            "fixTip": "Nghe song song 2 nhiệm vụ: nắm lý do 'public letters tripled' ngay câu đầu trước khi chú ý phần bất ngờ ở câu sau.",
            "vocabTags": [
              "overflow",
              "tripled overnight",
              "sorting model"
            ]
          },
          {
            "id": "c1-t1-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "main_idea",
            "prompt": "Speaker 2 — Task 1: Main reason for adopting automation",
            "answer": "B",
            "evidence": "That competitive lag was the sole trigger for trialling automated match summaries.",
            "whyWrong": "Bẫy A (giảm nhập liệu lặp lại) không đúng vì lý do duy nhất ('sole trigger') là không đuổi kịp tốc độ đối thủ đăng bài.",
            "fixTip": "Cụm 'competitive lag' và 'keep pace manually' nối trực tiếp về phương án B ('match the speed of rival...').",
            "vocabTags": [
              "competitive lag",
              "league round-ups",
              "sole trigger"
            ]
          },
          {
            "id": "c1-t1-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "paraphrase",
            "prompt": "Speaker 3 — Task 1: Main reason for adopting automation",
            "answer": "F",
            "evidence": "blind to which policy beats quietly lost readers mid-paragraph. Pinpointing those weak spots was the entire mandate.",
            "whyWrong": "Không nhầm với E (lượng góp ý tăng vọt) vì đây là tìm ra những mảng nội dung kém hiệu quả bị mất độc giả.",
            "fixTip": "Khớp 'lost readers mid-paragraph / weak spots' với 'underperforming topics in audience analytics'.",
            "vocabTags": [
              "topic-clustering",
              "mandate",
              "mid-paragraph"
            ]
          },
          {
            "id": "c1-t1-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "detail_num",
            "prompt": "Speaker 4 — Task 1: Main reason for adopting automation",
            "answer": "A",
            "evidence": "converting quarterly earnings tables into uniform house templates was draining ten hours a week per beat",
            "whyWrong": "Không chọn H (lưu trữ học thuật) vì mục đích là giảm 10 giờ/tuần chuyển định dạng bảng số liệu lặp đi lặp lại.",
            "fixTip": "Con số 'ten hours a week' làm rõ khối lượng công việc định dạng nhàm chán ('repetitive data-formatting work').",
            "vocabTags": [
              "earnings tables",
              "mechanical conversion",
              "uniform house templates"
            ]
          },
          {
            "id": "c1-t1-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 — Task 1: Main reason for adopting automation",
            "answer": "D",
            "evidence": "we needed to render municipal briefings accurately for diaspora readers abroad",
            "whyWrong": "Bẫy B ('for speed') bị bác bỏ ở đầu câu ('Everyone thinks... whereas in truth...').",
            "fixTip": "Chú ý từ tương phản 'whereas in truth' và cụm 'diaspora readers abroad' khớp với 'overseas subscribers'.",
            "vocabTags": [
              "bilingual extraction",
              "diaspora readers",
              "municipal briefings"
            ]
          },
          {
            "id": "c1-t1-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "inference",
            "prompt": "Speaker 1 — Task 2: Unexpected consequence afterwards",
            "answer": "E",
            "evidence": "how many residents in outlying estates started emailing tips once our response times halved",
            "whyWrong": "Không chọn A (khiếu nại về tên địa phương) vì người nói nhấn mạnh bất ngờ không phải độ chính xác ('wasn't accuracy at all').",
            "fixTip": "Suy luận từ 'residents in outlying estates started emailing tips' → nguồn tin từ cộng đồng ít lên tiếng trước đây.",
            "vocabTags": [
              "outlying estates",
              "caught us off guard",
              "response times"
            ]
          },
          {
            "id": "c1-t1-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "distractor",
            "prompt": "Speaker 2 — Task 2: Unexpected consequence afterwards",
            "answer": "A",
            "evidence": "subscribers bombarded our inbox whenever the bot mangled village club spellings",
            "whyWrong": "Không chọn D (biên tập viên sửa giọng văn) vì hậu quả bất ngờ là độc giả khiếu nại lỗi tên câu lạc bộ và sân bãi.",
            "fixTip": "Động từ mạnh 'bombarded our inbox' đi kèm 'mangled village club spellings' trỏ thẳng tới phương án A.",
            "vocabTags": [
              "mangled",
              "local pride",
              "bombarded"
            ]
          },
          {
            "id": "c1-t1-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "main_idea",
            "prompt": "Speaker 3 — Task 2: Unexpected consequence afterwards",
            "answer": "B",
            "evidence": "readers lingered far longer on three-thousand-word investigative profiles—a rebound nobody in management saw coming",
            "whyWrong": "Không chọn G (rút lại phần mềm) vì kết quả trái ngược với dự đoán giảm lượt xem, thực tế rất tích cực cho bài dài.",
            "fixTip": "Nghe 'lingered far longer on three-thousand-word investigative profiles' khớp với 'stronger engagement with longer features'.",
            "vocabTags": [
              "investigative profiles",
              "rebound",
              "pruned"
            ]
          },
          {
            "id": "c1-t1-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "negation",
            "prompt": "Speaker 4 — Task 2: Unexpected consequence afterwards",
            "answer": "D",
            "evidence": "watching sub-editors spend ages rewriting wooden headlines and stripping out misplaced American idioms",
            "whyWrong": "Lỗi kỹ thuật ('coding glitches') bị loại trực tiếp ngay đầu câu bằng 'wasn't coding glitches'.",
            "fixTip": "Cụm 'spend ages rewriting wooden headlines' là ví dụ trực diện cho 'extra time correcting tone and phrasing'.",
            "vocabTags": [
              "wooden headlines",
              "coding glitches",
              "idioms"
            ]
          },
          {
            "id": "c1-t1-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 2: Unexpected consequence afterwards",
            "answer": "H",
            "evidence": "the icy stand-off that erupted when product engineers insisted on shipping prompt updates without running them past our verification desk",
            "whyWrong": "Không chọn A hoặc D vì người nói khẳng định 'wasn't linguistic error'; mâu thuẫn nằm ở quan hệ giữa hai bộ phận.",
            "fixTip": "Cụm ẩn dụ 'icy stand-off' giữa kỹ sư sản phẩm và ban kiểm chứng ám chỉ căng thẳng nội bộ ('friction').",
            "vocabTags": [
              "icy stand-off",
              "blindsided",
              "verification desk"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "c1-t2",
    "level": "C1",
    "index": 2,
    "free": true,
    "durationMin": 40,
    "title": "Behavioral Economics & Public Nudges",
    "topic": "Economics & Policy",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Multiple Choice (Three Paired Extracts)",
        "instructions": "You will hear three different extracts. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "qId": "c1-t2-q1",
            "extractGroup": "e1",
            "speaker": "Helena (Transit Planner)",
            "voice": "female_uk",
            "text": "The default commuter-pass pilot certainly lifted off-peak rail use, Ben, yet calling it an unconditional triumph ignores the backlash from freelancers who rarely commute five days a week."
          },
          {
            "qId": "c1-t2-q1",
            "extractGroup": "e1",
            "speaker": "Ben (Policy Analyst)",
            "voice": "male_au",
            "text": "True, opt-out payroll deductions work smoothly when routines are predictable. The moment you impose a single default on irregular workers, inertia stops helping them and turns into a quiet surcharge."
          },
          {
            "qId": "c1-t2-q2",
            "extractGroup": "e1",
            "speaker": "Helena (Transit Planner)",
            "voice": "female_uk",
            "text": "Exactly, so I'm not pushing to scrap the whole scheme or force every employer onto flexible credits overnight. I'd simply pause automatic renewal until the app asks two quick questions about weekly shifts."
          },
          {
            "qId": "c1-t2-q2",
            "extractGroup": "e1",
            "speaker": "Ben (Policy Analyst)",
            "voice": "male_au",
            "text": "Fair compromise—keeping friction minimal without disguising a subscription trap as green policy."
          },
          {
            "qId": "c1-t2-q3",
            "extractGroup": "e2",
            "speaker": "Graham (Pension Regulator)",
            "voice": "male_uk",
            "text": "When we lifted the default contribution floor from three percent to five, everyone braced for mass opt-outs. Surprisingly, cancellation rates edged up by barely 1.4 percentage points over the first twelve months."
          },
          {
            "qId": "c1-t2-q3",
            "extractGroup": "e2",
            "speaker": "Maya (Labour Economist)",
            "voice": "female_us",
            "text": "That resilience looks reassuring on the surface, Graham, though aggregate averages disguise what happened among part-time retail workers juggling overdrafts."
          },
          {
            "qId": "c1-t2-q4",
            "extractGroup": "e2",
            "speaker": "Graham (Pension Regulator)",
            "voice": "male_uk",
            "text": "Are you suggesting auto-escalation actually leaves lower earners worse off than staying out entirely?"
          },
          {
            "qId": "c1-t2-q4",
            "extractGroup": "e2",
            "speaker": "Maya (Labour Economist)",
            "voice": "female_us",
            "text": "Not worse off permanently—we still value employer matching. What I mean is that when people passively leave higher deductions running while borrowing on credit cards at twenty percent interest, the policy quietly undermines household solvency."
          },
          {
            "qId": "c1-t2-q5",
            "extractGroup": "e3",
            "speaker": "Claire (Hospital Director)",
            "voice": "female_au",
            "text": "Those peer-comparison letters sent to GPs cut unnecessary antibiotic scripts steeply in year one, yet the minute we swapped personalised rankings for generic clinic posters, prescribing crept right back up."
          },
          {
            "qId": "c1-t2-q5",
            "extractGroup": "e3",
            "speaker": "Daniel (Health Researcher)",
            "voice": "male_us",
            "text": "That mirrors what behavioural teams observe across public health: clinicians respond when feedback speaks directly to their professional standing, not when reminders blur into wall-mounted wallpaper."
          },
          {
            "qId": "c1-t2-q6",
            "extractGroup": "e3",
            "speaker": "Claire (Hospital Director)",
            "voice": "female_au",
            "text": "Still, a few senior partners quietly resent being measured against regional medians, saying complex elderly cases skew their totals."
          },
          {
            "qId": "c1-t2-q6",
            "extractGroup": "e3",
            "speaker": "Daniel (Health Researcher)",
            "voice": "male_us",
            "text": "Then risk-adjusting the benchmark is vital before the next cycle; otherwise scepticism will corrode the very peer trust that makes the nudge stick."
          }
        ],
        "questions": [
          {
            "id": "c1-t2-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — Transport planners discussing default transit passes",
            "skill": "main_idea",
            "prompt": "What shared concern do Helena and Ben express about the default commuter-pass pilot?",
            "options": [
              "It failed to boost passenger numbers on off-peak trains.",
              "It unfairly penalises workers whose schedules vary week to week.",
              "Employers refused to process payroll deductions accurately."
            ],
            "answer": 1,
            "evidence": "The moment you impose a single default on irregular workers, inertia stops helping them and turns into a quiet surcharge.",
            "whyWrong": {
              "0": "Helena nói rõ thí điểm có tăng lượt đi tàu giờ thấp điểm ('certainly lifted off-peak rail use').",
              "2": "Không có chi tiết nào chê chủ lao động từ chối xử lý khấu trừ lương."
            },
            "fixTip": "Bắt cụm 'freelancers / irregular workers' và ẩn dụ 'quiet surcharge' để nắm ý chính hai người cùng đồng thuận.",
            "vocabTags": [
              "inertia",
              "quiet surcharge",
              "irregular workers"
            ]
          },
          {
            "id": "c1-t2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What approach does Helena advocate for improving the commuter-pass scheme?",
            "options": [
              "Adding a brief schedule prompt before passes renew automatically.",
              "Ending the entire transit-pass trial with immediate effect.",
              "Compelling every company to switch to flexible travel credits."
            ],
            "answer": 0,
            "evidence": "I'd simply pause automatic renewal until the app asks two quick questions about weekly shifts.",
            "whyWrong": {
              "1": "Helena phủ định trực tiếp việc hủy bỏ hoàn toàn ('not pushing to scrap the whole scheme').",
              "2": "Cô cũng loại trừ phương án ép toàn bộ công ty chuyển đổi ngay lập tức ('or force every employer... overnight')."
            },
            "fixTip": "Tách rõ phần phủ định 'not pushing to scrap... or force...' với giải pháp cụ thể sau 'I'd simply...'.",
            "vocabTags": [
              "automatic renewal",
              "subscription trap",
              "friction"
            ]
          },
          {
            "id": "c1-t2-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — Regulator and economist debating pension auto-enrolment",
            "skill": "detail_num",
            "prompt": "What happened to pension opt-out rates in the year after the default floor rose to five percent?",
            "options": [
              "They doubled compared with the previous contribution level.",
              "They jumped sharply among every full-time employee group.",
              "They climbed by less than two percentage points overall."
            ],
            "answer": 2,
            "evidence": "cancellation rates edged up by barely 1.4 percentage points over the first twelve months",
            "whyWrong": {
              "0": "Không có con số nào nói tỷ lệ hủy tăng gấp đôi; mọi người chỉ dự đoán làn sóng rút lui ('braced for mass opt-outs').",
              "1": "Mức tăng rất nhỏ và là số bình quân chung, không phải tăng vọt ở nhân viên toàn thời gian."
            },
            "fixTip": "Chú ý con số 'barely 1.4 percentage points' và cách quy đổi 'less than two percentage points'.",
            "vocabTags": [
              "contribution floor",
              "opt-out",
              "percentage points"
            ]
          },
          {
            "id": "c1-t2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Why is Maya cautious about celebrating the low cancellation figure?",
            "options": [
              "She opposes employer matching contributions as inefficient.",
              "Higher automatic savings can push indebted workers into costlier credit.",
              "Most part-time workers are legally excluded from auto-enrolment."
            ],
            "answer": 1,
            "evidence": "when people passively leave higher deductions running while borrowing on credit cards at twenty percent interest",
            "whyWrong": {
              "0": "Ngược lại, Maya vẫn đánh giá cao phần đóng góp đối ứng của doanh nghiệp ('we still value employer matching').",
              "2": "Đoạn hội thoại không hề nhắc đến rào cản pháp lý loại trừ lao động bán thời gian."
            },
            "fixTip": "Nghe phần tương phản giữa lãi suất thẻ tín dụng 20% và khấu trừ thụ động để hiểu bẫy tài chính mà Maya cảnh báo.",
            "vocabTags": [
              "employer matching",
              "household solvency",
              "overdrafts"
            ]
          },
          {
            "id": "c1-t2-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — Hospital staff reviewing prescribing feedback letters",
            "skill": "paraphrase",
            "prompt": "According to Daniel, why did the personalised letters outperform clinic posters?",
            "options": [
              "Posters required extra funding that individual hospitals lacked.",
              "Doctors rarely had time to read letters during morning shifts.",
              "Individualised data engages clinicians' sense of professional reputation."
            ],
            "answer": 2,
            "evidence": "clinicians respond when feedback speaks directly to their professional standing",
            "whyWrong": {
              "0": "Vấn đề không phải chi phí in áp phích mà là áp phích quá chung chung nên bị bỏ qua ('wall-mounted wallpaper').",
              "1": "Ngược lại, thư cá nhân hóa giảm đơn thuốc mạnh trong năm đầu tiên."
            },
            "fixTip": "Ánh xạ cụm thành ngữ 'professional standing' ↔ 'professional reputation' và 'wall-mounted wallpaper' = áp phích kém hiệu quả.",
            "vocabTags": [
              "peer-comparison",
              "professional standing",
              "prescribing"
            ]
          },
          {
            "id": "c1-t2-q6",
            "num": 6,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Daniel imply could happen if the benchmark ignores patient complexity?",
            "options": [
              "Doctors' cynicism could erode the effectiveness of the nudge itself.",
              "Hospital directors would be forced to disclose salaries publicly.",
              "Antibiotic resistance rates would fall faster across rural clinics."
            ],
            "answer": 0,
            "evidence": "otherwise scepticism will corrode the very peer trust that makes the nudge stick",
            "whyWrong": {
              "1": "Không có chi tiết nào về công khai tiền lương.",
              "2": "Kết quả ngược lại: thiếu điều chỉnh rủi ro làm suy yếu sự hợp tác, không phải cải thiện kháng thuốc."
            },
            "fixTip": "Đọc kỹ câu điều kiện 'otherwise scepticism will corrode...' để suy ra hệ quả đối với hiệu lực lâu dài của cú hích.",
            "vocabTags": [
              "risk-adjusting",
              "corrode",
              "regional medians"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion (Policy Lecture)",
        "instructions": "You will hear Professor David Aldridge giving a public lecture on why behavioural nudges succeed or stall in government policy. For questions 7–14, complete the sentences with a word or short phrase.",
        "formTitle": "Beyond Easy Wins: Behavioural Policy in Practice",
        "multiExtract": false,
        "script": [
          {
            "qId": "c1-t2-q7",
            "speaker": "Professor David Aldridge",
            "voice": "male_uk",
            "text": "People often assume nudge theory rests on two famous cafeteria anecdotes. Yet our department's meta-analysis pooled 126 field trials across fourteen municipalities, giving us far firmer ground to judge what lasts beyond launch week."
          },
          {
            "qId": "c1-t2-q8",
            "speaker": "Professor David Aldridge",
            "voice": "male_uk",
            "text": "One surprising lesson concerned hidden paperwork. We spend ages obsessing over persuasive slogans, whereas the biggest enemy of public uptake is simply sludge—redundant forms, broken logins, and confusing renewal loops that exhaust citizens."
          },
          {
            "qId": "c1-t2-q9",
            "speaker": "Professor David Aldridge",
            "voice": "male_uk",
            "text": "Removing two unnecessary verification screens on a municipal utility portal paid off immediately. Paper-bill requests fell by 34 percent inside six months without spending a single extra pound on TV advertising."
          },
          {
            "qId": "c1-t2-q10",
            "speaker": "Professor David Aldridge",
            "voice": "male_uk",
            "text": "Of course, not every message works equally well. In a parallel water-saving campaign, lofty moral appeals urging residents to 'protect the planet for tomorrow' produced virtually zero measurable change in daily tap usage."
          },
          {
            "qId": "c1-t2-q11",
            "speaker": "Professor David Aldridge",
            "voice": "male_uk",
            "text": "Even neighbourhood-comparison bills came with a twist. Heavy consumers trimmed usage slightly, yet low users who saw they were already below average actually relaxed their habits—the classic boomerang effect that statisticians dread."
          },
          {
            "qId": "c1-t2-q12",
            "speaker": "Professor David Aldridge",
            "voice": "male_uk",
            "text": "Beyond numbers lies a sharper philosophical tension. Governments eager for cheap wins can easily cut corners on ethical consent, steering citizens behind the scenes without explaining why a default choice was altered."
          },
          {
            "qId": "c1-t2-q13",
            "speaker": "Professor David Aldridge",
            "voice": "male_uk",
            "text": "That is why I argue nudges shouldn't pretend to replace taxation, infrastructure, or regulation. The strongest programmes pair gentle defaults with structural investment—an approach our institute terms hybrid reform."
          },
          {
            "qId": "c1-t2-q14",
            "speaker": "Professor David Aldridge",
            "voice": "male_uk",
            "text": "Anyone can spark a brief burst of compliance with a clever leaflet. The true benchmark of behavioural policy isn't a flashy launch metric, but sustained habit that endures once the posters come down."
          }
        ],
        "questions": [
          {
            "id": "c1-t2-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The university's meta-analysis combined data from ______ field trials conducted in fourteen municipalities.",
            "hint": "Con số (vd: 126)",
            "answer": "126",
            "accept": [
              "126",
              "one hundred and twenty-six",
              "one hundred twenty-six"
            ],
            "evidence": "pooled 126 field trials across fourteen municipalities",
            "whyWrong": "Không nhầm số 'two' (giai thoại nhà ăn) hay 'fourteen' (số đô thị đã có sẵn trong đề).",
            "fixTip": "Nghe động từ 'pooled' (đồng nghĩa với 'combined data from') để bắt đúng số lượng thử nghiệm thực địa.",
            "vocabTags": [
              "meta-analysis",
              "field trials",
              "municipalities"
            ]
          },
          {
            "id": "c1-t2-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Aldridge uses the term ______ to describe unnecessary administrative friction that stops citizens from completing tasks.",
            "hint": "1 từ chuyên ngành kinh tế học hành vi",
            "answer": "sludge",
            "accept": [
              "sludge"
            ],
            "evidence": "the biggest enemy of public uptake is simply sludge",
            "whyWrong": "Đừng điền 'persuasive slogans' vì đó chỉ là thứ người ta quá chú tâm, không phải thuật ngữ chỉ rào cản hành chính.",
            "fixTip": "Nghe định nghĩa đi kèm dấu gạch ngang sau từ khóa ('redundant forms, broken logins...') để nhận diện thuật ngữ 'sludge'.",
            "vocabTags": [
              "sludge",
              "public uptake",
              "renewal loops"
            ]
          },
          {
            "id": "c1-t2-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Simplifying a city utility portal reduced requests for paper bills by ______ within half a year.",
            "hint": "Tỷ lệ phần trăm (vd: 34 percent)",
            "answer": "34 percent",
            "accept": [
              "34 percent",
              "34%",
              "thirty-four percent",
              "thirty four percent"
            ],
            "evidence": "Paper-bill requests fell by 34 percent inside six months",
            "whyWrong": "Tránh nhầm với 'two unnecessary verification screens' (số màn hình bị cắt) hoặc 'six months' (đã paraphrase thành 'half a year').",
            "fixTip": "Chú ý động từ 'fell by' theo sau là phần trăm giảm rõ rệt.",
            "vocabTags": [
              "utility portal",
              "verification screens"
            ]
          },
          {
            "id": "c1-t2-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "In a water-conservation test, broad ______ failed to produce measurable shifts in household consumption.",
            "hint": "Cụm 2 từ chỉ lời kêu gọi đạo đức",
            "answer": "moral appeals",
            "accept": [
              "moral appeals",
              "lofty moral appeals"
            ],
            "evidence": "lofty moral appeals urging residents to 'protect the planet for tomorrow' produced virtually zero measurable change",
            "whyWrong": "Không chép cả khẩu hiệu 'protect the planet for tomorrow'; câu hỏi cần danh từ chỉ loại thông điệp.",
            "fixTip": "Ánh xạ 'produced virtually zero measurable change' với 'failed to produce measurable shifts' trong câu hỏi.",
            "vocabTags": [
              "moral appeals",
              "measurable change"
            ]
          },
          {
            "id": "c1-t2-q11",
            "num": 11,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Unexpectedly, ______ increased their consumption after learning they performed better than neighbours.",
            "hint": "Cụm 2 từ chỉ nhóm tiêu thụ ít",
            "answer": "low users",
            "accept": [
              "low users"
            ],
            "evidence": "yet low users who saw they were already below average actually relaxed their habits",
            "whyWrong": "Đừng điền 'heavy consumers' vì nhóm tiêu thụ nhiều lại giảm lượng dùng nhẹ.",
            "fixTip": "Phát hiện bẫy đảo chiều bằng từ nối 'yet' — nhóm có hiệu ứng boomerang là những hộ dùng ít nước.",
            "vocabTags": [
              "boomerang effect",
              "heavy consumers",
              "low users"
            ]
          },
          {
            "id": "c1-t2-q12",
            "num": 12,
            "type": "gap",
            "skill": "inference",
            "prompt": "Policy makers tempted by low-cost results sometimes neglect the requirement for ______.",
            "hint": "Cụm 2 từ về đạo đức chính sách",
            "answer": "ethical consent",
            "accept": [
              "ethical consent",
              "consent"
            ],
            "evidence": "can easily cut corners on ethical consent, steering citizens behind the scenes",
            "whyWrong": "Tránh nhầm với 'cheap wins' (mục tiêu ngắn hạn khiến nhà quản lý bỏ qua bước xin đồng thuận).",
            "fixTip": "Nghe thành ngữ 'cut corners on' (làm ẩu, cắt bớt) mang nghĩa tương đương 'neglect' trong đề.",
            "vocabTags": [
              "cut corners",
              "ethical consent",
              "steering citizens"
            ]
          },
          {
            "id": "c1-t2-q13",
            "num": 13,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Aldridge's institute describes combining light defaults with structural funding as ______.",
            "hint": "Cụm 2 từ chỉ mô hình cải cách kết hợp",
            "answer": "hybrid reform",
            "accept": [
              "hybrid reform",
              "a hybrid reform"
            ],
            "evidence": "an approach our institute terms hybrid reform",
            "whyWrong": "Không điền 'structural investment' vì nó đã được đề bài paraphrase thành 'structural funding'.",
            "fixTip": "Từ tín hiệu 'terms' (gọi tên là) luôn dẫn trực tiếp tới thuật ngữ cần điền.",
            "vocabTags": [
              "hybrid reform",
              "structural investment"
            ]
          },
          {
            "id": "c1-t2-q14",
            "num": 14,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "The lecture concludes that ______ matters far more than immediate campaign figures.",
            "hint": "Cụm 2 từ chỉ thói quen lâu dài",
            "answer": "sustained habit",
            "accept": [
              "sustained habit",
              "sustained habits"
            ],
            "evidence": "isn't a flashy launch metric, but sustained habit that endures once the posters come down",
            "whyWrong": "'Flashy launch metric' là vế bị phủ định trước đó, không phải chuẩn mực thật sự diễn giả hướng tới.",
            "fixTip": "Lắng nghe cặp đối lập 'isn't A, but B' ở cuối bài để chép chính xác thông điệp kết luận.",
            "vocabTags": [
              "sustained habit",
              "flashy launch metric",
              "compliance"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Multiple Choice (In-Depth Interview)",
        "instructions": "You will hear an interview with Professor Martin Lindholm, author of Invisible Defaults, about the future of behavioural economics in public life. For questions 15–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "c1-t2-q15",
            "speaker": "Priya Patel (Host)",
            "voice": "female_uk",
            "text": "Martin, ten years ago nudge units were treated almost like magic wands inside ministries. Reading your new book, I sensed a much frostier verdict on their legacy."
          },
          {
            "qId": "c1-t2-q15",
            "speaker": "Professor Martin Lindholm",
            "voice": "male_us",
            "text": "Frosty might overstate it—I still admire careful randomised testing. My real frustration is political convenience: politicians enthusiastically funded tiny letter-redesign projects precisely because they postponed thornier debates about housing supply or corporate taxation."
          },
          {
            "qId": "c1-t2-q16",
            "speaker": "Priya Patel (Host)",
            "voice": "female_uk",
            "text": "Critics often label nudging paternalistic. Yet you argue the absence of a nudge isn't neutral either, right?"
          },
          {
            "qId": "c1-t2-q16",
            "speaker": "Professor Martin Lindholm",
            "voice": "male_us",
            "text": "That's the illusion people cling to. Every hospital form, pension portal, or city junction already encodes an architecture of choice. Pretending you can erase influence altogether is wishful thinking; the real question is whose priorities sit inside the blueprint."
          },
          {
            "qId": "c1-t2-q17",
            "speaker": "Priya Patel (Host)",
            "voice": "female_uk",
            "text": "In the chapter on publication bias, you re-evaluated dozens of celebrated university experiments. What did the replication audit uncover?"
          },
          {
            "qId": "c1-t2-q17",
            "speaker": "Professor Martin Lindholm",
            "voice": "male_us",
            "text": "When we stripped out unpublished failures and scaled trials up to citywide populations, average effect sizes shrank from the headline eight percent down to roughly 1.5 percent—meaningful when multiplied across millions of tax forms, yet far from the transformative leap promoted in keynote slides."
          },
          {
            "qId": "c1-t2-q18",
            "speaker": "Priya Patel (Host)",
            "voice": "female_uk",
            "text": "Does that mean governments should disband their behavioural teams altogether?"
          },
          {
            "qId": "c1-t2-q18",
            "speaker": "Professor Martin Lindholm",
            "voice": "male_us",
            "text": "Certainly not. What I'd halt is treating them as isolated PR studios chasing viral graphs. Instead, embed researchers inside procurement and service-delivery teams where they catch clumsy forms before launch."
          },
          {
            "qId": "c1-t2-q19",
            "speaker": "Priya Patel (Host)",
            "voice": "female_uk",
            "text": "Have you seen any city adopt a noticeably more candid model with residents?"
          },
          {
            "qId": "c1-t2-q19",
            "speaker": "Professor Martin Lindholm",
            "voice": "male_us",
            "text": "Rotterdam stood out—well, initially I thought their citizens' jury was window dressing, until residents flatly vetoed a proposed parking surcharge nudge and forced the council to redesign bus lanes first. That surprised every official in the room."
          },
          {
            "qId": "c1-t2-q20",
            "speaker": "Priya Patel (Host)",
            "voice": "female_uk",
            "text": "So looking forward, what single lesson should policy graduates carry from Invisible Defaults?"
          },
          {
            "qId": "c1-t2-q20",
            "speaker": "Professor Martin Lindholm",
            "voice": "male_us",
            "text": "Humility about human complexity. Clever tweaks can smooth a rough edge, never substitute for transparent institutions that earn consent before steering behaviour."
          }
        ],
        "questions": [
          {
            "id": "c1-t2-q15",
            "num": 15,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why does Martin suggest politicians became so enthusiastic about small nudge projects?",
            "options": [
              "They proved far easier to replicate than laboratory experiments.",
              "Randomised testing guaranteed unanimous parliamentary support.",
              "Citizens consistently demanded redesigns of official tax letters.",
              "They served as an easy way to defer harder structural policies."
            ],
            "answer": 3,
            "evidence": "politicians enthusiastically funded tiny letter-redesign projects precisely because they postponed thornier debates about housing supply or corporate taxation",
            "whyWrong": {
              "0": "Không có chi tiết nào nói dự án nhỏ dễ nhân rộng hơn thí nghiệm phòng lab.",
              "1": "Đoạn ghi âm không nhắc đến sự đồng thuận tuyệt đối ở quốc hội.",
              "2": "Động lực đến từ sự tiện lợi chính trị chứ không phải sức ép từ công dân về mẫu thư thuế."
            },
            "fixTip": "Nắm cụm 'political convenience' và động từ 'postponed thornier debates' để nhận ra động cơ trì hoãn cải cách lớn.",
            "vocabTags": [
              "political convenience",
              "thornier debates",
              "randomised testing"
            ]
          },
          {
            "id": "c1-t2-q16",
            "num": 16,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What point does Martin make about the idea of removing choice architecture completely?",
            "options": [
              "Neutral design is impossible because every system shapes decisions somehow.",
              "Hospital forms should deliberately abandon standardised templates.",
              "Municipal junctions rarely influence everyday commuter habits.",
              "Public institutions are legally barred from altering pension portals."
            ],
            "answer": 0,
            "evidence": "Pretending you can erase influence altogether is wishful thinking; the real question is whose priorities sit inside the blueprint.",
            "whyWrong": {
              "1": "Ông không đề nghị bỏ mẫu biểu chuẩn hóa ở bệnh viện, chỉ dùng nó làm ví dụ.",
              "2": "Ngược lại, ông liệt kê nút giao đô thị như một môi trường tự nhiên định hình lựa chọn.",
              "3": "Không hề nhắc đến lệnh cấm pháp lý về thay đổi cổng hưu trí."
            },
            "fixTip": "Ghép cụm 'erase influence altogether is wishful thinking' với nhận định rằng thiết kế trung lập là điều bất khả thi.",
            "vocabTags": [
              "architecture of choice",
              "wishful thinking",
              "paternalistic"
            ]
          },
          {
            "id": "c1-t2-q17",
            "num": 17,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What did Martin's replication audit reveal when trials scaled up to entire cities?",
            "options": [
              "Average gains rose steadily to eight percent across tax portals.",
              "Typical effect sizes dropped sharply to around one-and-a-half percent.",
              "Unpublished studies showed twice the impact of academic papers.",
              "Citywide populations showed no measurable benefit whatsoever."
            ],
            "answer": 1,
            "evidence": "average effect sizes shrank from the headline eight percent down to roughly 1.5 percent",
            "whyWrong": {
              "0": "Con số 8% là mức thổi phồng ban đầu trước khi loại thiên lệch xuất bản.",
              "2": "Các nghiên cứu chưa công bố thường là kết quả thất bại ('unpublished failures'), không phải tác động gấp đôi.",
              "3": "Ông vẫn thừa nhận 1.5% có ý nghĩa ('meaningful') khi nhân lên hàng triệu hồ sơ thuế."
            },
            "fixTip": "Chú ý cặp số đối chiếu 'from the headline eight percent down to roughly 1.5 percent'.",
            "vocabTags": [
              "publication bias",
              "effect sizes",
              "replication audit"
            ]
          },
          {
            "id": "c1-t2-q18",
            "num": 18,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What recommendation does Martin make regarding government behavioural teams?",
            "options": [
              "Governments should shut them down to cut administrative overhead.",
              "Teams should focus mainly on producing shareable research charts.",
              "They should stop operating as standalone publicity units and join delivery teams.",
              "Researchers ought to avoid participating in public procurement reviews."
            ],
            "answer": 2,
            "evidence": "What I'd halt is treating them as isolated PR studios chasing viral graphs. Instead, embed researchers inside procurement and service-delivery teams",
            "whyWrong": {
              "0": "Ông bác bỏ thẳng việc giải thể qua câu 'Certainly not'.",
              "1": "Đó chính xác là thực trạng 'chasing viral graphs' mà ông muốn dừng lại.",
              "3": "Ngược lại, ông khuyến khích đưa nhà nghiên cứu vào trực tiếp khâu mua sắm và triển khai dịch vụ."
            },
            "fixTip": "Theo dõi cặp phủ định–khẳng định 'What I'd halt is... Instead, embed...'.",
            "vocabTags": [
              "PR studios",
              "procurement",
              "service-delivery"
            ]
          },
          {
            "id": "c1-t2-q19",
            "num": 19,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What changed Martin's initial scepticism about Rotterdam's citizens' jury?",
            "options": [
              "Residents successfully blocked a nudge and reshaped transport priorities.",
              "City officials smoothly approved the parking surcharge without protest.",
              "The council abolished paid parking zones across the whole district.",
              "Officials proved earlier public polls had been inaccurately sampled."
            ],
            "answer": 0,
            "evidence": "until residents flatly vetoed a proposed parking surcharge nudge and forced the council to redesign bus lanes first",
            "whyWrong": {
              "1": "Cư dân phủ quyết thẳng thừng, không hề thông qua phụ phí đỗ xe.",
              "2": "Đề bài không nhắc việc xóa toàn bộ bãi đỗ thu phí ở cả quận.",
              "3": "Không hề có cuộc kiểm tra mẫu khảo sát cũ nào được nhắc tới."
            },
            "fixTip": "Nghe bước ngoặt sau 'until' — việc ông từng nghĩ là 'window dressing' (làm màu) hóa ra có quyền lực thật.",
            "vocabTags": [
              "window dressing",
              "flatly vetoed",
              "citizens' jury"
            ]
          },
          {
            "id": "c1-t2-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Which overarching message does Martin want future policy makers to remember?",
            "options": [
              "Effective nudges render public accountability largely unnecessary.",
              "Bold regulatory leaps succeed best when paired with silent defaults.",
              "Policy graduates should prioritise persuasion over institutional design.",
              "Behavioural tweaks can complement, never replace, trustworthy institutions."
            ],
            "answer": 3,
            "evidence": "Clever tweaks can smooth a rough edge, never substitute for transparent institutions that earn consent before steering behaviour.",
            "whyWrong": {
              "0": "Ông đề cao sự minh bạch và đồng thuận của thể chế, không phải loại bỏ trách nhiệm giải trình.",
              "1": "Ông phản đối mặc định ngầm thiếu giải thích và kêu gọi thể chế minh bạch.",
              "2": "Trái ngược hoàn toàn với tinh thần khiêm tốn và đặt thể chế làm nền tảng."
            },
            "fixTip": "Chốt cụm 'smooth a rough edge, never substitute for...' — công cụ phụ trợ không bao giờ thay thế gốc rễ thể chế.",
            "vocabTags": [
              "humility",
              "transparent institutions",
              "earn consent"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Multiple Matching (Two Tasks)",
        "instructions": "You will hear five short extracts in which public-sector practitioners talk about designing behavioural nudges. For questions 21–25, choose from list A–H the key principle each speaker prioritised. For questions 26–30, choose from list A–H the main limitation each speaker identified.",
        "taskOneTitle": "Task One — Key design principle prioritised",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "making withdrawal steps effortless and transparent"
          },
          {
            "key": "B",
            "text": "timing prompts immediately after relevant life events"
          },
          {
            "key": "C",
            "text": "testing language variants with frontline staff first"
          },
          {
            "key": "D",
            "text": "highlighting tangible savings rather than abstract ethics"
          },
          {
            "key": "E",
            "text": "co-designing defaults alongside affected residents"
          },
          {
            "key": "F",
            "text": "removing redundant verification hurdles online"
          },
          {
            "key": "G",
            "text": "pairing social comparisons with personalised targets"
          },
          {
            "key": "H",
            "text": "guaranteeing full anonymity in workplace surveys"
          }
        ],
        "taskTwoTitle": "Task Two — Main limitation identified",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "initial gains fading rapidly after the reminder stopped"
          },
          {
            "key": "B",
            "text": "legal departments blocking any default wording changes"
          },
          {
            "key": "C",
            "text": "older residents feeling alienated by digital-only channels"
          },
          {
            "key": "D",
            "text": "data gaps making long-term tracking nearly impossible"
          },
          {
            "key": "E",
            "text": "high upfront printing costs eroding budget savings"
          },
          {
            "key": "F",
            "text": "staff fatigue from constant A/B message testing"
          },
          {
            "key": "G",
            "text": "backlash from households already performing well"
          },
          {
            "key": "H",
            "text": "benefits skewed heavily towards wealthier neighbourhoods"
          }
        ],
        "multiExtract": true,
        "script": [
          {
            "qId": "c1-t2-q21",
            "qIds": [
              "c1-t2-q21",
              "c1-t2-q26"
            ],
            "extractGroup": "s1",
            "speaker": "Speaker 1 — Energy Advice Officer",
            "voice": "female_uk",
            "text": "When we redesigned home-insulation leaflets, we skipped lectures about carbon footprints and put hard annual bill savings right at the top—concrete cash beats virtue signalling every time."
          },
          {
            "qId": "c1-t2-q21",
            "qIds": [
              "c1-t2-q21",
              "c1-t2-q26"
            ],
            "extractGroup": "s1",
            "speaker": "Speaker 1 — Energy Advice Officer",
            "voice": "female_uk",
            "text": "Still, once retrofits wrapped up, the vast majority of applications came from affluent suburbs with spare capital, leaving private renters largely untouched."
          },
          {
            "qId": "c1-t2-q22",
            "qIds": [
              "c1-t2-q22",
              "c1-t2-q27"
            ],
            "extractGroup": "s2",
            "speaker": "Speaker 2 — Tax Portal Manager",
            "voice": "male_au",
            "text": "Our team wasn't obsessed with psychological slogans; we just stripped out four duplicate login screens so small traders could file returns inside five minutes."
          },
          {
            "qId": "c1-t2-q22",
            "qIds": [
              "c1-t2-q22",
              "c1-t2-q27"
            ],
            "extractGroup": "s2",
            "speaker": "Speaker 2 — Tax Portal Manager",
            "voice": "male_au",
            "text": "What bothered me most afterwards was hearing retired landlords complain they felt shut out because our helpline nudges pointed exclusively to mobile apps."
          },
          {
            "qId": "c1-t2-q23",
            "qIds": [
              "c1-t2-q23",
              "c1-t2-q28"
            ],
            "extractGroup": "s3",
            "speaker": "Speaker 3 — Benefits Coordinator",
            "voice": "female_us",
            "text": "Sending housing-support reminders during routine mailouts rarely moved the needle. Everything shifted once we anchored the message to the exact week families registered a change of address."
          },
          {
            "qId": "c1-t2-q23",
            "qIds": [
              "c1-t2-q23",
              "c1-t2-q28"
            ],
            "extractGroup": "s3",
            "speaker": "Speaker 3 — Benefits Coordinator",
            "voice": "female_us",
            "text": "Our snag isn't resident backlash at all—it's missing follow-up records across county agencies, so we genuinely can't tell whether people stayed enrolled two years later."
          },
          {
            "qId": "c1-t2-q24",
            "qIds": [
              "c1-t2-q24",
              "c1-t2-q29"
            ],
            "extractGroup": "s4",
            "speaker": "Speaker 4 — Library Services Lead",
            "voice": "male_uk",
            "text": "People distrust opt-out memberships unless exiting takes one honest click. From day one, we made the cancel link larger than the sign-up button so nobody felt cornered."
          },
          {
            "qId": "c1-t2-q24",
            "qIds": [
              "c1-t2-q24",
              "c1-t2-q29"
            ],
            "extractGroup": "s4",
            "speaker": "Speaker 4 — Library Services Lead",
            "voice": "male_uk",
            "text": "That fairness worked nicely, yet the moment we paused our quarterly email reminders, overdue-return rates bounced straight back to where they stood twelve months earlier."
          },
          {
            "qId": "c1-t2-q25",
            "qIds": [
              "c1-t2-q25",
              "c1-t2-q30"
            ],
            "extractGroup": "s5",
            "speaker": "Speaker 5 — Recycling Policy Advisor",
            "voice": "female_au",
            "text": "We resisted imposing bin-collection tweaks from headquarters and spent three Saturdays workshopping label icons with estate caretakers and tenants before printing a single sticker."
          },
          {
            "qId": "c1-t2-q25",
            "qIds": [
              "c1-t2-q25",
              "c1-t2-q30"
            ],
            "extractGroup": "s5",
            "speaker": "Speaker 5 — Recycling Policy Advisor",
            "voice": "female_au",
            "text": "Surprisingly, the sharpest complaints came from meticulous recyclers who resented getting the same stern warning cards slipped through their doors alongside non-compliant flats."
          }
        ],
        "questions": [
          {
            "id": "c1-t2-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "negation",
            "prompt": "Speaker 1 — Task 1: Key design principle prioritised",
            "answer": "D",
            "evidence": "skipped lectures about carbon footprints and put hard annual bill savings right at the top",
            "whyWrong": "Không nhầm với A hay E vì người nói loại bỏ đạo lý khí thải ('skipped lectures') để nhấn mạnh tiền tiết kiệm thực tế.",
            "fixTip": "Cụm 'concrete cash beats virtue signalling' tương ứng chính xác với 'tangible savings rather than abstract ethics'.",
            "vocabTags": [
              "virtue signalling",
              "bill savings",
              "home-insulation"
            ]
          },
          {
            "id": "c1-t2-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "detail_num",
            "prompt": "Speaker 2 — Task 1: Key design principle prioritised",
            "answer": "F",
            "evidence": "we just stripped out four duplicate login screens so small traders could file returns inside five minutes",
            "whyWrong": "Không chọn C (thử câu chữ với nhân viên) vì người nói bác bỏ việc tập trung vào khẩu hiệu tâm lý ('wasn't obsessed with psychological slogans').",
            "fixTip": "Chú ý chi tiết 'four duplicate login screens' bị loại bỏ khớp trực tiếp với 'removing redundant verification hurdles'.",
            "vocabTags": [
              "duplicate login screens",
              "small traders",
              "file returns"
            ]
          },
          {
            "id": "c1-t2-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "paraphrase",
            "prompt": "Speaker 3 — Task 1: Key design principle prioritised",
            "answer": "B",
            "evidence": "anchored the message to the exact week families registered a change of address",
            "whyWrong": "Không nhầm với E (đồng thiết kế) vì điểm đột phá ở đây là thời điểm gửi nhắc đúng lúc người dân chuyển nhà.",
            "fixTip": "Diễn đạt lại 'registered a change of address' ↔ 'relevant life events' để nối đúng phương án B.",
            "vocabTags": [
              "moved the needle",
              "change of address",
              "anchored"
            ]
          },
          {
            "id": "c1-t2-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 — Task 1: Key design principle prioritised",
            "answer": "A",
            "evidence": "we made the cancel link larger than the sign-up button so nobody felt cornered",
            "whyWrong": "Không chọn H (ẩn danh khảo sát) vì trọng tâm câu nói là sự minh bạch và dễ dàng khi hủy gia hạn.",
            "fixTip": "Hình ảnh 'cancel link larger than the sign-up button' diễn tả sống động nguyên tắc rút lui dễ dàng ở A.",
            "vocabTags": [
              "opt-out memberships",
              "felt cornered",
              "cancel link"
            ]
          },
          {
            "id": "c1-t2-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 — Task 1: Key design principle prioritised",
            "answer": "E",
            "evidence": "spent three Saturdays workshopping label icons with estate caretakers and tenants",
            "whyWrong": "Bẫy C (thử nghiệm ngôn ngữ với nhân viên tuyến đầu) chỉ chạm một phần; ở đây họ đồng thiết kế biểu tượng với cả người thuê nhà ('tenants').",
            "fixTip": "Nghe 'resisted imposing... workshopping with estate caretakers and tenants' để chọn 'co-designing... alongside affected residents'.",
            "vocabTags": [
              "workshopping",
              "caretakers",
              "tenants"
            ]
          },
          {
            "id": "c1-t2-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "inference",
            "prompt": "Speaker 1 — Task 2: Main limitation identified",
            "answer": "H",
            "evidence": "the vast majority of applications came from affluent suburbs with spare capital, leaving private renters largely untouched",
            "whyWrong": "Không chọn E (chi phí in ấn) vì hạn chế thực tế là sự phân bổ bất bình đẳng giữa khu giàu có và người đi thuê.",
            "fixTip": "Cụm 'affluent suburbs' đối lập 'private renters' suy ra ngay kết quả nghiêng về khu khá giả ('wealthier neighbourhoods').",
            "vocabTags": [
              "affluent suburbs",
              "spare capital",
              "private renters"
            ]
          },
          {
            "id": "c1-t2-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "inference",
            "prompt": "Speaker 2 — Task 2: Main limitation identified",
            "answer": "C",
            "evidence": "retired landlords complain they felt shut out because our helpline nudges pointed exclusively to mobile apps",
            "whyWrong": "Không chọn B (pháp chế chặn) vì vấn đề nằm ở nhóm người lớn tuổi bị bỏ rơi trên kênh thuần số.",
            "fixTip": "Liên kết 'retired landlords' với 'older residents' và 'felt shut out' với 'feeling alienated'.",
            "vocabTags": [
              "shut out",
              "retired landlords",
              "digital-only"
            ]
          },
          {
            "id": "c1-t2-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "negation",
            "prompt": "Speaker 3 — Task 2: Main limitation identified",
            "answer": "D",
            "evidence": "missing follow-up records across county agencies, so we genuinely can't tell whether people stayed enrolled two years later",
            "whyWrong": "Bẫy G (phản ứng ngược của dân) bị bác bỏ ngay câu đầu ('isn't resident backlash at all').",
            "fixTip": "Cụm 'missing follow-up records' khớp trực diện với 'data gaps' làm khó theo dõi dài hạn.",
            "vocabTags": [
              "follow-up records",
              "stayed enrolled",
              "snag"
            ]
          },
          {
            "id": "c1-t2-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 — Task 2: Main limitation identified",
            "answer": "A",
            "evidence": "the moment we paused our quarterly email reminders, overdue-return rates bounced straight back",
            "whyWrong": "Không chọn F (nhân viên mệt mỏi) vì hạn chế ở đây là hiệu quả tụt về vạch xuất phát ngay khi ngưng nhắc.",
            "fixTip": "Nghe 'bounced straight back' khi tạm dừng email để nhận diện hiện tượng hiệu ứng tan biến nhanh.",
            "vocabTags": [
              "overdue-return rates",
              "bounced straight back",
              "quarterly"
            ]
          },
          {
            "id": "c1-t2-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 — Task 2: Main limitation identified",
            "answer": "G",
            "evidence": "meticulous recyclers who resented getting the same stern warning cards",
            "whyWrong": "Đừng nhầm với B hoặc E vì người bức xúc chính là các hộ vốn đã phân loại rác rất kỹ lưỡng.",
            "fixTip": "Cụm 'meticulous recyclers' tương ứng với 'households already performing well' trong phương án G.",
            "vocabTags": [
              "meticulous recyclers",
              "stern warning cards",
              "non-compliant"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "c1-t3",
    "level": "C1",
    "index": 3,
    "free": false,
    "durationMin": 40,
    "title": "Rewilding Ecosystems & Biodiversity",
    "topic": "Science & Ecology",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Multiple Choice (Three Paired Extracts)",
        "instructions": "You will hear three different extracts. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "qId": "c1-t3-q1",
            "extractGroup": "e1",
            "speaker": "Alistair (Upland Ecologist)",
            "voice": "male_uk",
            "text": "People keep pitching conifer plantations as a fast carbon fix for the uplands, Hannah, yet draining boggy peat to plant rows of spruce releases centuries of locked-up carbon faster than the saplings can absorb it."
          },
          {
            "qId": "c1-t3-q1",
            "extractGroup": "e1",
            "speaker": "Hannah (Hydrologist)",
            "voice": "female_uk",
            "text": "Exactly, and don't assume blanket timber bans solve everything either. Leaving drainage ditches unblocked simply keeps the peat drying out every summer regardless of whether trees stand there."
          },
          {
            "qId": "c1-t3-q2",
            "extractGroup": "e1",
            "speaker": "Alistair (Upland Ecologist)",
            "voice": "male_uk",
            "text": "So blocking those Victorian ditches comes first, even before debating grazing numbers. Re-wetting the moss restores the sponge before a single headline-grabbing predator is ever mentioned."
          },
          {
            "qId": "c1-t3-q2",
            "extractGroup": "e1",
            "speaker": "Hannah (Hydrologist)",
            "voice": "female_uk",
            "text": "Quiet engineering rarely wins donor galas, does it? Still, downstream towns only see cleaner reservoirs once the hydrology behaves itself."
          },
          {
            "qId": "c1-t3-q3",
            "extractGroup": "e2",
            "speaker": "Tamsin (Marine Biologist)",
            "voice": "female_au",
            "text": "Replanting coastal seagrass looked promising on paper, though wave action tore up our earliest test plots. Survival rates only jumped from under fifteen percent to nearly 62 percent once we nested biodegradable coir mats beneath the shoots."
          },
          {
            "qId": "c1-t3-q3",
            "extractGroup": "e2",
            "speaker": "Victor (Coastal Policy Officer)",
            "voice": "male_us",
            "text": "That's encouraging for funding bids—provided recreational boaters respect the voluntary mooring zones while roots anchor."
          },
          {
            "qId": "c1-t3-q4",
            "extractGroup": "e2",
            "speaker": "Tamsin (Marine Biologist)",
            "voice": "female_au",
            "text": "Honestly, I wouldn't rely on voluntary signs alone, Victor. We posted glossy buoys along the bay and still watched anchors carve trenches through fresh meadows every bank holiday."
          },
          {
            "qId": "c1-t3-q4",
            "extractGroup": "e2",
            "speaker": "Victor (Coastal Policy Officer)",
            "voice": "male_us",
            "text": "Point taken. Unless harbour bylaws back those markers with enforceable fines, restoration money effectively subsidises repeated damage."
          },
          {
            "qId": "c1-t3-q5",
            "extractGroup": "e3",
            "speaker": "Callum (Hill Farmer)",
            "voice": "male_au",
            "text": "When neighbours talked about converting rough pasture to eco-cabins and guided bird walks, I laughed it off as city fantasy. Three dry summers and soaring feed bills later, I'm less dismissive."
          },
          {
            "qId": "c1-t3-q5",
            "extractGroup": "e3",
            "speaker": "Elena (Estate Manager)",
            "voice": "female_us",
            "text": "Nature tourism won't replace every sheep cheque, Callum, yet diversifying onto a quarter of our marginal ridge cushioned the entire farm when wool prices tumbled last autumn."
          },
          {
            "qId": "c1-t3-q6",
            "extractGroup": "e3",
            "speaker": "Callum (Hill Farmer)",
            "voice": "male_au",
            "text": "Still, visitors want tidy boardwalks and guaranteed sightings, whereas real rewilding is scruffy and unpredictable—you can't promise an eagle on Tuesday at eleven."
          },
          {
            "qId": "c1-t3-q6",
            "extractGroup": "e3",
            "speaker": "Elena (Estate Manager)",
            "voice": "female_us",
            "text": "True, which means marketing honesty from the start: sell the sense of seasonal change rather than a wildlife theme park."
          }
        ],
        "questions": [
          {
            "id": "c1-t3-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — Ecologists debating upland peatland restoration",
            "skill": "distractor",
            "prompt": "Why does Hannah caution against simply banning conifer plantations?",
            "options": [
              "Open drainage ditches will keep degrading peat unless blocked.",
              "Timber companies will relocate their spruce saplings abroad.",
              "Young conifer trees absorb carbon far faster than moss."
            ],
            "answer": 0,
            "evidence": "Leaving drainage ditches unblocked simply keeps the peat drying out every summer",
            "whyWrong": {
              "1": "Bản gốc không hề đề cập đến việc các công ty gỗ chuyển cây giống ra nước ngoài.",
              "2": "Ngược lại, Alistair chỉ ra việc thoát nước trồng thông giải phóng carbon nhanh hơn lượng cây con hấp thụ."
            },
            "fixTip": "Nghe lưu ý của Hannah sau 'don't assume blanket timber bans solve everything' để xác định yếu tố rãnh thoát nước bị bỏ ngỏ.",
            "vocabTags": [
              "conifer plantations",
              "drainage ditches",
              "peat"
            ]
          },
          {
            "id": "c1-t3-q2",
            "num": 2,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Hannah imply about fundraising for peatland hydrology work?",
            "options": [
              "Reservoir companies gladly finance ditch-blocking every winter.",
              "Restoring water tables attracts widespread celebrity endorsements.",
              "Unspectacular groundwork struggles to excite donors compared with predators."
            ],
            "answer": 2,
            "evidence": "Quiet engineering rarely wins donor galas, does it?",
            "whyWrong": {
              "0": "Không có chi tiết nào nói công ty hồ chứa vui vẻ tài trợ mỗi mùa đông.",
              "1": "Ngược lại, loài thú săn mồi giật gân mới thu hút chú ý, không phải việc lấp rãnh nước âm thầm."
            },
            "fixTip": "Hiểu hàm ý câu hỏi đuôi 'Quiet engineering rarely wins donor galas, does it?' đối chiếu với 'headline-grabbing predator'.",
            "vocabTags": [
              "re-wetting",
              "donor galas",
              "hydrology"
            ]
          },
          {
            "id": "c1-t3-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — Marine biologist and policy officer on seagrass",
            "skill": "detail_num",
            "prompt": "What improvement occurred after biodegradable coir mats were placed beneath seagrass shoots?",
            "options": [
              "Plot survival fell temporarily below fifteen percent.",
              "Survival climbed sharply to nearly sixty-two percent.",
              "Wave height dropped by sixty-two percent near the bay."
            ],
            "answer": 1,
            "evidence": "Survival rates only jumped from under fifteen percent to nearly 62 percent",
            "whyWrong": {
              "0": "Dưới 15% là tỷ lệ thất bại ban đầu trước khi dùng thảm xơ dừa.",
              "2": "Con số 62% chỉ tỷ lệ sống sót của cỏ biển, không phải mức giảm chiều cao sóng."
            },
            "fixTip": "Tách rõ điểm xuất phát ('under fifteen percent') và kết quả mới ('nearly 62 percent').",
            "vocabTags": [
              "seagrass",
              "biodegradable",
              "coir mats"
            ]
          },
          {
            "id": "c1-t3-q4",
            "num": 4,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why does Tamsin doubt the effectiveness of voluntary mooring signs?",
            "options": [
              "Boaters complained the glossy buoys blocked harbour views.",
              "Local councils refused to print markers before bank holidays.",
              "Signs alone did not stop anchors from tearing up new seagrass."
            ],
            "answer": 2,
            "evidence": "still watched anchors carve trenches through fresh meadows every bank holiday",
            "whyWrong": {
              "0": "Không ai than phiền về tầm nhìn bến cảng bị che khuất.",
              "1": "Phao báo hiệu đã được lắp đặt ('posted glossy buoys'), nhưng vẫn không có tác dụng răn đe."
            },
            "fixTip": "Chú ý cụm 'wouldn't rely on voluntary signs alone' và hình ảnh thực tế neo tàu cày nát thảm cỏ.",
            "vocabTags": [
              "voluntary mooring",
              "harbour bylaws",
              "enforceable fines"
            ]
          },
          {
            "id": "c1-t3-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — Landowners comparing ecotourism and grazing",
            "skill": "main_idea",
            "prompt": "What is the main reason Callum has softened his stance toward farm ecotourism?",
            "options": [
              "He grew bored of managing sheep across upland pastures.",
              "Weather shocks and rising feed costs exposed the fragility of grazing alone.",
              "Guided bird walks guaranteed a fixed year-round income stream."
            ],
            "answer": 1,
            "evidence": "Three dry summers and soaring feed bills later, I'm less dismissive.",
            "whyWrong": {
              "0": "Callum không hề nói anh chán nghề chăn cừu.",
              "2": "Elena xác nhận du lịch không thay thế hết tiền bán cừu, và Callum nhấn mạnh thiên nhiên khó dự đoán."
            },
            "fixTip": "Cụm 'Three dry summers and soaring feed bills' giải thích lý do kinh tế khiến anh bớt hoài nghi.",
            "vocabTags": [
              "marginal ridge",
              "soaring feed bills",
              "dismissive"
            ]
          },
          {
            "id": "c1-t3-q6",
            "num": 6,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What advice does Elena give about promoting rewilded land to tourists?",
            "options": [
              "Set realistic expectations instead of promising guaranteed wildlife spectacles.",
              "Construct wider boardwalks to emulate popular urban theme parks.",
              "Schedule guided eagle tours strictly for late Tuesday mornings."
            ],
            "answer": 0,
            "evidence": "sell the sense of seasonal change rather than a wildlife theme park",
            "whyWrong": {
              "1": "Cô không đề xuất bắt chước công viên chủ đề mà cảnh báo tránh quảng cáo theo kiểu đó.",
              "2": "'An eagle on Tuesday at eleven' chỉ là cách nói đùa châm biếm của Callum về đòi hỏi phi thực tế."
            },
            "fixTip": "Khớp 'marketing honesty... rather than a wildlife theme park' với 'Set realistic expectations'.",
            "vocabTags": [
              "seasonal change",
              "boardwalks",
              "scruffy"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion (Radio Talk)",
        "instructions": "You will hear conservation ecologist Dr Claire Whitaker talking about a floodplain rewilding scheme. For questions 7–14, complete the sentences with a word or short phrase.",
        "formTitle": "Letting Rivers Wander: Lessons from the Calder Valley",
        "multiExtract": false,
        "script": [
          {
            "qId": "c1-t3-q7",
            "speaker": "Dr Claire Whitaker",
            "voice": "female_au",
            "text": "When we began mapping straightened waterways five years ago, few locals pictured anything beyond pocket wetlands. Today, the project has reconnected 42 kilometres of historic river channel back to its natural floodplain."
          },
          {
            "qId": "c1-t3-q8",
            "speaker": "Dr Claire Whitaker",
            "voice": "female_au",
            "text": "Rather than hiring excavators to carve pools manually, we placed our faith in ecosystem engineers—specifically beavers, whose small leaky dams slow fast currents and trap silt organically."
          },
          {
            "qId": "c1-t3-q9",
            "speaker": "Dr Claire Whitaker",
            "voice": "female_au",
            "text": "That approach meant rethinking flood defence orthodoxy. Instead of patching ageing concrete levees year after year, the council agreed to set embankments further back so spring surges could spread harmlessly across reedbeds."
          },
          {
            "qId": "c1-t3-q10",
            "speaker": "Dr Claire Whitaker",
            "voice": "female_au",
            "text": "Hydrological sensors installed near the market bridge gave sceptical councillors hard proof: during last winter's heaviest storm, peak floodwater downstream dropped by 19 percent compared with baseline readings from a decade earlier."
          },
          {
            "qId": "c1-t3-q11",
            "speaker": "Dr Claire Whitaker",
            "voice": "female_au",
            "text": "Our grant originally targeted otters and salmon, so spotting rare breeding pairs of curlews returning to wet meadows completely stunned the monitoring team."
          },
          {
            "qId": "c1-t3-q12",
            "speaker": "Dr Claire Whitaker",
            "voice": "female_au",
            "text": "Progress still depended on honest mediation with neighbouring growers. Initially, the rumour farmers dreaded most wasn't roaming predators at all—it was ending up with waterlogged pasture ruining autumn silage harvests."
          },
          {
            "qId": "c1-t3-q13",
            "speaker": "Dr Claire Whitaker",
            "voice": "female_au",
            "text": "Traditional reserves demand relentless mowing, fencing, and spraying just to hold a snapshot frozen in time. Our ambition is starkly different: to nudge habitats toward a self-regulating state that adapts to climate swings without constant human babysitting."
          },
          {
            "qId": "c1-t3-q14",
            "speaker": "Dr Claire Whitaker",
            "voice": "female_au",
            "text": "If there's one phrase capturing how modern ecology has matured over the past decade, it isn't species counting—it's process restoration, valuing dynamic cycles over static checklists."
          }
        ],
        "questions": [
          {
            "id": "c1-t3-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The floodplain initiative has restored connections along ______ of historic river channel.",
            "hint": "Khoảng cách (vd: 42 kilometres)",
            "answer": "42 kilometres",
            "accept": [
              "42 kilometres",
              "42 kilometers",
              "42 km",
              "forty-two kilometres",
              "forty-two kilometers"
            ],
            "evidence": "reconnected 42 kilometres of historic river channel",
            "whyWrong": "Đừng nhầm với 'five years ago' (mốc bắt đầu dự án) ở câu trước.",
            "fixTip": "Bắt cụm 'reconnected' đi kèm khoảng cách chính xác cùng đơn vị kilômét.",
            "vocabTags": [
              "floodplain",
              "historic river channel"
            ]
          },
          {
            "id": "c1-t3-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Instead of digging ponds with machines, the team relied on ______ to slow the water naturally.",
            "hint": "Tên loài vật (1 từ)",
            "answer": "beavers",
            "accept": [
              "beavers"
            ],
            "evidence": "placed our faith in ecosystem engineers—specifically beavers",
            "whyWrong": "Tránh điền 'excavators' vì máy xúc chính là phương án nhân tạo bị từ bỏ ('Rather than hiring excavators').",
            "fixTip": "Nghe cụm dẫn 'specifically' sau 'ecosystem engineers' để chép đúng tên loài vật.",
            "vocabTags": [
              "ecosystem engineers",
              "leaky dams",
              "silt"
            ]
          },
          {
            "id": "c1-t3-q9",
            "num": 9,
            "type": "gap",
            "skill": "negation",
            "prompt": "The council opted to shift river banks back rather than keep repairing old ______.",
            "hint": "Cụm 2 từ chỉ công trình đê bê tông",
            "answer": "concrete levees",
            "accept": [
              "concrete levees",
              "ageing concrete levees"
            ],
            "evidence": "Instead of patching ageing concrete levees year after year",
            "whyWrong": "Không điền 'reedbeds' vì bãi lau là nơi đón nước lũ tự nhiên, không phải công trình cũ cần sửa.",
            "fixTip": "Động từ 'patching' tương đương với 'repairing' trong câu hỏi.",
            "vocabTags": [
              "concrete levees",
              "embankments",
              "reedbeds"
            ]
          },
          {
            "id": "c1-t3-q10",
            "num": 10,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "During a severe winter storm, peak downstream flood levels were reduced by ______.",
            "hint": "Tỷ lệ phần trăm (vd: 19 percent)",
            "answer": "19 percent",
            "accept": [
              "19 percent",
              "19%",
              "nineteen percent"
            ],
            "evidence": "peak floodwater downstream dropped by 19 percent",
            "whyWrong": "Tránh nhầm với mốc 'a decade earlier' (mốc so sánh nền), đề cần tỷ lệ phần trăm giảm.",
            "fixTip": "Bắt cụm 'peak floodwater downstream dropped by' để chốt đúng con số.",
            "vocabTags": [
              "hydrological sensors",
              "baseline readings"
            ]
          },
          {
            "id": "c1-t3-q11",
            "num": 11,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Monitoring staff were unexpectedly delighted by the return of nesting ______.",
            "hint": "Tên loài chim (1 từ số nhiều)",
            "answer": "curlews",
            "accept": [
              "curlews"
            ],
            "evidence": "spotting rare breeding pairs of curlews returning to wet meadows completely stunned the monitoring team",
            "whyWrong": "Đừng điền 'otters' hay 'salmon' vì hai loài đó vốn nằm trong mục tiêu tài trợ ban đầu, không phải bất ngờ.",
            "fixTip": "Cụm 'completely stunned the monitoring team' đánh dấu loài xuất hiện ngoài dự kiến.",
            "vocabTags": [
              "curlews",
              "breeding pairs",
              "wet meadows"
            ]
          },
          {
            "id": "c1-t3-q12",
            "num": 12,
            "type": "gap",
            "skill": "inference",
            "prompt": "Neighbouring farmers were initially most anxious about ______ damaging their autumn harvests.",
            "hint": "Cụm 2 từ chỉ đồng cỏ ngập nước",
            "answer": "waterlogged pasture",
            "accept": [
              "waterlogged pasture",
              "waterlogged pastures"
            ],
            "evidence": "it was ending up with waterlogged pasture ruining autumn silage harvests",
            "whyWrong": "'Roaming predators' được nhắc trước đó nhưng bị phủ định hoàn toàn ('wasn't roaming predators at all').",
            "fixTip": "Phân biệt bẫy thú săn mồi bằng 'wasn't... it was...' rồi chép đúng cụm danh từ trước 'ruining'.",
            "vocabTags": [
              "waterlogged pasture",
              "silage",
              "mediation"
            ]
          },
          {
            "id": "c1-t3-q13",
            "num": 13,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Unlike conventional reserves, the valley aims to become ______ with minimal ongoing management.",
            "hint": "Tính từ ghép có gạch nối",
            "answer": "self-regulating",
            "accept": [
              "self-regulating",
              "self regulating"
            ],
            "evidence": "to nudge habitats toward a self-regulating state that adapts to climate swings without constant human babysitting",
            "whyWrong": "Không điền 'frozen in time' vì đó là mô tả cách quản lý cũ mà diễn giả chê cứng nhắc.",
            "fixTip": "Nghe 'without constant human babysitting' khớp với 'minimal ongoing management' để bắt tính từ ghép đứng trước.",
            "vocabTags": [
              "self-regulating",
              "climate swings",
              "frozen in time"
            ]
          },
          {
            "id": "c1-t3-q14",
            "num": 14,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Whitaker sums up modern ecological thinking as ______ rather than merely tallying species.",
            "hint": "Cụm 2 từ chỉ cách tiếp cận phục hồi",
            "answer": "process restoration",
            "accept": [
              "process restoration"
            ],
            "evidence": "it isn't species counting—it's process restoration",
            "whyWrong": "Cụm 'species counting' đã bị phủ định trực tiếp ('isn't species counting').",
            "fixTip": "Cặp đối lập cuối bài 'it isn't X—it's Y' chỉ thẳng khái niệm Y làm đáp án.",
            "vocabTags": [
              "process restoration",
              "static checklists"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Multiple Choice (In-Depth Interview)",
        "instructions": "You will hear an interview with Dr Sofia Morales, lead ecologist at the Boreal Corridor Project, discussing cross-border wildlife conservation. For questions 15–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "c1-t3-q15",
            "speaker": "Ben Kowalski (Host)",
            "voice": "male_us",
            "text": "Sofia, your team links fragmented forests across three border regions. Critics often portray rewilding as abandoning rural landscapes to turn back the clock to medieval wilderness. Does that frustrate you?"
          },
          {
            "qId": "c1-t3-q15",
            "speaker": "Dr Sofia Morales",
            "voice": "female_uk",
            "text": "Immensely, because it misrepresents our premise. Nobody on my team imagines freezing history at some romanticised pre-industrial date. We're rebuilding functional links so species can shift northward as temperatures climb—it's forward-looking resilience, not nostalgia."
          },
          {
            "qId": "c1-t3-q16",
            "speaker": "Ben Kowalski (Host)",
            "voice": "male_us",
            "text": "Still, linking pockets of forest means negotiating across wildly different land-ownership laws. What ended up being the decisive breakthrough?"
          },
          {
            "qId": "c1-t3-q16",
            "speaker": "Dr Sofia Morales",
            "voice": "female_uk",
            "text": "Honestly, hiring fewer biologists and more rural solicitors. Once landowners saw ironclad easements guaranteeing their timber rights wouldn't vanish overnight, decade-old stalemates thawed inside a single planting season."
          },
          {
            "qId": "c1-t3-q17",
            "speaker": "Ben Kowalski (Host)",
            "voice": "male_us",
            "text": "And what about wildlife-highway collisions? I read your overpasses sparked lively debate among civil engineers."
          },
          {
            "qId": "c1-t3-q17",
            "speaker": "Dr Sofia Morales",
            "voice": "female_uk",
            "text": "Oh, plenty of engineers dismissed green bridges as expensive publicity stunts until thermal-camera logs showed lynx, badgers, and even wary elk choosing them repeatedly rather than chancing four lanes of freight traffic."
          },
          {
            "qId": "c1-t3-q18",
            "speaker": "Ben Kowalski (Host)",
            "voice": "male_us",
            "text": "Public funding often chases charismatic mammals. Did your budget suffer because insects and fungi don't generate glossy posters?"
          },
          {
            "qId": "c1-t3-q18",
            "speaker": "Dr Sofia Morales",
            "voice": "female_uk",
            "text": "Oddly enough, framing corridors around apex predators actually helped keep the soil-microbiome lab afloat. Donors signed up to save lynx, yet the grant conditions legally ring-fenced funds for deadwood habitats and fungal surveys underneath."
          },
          {
            "qId": "c1-t3-q19",
            "speaker": "Ben Kowalski (Host)",
            "voice": "male_us",
            "text": "That sounds clever, though doesn't tying conservation to donor whims carry its own risk?"
          },
          {
            "qId": "c1-t3-q19",
            "speaker": "Dr Sofia Morales",
            "voice": "female_uk",
            "text": "Undoubtedly. Foundations lose patience if you can't publish upbeat charts every eighteen months, whereas recovering old-growth mycorrhizal networks plays out over decades. We're constantly translating slow biology into short reporting windows."
          },
          {
            "qId": "c1-t3-q20",
            "speaker": "Ben Kowalski (Host)",
            "voice": "male_us",
            "text": "Before we wrap up, how many hectares have actually reconnected since the corridor launched?"
          },
          {
            "qId": "c1-t3-q20",
            "speaker": "Dr Sofia Morales",
            "voice": "female_uk",
            "text": "Earlier brochures projected a hundred thousand hectares within five years—ambitious, maybe naive. In practice, verified contiguous canopy stands at roughly 38,000 hectares across all three countries, though pending easements should add another third soon."
          }
        ],
        "questions": [
          {
            "id": "c1-t3-q15",
            "num": 15,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why does Sofia reject the criticism that rewilding tries to recreate medieval wilderness?",
            "options": [
              "Her goal is enabling future climate adaptation rather than reviving a past era.",
              "Historical records show medieval Europe lacked connected boreal forests.",
              "Rural landowners voted down all proposals to restore historic species.",
              "Modern laws forbid reintroducing animals absent for over two centuries."
            ],
            "answer": 0,
            "evidence": "Nobody on my team imagines freezing history at some romanticised pre-industrial date. We're rebuilding functional links so species can shift northward",
            "whyWrong": {
              "1": "Cô không viện dẫn hồ sơ lịch sử chứng minh thời Trung Cổ thiếu rừng.",
              "2": "Đoạn ghi âm không nhắc đến cuộc bỏ phiếu bác bỏ của chủ đất.",
              "3": "Không hề có lệnh cấm pháp lý nào đối với loài vắng bóng hai thế kỷ được nhắc tới."
            },
            "fixTip": "Nghe 'not nostalgia' và 'forward-looking resilience' để bắt rõ mục đích thích nghi khí hậu tương lai.",
            "vocabTags": [
              "romanticised",
              "pre-industrial",
              "resilience"
            ]
          },
          {
            "id": "c1-t3-q16",
            "num": 16,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What proved decisive in breaking deadlocks across the three border regions?",
            "options": [
              "Bringing in additional wildlife biologists to survey border forests.",
              "Replacing timber harvesting entirely with ecotourism subsidies.",
              "Offering landowners clear legal guarantees over existing usage rights.",
              "Waiting for central governments to nationalise fragmented woodlands."
            ],
            "answer": 2,
            "evidence": "Once landowners saw ironclad easements guaranteeing their timber rights wouldn't vanish overnight, decade-old stalemates thawed",
            "whyWrong": {
              "0": "Ngược lại, cô hài hước nói chìa khóa là thuê ÍT nhà sinh học hơn và nhiều luật sư nông thôn hơn.",
              "1": "Không có việc thay thế toàn bộ khai thác gỗ bằng trợ cấp du lịch.",
              "3": "Không hề đề cập đến việc quốc hữu hóa rừng."
            },
            "fixTip": "Cụm 'ironclad easements' và 'rural solicitors' cho thấy bước ngoặt nằm ở sự bảo đảm pháp lý rõ ràng.",
            "vocabTags": [
              "ironclad easements",
              "stalemates thawed",
              "solicitors"
            ]
          },
          {
            "id": "c1-t3-q17",
            "num": 17,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What finally convinced sceptical engineers of the value of wildlife overpasses?",
            "options": [
              "Freight companies complained about repair costs from deer collisions.",
              "Local tourism boards marketed the bridges as architectural landmarks.",
              "National newspapers ran campaigns backing green infrastructure.",
              "Thermal-imaging footage verified repeated use by multiple wild species."
            ],
            "answer": 3,
            "evidence": "until thermal-camera logs showed lynx, badgers, and even wary elk choosing them repeatedly",
            "whyWrong": {
              "0": "Không nhắc đến phàn nàn chi phí sửa xe của hãng vận tải.",
              "1": "Kỹ sư từng chê cầu xanh là chiêu PR ('publicity stunts'), không phải do ngành du lịch thuyết phục.",
              "2": "Báo chí quốc gia không được đề cập trong đoạn này."
            },
            "fixTip": "Khớp 'thermal-camera logs showed... choosing them repeatedly' với 'Thermal-imaging footage verified repeated use'.",
            "vocabTags": [
              "green bridges",
              "thermal-camera logs",
              "freight traffic"
            ]
          },
          {
            "id": "c1-t3-q18",
            "num": 18,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "How did focusing public campaigns on lynx affect less glamorous ecological research?",
            "options": [
              "It starved fungal surveys of money for over five years.",
              "It indirectly secured protected funding for soil and deadwood studies.",
              "It forced the microbiome lab to relocate outside the corridor.",
              "It lowered scientific credibility among European universities."
            ],
            "answer": 1,
            "evidence": "Donors signed up to save lynx, yet the grant conditions legally ring-fenced funds for deadwood habitats and fungal surveys",
            "whyWrong": {
              "0": "Ngược lại, việc tập trung vào thú lớn lại giúp duy trì phòng thí nghiệm vi sinh đất ('helped keep... afloat').",
              "2": "Không hề có chuyện phòng thí nghiệm phải di dời.",
              "3": "Uy tín học thuật không bị suy giảm; đây là giải pháp khéo léo về cấu trúc tài trợ."
            },
            "fixTip": "Chú ý cụm 'legally ring-fenced funds' (khoanh vùng ngân sách bảo vệ bằng điều khoản pháp lý).",
            "vocabTags": [
              "apex predators",
              "ring-fenced",
              "deadwood habitats"
            ]
          },
          {
            "id": "c1-t3-q19",
            "num": 19,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What underlying tension does Sofia highlight in working with charitable foundations?",
            "options": [
              "Foundations refuse to fund cross-border ecological projects altogether.",
              "Scientists struggle to share raw field data inside legal deadlines.",
              "Short grant-reporting cycles clash with the slow pace of forest recovery.",
              "Old-growth fungi fail to attract qualified postgraduate researchers."
            ],
            "answer": 2,
            "evidence": "Foundations lose patience if you can't publish upbeat charts every eighteen months, whereas recovering old-growth mycorrhizal networks plays out over decades.",
            "whyWrong": {
              "0": "Các quỹ vẫn tài trợ dự án xuyên biên giới, chỉ là đòi kết quả nhanh.",
              "1": "Vấn đề không phải rào cản pháp lý về chia sẻ dữ liệu mà là tốc độ sinh học chậm hơn kỳ vọng báo cáo.",
              "3": "Không đề cập việc thiếu nghiên cứu sinh sau đại học."
            },
            "fixTip": "Đối chiếu nhịp thời gian 'every eighteen months' và 'over decades' để nắm mâu thuẫn tiềm ẩn.",
            "vocabTags": [
              "mycorrhizal networks",
              "upbeat charts",
              "old-growth"
            ]
          },
          {
            "id": "c1-t3-q20",
            "num": 20,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How much verified contiguous woodland has the corridor actually reconnected so far?",
            "options": [
              "Approximately thirty-eight thousand hectares across three nations.",
              "The full hundred thousand hectares promised in early brochures.",
              "Just under thirteen thousand hectares inside a single country.",
              "Over three times the figure projected five years ago."
            ],
            "answer": 0,
            "evidence": "verified contiguous canopy stands at roughly 38,000 hectares across all three countries",
            "whyWrong": {
              "1": "Con số 100.000 ha chỉ là mục tiêu trong tờ rơi ban đầu mà Sofia tự nhận 'maybe naive'.",
              "2": "Chữ 'one-third' nhắc đến phần hợp đồng đang chờ thêm vào, không phải diện tích hiện tại.",
              "3": "Không hề vượt gấp ba lần dự kiến."
            },
            "fixTip": "Loại con số kỳ vọng 'a hundred thousand' và bắt đúng dữ liệu xác thực sau 'In practice, verified...'.",
            "vocabTags": [
              "contiguous canopy",
              "pending easements",
              "naive"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Multiple Matching (Two Tasks)",
        "instructions": "You will hear five short extracts in which local stakeholders talk about a regional rewilding initiative. For questions 21–25, choose from list A–H what originally persuaded each speaker to support or engage with the project. For questions 26–30, choose from list A–H the most pressing challenge each speaker believes the project still faces.",
        "taskOneTitle": "Task One — What originally persuaded the speaker to engage",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "rising costs of repairing flood-damaged infrastructure"
          },
          {
            "key": "B",
            "text": "encouraging evidence gathered at a neighbouring site"
          },
          {
            "key": "C",
            "text": "a chance to involve school pupils in long-term fieldwork"
          },
          {
            "key": "D",
            "text": "clear financial compensation for setting aside farmland"
          },
          {
            "key": "E",
            "text": "fears that native pollinators were vanishing locally"
          },
          {
            "key": "F",
            "text": "media coverage highlighting rare migrating birds"
          },
          {
            "key": "G",
            "text": "pressure from visiting tourists asking about wildlife"
          },
          {
            "key": "H",
            "text": "reassurances from legal experts protecting public footpaths"
          }
        ],
        "taskTwoTitle": "Task Two — Most pressing challenge the project still faces",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "short-term grant cycles undermining multi-year monitoring"
          },
          {
            "key": "B",
            "text": "misleading rumours circulating on local social media"
          },
          {
            "key": "C",
            "text": "poor coordination between separate local councils"
          },
          {
            "key": "D",
            "text": "invasive plants choking out newly sown meadows"
          },
          {
            "key": "E",
            "text": "insufficient parking and visitor facilities at weekends"
          },
          {
            "key": "F",
            "text": "lack of trained rangers to enforce habitat boundaries"
          },
          {
            "key": "G",
            "text": "declining enthusiasm among long-standing volunteers"
          },
          {
            "key": "H",
            "text": "unpredictable droughts delaying tree-root establishment"
          }
        ],
        "multiExtract": true,
        "script": [
          {
            "qId": "c1-t3-q21",
            "qIds": [
              "c1-t3-q21",
              "c1-t3-q26"
            ],
            "extractGroup": "s1",
            "speaker": "Speaker 1 — Town Councillor",
            "voice": "male_uk",
            "text": "I wasn't swayed by glossy wildlife brochures; what swung the vote for me was tallying up three winters of burst culverts and soaring insurance bills whenever flash floods hit the lower high street."
          },
          {
            "qId": "c1-t3-q21",
            "qIds": [
              "c1-t3-q21",
              "c1-t3-q26"
            ],
            "extractGroup": "s1",
            "speaker": "Speaker 1 — Town Councillor",
            "voice": "male_uk",
            "text": "Even now, though, every borough along the valley runs its own planning timetable, so one parish plants scrub while the next approves riverside tarmac—that fragmentation drives me mad."
          },
          {
            "qId": "c1-t3-q22",
            "qIds": [
              "c1-t3-q22",
              "c1-t3-q27"
            ],
            "extractGroup": "s2",
            "speaker": "Speaker 2 — Secondary School Teacher",
            "voice": "female_uk",
            "text": "Our science department joined strictly because students could track real soil cores and frog spawn season after season, rather than copying textbook diagrams about habitats they'd never seen."
          },
          {
            "qId": "c1-t3-q22",
            "qIds": [
              "c1-t3-q22",
              "c1-t3-q27"
            ],
            "extractGroup": "s2",
            "speaker": "Speaker 2 — Secondary School Teacher",
            "voice": "female_uk",
            "text": "My real worry isn't teenagers losing interest—it's wild claims on neighbourhood Facebook groups insisting wolves are being secretly released behind the playing fields, which panics parents overnight."
          },
          {
            "qId": "c1-t3-q23",
            "qIds": [
              "c1-t3-q23",
              "c1-t3-q28"
            ],
            "extractGroup": "s3",
            "speaker": "Speaker 3 — Dairy Farmer",
            "voice": "male_au",
            "text": "I held out for eighteen months until I actually drove across the ridge to see how a neighbouring estate kept dry-stone walls intact and still lifted beetle counts within two summers. Seeing beats lecturing."
          },
          {
            "qId": "c1-t3-q23",
            "qIds": [
              "c1-t3-q23",
              "c1-t3-q28"
            ],
            "extractGroup": "s3",
            "speaker": "Speaker 3 — Dairy Farmer",
            "voice": "male_au",
            "text": "What keeps me uneasy today is that funding agreements expire every thirty-six months, leaving us guessing whether habitat payments will cover fencing maintenance five years down the line."
          },
          {
            "qId": "c1-t3-q24",
            "qIds": [
              "c1-t3-q24",
              "c1-t3-q29"
            ],
            "extractGroup": "s4",
            "speaker": "Speaker 4 — Orchard Grower",
            "voice": "female_us",
            "text": "To be blunt, declining apple blossom sets forced my hand. Watching bumblebee surveys plummet three springs running convinced me wildflower margins weren't a luxury—they were crop insurance."
          },
          {
            "qId": "c1-t3-q24",
            "qIds": [
              "c1-t3-q24",
              "c1-t3-q29"
            ],
            "extractGroup": "s4",
            "speaker": "Speaker 4 — Orchard Grower",
            "voice": "female_us",
            "text": "Still, we barely stay ahead of aggressive non-native balsam surging down the stream banks; miss one weeding weekend and it smothers young clover before summer peaks."
          },
          {
            "qId": "c1-t3-q25",
            "qIds": [
              "c1-t3-q25",
              "c1-t3-q30"
            ],
            "extractGroup": "s5",
            "speaker": "Speaker 5 — Reserve Volunteer",
            "voice": "female_au",
            "text": "I'll confess I only signed up because my sister kept sharing newspaper clips about ospreys nesting near the quarry—hardly a scientific conversion, yet it got me pulling on muddy boots."
          },
          {
            "qId": "c1-t3-q25",
            "qIds": [
              "c1-t3-q25",
              "c1-t3-q30"
            ],
            "extractGroup": "s5",
            "speaker": "Speaker 5 — Reserve Volunteer",
            "voice": "female_au",
            "text": "These days our core crew is fine; the headache is Saturday gridlock along narrow lanes because nobody planned overflow bays when visitor numbers tripled last spring."
          }
        ],
        "questions": [
          {
            "id": "c1-t3-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "negation",
            "prompt": "Speaker 1 — Task 1: What originally persuaded engagement",
            "answer": "A",
            "evidence": "tallying up three winters of burst culverts and soaring insurance bills whenever flash floods hit",
            "whyWrong": "Bẫy F (truyền thông/tờ rơi động vật) bị bác bỏ rõ ở vế đầu ('wasn't swayed by glossy wildlife brochures').",
            "fixTip": "Cụm 'burst culverts and soaring insurance bills' tương ứng trực diện với chi phí sửa chữa hư hại do lũ.",
            "vocabTags": [
              "burst culverts",
              "flash floods",
              "swung the vote"
            ]
          },
          {
            "id": "c1-t3-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "main_idea",
            "prompt": "Speaker 2 — Task 1: What originally persuaded engagement",
            "answer": "C",
            "evidence": "students could track real soil cores and frog spawn season after season",
            "whyWrong": "Không chọn E (loài thụ phấn) vì động lực chính là hoạt động thực địa dài hạn cho học sinh trung học.",
            "fixTip": "Cụm 'season after season' khớp với 'long-term fieldwork' trong phương án C.",
            "vocabTags": [
              "soil cores",
              "frog spawn",
              "textbook diagrams"
            ]
          },
          {
            "id": "c1-t3-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "detail_num",
            "prompt": "Speaker 3 — Task 1: What originally persuaded engagement",
            "answer": "B",
            "evidence": "see how a neighbouring estate kept dry-stone walls intact and still lifted beetle counts within two summers",
            "whyWrong": "Không chọn D (bồi thường tài chính) vì thứ thuyết phục anh là kết quả thực chứng tận mắt bên trang trại lân cận.",
            "fixTip": "Cụm 'neighbouring estate... lifted beetle counts' trỏ thẳng tới bằng chứng từ khu vực kế bên.",
            "vocabTags": [
              "held out",
              "dry-stone walls",
              "beetle counts"
            ]
          },
          {
            "id": "c1-t3-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "inference",
            "prompt": "Speaker 4 — Task 1: What originally persuaded engagement",
            "answer": "E",
            "evidence": "Watching bumblebee surveys plummet three springs running convinced me wildflower margins weren't a luxury",
            "whyWrong": "Không chọn A (hư hại lũ lụt) vì mối lo thực sự là sụt giảm ong nghệ thụ phấn ảnh hưởng tới sản lượng táo.",
            "fixTip": "Liên hệ 'bumblebee surveys plummet' với 'native pollinators were vanishing'.",
            "vocabTags": [
              "bumblebee",
              "wildflower margins",
              "crop insurance"
            ]
          },
          {
            "id": "c1-t3-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 — Task 1: What originally persuaded engagement",
            "answer": "F",
            "evidence": "my sister kept sharing newspaper clips about ospreys nesting near the quarry",
            "whyWrong": "Không chọn C (dự án học sinh) vì lý do tham gia tình nguyện là bài báo về loài chim ó cá làm tổ.",
            "fixTip": "Ánh xạ 'newspaper clips about ospreys nesting' với 'media coverage highlighting rare migrating birds'.",
            "vocabTags": [
              "ospreys",
              "quarry",
              "newspaper clips"
            ]
          },
          {
            "id": "c1-t3-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "paraphrase",
            "prompt": "Speaker 1 — Task 2: Most pressing challenge ahead",
            "answer": "C",
            "evidence": "every borough along the valley runs its own planning timetable, so one parish plants scrub while the next approves riverside tarmac",
            "whyWrong": "Không chọn A (chu kỳ tài trợ) vì nỗi bức xúc là thiếu phối hợp giữa các hội đồng địa phương dọc thung lũng.",
            "fixTip": "Từ 'fragmentation' và việc mỗi quận làm một kiểu khớp chính xác với 'poor coordination between separate local councils'.",
            "vocabTags": [
              "borough",
              "parish",
              "fragmentation"
            ]
          },
          {
            "id": "c1-t3-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "negation",
            "prompt": "Speaker 2 — Task 2: Most pressing challenge ahead",
            "answer": "B",
            "evidence": "wild claims on neighbourhood Facebook groups insisting wolves are being secretly released",
            "whyWrong": "Loại ngay G (giảm nhiệt huyết) vì cô nói rõ không lo học sinh mất hứng ('isn't teenagers losing interest').",
            "fixTip": "Cụm 'wild claims on neighbourhood Facebook groups' tương ứng với tin đồn sai lệch trên mạng xã hội.",
            "vocabTags": [
              "wild claims",
              "panics parents",
              "neighbourhood"
            ]
          },
          {
            "id": "c1-t3-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "inference",
            "prompt": "Speaker 3 — Task 2: Most pressing challenge ahead",
            "answer": "A",
            "evidence": "funding agreements expire every thirty-six months, leaving us guessing whether habitat payments will cover fencing maintenance",
            "whyWrong": "Không chọn F (thiếu kiểm lâm) vì lo ngại của người nông dân là chu kỳ tài trợ 3 năm quá ngắn cho việc duy trì lâu dài.",
            "fixTip": "Quy đổi 'expire every thirty-six months' sang 'short-term grant cycles' ảnh hưởng đến kế hoạch nhiều năm.",
            "vocabTags": [
              "expire",
              "thirty-six months",
              "fencing maintenance"
            ]
          },
          {
            "id": "c1-t3-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 — Task 2: Most pressing challenge ahead",
            "answer": "D",
            "evidence": "aggressive non-native balsam surging down the stream banks; miss one weeding weekend and it smothers young clover",
            "whyWrong": "Không chọn H (hạn hán) vì kẻ thù trực tiếp đang bóp nghẹt cỏ ba lá là loài thực vật xâm lấn ven suối.",
            "fixTip": "Ghép 'non-native balsam... smothers young clover' với 'invasive plants choking out newly sown meadows'.",
            "vocabTags": [
              "non-native balsam",
              "smothers",
              "clover"
            ]
          },
          {
            "id": "c1-t3-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 — Task 2: Most pressing challenge ahead",
            "answer": "E",
            "evidence": "Saturday gridlock along narrow lanes because nobody planned overflow bays",
            "whyWrong": "Bẫy G (tình nguyện viên giảm nhiệt) bị loại qua câu 'our core crew is fine'; vấn đề thật là tắc đường cuối tuần thiếu bãi đỗ.",
            "fixTip": "Nghe 'Saturday gridlock' và 'overflow bays' để nối thẳng với 'insufficient parking and visitor facilities at weekends'.",
            "vocabTags": [
              "gridlock",
              "overflow bays",
              "narrow lanes"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "c1-t4",
    "level": "C1",
    "index": 4,
    "free": false,
    "durationMin": 40,
    "title": "Cognitive Bias in Eyewitness Memory",
    "topic": "Psychology & Law",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Three Paired Extracts: Witness Reliability in Practice",
        "instructions": "Nghe 3 đoạn trao đổi ngắn (mỗi đoạn có 2 câu hỏi) về sai lệch nhận thức trong lời khai nhân chứng và chọn đáp án đúng nhất (A, B hoặc C).",
        "multiExtract": true,
        "script": [
          {
            "extractGroup": "e1",
            "qId": "c1-t4-q1",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "I sat through three pre-trial preparation meetings last month, and what troubled me wasn't anyone whispering illicit facts into the witness's ear. It was how repeated questioning polished a hesitant recollection into rock-solid courtroom certainty."
          },
          {
            "extractGroup": "e1",
            "qId": "c1-t4-q1",
            "speaker": "Vikram",
            "voice": "male_us",
            "text": "Counsel always insist they're merely helping nervous civilians avoid stage fright under cross-examination, yet rehearsal subtly rewards fluency over candour. Once a speaker commits to a phrasing twice, doubt feels like weakness."
          },
          {
            "extractGroup": "e1",
            "qId": "c1-t4-q2",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "And look at the timeline in the warehouse appeal. The initial statement came in two days after the break-in, and she hedged on the jacket entirely. Nine days later, she was still unsure when shown a blurry frame."
          },
          {
            "extractGroup": "e1",
            "qId": "c1-t4-q2",
            "speaker": "Vikram",
            "voice": "male_us",
            "text": "Yet fourteen days after the break-in, following a second viewing of the enhanced still, she identified the fleece cuff without hesitation. That fortnight between event and certainty never gets emphasised enough."
          },
          {
            "extractGroup": "e2",
            "qId": "c1-t4-q3",
            "speaker": "Fiona",
            "voice": "female_au",
            "text": "Our municipal pilot switched six precincts from knowing administrators to double-blind photo arrays, where the officer handing over the folders has no clue which portrait belongs to the suspect. Critics predicted convictions would plummet."
          },
          {
            "extractGroup": "e2",
            "qId": "c1-t4-q3",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Did they? Looking at the quarterly return, guilty-suspect identifications actually stayed flat across all six stations. What collapsed dramatically was the rate of confident picks pointing straight at innocent fillers."
          },
          {
            "extractGroup": "e2",
            "qId": "c1-t4-q4",
            "speaker": "Fiona",
            "voice": "female_au",
            "text": "Even with that data on the table, two veteran sergeants walked out of the briefing calling blind folders an insult to professional policing. They still view every safeguard through a remarkably personal lens."
          },
          {
            "extractGroup": "e2",
            "qId": "c1-t4-q4",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "That's the crux of the resistance. Because no one admits to leaning forward or nodding involuntarily, senior officers hear a neutral experimental protocol and assume someone is accusing them of deliberate misconduct."
          },
          {
            "extractGroup": "e3",
            "qId": "c1-t4-q5",
            "speaker": "Tamsin",
            "voice": "female_us",
            "text": "When I reviewed the arcade hold-up transcripts, the cashier spent four lines describing the chrome barrel of the pistol, yet couldn't say whether the coat had a hood. Is that just panic scrambling her recall?"
          },
          {
            "extractGroup": "e3",
            "qId": "c1-t4-q5",
            "speaker": "Kwame",
            "voice": "male_au",
            "text": "Psychologists call it weapon focus. Under acute perceived danger, visual attention funnels narrowly onto the object posing an immediate physical threat, starving peripheral details like clothing or facial proportions of encoding bandwidth."
          },
          {
            "extractGroup": "e3",
            "qId": "c1-t4-q6",
            "speaker": "Tamsin",
            "voice": "female_us",
            "text": "Oddly, though, two other customers swore the getaway car was a silver saloon and got the suspect's height wildly wrong compared with the doorway ruler on camera. Did anything she reported actually hold up?"
          },
          {
            "extractGroup": "e3",
            "qId": "c1-t4-q6",
            "speaker": "Kwame",
            "voice": "male_au",
            "text": "Her visual tags failed across the board, including the supposed forearm tattoo. The sole detail corroborated by the arrest tape was the offender's raspy regional accent, because auditory cues escaped that tunnelled visual glare."
          }
        ],
        "questions": [
          {
            "id": "c1-t4-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — Two defence barristers discussing pre-trial witness preparation",
            "skill": "main_idea",
            "prompt": "What is Hannah's principal objection to repeated pre-trial witness preparation meetings?",
            "options": [
              "Lawyers deliberately plant fabricated evidence during private sessions.",
              "Repeated questioning converts tentative recall into artificial certainty.",
              "Witnesses become too anxious to finish cross-examination."
            ],
            "answer": 1,
            "evidence": "repeated questioning polished a hesitant recollection into rock-solid courtroom certainty",
            "whyWrong": {
              "0": "Hannah nói rõ điều khiến cô bận tâm không phải việc ai đó cố tình thì thầm thông tin giả (illicit facts) cho nhân chứng.",
              "2": "Giảm lo lắng sân khấu (stage fright) là lý lẽ biện hộ của luật sư, không phải mối lo chính của Hannah."
            },
            "fixTip": "Nghe cấu trúc đối lập 'wasn't... It was how...' để nắm đúng trọng tâm phê phán của người nói.",
            "vocabTags": [
              "pre-trial preparation",
              "hesitant recollection",
              "courtroom certainty"
            ]
          },
          {
            "id": "c1-t4-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How long after the warehouse break-in did the witness firmly identify the fleece cuff?",
            "options": [
              "Two days later",
              "Nine days later",
              "Fourteen days later"
            ],
            "answer": 2,
            "evidence": "fourteen days after the break-in, following a second viewing of the enhanced still, she identified the fleece cuff without hesitation",
            "whyWrong": {
              "0": "Hai ngày là lúc lấy lời khai ban đầu, khi đó nhân chứng còn né tránh/ngập ngừng về chiếc áo.",
              "1": "Chín ngày là lúc xem ảnh mờ lần đầu và nhân chứng vẫn chưa chắc chắn."
            },
            "fixTip": "Lập dòng thời gian khi nghe nhiều mốc ngày liên tiếp (two days -> nine days -> fourteen days) và gắn từng mốc với mức độ chắc chắn.",
            "vocabTags": [
              "fortnight",
              "enhanced still",
              "without hesitation"
            ]
          },
          {
            "id": "c1-t4-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — Two forensic researchers reviewing a double-blind photo array study",
            "skill": "negation",
            "prompt": "What did the six-precinct double-blind pilot NOT result in?",
            "options": [
              "A decline in accurate identifications of guilty suspects",
              "A sharp reduction in mistaken choices of innocent fillers",
              "Criticism from experienced officers who attended the briefing"
            ],
            "answer": 0,
            "evidence": "guilty-suspect identifications actually stayed flat across all six stations",
            "whyWrong": {
              "1": "Tỷ lệ chọn nhầm ảnh người vô tội (innocent fillers) thực tế đã giảm mạnh chứ không giữ nguyên.",
              "2": "Hai trung sĩ kỳ cựu đã phản đối ngay tại buổi báo cáo, nên điều này có xảy ra."
            },
            "fixTip": "Để ý từ phủ định NOT trong câu hỏi và đối chiếu với cụm 'stayed flat' (không tăng không giảm) trong lời thoại.",
            "vocabTags": [
              "double-blind",
              "guilty-suspect",
              "stayed flat"
            ]
          },
          {
            "id": "c1-t4-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Owen imply drives senior detectives' opposition to blind photo arrays?",
            "options": [
              "They worry the new folders will slow down booking paperwork.",
              "They doubt the statistical reliability of municipal quarterly audits.",
              "They interpret a neutral safeguard as an accusation against their integrity."
            ],
            "answer": 2,
            "evidence": "senior officers hear a neutral experimental protocol and assume someone is accusing them of deliberate misconduct",
            "whyWrong": {
              "0": "Không có câu nào nhắc đến việc làm chậm thủ tục giấy tờ hành chính.",
              "1": "Kháng cự xuất phát từ cảm giác bị xúc phạm cá nhân chứ không phải tranh luận kỹ thuật về số liệu kiểm toán."
            },
            "fixTip": "Kết nối cụm 'through a remarkably personal lens' của Fiona với giải thích 'accusing them of deliberate misconduct' của Owen.",
            "vocabTags": [
              "experimental protocol",
              "deliberate misconduct",
              "personal lens"
            ]
          },
          {
            "id": "c1-t4-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — A legal journalist and a police archivist discussing weapon focus",
            "skill": "paraphrase",
            "prompt": "How does Kwame define the cognitive effect known as weapon focus?",
            "options": [
              "Attention narrows onto an immediate danger while peripheral details go unencoded.",
              "Emotional shock erases every sensory memory formed during a robbery.",
              "Witnesses invent realistic weapons to justify their fear to detectives."
            ],
            "answer": 0,
            "evidence": "visual attention funnels narrowly onto the object posing an immediate physical threat, starving peripheral details like clothing or facial proportions",
            "whyWrong": {
              "1": "Không phải toàn bộ ký ức đều biến mất; nạn nhân vẫn nhớ rất rõ nòng súng bằng crôm.",
              "2": "Không hề có ý nhân chứng tự bịa ra hung khí để biện minh cho nỗi sợ."
            },
            "fixTip": "Đối chiếu cách diễn đạt lại: 'funnels narrowly onto... immediate physical threat' tương đương 'Attention narrows onto an immediate danger'.",
            "vocabTags": [
              "weapon focus",
              "peripheral details",
              "encoding bandwidth"
            ]
          },
          {
            "id": "c1-t4-q6",
            "num": 6,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which detail from the cashier's report matched the subsequent arrest recording?",
            "options": [
              "The tattoo along the suspect's forearm",
              "The offender's raspy regional accent",
              "The colour and body style of the getaway car"
            ],
            "answer": 1,
            "evidence": "The sole detail corroborated by the arrest tape was the offender's raspy regional accent",
            "whyWrong": {
              "0": "Hình xăm trên cẳng tay bị xếp vào nhóm chi tiết thị giác sai lệch hoàn toàn.",
              "2": "Xe sedan bạc là lời kể của hai khách hàng khác và không được ghi nhận là khớp với băng bắt giữ."
            },
            "fixTip": "Tập trung vào cụm giới hạn 'The sole detail corroborated by...' để lọc nhanh đáp án duy nhất đúng.",
            "vocabTags": [
              "corroborated",
              "raspy regional accent",
              "auditory cues"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Keynote Lecture: Post-Event Contamination & Courtroom Safeguards",
        "instructions": "Nghe bài giảng học thuật của Tiến sĩ Lydia Novak về ô nhiễm ký ức sau sự kiện và điền từ, cụm từ hoặc con số phù hợp vào mỗi chỗ trống.",
        "multiExtract": false,
        "formTitle": "Keynote Lecture Notes: Post-Event Contamination & Courtroom Safeguards",
        "script": [
          {
            "qId": "c1-t4-q7",
            "speaker": "Dr Lydia Novak",
            "voice": "female_uk",
            "text": "Good evening. Most courtroom disputes treat witness memory like a sealed hard drive, yet our multi-site experiments prove how permeable recollections become within moments of a crime. In a baseline control group given neutral questions, only eighteen percent added an unverified detail, and leading interrogations pushed error to sixty-four percent. More strikingly, merely seating a witness beside a persuasive confederate who mentioned a dropped scarf caused forty-two percent of participants to incorporate that nonexistent item into their own reports."
          },
          {
            "qId": "c1-t4-q8",
            "speaker": "Dr Lydia Novak",
            "voice": "female_uk",
            "text": "Psychologists distinguish deliberate dishonesty from what we term source misattribution. Witnesses rarely wake up determined to mislead a jury; instead, they genuinely forget where a vivid phrase originated, fusing a colleague's passing remark or a local news headline directly into their visual scene."
          },
          {
            "qId": "c1-t4-q9",
            "speaker": "Dr Lydia Novak",
            "voice": "female_uk",
            "text": "Timing amplifies this drift dramatically. When we tracked commuters after staged bag-snatching drills, guards reached the scene within four minutes, and formal interviews began twenty-five minutes later. Crucially, the average gap between the incident and informal hallway chatter among bystanders was just eleven minutes—more than enough for narratives to converge before anyone opened a notebook."
          },
          {
            "qId": "c1-t4-q10",
            "speaker": "Dr Lydia Novak",
            "voice": "female_uk",
            "text": "That is why lineup construction demands the same discipline as DNA handling. Investigators often worry that archive snapshots look dated, yet the real safeguard lies in surrounding a suspect portrait with carefully matched foil photographs. If five fillers differ starkly in age, build, or lighting, the target practically leaps off the sheet regardless of genuine recognition."
          },
          {
            "qId": "c1-t4-q11",
            "speaker": "Dr Lydia Novak",
            "voice": "female_uk",
            "text": "Language during the interview matters equally. Our judicial handbook explicitly forbids detectives from slipping leading adjectives into open-ended prompts—avoiding loaded words like 'smashed' or 'lurking' when neutral verbs and closed timestamps have already been recorded. Even a single charged modifier reshapes how fast a witness later estimates a vehicle was travelling."
          },
          {
            "qId": "c1-t4-q12",
            "speaker": "Dr Lydia Novak",
            "voice": "female_uk",
            "text": "Implementation also requires institutional follow-through rather than a weekend workshop. After nine regional constabularies revised their manuals, pilot checks stopped at six months and budget planners asked about three-year outcomes. Our panel instead mandated an audit retention window of eighteen months so appellate reviewers could inspect full identification records before raw logs were purged."
          },
          {
            "qId": "c1-t4-q13",
            "speaker": "Dr Lydia Novak",
            "voice": "female_uk",
            "text": "Crucially, what enters that archive determines whether oversight works at all. Handwritten bullet logs leave too much room for hindsight polishing, and paraphrased detective summaries strip away hesitation cues altogether. Oversight boards now insist exclusively on verbatim transcripts capturing every pause, hedge, and self-correction uttered during the first viewing."
          },
          {
            "qId": "c1-t4-q14",
            "speaker": "Dr Lydia Novak",
            "voice": "female_uk",
            "text": "Finally, let me put the scale of our calibration evidence into perspective. While the original feasibility run enrolled three hundred students and nearly four thousand volunteers received invitations, the final cross-laboratory benchmark pooled complete confidence-accuracy curves from one thousand two hundred participants across five universities. Only datasets of that size give judges empirical grounding rather than courtroom folklore."
          }
        ],
        "questions": [
          {
            "id": "c1-t4-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "After hearing a confederate mention a false item, ______ of mock witnesses incorporated it into their reports.",
            "hint": "Phần trăm (vd: 50%)",
            "answer": "42%",
            "accept": [
              "42%",
              "42 percent",
              "forty-two percent",
              "forty two percent"
            ],
            "evidence": "caused forty-two percent of participants to incorporate that nonexistent item into their own reports",
            "whyWrong": "Dễ nhầm với 18% (nhóm đối chứng câu hỏi trung tính) hoặc 64% (khi dùng câu hỏi dẫn dắt trực tiếp).",
            "fixTip": "Nghe kỹ ba điều kiện thí nghiệm riêng biệt và gán đúng từng con số với cụm 'persuasive confederate'.",
            "vocabTags": [
              "confederate",
              "nonexistent item",
              "incorporate"
            ]
          },
          {
            "id": "c1-t4-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Confusing a bystander's remark with one's own visual memory is defined as ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "source misattribution",
            "accept": [
              "source misattribution"
            ],
            "evidence": "what we term source misattribution",
            "whyWrong": "Đáp án không phải 'deliberate dishonesty' vì giảng viên dùng cụm này để đối lập với hiện tượng nhầm lẫn nguồn ký ức.",
            "fixTip": "Để ý tín hiệu định nghĩa học thuật 'what we term...' để bắt chính xác thuật ngữ và kiểm tra chính tả từng chữ.",
            "vocabTags": [
              "source misattribution",
              "vivid phrase",
              "visual scene"
            ]
          },
          {
            "id": "c1-t4-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "In the staged transit drills, informal hallway chatter among witnesses occurred on average ______ after the incident.",
            "hint": "Thời lượng (vd: 15 minutes)",
            "answer": "11 minutes",
            "accept": [
              "11 minutes",
              "eleven minutes",
              "11 min"
            ],
            "evidence": "the average gap between the incident and informal hallway chatter among bystanders was just eleven minutes",
            "whyWrong": "4 phút là thời gian bảo vệ đến hiện trường, còn 25 phút là lúc bắt đầu phỏng vấn chính thức.",
            "fixTip": "Bám sát cụm 'informal hallway chatter' để chọn đúng khoảng thời gian giữa hai mốc nhiễu khác.",
            "vocabTags": [
              "hallway chatter",
              "bystanders",
              "converge"
            ]
          },
          {
            "id": "c1-t4-q10",
            "num": 10,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Effective arrays place a suspect portrait alongside carefully matched ______ of similar age and build.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "foil photographs",
            "accept": [
              "foil photographs",
              "foil photos"
            ],
            "evidence": "surrounding a suspect portrait with carefully matched foil photographs",
            "whyWrong": "Tránh nhầm với 'archive snapshots' (ảnh lưu trữ cũ) hoặc 'suspect portrait' (chân dung nghi phạm cần bao quanh).",
            "fixTip": "Nhớ đúng cấu trúc 'surrounding X with Y' để biết vị trí chỗ trống cần cụm chỉ nhóm ảnh đối chứng.",
            "vocabTags": [
              "foil photographs",
              "suspect portrait",
              "lineup construction"
            ]
          },
          {
            "id": "c1-t4-q11",
            "num": 11,
            "type": "gap",
            "skill": "negation",
            "prompt": "Judicial guidance strictly prohibits officers from introducing ______ into open-ended interview prompts.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "leading adjectives",
            "accept": [
              "leading adjectives"
            ],
            "evidence": "explicitly forbids detectives from slipping leading adjectives into open-ended prompts",
            "whyWrong": "Không chọn 'neutral verbs' hay 'closed timestamps' vì đây là các thành phần không bị cấm trong câu nói.",
            "fixTip": "Cụm 'explicitly forbids... from slipping' báo hiệu chính xác nội dung cần điền sau động từ cấm.",
            "vocabTags": [
              "leading adjectives",
              "open-ended prompts",
              "charged modifier"
            ]
          },
          {
            "id": "c1-t4-q12",
            "num": 12,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Appellate teams require identification logs to be preserved for an audit window of ______.",
            "hint": "Thời gian (vd: 12 months)",
            "answer": "18 months",
            "accept": [
              "18 months",
              "eighteen months",
              "1.5 years"
            ],
            "evidence": "mandated an audit retention window of eighteen months",
            "whyWrong": "6 tháng là thời điểm dừng kiểm tra thử nghiệm sớm, còn 3 năm chỉ là câu hỏi dài hạn của bộ phận ngân sách.",
            "fixTip": "Chú ý từ 'instead' chỉ phương án cuối cùng hội đồng chính thức thông qua thay vì hai mốc thời gian trước đó.",
            "vocabTags": [
              "audit retention window",
              "constabularies",
              "appellate reviewers"
            ]
          },
          {
            "id": "c1-t4-q13",
            "num": 13,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Oversight boards now rely solely on ______ that retain every hesitation and correction.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "verbatim transcripts",
            "accept": [
              "verbatim transcripts"
            ],
            "evidence": "Oversight boards now insist exclusively on verbatim transcripts",
            "whyWrong": "Ghi chép gạch đầu dòng viết tay và bản tóm tắt của điều tra viên đều bị loại bỏ vì dễ mất dấu hiệu ngập ngừng.",
            "fixTip": "Khi nghe 'insist exclusively on...', chuẩn bị chép nguyên cụm danh từ đứng ngay sau.",
            "vocabTags": [
              "verbatim transcripts",
              "hindsight polishing",
              "hesitation cues"
            ]
          },
          {
            "id": "c1-t4-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The cross-laboratory confidence calibration dataset analysed complete responses from ______.",
            "hint": "Số lượng người (vd: 900 participants)",
            "answer": "1,200 participants",
            "accept": [
              "1,200 participants",
              "1200 participants",
              "one thousand two hundred participants",
              "1,200"
            ],
            "evidence": "pooled complete confidence-accuracy curves from one thousand two hundred participants",
            "whyWrong": "300 là số sinh viên ở vòng thử nghiệm khả thi ban đầu, còn 4.000 là tổng số người được gửi thư mời.",
            "fixTip": "Tách rõ số lượng được mời (invitations) với số lượng dữ liệu hoàn chỉnh thực tế được tổng hợp (pooled complete).",
            "vocabTags": [
              "calibration curves",
              "cross-laboratory",
              "participants"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Radio Symposium: Reconciling Memory Science and Appellate Law",
        "instructions": "Nghe buổi tọa đàm chuyên sâu giữa người dẫn chương trình Martin, Tiến sĩ Matteo Conti và Thẩm phán Eleanor Ward. Chọn đáp án đúng nhất (A, B, C hoặc D).",
        "multiExtract": false,
        "script": [
          {
            "qId": "c1-t4-q15",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Welcome back to Bench and Brain. Matteo, decades of lab work show memory is fragile, yet jury verdicts still hinge on eyewitness accounts. Where do you think lay decision-makers go wrong most consistently?"
          },
          {
            "qId": "c1-t4-q15",
            "speaker": "Dr Matteo Conti",
            "voice": "male_us",
            "text": "It isn't carelessness or apathy—most jurors take their oath intensely seriously. What trips them up is an intuitive folk theory of memory. When a witness delivers an emotional narrative rich in sensory detail, jurors treat that vividness as proof of factual fidelity, overlooking that human recall routinely stitches gaps together."
          },
          {
            "qId": "c1-t4-q16",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Eleanor, some academic reformers argue judges should supply scripted warnings detailing exactly how much trust a jury may place in an identification. Does that appeal from the bench?"
          },
          {
            "qId": "c1-t4-q16",
            "speaker": "Judge Eleanor Ward",
            "voice": "female_au",
            "text": "Not in that prescriptive form, no. Helpful instructions can flag scientifically established risk factors—darkness, stress, cross-race variance—so jurors ask sharper questions. What judicial directions must never attempt is to dictate the exact evidentiary weight assigned to a witness or supplant rigorous cross-examination."
          },
          {
            "qId": "c1-t4-q17",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Still, police academies regularly run intensive weekend workshops claiming to sharpen officers' ability to read micro-expressions and spot deceptive witnesses. Surely structured training helps close the gap?"
          },
          {
            "qId": "c1-t4-q17",
            "speaker": "Dr Matteo Conti",
            "voice": "male_us",
            "text": "If only that were true. Meta-analyses show lie-detection workshops barely nudge accuracy above a coin flip. What reliably shoots up right after the certificate is handed out is the trainee's self-assurance—and an overconfident investigator questioning a shaky witness is a volatile combination."
          },
          {
            "qId": "c1-t4-q18",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Turning briefly to video evidence, people assume high-street security footage solves every dispute over recollection. Eleanor, have cameras actually lowered the burden on courts?"
          },
          {
            "qId": "c1-t4-q18",
            "speaker": "Judge Eleanor Ward",
            "voice": "female_au",
            "text": "Far from it, especially with grainy night-time feeds. Rather than settling facts objectively, low-resolution clips act almost like inkblots—both prosecution and defence teams project a tidy narrative onto ambiguous shadows and leave convinced the screen backs their theory."
          },
          {
            "qId": "c1-t4-q19",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Matteo, if you had funding for just one immediate safeguard to address well-documented errors in cross-racial identifications, where would you direct it first?"
          },
          {
            "qId": "c1-t4-q19",
            "speaker": "Dr Matteo Conti",
            "voice": "male_us",
            "text": "Banning eyewitness accounts outright is politically unrealistic, and revising sentencing brackets misses the root cause entirely. My top priority would be rigorous comparator testing—making sure every photo array includes genuinely diverse, feature-matched alternatives judged by people familiar with that demographic, rather than relying on DNA alone when biological traces simply don't exist."
          },
          {
            "qId": "c1-t4-q20",
            "speaker": "Judge Eleanor Ward",
            "voice": "female_au",
            "text": "And I'd pair that with mandatory video recording of the very first witness interview. Even imperfect accounts become far easier for courts to test when there's an unedited baseline."
          },
          {
            "qId": "c1-t4-q20",
            "speaker": "Dr Matteo Conti",
            "voice": "male_us",
            "text": "Wholeheartedly agreed. Preserving that raw initial snapshot gives both sides an immutable reference point, so months later everyone can immediately spot where certainty hardened or fresh details drifted in during litigation."
          }
        ],
        "questions": [
          {
            "id": "c1-t4-q15",
            "num": 15,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "According to Dr Conti, why do juries routinely misjudge eyewitness testimony?",
            "options": [
              "They grow impatient during lengthy technical presentations by scientists.",
              "They deliberately disregard their oath when a victim appears sympathetic.",
              "They equate vivid emotional storytelling with factual accuracy.",
              "They assume forensic laboratories routinely lose physical exhibits."
            ],
            "answer": 2,
            "evidence": "jurors treat that vividness as proof of factual fidelity, overlooking that human recall routinely stitches gaps together",
            "whyWrong": {
              "0": "Tiến sĩ không nhắc đến việc bồi thẩm viên mất kiên nhẫn trước bài trình bày kỹ thuật.",
              "1": "Ngược lại, ông khẳng định phần lớn bồi thẩm viên coi trọng lời thề công lý (take their oath intensely seriously).",
              "3": "Không có chi tiết nào về việc phòng thí nghiệm làm thất lạc vật chứng."
            },
            "fixTip": "Tìm cụm khái quát cốt lõi 'folk theory of memory' và cách ông giải thích mối liên hệ giữa 'vividness' và 'factual fidelity'.",
            "vocabTags": [
              "factual fidelity",
              "folk theory",
              "sensory detail"
            ]
          },
          {
            "id": "c1-t4-q16",
            "num": 16,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Judge Ward maintain judicial instructions should NOT attempt to do?",
            "options": [
              "Alert jurors to environmental factors such as dim lighting or acute stress.",
              "Prescribe exactly how much evidentiary weight a witness deserves.",
              "Encourage jurors to question assumptions about cross-race identification.",
              "Acknowledge scientific consensus on memory distortion."
            ],
            "answer": 1,
            "evidence": "What judicial directions must never attempt is to dictate the exact evidentiary weight assigned to a witness",
            "whyWrong": {
              "0": "Nêu rõ yếu tố ánh sáng yếu và căng thẳng là điều bà đánh giá hữu ích.",
              "2": "Bà tán thành việc hướng dẫn về sai số nhận diện khác chủng tộc để bồi thẩm đoàn đặt câu hỏi sắc bén hơn.",
              "3": "Bà ủng hộ việc cập nhật các yếu tố rủi ro đã được khoa học xác nhận."
            },
            "fixTip": "Chú ý mệnh đề nhấn mạnh 'What judicial directions must never attempt is...' để phân biệt giới hạn thẩm quyền của thẩm phán.",
            "vocabTags": [
              "evidentiary weight",
              "cross-examination",
              "prescriptive"
            ]
          },
          {
            "id": "c1-t4-q17",
            "num": 17,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Dr Conti imply about weekend lie-detection workshops for police officers?",
            "options": [
              "They are more effective than university courses on memory science.",
              "They only succeed when participants hold senior supervisory ranks.",
              "They reduce false arrests by sharpening sensitivity to micro-expressions.",
              "They inflate investigators' confidence without meaningfully raising accuracy."
            ],
            "answer": 3,
            "evidence": "lie-detection workshops barely nudge accuracy above a coin flip. What reliably shoots up right after the certificate is handed out is the trainee's self-assurance",
            "whyWrong": {
              "0": "Không có phép so sánh nào nói hội thảo cuối tuần tốt hơn khóa đại học.",
              "1": "Không hề đề cập đến điều kiện cấp bậc của học viên.",
              "2": "Ngược lại, độ chính xác chỉ nhỉnh hơn mức tung đồng xu nên không giảm bắt nhầm."
            },
            "fixTip": "Ghép hai vế tương phản 'barely nudge accuracy' và 'reliably shoots up... self-assurance' để rút ra hàm ý phê phán.",
            "vocabTags": [
              "micro-expressions",
              "coin flip",
              "self-assurance"
            ]
          },
          {
            "id": "c1-t4-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How does Judge Ward characterise courtroom interpretations of low-resolution CCTV clips?",
            "options": [
              "Opposing lawyers project their preferred narratives onto unclear footage.",
              "Prosecutors systematically withhold night-time video files from juries.",
              "Digital compression software deletes the critical frame before trial.",
              "Modern cameras have rendered eyewitness accounts largely obsolete."
            ],
            "answer": 0,
            "evidence": "both prosecution and defence teams project a tidy narrative onto ambiguous shadows",
            "whyWrong": {
              "1": "Không có cáo buộc công tố viên giấu video ban đêm.",
              "2": "Vấn đề nằm ở cách diễn giải hình ảnh mờ, không phải lỗi phần mềm xóa khung hình.",
              "3": "Bà bác bỏ giả định camera đã giúp tòa án dễ dàng hơn ('Far from it')."
            },
            "fixTip": "Phép so sánh ẩn dụ 'act almost like inkblots' (như vết mực loang trắc nghiệm tâm lý) chỉ việc hai bên tự chiếu diễn giải chủ quan vào ảnh mờ.",
            "vocabTags": [
              "inkblots",
              "ambiguous shadows",
              "low-resolution"
            ]
          },
          {
            "id": "c1-t4-q19",
            "num": 19,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which intervention does Dr Conti prioritise to cut cross-racial identification errors?",
            "options": [
              "Excluding eyewitness evidence whenever no biological trace is recovered.",
              "Adjusting maximum sentencing guidelines for disputed convictions.",
              "Ensuring photo arrays contain genuinely well-matched comparator faces.",
              "Replacing human juries with automated DNA screening panels."
            ],
            "answer": 2,
            "evidence": "My top priority would be rigorous comparator testing—making sure every photo array includes genuinely diverse, feature-matched alternatives",
            "whyWrong": {
              "0": "Ông nói thẳng việc cấm hoàn toàn lời khai nhân chứng là thiếu thực tế về chính trị.",
              "1": "Sửa khung hình phạt hoàn toàn không chạm tới nguyên nhân gốc rễ.",
              "3": "Chỉ dựa vào DNA không khả thi ở những vụ việc vốn không có mẫu sinh học."
            },
            "fixTip": "Nghe loại trừ lần lượt ba phương án bị bác bỏ trước cụm chốt 'My top priority would be...'.",
            "vocabTags": [
              "comparator testing",
              "feature-matched",
              "cross-racial"
            ]
          },
          {
            "id": "c1-t4-q20",
            "num": 20,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What shared benefit of video-recording the first witness interview do both speakers emphasise?",
            "options": [
              "It eliminates the need for witnesses to attend appellate hearings.",
              "It creates an unaltered baseline that exposes later shifts in memory.",
              "It prevents defence lawyers from challenging lighting conditions.",
              "It accelerates jury deliberations during high-profile criminal trials."
            ],
            "answer": 1,
            "evidence": "Preserving that raw initial snapshot gives both sides an immutable reference point, so months later everyone can immediately spot where certainty hardened",
            "whyWrong": {
              "0": "Cả hai không nói ghi hình sẽ thay thế hoàn toàn sự có mặt tại phiên phúc thẩm.",
              "2": "Không hề có mục đích ngăn luật sư bào chữa tranh tụng về điều kiện ánh sáng.",
              "3": "Không đề cập đến tốc độ nghị án của bồi thẩm đoàn."
            },
            "fixTip": "Nối cụm 'unedited baseline' của thẩm phán với 'immutable reference point' của tiến sĩ để chốt điểm đồng thuận.",
            "vocabTags": [
              "immutable reference point",
              "raw initial snapshot",
              "baseline"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Dual Matching: Five Perspectives on Eyewitness Testimony",
        "instructions": "Nghe 5 người nói về trải nghiệm với bằng chứng nhân chứng. Thực hiện cả hai nhiệm vụ cùng lúc: Task 1 (Q21–Q25) chọn điều khiến mỗi người bắt đầu nghi ngờ độ tin cậy (A–H); Task 2 (Q26–Q30) chọn biện pháp mỗi người cho rằng nên ưu tiên (A–H). Mỗi chữ cái chỉ dùng một lần trong từng Task.",
        "multiExtract": true,
        "taskOneTitle": "Task 1 (Q21–Q25): What first made each speaker question eyewitness reliability?",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "Comparing an early rough description with a polished courtroom statement"
          },
          {
            "key": "B",
            "text": "Realising personal certainty grew only after viewing poor-quality footage"
          },
          {
            "key": "C",
            "text": "Discovering witnesses who chatted beforehand echoed identical inaccuracies"
          },
          {
            "key": "D",
            "text": "Reading a news headline that contradicted the victim's original timeline"
          },
          {
            "key": "E",
            "text": "Seeing how piecemeal facial-feature construction erased holistic recognition"
          },
          {
            "key": "F",
            "text": "Noticing an interpreter subtly alter the tone of a witness's response"
          },
          {
            "key": "G",
            "text": "Finding an old case note showing subtle praise after a photo choice"
          },
          {
            "key": "H",
            "text": "Learning a colleague failed to spot an obvious disguise during a drill"
          }
        ],
        "taskTwoTitle": "Task 2 (Q26–Q30): What safeguard does each speaker believe should be prioritised?",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "Barring investigators assigned to a case from administering its line-up"
          },
          {
            "key": "B",
            "text": "Briefing jurors early on how acute stress shapes visual recall"
          },
          {
            "key": "C",
            "text": "Restricting newspaper access to preliminary arrest photographs"
          },
          {
            "key": "D",
            "text": "Recording a witness's initial degree of uncertainty word for word"
          },
          {
            "key": "E",
            "text": "Replacing paper photo folders with animated three-dimensional models"
          },
          {
            "key": "F",
            "text": "Keeping witnesses physically apart until formal statements are taken"
          },
          {
            "key": "G",
            "text": "Offering annual refresher exams to retired courtroom stenographers"
          },
          {
            "key": "H",
            "text": "Mandating uninterrupted audio capture across every identification session"
          }
        ],
        "script": [
          {
            "extractGroup": "s1",
            "qId": "c1-t4-q21",
            "qIds": [
              "c1-t4-q21",
              "c1-t4-q26"
            ],
            "speaker": "Beatriz",
            "voice": "female_us",
            "text": "When I served on a commercial burglary jury, three shop assistants sounded uncannily synchronised about a bright yellow van—until cross-examination showed the parking lot held a white courier truck. They'd spent forty minutes drinking tea in the breakroom comparing notes beforehand, copying each other's mistake wholesale."
          },
          {
            "extractGroup": "s1",
            "qId": "c1-t4-q21",
            "qIds": [
              "c1-t4-q21",
              "c1-t4-q26"
            ],
            "speaker": "Beatriz",
            "voice": "female_us",
            "text": "I never doubted their honesty for a second, yet that evening changed how I read testimony. Police don't need flashy tech to prevent that contamination; simply keeping witnesses in separate rooms until formal statements are sealed would eliminate half the echo chamber."
          },
          {
            "extractGroup": "s2",
            "qId": "c1-t4-q22",
            "qIds": [
              "c1-t4-q22",
              "c1-t4-q27"
            ],
            "speaker": "Gavin",
            "voice": "male_au",
            "text": "Years after retiring as an inspector, I audited an archived robbery file for a university panel and stopped cold at a handwritten margin note. Right after a hesitant teenager pointed at image four, the detective had scribbled 'reassured her that matched our lead'. Even benign encouragement cements shaky guesswork forever."
          },
          {
            "extractGroup": "s2",
            "qId": "c1-t4-q22",
            "qIds": [
              "c1-t4-q22",
              "c1-t4-q27"
            ],
            "speaker": "Gavin",
            "voice": "male_au",
            "text": "Honestly, retraining alone doesn't erase unconscious body language. We shouldn't permit detectives assigned to an active file to run its identification session at all—bring in an uninvolved colleague from another unit who literally cannot give away the answer."
          },
          {
            "extractGroup": "s3",
            "qId": "c1-t4-q23",
            "qIds": [
              "c1-t4-q23",
              "c1-t4-q28"
            ],
            "speaker": "Keiko",
            "voice": "female_uk",
            "text": "After an armed theft at my corner shop, I couldn't stop doubting my own eyes—well, not immediately, actually. On the night itself I gave police a vague guess, yet two weeks later in court I felt bizarrely sure. It hit me only afterwards that replaying our fuzzy ceiling camera ten times had overwritten my raw memory."
          },
          {
            "extractGroup": "s3",
            "qId": "c1-t4-q23",
            "qIds": [
              "c1-t4-q23",
              "c1-t4-q28"
            ],
            "speaker": "Keiko",
            "voice": "female_uk",
            "text": "Nobody had asked me to put numbers on my doubts on night one. What courts urgently need is a rule requiring officers to write down a witness's initial uncertainty word for word, before later viewings silently turn 'maybe' into 'definitely'."
          },
          {
            "extractGroup": "s4",
            "qId": "c1-t4-q24",
            "qIds": [
              "c1-t4-q24",
              "c1-t4-q29"
            ],
            "speaker": "Hamid",
            "voice": "male_uk",
            "text": "I spent a decade assembling police composites from eye catalogues, convinced sharper nose templates meant better leads. Then two blind trials shattered that assumption: forcing a witness to pick eyes, chin, and hairline piece by piece actually destroyed their natural grasp of the whole face, leaving caricatures nobody recognised."
          },
          {
            "extractGroup": "s4",
            "qId": "c1-t4-q24",
            "qIds": [
              "c1-t4-q24",
              "c1-t4-q29"
            ],
            "speaker": "Hamid",
            "voice": "male_uk",
            "text": "Now I spend more time advocating transparency than drawing eyebrows. Regardless of which software gets bought, every identification interview should carry uninterrupted audio recording from start to finish so subtle leading cues cannot vanish between drafts."
          },
          {
            "extractGroup": "s5",
            "qId": "c1-t4-q25",
            "qIds": [
              "c1-t4-q25",
              "c1-t4-q30"
            ],
            "speaker": "Imogen",
            "voice": "female_au",
            "text": "In legal-aid appeal work, nothing alarms me more than setting page one of a file next to trial transcripts nine months later. A caller who originally described 'medium build, maybe clean-shaven' somehow re-emerges before the judge delivering a razor-sharp portrait that reads like a rehearsed script."
          },
          {
            "extractGroup": "s5",
            "qId": "c1-t4-q25",
            "qIds": [
              "c1-t4-q25",
              "c1-t4-q30"
            ],
            "speaker": "Imogen",
            "voice": "female_au",
            "text": "By the time appeals open, reversing a jury's impression feels uphill. We need to brief jurors right at the outset about how acute fear distorts perception, rather than dropping a dry paragraph of psychological jargon at the end of summing-up."
          }
        ],
        "questions": [
          {
            "id": "c1-t4-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 — Task 1: What prompted Beatriz to question witness reliability",
            "answer": "C",
            "evidence": "drinking tea in the breakroom comparing notes beforehand, copying each other's mistake wholesale",
            "whyWrong": "Dễ nhầm với A (so sánh bản mô tả cũ với phiên tòa), nhưng điểm khiến Beatriz giật mình là ba nhân chứng ngồi trao đổi trước rồi lặp lại cùng một chi tiết sai.",
            "fixTip": "Nghe cả đoạn để bắt nguyên nhân gốc ('comparing notes beforehand') thay vì dừng ở màu xe.",
            "vocabTags": [
              "synchronised",
              "comparing notes",
              "contamination"
            ]
          },
          {
            "id": "c1-t4-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "paraphrase",
            "prompt": "Speaker 2 — Task 1: What prompted Gavin to question witness reliability",
            "answer": "G",
            "evidence": "handwritten margin note. Right after a hesitant teenager pointed at image four, the detective had scribbled 'reassured her that matched our lead'",
            "whyWrong": "Gavin không đọc báo (D) mà rà soát hồ sơ cũ và thấy ghi chú bên lề về lời khen/trấn an sau khi chọn ảnh.",
            "fixTip": "Ghép cụm 'reassured her that matched our lead' với phương án G ('subtle praise after a photo choice').",
            "vocabTags": [
              "margin note",
              "benign encouragement",
              "shaky guesswork"
            ]
          },
          {
            "id": "c1-t4-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "negation",
            "prompt": "Speaker 3 — Task 1: What prompted Keiko to question witness reliability",
            "answer": "B",
            "evidence": "replaying our fuzzy ceiling camera ten times had overwritten my raw memory",
            "whyWrong": "Không chọn C vì Keiko không bàn chuyện với nhân chứng khác; cô nhận ra sự chắc chắn tăng lên chỉ sau khi tự xem lại camera mờ nhiều lần.",
            "fixTip": "Để ý cụm tự đính chính 'not immediately, actually... hit me only afterwards' để bắt đúng thời điểm bừng tỉnh.",
            "vocabTags": [
              "overwritten",
              "raw memory",
              "fuzzy ceiling camera"
            ]
          },
          {
            "id": "c1-t4-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "distractor",
            "prompt": "Speaker 4 — Task 1: What prompted Hamid to question witness reliability",
            "answer": "E",
            "evidence": "forcing a witness to pick eyes, chin, and hairline piece by piece actually destroyed their natural grasp of the whole face",
            "whyWrong": "Bẫy nằm ở cụm 'eye catalogues' dễ khiến tưởng nhầm sang G hoặc A, nhưng phát hiện chính là cách ghép từng mảnh rời rạc phá hỏng khả năng nhận diện tổng thể.",
            "fixTip": "Chuyển đổi cụm 'piece by piece... whole face' thành từ khóa học thuật 'piecemeal... holistic recognition'.",
            "vocabTags": [
              "piecemeal",
              "composites",
              "whole face"
            ]
          },
          {
            "id": "c1-t4-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 1: What prompted Imogen to question witness reliability",
            "answer": "A",
            "evidence": "setting page one of a file next to trial transcripts nine months later",
            "whyWrong": "Không chọn F (phiên dịch viên) vì Imogen không nhắc tới phiên dịch; cô đối chiếu hồ sơ ngày đầu với biên bản xét xử trau chuốt sau 9 tháng.",
            "fixTip": "Từ hai đầu mốc tương phản 'medium build, maybe clean-shaven' và 'razor-sharp portrait', suy ra phương án A.",
            "vocabTags": [
              "trial transcripts",
              "rehearsed script",
              "legal-aid"
            ]
          },
          {
            "id": "c1-t4-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 — Task 2: Safeguard prioritised by Beatriz",
            "answer": "F",
            "evidence": "keeping witnesses in separate rooms until formal statements are sealed",
            "whyWrong": "Không chọn B (tập huấn bồi thẩm đoàn) vì biện pháp Beatriz đề xuất hướng thẳng tới cách cảnh sát tách riêng nhân chứng trước khi lấy lời khai.",
            "fixTip": "Nghe phần cuối mỗi người nói để chốt giải pháp hành động rõ ràng nhất cho Task 2.",
            "vocabTags": [
              "separate rooms",
              "formal statements",
              "echo chamber"
            ]
          },
          {
            "id": "c1-t4-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "paraphrase",
            "prompt": "Speaker 2 — Task 2: Safeguard prioritised by Gavin",
            "answer": "A",
            "evidence": "shouldn't permit detectives assigned to an active file to run its identification session at all",
            "whyWrong": "Tránh nhầm với H (ghi âm toàn bộ); Gavin tập trung vào việc không cho điều tra viên phụ trách vụ án trực tiếp chủ trì nhận diện.",
            "fixTip": "Nhớ diễn đạt tương đương: 'uninvolved colleague from another unit' là cách thực hiện biện pháp A.",
            "vocabTags": [
              "active file",
              "uninvolved colleague",
              "body language"
            ]
          },
          {
            "id": "c1-t4-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "negation",
            "prompt": "Speaker 3 — Task 2: Safeguard prioritised by Keiko",
            "answer": "D",
            "evidence": "write down a witness's initial uncertainty word for word",
            "whyWrong": "Không chọn C (hạn chế báo chí) vì Keiko đề cập tới camera cửa hàng và việc ghi nguyên văn mức độ chưa chắc chắn ở đêm đầu tiên.",
            "fixTip": "Nghe câu phủ định 'Nobody had asked me to...' để thấy ngay khoảng trống quy trình mà người nói muốn lấp.",
            "vocabTags": [
              "initial uncertainty",
              "word for word",
              "raw memory"
            ]
          },
          {
            "id": "c1-t4-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 — Task 2: Safeguard prioritised by Hamid",
            "answer": "H",
            "evidence": "every identification interview should carry uninterrupted audio recording from start to finish",
            "whyWrong": "Không chọn E (mô hình 3D) vì Hamid nói phần mềm nào không quan trọng bằng việc ghi âm liên tục toàn buổi phỏng vấn.",
            "fixTip": "Cụm 'Regardless of which software...' loại ngay phương án thiên về công nghệ dựng hình 3D.",
            "vocabTags": [
              "uninterrupted audio recording",
              "leading cues",
              "transparency"
            ]
          },
          {
            "id": "c1-t4-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 2: Safeguard prioritised by Imogen",
            "answer": "B",
            "evidence": "brief jurors right at the outset about how acute fear distorts perception",
            "whyWrong": "Không chọn D hay H vì Imogen nhấn mạnh thời điểm đào tạo/hướng dẫn bồi thẩm viên ngay đầu phiên thay vì ghi chép hồ sơ cảnh sát.",
            "fixTip": "Nối 'right at the outset' với 'brief jurors early' để tách khỏi việc hướng dẫn khô khan cuối phiên.",
            "vocabTags": [
              "at the outset",
              "acute fear",
              "summing-up"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "c1-t5",
    "level": "C1",
    "index": 5,
    "free": false,
    "durationMin": 40,
    "title": "Architectural Heritage vs High-Density Growth",
    "topic": "Architecture & Society",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Three Paired Extracts: Planning Historic Quarters",
        "instructions": "Nghe 3 đoạn trao đổi ngắn (mỗi đoạn có 2 câu hỏi) về bảo tồn di sản kiến trúc và phát triển đô thị mật độ cao, rồi chọn đáp án đúng nhất (A, B hoặc C).",
        "multiExtract": true,
        "script": [
          {
            "extractGroup": "e1",
            "qId": "c1-t5-q1",
            "speaker": "Haruto",
            "voice": "male_us",
            "text": "The developers' revised scheme for the 1924 brick tram depot actually keeps the riveted steel roof trusses intact, which ought to satisfy the local conservation group."
          },
          {
            "extractGroup": "e1",
            "qId": "c1-t5-q1",
            "speaker": "Niamh",
            "voice": "female_uk",
            "text": "Saving ironwork is welcome, sure, yet boxing the hall inside a climate-controlled retail atrium severs it from everyday neighbourhood life. If residents only pass through to buy luxury coffee, the civic character evaporates."
          },
          {
            "extractGroup": "e1",
            "qId": "c1-t5-q2",
            "speaker": "Haruto",
            "voice": "male_us",
            "text": "Still, councillors trimmed the residential tower overlooking the terrace. Originally the consortium pushed for fourteen storeys, and the heritage panel counter-proposed six to protect the embankment."
          },
          {
            "extractGroup": "e1",
            "qId": "c1-t5-q2",
            "speaker": "Niamh",
            "voice": "female_uk",
            "text": "And after three rounds of mediation, they settled on a nine-storey stepped annex set back from the river wall—tall enough to fund repairs without dwarfing the brick gables."
          },
          {
            "extractGroup": "e2",
            "qId": "c1-t5-q3",
            "speaker": "Diego",
            "voice": "male_au",
            "text": "Councils are under huge pressure to lift energy ratings on Victorian terraces fast, so contractors keep pitching spray-on waterproof renders and dense exterior foam boards."
          },
          {
            "extractGroup": "e2",
            "qId": "c1-t5-q3",
            "speaker": "Tessa",
            "voice": "female_us",
            "text": "Which is precisely what destroys nineteenth-century masonry. Solid-brick walls rely on lime mortar to release moisture outward, so engineers must never wrap them in dense synthetic exterior foam cladding that traps damp inside the beams."
          },
          {
            "extractGroup": "e2",
            "qId": "c1-t5-q4",
            "speaker": "Diego",
            "voice": "male_au",
            "text": "Try telling that to the subsidy office. Their application spreadsheet awards points strictly for projected kilowatt-hour drops over year one, with zero weighting for timber rot twenty winters down the line."
          },
          {
            "extractGroup": "e2",
            "qId": "c1-t5-q4",
            "speaker": "Tessa",
            "voice": "female_us",
            "text": "Short-term carbon theatre at the expense of buildings that already lasted a hundred and fifty years."
          },
          {
            "extractGroup": "e3",
            "qId": "c1-t5-q5",
            "speaker": "Julian",
            "voice": "male_uk",
            "text": "Architects are campaigning hard to grant heritage status to the 1968 concrete estate on Meadow Hill, yet tenants voted almost evenly down the middle. I expected stronger pride in living in a landmark."
          },
          {
            "extractGroup": "e3",
            "qId": "c1-t5-q5",
            "speaker": "Amara",
            "voice": "female_au",
            "text": "Pride doesn't fix freezing radiators. Residents fear listing orders will lock the block into onerous consent procedures, stalling essential upgrades and quietly pushing service charges through the roof."
          },
          {
            "extractGroup": "e3",
            "qId": "c1-t5-q6",
            "speaker": "Julian",
            "voice": "male_uk",
            "text": "So has the housing trust scrapped the whole estate's postwar features to appease the budget committee? The sunken car park looked doomed last winter."
          },
          {
            "extractGroup": "e3",
            "qId": "c1-t5-q6",
            "speaker": "Amara",
            "voice": "female_au",
            "text": "That underground deck is definitely going, and the drafty single-glazed frames are being swapped for replica aluminum profiles. Only the landscaped elevated walkway stays untouched under the compromise."
          }
        ],
        "questions": [
          {
            "id": "c1-t5-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — Two urban planners discussing a riverside tram-depot redevelopment",
            "skill": "main_idea",
            "prompt": "What is Niamh's principal reservation about the amended tram-depot proposal?",
            "options": [
              "Turning the hall into an enclosed shopping atrium isolates it from daily civic life.",
              "Replacing the riveted roof trusses weakens the depot's industrial history.",
              "Allowing riverside cafes raises noise complaints from elderly neighbours."
            ],
            "answer": 0,
            "evidence": "boxing the hall inside a climate-controlled retail atrium severs it from everyday neighbourhood life",
            "whyWrong": {
              "1": "Haruto xác nhận phương án mới vẫn giữ nguyên giàn mái thép đinh tán (riveted steel roof trusses intact).",
              "2": "Không hề nhắc tới khiếu nại tiếng ồn từ cư dân lớn tuổi."
            },
            "fixTip": "Nghe phần nhượng bộ 'Saving ironwork is welcome, sure, yet...' để bắt trọng tâm phản đối sau 'yet'.",
            "vocabTags": [
              "retail atrium",
              "roof trusses",
              "civic character"
            ]
          },
          {
            "id": "c1-t5-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How tall will the agreed stepped annex beside the riverfront terrace be?",
            "options": [
              "Six storeys",
              "Fourteen storeys",
              "Nine storeys"
            ],
            "answer": 2,
            "evidence": "they settled on a nine-storey stepped annex set back from the river wall",
            "whyWrong": {
              "0": "Sáu tầng là phương án phản đề xuất ban đầu của hội đồng di sản.",
              "1": "Mười bốn tầng là đòi hỏi ban đầu của liên danh nhà đầu tư trước khi đàm phán."
            },
            "fixTip": "Ghi nhanh ba mức chiều cao theo ai đề xuất: nhà đầu tư (14) -> hội đồng di sản (6) -> thỏa thuận cuối (9).",
            "vocabTags": [
              "stepped annex",
              "mediation",
              "embankment"
            ]
          },
          {
            "id": "c1-t5-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — A heritage architect and an engineer debating lime-mortar retrofits",
            "skill": "negation",
            "prompt": "What does Tessa insist engineers must NOT fit onto solid-brick Victorian walls?",
            "options": [
              "Breathable lime mortar repointing along exterior joints",
              "Dense synthetic exterior foam cladding that traps internal damp",
              "Timber joists reinforced along interior loft ceilings"
            ],
            "answer": 1,
            "evidence": "engineers must never wrap them in dense synthetic exterior foam cladding that traps damp inside the beams",
            "whyWrong": {
              "0": "Vữa vôi (lime mortar) là vật liệu giúp tường thoát ẩm, được Tessa bảo vệ chứ không cấm.",
              "2": "Dầm gỗ chỉ là phần bị hơi ẩm kẹt lại làm hư hại, không phải thứ bị cấm lắp đặt."
            },
            "fixTip": "Nghe trực tiếp động từ phủ định mạnh 'must never wrap them in...' để chốt đúng vật liệu bị cấm.",
            "vocabTags": [
              "lime mortar",
              "foam cladding",
              "solid-brick"
            ]
          },
          {
            "id": "c1-t5-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Diego imply is flawed about municipal energy-upgrade grant criteria?",
            "options": [
              "They reward immediate energy drops while ignoring long-term structural damage.",
              "They favour heritage estates over low-income suburban apartments.",
              "They take too long to audit kilowatt-hour readings after completion."
            ],
            "answer": 0,
            "evidence": "awards points strictly for projected kilowatt-hour drops over year one, with zero weighting for timber rot twenty winters down the line",
            "whyWrong": {
              "1": "Không có chi tiết so sánh bất công giữa khu di sản và chung cư ngoại ô.",
              "2": "Vấn đề không phải tốc độ kiểm toán chậm mà là thang điểm thiếu yếu tố bền vững dài hạn."
            },
            "fixTip": "Chú ý cặp đối lập thời gian 'over year one' vs 'twenty winters down the line' để suy ra phê phán về tư duy ngắn hạn.",
            "vocabTags": [
              "subsidy office",
              "weighting",
              "timber rot"
            ]
          },
          {
            "id": "c1-t5-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — A curator and a councillor on listing postwar brutalist estates",
            "skill": "paraphrase",
            "prompt": "Why are residents of the Meadow Hill estate hesitant about heritage listing?",
            "options": [
              "They prefer modern glass high-rises with private rooftop pools.",
              "They dislike historians visiting the courtyard every weekend.",
              "They worry protections could delay urgent repairs and raise maintenance fees."
            ],
            "answer": 2,
            "evidence": "listing orders will lock the block into onerous consent procedures, stalling essential upgrades and quietly pushing service charges through the roof",
            "whyWrong": {
              "0": "Cư dân không đòi chuyển sang nhà kính cao tầng có hồ bơi.",
              "1": "Không hề đề cập đến khách tham quan cuối tuần."
            },
            "fixTip": "Chuyển thành ngữ 'pushing service charges through the roof' sang cách diễn đạt 'raise maintenance fees'.",
            "vocabTags": [
              "listing orders",
              "consent procedures",
              "service charges"
            ]
          },
          {
            "id": "c1-t5-q6",
            "num": 6,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which original element of the 1968 estate will remain intact under the compromise budget?",
            "options": [
              "The underground sunken car park",
              "The landscaped elevated walkway",
              "The single-glazed window frames"
            ],
            "answer": 1,
            "evidence": "Only the landscaped elevated walkway stays untouched under the compromise",
            "whyWrong": {
              "0": "Bãi đậu xe ngầm chắc chắn sẽ bị phá bỏ ('definitely going').",
              "2": "Khung cửa kính đơn bị gió lùa sẽ được thay bằng khung nhôm mô phỏng."
            },
            "fixTip": "Chờ từ khóa loại trừ 'Only ... stays untouched' để lọc ngay hai hạng mục đã bị thay/dỡ.",
            "vocabTags": [
              "elevated walkway",
              "single-glazed",
              "compromise"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Symposium Lecture: Gentle Density & Material Stewardship",
        "instructions": "Nghe bài thuyết trình của Tiến sĩ Alistair Kerr về mật độ đô thị vừa phải và quản trị vật liệu xây dựng, rồi điền từ, cụm từ hoặc con số phù hợp vào mỗi chỗ trống.",
        "multiExtract": false,
        "formTitle": "Symposium Notes: Urban Infill, Daylight Rights & Material Stewardship",
        "script": [
          {
            "qId": "c1-t5-q7",
            "speaker": "Dr Alistair Kerr",
            "voice": "male_uk",
            "text": "Good morning, everyone. When politicians debate housing shortages, they instinctively point either toward fragile greenfield farms or sixty-storey steel towers. Yet our aerial audit across twelve historic cities challenges that false binary. While suburban fringes hold fifty-two percent of vacant reserves and redundant industrial strips account for nineteen percent, fully thirty-eight percent of central-ward plots consist of underused single-storey car yards or awkwardly fenced gap sites."
          },
          {
            "qId": "c1-t5-q8",
            "speaker": "Dr Alistair Kerr",
            "voice": "male_uk",
            "text": "Stitching four- to six-storey mansion blocks into those gaps exemplifies what planners call gentle density. Rather than fracturing historic street rhythm, low-rise intensification quietly doubles resident numbers while keeping doorways, corner shops, and shade trees squarely at human scale."
          },
          {
            "qId": "c1-t5-q9",
            "speaker": "Dr Alistair Kerr",
            "voice": "male_uk",
            "text": "Of course, intensification triggers legitimate anxiety about overshadowing. Developer lobbies pushed to trim winter-solstice sunlight protections down to one point five hours, whereas strict heritage enclaves demanded four full hours across every garden. After daylight modelling in Helsinki and Leeds, the revised code established a minimum winter-solstice threshold of two point five hours reaching ground-floor living rooms."
          },
          {
            "qId": "c1-t5-q10",
            "speaker": "Dr Alistair Kerr",
            "voice": "male_uk",
            "text": "Layout matters just as deeply inside the block perimeter. Instead of leaving blank rear service lanes or pouring revenue into underground private garages and rooftop decks, our best infill case studies convert dead tarmac into shared internal courtyards—planting rain gardens and bike shelters that cool neighbouring brick walls through July heatwaves."
          },
          {
            "qId": "c1-t5-q11",
            "speaker": "Dr Alistair Kerr",
            "voice": "male_uk",
            "text": "Aesthetically, the quickest route to mediocrity is superficial nostalgia. Respectful conservation councils explicitly steer architects away from facade replication—slapping ornamental Georgian cornices onto cheap steel boxes—and encourage honest contemporary joinery calibrated to historic eaves lines and masonry proportions."
          },
          {
            "qId": "c1-t5-q12",
            "speaker": "Dr Alistair Kerr",
            "voice": "male_uk",
            "text": "Economic lifecycle figures reinforce that argument. Load-bearing Victorian brickwork routinely performs past a hundred and twenty years, and silicone facade sealants fail inside twenty-five years. By comparison, engineers now calculate that cheaply bolted curtain-wall glazing reaches structural replacement at around sixty-five years, leaving future municipalities holding a colossal refit invoice."
          },
          {
            "qId": "c1-t5-q13",
            "speaker": "Dr Alistair Kerr",
            "voice": "male_uk",
            "text": "Even beautifully proportioned quarters fail socially if rising rents drive out bakers, teachers, and librarians. Short-term tenant rebates expire quickly, and commercial tax holidays mainly boost developer margins. Cities achieving lasting affordability lock plots into community land trusts, holding the underlying soil outside speculative resale cycles permanently."
          },
          {
            "qId": "c1-t5-q14",
            "speaker": "Dr Alistair Kerr",
            "voice": "male_uk",
            "text": "Finally, high-density living depends on generous shared greenery right outside the front step. Early municipal targets accepted a three-hundred-metre stroll to open parkland, and ambitious eco-villages aim for eighty metres. Our revised civic design metric mandates a maximum walking distance of one hundred and forty metres from apartment entrances to a shaded pocket park."
          }
        ],
        "questions": [
          {
            "id": "c1-t5-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Aerial audits found that ______ of central-ward plots are underused car yards or gap sites.",
            "hint": "Phần trăm (vd: 45%)",
            "answer": "38%",
            "accept": [
              "38%",
              "38 percent",
              "thirty-eight percent",
              "thirty eight percent"
            ],
            "evidence": "thirty-eight percent of central-ward plots consist of underused single-storey car yards",
            "whyWrong": "Không nhầm với 52% (đất trống vùng ven) hoặc 19% (dải đất công nghiệp cũ).",
            "fixTip": "Nghe chính xác địa điểm 'central-ward plots' để tách số 38% khỏi hai khu vực khác.",
            "vocabTags": [
              "central-ward plots",
              "gap sites",
              "aerial audit"
            ]
          },
          {
            "id": "c1-t5-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Inserting low-rise mansion blocks that preserve street rhythm is known as ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "gentle density",
            "accept": [
              "gentle density"
            ],
            "evidence": "exemplifies what planners call gentle density",
            "whyWrong": "Không điền 'human scale' (tỉ lệ con người) vì cụm này chỉ kết quả đi kèm chứ không phải tên gọi của mô hình tăng mật độ.",
            "fixTip": "Bắt đúng cấu trúc giới thiệu thuật ngữ chuyên ngành 'what planners call...'.",
            "vocabTags": [
              "gentle density",
              "mansion blocks",
              "street rhythm"
            ]
          },
          {
            "id": "c1-t5-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The updated daylight code guarantees at least ______ of winter-solstice sunlight in ground-floor rooms.",
            "hint": "Thời gian (vd: 3 hours)",
            "answer": "2.5 hours",
            "accept": [
              "2.5 hours",
              "two point five hours",
              "two and a half hours",
              "2.5 hrs"
            ],
            "evidence": "minimum winter-solstice threshold of two point five hours",
            "whyWrong": "1,5 giờ là mức nhà đầu tư muốn hạ xuống, còn 4 giờ là yêu cầu khắt khe tại vùng di sản đặc biệt.",
            "fixTip": "Phân biệt đề xuất hai phía (1.5 và 4) với mức quy chuẩn chính thức được thông qua (2.5).",
            "vocabTags": [
              "winter-solstice",
              "overshadowing",
              "daylight code"
            ]
          },
          {
            "id": "c1-t5-q10",
            "num": 10,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Strong infill designs replace empty rear lanes with shared ______ containing rain gardens.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "internal courtyards",
            "accept": [
              "internal courtyards",
              "courtyards"
            ],
            "evidence": "convert dead tarmac into shared internal courtyards",
            "whyWrong": "Tránh chọn bãi xe ngầm ('underground private garages') hay sân mái ('rooftop decks') vì đây là các phương án bị bác bỏ.",
            "fixTip": "Nghe 'Instead of... convert dead tarmac into...' để nắm chắc hạng mục thay thế.",
            "vocabTags": [
              "internal courtyards",
              "rain gardens",
              "tarmac"
            ]
          },
          {
            "id": "c1-t5-q11",
            "num": 11,
            "type": "gap",
            "skill": "negation",
            "prompt": "Conservation panels advise designers NOT to practise sterile ______ on contemporary structures.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "facade replication",
            "accept": [
              "facade replication",
              "façade replication"
            ],
            "evidence": "steer architects away from facade replication",
            "whyWrong": "Không chọn 'contemporary joinery' (đồ mộc/khung cửa đương đại) vì đây là cách làm được khuyến khích.",
            "fixTip": "Nhớ cụm 'steer architects away from...' đồng nghĩa với việc khuyên không làm điều gì đó.",
            "vocabTags": [
              "facade replication",
              "ornamental",
              "eaves lines"
            ]
          },
          {
            "id": "c1-t5-q12",
            "num": 12,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Cheaply bolted curtain-wall glazing typically requires full replacement after around ______.",
            "hint": "Số năm (vd: 50 years)",
            "answer": "65 years",
            "accept": [
              "65 years",
              "sixty-five years",
              "sixty five years"
            ],
            "evidence": "reaches structural replacement at around sixty-five years",
            "whyWrong": "120 năm là tuổi thọ tường gạch chịu lực Victoria, còn 25 năm là tuổi thọ keo bịt kín silicon.",
            "fixTip": "Ghi song song ba bộ phận xây dựng với ba con số (brick 120 / sealant 25 / curtain-wall 65).",
            "vocabTags": [
              "curtain-wall glazing",
              "load-bearing",
              "refit invoice"
            ]
          },
          {
            "id": "c1-t5-q13",
            "num": 13,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Cities protect long-term affordability by vesting urban plots in ______.",
            "hint": "Cụm danh từ (3 từ)",
            "answer": "community land trusts",
            "accept": [
              "community land trusts"
            ],
            "evidence": "lock plots into community land trusts",
            "whyWrong": "Hỗ trợ tiền thuê ngắn hạn ('tenant rebates') và ưu đãi thuế thương mại ('tax holidays') đều bị cho là không bền vững.",
            "fixTip": "Chú ý câu chuyển ý giới thiệu giải pháp giữ đất ngoài vòng đầu cơ ('outside speculative resale cycles').",
            "vocabTags": [
              "community land trusts",
              "speculative resale",
              "affordability"
            ]
          },
          {
            "id": "c1-t5-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Revised design rules set a maximum walk of ______ from apartment doors to pocket parks.",
            "hint": "Khoảng cách (vd: 200 metres)",
            "answer": "140 metres",
            "accept": [
              "140 metres",
              "140 meters",
              "one hundred and forty metres",
              "one hundred and forty meters",
              "140 m"
            ],
            "evidence": "mandates a maximum walking distance of one hundred and forty metres",
            "whyWrong": "300 mét là chỉ tiêu cũ, còn 80 mét là mục tiêu của các làng sinh thái tham vọng.",
            "fixTip": "Chờ cụm 'revised civic design metric mandates' để chốt đúng con số có hiệu lực bắt buộc.",
            "vocabTags": [
              "pocket park",
              "walking distance",
              "civic design metric"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Radio Debate: Heritage Stewardship in Growing Cities",
        "instructions": "Nghe buổi tranh luận giữa người dẫn Simone, Giáo sư kinh tế nhà ở Leila Haddad và Kiến trúc sư bảo tồn Trevor McAllister. Chọn đáp án đúng nhất (A, B, C hoặc D).",
        "multiExtract": false,
        "script": [
          {
            "qId": "c1-t5-q15",
            "speaker": "Simone",
            "voice": "female_uk",
            "text": "Good evening and welcome to Civic Footprint. Leila, opponents of inner-city densification say protecting historic suburbs preserves the city's soul. Why does that argument leave you unconvinced?"
          },
          {
            "qId": "c1-t5-q15",
            "speaker": "Prof Leila Haddad",
            "voice": "female_us",
            "text": "Because land-use choices never sit inside a vacuum. When planners freeze low-density historic districts completely, housing demand doesn't evaporate—it spills outward across productive farmland, forcing younger workers into brutal commutes while pushing transport emissions upward."
          },
          {
            "qId": "c1-t5-q16",
            "speaker": "Simone",
            "voice": "female_uk",
            "text": "Trevor, conservation bodies get accused regularly of wanting amber-encased streets frozen in 1890. Is that a fair caricature of your profession?"
          },
          {
            "qId": "c1-t5-q16",
            "speaker": "Trevor McAllister",
            "voice": "male_au",
            "text": "Not remotely. Credible conservation guides change thoughtfully rather than opposing every crane. What heritage listings are never intended to do is seal working neighbourhoods inside static museums closed to contemporary life, because empty showpiece districts decay faster than lived-in ones."
          },
          {
            "qId": "c1-t5-q17",
            "speaker": "Simone",
            "voice": "female_uk",
            "text": "Even so, Leila, local planning logs show dramatic spikes in formal objections whenever a five-storey apartment block is proposed near a villa street. Isn't that proof the public dislikes density?"
          },
          {
            "qId": "c1-t5-q17",
            "speaker": "Prof Leila Haddad",
            "voice": "female_us",
            "text": "Only if you confuse volume of correspondence with broad consensus. Filing technical heritage appeals takes spare evenings, legal literacy, and homeownership stability; meanwhile, prospective renters priced out of the borough rarely know a consultation window even opened."
          },
          {
            "qId": "c1-t5-q18",
            "speaker": "Simone",
            "voice": "female_uk",
            "text": "Trevor, when a modern extension does get cleared inside a conservation zone, what distinguishes a respectful addition from an eyesore?"
          },
          {
            "qId": "c1-t5-q18",
            "speaker": "Trevor McAllister",
            "voice": "male_au",
            "text": "Restraint combined with honesty. Copying archaic stone arches deceives nobody, whereas jarring mirror-glass boxes shout for attention. The finest additions converse quietly with historic grain through thoughtful rhythm, massing, and tactile materials without mimicking past styles."
          },
          {
            "qId": "c1-t5-q19",
            "speaker": "Simone",
            "voice": "female_uk",
            "text": "Let's talk finance. Developers keep claiming demolishing and rebuilding beats refurbishing on pure balance-sheet maths. Leila, which policy lever actually flips that calculation?"
          },
          {
            "qId": "c1-t5-q19",
            "speaker": "Prof Leila Haddad",
            "voice": "female_us",
            "text": "Design awards and glossy carbon pledges barely budge a lender's spreadsheet. Removing the perverse tax gap—equalising value-added tax between structural refurbishment and brand-new demolition builds—would transform adaptive reuse overnight, far more effectively than subsidising temporary pop-up markets or cutting planning staff."
          },
          {
            "qId": "c1-t5-q20",
            "speaker": "Trevor McAllister",
            "voice": "male_au",
            "text": "And even when financing tilts toward smarter infill, cities keep repeating one glaring omission on tower approvals: approving hundreds of flats with vague promises about community facilities that never materialise."
          },
          {
            "qId": "c1-t5-q20",
            "speaker": "Prof Leila Haddad",
            "voice": "female_us",
            "text": "Spot on. Without legally enforceable covenants tying ground-floor amenities, clinics, and libraries directly to construction phases, public cynicism toward dense growth will only deepen."
          }
        ],
        "questions": [
          {
            "id": "c1-t5-q15",
            "num": 15,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is Professor Haddad's chief argument against keeping low-density historic wards unchanged?",
            "options": [
              "Tourists avoid neighbourhoods that lack contemporary hotel capacity.",
              "Housing demand gets pushed outward onto farmland and lengthens commutes.",
              "Brick terraces require too many municipal painters to maintain annually.",
              "Older streets lack underground broadband conduits for remote work."
            ],
            "answer": 1,
            "evidence": "it spills outward across productive farmland, forcing younger workers into brutal commutes while pushing transport emissions upward",
            "whyWrong": {
              "0": "Không có ý nào bàn về nhu cầu khách sạn cho du lịch.",
              "2": "Không đề cập tới chi phí nhân công sơn sửa nhà gạch.",
              "3": "Không nói đến hạ tầng cáp quang ngầm."
            },
            "fixTip": "Tìm hệ quả vĩ mô sau 'housing demand doesn't evaporate—it spills outward...' để nắm luận điểm chính.",
            "vocabTags": [
              "low-density",
              "spills outward",
              "brutal commutes"
            ]
          },
          {
            "id": "c1-t5-q16",
            "num": 16,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Trevor argue heritage listing is NOT designed to achieve?",
            "options": [
              "Protect skilled masonry crafts during gradual building repairs.",
              "Ensure architects respond sensitively to historic street proportions.",
              "Guide sensible transformation in evolving commercial centres.",
              "Turn active neighbourhoods into static museums closed to modern life."
            ],
            "answer": 3,
            "evidence": "What heritage listings are never intended to do is seal working neighbourhoods inside static museums closed to contemporary life",
            "whyWrong": {
              "0": "Bảo tồn gắn với duy trì nhà ở thực tế đang vận hành chứ không bài trừ thợ xây.",
              "1": "Định hướng sự thay đổi có cân nhắc đúng là vai trò ông bảo vệ.",
              "2": "Chính ông nhấn mạnh bảo tồn giúp 'guides change thoughtfully'."
            },
            "fixTip": "Chú ý cấu trúc nhấn mạnh phủ định 'never intended to do is...' để khóa nhanh đáp án.",
            "vocabTags": [
              "static museums",
              "amber-encased",
              "contemporary life"
            ]
          },
          {
            "id": "c1-t5-q17",
            "num": 17,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Professor Haddad imply about the rise in formal planning objections?",
            "options": [
              "Consultation systems amplify well-resourced owners over priced-out renters.",
              "Apartment developers intentionally schedule hearings during summer holidays.",
              "Local residents uniformly favour skyscrapers over mid-rise terraces.",
              "Most letters are generated automatically by anonymous online bots."
            ],
            "answer": 0,
            "evidence": "Filing technical heritage appeals takes spare evenings, legal literacy, and homeownership stability; meanwhile, prospective renters priced out of the borough rarely know a consultation window even opened",
            "whyWrong": {
              "1": "Không có chi tiết nhà thầu cố tình xếp lịch vào kỳ nghỉ hè.",
              "2": "Ngược lại, phản đối đang dồn vào nhà căn hộ năm tầng.",
              "3": "Không đề cập tới thư tự động hay bot mạng."
            },
            "fixTip": "Kết nối lợi thế 'spare evenings, legal literacy, homeownership' với nhóm bị thiếu vắng 'prospective renters' để rút ra hàm ý về bất bình đẳng tiếng nói.",
            "vocabTags": [
              "formal objections",
              "legal literacy",
              "consultation window"
            ]
          },
          {
            "id": "c1-t5-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How does Trevor describe successful modern extensions inside conservation areas?",
            "options": [
              "They replicate medieval stonework to disguise their true construction date.",
              "They contrast aggressively using reflective curtain-wall glass.",
              "They harmonize through proportion and texture without imitating old styles.",
              "They limit interior heights to avoid installing modern lifts."
            ],
            "answer": 2,
            "evidence": "converse quietly with historic grain through thoughtful rhythm, massing, and tactile materials without mimicking past styles",
            "whyWrong": {
              "0": "Ông phê phán việc sao chép vòm đá cổ là đánh lừa người xem ('deceives nobody').",
              "1": "Kính gương chói mắt bị ông coi là 'jarring mirror-glass boxes'.",
              "3": "Không nhắc đến thang máy hay hạn chế chiều cao bên trong."
            },
            "fixTip": "Đối chiếu cụm ẩn dụ 'converse quietly with historic grain' với 'harmonize through proportion and texture'.",
            "vocabTags": [
              "historic grain",
              "tactile materials",
              "mimicking"
            ]
          },
          {
            "id": "c1-t5-q19",
            "num": 19,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which policy change does Professor Haddad say would make adaptive reuse commercially competitive?",
            "options": [
              "Funding seasonal pop-up craft markets inside vacant warehouses.",
              "Expanding design award schemes for innovative architectural studios.",
              "Reducing municipal planning headcount to speed up approvals.",
              "Aligning value-added tax rates between refurbishment and new construction."
            ],
            "answer": 3,
            "evidence": "equalising value-added tax between structural refurbishment and brand-new demolition builds—would transform adaptive reuse overnight",
            "whyWrong": {
              "0": "Trợ cấp chợ phiên tạm thời bị đánh giá kém hiệu quả hơn nhiều so với sửa thuế.",
              "1": "Giải thưởng thiết kế không làm thay đổi bảng tính của ngân hàng cho vay.",
              "2": "Cắt giảm nhân sự quy hoạch được liệt kê như lựa chọn kém hiệu quả hơn."
            },
            "fixTip": "Bám vào cụm 'Removing the perverse tax gap' và gạch bỏ ba phương án chỉ mang tính bề nổi.",
            "vocabTags": [
              "value-added tax",
              "adaptive reuse",
              "structural refurbishment"
            ]
          },
          {
            "id": "c1-t5-q20",
            "num": 20,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What omission do both guests agree fuels public scepticism toward high-density approvals?",
            "options": [
              "Failing to publish architectural renderings in local post offices.",
              "Lacking enforceable rules tying new flats to real social infrastructure.",
              "Refusing to paint exterior concrete walls in pastel colours.",
              "Allowing international charities to co-own residential rooftops."
            ],
            "answer": 1,
            "evidence": "Without legally enforceable covenants tying ground-floor amenities, clinics, and libraries directly to construction phases",
            "whyWrong": {
              "0": "Không có chi tiết về việc đăng bản vẽ tại bưu điện địa phương.",
              "2": "Không hề nhắc đến màu sơn mặt ngoài.",
              "3": "Không liên quan tới việc tổ chức từ thiện đồng sở hữu sân mái."
            },
            "fixTip": "Nối 'vague promises about community facilities' của Trevor với 'legally enforceable covenants' của Leila.",
            "vocabTags": [
              "enforceable covenants",
              "social infrastructure",
              "cynicism"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Dual Matching: Five Voices on Urban Redevelopment",
        "instructions": "Nghe 5 người chia sẻ trải nghiệm về dự án phát triển mật độ cao ở khu phố lịch sử. Thực hiện đồng thời: Task 1 (Q21–Q25) chọn điều khiến mỗi người bức xúc nhất ban đầu (A–H); Task 2 (Q26–Q30) chọn yếu tố giúp dự án cải thiện hoặc thành công theo họ (A–H). Mỗi chữ cái chỉ dùng một lần trong từng Task.",
        "multiExtract": true,
        "taskOneTitle": "Task 1 (Q21–Q25): What frustrated each speaker most initially?",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "Delayed garbage collection inside narrow historic alleys"
          },
          {
            "key": "B",
            "text": "Rules treating salvaged brick as riskier than newly quarried material"
          },
          {
            "key": "C",
            "text": "Prohibitive ticket prices for local architectural exhibitions"
          },
          {
            "key": "D",
            "text": "Abrupt glass slabs overpowering the skyline around a medieval spire"
          },
          {
            "key": "E",
            "text": "Rising housing targets outpacing promised classrooms and clinics"
          },
          {
            "key": "F",
            "text": "Long-term hoarding obscuring small storefronts from passing footfall"
          },
          {
            "key": "G",
            "text": "Noisy overnight deliveries bypassing agreed curfew hours"
          },
          {
            "key": "H",
            "text": "Owners citing conservation limits to refuse basic window insulation"
          }
        ],
        "taskTwoTitle": "Task 2 (Q26–Q30): What outcome turned the scheme into a success for each speaker?",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "Discreet secondary glazing cutting heat loss while sparing the facade"
          },
          {
            "key": "B",
            "text": "Free weekday access to rooftop running tracks for older residents"
          },
          {
            "key": "C",
            "text": "Developer levies earmarked directly for a neighbouring school library"
          },
          {
            "key": "D",
            "text": "Widened stone pavements encouraging relaxed evening foot traffic"
          },
          {
            "key": "E",
            "text": "Subsidised underground shuttle links replacing commuter buses"
          },
          {
            "key": "F",
            "text": "Annual design competitions judged exclusively by primary pupils"
          },
          {
            "key": "G",
            "text": "Clear structural certification verifying load-bearing reclaimed masonry"
          },
          {
            "key": "H",
            "text": "Stepped upper setbacks preserving historic sightlines across squares"
          }
        ],
        "script": [
          {
            "extractGroup": "s1",
            "qId": "c1-t5-q21",
            "qIds": [
              "c1-t5-q21",
              "c1-t5-q26"
            ],
            "speaker": "Samira",
            "voice": "female_au",
            "text": "I run an independent bookshop opposite a four-storey infill plot, and frankly the eighteen months behind plywood hoarding nearly broke us. Regulars assumed we'd shut down because nobody could spot our doorway beneath the metal scaffolding tunnels."
          },
          {
            "extractGroup": "s1",
            "qId": "c1-t5-q21",
            "qIds": [
              "c1-t5-q21",
              "c1-t5-q26"
            ],
            "speaker": "Samira",
            "voice": "female_au",
            "text": "Now the boards are down, though, I owe the planners an apology. Setting the ground floor slightly back created generous paved pavements lined with benches, and relaxed evening footfall past my window has doubled compared with pre-build years."
          },
          {
            "extractGroup": "s2",
            "qId": "c1-t5-q22",
            "qIds": [
              "c1-t5-q22",
              "c1-t5-q27"
            ],
            "speaker": "Peter",
            "voice": "male_uk",
            "text": "As a reclamation engineer, nothing drives me mad faster than warranty red tape. On the old dockyard warehouse, insurers treated perfectly solid salvaged Victorian brick as inherently hazardous compared with virgin stone dragged out of a brand-new quarry."
          },
          {
            "extractGroup": "s2",
            "qId": "c1-t5-q22",
            "qIds": [
              "c1-t5-q22",
              "c1-t5-q27"
            ],
            "speaker": "Peter",
            "voice": "male_uk",
            "text": "The breakthrough arrived when the city launched a standardised testing protocol certifying reclaimed load-bearing masonry. Once engineers could cite an official stamp rather than personal intuition, demolition waste plummeted across the whole waterfront."
          },
          {
            "extractGroup": "s3",
            "qId": "c1-t5-q23",
            "qIds": [
              "c1-t5-q23",
              "c1-t5-q28"
            ],
            "speaker": "Maya",
            "voice": "female_us",
            "text": "Living on the third floor of a converted terrace sounds romantic until January hits. For four winters my landlord kept citing conservation rules as a convenient excuse to reject decent double-glazing, leaving condensation pooling across our bedroom sills."
          },
          {
            "extractGroup": "s3",
            "qId": "c1-t5-q23",
            "qIds": [
              "c1-t5-q23",
              "c1-t5-q28"
            ],
            "speaker": "Maya",
            "voice": "female_us",
            "text": "What finally turned the flat liveable was a council grant covering discreet secondary glazing mounted inside the existing sashes. Heating bills dropped sharply and the street-facing elevation stayed utterly faithful to the heritage register."
          },
          {
            "extractGroup": "s4",
            "qId": "c1-t5-q24",
            "qIds": [
              "c1-t5-q24",
              "c1-t5-q29"
            ],
            "speaker": "Raj",
            "voice": "male_au",
            "text": "Don't get me wrong, our governors welcome younger families moving into the borough. What really rattled parents initially was watching residential flat quotas soar by hundreds while local classrooms and GP clinics remained stubbornly stuck at 1980s capacity."
          },
          {
            "extractGroup": "s4",
            "qId": "c1-t5-q24",
            "qIds": [
              "c1-t5-q24",
              "c1-t5-q29"
            ],
            "speaker": "Raj",
            "voice": "male_au",
            "text": "Trust shifted once the planning committee ring-fenced developer infrastructure levies straight toward our new school library wing—not disappearing into a general municipal pot, but funding tangible desks and quiet study rooms before keys were handed over."
          },
          {
            "extractGroup": "s5",
            "qId": "c1-t5-q25",
            "qIds": [
              "c1-t5-q25",
              "c1-t5-q30"
            ],
            "speaker": "Elaine",
            "voice": "female_uk",
            "text": "I've photographed our market square for forty years, so the first tower renders felt like a slap in the face. Two sheer glass slabs reared straight beside St Jude's medieval spire, chewing up the horizon with zero grace."
          },
          {
            "extractGroup": "s5",
            "qId": "c1-t5-q25",
            "qIds": [
              "c1-t5-q25",
              "c1-t5-q30"
            ],
            "speaker": "Elaine",
            "voice": "female_uk",
            "text": "To their credit, the revised massing actually listened. Enforcing stepped upper setbacks pulled the upper floors back out of frame, keeping key sightlines open across the square without sacrificing the apartments downtown needed."
          }
        ],
        "questions": [
          {
            "id": "c1-t5-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 — Task 1: Samira's initial frustration",
            "answer": "F",
            "evidence": "eighteen months behind plywood hoarding nearly broke us. Regulars assumed we'd shut down because nobody could spot our doorway",
            "whyWrong": "Không chọn G (xe giao hàng ban đêm); nỗi bức xúc chính của chủ tiệm sách là hàng rào ván ép và giàn giáo che khuất cửa tiệm suốt 18 tháng.",
            "fixTip": "Nghe cụm từ miêu tả trực quan 'plywood hoarding... scaffolding tunnels' để ghép nhanh với 'obscuring small storefronts'.",
            "vocabTags": [
              "plywood hoarding",
              "scaffolding",
              "storefronts"
            ]
          },
          {
            "id": "c1-t5-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "paraphrase",
            "prompt": "Speaker 2 — Task 1: Peter's initial frustration",
            "answer": "B",
            "evidence": "insurers treated perfectly solid salvaged Victorian brick as inherently hazardous compared with virgin stone",
            "whyWrong": "Peter không phàn nàn về thu gom rác (A) hay vé triển lãm (C), mà về rào cản bảo hiểm coi gạch tái sử dụng rủi ro hơn đá khai thác mới.",
            "fixTip": "Ánh xạ cụm 'salvaged Victorian brick' <-> 'salvaged brick' và 'virgin stone' <-> 'newly quarried material'.",
            "vocabTags": [
              "salvaged brick",
              "red tape",
              "virgin stone"
            ]
          },
          {
            "id": "c1-t5-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "negation",
            "prompt": "Speaker 3 — Task 1: Maya's initial frustration",
            "answer": "H",
            "evidence": "my landlord kept citing conservation rules as a convenient excuse to reject decent double-glazing",
            "whyWrong": "Tránh nhầm sang B (vật liệu gạch); Maya bực vì chủ nhà viện cớ quy định di sản để từ chối lắp kính cách nhiệt cơ bản.",
            "fixTip": "Động từ 'reject' nối với 'citing conservation rules' chỉ chính xác phương án H.",
            "vocabTags": [
              "double-glazing",
              "condensation",
              "conservation rules"
            ]
          },
          {
            "id": "c1-t5-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "distractor",
            "prompt": "Speaker 4 — Task 1: Raj's initial frustration",
            "answer": "E",
            "evidence": "watching residential flat quotas soar by hundreds while local classrooms and GP clinics remained stubbornly stuck at 1980s capacity",
            "whyWrong": "Raj mở đầu bằng sự ủng hộ gia đình trẻ chuyển đến nên dễ hiểu nhầm; bức xúc thật sự là hạ tầng trường học và phòng khám không tăng theo chỉ tiêu nhà ở.",
            "fixTip": "Chú ý câu chuyển ý 'What really rattled parents initially was...' để không bị đánh lừa bởi câu mở đầu tích cực.",
            "vocabTags": [
              "flat quotas",
              "GP clinics",
              "capacity"
            ]
          },
          {
            "id": "c1-t5-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 1: Elaine's initial frustration",
            "answer": "D",
            "evidence": "Two sheer glass slabs reared straight beside St Jude's medieval spire, chewing up the horizon",
            "whyWrong": "Không chọn F (che mặt tiền cửa hàng); Elaine làm nhiếp ảnh gia nên bà phản ứng với khối kính thô lấn át tháp chuông trung cổ.",
            "fixTip": "Từ hình ảnh 'chewing up the horizon' cạnh tháp nhà thờ, chọn ngay phương án D về đường chân trời.",
            "vocabTags": [
              "glass slabs",
              "medieval spire",
              "horizon"
            ]
          },
          {
            "id": "c1-t5-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 — Task 2: What turned the scheme around for Samira",
            "answer": "D",
            "evidence": "generous paved pavements lined with benches, and relaxed evening footfall past my window has doubled",
            "whyWrong": "Không chọn B (đường chạy trên mái); hiệu quả thực tế đến từ vỉa hè lát đá rộng rãi giúp tăng gấp đôi khách đi bộ buổi tối.",
            "fixTip": "Đối chiếu cụm 'generous paved pavements' với phương án D ('Widened stone pavements').",
            "vocabTags": [
              "paved pavements",
              "footfall",
              "set back"
            ]
          },
          {
            "id": "c1-t5-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "paraphrase",
            "prompt": "Speaker 2 — Task 2: What turned the scheme around for Peter",
            "answer": "G",
            "evidence": "standardised testing protocol certifying reclaimed load-bearing masonry",
            "whyWrong": "Không chọn C (ngân sách thư viện); chìa khóa cho kỹ sư tái sử dụng là bộ tiêu chuẩn chứng nhận độ bền gạch cũ.",
            "fixTip": "Nối 'certifying reclaimed load-bearing masonry' với 'certification verifying load-bearing reclaimed masonry'.",
            "vocabTags": [
              "testing protocol",
              "load-bearing masonry",
              "official stamp"
            ]
          },
          {
            "id": "c1-t5-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "negation",
            "prompt": "Speaker 3 — Task 2: What turned the scheme around for Maya",
            "answer": "A",
            "evidence": "discreet secondary glazing mounted inside the existing sashes",
            "whyWrong": "Không chọn H (lùi tầng trên); giải pháp dành cho căn hộ của Maya là lớp kính phụ gắn kín bên trong khung cửa cũ.",
            "fixTip": "Để ý vế bảo toàn 'street-facing elevation stayed utterly faithful' khớp với 'while sparing the facade'.",
            "vocabTags": [
              "secondary glazing",
              "existing sashes",
              "heating bills"
            ]
          },
          {
            "id": "c1-t5-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 — Task 2: What turned the scheme around for Raj",
            "answer": "C",
            "evidence": "ring-fenced developer infrastructure levies straight toward our new school library wing",
            "whyWrong": "Không chọn F (cuộc thi thiết kế học sinh); khoản đóng góp của nhà đầu tư được khóa riêng cho khu thư viện trường mới.",
            "fixTip": "Từ khóa tài chính 'ring-fenced... levies' tương đương với 'levies earmarked directly'.",
            "vocabTags": [
              "ring-fenced",
              "infrastructure levies",
              "library wing"
            ]
          },
          {
            "id": "c1-t5-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 2: What turned the scheme around for Elaine",
            "answer": "H",
            "evidence": "Enforcing stepped upper setbacks pulled the upper floors back out of frame, keeping key sightlines open",
            "whyWrong": "Không chọn D (vỉa hè rộng); yếu tố giải tỏa lo ngại của Elaine là thiết kế giật cấp tầng trên giữ thoáng tầm nhìn quảng trường.",
            "fixTip": "Cụm 'stepped upper setbacks... keeping key sightlines open' khớp trực tiếp với phương án H.",
            "vocabTags": [
              "stepped upper setbacks",
              "sightlines",
              "revised massing"
            ]
          }
        ]
      }
    ]
  }
];
})();

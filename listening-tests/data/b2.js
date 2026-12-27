/*
 * CEFR Listening B2 — Authentic Exam Format (4 parts, 30 questions/test, 40 min).
 * 5 full original tests (150 questions total). Zero copyrighted text copied.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.B2 = [
  {
    "id": "b2-t1",
    "level": "B2",
    "index": 1,
    "free": true,
    "durationMin": 40,
    "title": "Remote Work Culture & Team Burnout",
    "topic": "Business & Lifestyle",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Multiple Choice (Short Extracts)",
        "instructions": "You will hear people talking in eight different situations. For questions 1–8, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "b2-t1-q1",
            "speaker": "Rachel",
            "voice": "female_uk",
            "text": "Are you still heading into the office this Wednesday, Mark? I thought leadership had cancelled all midweek meetings after last month's survey."
          },
          {
            "qId": "b2-t1-q1",
            "speaker": "Mark",
            "voice": "male_uk",
            "text": "They scrapped internal check-ins on Wednesdays, yes, which gives us a solid morning for deep work. Fridays used to be the quiet day, remember, before client pitches crept in. I'm only commuting in on Wednesday because the printer there handles the oversized mock-ups I can't do at home."
          },
          {
            "qId": "b2-t1-q2",
            "speaker": "Sophie",
            "voice": "female_us",
            "text": "Hi Elena, it's Sophie. Just a quick heads-up that I've cancelled my desk at that downtown co-working hub. At first I loved the buzz and the free espresso, honestly, and it did stop me feeling isolated. The problem is my landlord finally converted the back conservatory into a sunlit office, so paying three hundred dollars a month on top of rent just stopped making sense. I'll still meet you for lunch on Tuesdays though!"
          },
          {
            "qId": "b2-t1-q3",
            "speaker": "Daniel",
            "voice": "male_au",
            "text": "Welcome back to Work Shift. Before the break we asked listeners how much unpaid overtime remote workers actually log each week. Most managers guessed around four hours, while staff feared the real number was closer to ten. Well, the national benchmark published this morning puts the average at seven extra hours per week—mostly short bursts of email checking after dinner."
          },
          {
            "qId": "b2-t1-q4",
            "speaker": "Chloe",
            "voice": "female_au",
            "text": "Have you tried those three-minute screen recordings instead of our daily ten-o'clock video call? I was sceptical at first, thinking we'd lose all sense of teamwork."
          },
          {
            "qId": "b2-t1-q4",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Same here, actually, yet they've saved my mornings. Because I don't have to drop everything mid-sketch to join a live call, I can finally finish a full concept before watching everyone's clips over coffee."
          },
          {
            "qId": "b2-t1-q5",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Just to clarify the updated home-office allowance before you submit receipts. The company automatically reimburses headsets, external keyboards, and second monitors up to four hundred pounds. Ergonomic chairs require written sign-off from facilities first, and I'm afraid we still cannot cover monthly broadband bills or electricity costs under the current tax rules."
          },
          {
            "qId": "b2-t1-q6",
            "speaker": "Greg",
            "voice": "male_uk",
            "text": "My neighbour laughs whenever she sees me walking down to the corner shop in polished brogues when I've nowhere to go except my spare bedroom. I suppose it sounds absurd, yet the moment I lace them up and step inside the study, my brain switches out of weekend mode—and taking them off at six signals the day is properly done."
          },
          {
            "qId": "b2-t1-q7",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Did you see Martin posted four project threads at eleven-thirty last night? He always adds a note saying 'no need to reply until morning', which somehow makes me feel worse."
          },
          {
            "qId": "b2-t1-q7",
            "speaker": "Lucas",
            "voice": "male_uk",
            "text": "Totally! Once my phone lights up in bed, I can't resist scanning the message and mentally drafting a response until two in the morning. If he wants to work late, he should schedule those drafts to send at nine."
          },
          {
            "qId": "b2-t1-q8",
            "speaker": "Nadia",
            "voice": "female_au",
            "text": "When clients book five video presentations back to back, the camera becomes exhausting because you end up staring at your own expression for hours. People often buy brighter ring lights or stand at a treadmill desk to fight the slump. What genuinely relieves the strain, though, is turning off self-view and taking a five-minute screen break between every call—even if that means starting at five past the hour."
          }
        ],
        "questions": [
          {
            "id": "b2-t1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Why is Mark going into the office on Wednesday?",
            "options": [
              "To attend a weekly internal check-in meeting",
              "To prepare for a client pitch originally scheduled for Friday",
              "To print large materials that he cannot produce at home"
            ],
            "answer": 2,
            "evidence": "only commuting in on Wednesday because the printer there handles the oversized mock-ups",
            "whyWrong": {
              "0": "Công ty đã hủy các cuộc họp nội bộ vào thứ Tư nên Mark không đi để họp.",
              "1": "Thứ Sáu mới là ngày từng yên tĩnh trước khi chen lịch thuyết trình với khách hàng, không phải lý do Mark đến vào thứ Tư."
            },
            "fixTip": "Chú ý câu cuối chứa lý do thật sự ('only commuting in... because') sau các thông tin nền.",
            "vocabTags": [
              "oversized mock-ups",
              "deep work",
              "scrapped"
            ]
          },
          {
            "id": "b2-t1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is Sophie's main reason for leaving the co-working space?",
            "options": [
              "She now has a suitable workspace at home",
              "She found the atmosphere too noisy and distracting",
              "She no longer needs to meet colleagues on Tuesdays"
            ],
            "answer": 0,
            "evidence": "my landlord finally converted the back conservatory into a sunlit office, so paying three hundred dollars a month on top of rent just stopped making sense",
            "whyWrong": {
              "1": "Ngược lại, Sophie từng thích không khí sôi nổi ('buzz') ở đó chứ không hề phàn nàn ồn ào.",
              "2": "Cô vẫn hẹn gặp Elena ăn trưa vào thứ Ba bình thường."
            },
            "fixTip": "Xác định bước ngoặt ở cụm 'The problem is...' để bắt nguyên nhân chính dẫn đến quyết định.",
            "vocabTags": [
              "co-working hub",
              "conservatory",
              "isolated"
            ]
          },
          {
            "id": "b2-t1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "According to the morning report, how much unpaid overtime do remote workers average per week?",
            "options": [
              "Four hours",
              "Seven hours",
              "Ten hours"
            ],
            "answer": 1,
            "evidence": "the national benchmark published this morning puts the average at seven extra hours per week",
            "whyWrong": {
              "0": "4 giờ chỉ là con số phần lớn quản lý phỏng đoán ('guessed').",
              "2": "10 giờ là mức nhân viên lo ngại, không phải số liệu báo cáo chính thức."
            },
            "fixTip": "Gắn nhãn nhanh từng con số khi nghe: 'managers guessed' = 4, 'staff feared' = 10, 'benchmark' = 7.",
            "vocabTags": [
              "unpaid overtime",
              "benchmark",
              "short bursts"
            ]
          },
          {
            "id": "b2-t1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What benefit does Ben mention about switching to recorded video updates?",
            "options": [
              "They make team discussions feel more lively",
              "They allow him to skip checking colleagues' work entirely",
              "They let him work without being interrupted mid-task"
            ],
            "answer": 2,
            "evidence": "Because I don't have to drop everything mid-sketch to join a live call, I can finally finish a full concept",
            "whyWrong": {
              "0": "Không ai nói bản ghi sống động hơn; Chloe ban đầu còn lo mất tinh thần làm việc nhóm.",
              "1": "Ben vẫn xem video của mọi người lúc uống cà phê chứ không hề bỏ qua."
            },
            "fixTip": "Đối chiếu cách diễn đạt tương đương: 'don't have to drop everything mid-sketch' = 'without being interrupted mid-task'.",
            "vocabTags": [
              "screen recordings",
              "sceptical",
              "concept"
            ]
          },
          {
            "id": "b2-t1-q5",
            "num": 5,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which expense does the company refuse to reimburse under the new policy?",
            "options": [
              "External keyboards and headsets",
              "Home internet and utility bills",
              "Ergonomic chairs approved by facilities"
            ],
            "answer": 1,
            "evidence": "we still cannot cover monthly broadband bills or electricity costs under the current tax rules",
            "whyWrong": {
              "0": "Tai nghe và bàn phím rời được hoàn tiền tự động tới 400 bảng.",
              "2": "Ghế công thái học vẫn được duyệt nếu có xác nhận bằng văn bản từ bộ phận cơ sở vật chất."
            },
            "fixTip": "Nghe kỹ động từ phủ định 'still cannot cover' để phân biệt khoản bị từ chối với khoản cần duyệt trước.",
            "vocabTags": [
              "reimburse",
              "broadband bills",
              "sign-off"
            ]
          },
          {
            "id": "b2-t1-q6",
            "num": 6,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why does Greg wear formal shoes while working from his spare room?",
            "options": [
              "It creates a clear mental boundary between work and leisure",
              "He frequently attends unexpected client meetings outdoors",
              "His neighbour expects residents to dress professionally"
            ],
            "answer": 0,
            "evidence": "my brain switches out of weekend mode—and taking them off at six signals the day is properly done",
            "whyWrong": {
              "1": "Anh nói rõ mình không có nơi nào để đi ngoài phòng làm việc ở nhà ('nowhere to go except my spare bedroom').",
              "2": "Người hàng xóm còn bật cười chứ không hề yêu cầu anh ăn mặc chỉnh tề."
            },
            "fixTip": "Suy luận từ hành vi ẩn dụ: mang giày lúc bắt đầu và tháo giày lúc 6 giờ là nghi thức tạo ranh giới tâm lý.",
            "vocabTags": [
              "spare bedroom",
              "signals",
              "weekend mode"
            ]
          },
          {
            "id": "b2-t1-q7",
            "num": 7,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do Hannah and Lucas agree is the problem with their manager's late-night messages?",
            "options": [
              "They contain too many urgent instructions for the next morning",
              "They force employees to miss weekly project deadlines",
              "They still disrupt staff rest despite the disclaimer attached"
            ],
            "answer": 2,
            "evidence": "Once my phone lights up in bed, I can't resist scanning the message and mentally drafting a response until two in the morning",
            "whyWrong": {
              "0": "Martin luôn ghi rõ không cần trả lời trước buổi sáng chứ không ra lệnh khẩn cấp.",
              "1": "Cả hai không hề nhắc tới việc trễ hạn nộp dự án."
            },
            "fixTip": "Tìm điểm đồng tình ('Totally!') sau nhận xét của Hannah rằng câu rào đón còn khiến cô thấy tệ hơn.",
            "vocabTags": [
              "project threads",
              "disclaimer",
              "schedule those drafts"
            ]
          },
          {
            "id": "b2-t1-q8",
            "num": 8,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What does Nadia say actually reduces video-call fatigue?",
            "options": [
              "Switching to brighter studio lighting at a desk",
              "Hiding your own image and pausing briefly between calls",
              "Standing up throughout every client presentation"
            ],
            "answer": 1,
            "evidence": "turning off self-view and taking a five-minute screen break between every call",
            "whyWrong": {
              "0": "Đèn chiếu sáng chỉ là cách nhiều người thử dùng, Nadia không khuyên cách này.",
              "2": "Bàn đứng chạy bộ cũng chỉ là ví dụ bẫy trước khi cô nêu giải pháp thực sự ở câu sau."
            },
            "fixTip": "Nhận diện tín hiệu phản biện 'What genuinely relieves the strain, though' để bỏ qua các giải pháp phổ biến gây nhiễu.",
            "vocabTags": [
              "self-view",
              "back to back",
              "screen break"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion",
        "instructions": "You will hear workplace consultant Owen Fletcher giving a talk about preventing burnout in remote teams. For questions 9–18, complete the sentences with a word or short phrase.",
        "multiExtract": false,
        "formTitle": "Preventing Burnout in Distributed Teams",
        "script": [
          {
            "qId": "b2-t1-q9",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Good afternoon, everyone. When my consultancy first pitched a study on hybrid burnout, our board suggested wrapping it up in six months. I pushed back, and we eventually followed forty distributed companies across a full 14 months so we could observe seasonal pressure points as well as quieter quarters."
          },
          {
            "qId": "b2-t1-q10",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "One pattern jumped off the page almost immediately. Even when workloads were fairly realistic, staff hesitated to step away from their laptops because they worried silence might look like laziness. We coined the phrase silent overtime to capture those extra evenings spent nudging chat icons green purely to prove commitment."
          },
          {
            "qId": "b2-t1-q11",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Naturally, our team assumed junior recruits would struggle most with isolation while experienced leaders sailed through. Strangely enough, it turned out the opposite: senior managers had the hardest time switching off once they left their desk, routinely checking dashboards from the sofa long after dinner."
          },
          {
            "qId": "b2-t1-q12",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "To cut down on endless back-and-forth across time zones, several firms tested a shared core collaboration window. Starting that block at nine left parents stressed, and noon felt too late for colleagues in Europe. In the end, teams that kicked off their shared window at 10:30 recorded dramatically fewer missed handovers."
          },
          {
            "qId": "b2-t1-q13",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Now, about daily task lists. Software firms love throwing yet another dashboard or shared tracking app at stressed employees. Ironically, my strongest personal recommendation is remarkably low-tech: keep a dedicated paper notebook on your desk, jot down just three priorities every morning, and close every other tab."
          },
          {
            "qId": "b2-t1-q14",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Of course, scheduling tricks only go so far if people feel constantly monitored. That is why the closing workshop in our programme ignores productivity software entirely and focuses on rebuilding trust between colleagues who have only ever seen each other as tiny squares on a screen."
          },
          {
            "qId": "b2-t1-q15",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Practical home conditions matter enormously too, especially for younger staff sharing flats. When we read through nearly two thousand open-ended survey comments, the single biggest gripe from people working at kitchen tables wasn't cramped screens—it was excessive background noise disrupting client calls."
          },
          {
            "qId": "b2-t1-q16",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Timing feedback matters just as much as setting. In our team handbook we now tell managers never to hold formal performance reviews on a Friday afternoon, because even mild criticism lingers all weekend when staff can't immediately ask follow-up questions."
          },
          {
            "qId": "b2-t1-q17",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Does any of this show up in hard data? We were hoping for a ten or fifteen percent dip in short-term absences. Instead, after twelve of our client companies banned routine weekend emails, average sick-leave requests dropped by 28 percent within two quarters."
          },
          {
            "qId": "b2-t1-q18",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "So if you take only one lesson home today, let it be this: yoga vouchers and snack boxes look great in recruitment adverts, yet long-term wellbeing depends far less on flashy office perks and far more on clear boundaries that everyone—especially leadership—actually respects."
          }
        ],
        "questions": [
          {
            "id": "b2-t1-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Owen's consultancy tracked forty companies over a total period of ______ .",
            "hint": "Khoảng thời gian (số + tháng)",
            "answer": "14 months",
            "accept": [
              "14 months",
              "fourteen months"
            ],
            "evidence": "followed forty distributed companies across a full 14 months",
            "whyWrong": "Dễ ghi nhầm con số đề xuất ban đầu là 'six months' thay vì thời lượng thực tế '14 months'.",
            "fixTip": "Nghe hết câu phản biện 'I pushed back, and we eventually...' để chốt số thực tế.",
            "vocabTags": [
              "distributed companies",
              "seasonal pressure",
              "quarters"
            ]
          },
          {
            "id": "b2-t1-q10",
            "num": 10,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Owen uses the term ______ to describe staying online late simply to appear busy.",
            "hint": "Cụm 2 từ tiếng Anh",
            "answer": "silent overtime",
            "accept": [
              "silent overtime"
            ],
            "evidence": "coined the phrase silent overtime to capture those extra evenings",
            "whyWrong": "Cần chép đúng cụm thuật ngữ Owen đặt ra, tránh tự diễn đạt lại bằng 'extra evenings'.",
            "fixTip": "Cụm 'coined the phrase' luôn báo hiệu chính xác thuật ngữ cần điền vào chỗ trống.",
            "vocabTags": [
              "silent overtime",
              "commitment",
              "workloads"
            ]
          },
          {
            "id": "b2-t1-q11",
            "num": 11,
            "type": "gap",
            "skill": "negation",
            "prompt": "Unlike junior recruits, senior managers struggled most with ______ after leaving their desk.",
            "hint": "Cụm động từ V-ing (2 từ)",
            "answer": "switching off",
            "accept": [
              "switching off"
            ],
            "evidence": "senior managers had the hardest time switching off once they left their desk",
            "whyWrong": "Dễ điền nhầm 'isolation' (khó khăn người nghe đoán của nhân viên mới) thay vì khó khăn thật của cấp quản lý.",
            "fixTip": "Chú ý cụm đảo chiều 'it turned out the opposite' để bám đúng chủ ngữ 'senior managers'.",
            "vocabTags": [
              "switching off",
              "junior recruits",
              "dashboards"
            ]
          },
          {
            "id": "b2-t1-q12",
            "num": 12,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Teams saw fewer missed handovers when their core collaboration window began at ______ .",
            "hint": "Giờ (vd: 10:30)",
            "answer": "10:30",
            "accept": [
              "10:30",
              "10.30",
              "ten thirty",
              "half past ten"
            ],
            "evidence": "kicked off their shared window at 10:30 recorded dramatically fewer missed handovers",
            "whyWrong": "Trong bài có nhắc 'nine' và 'noon' làm phương án gây nhiễu trước khi chốt mốc thành công '10:30'.",
            "fixTip": "Loại trừ các khung giờ bị chê ('stressed', 'too late') để bắt đúng giờ được giữ lại.",
            "vocabTags": [
              "core collaboration window",
              "handovers",
              "time zones"
            ]
          },
          {
            "id": "b2-t1-q13",
            "num": 13,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Instead of using another shared tracking app, Owen advises keeping a dedicated ______ notebook.",
            "hint": "1 tính từ/danh từ chỉ chất liệu",
            "answer": "paper",
            "accept": [
              "paper"
            ],
            "evidence": "keep a dedicated paper notebook on your desk",
            "whyWrong": "Đề bài hỏi chất liệu quyển sổ ('notebook' đã có sẵn sau chỗ trống) nên không được lặp lại 'paper notebook'.",
            "fixTip": "Luôn kiểm tra từ đứng ngay sau chỗ trống trước khi viết để tránh thừa từ lặp nghĩa.",
            "vocabTags": [
              "low-tech",
              "priorities",
              "tracking app"
            ]
          },
          {
            "id": "b2-t1-q14",
            "num": 14,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "The programme's final workshop concentrates on rebuilding ______ among colleagues working remotely.",
            "hint": "1 danh từ trừu tượng",
            "answer": "trust",
            "accept": [
              "trust"
            ],
            "evidence": "focuses on rebuilding trust between colleagues who have only ever seen each other",
            "whyWrong": "Đừng ghi 'productivity software' vì phần hội thảo cuối tuyên bố bỏ qua phần mềm đó.",
            "fixTip": "Cụm 'ignores X entirely and focuses on Y' chỉ thẳng đáp án đúng là Y.",
            "vocabTags": [
              "rebuilding trust",
              "monitored",
              "closing workshop"
            ]
          },
          {
            "id": "b2-t1-q15",
            "num": 15,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Staff working from shared kitchens complained mainly about excessive ______ during calls.",
            "hint": "Cụm 2 danh từ",
            "answer": "background noise",
            "accept": [
              "background noise"
            ],
            "evidence": "it was excessive background noise disrupting client calls",
            "whyWrong": "Nhiều bạn nghe lướt tưởng 'cramped screens' là lý do chính nhưng câu nói phủ định điều đó.",
            "fixTip": "Cấu trúc 'wasn't X—it was Y' giúp bạn tách nhanh nguyên nhân thật khỏi bẫy.",
            "vocabTags": [
              "background noise",
              "open-ended",
              "gripe"
            ]
          },
          {
            "id": "b2-t1-q16",
            "num": 16,
            "type": "gap",
            "skill": "negation",
            "prompt": "Owen's handbook advises managers never to schedule formal reviews on a ______ afternoon.",
            "hint": "Tên một ngày trong tuần",
            "answer": "Friday",
            "accept": [
              "Friday",
              "friday"
            ],
            "evidence": "never to hold formal performance reviews on a Friday afternoon",
            "whyWrong": "Nhớ viết hoa tên thứ trong tuần và không ghi thêm từ 'afternoon' vì đã có sẵn trên đề.",
            "fixTip": "Nghe chính xác trạng từ phủ định mạnh 'never' đi kèm cụm thời gian.",
            "vocabTags": [
              "performance reviews",
              "lingers",
              "follow-up questions"
            ]
          },
          {
            "id": "b2-t1-q17",
            "num": 17,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Once weekend emails were banned, average sick-leave requests fell by ______ percent.",
            "hint": "Con số (không lặp chữ percent)",
            "answer": "28",
            "accept": [
              "28",
              "twenty-eight",
              "28%"
            ],
            "evidence": "average sick-leave requests dropped by 28 percent within two quarters",
            "whyWrong": "Coi chừng nhầm mức kỳ vọng 'ten or fifteen' hoặc số công ty 'twelve' với tỷ lệ giảm thực tế '28'.",
            "fixTip": "Ghi đúng con số đứng sau 'dropped by' và bỏ chữ 'percent' nếu đề đã in sẵn.",
            "vocabTags": [
              "sick-leave requests",
              "short-term absences",
              "two quarters"
            ]
          },
          {
            "id": "b2-t1-q18",
            "num": 18,
            "type": "gap",
            "skill": "inference",
            "prompt": "Owen concludes that sustainable wellbeing relies most on respected, clear ______ .",
            "hint": "1 danh từ số nhiều",
            "answer": "boundaries",
            "accept": [
              "boundaries"
            ],
            "evidence": "long-term wellbeing depends far less on flashy office perks and far more on clear boundaries",
            "whyWrong": "Tránh chép nhầm 'office perks' (những thứ bị đánh giá là kém quan trọng hơn).",
            "fixTip": "Cấu trúc 'far less on X and far more on Y' luôn đặt đáp án cốt lõi ở vế sau.",
            "vocabTags": [
              "clear boundaries",
              "office perks",
              "wellbeing"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3 — Multiple Matching",
        "instructions": "You will hear five short extracts in which people talk about adapting to remote or hybrid work. For questions 19–23, choose from the list (A–H) what each speaker says about the experience. Use the letters only once. There are three extra letters which you do not need to use.",
        "multiExtract": true,
        "matchingHeading": "Adapting to remote work (A–H)",
        "options": [
          {
            "key": "A",
            "text": "It unexpectedly lowered my monthly commuting and meal expenses."
          },
          {
            "key": "B",
            "text": "It forced me to redesign a shared space in my home to stay focused."
          },
          {
            "key": "C",
            "text": "It helped me build closer relationships with teammates abroad."
          },
          {
            "key": "D",
            "text": "It made separating professional duties from family time far harder."
          },
          {
            "key": "E",
            "text": "It improved my physical health because I had time to exercise before work."
          },
          {
            "key": "F",
            "text": "It prompted me to turn down a promotion that required daily office travel."
          },
          {
            "key": "G",
            "text": "It initially left me feeling cut off from informal workplace decisions."
          },
          {
            "key": "H",
            "text": "It gave me confidence to launch a freelance consultancy of my own."
          }
        ],
        "script": [
          {
            "qId": "b2-t1-q19",
            "extractGroup": "s1",
            "speaker": "Speaker 1",
            "voice": "female_us",
            "text": "When our firm closed the regional branch, I figured I'd just camp out at the dining table with my laptop. Two weeks later I was losing my mind because my partner uses that exact room for music lessons every afternoon. In the end we measured up the landing, installed a folding timber desk, and put up acoustic panels so I could actually concentrate without nagging anyone."
          },
          {
            "qId": "b2-t1-q20",
            "extractGroup": "s2",
            "speaker": "Speaker 2",
            "voice": "male_uk",
            "text": "Friends assumed I'd put on weight raiding the fridge all day, and for the first month they weren't wrong. What surprised me was how quickly skipping the ninety-minute train ride transformed my mornings. Instead of squeezing onto a packed carriage at seven, I started jogging around the park every day before logging on, and my doctor says my blood pressure has never looked better."
          },
          {
            "qId": "b2-t1-q21",
            "extractGroup": "s3",
            "speaker": "Speaker 3",
            "voice": "female_au",
            "text": "I'm a reasonably confident designer, so I never thought being away from headquarters would bother me. Yet during the first six months I'd join Monday calls only to discover two colleagues had already thrashed out a major layout change while grabbing coffee in the corridor. Feeling outside the loop like that stung until we started putting every quick decision into a shared log."
          },
          {
            "qId": "b2-t1-q22",
            "extractGroup": "s4",
            "speaker": "Speaker 4",
            "voice": "male_us",
            "text": "Honestly, I saved barely anything on lunches because I just spent more on good coffee beans and utility bills. My real headache wasn't financial at all—it was the blurry line between Dad and Team Lead. My laptop sat inches from the kids' homework pile, so I'd answer 'just one urgent ticket' while dinner went cold and never felt completely present with either."
          },
          {
            "qId": "b2-t1-q23",
            "extractGroup": "s5",
            "speaker": "Speaker 5",
            "voice": "female_uk",
            "text": "I've often thought about setting up independently as a consultant, though the mortgage has always kept me sensible. Still, working flexibly showed me what genuinely matters. When head office offered me a senior director role last spring—lovely salary bump, too—the catch was being on-site five days a week in London. I thanked them warmly and passed; keeping two calm mornings at home with my ageing mum was worth more."
          }
        ],
        "questions": [
          {
            "id": "b2-t1-q19",
            "num": 19,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Speaker 1 — Redesigning the workspace",
            "answer": "B",
            "evidence": "measured up the landing, installed a folding timber desk, and put up acoustic panels",
            "whyWrong": "Không chọn A hay H vì người nói không hề nhắc tiết kiệm chi phí hay mở công ty tư vấn.",
            "fixTip": "Kết nối chi tiết cụ thể (lắp bàn gấp, tấm cách âm trên chiếu nghỉ) với ý khái quát 'redesign a shared space'.",
            "vocabTags": [
              "acoustic panels",
              "folding timber desk",
              "concentrate"
            ]
          },
          {
            "id": "b2-t1-q20",
            "num": 20,
            "type": "matching",
            "skill": "negation",
            "prompt": "Speaker 2 — Morning routine change",
            "answer": "E",
            "evidence": "started jogging around the park every day before logging on, and my doctor says my blood pressure has never looked better",
            "whyWrong": "Có bẫy về việc đi tàu và tủ lạnh nhưng không có ý nào nói tiết kiệm tiền đi lại (A).",
            "fixTip": "Bỏ qua dự đoán ban đầu ('put on weight') và bám kết quả thật ở cuối đoạn.",
            "vocabTags": [
              "packed carriage",
              "blood pressure",
              "transformed"
            ]
          },
          {
            "id": "b2-t1-q21",
            "num": 21,
            "type": "matching",
            "skill": "inference",
            "prompt": "Speaker 3 — Headquarters communication",
            "answer": "G",
            "evidence": "two colleagues had already thrashed out a major layout change while grabbing coffee in the corridor",
            "whyWrong": "Không chọn C vì mối quan hệ với đồng nghiệp nước ngoài không phải điều được nói đến ở đây.",
            "fixTip": "Suy luận từ cụm 'outside the loop' và chuyện chốt ý ở hành lang sang phương án G.",
            "vocabTags": [
              "thrashed out",
              "outside the loop",
              "shared log"
            ]
          },
          {
            "id": "b2-t1-q22",
            "num": 22,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Speaker 4 — Work and family overlap",
            "answer": "D",
            "evidence": "it was the blurry line between Dad and Team Lead",
            "whyWrong": "Phương án A là bẫy lớn vì người nói khẳng định rõ 'saved barely anything on lunches'.",
            "fixTip": "Tập trung vào mệnh đề 'My real headache wasn't financial at all—it was...' để bắt chủ ý chính.",
            "vocabTags": [
              "blurry line",
              "utility bills",
              "present"
            ]
          },
          {
            "id": "b2-t1-q23",
            "num": 23,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Speaker 5 — Career choice",
            "answer": "F",
            "evidence": "offered me a senior director role last spring—lovely salary bump, too—the catch was being on-site five days a week in London. I thanked them warmly and passed",
            "whyWrong": "Phương án H là bẫy trực tiếp vì cô từng nghĩ tới làm tự do nhưng khoản vay nhà khiến cô chưa làm.",
            "fixTip": "Nghe kỹ thành ngữ 'I thanked them warmly and passed' nghĩa là từ chối lời đề nghị thăng chức.",
            "vocabTags": [
              "salary bump",
              "on-site",
              "ageing"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Interview",
        "instructions": "You will hear an interview with Callum Reid, an engineering director whose software company switched to a four-day remote week. For questions 24–30, choose the best answer (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "b2-t1-q24",
            "speaker": "Host",
            "voice": "female_uk",
            "text": "My guest today is Callum Reid, who runs engineering at a software company that cut its remote working week to four days last year. Callum, people often assume tech firms do that to grab headlines and attract graduates. Was that your motive?"
          },
          {
            "qId": "b2-t1-q24",
            "speaker": "Callum",
            "voice": "male_au",
            "text": "I wish it had been that glamorous! Recruitment was fine, and our board certainly didn't ask for publicity. The brutal truth is that three senior developers handed in their notice within six weeks, all citing chronic exhaustion from endless online sprints. We had to shake up how we worked before we lost the core team keeping the platform alive."
          },
          {
            "qId": "b2-t1-q25",
            "speaker": "Host",
            "voice": "female_uk",
            "text": "And once you kicked off the pilot—keeping everyone on full pay while dropping Fridays—what caught you off guard during that very first month?"
          },
          {
            "qId": "b2-t1-q25",
            "speaker": "Callum",
            "voice": "male_au",
            "text": "Honestly, I braced myself for missed release dates and frantic Monday mornings. Neither happened. What genuinely stunned me was how quickly staff voluntarily cut meeting lengths in half—without me sending a single memo. The moment Friday vanished, nobody could tolerate a rambling hour-long catch-up that could easily fit in a paragraph."
          },
          {
            "qId": "b2-t1-q26",
            "speaker": "Host",
            "voice": "female_uk",
            "text": "Investors obviously wanted hard proof that customers wouldn't suffer. Which figure finally persuaded your board that the schedule was actually working?"
          },
          {
            "qId": "b2-t1-q26",
            "speaker": "Callum",
            "voice": "male_au",
            "text": "They yawned at our employee happiness polls, predictably. What changed their tone overnight was support speed. While subscription growth stayed steady at twelve percent—pretty much our usual pace—average client response times fell by eighteen percent, simply because rested engineers spotted root causes far faster."
          },
          {
            "qId": "b2-t1-q27",
            "speaker": "Host",
            "voice": "female_uk",
            "text": "Still, no schedule is a magic cure. Is there any recurring headache that survived the switch?"
          },
          {
            "qId": "b2-t1-q27",
            "speaker": "Callum",
            "voice": "male_au",
            "text": "Oh, plenty, if I'm honest. The biggest one is onboarding newcomers. Veteran staff already know where every technical note lives, whereas brand-new hires still feel slightly marooned without sitting next to a buddy on their first couple of weeks. Dropping a day didn't fix that at all; we had to pair every newcomer with a dedicated mentor on Mondays."
          },
          {
            "qId": "b2-t1-q28",
            "speaker": "Host",
            "voice": "female_uk",
            "text": "Some executives reading about your trial say they'd only dare try remote flexibility if they could install activity-monitoring software on laptops. What's your reaction to that?"
          },
          {
            "qId": "b2-t1-q28",
            "speaker": "Callum",
            "voice": "male_au",
            "text": "Look, I can understand why nervous managers reach for mouse-jiggle detectors when they've spent twenty years measuring loyalty by hours in a chair. Still, all those tools actually guarantee is that your brightest people spend their energy faking keystrokes—or updating their CVs. You can't track creative problem-solving by counting clicks."
          },
          {
            "qId": "b2-t1-q29",
            "speaker": "Host",
            "voice": "female_uk",
            "text": "Since your engineers live in Auckland, London, and Toronto, how did you stop Monday mornings turning into chaos?"
          },
          {
            "qId": "b2-t1-q29",
            "speaker": "Callum",
            "voice": "male_au",
            "text": "The rule that saved us was forcing every outgoing team on Thursday afternoon to write a five-bullet handover summary before logging off. Nothing fancy—just what's finished, what's blocked, and who owns the next step. Without that brief written routine, the first team waking up on Monday wasted three hours playing detective."
          },
          {
            "qId": "b2-t1-q30",
            "speaker": "Host",
            "voice": "female_uk",
            "text": "Finally, Callum, if a tiny ten-person startup is listening and wants to copy your exact blueprint tomorrow, what would you tell them?"
          },
          {
            "qId": "b2-t1-q30",
            "speaker": "Callum",
            "voice": "male_au",
            "text": "Don't copy it blindly. A four-day week looks wonderfully neat on a slide deck, yet when you only have ten people covering urgent outages around the clock, squeezing five days of chaos into four just burns everyone out faster. Tidy up your processes first, trim pointless meetings for a month, and only then decide whether cutting hours is sustainable."
          }
        ],
        "questions": [
          {
            "id": "b2-t1-q24",
            "num": 24,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why did Callum originally launch the four-day remote work trial?",
            "options": [
              "To attract media coverage and graduate applicants",
              "To prevent exhausted senior engineers from quitting",
              "To satisfy a formal request from the company board"
            ],
            "answer": 1,
            "evidence": "three senior developers handed in their notice within six weeks, all citing chronic exhaustion from endless online sprints",
            "whyWrong": {
              "0": "Thu hút truyền thông và sinh viên mới chỉ là suy đoán phổ biến bị Callum phủ nhận.",
              "2": "Hội đồng quản trị không hề yêu cầu làm điều đó để quảng bá hình ảnh."
            },
            "fixTip": "Tìm câu chứa 'The brutal truth is that...' để nắm động cơ thực sự thay vì giả định của MC.",
            "vocabTags": [
              "handed in their notice",
              "chronic exhaustion",
              "shake up"
            ]
          },
          {
            "id": "b2-t1-q25",
            "num": 25,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What surprised Callum most during the first month of the trial?",
            "options": [
              "Project release deadlines were regularly missed",
              "He had to circulate memos to tighten meeting agendas",
              "Employees shortened meetings on their own initiative"
            ],
            "answer": 2,
            "evidence": "staff voluntarily cut meeting lengths in half—without me sending a single memo",
            "whyWrong": {
              "0": "Callum chuẩn bị tâm lý bị trễ hạn nhưng thực tế điều đó không hề xảy ra ('Neither happened').",
              "1": "Anh không phải gửi bất kỳ bản thông báo nhắc nhở nào về thời lượng họp."
            },
            "fixTip": "Nghe cụm 'What genuinely stunned me was...' để lọc đúng bất ngờ chính.",
            "vocabTags": [
              "voluntarily",
              "rambling",
              "caught off guard"
            ]
          },
          {
            "id": "b2-t1-q26",
            "num": 26,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "Which statistic finally convinced the board to approve the new schedule?",
            "options": [
              "An 18% drop in average client response times",
              "A 12% rise in monthly subscription growth",
              "A high score in employee happiness surveys"
            ],
            "answer": 0,
            "evidence": "average client response times fell by eighteen percent, simply because rested engineers spotted root causes far faster",
            "whyWrong": {
              "1": "Mức tăng 12% chỉ là tốc độ bình thường trước đó của công ty.",
              "2": "Nhà đầu tư phớt lờ kết quả khảo sát mức độ hài lòng ('yawned at')."
            },
            "fixTip": "Bám cụm 'changed their tone overnight' để khớp đúng con số tạo ra bước ngoặt.",
            "vocabTags": [
              "response times",
              "subscription growth",
              "root causes"
            ]
          },
          {
            "id": "b2-t1-q27",
            "num": 27,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which issue does Callum say the shorter week failed to solve?",
            "options": [
              "Veteran staff forgetting where notes were stored",
              "New employees struggling to integrate remotely",
              "Long delays in resolving customer outages"
            ],
            "answer": 1,
            "evidence": "brand-new hires still feel slightly marooned without sitting next to a buddy on their first couple of weeks. Dropping a day didn't fix that at all",
            "whyWrong": {
              "0": "Nhân viên kỳ cựu vẫn nắm rõ nơi lưu tài liệu kỹ thuật.",
              "2": "Thời gian phản hồi khách hàng thực tế đã nhanh hơn chứ không bị kéo dài."
            },
            "fixTip": "Nhận diện từ 'marooned' (cô lập) và câu phủ định 'didn't fix that at all'.",
            "vocabTags": [
              "onboarding",
              "marooned",
              "mentor"
            ]
          },
          {
            "id": "b2-t1-q28",
            "num": 28,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Callum's attitude toward laptop activity-monitoring software?",
            "options": [
              "He thinks it works best for senior staff with twenty years' experience",
              "He plans to introduce it only for underperforming teams",
              "He believes it undermines trust and drives away top talent"
            ],
            "answer": 2,
            "evidence": "all those tools actually guarantee is that your brightest people spend their energy faking keystrokes—or updating their CVs",
            "whyWrong": {
              "0": "Hai mươi năm là cách các quản lý cũ quen đo sự trung thành, không phải nhóm Callum đề xuất giám sát.",
              "1": "Anh không có kế hoạch áp dụng công cụ này cho bất kỳ đội nào."
            },
            "fixTip": "Hiểu hàm ý của 'updating their CVs' = nhân sự giỏi nhất sẽ tìm việc mới và rời đi.",
            "vocabTags": [
              "keystrokes",
              "loyalty",
              "activity-monitoring"
            ]
          },
          {
            "id": "b2-t1-q29",
            "num": 29,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What made Monday handovers run smoothly across different time zones?",
            "options": [
              "Requiring a brief written update every Thursday afternoon",
              "Holding a three-hour video handover call across all cities",
              "Putting the Auckland team in charge of final approvals"
            ],
            "answer": 0,
            "evidence": "forcing every outgoing team on Thursday afternoon to write a five-bullet handover summary before logging off",
            "whyWrong": {
              "1": "Ba giờ là khoảng thời gian lãng phí trước khi có quy tắc viết tóm tắt.",
              "2": "Callum không giao quyền phê duyệt cuối cùng cho riêng nhóm Auckland."
            },
            "fixTip": "Nối 'five-bullet handover summary' với cách diễn đạt 'brief written update'.",
            "vocabTags": [
              "handover summary",
              "blocked",
              "playing detective"
            ]
          },
          {
            "id": "b2-t1-q30",
            "num": 30,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Callum imply small startups should do before cutting work hours?",
            "options": [
              "Hire extra staff to cover weekend emergencies first",
              "Streamline their existing workflows and cut unnecessary meetings",
              "Postpone remote work until they have fifty employees"
            ],
            "answer": 1,
            "evidence": "Tidy up your processes first, trim pointless meetings for a month, and only then decide whether cutting hours is sustainable",
            "whyWrong": {
              "0": "Callum không khuyên tuyển thêm người trực cuối tuần.",
              "2": "Anh không đưa ra mốc 50 nhân viên trong lời khuyên."
            },
            "fixTip": "Nghe chuỗi động từ 'Tidy up your processes... trim pointless meetings' để nắm thông điệp ngầm.",
            "vocabTags": [
              "blindly",
              "urgent outages",
              "sustainable"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "b2-t2",
    "level": "B2",
    "index": 2,
    "free": true,
    "durationMin": 40,
    "title": "Urban Cycling Lanes & Smart Cities",
    "topic": "Urban Planning",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Multiple Choice (Short Extracts)",
        "instructions": "You will hear people talking in eight different situations. For questions 1–8, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "b2-t2-q1",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "Have you ridden down the new River Street cycle track yet? The council spent months resurfacing it, and the traffic lights finally prioritise bikes before the bridge."
          },
          {
            "qId": "b2-t2-q1",
            "speaker": "Leah",
            "voice": "female_au",
            "text": "I tried it on Tuesday, and the smooth tarmac was brilliant—plus you don't share space with taxis during the bus-lane hours anymore. Honestly, though, the bit I appreciated most is that concrete kerb separating us from turning lorries; that's what used to put me off cycling there."
          },
          {
            "qId": "b2-t2-q2",
            "speaker": "Marco",
            "voice": "male_us",
            "text": "Look, I'll admit I shouted loudest at the consultation meeting when the city removed three parking bays outside my bakery to bolt down bike racks. I was convinced regulars in SUVs would vanish overnight. Funny how wrong you can be: those racks fill up by seven-thirty, and half the cyclists swing in for sourdough and espresso because it takes ten seconds to lock up instead of circling for a meter."
          },
          {
            "qId": "b2-t2-q3",
            "speaker": "Fiona",
            "voice": "female_uk",
            "text": "Thanks for tuning in to City Pulse. Engineers installed automatic counters along the North Canal path after complaints that nobody used it in winter. Last January we logged roughly 1,800 weekday trips, and our five-year target is 3,500. This month's verified total actually hit 2,400 riders a day—encouraging proof that momentum is building despite the drizzle."
          },
          {
            "qId": "b2-t2-q4",
            "speaker": "Devon",
            "voice": "male_us",
            "text": "Why don't more mid-sized cities just paint bright green stripes down existing roads? It's cheaper than pouring concrete and takes a single weekend to roll out."
          },
          {
            "qId": "b2-t2-q4",
            "speaker": "Maya",
            "voice": "female_uk",
            "text": "Paint looks great in brochures, Devon, until a delivery van treats it as a hazard-light parking bay. Without a raised divider that physically stops cars drifting in, nervous riders simply stay off the road altogether."
          },
          {
            "qId": "b2-t2-q5",
            "speaker": "Grant",
            "voice": "male_au",
            "text": "Before we wrap up tonight's briefing on the smart street-lamp upgrade, let me clear up a rumour circulating online. The new LED poles dim automatically when streets are empty to cut electricity bills, and tiny mounted sensors log nitrogen levels to track air quality. However, they contain no microphones and do not capture facial video of pedestrians—privacy rules strictly forbid it."
          },
          {
            "qId": "b2-t2-q6",
            "speaker": "Evelyn",
            "voice": "female_uk",
            "text": "I don't begrudge young people zipping to the station on those bright orange rental scooters, truly I don't. My only plea for the council is simple: paint marked drop-off bays at the end of the block. Last Thursday I counted four of them tipped sideways right across the dropped kerb outside the library, and with a walking frame I couldn't safely get past."
          },
          {
            "qId": "b2-t2-q7",
            "speaker": "Toby",
            "voice": "male_uk",
            "text": "Did you see those electric cargo bikes delivering crates to the bookshop this morning? They squeezed right through the medieval archway where diesel vans always get stuck blocking everyone."
          },
          {
            "qId": "b2-t2-q7",
            "speaker": "Nora",
            "voice": "female_us",
            "text": "Yes, and the shopkeeper told me they're half as loud—well, practically silent—compared with morning lorries. As long as couriers get small regional hubs to reload at the edge of town, diesel vans really have no business inside the old quarter."
          },
          {
            "qId": "b2-t2-q8",
            "speaker": "Kieran",
            "voice": "male_au",
            "text": "When downloads of our cycling route app stalled last autumn, I wasted a month redrawing the map colours and trimming battery usage after reading two grumpy reviews. It wasn't until we sat down with twenty regular riders that the real deal-breaker surfaced: the app kept promising 'gentle slopes' down roads steep enough to make people dismount and push."
          }
        ],
        "questions": [
          {
            "id": "b2-t2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What improvement on River Street impressed Leah the most?",
            "options": [
              "The physical barrier protecting cyclists from turning trucks",
              "The newly timed traffic lights approaching the bridge",
              "The smoother road surface painted next to the bus lane"
            ],
            "answer": 0,
            "evidence": "the bit I appreciated most is that concrete kerb separating us from turning lorries",
            "whyWrong": {
              "1": "Đèn tín hiệu ưu tiên xe đạp chỉ do Sam nhắc mở đầu, không phải điểm Leah thích nhất.",
              "2": "Mặt đường nhựa phẳng có được khen nhưng không phải yếu tố khiến cô ấn tượng nhất."
            },
            "fixTip": "Tìm cụm so sánh nhất 'the bit I appreciated most' để lọc ra lựa chọn hàng đầu của người nói.",
            "vocabTags": [
              "concrete kerb",
              "turning lorries",
              "resurfacing"
            ]
          },
          {
            "id": "b2-t2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "How has Marco's attitude changed since bike racks replaced parking spaces outside his shop?",
            "options": [
              "He regrets attending the council's public consultation meeting",
              "He wants the city to restore at least one parking bay for SUVs",
              "He now welcomes the racks because cyclists stop by more easily"
            ],
            "answer": 2,
            "evidence": "those racks fill up by seven-thirty, and half the cyclists swing in for sourdough and espresso",
            "whyWrong": {
              "0": "Marco chỉ thừa nhận ban đầu mình phản đối gay gắt chứ không hối tiếc việc dự họp.",
              "1": "Anh nhận ra mình đã sai và không còn đòi trả lại chỗ đậu ô tô nữa."
            },
            "fixTip": "Chú ý sự đảo chiều ở câu 'Funny how wrong you can be' để thấy thái độ hiện tại.",
            "vocabTags": [
              "parking bays",
              "bike racks",
              "consultation"
            ]
          },
          {
            "id": "b2-t2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many weekday cycling trips were recorded along the North Canal path this month?",
            "options": [
              "1,800 trips a day",
              "2,400 trips a day",
              "3,500 trips a day"
            ],
            "answer": 1,
            "evidence": "This month's verified total actually hit 2,400 riders a day",
            "whyWrong": {
              "0": "1.800 là số liệu của tháng Giêng năm trước.",
              "2": "3.500 mới chỉ là mục tiêu cho 5 năm tới."
            },
            "fixTip": "Phân tách ba mốc thời gian trước khi chọn số: năm ngoái (1.800), hiện tại (2.400), mục tiêu (3.500).",
            "vocabTags": [
              "automatic counters",
              "verified total",
              "momentum"
            ]
          },
          {
            "id": "b2-t2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Maya criticise painted cycle lanes?",
            "options": [
              "They fail to stop motorists from parking or drifting into them",
              "They wear away too quickly after a single weekend of rain",
              "They cost significantly more to maintain than concrete kerbs"
            ],
            "answer": 0,
            "evidence": "a delivery van treats it as a hazard-light parking bay. Without a raised divider that physically stops cars drifting in",
            "whyWrong": {
              "1": "Một cuối tuần là thời gian thi công kẻ vạch sơn nhanh chứ không phải tốc độ bong tróc.",
              "2": "Devon đã nói kẻ vạch sơn rẻ hơn nhiều so với đổ bê tông."
            },
            "fixTip": "Ghép cụm 'hazard-light parking bay' và 'physically stops cars drifting in' với đáp án A.",
            "vocabTags": [
              "raised divider",
              "drifting in",
              "brochures"
            ]
          },
          {
            "id": "b2-t2-q5",
            "num": 5,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which function do the new smart street lamps explicitly NOT have?",
            "options": [
              "Automatic dimming when no pedestrians are nearby",
              "Built-in sensors that measure local air quality",
              "Cameras that record identifiable faces on the street"
            ],
            "answer": 2,
            "evidence": "they contain no microphones and do not capture facial video of pedestrians",
            "whyWrong": {
              "0": "Đèn có tính năng tự động giảm sáng khi đường vắng để tiết kiệm điện.",
              "1": "Cảm biến gắn trên cột đèn có đo nồng độ nitơ để theo dõi chất lượng không khí."
            },
            "fixTip": "Nghe rõ liên từ 'However' và cặp phủ định 'no microphones and do not capture facial video'.",
            "vocabTags": [
              "mounted sensors",
              "nitrogen levels",
              "privacy rules"
            ]
          },
          {
            "id": "b2-t2-q6",
            "num": 6,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Evelyn's underlying concern about the rental scooter trial?",
            "options": [
              "Scooter riders travel far too fast inside the public library",
              "Carelessly parked scooters block pavement access for mobility aids",
              "The bright orange scooters ruin the appearance of historic streets"
            ],
            "answer": 1,
            "evidence": "four of them tipped sideways right across the dropped kerb outside the library, and with a walking frame I couldn't safely get past",
            "whyWrong": {
              "0": "Cô không phàn nàn việc chạy xe trong thư viện mà nói về khu vực lối lên xuống ngoài cửa.",
              "2": "Cô không chê màu cam làm mất mỹ quan phố cổ."
            },
            "fixTip": "Suy luận từ chi tiết 'walking frame I couldn't safely get past' sang vấn đề cản trở người dùng thiết bị hỗ trợ đi lại.",
            "vocabTags": [
              "dropped kerb",
              "walking frame",
              "drop-off bays"
            ]
          },
          {
            "id": "b2-t2-q7",
            "num": 7,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do Toby and Nora agree about electric cargo bikes in the old quarter?",
            "options": [
              "They are far better suited to narrow historic streets than diesel vans",
              "They should be banned unless shops install underground garages",
              "They are too fragile to carry heavy boxes for local bookshops"
            ],
            "answer": 0,
            "evidence": "diesel vans really have no business inside the old quarter",
            "whyWrong": {
              "1": "Nora chỉ nhắc trạm trung chuyển nhỏ ở rìa thành phố chứ không đề cập bãi đỗ ngầm.",
              "2": "Xe đạp điện chở hàng vẫn giao thùng sách bình thường qua cổng vòm cổ."
            },
            "fixTip": "Tổng hợp ý Toby (đi lọt cổng vòm cổ) và Nora (êm ái, thay thế xe chạy dầu) để chọn phương án bao quát nhất.",
            "vocabTags": [
              "cargo bikes",
              "regional hubs",
              "medieval archway"
            ]
          },
          {
            "id": "b2-t2-q8",
            "num": 8,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What turned out to be the real reason riders stopped using Kieran's app?",
            "options": [
              "It drained phone batteries too quickly during short commutes",
              "It underestimated how steep certain suggested roads actually were",
              "Its map colours were difficult to read in bright sunlight"
            ],
            "answer": 1,
            "evidence": "the app kept promising 'gentle slopes' down roads steep enough to make people dismount and push",
            "whyWrong": {
              "0": "Việc tối ưu pin chỉ là thao tác lạc hướng dựa trên hai đánh giá lẻ tẻ.",
              "2": "Sửa màu bản đồ cũng là giải pháp Kieran phí thời gian làm trước khi tìm ra lỗi thật."
            },
            "fixTip": "Chú ý cụm 'the real deal-breaker surfaced' để nhận ra lỗi dữ liệu độ dốc mới là nguyên nhân gốc.",
            "vocabTags": [
              "deal-breaker",
              "gentle slopes",
              "dismount"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion",
        "instructions": "You will hear civic mobility planner Hannah Morales giving a presentation on designing safer smart-city streets. For questions 9–18, complete the sentences with a word or short phrase.",
        "multiExtract": false,
        "formTitle": "Redesigning Streets for Smart Mobility",
        "script": [
          {
            "qId": "b2-t2-q9",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Good morning, everyone. When our city hall launched the connected cycle pilot, activists lobbied for forty kilometres straight away, while cautious officials wanted just twelve. We struck a practical compromise and built 22 kilometres of joined-up lanes linking hospitals, colleges, and the main rail station."
          },
          {
            "qId": "b2-t2-q10",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Where bike routes meet side streets, design details matter more than flashy technology. Rather than dropping cyclists down onto the carriageway, we installed raised crossings so drivers naturally slow to pavement level and treat people on foot or two wheels as the priority."
          },
          {
            "qId": "b2-t2-q11",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Before construction started, merchants packed town-hall evenings worried our pedestrianised square would starve their cafés of flour, milk, and produce. Let me be crystal clear: the scheme never banned delivery vans from the market square—it simply limited them to a calm slot before ten each morning."
          },
          {
            "qId": "b2-t2-q12",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Of course, great paths only work if commuters trust their bike will still be there at six o'clock. Initially we tested 150 metal hoops near metro exits, though demand outpaced supply overnight. This spring we're finishing 350 waterproof bike lockers outside the six busiest suburban stations."
          },
          {
            "qId": "b2-t2-q13",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Now, where does the 'smart' element actually earn its budget? Every major junction along the corridor now carries weather-responsive sensors. People assume they switch timing for fog or winter frost, yet the biggest win comes when they detect heavy rain and immediately give waiting cyclists a longer green phase."
          },
          {
            "qId": "b2-t2-q14",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "We also ran exit polls with over three thousand new weekday riders. Saving ticket money was nice, and shaving six minutes off a journey helped, yet those were secondary bonuses. The overwhelming factor persuading weekend leisure riders to commute daily was a stronger sense of safety at junctions."
          },
          {
            "qId": "b2-t2-q15",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Climate resilience is woven into street layout too. Because dark asphalt absorbs blistering July heat, our parks department planted deciduous trees along every south-facing stretch. They drop their leaves for winter sunshine while providing generous summer shade for cyclists waiting at lights."
          },
          {
            "qId": "b2-t2-q16",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Keeping lanes swept and free of broken glass requires discipline. Earlier contractors annoyed riders by rolling slow sweepers down the track at eight-thirty in the morning. Under the updated contract, maintenance teams are strictly barred from obstructing the cycle corridor during rush hour."
          },
          {
            "qId": "b2-t2-q17",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Safety statistics usually take time to settle, yet the first full audit exceeded even our optimists' forecasts of an eight percent improvement. Across all fourteen redesigned junctions, minor collisions fell by 19 percent compared with the three-year average prior to reconstruction."
          },
          {
            "qId": "b2-t2-q18",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "So if your town is debating a similar overhaul, remember that software and capital grants can only carry you halfway. Lasting smart-city transformations rely just as heavily on public patience while drivers, riders, and planners adapt to sharing narrow streets fairly."
          }
        ],
        "questions": [
          {
            "id": "b2-t2-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The city eventually built ______ kilometres of connected cycle lanes in its pilot network.",
            "hint": "Con số (không lặp chữ kilometres)",
            "answer": "22",
            "accept": [
              "22",
              "twenty-two"
            ],
            "evidence": "We struck a practical compromise and built 22 kilometres of joined-up lanes",
            "whyWrong": "Trong bài có hai con số nhiễu là đề xuất 'forty' và 'twelve'; đáp án thỏa hiệp là '22'.",
            "fixTip": "Tìm động từ chỉ hành động đã làm ('built') thay vì con số được đề nghị ('lobbied', 'wanted').",
            "vocabTags": [
              "joined-up lanes",
              "compromise",
              "pilot"
            ]
          },
          {
            "id": "b2-t2-q10",
            "num": 10,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "To slow drivers naturally at side streets, planners installed ______ at pavement height.",
            "hint": "Cụm 2 từ tiếng Anh số nhiều",
            "answer": "raised crossings",
            "accept": [
              "raised crossings"
            ],
            "evidence": "we installed raised crossings so drivers naturally slow to pavement level",
            "whyWrong": "Không viết 'side streets' hay 'carriageway' vì câu hỏi hỏi hạng mục được lắp đặt.",
            "fixTip": "Cụm 'installed' dẫn thẳng tới danh từ cần điền ở dạng số nhiều đúng như bản nghe.",
            "vocabTags": [
              "raised crossings",
              "carriageway",
              "pavement level"
            ]
          },
          {
            "id": "b2-t2-q11",
            "num": 11,
            "type": "gap",
            "skill": "negation",
            "prompt": "Contrary to local rumours, the market square scheme never banned ______ completely.",
            "hint": "Cụm 2 danh từ số nhiều",
            "answer": "delivery vans",
            "accept": [
              "delivery vans"
            ],
            "evidence": "the scheme never banned delivery vans from the market square",
            "whyWrong": "Đừng ghi tên hàng hóa như 'flour' hoặc 'milk' mà phải ghi phương tiện bị đồn đoán cấm.",
            "fixTip": "Nghe chính xác động từ phủ định mạnh 'never banned' để lấy danh từ tân ngữ ngay sau nó.",
            "vocabTags": [
              "delivery vans",
              "pedestrianised",
              "merchants"
            ]
          },
          {
            "id": "b2-t2-q12",
            "num": 12,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "This spring, the city is installing ______ waterproof bike lockers at six suburban stations.",
            "hint": "Con số",
            "answer": "350",
            "accept": [
              "350",
              "three hundred and fifty",
              "three hundred fifty"
            ],
            "evidence": "This spring we're finishing 350 waterproof bike lockers outside the six busiest suburban stations",
            "whyWrong": "Con số '150' là thử nghiệm giá đỡ kim loại ban đầu, không phải tủ khóa chống nước mùa xuân này.",
            "fixTip": "Đối chiếu đúng tính từ 'waterproof bike lockers' với con số đi liền ngay phía trước.",
            "vocabTags": [
              "waterproof",
              "bike lockers",
              "suburban stations"
            ]
          },
          {
            "id": "b2-t2-q13",
            "num": 13,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Smart junction sensors extend green signals for cyclists whenever they detect heavy ______ .",
            "hint": "1 danh từ chỉ thời tiết",
            "answer": "rain",
            "accept": [
              "rain"
            ],
            "evidence": "when they detect heavy rain and immediately give waiting cyclists a longer green phase",
            "whyWrong": "'Fog' và 'frost' chỉ là suy đoán sai của người nghe trước từ chuyển hướng 'yet'.",
            "fixTip": "Chú ý cấu trúc 'People assume X, yet the biggest win comes when Y' để tránh bẫy thời tiết.",
            "vocabTags": [
              "weather-responsive",
              "green phase",
              "junctions"
            ]
          },
          {
            "id": "b2-t2-q14",
            "num": 14,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Surveyed riders said a better feeling of ______ convinced them to cycle on weekdays.",
            "hint": "1 danh từ trừu tượng",
            "answer": "safety",
            "accept": [
              "safety"
            ],
            "evidence": "a stronger sense of safety at junctions",
            "whyWrong": "Tiết kiệm tiền vé hay 6 phút đi lại chỉ là lợi ích phụ ('secondary bonuses').",
            "fixTip": "Tập trung vào cụm 'The overwhelming factor' để bắt ý chính của kết quả khảo sát.",
            "vocabTags": [
              "exit polls",
              "overwhelming factor",
              "junctions"
            ]
          },
          {
            "id": "b2-t2-q15",
            "num": 15,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Deciduous trees planted along south-facing lanes give cyclists cool summer ______ .",
            "hint": "1 danh từ không đếm được",
            "answer": "shade",
            "accept": [
              "shade"
            ],
            "evidence": "providing generous summer shade for cyclists waiting at lights",
            "whyWrong": "Đề bài đã có chữ 'summer' nên tuyệt đối không điền lặp 'summer shade'.",
            "fixTip": "Gạch chân từ đứng ngay trước chỗ trống ('summer') để chỉ điền danh từ thiếu duy nhất.",
            "vocabTags": [
              "deciduous trees",
              "asphalt",
              "climate resilience"
            ]
          },
          {
            "id": "b2-t2-q16",
            "num": 16,
            "type": "gap",
            "skill": "negation",
            "prompt": "New maintenance rules prevent sweeping teams from blocking bike lanes during ______ .",
            "hint": "Cụm 2 danh từ chỉ giờ cao điểm",
            "answer": "rush hour",
            "accept": [
              "rush hour"
            ],
            "evidence": "maintenance teams are strictly barred from obstructing the cycle corridor during rush hour",
            "whyWrong": "Tránh chép mốc giờ cũ 'eight-thirty' vì đề yêu cầu cụm chỉ khung thời gian bị cấm hiện nay.",
            "fixTip": "Nhớ từ đồng nghĩa: 'strictly barred from obstructing' = 'prevent ... from blocking'.",
            "vocabTags": [
              "obstructing",
              "maintenance teams",
              "rush hour"
            ]
          },
          {
            "id": "b2-t2-q17",
            "num": 17,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Across fourteen redesigned junctions, minor collisions dropped by ______ percent.",
            "hint": "Con số (không kèm %)",
            "answer": "19",
            "accept": [
              "19",
              "nineteen",
              "19%"
            ],
            "evidence": "minor collisions fell by 19 percent compared with the three-year average",
            "whyWrong": "Dễ nhầm số 'eight' (dự báo lạc quan), 'fourteen' (số nút giao) hoặc 'three' (số năm trung bình).",
            "fixTip": "Gắn nhãn nhanh đơn vị cạnh mỗi con số để không ghi nhầm '14' hay '8' vào chỗ '%'.",
            "vocabTags": [
              "minor collisions",
              "audit",
              "three-year average"
            ]
          },
          {
            "id": "b2-t2-q18",
            "num": 18,
            "type": "gap",
            "skill": "inference",
            "prompt": "Hannah warns that lasting urban transport upgrades depend heavily on public ______ .",
            "hint": "1 danh từ trừu tượng",
            "answer": "patience",
            "accept": [
              "patience"
            ],
            "evidence": "Lasting smart-city transformations rely just as heavily on public patience",
            "whyWrong": "Đừng ghi 'software' hay 'capital grants' vì chúng chỉ đưa dự án đi được nửa chặng.",
            "fixTip": "Cụm 'rely just as heavily on' ở câu kết bài thường tóm gọn phẩm chất trừu tượng cần điền.",
            "vocabTags": [
              "overhaul",
              "capital grants",
              "public patience"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3 — Multiple Matching",
        "instructions": "You will hear five short extracts in which city residents talk about how urban transport upgrades affected their daily travel. For questions 19–23, choose from the list (A–H) what each speaker says. Use the letters only once. There are three extra letters which you do not need to use.",
        "multiExtract": true,
        "matchingHeading": "How transport upgrades changed daily travel (A–H)",
        "options": [
          {
            "key": "A",
            "text": "Reliable real-time bus displays finally convinced me to give up driving."
          },
          {
            "key": "B",
            "text": "Wet-weather gear matters far less than having somewhere secure to park."
          },
          {
            "key": "C",
            "text": "Slowing down traffic speeds made walking my children to school far calmer."
          },
          {
            "key": "D",
            "text": "Switching to an electric bike removed my excuse about living up a steep hill."
          },
          {
            "key": "E",
            "text": "Delivery cyclists weaving onto pavements remain my biggest frustration."
          },
          {
            "key": "F",
            "text": "Hiring a shared scooter saved me money compared with my old rail pass."
          },
          {
            "key": "G",
            "text": "Better street lighting encouraged me to travel home later in the evening."
          },
          {
            "key": "H",
            "text": "Combining a folding bike with the metro cut my commute almost in half."
          }
        ],
        "script": [
          {
            "qId": "b2-t2-q19",
            "extractGroup": "s1",
            "speaker": "Speaker 1",
            "voice": "female_uk",
            "text": "Our primary school sits right off a narrow shortcut where commuters used to race past at forty miles an hour. I still drive on pouring rainy mornings, mind you, so I haven't ditched the car completely. Yet since the council put in speed humps and dropped the limit to twenty, the whole school run feels far less stressful—my twins can actually chat and walk alongside me without me gripping their collars every second."
          },
          {
            "qId": "b2-t2-q20",
            "extractGroup": "s2",
            "speaker": "Speaker 2",
            "voice": "male_us",
            "text": "I used to hurry home straight after my shift at the theatre because the park shortcut felt pitch-black after nine o'clock, and I wasn't keen on waiting ages for a late bus either. Once the city replaced those flickering yellow lamps with bright warm LEDs along the path, I stopped feeling uneasy. Now I'm happy to grab supper with castmates and head back around eleven."
          },
          {
            "qId": "b2-t2-q21",
            "extractGroup": "s3",
            "speaker": "Speaker 3",
            "voice": "female_au",
            "text": "Everyone warned me I'd give up commuting on two wheels once November rain rolled in. Oddly enough, a decent waterproof coat sorted that in ten minutes. What nearly broke me was having two bikes stolen outside my office block in six months. Now that the underground car park offers locked keycard bays, I ride rain or shine—proper security makes all the difference."
          },
          {
            "qId": "b2-t2-q22",
            "extractGroup": "s4",
            "speaker": "Speaker 4",
            "voice": "male_uk",
            "text": "My friends teased me for years about driving a three-mile trip to the gym, and I always blamed the steep climb back up Highgate Terrace—I'd arrive at work drenched and miserable. I nearly tried those rental scooters instead, though the daily unlocks added up fast. Renting a pedal-assist e-bike wiped out that excuse overnight; the motor flattens the slope so gently I'm almost disappointed when I reach the top."
          },
          {
            "qId": "b2-t2-q23",
            "extractGroup": "s5",
            "speaker": "Speaker 5",
            "voice": "female_us",
            "text": "Real-time bus boards are clever, I suppose, yet my route from the outer estate still got snagged in ring-road congestion. Everything clicked when I bought a compact bike that folds neatly under a metro seat. I pedal six minutes to the rail hub, zip under the traffic, and unfold at the riverfront—turning a painful fifty-five-minute slog into roughly half an hour door to door."
          }
        ],
        "questions": [
          {
            "id": "b2-t2-q19",
            "num": 19,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Speaker 1 — Walking to school",
            "answer": "C",
            "evidence": "since the council put in speed humps and dropped the limit to twenty, the whole school run feels far less stressful",
            "whyWrong": "Không chọn A vì người nói thừa nhận vẫn lái xe vào sáng mưa lớn chứ không từ bỏ ô tô.",
            "fixTip": "Gắn cụm 'dropped the limit to twenty' và 'less stressful' trực tiếp với 'Slowing down traffic speeds ... far calmer'.",
            "vocabTags": [
              "speed humps",
              "school run",
              "ditched"
            ]
          },
          {
            "id": "b2-t2-q20",
            "num": 20,
            "type": "matching",
            "skill": "negation",
            "prompt": "Speaker 2 — Evening journeys",
            "answer": "G",
            "evidence": "Once the city replaced those flickering yellow lamps with bright warm LEDs along the path, I stopped feeling uneasy. Now I'm happy to grab supper with castmates and head back around eleven",
            "whyWrong": "Không chọn A dù có nhắc tới xe buýt muộn; thay đổi chính đến từ đèn đường sáng hơn.",
            "fixTip": "Chú ý cụm phủ định cảm xúc 'stopped feeling uneasy' đi cùng hệ quả về nhà lúc 11 giờ tối.",
            "vocabTags": [
              "pitch-black",
              "flickering",
              "uneasy"
            ]
          },
          {
            "id": "b2-t2-q21",
            "num": 21,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Speaker 3 — Commuting security",
            "answer": "B",
            "evidence": "a decent waterproof coat sorted that in ten minutes. What nearly broke me was having two bikes stolen outside my office block",
            "whyWrong": "Dễ bị hút bởi ý mưa tháng 11 nhưng người nói khẳng định áo mưa giải quyết rất dễ, khóa xe mới là điều cốt lõi.",
            "fixTip": "Ghép cụm 'locked keycard bays' và 'proper security makes all the difference' với đáp án B.",
            "vocabTags": [
              "keycard bays",
              "rain or shine",
              "waterproof coat"
            ]
          },
          {
            "id": "b2-t2-q22",
            "num": 22,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Speaker 4 — Tackling a steep climb",
            "answer": "D",
            "evidence": "Renting a pedal-assist e-bike wiped out that excuse overnight; the motor flattens the slope",
            "whyWrong": "Phương án F là bẫy vì người nói nhắc xe scooter thuê nhưng chê phí mở khóa hàng ngày tốn kém.",
            "fixTip": "Chú ý thành ngữ 'wiped out that excuse overnight' tương ứng với 'removed my excuse' trong D.",
            "vocabTags": [
              "pedal-assist",
              "flattens the slope",
              "steep climb"
            ]
          },
          {
            "id": "b2-t2-q23",
            "num": 23,
            "type": "matching",
            "skill": "inference",
            "prompt": "Speaker 5 — Multi-modal commuting",
            "answer": "H",
            "evidence": "unfold at the riverfront—turning a painful fifty-five-minute slog into roughly half an hour door to door",
            "whyWrong": "Phương án A là bẫy mở đầu khi người nói chê tuyến xe buýt vẫn kẹt trên đường vành đai.",
            "fixTip": "Quy đổi nhanh 'fifty-five-minute' xuống 'roughly half an hour' = cắt giảm gần một nửa thời gian (H).",
            "vocabTags": [
              "folds neatly",
              "door to door",
              "congestion"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Interview",
        "instructions": "You will hear an interview with data architect Dr. Mei Chen, who advises municipal councils on traffic sensors and urban design. For questions 24–30, choose the best answer (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "b2-t2-q24",
            "speaker": "Host",
            "voice": "male_uk",
            "text": "Joining us in the studio is Dr. Mei Chen, whose team analyses urban mobility data for cities across Asia and Europe. Mei, you spent nearly a decade in digital advertising software before switching to town planning. Was it purely about wanting to fight climate change?"
          },
          {
            "qId": "b2-t2-q24",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "Environmental goals certainly help me sleep better, of course, yet that wasn't the spark. After eight years helping brands shave milliseconds off pop-up adverts, I walked past a school crossing near my flat where ambulances repeatedly jammed behind double-parked cars. I realised my data skills could solve messy, visible problems that affect real neighbours every morning."
          },
          {
            "qId": "b2-t2-q25",
            "speaker": "Host",
            "voice": "male_uk",
            "text": "You recently published an interactive traffic map before redesigning a dense suburb. Did anything surprise you when local residents opened it for the first time?"
          },
          {
            "qId": "b2-t2-q25",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "We expected loud arguments over parking quotas and delivery bays—those always crop up. What truly threw us was how shocked commuters were to discover where the jams originated. Nearly everyone blamed passing motorway drivers, yet the sensors revealed most peak-hour bottlenecks came from parents driving under one kilometre to drop children at local schools."
          },
          {
            "qId": "b2-t2-q26",
            "speaker": "Host",
            "voice": "male_uk",
            "text": "That led to those 'school street' zones closing side roads to cars during drop-off hours. How quickly did overall neighbourhood car trips actually drop?"
          },
          {
            "qId": "b2-t2-q26",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "Journalists love claiming transformation happens in three weeks, though in reality habits are stubborn. In the first month traffic merely shifted onto neighbouring avenues. We kept tweaking kerb markings and safe crossings, and it took a full six months before total weekday car journeys dropped noticeably across the whole district—well ahead of our fourteen-month council review."
          },
          {
            "qId": "b2-t2-q27",
            "speaker": "Host",
            "voice": "male_uk",
            "text": "Some critics argue that packing lampposts with sensors lets city planners sit in air-conditioned offices instead of talking to locals. How do you answer that?"
          },
          {
            "qId": "b2-t2-q27",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "Honestly, I partly agree with them! A heat-map can tell you fifty people sprint across a dual carriageway every dusk; it cannot tell you why. Only standing on that corner and talking to shift workers or grandparents with pushchairs reveals a broken gate or a missing bench. Sensors should never replace old-fashioned neighbourhood walks and face-to-face listening."
          },
          {
            "qId": "b2-t2-q28",
            "speaker": "Host",
            "voice": "male_uk",
            "text": "At international smart-city expos, tech vendors frequently showcase autonomous shuttles and flying-taxi hubs. Do you share their excitement?"
          },
          {
            "qId": "b2-t2-q28",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "Oh, the glossy animations make splendid conference coffee-break chatter! Still, when a mid-sized city can't even keep tactile paving intact or fix a flooded underpass after heavy rain, pouring taxpayer millions into speculative sci-fi prototypes strikes me as wildly misplaced. Give me reliable buses, shady pavements, and well-drained bike tracks before you pitch a sky-port."
          },
          {
            "qId": "b2-t2-q29",
            "speaker": "Host",
            "voice": "male_uk",
            "text": "One practical tool you championed was opening raw footfall and cycle-lane numbers to independent shopkeepers. Why did that help calm objections?"
          },
          {
            "qId": "b2-t2-q29",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "Secrecy breeds suspicion faster than almost anything. Once traders could open the public dashboard themselves—even checking rain-adjusted weekend footfall—they stopped assuming we were hiding bad results inside a city-hall vault. Being transparent turned two vocal critics into our sharpest co-designers."
          },
          {
            "qId": "b2-t2-q30",
            "speaker": "Host",
            "voice": "male_uk",
            "text": "Finally, Mei, looking at mayors eager to build greener city centres over the next decade, what hurdle do you think is toughest to clear?"
          },
          {
            "qId": "b2-t2-q30",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "Engineers already know how to widen a footpath or programme responsive signals—the technical playbook isn't the mystery. What truly tests leaders is holding their nerve during the messy first quarter when motorists complain online, because electoral cycles punish temporary inconvenience far faster than they reward cleaner air five years later."
          }
        ],
        "questions": [
          {
            "id": "b2-t2-q24",
            "num": 24,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What motivated Dr. Mei Chen to move from advertising software to urban planning?",
            "options": [
              "A wish to apply her technical skills to visible everyday community problems",
              "A longstanding ambition to lead international climate-change summits",
              "Dissatisfaction with the low salaries offered in digital advertising"
            ],
            "answer": 0,
            "evidence": "I realised my data skills could solve messy, visible problems that affect real neighbours every morning",
            "whyWrong": {
              "1": "Mục tiêu môi trường chỉ hỗ trợ tinh thần chứ không phải tia lửa khởi đầu chuyển nghề.",
              "2": "Mei không hề phàn nàn mức lương ngành quảng cáo số."
            },
            "fixTip": "Tìm câu chứa 'that wasn't the spark' để bác lý do môi trường và bắt động lực thực tế.",
            "vocabTags": [
              "spark",
              "double-parked",
              "data skills"
            ]
          },
          {
            "id": "b2-t2-q25",
            "num": 25,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What surprised Mei's team when residents viewed the interactive traffic map?",
            "options": [
              "Strong opposition regarding limited parking quotas for shops",
              "Confirmation that passing motorway traffic caused peak jams",
              "Residents' disbelief over how many jams were caused by short local school runs"
            ],
            "answer": 2,
            "evidence": "most peak-hour bottlenecks came from parents driving under one kilometre to drop children at local schools",
            "whyWrong": {
              "0": "Tranh cãi chỗ đậu xe là điều nhóm Mei đã dự đoán trước ('expected loud arguments').",
              "1": "Đường cao tốc chỉ là nguồn đổ lỗi ban đầu, cảm biến chứng minh nguyên nhân thật là chuyến chở con gần."
            },
            "fixTip": "Phân biệt 'expected' (chỗ đỗ xe) với 'truly threw us' (sự ngạc nhiên về nguồn gốc ùn tắc).",
            "vocabTags": [
              "bottlenecks",
              "parking quotas",
              "originated"
            ]
          },
          {
            "id": "b2-t2-q26",
            "num": 26,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How long did it take for total weekday car trips across the district to fall?",
            "options": [
              "Three weeks",
              "Six months",
              "Fourteen months"
            ],
            "answer": 1,
            "evidence": "it took a full six months before total weekday car journeys dropped noticeably across the whole district",
            "whyWrong": {
              "0": "Ba tuần chỉ là con số giật tít của báo chí ('Journalists love claiming').",
              "2": "14 tháng là mốc đánh giá chính thức của hội đồng, kết quả giảm đã đến sớm hơn mốc đó."
            },
            "fixTip": "Nghe chính xác mệnh đề 'it took a full...' để chốt đúng mốc thời gian thực tế.",
            "vocabTags": [
              "stubborn",
              "neighbouring avenues",
              "review"
            ]
          },
          {
            "id": "b2-t2-q27",
            "num": 27,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Mei insist traffic sensors must NOT replace?",
            "options": [
              "Direct conversations and on-site observation with local residents",
              "Digital heat-maps measuring pedestrian crossing times",
              "Automated monitoring of peak-hour dual carriageways"
            ],
            "answer": 0,
            "evidence": "Sensors should never replace old-fashioned neighbourhood walks and face-to-face listening",
            "whyWrong": {
              "1": "Bản đồ nhiệt là công cụ bổ trợ đếm số lượng người qua đường, không phải thứ bị cấm thay thế.",
              "2": "Giám sát tự động vẫn hữu ích để chỉ ra điểm nóng cần đi khảo sát thực địa."
            },
            "fixTip": "Nghe thẳng câu chốt mang trạng từ 'never replace' ở cuối lượt nói của Mei.",
            "vocabTags": [
              "heat-map",
              "pushchairs",
              "face-to-face listening"
            ]
          },
          {
            "id": "b2-t2-q28",
            "num": 28,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Mei feel about futuristic smart-city proposals like flying-taxi hubs?",
            "options": [
              "She welcomes them as vital inspiration for engineering graduates",
              "She believes small towns should build them before upgrading buses",
              "She considers them wasteful distractions from basic street maintenance"
            ],
            "answer": 2,
            "evidence": "pouring taxpayer millions into speculative sci-fi prototypes strikes me as wildly misplaced",
            "whyWrong": {
              "0": "Câu khen hoạt hình bóng bẩy mang giọng mỉa mai nhẹ, không phải lời ủng hộ.",
              "1": "Mei khẳng định ngược lại: nên làm xe buýt, vỉa hè râm mát và đường xe đạp thoát nước trước."
            },
            "fixTip": "Nhận diện giọng châm biếm ('splendid conference coffee-break chatter') và cụm 'wildly misplaced'.",
            "vocabTags": [
              "tactile paving",
              "speculative",
              "misplaced"
            ]
          },
          {
            "id": "b2-t2-q29",
            "num": 29,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why did sharing raw footfall data ease tension with shopkeepers?",
            "options": [
              "It guaranteed higher weekend sales regardless of rainfall",
              "It proved officials were not concealing unfavourable results",
              "It removed the need for city-hall planners to adjust street layouts"
            ],
            "answer": 1,
            "evidence": "they stopped assuming we were hiding bad results inside a city-hall vault. Being transparent turned two vocal critics into our sharpest co-designers",
            "whyWrong": {
              "0": "Dữ liệu chỉ có điều chỉnh theo lượng mưa chứ không cam kết doanh số tăng.",
              "2": "Các chủ cửa hàng thậm chí tham gia đồng thiết kế chứ không hủy bỏ việc điều chỉnh phố."
            },
            "fixTip": "Đối chiếu cụm 'stopped assuming we were hiding bad results' với 'proved officials were not concealing unfavourable results'.",
            "vocabTags": [
              "footfall",
              "transparent",
              "co-designers"
            ]
          },
          {
            "id": "b2-t2-q30",
            "num": 30,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Mei imply is the biggest challenge for mayors introducing green policies?",
            "options": [
              "Facing early public backlash before long-term benefits become visible",
              "Finding engineers who understand how responsive traffic lights work",
              "Convincing local media to stop praising clean-air targets"
            ],
            "answer": 0,
            "evidence": "holding their nerve during the messy first quarter when motorists complain online, because electoral cycles punish temporary inconvenience far faster than they reward cleaner air",
            "whyWrong": {
              "1": "Mei nói rõ giới kỹ sư đã nắm vững giải pháp kỹ thuật ('isn't the mystery').",
              "2": "Không có ý nào nói truyền thông gây hại vì khen ngợi không khí sạch."
            },
            "fixTip": "Hiểu hàm ý chính trị trong 'electoral cycles punish temporary inconvenience' = áp lực dư luận ngắn hạn.",
            "vocabTags": [
              "holding their nerve",
              "electoral cycles",
              "temporary inconvenience"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "b2-t3",
    "level": "B2",
    "index": 3,
    "free": false,
    "durationMin": 40,
    "title": "Streaming Media & Independent Cinema",
    "topic": "Arts & Entertainment",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Multiple Choice (Short Extracts)",
        "instructions": "You will hear people talking in eight different situations. For questions 1–8, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "b2-t3-q1",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "I know that wildlife documentary drops on our streaming app on Friday, Zoe, and tickets at the Lyric aren't discounted anymore. Still, I've booked us two seats for the Saturday matinee—the sound editor who recorded those Arctic whale calls is doing a twenty-minute Q&A straight afterwards."
          },
          {
            "qId": "b2-t3-q1",
            "speaker": "Zoe",
            "voice": "female_us",
            "text": "Oh, fair enough! I was ready to moan about paying extra when we could stay in sweatpants on the sofa, but hearing how they actually captured underwater audio makes it well worth the trip."
          },
          {
            "qId": "b2-t3-q2",
            "speaker": "Clara",
            "voice": "female_au",
            "text": "Last month I did a slightly embarrassing audit of my bank statement and realised I was paying for five separate video subscriptions. I thought cancelling any of them would leave me bored every evening. Yet when I jotted down what I'd actually watched since January, three of the apps hadn't even been opened once—they were simply surviving on autopilot."
          },
          {
            "qId": "b2-t3-q3",
            "speaker": "Arthur",
            "voice": "male_uk",
            "text": "Good evening, everyone, and welcome to our winter film notes. When we began screening vintage thirty-five-millimetre prints last year, we were lucky to draw 110 guests on a Friday. Our ambitious board hoped we might eventually hit 300. This season's verified average has climbed to 240 ticket holders per screening, showing real appetite for classic celluloid."
          },
          {
            "qId": "b2-t3-q4",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Have you noticed how nearly everyone under thirty leaves subtitles switched on even when the actors are speaking English? My dad thinks we've all lost our hearing."
          },
          {
            "qId": "b2-t3-q4",
            "speaker": "Noah",
            "voice": "male_us",
            "text": "Ha, mine says the same! Truthfully, half the new dramas mix whispered dialogue right under booming explosions, so captions are the only way to catch every plot clue without constantly jabbing the remote."
          },
          {
            "qId": "b2-t3-q5",
            "speaker": "Elena",
            "voice": "female_au",
            "text": "Quick housekeeping reminder before tonight's festival premiere inside the heritage hall. Silent water bottles are welcome, and critics are free to jot notes in the dark on paper pads. Please remember, however, that recording even ten seconds of the preview trailers on a phone is strictly prohibited by the distributor's licence."
          },
          {
            "qId": "b2-t3-q6",
            "speaker": "Gareth",
            "voice": "male_uk",
            "text": "When our distributor sold my latest film to a global streaming platform, I checked the homepage on launch night feeling rather proud. Next minute I burst out laughing—their automated tagger had slotted my quiet, slow-paced family drama right inside 'Adrenaline Weekend Thrillers' purely because one character drives a fast van in scene three."
          },
          {
            "qId": "b2-t3-q7",
            "speaker": "Jade",
            "voice": "female_us",
            "text": "I used to love staying up till three a.m. swallowing a whole drama series in one weekend, yet lately it feels weirdly forgettable. Everything blurs together before Tuesday."
          },
          {
            "qId": "b2-t3-q7",
            "speaker": "Owen",
            "voice": "male_au",
            "text": "Same here. When episodes arrive weekly, you actually have time to dissect cliffhangers with friends at lunch and let characters linger in your head—dropping all eight at once steals half the anticipation."
          },
          {
            "qId": "b2-t3-q8",
            "speaker": "Sonia",
            "voice": "female_uk",
            "text": "People constantly write into our studio blaming modern actors for mumbling or accusing composers of drowning out lines. While dialogue mixes do get tricky, the far bigger culprit in living rooms is hardware design: ultra-thin televisions fire tiny speakers backward straight into the wall, turning crisp speech into muddy echo."
          }
        ],
        "questions": [
          {
            "id": "b2-t3-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Why did Liam book cinema tickets for the documentary instead of streaming it?",
            "options": [
              "Ticket prices were heavily discounted for Saturday matinees",
              "The film would not appear on streaming platforms until next year",
              "A member of the production crew was speaking live after the show"
            ],
            "answer": 2,
            "evidence": "the sound editor who recorded those Arctic whale calls is doing a twenty-minute Q&A straight afterwards",
            "whyWrong": {
              "0": "Liam nói rõ vé không còn được giảm giá ('aren't discounted anymore').",
              "1": "Phim sẽ lên ứng dụng phát trực tuyến ngay thứ Sáu chứ không chờ sang năm."
            },
            "fixTip": "Bám thông tin sau liên từ 'Still' để tách lý do chính khỏi các điểm bất lợi.",
            "vocabTags": [
              "matinee",
              "sound editor",
              "Q&A"
            ]
          },
          {
            "id": "b2-t3-q2",
            "num": 2,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What did Clara discover when she reviewed her streaming subscriptions?",
            "options": [
              "She needed to upgrade her cheapest plan to avoid adverts",
              "She was paying every month for services she barely touched",
              "Cancelling two apps immediately made her evenings dull"
            ],
            "answer": 1,
            "evidence": "three of the apps hadn't even been opened once—they were simply surviving on autopilot",
            "whyWrong": {
              "0": "Clara không hề nhắc đến việc nâng cấp gói không quảng cáo.",
              "2": "Cô chỉ lo sợ sẽ buồn chán trước khi tự kiểm tra sao kê thực tế."
            },
            "fixTip": "Hiểu thành ngữ 'surviving on autopilot' = tiếp tục gia hạn tự động dù không dùng tới.",
            "vocabTags": [
              "audit",
              "subscriptions",
              "autopilot"
            ]
          },
          {
            "id": "b2-t3-q3",
            "num": 3,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What is the current average attendance for the vintage 35mm screenings?",
            "options": [
              "240 people per screening",
              "110 people per screening",
              "300 people per screening"
            ],
            "answer": 0,
            "evidence": "This season's verified average has climbed to 240 ticket holders per screening",
            "whyWrong": {
              "1": "110 là lượng khách thưa thớt của năm ngoái.",
              "2": "300 mới là mục tiêu kỳ vọng của hội đồng quản trị."
            },
            "fixTip": "So khớp chính xác thì hiện tại hoàn thành 'has climbed to 240' với câu hỏi.",
            "vocabTags": [
              "vintage",
              "ticket holders",
              "celluloid"
            ]
          },
          {
            "id": "b2-t3-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Noah say young viewers regularly turn on English subtitles?",
            "options": [
              "Their parents encourage them to practise reading quickly",
              "Background sound effects are removed when captions appear",
              "Soft speech is hard to distinguish over loud action audio"
            ],
            "answer": 2,
            "evidence": "half the new dramas mix whispered dialogue right under booming explosions, so captions are the only way to catch every plot clue",
            "whyWrong": {
              "0": "Bố mẹ hai nhân vật chỉ nghĩ con cái nghe kém chứ không khuyến khích đọc nhanh.",
              "1": "Phụ đề không xóa tiếng động nền mà chỉ giúp đọc rõ lời thoại."
            },
            "fixTip": "Liên kết 'whispered dialogue right under booming explosions' với 'Soft speech ... loud action audio'.",
            "vocabTags": [
              "captions",
              "whispered dialogue",
              "plot clue"
            ]
          },
          {
            "id": "b2-t3-q5",
            "num": 5,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What are audience members forbidden from doing inside the heritage hall?",
            "options": [
              "Filming short clips of preview trailers on their phones",
              "Bringing quiet reusable bottles of drinking water",
              "Writing review notes on paper during the premiere"
            ],
            "answer": 0,
            "evidence": "recording even ten seconds of the preview trailers on a phone is strictly prohibited",
            "whyWrong": {
              "1": "Nước uống đóng chai êm không gây tiếng động được phép mang vào.",
              "2": "Nhà phê bình vẫn được ghi chép trên giấy bình thường."
            },
            "fixTip": "Nghe cụm cấm đoán mạnh 'strictly prohibited' để loại nhanh hai hành động được cho phép.",
            "vocabTags": [
              "strictly prohibited",
              "preview trailers",
              "premiere"
            ]
          },
          {
            "id": "b2-t3-q6",
            "num": 6,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How did Gareth feel when he saw how the streaming platform categorised his drama?",
            "options": [
              "Furious that viewers refused to watch scene three",
              "Amused by the algorithm's absurd misjudgement",
              "Relieved that his film looked like an action blockbuster"
            ],
            "answer": 1,
            "evidence": "Next minute I burst out laughing—their automated tagger had slotted my quiet, slow-paced family drama right inside 'Adrenaline Weekend Thrillers'",
            "whyWrong": {
              "0": "Ông không giận dữ về khán giả mà bật cười trước sự máy móc của thuật toán.",
              "2": "Thể loại hành động hoàn toàn lạc quẻ với bộ phim gia đình chậm rãi của ông."
            },
            "fixTip": "Chú ý phản ứng trực tiếp 'burst out laughing' để suy ra thái độ buồn cười trước lỗi tự động.",
            "vocabTags": [
              "automated tagger",
              "slow-paced",
              "slotted"
            ]
          },
          {
            "id": "b2-t3-q7",
            "num": 7,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do Jade and Owen agree is better about weekly episode releases?",
            "options": [
              "They make it cheaper to subscribe to multiple platforms",
              "They encourage viewers to finish dramas before Tuesday",
              "They keep stories memorable and build shared excitement"
            ],
            "answer": 2,
            "evidence": "you actually have time to dissect cliffhangers with friends at lunch and let characters linger in your head—dropping all eight at once steals half the anticipation",
            "whyWrong": {
              "0": "Cả hai không hề bàn đến giá gói thuê bao.",
              "1": "Thứ Ba là thời điểm Jade thấy cốt truyện xem dồn bị nhòa đi trong đầu."
            },
            "fixTip": "Gộp ý hai bên: xem dồn dễ quên, còn phát từng tuần giúp bàn luận và tăng sự hào hứng chờ đợi.",
            "vocabTags": [
              "dissect",
              "cliffhangers",
              "anticipation"
            ]
          },
          {
            "id": "b2-t3-q8",
            "num": 8,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What does Sonia blame most for unclear dialogue on home television sets?",
            "options": [
              "Rear-facing speakers built inside ultra-thin screens",
              "Modern film actors speaking far too quickly",
              "Composers using violins during quiet scenes"
            ],
            "answer": 0,
            "evidence": "the far bigger culprit in living rooms is hardware design: ultra-thin televisions fire tiny speakers backward straight into the wall",
            "whyWrong": {
              "1": "Việc diễn viên nói lí nhí chỉ là lý do khán giả thường đổ lỗi trên thư gửi về đài.",
              "2": "Nhạc sĩ phối nhạc không bị đổ lỗi dùng đàn vĩ cầm trong đoạn nghe."
            },
            "fixTip": "Đón bắt cụm 'the far bigger culprit' để vượt qua hai lời than phiền gây nhiễu ban đầu.",
            "vocabTags": [
              "culprit",
              "ultra-thin",
              "muddy echo"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion",
        "instructions": "You will hear Ben Caldwell, co-founder of an independent neighbourhood cinema, speaking about reopening a historic venue. For questions 9–18, complete the sentences with a word or short phrase.",
        "multiExtract": false,
        "formTitle": "Reviving an Independent Picturehouse",
        "script": [
          {
            "qId": "b2-t3-q9",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Good evening, folks, and thank you for squeezing into our foyer! Local blogs keep insisting this picturehouse started in 1952, though the municipal archives tell an older tale: the original single-screen hall threw open its velvet curtains back in 1938 as a family newsreel theatre."
          },
          {
            "qId": "b2-t3-q10",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "When we took over the dusty lease, everyone predicted only retirees would buy tickets. Our smartest early gamble turned out to be Friday-night double bills we called midnight classics, which packed the balcony with university film students week after week."
          },
          {
            "qId": "b2-t3-q11",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "We also drew a firm line on what plays before the main feature. Naturally, fellow indie directors can run trailers for upcoming festivals. What we firmly refuse to screen—even when sponsors wave tempting cheques—is paid commercials for banks, cars, or fast food."
          },
          {
            "qId": "b2-t3-q12",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Comfort mattered just as much as programming. The old theatre crammed 210 narrow seats into the stalls, leaving tall guests bruised by the armrest in front. We ripped out four cramped rows and settled on 145 plush armchairs with generous legroom."
          },
          {
            "qId": "b2-t3-q13",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "You might assume giant buckets of salted popcorn keep the lights on, right? Surprisingly, popcorn barely breaks even once we pay for organic kernels. Our single most profitable item at the lobby counter is actually freshly ground coffee roasted two streets away."
          },
          {
            "qId": "b2-t3-q14",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "People often ask how we compete with ninety-inch home projectors. The honest truth is we aren't selling screen pixels at all. Audiences gladly pay for a night out because they crave a genuine feeling of community—laughing or gasping alongside two hundred neighbours in the dark."
          },
          {
            "qId": "b2-t3-q15",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Accessibility sits right at the heart of our weekly timetable too. Every single Tuesday matinee now plays with open subtitles across the screen, ensuring deaf visitors, older regulars, and language learners can enjoy new releases on equal footing."
          },
          {
            "qId": "b2-t3-q16",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "We keep house rules warm rather than bossy. Latecomers are escorted discreetly down the side aisle during trailers, and guests are gently reminded not to switch on glowing phones once the velvet curtain rises—nothing breaks a tense silence faster than a bright blue notification."
          },
          {
            "qId": "b2-t3-q17",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Looking at our annual report, our biggest surprise was the younger crowd. We budgeted for an eighteen percent uptick after launching under-twenty-five ticket bundles. Instead, youth memberships jumped by 42 percent in less than ten months."
          },
          {
            "qId": "b2-t3-q18",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Streaming platforms aren't vanishing, nor should they—they're wonderful libraries. Still, independent cinemas endure because no recommendation engine can replicate real human curiosity when a passionate projectionist introduces a daring debut film you'd never have clicked on alone."
          }
        ],
        "questions": [
          {
            "id": "b2-t3-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Municipal records confirm the historic picturehouse originally opened in ______ .",
            "hint": "Năm gồm 4 chữ số",
            "answer": "1938",
            "accept": [
              "1938",
              "nineteen thirty-eight"
            ],
            "evidence": "the original single-screen hall threw open its velvet curtains back in 1938",
            "whyWrong": "Năm '1952' là thông tin sai trên các blog địa phương, không phải hồ sơ lưu trữ chính thức.",
            "fixTip": "Nghe liên từ phản bác 'though the municipal archives tell an older tale' để chốt đúng năm.",
            "vocabTags": [
              "municipal archives",
              "picturehouse",
              "newsreel"
            ]
          },
          {
            "id": "b2-t3-q10",
            "num": 10,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Friday-night programmes called ______ attracted large crowds of university students.",
            "hint": "Cụm 2 từ tiếng Anh số nhiều",
            "answer": "midnight classics",
            "accept": [
              "midnight classics"
            ],
            "evidence": "Friday-night double bills we called midnight classics, which packed the balcony with university film students",
            "whyWrong": "Cần chép chính xác tên chương trình 'midnight classics', không điền 'double bills'.",
            "fixTip": "Cụm 'we called' báo hiệu tên riêng của chuỗi suất chiếu cần điền ngay phía sau.",
            "vocabTags": [
              "double bills",
              "packed the balcony",
              "midnight classics"
            ]
          },
          {
            "id": "b2-t3-q11",
            "num": 11,
            "type": "gap",
            "skill": "negation",
            "prompt": "Unlike large chains, Ben's cinema refuses to screen paid ______ before feature films.",
            "hint": "1 danh từ số nhiều",
            "answer": "commercials",
            "accept": [
              "commercials"
            ],
            "evidence": "we firmly refuse to screen—even when sponsors wave tempting cheques—is paid commercials",
            "whyWrong": "Đừng ghi 'trailers' vì phim giới thiệu liên hoan phim độc lập vẫn được phép chiếu.",
            "fixTip": "Tách ý 'can run trailers' (được phép) khỏi mệnh đề phủ định 'firmly refuse to screen ... commercials'.",
            "vocabTags": [
              "paid commercials",
              "trailers",
              "sponsors"
            ]
          },
          {
            "id": "b2-t3-q12",
            "num": 12,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "After removing narrow rows for extra legroom, the theatre now seats ______ guests.",
            "hint": "Con số",
            "answer": "145",
            "accept": [
              "145",
              "one hundred and forty-five",
              "one hundred forty-five"
            ],
            "evidence": "We ripped out four cramped rows and settled on 145 plush armchairs with generous legroom",
            "whyWrong": "'210' là số ghế cũ chật chội trước khi cải tạo, còn 'four' là số hàng ghế đã tháo bỏ.",
            "fixTip": "Chú ý động từ 'settled on' chỉ số lượng ghế thực tế hiện nay.",
            "vocabTags": [
              "legroom",
              "plush armchairs",
              "cramped rows"
            ]
          },
          {
            "id": "b2-t3-q13",
            "num": 13,
            "type": "gap",
            "skill": "distractor",
            "prompt": "At the lobby counter, locally roasted ______ generates the highest profit.",
            "hint": "1 danh từ đồ uống",
            "answer": "coffee",
            "accept": [
              "coffee"
            ],
            "evidence": "Our single most profitable item at the lobby counter is actually freshly ground coffee",
            "whyWrong": "Bỏng ngô ('popcorn') chỉ là mồi bẫy quen thuộc vì người nói khẳng định nó gần như hòa vốn.",
            "fixTip": "Bắt cụm đảo ý 'Surprisingly... actually' để điền đúng món sinh lời nhất.",
            "vocabTags": [
              "breaks even",
              "freshly ground",
              "profitable"
            ]
          },
          {
            "id": "b2-t3-q14",
            "num": 14,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Ben believes audiences buy tickets mainly to experience a shared sense of ______ .",
            "hint": "1 danh từ trừu tượng",
            "answer": "community",
            "accept": [
              "community"
            ],
            "evidence": "they crave a genuine feeling of community—laughing or gasping alongside two hundred neighbours",
            "whyWrong": "Đừng ghi 'screen pixels' hay 'projectors' vì rạp không cạnh tranh bằng kích thước màn hình.",
            "fixTip": "Cấu trúc 'crave a genuine feeling of' khớp trực tiếp với 'experience a shared sense of'.",
            "vocabTags": [
              "crave",
              "community",
              "gasping"
            ]
          },
          {
            "id": "b2-t3-q15",
            "num": 15,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "All Tuesday matinees feature open ______ to help deaf and older visitors follow films.",
            "hint": "1 danh từ số nhiều",
            "answer": "subtitles",
            "accept": [
              "subtitles"
            ],
            "evidence": "Every single Tuesday matinee now plays with open subtitles across the screen",
            "whyWrong": "Đề bài đã có sẵn tính từ 'open' trước chỗ trống nên không lặp lại 'open subtitles'.",
            "fixTip": "Đọc kỹ từ đứng liền kề chỗ trống để giữ đúng dạng số nhiều 'subtitles'.",
            "vocabTags": [
              "open subtitles",
              "accessibility",
              "on equal footing"
            ]
          },
          {
            "id": "b2-t3-q16",
            "num": 16,
            "type": "gap",
            "skill": "negation",
            "prompt": "Once the curtain rises, audience members are asked not to light up their ______ .",
            "hint": "1 danh từ số nhiều",
            "answer": "phones",
            "accept": [
              "phones",
              "mobile phones"
            ],
            "evidence": "guests are gently reminded not to switch on glowing phones once the velvet curtain rises",
            "whyWrong": "Ghi 'phones' số nhiều theo ngữ pháp 'their ______', tránh ghi cụm 'bright blue notification' sai nghĩa.",
            "fixTip": "Động từ 'light up' trong đề tương ứng với 'switch on glowing' trong bài nghe.",
            "vocabTags": [
              "latecomers",
              "side aisle",
              "glowing phones"
            ]
          },
          {
            "id": "b2-t3-q17",
            "num": 17,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Youth memberships increased by ______ percent after discounted ticket bundles launched.",
            "hint": "Con số (không lặp %)",
            "answer": "42",
            "accept": [
              "42",
              "forty-two",
              "42%"
            ],
            "evidence": "youth memberships jumped by 42 percent in less than ten months",
            "whyWrong": "Dễ ghi nhầm dự toán ngân sách 'eighteen' hoặc độ tuổi 'twenty-five' hay 'ten months'.",
            "fixTip": "Đợi cụm 'Instead, youth memberships jumped by' để lấy số tăng trưởng thực tế.",
            "vocabTags": [
              "youth memberships",
              "ticket bundles",
              "uptick"
            ]
          },
          {
            "id": "b2-t3-q18",
            "num": 18,
            "type": "gap",
            "skill": "inference",
            "prompt": "Ben insists streaming algorithms cannot imitate authentic human ______ for daring films.",
            "hint": "1 danh từ trừu tượng",
            "answer": "curiosity",
            "accept": [
              "curiosity"
            ],
            "evidence": "no recommendation engine can replicate real human curiosity",
            "whyWrong": "Tránh chép nhầm 'recommendation engine' (từ đồng nghĩa với thuật toán) hay 'libraries'.",
            "fixTip": "Cặp từ đồng nghĩa: 'cannot imitate authentic' = 'no ... can replicate real'.",
            "vocabTags": [
              "recommendation engine",
              "replicate",
              "curiosity"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3 — Multiple Matching",
        "instructions": "You will hear five short extracts in which people talk about how streaming services changed their film-watching habits. For questions 19–23, choose from the list (A–H) what each speaker says. Use the letters only once. There are three extra letters which you do not need to use.",
        "multiExtract": true,
        "matchingHeading": "How streaming changed film-watching habits (A–H)",
        "options": [
          {
            "key": "A",
            "text": "Spending half an hour scrolling menus often puts me off watching anything."
          },
          {
            "key": "B",
            "text": "Classic foreign directors are far easier to discover than they used to be."
          },
          {
            "key": "C",
            "text": "Lower monthly fees convinced me to cancel my local theatre membership."
          },
          {
            "key": "D",
            "text": "Rewatching old favourites on a tablet helps me unwind during long flights."
          },
          {
            "key": "E",
            "text": "Spoilers shared online ruined several series before I reached the finale."
          },
          {
            "key": "F",
            "text": "Watching a full season in one sitting left me forgetting the plot by Monday."
          },
          {
            "key": "G",
            "text": "Going back to a small independent cinema revived my joy in film as an event."
          },
          {
            "key": "H",
            "text": "Automatic next-episode countdowns helped me stick to a strict bedtime."
          }
        ],
        "script": [
          {
            "qId": "b2-t3-q19",
            "extractGroup": "s1",
            "speaker": "Speaker 1",
            "voice": "female_uk",
            "text": "People grumble about losing DVD rental shops, and I do miss chatting to the clerk sometimes. Still, when I was at college, hunting down restored Japanese or Polish masterpieces from the sixties meant ordering pricey imports and waiting three weeks. Nowadays a single curated streaming channel hands me half a dozen landmark directors at the tap of a button, complete with crisp transfers and director essays."
          },
          {
            "qId": "b2-t3-q20",
            "extractGroup": "s2",
            "speaker": "Speaker 2",
            "voice": "male_au",
            "text": "On paper, having ten thousand titles at your fingertips sounds like paradise. In reality, Friday nights at our house have turned into an endurance test. We click sideways past endless thumbnails, watch four mismatched trailers, debate until ten past nine, and finally feel so worn out by decision fatigue that we switch the television off and read a chapter of a novel instead."
          },
          {
            "qId": "b2-t3-q21",
            "extractGroup": "s3",
            "speaker": "Speaker 3",
            "voice": "female_us",
            "text": "I'm terrible around those tiny five-second autoplay countdowns—they definitely don't help me turn in early! Last month I devoured an entire eight-hour crime drama on a rainy Sunday instead of spacing it out. Oddly enough, I didn't enjoy it half as much as I expected: when my sister asked who the suspect was over coffee on Monday morning, half the subplots had already evaporated from my memory."
          },
          {
            "qId": "b2-t3-q22",
            "extractGroup": "s4",
            "speaker": "Speaker 4",
            "voice": "male_uk",
            "text": "I fly to Zurich and Singapore every couple of months for audits, and spoilers on social media don't really bother me because I rarely chase trending thrillers anyway. What I genuinely appreciate about downloads on my tablet is familiarity. I queue up three comforting comedies I've seen ten times before; the tiny screen disappears, cabin noise fades out, and I arrive rested instead of wired."
          },
          {
            "qId": "b2-t3-q23",
            "extractGroup": "s5",
            "speaker": "Speaker 5",
            "voice": "female_au",
            "text": "For years I kept my streaming logins running out of habit while rarely bothering to leave the flat on chilly evenings—even though I still kept my annual cinema card active. Then last autumn a friend dragged me down to a tiny one-screen picturehouse for a rainy matinee. Putting my phone inside my coat, smelling real butter, and sharing complete silence with strangers reminded me why movies used to feel genuinely special."
          }
        ],
        "questions": [
          {
            "id": "b2-t3-q19",
            "num": 19,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Speaker 1 — Discovering world cinema",
            "answer": "B",
            "evidence": "a single curated streaming channel hands me half a dozen landmark directors at the tap of a button",
            "whyWrong": "Không chọn D hay G vì người nói không bàn đến chuyến bay dài hay quay lại rạp nhỏ.",
            "fixTip": "Kết nối 'restored Japanese or Polish masterpieces ... landmark directors' với 'Classic foreign directors' (B).",
            "vocabTags": [
              "curated",
              "landmark directors",
              "imports"
            ]
          },
          {
            "id": "b2-t3-q20",
            "num": 20,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Speaker 2 — Choosing what to watch",
            "answer": "A",
            "evidence": "feel so worn out by decision fatigue that we switch the television off and read a chapter of a novel instead",
            "whyWrong": "Không có chi tiết nào về tiết kiệm phí hàng tháng (C) hay quên tình tiết (F).",
            "fixTip": "Cụm 'endurance test ... decision fatigue ... switch the television off' diễn đạt lại chính xác phương án A.",
            "vocabTags": [
              "thumbnails",
              "decision fatigue",
              "endurance test"
            ]
          },
          {
            "id": "b2-t3-q21",
            "num": 21,
            "type": "matching",
            "skill": "negation",
            "prompt": "Speaker 3 — Binge-watching a series",
            "answer": "F",
            "evidence": "when my sister asked who the suspect was over coffee on Monday morning, half the subplots had already evaporated from my memory",
            "whyWrong": "H là bẫy đảo nghĩa trực tiếp vì cô nói rõ đếm ngược tự động 'definitely don't help me turn in early'.",
            "fixTip": "Bắt nhanh từ 'subplots had already evaporated' = quên mất cốt truyện vào thứ Hai (F).",
            "vocabTags": [
              "autoplay countdowns",
              "subplots",
              "evaporated"
            ]
          },
          {
            "id": "b2-t3-q22",
            "num": 22,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Speaker 4 — Watching while travelling",
            "answer": "D",
            "evidence": "queue up three comforting comedies I've seen ten times before; the tiny screen disappears, cabin noise fades out, and I arrive rested instead of wired",
            "whyWrong": "E là bẫy trực tiếp vì người nói khẳng định 'spoilers on social media don't really bother me'.",
            "fixTip": "Nối 'comforting comedies I've seen ten times' + 'rested' trên chuyến bay với 'old favourites ... unwind' (D).",
            "vocabTags": [
              "queue up",
              "familiarity",
              "wired"
            ]
          },
          {
            "id": "b2-t3-q23",
            "num": 23,
            "type": "matching",
            "skill": "inference",
            "prompt": "Speaker 5 — Returning to the cinema",
            "answer": "G",
            "evidence": "Putting my phone inside my coat, smelling real butter, and sharing complete silence with strangers reminded me why movies used to feel genuinely special",
            "whyWrong": "C là bẫy phủ định vì cô vẫn giữ thẻ hội viên rạp chiếu phim hàng năm chứ không hủy.",
            "fixTip": "Suy luận từ cụm 'reminded me why movies used to feel genuinely special' sang ý G (hồi sinh niềm vui điện ảnh).",
            "vocabTags": [
              "dragged me down",
              "annual card",
              "picturehouse"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Interview",
        "instructions": "You will hear an interview with film distributor Tomas Grant about the changing relationship between streaming services and independent cinemas. For questions 24–30, choose the best answer (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "b2-t3-q24",
            "speaker": "Host",
            "voice": "female_us",
            "text": "Today I'm joined by Tomas Grant, head of Harbour Films, an independent distributor. Tomas, you spent twelve years buying scripts for a huge Hollywood studio before quitting to champion tiny festival releases. Were you just tired of working in Los Angeles?"
          },
          {
            "qId": "b2-t3-q24",
            "speaker": "Tomas",
            "voice": "male_uk",
            "text": "Oh, I adored LA—great tacos and lovely colleagues! What wore me down was watching risk evaporate inside boardrooms. Every pitch had to resemble three films that had already earned hundreds of millions overseas. When a quietly brilliant debut script got shelved solely because it lacked a sequel franchise, I knew I needed to back originals before they disappeared."
          },
          {
            "qId": "b2-t3-q25",
            "speaker": "Host",
            "voice": "female_us",
            "text": "Last year you experimented with shrinking the theatrical cinema window down to just thirty days before putting a film on streaming. What gave you the biggest headache?"
          },
          {
            "qId": "b2-t3-q25",
            "speaker": "Tomas",
            "voice": "male_uk",
            "text": "Surprisingly, audiences adapted without blinking, and our digital partners paid promptly. The real friction came from regional cinema programmers. Independent owners rely on slow word-of-mouth to fill seats in weeks four and five; pulling a movie right when local buzz starts building felt like yanking the rug from beneath their ticket desks."
          },
          {
            "qId": "b2-t3-q26",
            "speaker": "Host",
            "voice": "female_us",
            "text": "By contrast, your coastal drama Saltwater Letters kept playing exclusively in theatres all autumn. How wide did that release eventually grow?"
          },
          {
            "qId": "b2-t3-q26",
            "speaker": "Tomas",
            "voice": "male_uk",
            "text": "We opened cautiously on just twelve screens in September, quietly praying we might earn thirty-five by November. Instead, teachers and local book clubs kept talking it up until fifty-eight regional cinemas booked it—a figure that completely rescued the director's production budget."
          },
          {
            "qId": "b2-t3-q27",
            "speaker": "Host",
            "voice": "female_us",
            "text": "Still, plenty of debut filmmakers sign happily with major streamers. Is there something you feel those platforms genuinely still fail to offer newcomers?"
          },
          {
            "qId": "b2-t3-q27",
            "speaker": "Tomas",
            "voice": "male_uk",
            "text": "Money upfront is undeniable—streamers pay bills swiftly and reach dozens of countries overnight. What they rarely provide, though, is patient cultural publicity. A film slips silently onto row four of a carousel grid on Friday, and unless it explodes inside seventy-two hours, it vanishes into the catalogue with zero reviews or press interviews to build a director's name."
          },
          {
            "qId": "b2-t3-q28",
            "speaker": "Host",
            "voice": "female_us",
            "text": "Streamers counter that viewer-completion data tells them honestly what audiences want, free of critics' snobbery. Do you buy that argument?"
          },
          {
            "qId": "b2-t3-q28",
            "speaker": "Tomas",
            "voice": "male_uk",
            "text": "Completion metrics measure whether people kept watching while folding laundry, Diana—not whether a story stayed with them five years later. If cinema had only ever green-lit safe scripts that hook distracted viewers in the first ninety seconds, half the classics taught in film schools today would never have been funded."
          },
          {
            "qId": "b2-t3-q29",
            "speaker": "Host",
            "voice": "female_us",
            "text": "You've urged small picturehouses to team up with independent bookshops and secondary schools. Why does that partnership work so well?"
          },
          {
            "qId": "b2-t3-q29",
            "speaker": "Tomas",
            "voice": "male_uk",
            "text": "Because tiny distributors can't afford bus-stop billboards across every town. Hosting a post-screening chat with an author or lending a study pack to a media teacher turns a solitary night at the movies into a neighbourhood conversation—and brings in curious families who had stopped checking cinema listings altogether."
          },
          {
            "qId": "b2-t3-q30",
            "speaker": "Host",
            "voice": "female_us",
            "text": "Wrapping up, Tomas—how optimistic are you about mid-budget independent films surviving the next five years?"
          },
          {
            "qId": "b2-t3-q30",
            "speaker": "Tomas",
            "voice": "male_uk",
            "text": "Cautiously hopeful, honestly. Giant superhero slates are starting to look exhausted, and audiences are visibly hungry for grounded human stories under two hours long. Financing will stay brutally tight, make no mistake, yet smart pairings—six weeks in welcoming theatres followed by thoughtful streaming—can keep original cinema alive."
          }
        ],
        "questions": [
          {
            "id": "b2-t3-q24",
            "num": 24,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why did Tomas resign from his acquisitions job at a major Hollywood studio?",
            "options": [
              "He grew tired of commuting around Los Angeles",
              "He disagreed with his studio colleagues on marketing budgets",
              "He felt executives refused to take creative risks on original stories"
            ],
            "answer": 2,
            "evidence": "Every pitch had to resemble three films that had already earned hundreds of millions overseas. When a quietly brilliant debut script got shelved solely because it lacked a sequel franchise",
            "whyWrong": {
              "0": "Tomas khẳng định ông rất thích sống ở Los Angeles ('I adored LA').",
              "1": "Ông khen đồng nghiệp dễ mến chứ không bất đồng về ngân sách quảng bá."
            },
            "fixTip": "Tìm mệnh đề 'What wore me down was...' để bắt lý do cốt lõi khiến nhân vật nghỉ việc.",
            "vocabTags": [
              "got shelved",
              "sequel franchise",
              "originals"
            ]
          },
          {
            "id": "b2-t3-q25",
            "num": 25,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What caused the main problem during Tomas's thirty-day theatrical window trial?",
            "options": [
              "Small cinema owners lost potential late-run ticket sales from word-of-mouth",
              "Audiences complained loudly about having to wait a month to stream",
              "Streaming partners delayed paying the agreed licensing fees"
            ],
            "answer": 0,
            "evidence": "Independent owners rely on slow word-of-mouth to fill seats in weeks four and five; pulling a movie right when local buzz starts building felt like yanking the rug",
            "whyWrong": {
              "1": "Khán giả thích nghi rất nhanh mà không phản đối.",
              "2": "Đối tác phát trực tuyến thanh toán đúng hạn ('paid promptly')."
            },
            "fixTip": "Bỏ qua hai chi tiết trôi chảy ban đầu để bám cụm 'The real friction came from...'.",
            "vocabTags": [
              "theatrical window",
              "word-of-mouth",
              "yanking the rug"
            ]
          },
          {
            "id": "b2-t3-q26",
            "num": 26,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many regional cinemas eventually showed Saltwater Letters?",
            "options": [
              "Twelve screens",
              "Fifty-eight screens",
              "Thirty-five screens"
            ],
            "answer": 1,
            "evidence": "fifty-eight regional cinemas booked it—a figure that completely rescued the director's production budget",
            "whyWrong": {
              "0": "12 là số phòng chiếu mở màn hồi tháng Chín.",
              "2": "35 chỉ là mức kỳ vọng ban đầu cho tháng Mười Một."
            },
            "fixTip": "Theo dõi đường tăng trưởng ba con số: mở màn (12) -> hy vọng (35) -> thực tế đạt được (58).",
            "vocabTags": [
              "production budget",
              "cautiously",
              "regional cinemas"
            ]
          },
          {
            "id": "b2-t3-q27",
            "num": 27,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Tomas say major streaming platforms still fail to give debut directors?",
            "options": [
              "Immediate international access across dozens of territories",
              "Reliable upfront financing to settle production bills",
              "Sustained press publicity and reviews to build a lasting reputation"
            ],
            "answer": 2,
            "evidence": "vanishes into the catalogue with zero reviews or press interviews to build a director's name",
            "whyWrong": {
              "0": "Khả năng tiếp cận hàng chục quốc gia qua đêm là ưu điểm Tomas công nhận.",
              "1": "Trả tiền trước nhanh chóng cũng là điểm mạnh rõ rệt của các nền tảng lớn."
            },
            "fixTip": "Chú ý cấu trúc đảo 'What they rarely provide, though' để tách điểm thiếu sót khỏi ưu điểm.",
            "vocabTags": [
              "upfront",
              "cultural publicity",
              "catalogue"
            ]
          },
          {
            "id": "b2-t3-q28",
            "num": 28,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Tomas's view of relying on viewer-completion metrics to choose scripts?",
            "options": [
              "They favour instantly catchy formulas over films with lasting artistic impact",
              "They prove critics have become unnecessary to modern filmmaking",
              "They guarantee safer profits for every debut director in film school"
            ],
            "answer": 0,
            "evidence": "Completion metrics measure whether people kept watching while folding laundry, Diana—not whether a story stayed with them five years later",
            "whyWrong": {
              "1": "Tomas không hề ủng hộ quan điểm bỏ qua giới phê bình.",
              "2": "Ông nói ngược lại rằng nhiều kiệt tác điện ảnh sẽ không được cấp vốn nếu chạy theo chỉ số đó."
            },
            "fixTip": "Nắm ý mỉa mai 'folding laundry' đối lập với 'stayed with them five years later'.",
            "vocabTags": [
              "completion metrics",
              "green-lit",
              "distracted viewers"
            ]
          },
          {
            "id": "b2-t3-q29",
            "num": 29,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Tomas recommend partnering with local bookshops and schools?",
            "options": [
              "To fund expensive outdoor billboard campaigns in city centres",
              "To generate grassroots word-of-mouth among audiences who rarely check listings",
              "To replace independent film distributors with media teachers"
            ],
            "answer": 1,
            "evidence": "turns a solitary night at the movies into a neighbourhood conversation—and brings in curious families who had stopped checking cinema listings",
            "whyWrong": {
              "0": "Các nhà phát hành nhỏ không đủ tiền thuê biển quảng cáo trạm xe buýt.",
              "2": "Giáo viên chỉ nhận tài liệu học tập chứ không thay thế nhà phát hành."
            },
            "fixTip": "Đối chiếu 'neighbourhood conversation' với 'grassroots word-of-mouth'.",
            "vocabTags": [
              "billboards",
              "solitary",
              "study pack"
            ]
          },
          {
            "id": "b2-t3-q30",
            "num": 30,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Tomas imply about the outlook for mid-budget independent films?",
            "options": [
              "They will soon out-earn superhero blockbusters without financial pressure",
              "They can only survive if cinemas ban all streaming releases permanently",
              "Funding will remain tough, yet combining cinema runs with streaming offers a viable future"
            ],
            "answer": 2,
            "evidence": "Financing will stay brutally tight, make no mistake, yet smart pairings—six weeks in welcoming theatres followed by thoughtful streaming—can keep original cinema alive",
            "whyWrong": {
              "0": "Ông nhấn mạnh nguồn vốn vẫn cực kỳ eo hẹp chứ không vượt doanh thu bom tấn siêu anh hùng.",
              "1": "Ông đề xuất kết hợp thông minh hai kênh chứ không cấm phát trực tuyến."
            },
            "fixTip": "Cân bằng cả hai vế thực tế ('brutally tight') và hy vọng ('smart pairings ... alive') để bắt đúng hàm ý.",
            "vocabTags": [
              "brutally tight",
              "grounded",
              "viable"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "b2-t4",
    "level": "B2",
    "index": 4,
    "free": false,
    "durationMin": 40,
    "title": "Sustainable Tourism & Island Conservation",
    "topic": "Environment & Travel",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Multiple Choice Extracts",
        "instructions": "You will hear people talking in eight different situations connected with island travel and conservation. For questions 1–8, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "b2-t4-q1",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Did the resort council finally invest in that offshore desalination unit you priced up in spring?"
          },
          {
            "qId": "b2-t4-q1",
            "speaker": "Devon",
            "voice": "male_au",
            "text": "We came close, honestly, right until the energy audit showed how heavily the pumps would spike our generator bill. Putting linen-reuse cards in the rooms trimmed laundry demand a little, sure."
          },
          {
            "qId": "b2-t4-q1",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "So how did you actually get summer water usage down before peak season?"
          },
          {
            "qId": "b2-t4-q1",
            "speaker": "Devon",
            "voice": "male_au",
            "text": "What made the decisive dent was piping treated greywater from guest showers straight out to irrigate the courtyard palms and vegetable beds, paired with simple rooftop cisterns for winter rain."
          },
          {
            "qId": "b2-t4-q2",
            "speaker": "Samira",
            "voice": "female_us",
            "text": "I can't believe you booked that mangrove kayak trip on your very last morning. Was it worth dragging yourself out of bed?"
          },
          {
            "qId": "b2-t4-q2",
            "speaker": "Jake",
            "voice": "male_uk",
            "text": "Totally, even though paddling back against the afternoon tide left my shoulders aching for hours. The water stays barely waist-deep inside the roots, so you spot darting reef fish straight through the hull."
          },
          {
            "qId": "b2-t4-q2",
            "speaker": "Samira",
            "voice": "female_us",
            "text": "Didn't the group feel rushed if you had to make the ferry?"
          },
          {
            "qId": "b2-t4-q2",
            "speaker": "Jake",
            "voice": "male_uk",
            "text": "Not at all. Our guide kept the pace remarkably unhurried, letting us drift quietly near a pair of dwarf seahorses instead of ticking off photo stops like most harbour tours."
          },
          {
            "qId": "b2-t4-q3",
            "speaker": "Harbour Announcer",
            "voice": "female_au",
            "text": "Good morning, passengers waiting for the eco-ferry to Heron Cay. Please note that a standard return fare remains eighteen pounds, and the peak morning crossing departs promptly at nine fifteen from Pier Three."
          },
          {
            "qId": "b2-t4-q3",
            "speaker": "Harbour Announcer",
            "voice": "female_au",
            "text": "To protect fragile dune nests, the island council has replaced last year's ceiling of four hundred daily visitors with a strict cap of two hundred and fifty day-trippers. Please keep your landing pass ready for inspection before boarding."
          },
          {
            "qId": "b2-t4-q4",
            "speaker": "Rohan",
            "voice": "male_us",
            "text": "Six months into the reef-safe sunscreen bylaw, how are the beach operators coping? I assumed half the tour groups would steer clear once their favourite brands were pulled."
          },
          {
            "qId": "b2-t4-q4",
            "speaker": "Talia",
            "voice": "female_uk",
            "text": "Actually, arrivals barely dipped, and the dive shops shifted to zinc-based tubes within a fortnight. Most hotel guests seem surprisingly glad to swap once they hear why chemical filters bleach young coral."
          },
          {
            "qId": "b2-t4-q4",
            "speaker": "Rohan",
            "voice": "male_us",
            "text": "So compliance across the whole shoreline is sorted then?"
          },
          {
            "qId": "b2-t4-q4",
            "speaker": "Talia",
            "voice": "female_uk",
            "text": "Not quite. The council still hasn't put any on-the-spot fines into effect around the quieter unstaffed coves, so people turning up by private yacht often slip straight past the rule."
          },
          {
            "qId": "b2-t4-q5",
            "speaker": "Podcaster",
            "voice": "female_us",
            "text": "If you're tempted by Solis House on the north headland, forget marble bathrooms and twenty-four-hour room service. Your solar fan hums softly at dusk, hot showers last four minutes, and dinner arrives whenever the fishing boat ties up."
          },
          {
            "qId": "b2-t4-q5",
            "speaker": "Podcaster",
            "voice": "female_us",
            "text": "Yet after three evenings sharing lantern-lit porches with the owners and waking solely to gull calls instead of traffic, I felt far more restored than in any five-star resort. Stripping back modern luxuries is precisely what draws you into genuine island life."
          },
          {
            "qId": "b2-t4-q6",
            "speaker": "Alicia",
            "voice": "female_au",
            "text": "Extending the airstrip would bring larger twin-engine charter planes straight from the mainland, which means sharper fuel emissions and louder evenings across the salt marsh."
          },
          {
            "qId": "b2-t4-q6",
            "speaker": "Mayor Brooks",
            "voice": "male_uk",
            "text": "I've read every line of your wildlife assessment, Alicia, and nobody cherishes the marsh more than I do. Still, try telling the family-run bakeries and boatmen in town that summer beds might sit half-empty because we capped runway length."
          },
          {
            "qId": "b2-t4-q6",
            "speaker": "Alicia",
            "voice": "female_au",
            "text": "Surely steady ferry links could carry overnight guests without tearing up the coastline?"
          },
          {
            "qId": "b2-t4-q6",
            "speaker": "Mayor Brooks",
            "voice": "male_uk",
            "text": "Easy to say in a planning meeting; much harder to defend when winter ferry bills arrive and voters start asking who turned away their August income."
          },
          {
            "qId": "b2-t4-q7",
            "speaker": "Keira",
            "voice": "female_uk",
            "text": "I brought heavy shears today expecting tangled fishing nets to eat up most of our morning along Pebble Bay."
          },
          {
            "qId": "b2-t4-q7",
            "speaker": "Tomas",
            "voice": "male_us",
            "text": "Normally you'd be spot on, and there were a few lengths of frayed nylon rope tucked beneath the pier. Oddly, Tuesday's gale completely changed the haul."
          },
          {
            "qId": "b2-t4-q7",
            "speaker": "Keira",
            "voice": "female_uk",
            "text": "Right, I saw the white drift stretching almost to the headland—it looks like snow from the path."
          },
          {
            "qId": "b2-t4-q7",
            "speaker": "Tomas",
            "voice": "male_us",
            "text": "Yeah, shattered polystyrene freight crates smashed open off a cargo barge. Picking those tiny white beads out of the kelp took three times longer than dragging up every net combined."
          },
          {
            "qId": "b2-t4-q8",
            "speaker": "Curator",
            "voice": "male_au",
            "text": "Our newly printed coastal heritage map links six historic lime kilns, two terraced orchards, and a cluster of inland village bakeries along shaded stone lanes."
          },
          {
            "qId": "b2-t4-q8",
            "speaker": "Curator",
            "voice": "male_au",
            "text": "By gently guiding walkers away from crumbling cliff-top shortcuts, the route slows soil loss while steering steady custom into family cafés even during the quieter shoulder months."
          }
        ],
        "questions": [
          {
            "id": "b2-t4-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which measure had the biggest effect on reducing water consumption at Devon's island resort?",
            "options": [
              "Installing an offshore desalination plant powered by solar panels",
              "Reusing treated shower water on the resort's gardens alongside rainwater tanks",
              "Replacing all bath towels with printed cards urging guests to wash clothes less"
            ],
            "answer": 1,
            "evidence": "What made the decisive dent was piping treated greywater from guest showers straight out to irrigate the courtyard palms and vegetable beds, paired with simple rooftop cisterns for winter rain.",
            "whyWrong": {
              "0": "Sai: phương án nhà máy khử mặn chỉ suýt được duyệt ('We came close') rồi bị hủy do chi phí điện máy phát quá cao.",
              "2": "Sai: thẻ tái sử dụng khăn chỉ giảm một chút nhu cầu giặt giũ ('trimmed laundry demand a little'), không phải biện pháp tạo tác động lớn nhất."
            },
            "fixTip": "Chú ý cụm 'What made the decisive dent was...' để phân biệt giải pháp cốt lõi với giải pháp suýt chọn hoặc chỉ hỗ trợ phụ.",
            "vocabTags": [
              "desalination",
              "greywater",
              "cisterns",
              "decisive dent"
            ]
          },
          {
            "id": "b2-t4-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What did Jake appreciate most about the guide on his mangrove kayak tour?",
            "options": [
              "The relaxed speed of the outing allowed plenty of quiet wildlife viewing",
              "The guide arranged a fast shortcut back so guests could avoid strong tides",
              "The tour stopped at every popular photo spot near the main harbour"
            ],
            "answer": 0,
            "evidence": "Our guide kept the pace remarkably unhurried, letting us drift quietly near a pair of dwarf seahorses instead of ticking off photo stops like most harbour tours.",
            "whyWrong": {
              "1": "Sai: Jake thực tế phải chèo ngược thủy triều buổi chiều đến mức mỏi vai, không có đường tắt nào né thủy triều.",
              "2": "Sai: người dẫn tour cố tình KHÔNG dừng liên tục chụp ảnh như các tour bến cảng thông thường."
            },
            "fixTip": "Bắt cụm đồng nghĩa: 'kept the pace remarkably unhurried' tương ứng với 'relaxed speed' và 'quiet wildlife viewing'.",
            "vocabTags": [
              "mangrove",
              "unhurried",
              "dwarf seahorses",
              "photo stops"
            ]
          },
          {
            "id": "b2-t4-q3",
            "num": 3,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What is the new daily limit on day-trippers allowed onto Heron Cay?",
            "options": [
              "Four hundred visitors",
              "Nine hundred and fifteen visitors",
              "Two hundred and fifty visitors"
            ],
            "answer": 2,
            "evidence": "the island council has replaced last year's ceiling of four hundred daily visitors with a strict cap of two hundred and fifty day-trippers.",
            "whyWrong": {
              "0": "Sai: 400 là mức trần cũ của năm ngoái đã bị thay thế ('last year's ceiling').",
              "1": "Sai: 'nine fifteen' là giờ khởi hành của chuyến phà buổi sáng (9:15), không phải số khách."
            },
            "fixTip": "Tách bạch con số cũ ('replaced last year's ceiling') và con số mới ('strict cap of...') để tránh bẫy nghe số.",
            "vocabTags": [
              "ceiling",
              "strict cap",
              "day-trippers",
              "landing pass"
            ]
          },
          {
            "id": "b2-t4-q4",
            "num": 4,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What aspect of the reef-safe sunscreen bylaw is still missing according to Talia?",
            "options": [
              "Dive shops refuse to stock mineral sunscreen alternatives",
              "Financial penalties are not yet being applied at remote beaches without staff",
              "Tourists stopped booking reef excursions once older brands were banned"
            ],
            "answer": 1,
            "evidence": "The council still hasn't put any on-the-spot fines into effect around the quieter unstaffed coves, so people turning up by private yacht often slip straight past the rule.",
            "whyWrong": {
              "0": "Sai: các cửa hàng lặn đã chuyển sang bán kem chống nắng gốc kẽm trong vòng hai tuần.",
              "2": "Sai: lượng khách hầu như không giảm ('arrivals barely dipped')."
            },
            "fixTip": "Nghe kỹ cấu trúc phủ định 'still hasn't put ... into effect' để xác định khâu chưa được thực thi.",
            "vocabTags": [
              "bylaw",
              "on-the-spot fines",
              "unstaffed coves",
              "compliance"
            ]
          },
          {
            "id": "b2-t4-q5",
            "num": 5,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What overall message does the travel podcaster convey about Solis House?",
            "options": [
              "Its lack of luxury comforts helps visitors feel closer to authentic island life",
              "Its high nightly price is difficult to justify because showers are rationed",
              "It only suits adventurous campers who dislike eating fresh local seafood"
            ],
            "answer": 0,
            "evidence": "Stripping back modern luxuries is precisely what draws you into genuine island life.",
            "whyWrong": {
              "1": "Sai: người nói không chê đắt mà nhấn mạnh họ thấy được hồi phục tinh thần hơn cả resort năm sao.",
              "2": "Sai: khách vẫn ăn tối từ thuyền cá địa phương và ngủ phòng có quạt năng lượng mặt trời, không phải cắm trại."
            },
            "fixTip": "Tìm câu chốt ở cuối đoạn ('Stripping back modern luxuries is precisely what...') để nắm thái độ tổng thể.",
            "vocabTags": [
              "stripping back",
              "solar fan",
              "restored",
              "genuine island life"
            ]
          },
          {
            "id": "b2-t4-q6",
            "num": 6,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Mayor Brooks's reply suggest about his position on extending the island airstrip?",
            "options": [
              "He doubts the wildlife assessment contains any reliable scientific data",
              "He already plans to replace the summer ferry service entirely with flights",
              "He worries blocking bigger planes could harm local livelihoods and cost him political support"
            ],
            "answer": 2,
            "evidence": "much harder to defend when winter ferry bills arrive and voters start asking who turned away their August income.",
            "whyWrong": {
              "0": "Sai: ông khẳng định đã đọc kỹ báo cáo sinh thái và không phủ nhận độ tin cậy của tài liệu.",
              "1": "Sai: ông không hề tuyên bố bỏ phà; ông chỉ lo lắng về chi phí phà mùa đông và doanh thu mùa hè."
            },
            "fixTip": "Suy luận từ chi tiết 'voters start asking who turned away their August income' để thấy áp lực kinh tế và chính trị của thị trưởng.",
            "vocabTags": [
              "airstrip",
              "charter planes",
              "salt marsh",
              "August income"
            ]
          },
          {
            "id": "b2-t4-q7",
            "num": 7,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What created the most time-consuming clean-up problem along Pebble Bay after the storm?",
            "options": [
              "Heavy bundles of discarded fishing nets tied under the pier",
              "Broken pieces of polystyrene packaging washed ashore from a cargo vessel",
              "Wooden planks pulled loose during maintenance on the headland path"
            ],
            "answer": 1,
            "evidence": "shattered polystyrene freight crates smashed open off a cargo barge. Picking those tiny white beads out of the kelp took three times longer than dragging up every net combined.",
            "whyWrong": {
              "0": "Sai: lưới cá và dây nylon chỉ có một ít ('a few lengths') và mất ít công hơn gấp ba lần so với xốp vỡ.",
              "2": "Sai: đoạn thoại không nhắc đến ván gỗ sửa đường ven mũi đá."
            },
            "fixTip": "Khi nghe 'Normally you'd be spot on... Oddly, Tuesday's gale changed the haul', hãy sẵn sàng bỏ dự đoán ban đầu.",
            "vocabTags": [
              "frayed nylon",
              "polystyrene",
              "freight crates",
              "kelp"
            ]
          },
          {
            "id": "b2-t4-q8",
            "num": 8,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What dual benefit does the curator claim the new heritage trail provides?",
            "options": [
              "It reduces wear on coastal paths while bringing off-peak customers to village businesses",
              "It funds free ferry tickets for hikers who visit all six historic lime kilns",
              "It replaces inland farming routes with faster cycle tracks beside the sea"
            ],
            "answer": 0,
            "evidence": "the route slows soil loss while steering steady custom into family cafés even during the quieter shoulder months.",
            "whyWrong": {
              "1": "Sai: bản đồ không tài trợ vé phà miễn phí cho người đi bộ.",
              "2": "Sai: lộ trình dẫn người đi bộ vào các con ngõ đá nội địa chứ không xây đường xe đạp sát biển."
            },
            "fixTip": "Đối chiếu cách diễn đạt: 'slows soil loss' = giảm hao mòn lối đi ven biển, 'shoulder months' = mùa thấp điểm.",
            "vocabTags": [
              "lime kilns",
              "soil loss",
              "steady custom",
              "shoulder months"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion",
        "instructions": "You will hear a marine conservationist called Owen Gallagher giving a talk about a seabird restoration project on Bramble Island. For questions 9–18, complete the sentences with a word, number or short phrase.",
        "multiExtract": false,
        "formTitle": "Bramble Island Seabird & Coastal Restoration Project",
        "script": [
          {
            "qId": "b2-t4-q9",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Good evening, everyone, and thanks for turning out to hear the latest update from Bramble Island. People often assume our volunteer project kicked off back in 2016, when the university completed its initial feasibility study, but we didn't actually start practical fieldwork until 2018 once landing permits cleared."
          },
          {
            "qId": "b2-t4-q10",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "One immediate priority was cutting underwater noise and deck lights after dark. Although summer sunset rolls in around nine o'clock, our strict nightly boat curfew begins at 10:30, when all anchored craft must switch off floodlights and stay outside the buoy line."
          },
          {
            "qId": "b2-t4-q11",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Before restoration, the grassy cliff slopes where shearwaters dig their underground homes were badly trampled. Surprisingly, visitors weren't the prime culprit—nearly three-quarters of those collapsed burrows had been crushed by feral goats left behind from an abandoned nineteenth-century farm."
          },
          {
            "qId": "b2-t4-q12",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "We keep most coastal walking loops accessible almost all year round so islanders aren't locked out of their favourite views. The only stretch closed to foot traffic is the north headland, which stays off-limits throughout the breeding season to spare nervous fledglings from sudden footsteps."
          },
          {
            "qId": "b2-t4-q13",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Evening wildlife walks remain hugely popular with staying guests, and we've learned to manage light cleanly. Ordinary bright headlamps spook incoming adult birds and throw them off course, so rangers hand out red torches at the jetty before each dusk departure."
          },
          {
            "qId": "b2-t4-q14",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "On the east side, sandy tracks were widening every windy weekend as walkers dodged puddles. Our original engineering sketch showed a three-point-five-kilometre timber path, yet we eventually extended the raised wooden boardwalk to 4.2 kilometres so it could curve cleanly around young dune grasses."
          },
          {
            "qId": "b2-t4-q15",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Conservation never succeeds without the fishing fleet on board, so we negotiated a fair seasonal grant. Fishers don't receive any compensation for avoiding deep-water channels; the scheme pays out exclusively when skippers skip shallow reefs during peak fish-spawning weeks."
          },
          {
            "qId": "b2-t4-q16",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Building our solar-powered drinking-water refill station tested everyone's patience. A regional government grant fell through in April, and local crowdfunding only covered new mooring buoys, so the water station was finally funded through a ferry levy added to return tickets."
          },
          {
            "qId": "b2-t4-q17",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "I'm especially proud of our junior ranger club for island teenagers. Rather than memorising Latin names out of textbooks, participants wade out at low tide to examine healthy seagrass beds and check whether each plant's root system is anchoring the seabed silt tightly."
          },
          {
            "qId": "b2-t4-q18",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "If you ask me what visitors should take home from Bramble Island's comeback, it isn't a flashy slogan or a miraculous quick fix. After seven steady years listening to residents, skippers and biologists alike, the island really stands as a model of shared stewardship."
          }
        ],
        "questions": [
          {
            "id": "b2-t4-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Hands-on volunteer fieldwork on Bramble Island officially began in ______.",
            "hint": "Năm (4 chữ số)",
            "answer": "2018",
            "accept": [
              "2018",
              "twenty eighteen"
            ],
            "evidence": "we didn't actually start practical fieldwork until 2018 once landing permits cleared.",
            "whyWrong": "Không chọn 2016 vì đó chỉ là năm trường đại học hoàn tất khảo sát tính khả thi, chưa triển khai thực địa.",
            "fixTip": "Chú ý cụm tương phản 'People often assume... but we didn't actually start... until...' để chọn đúng mốc năm.",
            "vocabTags": [
              "feasibility study",
              "fieldwork",
              "landing permits"
            ]
          },
          {
            "id": "b2-t4-q10",
            "num": 10,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "A strict nightly curfew requiring boats to turn off floodlights starts at ______.",
            "hint": "Giờ (vd: 10:30)",
            "answer": "10:30",
            "accept": [
              "10:30",
              "10.30",
              "10:30 pm",
              "10:30 p.m.",
              "half past ten",
              "ten thirty"
            ],
            "evidence": "our strict nightly boat curfew begins at 10:30, when all anchored craft must switch off floodlights",
            "whyWrong": "Không ghi 9:00 vì đó là thời điểm hoàng hôn mùa hè, không phải giờ giới nghiêm tàu thuyền.",
            "fixTip": "Nghe kỹ từ khóa mục tiêu 'curfew' và tách nó khỏi mốc thời gian bối cảnh 'sunset' đi trước.",
            "vocabTags": [
              "curfew",
              "anchored craft",
              "floodlights",
              "buoy line"
            ]
          },
          {
            "id": "b2-t4-q11",
            "num": 11,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Most collapsed seabird burrows on the cliffs had been damaged by ______ left on the island long ago.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "feral goats",
            "accept": [
              "feral goats",
              "wild goats"
            ],
            "evidence": "nearly three-quarters of those collapsed burrows had been crushed by feral goats left behind from an abandoned nineteenth-century farm.",
            "whyWrong": "Không điền 'visitors' vì Owen bác bỏ du khách là thủ phạm chính ('visitors weren't the prime culprit').",
            "fixTip": "Tìm cụm danh từ chỉ loài vật đứng sau 'crushed by' và giữ nguyên dạng số nhiều trong bài nghe.",
            "vocabTags": [
              "shearwaters",
              "burrows",
              "prime culprit",
              "feral goats"
            ]
          },
          {
            "id": "b2-t4-q12",
            "num": 12,
            "type": "gap",
            "skill": "negation",
            "prompt": "The north headland path is closed to walkers only during the ______ to protect young chicks.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "breeding season",
            "accept": [
              "breeding season",
              "the breeding season",
              "nesting season"
            ],
            "evidence": "the north headland, which stays off-limits throughout the breeding season to spare nervous fledglings",
            "whyWrong": "Tránh hiểu nhầm cả hòn đảo bị đóng quanh năm; chỉ riêng mũi phía bắc bị hạn chế trong mùa sinh sản.",
            "fixTip": "Chú ý từ khóa phủ định 'off-limits' để xác định đúng khoảng thời gian lối đi bị cấm.",
            "vocabTags": [
              "off-limits",
              "breeding season",
              "fledglings"
            ]
          },
          {
            "id": "b2-t4-q13",
            "num": 13,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Rangers lend visitors ______ before evening walks instead of letting them use bright white headlamps.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "red torches",
            "accept": [
              "red torches",
              "red flashlights"
            ],
            "evidence": "so rangers hand out red torches at the jetty before each dusk departure.",
            "whyWrong": "Không ghi 'headlamps' hay 'bright headlamps' vì đèn đeo trán trắng làm chim trưởng thành hoảng sợ và bay lệch hướng.",
            "fixTip": "Từ 'hand out' đồng nghĩa với 'lend visitors' trong câu hỏi; điền đúng món đồ thay thế được phát ở bến tàu.",
            "vocabTags": [
              "headlamps",
              "spook",
              "red torches",
              "jetty"
            ]
          },
          {
            "id": "b2-t4-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "To avoid damaging dune plants, the raised wooden boardwalk was built to a final length of ______.",
            "hint": "Số đo khoảng cách (vd: 4.2 kilometres)",
            "answer": "4.2 kilometres",
            "accept": [
              "4.2 kilometres",
              "4.2 kilometers",
              "4.2 km",
              "4.2km",
              "four point two kilometres",
              "four point two kilometers"
            ],
            "evidence": "yet we eventually extended the raised wooden boardwalk to 4.2 kilometres so it could curve cleanly around young dune grasses.",
            "whyWrong": "Không điền 3.5 kilometres vì đó chỉ là bản phác thảo ban đầu ('original engineering sketch').",
            "fixTip": "Lắng nghe từ chuyển ý 'yet we eventually extended...' để chốt con số thi công cuối cùng kèm đơn vị.",
            "vocabTags": [
              "boardwalk",
              "engineering sketch",
              "dune grasses"
            ]
          },
          {
            "id": "b2-t4-q15",
            "num": 15,
            "type": "gap",
            "skill": "negation",
            "prompt": "Under the seasonal grant, fishers are paid specifically when they stay out of ______ during spawning weeks.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "shallow reefs",
            "accept": [
              "shallow reefs",
              "the shallow reefs"
            ],
            "evidence": "Fishers don't receive any compensation for avoiding deep-water channels; the scheme pays out exclusively when skippers skip shallow reefs",
            "whyWrong": "Không chọn 'deep-water channels' vì Owen phủ định rõ ngư dân không được trả tiền khi tránh luồng nước sâu.",
            "fixTip": "Cặp đối lập 'don't receive ... for X; ... exclusively when ... Y' chỉ thẳng đáp án đúng là Y.",
            "vocabTags": [
              "compensation",
              "deep-water channels",
              "shallow reefs",
              "spawning"
            ]
          },
          {
            "id": "b2-t4-q16",
            "num": 16,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Money for the island's solar drinking-water station ultimately came from a ______ on return boat fares.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "ferry levy",
            "accept": [
              "ferry levy",
              "a ferry levy",
              "boat levy"
            ],
            "evidence": "so the water station was finally funded through a ferry levy added to return tickets.",
            "whyWrong": "Tránh nhầm với 'government grant' (bị hủy vào tháng Tư) hoặc 'crowdfunding' (chỉ đủ mua phao neo mới).",
            "fixTip": "Đi theo chuỗi loại trừ 3 nguồn tiền và chốt lại nguồn gắn liền với 'finally funded through'.",
            "vocabTags": [
              "fell through",
              "crowdfunding",
              "mooring buoys",
              "ferry levy"
            ]
          },
          {
            "id": "b2-t4-q17",
            "num": 17,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Teenage rangers inspect each seagrass plant's ______ to confirm it is keeping the seabed stable.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "root system",
            "accept": [
              "root system",
              "roots"
            ],
            "evidence": "check whether each plant's root system is anchoring the seabed silt tightly.",
            "whyWrong": "Không điền 'Latin names' vì Owen nói rõ các em không học thuộc tên tiếng Latin từ sách giáo khoa.",
            "fixTip": "Chú ý diễn đạt lại: 'keeping the seabed stable' tương đương với 'anchoring the seabed silt tightly'.",
            "vocabTags": [
              "seagrass beds",
              "root system",
              "anchoring",
              "seabed silt"
            ]
          },
          {
            "id": "b2-t4-q18",
            "num": 18,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Owen sums up the island's recovery as an inspiring example of ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "shared stewardship",
            "accept": [
              "shared stewardship"
            ],
            "evidence": "the island really stands as a model of shared stewardship.",
            "whyWrong": "Không ghi 'flashy slogan' hay 'quick fix' vì diễn giả phủ định đó không phải điều ông muốn khách mang về.",
            "fixTip": "Trong bài độc thoại, câu kết thúc thường gói gọn thông điệp chính; nghe kỹ cụm danh từ sau 'a model of'.",
            "vocabTags": [
              "quick fix",
              "skippers",
              "shared stewardship"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3 — Multiple Matching",
        "instructions": "You will hear five short extracts in which people talk about working on eco-tourism projects on small islands. For questions 19–23, choose from the list (A–H) what each speaker says was their biggest challenge. Use each letter only once. There are three extra letters which you do not need to use.",
        "multiExtract": true,
        "matchingHeading": "Biggest challenge of working on an island eco-tourism project",
        "options": [
          {
            "key": "A",
            "text": "Dealing with unreliable ferry deliveries during rough winter weather"
          },
          {
            "key": "B",
            "text": "Earning the confidence of older residents who distrusted outside advisers"
          },
          {
            "key": "C",
            "text": "Stopping day-trippers from leaving single-use packaging on quiet beaches"
          },
          {
            "key": "D",
            "text": "Keeping qualified local staff once the peak summer booking rush ended"
          },
          {
            "key": "E",
            "text": "Reconciling wildlife protection rules with guests' expectations of comfort"
          },
          {
            "key": "F",
            "text": "Keeping solar power supply steady whenever visitor numbers peaked"
          },
          {
            "key": "G",
            "text": "Explaining to tourists why a popular swimming beach was temporarily shut"
          },
          {
            "key": "H",
            "text": "Finding affordable eco-friendly building materials instead of imported timber"
          }
        ],
        "script": [
          {
            "qId": "b2-t4-q19",
            "extractGroup": "s1",
            "speaker": "Speaker 1",
            "voice": "female_uk",
            "text": "People imagine coastal architecture is all about hunting down green timber or waiting for calm seas, though our freight arrived reasonably well. What genuinely nearly stalled our harbour boardwalk was the reception from older fishing families."
          },
          {
            "qId": "b2-t4-q19",
            "extractGroup": "s1",
            "speaker": "Speaker 1",
            "voice": "female_uk",
            "text": "Because previous consultants had rushed designs through without asking anyone, locals assumed I'd dictate where boats could tie up. Only after spending months drinking tea at parish meetings and genuinely revising the layout did suspicion turn into cooperation."
          },
          {
            "qId": "b2-t4-q20",
            "extractGroup": "s2",
            "speaker": "Speaker 2",
            "voice": "male_us",
            "text": "Our eco-lodge runs comfortably on battery walls and rainwater, so power cuts weren't actually the drama folks predict. The trickier test was managing travellers who paid premium rates yet arrived picturing chilled bedrooms and floodlit garden pathways at midnight."
          },
          {
            "qId": "b2-t4-q20",
            "extractGroup": "s2",
            "speaker": "Speaker 2",
            "voice": "male_us",
            "text": "Telling honeymooners they had to keep blinds drawn and balcony lamps off while turtles crawled up the cove felt awkward every single week—even though watching the hatchlings later usually won them over."
          },
          {
            "qId": "b2-t4-q21",
            "extractGroup": "s3",
            "speaker": "Speaker 3",
            "voice": "female_au",
            "text": "Setting up the reef dive hub was hectic, sure, and we still get the odd plastic wrapper washed onto the slipway. Power holds up fine too since we added extra roof panels."
          },
          {
            "qId": "b2-t4-q21",
            "extractGroup": "s3",
            "speaker": "Speaker 3",
            "voice": "female_au",
            "text": "No, our real headache hits every October. The island empties out overnight, and we simply can't offer enough off-season hours to hold onto certified instructors and deckhands, so half of them drift back to mainland cities before spring."
          },
          {
            "qId": "b2-t4-q22",
            "extractGroup": "s4",
            "speaker": "Speaker 4",
            "voice": "male_uk",
            "text": "Whenever I speak at conferences, colleagues ask how we battle litter on the dunes. Honestly, our day-trippers pack their own coffee cups out fairly conscientiously now."
          },
          {
            "qId": "b2-t4-q22",
            "extractGroup": "s4",
            "speaker": "Speaker 4",
            "voice": "male_uk",
            "text": "What tested every ounce of patience was standing at the rope fence across Sandy Spit after a boat ride—people who'd read travel blogs showing turquoise coves felt cheated when we kept the sandbar sealed off for nesting terns."
          },
          {
            "qId": "b2-t4-q23",
            "extractGroup": "s5",
            "speaker": "Speaker 5",
            "voice": "female_us",
            "text": "Opening a zero-waste café on an outer rock sounds romantic until November rolls in. Our menu leans on island growers, yet cold-storage items like oat milk, flour and spare espresso filters still cross the channel twice a week."
          },
          {
            "qId": "b2-t4-q23",
            "extractGroup": "s5",
            "speaker": "Speaker 5",
            "voice": "female_us",
            "text": "Whenever three-metre swells cancel the Tuesday freight boat for days on end, half my chalkboard specials vanish overnight and I spend mornings improvising with tinned beans and stubborn cheerfulness."
          }
        ],
        "questions": [
          {
            "id": "b2-t4-q19",
            "num": 19,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Speaker 1 — Coastal harbour architect",
            "answer": "B",
            "evidence": "What genuinely nearly stalled our harbour boardwalk was the reception from older fishing families.",
            "whyWrong": "Không chọn H (gỗ nhập khẩu) hay A (giao hàng tàu biển) vì người nói nhắc thoáng qua rằng nguồn hàng đến khá ổn; rào cản chính là sự hoài nghi của cư dân lớn tuổi với tư vấn bên ngoài.",
            "fixTip": "Tách phần 'People imagine...' (định kiến/bẫy) khỏi phần 'What genuinely nearly stalled...' (thách thức thật sự).",
            "vocabTags": [
              "parish meetings",
              "stalled",
              "consultants",
              "suspicion"
            ]
          },
          {
            "id": "b2-t4-q20",
            "num": 20,
            "type": "matching",
            "skill": "inference",
            "prompt": "Speaker 2 — Eco-lodge co-founder",
            "answer": "E",
            "evidence": "The trickier test was managing travellers who paid premium rates yet arrived picturing chilled bedrooms and floodlit garden pathways at midnight.",
            "whyWrong": "Không chọn F (năng lượng mặt trời) vì người nói khẳng định pin dự trữ chạy ổn và không phải nguồn rắc rối chính.",
            "fixTip": "Suy luận xung đột giữa giá phòng cao ('chilled bedrooms and floodlit pathways') với quy định tắt đèn bảo vệ rùa biển.",
            "vocabTags": [
              "battery walls",
              "premium rates",
              "floodlit",
              "hatchlings"
            ]
          },
          {
            "id": "b2-t4-q21",
            "num": 21,
            "type": "matching",
            "skill": "negation",
            "prompt": "Speaker 3 — Reef dive centre manager",
            "answer": "D",
            "evidence": "we simply can't offer enough off-season hours to hold onto certified instructors and deckhands",
            "whyWrong": "Không chọn C (rác nhựa) hay F (điện năng) vì cả hai đều được nhắc như chuyện nhỏ, ổn định.",
            "fixTip": "Chú ý câu chuyển 'No, our real headache hits every October' kết hợp phủ định 'can't offer enough off-season hours'.",
            "vocabTags": [
              "slipway",
              "off-season hours",
              "certified instructors",
              "deckhands"
            ]
          },
          {
            "id": "b2-t4-q22",
            "num": 22,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Speaker 4 — Island ranger coordinator",
            "answer": "G",
            "evidence": "people who'd read travel blogs showing turquoise coves felt cheated when we kept the sandbar sealed off for nesting terns.",
            "whyWrong": "Đừng chọn C (rác dùng một lần) vì người nói phủ định khéo: khách du lịch đã tự mang ly cà phê về rất ý thức.",
            "fixTip": "Cảnh giác bẫy nhắc tên vấn đề quen thuộc ('battle litter') ngay đầu đoạn để đánh lạc hướng khỏi 'sealed off for nesting terns'.",
            "vocabTags": [
              "conscientiously",
              "sandbar",
              "sealed off",
              "nesting terns"
            ]
          },
          {
            "id": "b2-t4-q23",
            "num": 23,
            "type": "matching",
            "skill": "inference",
            "prompt": "Speaker 5 — Zero-waste café owner",
            "answer": "A",
            "evidence": "Whenever three-metre swells cancel the Tuesday freight boat for days on end, half my chalkboard specials vanish overnight",
            "whyWrong": "Không chọn H (vật liệu xây dựng) hay C (rác bao bì); vấn đề của quán là chuỗi cung ứng phà bị đứt gãy do sóng lớn mùa đông.",
            "fixTip": "Nối 'three-metre swells cancel the Tuesday freight boat' với 'unreliable ferry deliveries during rough winter weather'.",
            "vocabTags": [
              "cold-storage",
              "swells",
              "freight boat",
              "improvising"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Radio Interview",
        "instructions": "You will hear an interview with Dr. Nadia Al-Mansoor, an island urban-ecology planner and tourism economist. For questions 24–30, choose the best answer (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "b2-t4-q24",
            "speaker": "Tom Whitaker",
            "voice": "male_uk",
            "text": "Joining me in the studio is Dr. Nadia Al-Mansoor, who advises Mediterranean and Pacific islands on sustainable tourism. Nadia, councils still celebrate record arrival figures every autumn—why do you think that scoreboard is outdated?"
          },
          {
            "qId": "b2-t4-q24",
            "speaker": "Nadia Al-Mansoor",
            "voice": "female_us",
            "text": "Because raw headcounts hide almost everything that matters to residents. Doubling cheap day-tripper numbers can leave harbour roads jammed and water tables drained while barely adding a penny to local wages. Smarter islands track how much revenue stays in island pockets and whether habitats recover each winter."
          },
          {
            "qId": "b2-t4-q25",
            "speaker": "Tom Whitaker",
            "voice": "male_uk",
            "text": "You've written quite critically about large all-inclusive coastal resorts too, haven't you—even though they employ hundreds of people?"
          },
          {
            "qId": "b2-t4-q25",
            "speaker": "Nadia Al-Mansoor",
            "voice": "female_us",
            "text": "They certainly provide seasonal jobs, and I wouldn't dismiss wages outright. Still, when guests sleep, dine and book excursions inside a single walled compound owned abroad, most of that bill flies straight back out to overseas headquarters—leaving the municipality to shoulder sewage, road wear and freshwater costs."
          },
          {
            "qId": "b2-t4-q26",
            "speaker": "Tom Whitaker",
            "voice": "male_uk",
            "text": "Some islands now charge a modest visitor sustainability pass. On your pilot island, does that actually raise meaningful money?"
          },
          {
            "qId": "b2-t4-q26",
            "speaker": "Nadia Al-Mansoor",
            "voice": "female_us",
            "text": "More than sceptics expected. About fifteen percent of last year's conservation budget came from regional grants, and twenty-five percent came from port-violation fines, while a full sixty percent was generated directly by that eight-pound visitor pass collected on ferry and flight bookings."
          },
          {
            "qId": "b2-t4-q27",
            "speaker": "Tom Whitaker",
            "voice": "male_uk",
            "text": "When your pilot council cut weekly cruise-ship berths by half, local café owners braced themselves for disaster. Did takings tumble?"
          },
          {
            "qId": "b2-t4-q27",
            "speaker": "Nadia Al-Mansoor",
            "voice": "female_us",
            "text": "That was the big surprise for the chamber of commerce. Total café and bakery revenue didn't drop off a cliff at all; in fact, spending per visitor climbed steeply once quieter streets attracted overnight hikers and cyclists who actually ordered two-course dinners instead of grabbing one ice cream."
          },
          {
            "qId": "b2-t4-q28",
            "speaker": "Tom Whitaker",
            "voice": "male_uk",
            "text": "You're also a strong fan of simple tide-and-trail mobile apps. Aren't tourists already glued to their screens enough on holiday?"
          },
          {
            "qId": "b2-t4-q28",
            "speaker": "Nadia Al-Mansoor",
            "voice": "female_us",
            "text": "Fair point, nobody wants people ignoring cliffs while staring at phones. Yet real-time trail counters do one brilliant job: they nudge walkers toward quieter inland loops before popular coastal viewpoints jam up with midday bottlenecks."
          },
          {
            "qId": "b2-t4-q29",
            "speaker": "Tom Whitaker",
            "voice": "male_uk",
            "text": "What about travel agencies stamping 'carbon-offset flight' badges onto island holiday packages? Isn't that moving in the right direction?"
          },
          {
            "qId": "b2-t4-q29",
            "speaker": "Nadia Al-Mansoor",
            "voice": "female_us",
            "text": "I'm glad aviation emissions are entering the conversation, of course. My hesitation is that paying a tiny tree-planting fee can hand travellers a comforting sense of permission to fly even more often, without genuinely trimming the pollution released on the journey itself."
          },
          {
            "qId": "b2-t4-q30",
            "speaker": "Tom Whitaker",
            "voice": "male_uk",
            "text": "Before we wrap up, if an island council tuned in today wanted to start reforming its tourism model next month, what would be your first piece of advice?"
          },
          {
            "qId": "b2-t4-q30",
            "speaker": "Nadia Al-Mansoor",
            "voice": "female_us",
            "text": "Skip the glossy hundred-page ten-year masterplan sitting on a shelf. Pick two practical, visible wins—say, shaded refill stations or timed trail shuttles—and design them around one table with ferry skippers, café owners and residents from day one."
          }
        ],
        "questions": [
          {
            "id": "b2-t4-q24",
            "num": 24,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why does Nadia argue that record tourist arrival figures are a misleading measure of success?",
            "options": [
              "They routinely leave out visitors who arrive privately by sailing yacht",
              "They encourage smaller islands to delay publishing winter ferry timetables",
              "They ignore local income retention and pressure placed on natural resources"
            ],
            "answer": 2,
            "evidence": "Smarter islands track how much revenue stays in island pockets and whether habitats recover each winter.",
            "whyWrong": {
              "0": "Sai: Nadia không chê cách thống kê thiếu du thuyền tư nhân mà chê việc chỉ đếm đầu người.",
              "1": "Sai: đoạn thoại không nhắc đến việc trì hoãn lịch phà mùa đông."
            },
            "fixTip": "Nghe phần tương phản giữa 'raw headcounts' và hai tiêu chí thay thế ('revenue stays in island pockets' và 'habitats recover').",
            "vocabTags": [
              "raw headcounts",
              "water tables",
              "habitats",
              "revenue"
            ]
          },
          {
            "id": "b2-t4-q25",
            "num": 25,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Nadia imply about the financial impact of foreign-owned all-inclusive resorts?",
            "options": [
              "Most profits leave the island while local authorities bear infrastructure expenses",
              "Local workers earn higher salaries there than in any family-run business",
              "Guests routinely venture outside the resort to book dinners with local fishers"
            ],
            "answer": 0,
            "evidence": "most of that bill flies straight back out to overseas headquarters—leaving the municipality to shoulder sewage, road wear and freshwater costs.",
            "whyWrong": {
              "1": "Sai: cô chỉ công nhận resort tạo việc làm thời vụ chứ không so sánh lương cao hơn doanh nghiệp gia đình.",
              "2": "Sai: ngược lại, khách ăn ngủ và đặt tour khép kín bên trong khuôn viên có tường bao."
            },
            "fixTip": "Hình ảnh ẩn dụ 'flies straight back out to overseas headquarters' cho thấy dòng tiền bị thất thoát khỏi kinh tế địa phương.",
            "vocabTags": [
              "all-inclusive",
              "walled compound",
              "overseas headquarters",
              "municipality"
            ]
          },
          {
            "id": "b2-t4-q26",
            "num": 26,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What share of the pilot island's annual conservation budget was raised by the visitor sustainability pass?",
            "options": [
              "Twenty-five percent",
              "Sixty percent",
              "Fifteen percent"
            ],
            "answer": 1,
            "evidence": "a full sixty percent was generated directly by that eight-pound visitor pass collected on ferry and flight bookings.",
            "whyWrong": {
              "0": "Sai: 25% đến từ tiền phạt vi phạm quy định cảng biển ('port-violation fines').",
              "2": "Sai: 15% đến từ các khoản trợ cấp vùng ('regional grants')."
            },
            "fixTip": "Khi người nói liệt kê liên tiếp 3 tỷ lệ phần trăm, hãy ghép ngay từng con số với tên nguồn thu đi sau.",
            "vocabTags": [
              "conservation budget",
              "port-violation fines",
              "sustainability pass"
            ]
          },
          {
            "id": "b2-t4-q27",
            "num": 27,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What happened to café and bakery earnings after cruise-ship berths were cut by half?",
            "options": [
              "Most family cafés shut permanently before the autumn cycling season",
              "Revenue collapsed sharply as day-trippers stayed away from the harbour",
              "Total revenue did not fall because overnight visitors spent more per person"
            ],
            "answer": 2,
            "evidence": "Total café and bakery revenue didn't drop off a cliff at all; in fact, spending per visitor climbed steeply once quieter streets attracted overnight hikers and cyclists",
            "whyWrong": {
              "0": "Sai: không có chi tiết tiệm cà phê nào đóng cửa vĩnh viễn.",
              "1": "Sai: cụm phủ định 'didn't drop off a cliff at all' bác bỏ hoàn toàn giả định sụt giảm doanh thu."
            },
            "fixTip": "Chú ý thành ngữ phủ định 'didn't drop off a cliff at all' và thông tin giải thích đi sau 'in fact'.",
            "vocabTags": [
              "cruise-ship berths",
              "chamber of commerce",
              "drop off a cliff",
              "spending per visitor"
            ]
          },
          {
            "id": "b2-t4-q28",
            "num": 28,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Nadia believe digital trail-counter apps are helpful despite encouraging phone use?",
            "options": [
              "They spread visitors across alternative paths before popular viewpoints get overcrowded",
              "They automatically fine tourists who wander onto steep coastal cliff edges",
              "They replace printed heritage maps in every island bakery and ferry office"
            ],
            "answer": 0,
            "evidence": "they nudge walkers toward quieter inland loops before popular coastal viewpoints jam up with midday bottlenecks.",
            "whyWrong": {
              "1": "Sai: ứng dụng không có chức năng tự động phạt người đi sát mép vách đá.",
              "2": "Sai: đoạn phỏng vấn không nhắc tới việc thay thế hoàn toàn bản đồ giấy."
            },
            "fixTip": "Nối nghĩa 'nudge walkers toward quieter inland loops' với 'spread visitors across alternative paths'.",
            "vocabTags": [
              "trail counters",
              "nudge",
              "inland loops",
              "bottlenecks"
            ]
          },
          {
            "id": "b2-t4-q29",
            "num": 29,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Nadia's underlying attitude toward 'carbon-offset flight' badges?",
            "options": [
              "She believes every flight badge eliminates aviation emissions completely",
              "She refuses to discuss aviation because ferries create far more pollution",
              "She feels they may ease travellers' guilt without meaningfully cutting real flight emissions"
            ],
            "answer": 2,
            "evidence": "paying a tiny tree-planting fee can hand travellers a comforting sense of permission to fly even more often, without genuinely trimming the pollution",
            "whyWrong": {
              "0": "Sai: cô nói rõ khoản phí nhỏ không thực sự cắt giảm ô nhiễm của chuyến bay.",
              "1": "Sai: cô thừa nhận vui khi khí thải hàng không được bàn tới, không hề né tránh chủ đề."
            },
            "fixTip": "Nghe sắc thái thận trọng qua 'My hesitation is...' và cụm 'comforting sense of permission' để đoán thái độ thật.",
            "vocabTags": [
              "carbon-offset",
              "hesitation",
              "tree-planting fee",
              "aviation emissions"
            ]
          },
          {
            "id": "b2-t4-q30",
            "num": 30,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What first step does Nadia recommend for island councils starting a sustainability reform?",
            "options": [
              "Commission an ambitious ten-year blueprint from international consultants",
              "Ban all private boats from entering the harbour until new surveys finish",
              "Launch a couple of visible practical improvements co-designed with local stakeholders"
            ],
            "answer": 2,
            "evidence": "Pick two practical, visible wins—say, shaded refill stations or timed trail shuttles—and design them around one table with ferry skippers, café owners and residents from day one.",
            "whyWrong": {
              "0": "Sai: Nadia khuyên bỏ qua kế hoạch mười năm dài cả trăm trang bóng bẩy ('Skip the glossy hundred-page ten-year masterplan').",
              "1": "Sai: cô không kêu gọi cấm tàu thuyền tư nhân vào cảng."
            },
            "fixTip": "Động từ mệnh lệnh 'Skip ... Pick ...' ở cuối buổi phỏng vấn giúp nhận diện ngay lời khuyên trọng tâm.",
            "vocabTags": [
              "masterplan",
              "visible wins",
              "timed trail shuttles",
              "refill stations"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "b2-t5",
    "level": "B2",
    "index": 5,
    "free": false,
    "durationMin": 40,
    "title": "Consumer Psychology & Digital Ads",
    "topic": "Society & Media",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Multiple Choice Extracts",
        "instructions": "You will hear people talking in eight different situations about advertising, online shopping and consumer habits. For questions 1–8, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "b2-t5-q1",
            "speaker": "Maya",
            "voice": "female_uk",
            "text": "So did you end up snapping up those white running shoes during last night's flash sale?"
          },
          {
            "qId": "b2-t5-q1",
            "speaker": "Leo",
            "voice": "male_us",
            "text": "Nearly. I got as far as typing in my postcode and hesitated over the express shipping fee. My laptop battery died mid-checkout, and when I reloaded the page twenty minutes later, that urgent red countdown clock had jumped straight back to fifty-nine minutes."
          },
          {
            "qId": "b2-t5-q1",
            "speaker": "Maya",
            "voice": "female_uk",
            "text": "No way—so the whole 'offer ends now' panic was fake?"
          },
          {
            "qId": "b2-t5-q1",
            "speaker": "Leo",
            "voice": "male_us",
            "text": "Pretty much. Spotting that reset killed the urge on the spot, so I emptied the basket and closed the tab."
          },
          {
            "qId": "b2-t5-q2",
            "speaker": "Nina",
            "voice": "female_au",
            "text": "Why do you think viewers keep ignoring our glossy television launch film for the new travel kettle?"
          },
          {
            "qId": "b2-t5-q2",
            "speaker": "Callum",
            "voice": "male_uk",
            "text": "Studio lighting makes everything look weirdly staged—like a fragrance commercial. Shoppers scroll right past perfection because they suspect half the scene is digitally polished."
          },
          {
            "qId": "b2-t5-q2",
            "speaker": "Nina",
            "voice": "female_au",
            "text": "Yet that shaky clip of an engineer boiling water on a cramped kitchen counter got triple the shares."
          },
          {
            "qId": "b2-t5-q2",
            "speaker": "Callum",
            "voice": "male_uk",
            "text": "Exactly. Casual unboxings and everyday backdrops reassure buyers about true size and build quality in a way slick studio ads rarely manage."
          },
          {
            "qId": "b2-t5-q3",
            "speaker": "Host",
            "voice": "male_au",
            "text": "New retail figures released this morning explain why so many baskets sit abandoned overnight. While nineteen percent of frustrated shoppers blame sluggish mobile loading pages, forty-two percent quit straight away over surprise delivery charges."
          },
          {
            "qId": "b2-t5-q3",
            "speaker": "Host",
            "voice": "male_au",
            "text": "Another twenty-eight percent drop out specifically because sites insist on creating a full member account instead of offering guest checkout—a remarkably simple hurdle that retailers still overlook."
          },
          {
            "qId": "b2-t5-q4",
            "speaker": "Dan",
            "voice": "male_uk",
            "text": "That's it—I'm unplugging the smart speaker tonight. Two minutes after we chatted about replacing the espresso grinder over breakfast, a grinder ad popped up across my phone feed."
          },
          {
            "qId": "b2-t5-q4",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Hold on, take a breath. Neither of us even mentioned a brand name out loud in the kitchen, did we? It wasn't eavesdropping on our conversation at all."
          },
          {
            "qId": "b2-t5-q4",
            "speaker": "Dan",
            "voice": "male_uk",
            "text": "Well, then how on earth did the ad network guess?"
          },
          {
            "qId": "b2-t5-q4",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Because I spent twenty minutes reading burr-grinder reviews on our shared home Wi-Fi tablet last night—and cookies did the rest."
          },
          {
            "qId": "b2-t5-q5",
            "speaker": "Psychologist",
            "voice": "female_uk",
            "text": "Shoppers love claiming they march into supermarkets purely with a neat paper list and ignore clever displays. Yet decades of eye-tracking studies paint a quieter story."
          },
          {
            "qId": "b2-t5-q5",
            "speaker": "Psychologist",
            "voice": "female_uk",
            "text": "You don't even need flashing red 'half-price' banners to nudge a basket fuller; simply positioning high-margin everyday goods right at eye level turns effortless convenience into spontaneous purchases."
          },
          {
            "qId": "b2-t5-q6",
            "speaker": "Zoe",
            "voice": "female_us",
            "text": "Did you catch Mila's latest night-cream video? She swears this serum completely cleared her skin during exams."
          },
          {
            "qId": "b2-t5-q6",
            "speaker": "Ethan",
            "voice": "male_au",
            "text": "Funny, though—she delivered the exact same catchphrase about 'hydrating overnight radiance' word for word as two beauty channels I watched yesterday. Even the bathroom angle looked identical."
          },
          {
            "qId": "b2-t5-q6",
            "speaker": "Zoe",
            "voice": "female_us",
            "text": "I suppose brands hand influencers talking points, don't they? Doesn't mean she hates the jar."
          },
          {
            "qId": "b2-t5-q6",
            "speaker": "Ethan",
            "voice": "male_au",
            "text": "Sure, maybe she owns it—yet reading a polished brief straight off a sponsor card hardly proves she switched her own routine out of genuine enthusiasm."
          },
          {
            "qId": "b2-t5-q7",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Our newsletter growth lead swore that switching the sign-up button from navy blue to bright orange would send subscriptions soaring."
          },
          {
            "qId": "b2-t5-q7",
            "speaker": "Owen",
            "voice": "male_us",
            "text": "Classic colour-psychology myth—did the split test back him up?"
          },
          {
            "qId": "b2-t5-q7",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Barely moved the needle by half a percent. What actually doubled completed sign-ups overnight was chopping the form down from five annoying fields to just first name and email."
          },
          {
            "qId": "b2-t5-q8",
            "speaker": "Reporter",
            "voice": "female_au",
            "text": "Starting next month, domestic travel and ticket platforms will no longer be permitted to use pre-ticked checkboxes for optional breakdown cover or seat insurance during payment."
          },
          {
            "qId": "b2-t5-q8",
            "speaker": "Reporter",
            "voice": "female_au",
            "text": "Watchdogs found thousands of hurried consumers were quietly billed for extras they had never consciously decided to purchase simply because they missed a tiny opt-out square."
          }
        ],
        "questions": [
          {
            "id": "b2-t5-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What finally made Leo abandon his purchase during the online flash sale?",
            "options": [
              "Noticing the supposedly urgent countdown timer reset when he reloaded the page",
              "Discovering his favourite white size was no longer available after delivery checks",
              "Realising express postage cost almost as much as the running shoes themselves"
            ],
            "answer": 0,
            "evidence": "Spotting that reset killed the urge on the spot, so I emptied the basket and closed the tab.",
            "whyWrong": {
              "1": "Sai: không hề có thông tin giày hết cỡ trắng trong đoạn thoại.",
              "2": "Sai: Leo có ngập ngừng về phí giao nhanh nhưng lý do chốt hạ khiến anh hủy giỏ hàng là thấy đồng hồ đếm ngược nhảy lại 59 phút."
            },
            "fixTip": "Tách nguyên nhân khiến do dự ('hesitated over...') khỏi yếu tố dập tắt ý định mua hàng ('killed the urge on the spot').",
            "vocabTags": [
              "flash sale",
              "countdown clock",
              "killed the urge",
              "emptied the basket"
            ]
          },
          {
            "id": "b2-t5-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "According to Callum, why do informal unboxing clips outperform polished studio commercials?",
            "options": [
              "They imitate luxury fragrance lighting to attract younger mobile viewers",
              "They hide minor product flaws more effectively than wide studio cameras",
              "They help shoppers feel confident about an item's real proportions and sturdiness"
            ],
            "answer": 2,
            "evidence": "Casual unboxings and everyday backdrops reassure buyers about true size and build quality in a way slick studio ads rarely manage.",
            "whyWrong": {
              "0": "Sai: Callum phê bình ánh sáng studio kiểu quảng cáo nước hoa làm người xem lướt qua.",
              "1": "Sai: clip quay thật tạo cảm giác chân thực về kích cỡ và độ bền, không phải để che khuyết điểm."
            },
            "fixTip": "Ghép cặp diễn đạt lại: 'true size and build quality' tương đương 'real proportions and sturdiness'.",
            "vocabTags": [
              "unboxings",
              "everyday backdrops",
              "build quality",
              "slick"
            ]
          },
          {
            "id": "b2-t5-q3",
            "num": 3,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What percentage of online shoppers quit checkout because they are forced to register an account?",
            "options": [
              "Forty-two percent",
              "Twenty-eight percent",
              "Nineteen percent"
            ],
            "answer": 1,
            "evidence": "Another twenty-eight percent drop out specifically because sites insist on creating a full member account",
            "whyWrong": {
              "0": "Sai: 42% là nhóm bỏ giỏ hàng vì phí giao hàng bất ngờ ('surprise delivery charges').",
              "2": "Sai: 19% đổ lỗi cho trang tải chậm trên điện thoại ('sluggish mobile loading pages')."
            },
            "fixTip": "Khi nghe thống kê gồm 3 tỷ lệ phần trăm, ghi nhanh cặp nhãn ngắn (19 slow, 42 shipping, 28 account).",
            "vocabTags": [
              "abandoned",
              "sluggish",
              "guest checkout",
              "hurdle"
            ]
          },
          {
            "id": "b2-t5-q4",
            "num": 4,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why does Hannah disagree with Dan's theory about their smart speaker?",
            "options": [
              "She believes the targeted ad came from her browser searches on a shared tablet rather than eavesdropping",
              "She noticed the speaker stayed completely unplugged throughout breakfast",
              "She insists Dan bought the same coffee grinder from that store months ago"
            ],
            "answer": 0,
            "evidence": "It wasn't eavesdropping on our conversation at all.",
            "whyWrong": {
              "1": "Sai: loa vẫn đang cắm điện; Dan chỉ mới dọa tối nay sẽ rút phích cắm.",
              "2": "Sai: họ chưa mua máy xay mà chỉ mới đọc đánh giá trên máy tính bảng dùng chung Wi-Fi."
            },
            "fixTip": "Chú ý lời phủ định 'It wasn't eavesdropping' rồi nối với nguyên nhân thật sự ở câu trả lời cuối của Hannah.",
            "vocabTags": [
              "smart speaker",
              "eavesdropping",
              "shared home Wi-Fi",
              "cookies"
            ]
          },
          {
            "id": "b2-t5-q5",
            "num": 5,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What central claim does the psychologist make about supermarket buying behaviour?",
            "options": [
              "Written shopping lists reliably prevent shoppers from noticing store displays",
              "Loud half-price signs remain the only reliable way to boost sales volume",
              "Putting profitable everyday items at eye level drives impulse buying even without discounts"
            ],
            "answer": 2,
            "evidence": "simply positioning high-margin everyday goods right at eye level turns effortless convenience into spontaneous purchases.",
            "whyWrong": {
              "0": "Sai: nhà tâm lý chỉ ra người mua tự tin dùng danh sách nhưng nghiên cứu theo dõi ánh mắt cho thấy kết quả ngược lại.",
              "1": "Sai: bà nhấn mạnh không cần biển giảm giá đỏ nhấp nháy mới bán thêm được hàng."
            },
            "fixTip": "Nghe cấu trúc 'You don't even need X ... simply Y turns...' để nắm kết luận chính của bài nói ngắn.",
            "vocabTags": [
              "eye-tracking",
              "high-margin",
              "eye level",
              "spontaneous purchases"
            ]
          },
          {
            "id": "b2-t5-q6",
            "num": 6,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Ethan's reaction suggest about Mila's night-cream recommendation?",
            "options": [
              "He trusts the review because several beauty creators agreed on the same wording",
              "He doubts the praise reflects Mila's genuine personal experience with the product",
              "He plans to buy the serum himself before final exams begin next week"
            ],
            "answer": 1,
            "evidence": "reading a polished brief straight off a sponsor card hardly proves she switched her own routine out of genuine enthusiasm.",
            "whyWrong": {
              "0": "Sai: việc lặp lại y hệt khẩu hiệu ở hai kênh khác lại khiến Ethan nghi ngờ tính chân thật chứ không tin hơn.",
              "2": "Sai: không có ý nào nói Ethan định mua sản phẩm."
            },
            "fixTip": "Cụm 'hardly proves' là cách nói giảm để thể hiện thái độ hoài nghi mạnh mẽ của người nói.",
            "vocabTags": [
              "catchphrase",
              "talking points",
              "sponsor card",
              "genuine enthusiasm"
            ]
          },
          {
            "id": "b2-t5-q7",
            "num": 7,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which change actually caused newsletter sign-ups to double in Priya's test?",
            "options": [
              "Reducing the number of personal details requested on the sign-up form",
              "Repainting the main call-to-action button from navy blue to bright orange",
              "Sending readers an immediate welcome discount after they clicked register"
            ],
            "answer": 0,
            "evidence": "What actually doubled completed sign-ups overnight was chopping the form down from five annoying fields to just first name and email.",
            "whyWrong": {
              "1": "Sai: đổi màu nút chỉ tăng chưa tới nửa phần trăm ('Barely moved the needle by half a percent').",
              "2": "Sai: đoạn thoại không nhắc đến mã giảm giá chào mừng."
            },
            "fixTip": "Đừng mắc bẫy chi tiết nổi bật đầu tiên ('navy blue to bright orange'); lắng nghe cụm nhấn 'What actually doubled...'.",
            "vocabTags": [
              "split test",
              "moved the needle",
              "chopping the form down",
              "fields"
            ]
          },
          {
            "id": "b2-t5-q8",
            "num": 8,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What unfair practice will the new ban on travel and ticket sites put an end to?",
            "options": [
              "Charging travellers a fee to read full insurance terms before checking out",
              "Hiding seat-selection prices until customers reach the airport departure gate",
              "Automatically charging buyers for optional add-ons they never actively selected"
            ],
            "answer": 2,
            "evidence": "Watchdogs found thousands of hurried consumers were quietly billed for extras they had never consciously decided to purchase",
            "whyWrong": {
              "0": "Sai: không đề cập đến việc thu phí để đọc điều khoản bảo hiểm.",
              "1": "Sai: vấn đề nằm ở ô chọn sẵn (pre-ticked checkbox) khi thanh toán online, không phải ở sân bay."
            },
            "fixTip": "Ghép đồng nghĩa: 'quietly billed for extras they had never consciously decided to purchase' = 'automatically charging... never actively selected'.",
            "vocabTags": [
              "pre-ticked",
              "watchdogs",
              "quietly billed",
              "opt-out square"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion",
        "instructions": "You will hear a behavioural economist called Gareth Pritchard giving a public lecture on how digital shops influence our spending habits. For questions 9–18, complete the sentences with a word, number or short phrase.",
        "multiExtract": false,
        "formTitle": "Public Lecture: Attention, Friction & Digital Shopping",
        "script": [
          {
            "qId": "b2-t5-q9",
            "speaker": "Gareth Pritchard",
            "voice": "male_us",
            "text": "Welcome, everybody. Half a century ago, print analysts estimated an average city resident glanced at around five hundred commercial messages a day. With endless video feeds and app banners now in our pockets, recent attention studies suggest an adult scrolls past roughly 1,500 sponsored pitches every single day."
          },
          {
            "qId": "b2-t5-q10",
            "speaker": "Gareth Pritchard",
            "voice": "male_us",
            "text": "Little wording tweaks carry surprising weight online. During a split test for a bookshop newsletter, our team predicted a modest fifteen-percent lift, yet adding one plain line promising never to share email addresses pushed completed sign-ups up by 34%."
          },
          {
            "qId": "b2-t5-q11",
            "speaker": "Gareth Pritchard",
            "voice": "male_us",
            "text": "You've certainly met the next tactic during seasonal sales: a coat is shown with a huge crossed-out tag of two hundred pounds right beside today's price of ninety. In behavioural economics, setting that high initial reference point is known as price anchoring."
          },
          {
            "qId": "b2-t5-q12",
            "speaker": "Gareth Pritchard",
            "voice": "male_us",
            "text": "Not every interface tweak is harmless persuasion. Making it effortless to join a streaming plan with one thumb while burying the cancel link behind six confusing confirmation screens isn't good design—regulators rightly label that deliberate obstacle a dark pattern."
          },
          {
            "qId": "b2-t5-q13",
            "speaker": "Gareth Pritchard",
            "voice": "male_us",
            "text": "Retailers also test which promotional reward keeps shoppers adding items. Our marketing interns bet heavily on mystery coupons revealed at checkout, yet fixed free-shipping thresholds outperformed mystery coupons by a huge margin because buyers prefer clear, predictable goals."
          },
          {
            "qId": "b2-t5-q14",
            "speaker": "Gareth Pritchard",
            "voice": "male_us",
            "text": "First impressions happen faster than most designers realise. Analytics teams often measure ten-second bounce rates, yet lab eye-tracking shows shoppers decide whether a new landing page feels trustworthy within just 3 seconds of opening it."
          },
          {
            "qId": "b2-t5-q15",
            "speaker": "Gareth Pritchard",
            "voice": "male_us",
            "text": "Here's a nuance that surprises tech founders: privacy surveys show people rarely object simply because an advert matches their hobby. Shoppers only turn angry and uninstall an app when its targeting crosses the line and makes them feel manipulated."
          },
          {
            "qId": "b2-t5-q16",
            "speaker": "Gareth Pritchard",
            "voice": "male_us",
            "text": "Timing matters just as much as wording. One mid-sized clothing app kept its Thursday preview alerts and Friday lunchtime drops running, yet finally halted push notifications on Sunday mornings after noticing unsubscribe spikes whenever people wanted quiet family time."
          },
          {
            "qId": "b2-t5-q17",
            "speaker": "Gareth Pritchard",
            "voice": "male_us",
            "text": "Have you spotted those little pop-up tags saying 'fourteen people added this mug to their basket today'? That quiet nudge borrows credibility from the crowd, tapping directly into a classic psychological shortcut called social proof."
          },
          {
            "qId": "b2-t5-q18",
            "speaker": "Gareth Pritchard",
            "voice": "male_us",
            "text": "You don't have to swear off online convenience entirely to protect your bank balance. My single best habit for readers is inserting a simple cooling-off period between spotting an enticing ad and entering your card number—usually just twenty-four hours breaks the emotional spell."
          }
        ],
        "questions": [
          {
            "id": "b2-t5-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Recent studies estimate adults scroll past approximately ______ sponsored messages daily.",
            "hint": "Con số (vd: 1,500)",
            "answer": "1,500",
            "accept": [
              "1,500",
              "1500",
              "one thousand five hundred",
              "1 500"
            ],
            "evidence": "recent attention studies suggest an adult scrolls past roughly 1,500 sponsored pitches every single day.",
            "whyWrong": "Không ghi 500 vì đó là ước tính từ báo in cách đây nửa thế kỷ ('Half a century ago').",
            "fixTip": "Tách mốc thời gian quá khứ ('five hundred') khỏi số liệu hiện tại ('roughly 1,500').",
            "vocabTags": [
              "print analysts",
              "endless video feeds",
              "sponsored pitches"
            ]
          },
          {
            "id": "b2-t5-q10",
            "num": 10,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Adding one reassuring privacy sentence increased bookshop newsletter sign-ups by ______.",
            "hint": "Phần trăm (vd: 34%)",
            "answer": "34%",
            "accept": [
              "34%",
              "34 percent",
              "34 per cent",
              "thirty-four percent"
            ],
            "evidence": "pushed completed sign-ups up by 34%.",
            "whyWrong": "Không chọn 15% vì đó chỉ là mức dự đoán khiêm tốn ban đầu của nhóm ('predicted a modest fifteen-percent lift').",
            "fixTip": "Phân biệt 'predicted' (kỳ vọng) với kết quả thật đứng sau từ nối 'yet'.",
            "vocabTags": [
              "wording tweaks",
              "split test",
              "modest lift"
            ]
          },
          {
            "id": "b2-t5-q11",
            "num": 11,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Displaying a high crossed-out original price beside a discount uses a tactic called ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "price anchoring",
            "accept": [
              "price anchoring",
              "anchoring"
            ],
            "evidence": "setting that high initial reference point is known as price anchoring.",
            "whyWrong": "Không ghi 'reference point' vì câu hỏi yêu cầu tên gọi của thủ thuật tâm lý ('tactic called...').",
            "fixTip": "Cụm 'is known as' đánh dấu trực tiếp thuật ngữ chuyên ngành cần điền.",
            "vocabTags": [
              "crossed-out tag",
              "reference point",
              "price anchoring"
            ]
          },
          {
            "id": "b2-t5-q12",
            "num": 12,
            "type": "gap",
            "skill": "negation",
            "prompt": "Regulators classify a design that hides subscription cancellation links behind tricky menus as a ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "dark pattern",
            "accept": [
              "dark pattern",
              "a dark pattern",
              "dark patterns"
            ],
            "evidence": "regulators rightly label that deliberate obstacle a dark pattern.",
            "whyWrong": "Không chọn 'good design' vì diễn giả phủ định đó không phải thiết kế tốt ('isn't good design').",
            "fixTip": "Nghe rõ cụm phủ định 'isn't ... — regulators rightly label ...' để bắt đúng thuật ngữ.",
            "vocabTags": [
              "persuasion",
              "deliberate obstacle",
              "dark pattern"
            ]
          },
          {
            "id": "b2-t5-q13",
            "num": 13,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Fixed free-shipping thresholds performed far better than ______ during retail tests.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "mystery coupons",
            "accept": [
              "mystery coupons",
              "mystery discounts"
            ],
            "evidence": "fixed free-shipping thresholds outperformed mystery coupons by a huge margin",
            "whyWrong": "Đừng ghi 'free-shipping thresholds' lặp lại; chỗ trống hỏi đối thủ bị thua kém khi đứng sau 'better than'.",
            "fixTip": "Đọc kỹ giới từ 'better than' trước chỗ trống và đối chiếu với động từ 'outperformed' trong script.",
            "vocabTags": [
              "thresholds",
              "outperformed",
              "mystery coupons",
              "predictable"
            ]
          },
          {
            "id": "b2-t5-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Eye-tracking research indicates visitors judge a landing page's trustworthiness within ______.",
            "hint": "Thời gian (vd: 3 seconds)",
            "answer": "3 seconds",
            "accept": [
              "3 seconds",
              "three seconds",
              "3 sec",
              "3s"
            ],
            "evidence": "shoppers decide whether a new landing page feels trustworthy within just 3 seconds of opening it.",
            "whyWrong": "Không điền 10 seconds vì đó chỉ là thước đo tỷ lệ thoát trang mà nhóm phân tích thường xem.",
            "fixTip": "Tách số đo quen thuộc ('ten-second bounce rates') khỏi phát hiện phòng thí nghiệm ('within just 3 seconds').",
            "vocabTags": [
              "bounce rates",
              "landing page",
              "trustworthy"
            ]
          },
          {
            "id": "b2-t5-q15",
            "num": 15,
            "type": "gap",
            "skill": "negation",
            "prompt": "Users tolerate tailored ads until targeting feels so intrusive that it makes them feel ______.",
            "hint": "Tính từ (1 từ)",
            "answer": "manipulated",
            "accept": [
              "manipulated"
            ],
            "evidence": "makes them feel manipulated.",
            "whyWrong": "Không chọn 'surprised' (từ chỉ phản ứng của nhà sáng lập công nghệ) hay 'angry' (hệ quả cảm xúc sau khi thấy bị thao túng).",
            "fixTip": "Lắng nghe đúng tính từ bị động đứng sau 'makes them feel' ở cuối câu.",
            "vocabTags": [
              "nuance",
              "object",
              "manipulated",
              "crosses the line"
            ]
          },
          {
            "id": "b2-t5-q16",
            "num": 16,
            "type": "gap",
            "skill": "distractor",
            "prompt": "To reduce unsubscribes, one clothing app stopped sending push alerts on ______.",
            "hint": "Thời điểm (2 từ)",
            "answer": "Sunday mornings",
            "accept": [
              "Sunday mornings",
              "Sunday morning"
            ],
            "evidence": "yet finally halted push notifications on Sunday mornings after noticing unsubscribe spikes",
            "whyWrong": "Không điền 'Thursday' hay 'Friday' vì hai khung giờ đó vẫn được ứng dụng giữ nguyên.",
            "fixTip": "Chú ý cặp đối lập 'kept ... yet finally halted...' để chọn đúng thời điểm bị ngừng gửi thông báo.",
            "vocabTags": [
              "push notifications",
              "halted",
              "unsubscribe spikes"
            ]
          },
          {
            "id": "b2-t5-q17",
            "num": 17,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Notes telling you how many shoppers recently added an item rely on ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "social proof",
            "accept": [
              "social proof"
            ],
            "evidence": "tapping directly into a classic psychological shortcut called social proof.",
            "whyWrong": "Không điền 'crowd' hay 'shortcut'; tên nguyên lý tâm lý đầy đủ là 'social proof'.",
            "fixTip": "Động từ 'called' ngay cuối câu chỉ thẳng đáp án hai từ cần điền.",
            "vocabTags": [
              "credibility",
              "psychological shortcut",
              "social proof"
            ]
          },
          {
            "id": "b2-t5-q18",
            "num": 18,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Gareth recommends building a ______ into your routine before paying for advertised goods.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "cooling-off period",
            "accept": [
              "cooling-off period",
              "a cooling-off period",
              "cooling off period"
            ],
            "evidence": "inserting a simple cooling-off period between spotting an enticing ad and entering your card number",
            "whyWrong": "Chú ý viết đủ cụm 'cooling-off period', tránh nhầm thành thời lượng 'twenty-four hours' vì câu hỏi dùng mạo từ 'a ______'.",
            "fixTip": "Nghe kỹ gợi ý ngữ pháp 'a ______' và cụm từ khóa 'My single best habit for readers'.",
            "vocabTags": [
              "cooling-off period",
              "enticing ad",
              "emotional spell"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3 — Multiple Matching",
        "instructions": "You will hear five short extracts in which people talk about what changed the way they react to online advertising. For questions 19–23, choose from the list (A–H) what each speaker describes. Use each letter only once. There are three extra letters which you do not need to use.",
        "multiExtract": true,
        "matchingHeading": "What changed each speaker's attitude toward online advertising",
        "options": [
          {
            "key": "A",
            "text": "Discovering how many unrelated apps shared their browsing activity with ad brokers"
          },
          {
            "key": "B",
            "text": "Buying a heavily promoted kitchen gadget that turned out disappointingly flimsy"
          },
          {
            "key": "C",
            "text": "Hearing from a younger relative how easily online star ratings can be faked"
          },
          {
            "key": "D",
            "text": "Totalling a full year of forgotten subscription renewals on bank statements"
          },
          {
            "key": "E",
            "text": "Receiving persistent ads linked to a personal injury straight after posting online"
          },
          {
            "key": "F",
            "text": "Muting phone notifications for a week while finishing a demanding project"
          },
          {
            "key": "G",
            "text": "Watching a behind-the-scenes clip showing tricks used to film tasty food ads"
          },
          {
            "key": "H",
            "text": "Reading an article revealing how warning labels exaggerate room shortages"
          }
        ],
        "script": [
          {
            "qId": "b2-t5-q19",
            "extractGroup": "s1",
            "speaker": "Speaker 1",
            "voice": "male_uk",
            "text": "I'd bought the odd disappointing desk lamp off a social feed before and laughed it off. What genuinely snapped me out of careless clicking was downloading twelve months of bank statements one rainy Sunday."
          },
          {
            "qId": "b2-t5-q19",
            "extractGroup": "s1",
            "speaker": "Speaker 1",
            "voice": "male_uk",
            "text": "Adding up tiny 'free trial' apps that quietly renewed at eight or nine pounds each month worked out to nearly a holiday flight. I suddenly read every tiny renewal clause like a hawk."
          },
          {
            "qId": "b2-t5-q20",
            "extractGroup": "s2",
            "speaker": "Speaker 2",
            "voice": "female_au",
            "text": "Everyone warns you that glossy studio clips trick your eyes, and I always rolled my eyes at those warnings—until a viral multi-chopper wore me down last winter."
          },
          {
            "qId": "b2-t5-q20",
            "extractGroup": "s2",
            "speaker": "Speaker 2",
            "voice": "female_au",
            "text": "In the twenty-second reel, onions flew apart like butter. Mine jammed hard on its third carrot, cracked a plastic clasp, and now gathers dust beside the blender. I haven't bought a gadget straight from a video since."
          },
          {
            "qId": "b2-t5-q21",
            "extractGroup": "s3",
            "speaker": "Speaker 3",
            "voice": "male_us",
            "text": "Honestly, seeing trainer ads tailored to my marathon plans never bothered me much—it felt mildly useful. I stayed totally relaxed about ad tracking right up until I twisted my ankle."
          },
          {
            "qId": "b2-t5-q21",
            "extractGroup": "s3",
            "speaker": "Speaker 3",
            "voice": "male_us",
            "text": "Literally hours after I updated a club chat about pulling out of the race, expensive compression boots and pain-relief gadgets flooded every app I opened. Watching a brand profit from my setback felt creepy, so I switched personalisation off."
          },
          {
            "qId": "b2-t5-q22",
            "extractGroup": "s4",
            "speaker": "Speaker 4",
            "voice": "male_au",
            "text": "My niece loves pointing out suspicious five-star reviews, which is fair enough, though I usually spot those myself anyway. What actually made me rethink urgency banners was a consumer journalist's piece on booking portals."
          },
          {
            "qId": "b2-t5-q22",
            "extractGroup": "s4",
            "speaker": "Speaker 4",
            "voice": "male_au",
            "text": "She proved that a flashing red 'Only one room left!' alert often just meant one room in that website's tiny allocation—while ten identical rooms sat empty on the hotel's own desk. Now scarcity badges never rush me."
          },
          {
            "qId": "b2-t5-q23",
            "extractGroup": "s5",
            "speaker": "Speaker 5",
            "voice": "female_uk",
            "text": "I never clicked sketchy pop-ups or entered prize draws, so I thought my browsing footprint stayed pretty private. Then a colleague walked me through my phone's built-in privacy log one lunchtime."
          },
          {
            "qId": "b2-t5-q23",
            "extractGroup": "s5",
            "speaker": "Speaker 5",
            "voice": "female_uk",
            "text": "Seeing twenty-four unrelated trackers—even a weather check and a biscuit recipe app—quietly passing my taps to third-party brokers completely reset how freely I tap 'accept all'."
          }
        ],
        "questions": [
          {
            "id": "b2-t5-q19",
            "num": 19,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Speaker 1 — Graphic designer reviewing bank records",
            "answer": "D",
            "evidence": "Adding up tiny 'free trial' apps that quietly renewed at eight or nine pounds each month worked out to nearly a holiday flight.",
            "whyWrong": "Không chọn B (đồ nhà bếp) vì món mua hớ chỉ là đèn bàn và người nói cười bỏ qua; bước ngoặt thật sự là cộng dồn sao kê cả năm.",
            "fixTip": "Nghe cụm 'What genuinely snapped me out of...' để xác định đúng sự kiện thay đổi thói quen.",
            "vocabTags": [
              "snapped me out",
              "bank statements",
              "free trial",
              "renewal clause"
            ]
          },
          {
            "id": "b2-t5-q20",
            "num": 20,
            "type": "matching",
            "skill": "inference",
            "prompt": "Speaker 2 — Keen home cook",
            "answer": "B",
            "evidence": "Mine jammed hard on its third carrot, cracked a plastic clasp, and now gathers dust beside the blender.",
            "whyWrong": "Không chọn G (clip hậu trường quảng cáo đồ ăn) vì người nói tự trải nghiệm sản phẩm kém chất lượng chứ không xem hậu trường quay đồ ăn.",
            "fixTip": "Suy ra từ chi tiết 'jammed hard on its third carrot, cracked a plastic clasp' sang ý 'disappointingly flimsy'.",
            "vocabTags": [
              "wore me down",
              "multi-chopper",
              "plastic clasp",
              "gathers dust"
            ]
          },
          {
            "id": "b2-t5-q21",
            "num": 21,
            "type": "matching",
            "skill": "negation",
            "prompt": "Speaker 3 — Club marathon runner",
            "answer": "E",
            "evidence": "expensive compression boots and pain-relief gadgets flooded every app I opened. Watching a brand profit from my setback felt creepy",
            "whyWrong": "Không chọn F (tắt thông báo làm việc); anh vốn chẳng phiền quảng cáo giày chạy cho đến khi chấn thương mắt cá bị bám đuổi.",
            "fixTip": "Tách thái độ trước ('never bothered me') khỏi sự cố gây bức xúc ('profit from my setback').",
            "vocabTags": [
              "twisted my ankle",
              "compression boots",
              "setback",
              "personalisation"
            ]
          },
          {
            "id": "b2-t5-q22",
            "num": 22,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Speaker 4 — Frequent traveller",
            "answer": "H",
            "evidence": "a flashing red 'Only one room left!' alert often just meant one room in that website's tiny allocation",
            "whyWrong": "Đừng mắc bẫy C (người cháu gái nói về đánh giá 5 sao giả) vì người nói lướt qua ý đó và chốt bằng bài báo về thông báo hết phòng.",
            "fixTip": "Chú ý 'though I usually spot those myself anyway. What actually made me rethink...' để loại bỏ lựa chọn nhiễu C.",
            "vocabTags": [
              "urgency banners",
              "booking portals",
              "allocation",
              "scarcity badges"
            ]
          },
          {
            "id": "b2-t5-q23",
            "num": 23,
            "type": "matching",
            "skill": "inference",
            "prompt": "Speaker 5 — Secondary schoolteacher",
            "answer": "A",
            "evidence": "Seeing twenty-four unrelated trackers—even a weather check and a biscuit recipe app—quietly passing my taps to third-party brokers",
            "whyWrong": "Không chọn F hay H; vấn đề làm cô dừng bấm 'accept all' là nhật ký quyền riêng tư phơi bày việc chia sẻ dữ liệu chéo.",
            "fixTip": "Khớp cụm 'unrelated trackers... passing my taps to third-party brokers' với ý A.",
            "vocabTags": [
              "browsing footprint",
              "privacy log",
              "third-party brokers",
              "accept all"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Podcast Interview",
        "instructions": "You will hear an interview with Professor Helena Novak, a consumer-behaviour researcher who previously worked at a major advertising agency. For questions 24–30, choose the best answer (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "b2-t5-q24",
            "speaker": "Marcus Reid",
            "voice": "male_us",
            "text": "My guest today is Professor Helena Novak, whose new book unpacks the psychology behind digital persuasion. Helena, you spent nearly a decade inside a top agency—what prompted the move into university research?"
          },
          {
            "qId": "b2-t5-q24",
            "speaker": "Helena Novak",
            "voice": "female_uk",
            "text": "I adored the early years when campaigns revolved around witty storytelling and clever posters. Over time, though, daily meetings shifted away from creative craft toward dissecting user anxieties just to squeeze out extra clicks. I couldn't sit comfortably turning psychological blind spots into quarterly targets anymore."
          },
          {
            "qId": "b2-t5-q25",
            "speaker": "Marcus Reid",
            "voice": "male_us",
            "text": "Still, many listeners shrug and say social media is free, so a few tailored ads seem like a modest trade-off. Do you buy that argument?"
          },
          {
            "qId": "b2-t5-q25",
            "speaker": "Helena Novak",
            "voice": "female_uk",
            "text": "Only up to a point. People picture themselves enjoying a free public park with a few billboards along the fence. In reality, you're stepping inside a busy auction room where every pause on a video, every late-night search, gets packaged and sold to whoever bids highest for your focus."
          },
          {
            "qId": "b2-t5-q26",
            "speaker": "Marcus Reid",
            "voice": "male_us",
            "text": "Your recent lab study tested how sharply teenagers spot hidden sponsored posts online. Did they outperform older adults?"
          },
          {
            "qId": "b2-t5-q26",
            "speaker": "Helena Novak",
            "voice": "female_uk",
            "text": "Their confidence certainly did! Seventy percent of participants insisted before the test they could spot an ad in seconds, and forty-five percent guessed based purely on bright fonts or layout. When we checked accuracy, though, only twenty-two percent consistently flagged undisclosed paid posts correctly."
          },
          {
            "qId": "b2-t5-q27",
            "speaker": "Marcus Reid",
            "voice": "male_us",
            "text": "For adults struggling with impulsive late-night buying, productivity blogs often swear by turning smartphone screens black and white. Did that actually work in your six-week trial?"
          },
          {
            "qId": "b2-t5-q27",
            "speaker": "Helena Novak",
            "voice": "female_uk",
            "text": "Honestly, switching screens to greyscale alone didn't cut checkout clicks in any meaningful way—people got used to dull grey buttons within three evenings. What reliably braked spending was deleting saved bank cards so buyers had to walk downstairs and type sixteen digits manually."
          },
          {
            "qId": "b2-t5-q28",
            "speaker": "Marcus Reid",
            "voice": "male_us",
            "text": "Away from mobile apps, you argue old-fashioned nostalgic jingles still outperform sharp price-drop slogans in recall tests. Why would a simple tune outlast a bargain?"
          },
          {
            "qId": "b2-t5-q28",
            "speaker": "Helena Novak",
            "voice": "female_uk",
            "text": "Because pure figures vanish from memory by Tuesday afternoon, whereas a warm melody paired with childhood memories sticks around effortlessly for decades. When buyers feel relaxed and nostalgic, they attach trust to a brand long before comparing numbers."
          },
          {
            "qId": "b2-t5-q29",
            "speaker": "Marcus Reid",
            "voice": "male_us",
            "text": "Lawmakers in several countries are drafting stricter bans on personalised ads aimed at under-eighteens. Does that legislation make you optimistic?"
          },
          {
            "qId": "b2-t5-q29",
            "speaker": "Helena Novak",
            "voice": "female_uk",
            "text": "Cautiously so—it signals that public patience has worn thin, and platforms finally feel pressure. All the same, ad engineers rarely stand still; I fully expect some firms to swap individual profiles for broad 'interest clusters' that steer around the letter of the law."
          },
          {
            "qId": "b2-t5-q30",
            "speaker": "Marcus Reid",
            "voice": "male_us",
            "text": "Finally, Helena, what one realistic step should ordinary listeners take this week without deleting every shopping app?"
          },
          {
            "qId": "b2-t5-q30",
            "speaker": "Helena Novak",
            "voice": "female_uk",
            "text": "Clear out unnecessary browser extensions once, and start moving anything non-essential onto a plain forty-eight-hour wishlist instead of clicking buy straight away. Once two days pass, roughly two-thirds of those urgent cravings quietly evaporate on their own."
          }
        ],
        "questions": [
          {
            "id": "b2-t5-q24",
            "num": 24,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why did Professor Novak eventually leave her career at a major advertising agency?",
            "options": [
              "Agency salaries stagnated while university research offered far larger budgets",
              "She grew uncomfortable exploiting human vulnerabilities rather than doing creative storytelling",
              "Clients stopped paying for traditional posters after print newspapers closed down"
            ],
            "answer": 1,
            "evidence": "I couldn't sit comfortably turning psychological blind spots into quarterly targets anymore.",
            "whyWrong": {
              "0": "Sai: Helena không hề phàn nàn về lương hay ngân sách nghiên cứu.",
              "2": "Sai: cô nhớ giai đoạn làm poster và kể chuyện sáng tạo, nhưng không nói rời đi vì báo in đóng cửa."
            },
            "fixTip": "Tìm câu đối lập 'creative craft' với 'turning psychological blind spots into quarterly targets'.",
            "vocabTags": [
              "dissecting",
              "anxieties",
              "blind spots",
              "quarterly targets"
            ]
          },
          {
            "id": "b2-t5-q25",
            "num": 25,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Helena's auction-room comparison imply about 'free' social-media apps?",
            "options": [
              "Most platforms operate like public charities funded mainly by city councils",
              "Users rarely notice online ads unless they read digital billboards intentionally",
              "Users' attention and browsing habits are the real product being sold to advertisers"
            ],
            "answer": 2,
            "evidence": "every pause on a video, every late-night search, gets packaged and sold to whoever bids highest for your focus.",
            "whyWrong": {
              "0": "Sai: cô bác bỏ phép so sánh với công viên công cộng miễn phí ('Only up to a point').",
              "1": "Sai: trọng tâm là việc dữ liệu hành vi bị đóng gói đấu giá chứ không phải người dùng có chú ý hay không."
            },
            "fixTip": "Hiểu phép ẩn dụ 'busy auction room' cho thấy sự chú ý của người dùng chính là hàng hóa được mua bán.",
            "vocabTags": [
              "trade-off",
              "billboards",
              "auction room",
              "bids highest"
            ]
          },
          {
            "id": "b2-t5-q26",
            "num": 26,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What percentage of teenagers in Helena's lab study accurately identified undisclosed sponsored posts?",
            "options": [
              "Twenty-two percent",
              "Forty-five percent",
              "Seventy percent"
            ],
            "answer": 0,
            "evidence": "only twenty-two percent consistently flagged undisclosed paid posts correctly.",
            "whyWrong": {
              "1": "Sai: 45% chỉ đoán mò dựa vào màu chữ sáng hoặc bố cục.",
              "2": "Sai: 70% là số người tự tin mình phát hiện ra quảng cáo chỉ trong vài giây trước khi làm bài."
            },
            "fixTip": "Gắn nhãn nhanh từng con số: 70% tự tin, 45% đoán bố cục, 22% chính xác.",
            "vocabTags": [
              "confidence",
              "undisclosed",
              "flagged",
              "layout"
            ]
          },
          {
            "id": "b2-t5-q27",
            "num": 27,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What failed to reduce late-night impulse buying in Helena's six-week smartphone trial?",
            "options": [
              "Deleting saved bank-card details from shopping apps",
              "Turning smartphone screens black and white by itself",
              "Forcing buyers to walk downstairs to fetch their wallets"
            ],
            "answer": 1,
            "evidence": "switching screens to greyscale alone didn't cut checkout clicks in any meaningful way",
            "whyWrong": {
              "0": "Sai: xóa thẻ ngân hàng lưu sẵn lại là cách hãm chi tiêu hiệu quả nhất.",
              "2": "Sai: việc phải tự gõ 16 chữ số thẻ tạo lực cản thật sự và giúp giảm mua bốc đồng."
            },
            "fixTip": "Nghe kỹ từ phủ định 'didn't cut checkout clicks in any meaningful way' gắn với giải pháp 'greyscale alone'.",
            "vocabTags": [
              "greyscale",
              "braked spending",
              "saved bank cards",
              "digits"
            ]
          },
          {
            "id": "b2-t5-q28",
            "num": 28,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why do nostalgic jingles outperform bargain slogans in brand recall?",
            "options": [
              "Emotional warmth lingers in memory far longer than plain discount numbers",
              "Modern laws forbid retail brands from singing exact prices in radio adverts",
              "Shoppers distrust low-price banners whenever a melody plays in the background"
            ],
            "answer": 0,
            "evidence": "pure figures vanish from memory by Tuesday afternoon, whereas a warm melody paired with childhood memories sticks around effortlessly for decades.",
            "whyWrong": {
              "1": "Sai: không có luật nào cấm hát mức giá trên đài phát thanh.",
              "2": "Sai: nhạc hoài niệm giúp tạo thiện cảm và tin tưởng chứ không khiến khách nghi ngờ biển giảm giá."
            },
            "fixTip": "Diễn đạt tương đương: 'sticks around effortlessly for decades' = 'lingers in memory far longer'.",
            "vocabTags": [
              "nostalgic jingles",
              "recall tests",
              "vanish",
              "sticks around"
            ]
          },
          {
            "id": "b2-t5-q29",
            "num": 29,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Helena's expectation about stricter laws restricting targeted ads for teenagers?",
            "options": [
              "She believes the rules will remove commercial advertising from social apps forever",
              "She opposes any government involvement in setting rules for young online users",
              "She welcomes the trend yet expects platforms to adapt around the legal wording"
            ],
            "answer": 2,
            "evidence": "I fully expect some firms to swap individual profiles for broad 'interest clusters' that steer around the letter of the law.",
            "whyWrong": {
              "0": "Sai: cô chỉ lạc quan dè dặt, không cho rằng quảng cáo sẽ biến mất hoàn toàn.",
              "1": "Sai: cô gọi đây là tín hiệu tích cực cho thấy công chúng đã mất kiên nhẫn."
            },
            "fixTip": "Thành ngữ 'steer around the letter of the law' cho thấy dự đoán doanh nghiệp sẽ tìm kẽ hở lách luật.",
            "vocabTags": [
              "worn thin",
              "interest clusters",
              "letter of the law",
              "cautiously"
            ]
          },
          {
            "id": "b2-t5-q30",
            "num": 30,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What practical weekly habit does Helena suggest to avoid regrettable impulse buys?",
            "options": [
              "Uninstall every retail and social-media application on your phone immediately",
              "Remove spare browser extensions and park non-essential items on a 48-hour wishlist",
              "Keep a strict paper ledger documenting every supermarket advert you notice"
            ],
            "answer": 1,
            "evidence": "Clear out unnecessary browser extensions once, and start moving anything non-essential onto a plain forty-eight-hour wishlist instead of clicking buy straight away.",
            "whyWrong": {
              "0": "Sai: câu hỏi nhấn mạnh mẹo làm được 'without deleting every shopping app'.",
              "2": "Sai: đoạn phỏng vấn không khuyên ghi sổ tay quảng cáo siêu thị."
            },
            "fixTip": "Chú ý hai hành động cụ thể đi kèm nhau ('Clear out...' và 'start moving ... onto a plain forty-eight-hour wishlist').",
            "vocabTags": [
              "browser extensions",
              "non-essential",
              "wishlist",
              "evaporate"
            ]
          }
        ]
      }
    ]
  }
];
})();

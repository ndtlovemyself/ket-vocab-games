/*
 * CEFR Listening B1 — Authentic Exam Format (4 parts, 25 questions/test, 30 min).
 * 5 full original tests (125 questions total). Zero copyrighted text copied.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.B1 = [
  {
    "id": "b1-t1",
    "level": "B1",
    "index": 1,
    "free": true,
    "durationMin": 30,
    "title": "Campus Volunteering & Green Projects",
    "topic": "Environment & Community",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Seven short extracts",
        "instructions": "For each question, choose the correct answer (A, B, or C). You will hear seven short unrelated recordings about campus volunteering and green projects.",
        "multiExtract": true,
        "script": [
          {
            "qId": "b1-t1-q1",
            "speaker": "Anna",
            "voice": "female_uk",
            "text": "Hi Leo, I'm heading to the hardware shop before our garden shift. Do we need gardening gloves?"
          },
          {
            "qId": "b1-t1-q1",
            "speaker": "Leo",
            "voice": "male_uk",
            "text": "No, the caretakers left a box of spare gloves in the shed, and biology lent us four watering cans. Could you grab a pack of wooden plant labels instead? Nobody remembers which herbs we planted last week."
          },
          {
            "qId": "b1-t1-q2",
            "speaker": "Sam",
            "voice": "male_us",
            "text": "Quick update for everyone joining Saturday's litter pick in Riverside Park. Normally we meet at the south gate at 8:15, and we briefly thought about shifting to 8:45 this weekend."
          },
          {
            "qId": "b1-t1-q2",
            "speaker": "Sam",
            "voice": "male_us",
            "text": "However, the council minibus with our litter pickers and heavy bags won't arrive until 9:15, so please gather at the gate at 9:30 instead. Bring warm layers just in case."
          },
          {
            "qId": "b1-t1-q3",
            "speaker": "Tessa",
            "voice": "female_au",
            "text": "A few students asked about rumours for next week's Green Week. Yes, the main canteen will serve vegetarian meals all day on Tuesday, and corridor lights will dim after eight at night."
          },
          {
            "qId": "b1-t1-q3",
            "speaker": "Tessa",
            "voice": "female_au",
            "text": "Despite what you may have read online, we are not closing the main car park, because delivery vans and disabled drivers still need daily access."
          },
          {
            "qId": "b1-t1-q4",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Where should I wheel my bike for this afternoon's repair workshop? Isn't it usually inside the sports hall?"
          },
          {
            "qId": "b1-t1-q4",
            "speaker": "Maya",
            "voice": "female_us",
            "text": "Exams are on in the sports hall, and the courtyard behind the student union is soaked from last night's storm. We've set up the workstands under the covered walkway right outside the entrance to the library."
          },
          {
            "qId": "b1-t1-q5",
            "speaker": "Rachel",
            "voice": "female_uk",
            "text": "Thanks to everyone who registered for Wednesday's tree-planting session behind the football pitches. The parks team wants twenty volunteers in total so we can finish before sunset."
          },
          {
            "qId": "b1-t1-q5",
            "speaker": "Rachel",
            "voice": "female_uk",
            "text": "Fourteen people have already signed up through the student portal, which leaves exactly six spaces open if you'd like to bring a flatmate."
          },
          {
            "qId": "b1-t1-q6",
            "speaker": "Gina",
            "voice": "female_us",
            "text": "Hey Mark, it's Gina. Thanks for lending me that sewing kit for the tote bags last week—I'll bring it to the lecture tomorrow."
          },
          {
            "qId": "b1-t1-q6",
            "speaker": "Gina",
            "voice": "female_us",
            "text": "I'm really ringing to tell you our campus clothes-swap café has been moved from Thursday evening to Friday afternoon because the room was double-booked. Hope you can still come!"
          },
          {
            "qId": "b1-t1-q7",
            "speaker": "Owen",
            "voice": "male_au",
            "text": "I walked into the community food bank expecting awkward silence and endless hours counting tins on my own. Instead, two older neighbours turned packing boxes into a game and everyone jumped in to lift the heavy crates together."
          },
          {
            "qId": "b1-t1-q7",
            "speaker": "Owen",
            "voice": "male_au",
            "text": "Three hours disappeared in no time, and I've already booked another shift for next Sunday."
          }
        ],
        "questions": [
          {
            "id": "b1-t1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which item does Anna agree to buy for the campus garden?",
            "options": [
              "Watering cans",
              "Wooden plant labels",
              "Gardening gloves"
            ],
            "answer": 1,
            "evidence": "grab a pack of wooden plant labels instead",
            "whyWrong": {
              "0": "Khoa sinh học đã cho mượn bốn bình tưới nước nên không cần mua.",
              "2": "Nhân viên bảo vệ đã để sẵn một hộp găng tay dự phòng trong nhà kho."
            },
            "fixTip": "Nghe kỹ các vật phẩm được loại bỏ bằng 'left a box' và 'lent us', rồi bắt cụm 'instead'.",
            "vocabTags": [
              "wooden plant labels",
              "watering cans",
              "spare gloves"
            ]
          },
          {
            "id": "b1-t1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What time will the Saturday litter-pick team meet at the park gate?",
            "options": [
              "8:15",
              "8:45",
              "9:30"
            ],
            "answer": 2,
            "evidence": "please gather at the gate at 9:30 instead",
            "whyWrong": {
              "0": "8:15 là giờ tập trung thông thường, không phải thứ Bảy này.",
              "1": "8:45 chỉ là giờ nhóm từng cân nhắc đổi sang nhưng chưa chốt."
            },
            "fixTip": "Phân biệt giờ thường lệ, giờ dự định và giờ chốt sau từ 'However'.",
            "vocabTags": [
              "litter pick",
              "council minibus",
              "gather at the gate"
            ]
          },
          {
            "id": "b1-t1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What has the university decided NOT to do during Green Week?",
            "options": [
              "Close the main car park",
              "Serve only vegetarian meals",
              "Dim corridor lights after eight"
            ],
            "answer": 0,
            "evidence": "we are not closing the main car park",
            "whyWrong": {
              "1": "Nhà ăn chính xác nhận phục vụ đồ chay suốt ngày thứ Ba.",
              "2": "Đèn hành lang sẽ thực sự giảm độ sáng sau tám giờ tối."
            },
            "fixTip": "Tập trung vào câu phủ định đi sau 'Despite what you may have read online'.",
            "vocabTags": [
              "Green Week",
              "vegetarian meals",
              "daily access"
            ]
          },
          {
            "id": "b1-t1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Where will the bicycle repair workshop take place?",
            "options": [
              "Inside the sports hall",
              "Under the library canopy",
              "Behind the student union"
            ],
            "answer": 1,
            "evidence": "under the covered walkway right outside the entrance to the library",
            "whyWrong": {
              "0": "Nhà thi đấu đang tổ chức thi nên không thể dùng làm nơi sửa xe.",
              "2": "Sân sau hội sinh viên bị ngập ướt sau cơn bão đêm qua."
            },
            "fixTip": "Liên kết 'covered walkway right outside the entrance to the library' với 'library canopy'.",
            "vocabTags": [
              "covered walkway",
              "repair workshop",
              "workstands"
            ]
          },
          {
            "id": "b1-t1-q5",
            "num": 5,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many volunteers are still needed for Wednesday's tree-planting session?",
            "options": [
              "6",
              "14",
              "20"
            ],
            "answer": 0,
            "evidence": "which leaves exactly six spaces open",
            "whyWrong": {
              "1": "14 là số người đã đăng ký qua cổng thông tin sinh viên.",
              "2": "20 là tổng số tình nguyện viên cần có, không phải số còn thiếu."
            },
            "fixTip": "Đọc kỹ chữ 'still needed' để không chọn nhầm tổng số hoặc số đã đăng ký.",
            "vocabTags": [
              "tree-planting session",
              "student portal",
              "six spaces open"
            ]
          },
          {
            "id": "b1-t1-q6",
            "num": 6,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why is Gina leaving a voicemail for her friend Mark?",
            "options": [
              "To ask him to lend her a sewing kit",
              "To complain about a crowded café",
              "To inform him of a new day for the clothes swap"
            ],
            "answer": 2,
            "evidence": "I'm really ringing to tell you our campus clothes-swap café has been moved",
            "whyWrong": {
              "0": "Mark đã cho cô mượn bộ khâu từ tuần trước và cô sắp trả lại.",
              "1": "Cô không phàn nàn về quán đông mà chỉ báo phòng bị đặt trùng."
            },
            "fixTip": "Chú ý cụm chuyển mục đích chính 'I'm really ringing to tell you'.",
            "vocabTags": [
              "voicemail",
              "clothes-swap café",
              "double-booked"
            ]
          },
          {
            "id": "b1-t1-q7",
            "num": 7,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How did Owen feel after his first shift at the community food bank?",
            "options": [
              "Bored by sorting tins alone",
              "Pleasantly surprised by the teamwork",
              "Worried about lifting heavy crates"
            ],
            "answer": 1,
            "evidence": "everyone jumped in to lift the heavy crates together",
            "whyWrong": {
              "0": "Sự im lặng và đếm lon một mình chỉ là điều anh từng lo trước khi đến.",
              "2": "Anh không lo lắng vì mọi người đều xúm lại nâng thùng cùng nhau và anh đã đặt ca tiếp theo."
            },
            "fixTip": "So sánh điều nhân vật 'expecting' với thực tế sau từ 'Instead' và chi tiết đặt thêm ca.",
            "vocabTags": [
              "community food bank",
              "heavy crates",
              "awkward silence"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "mcq",
        "title": "Part 2 — Six short dialogues",
        "instructions": "For each question, choose the correct answer (A, B, or C). You will hear six short conversations testing attitude, agreement, gist, and feeling.",
        "multiExtract": true,
        "script": [
          {
            "qId": "b1-t1-q8",
            "speaker": "Chloe",
            "voice": "female_uk",
            "text": "Our solar-panel poster looks bright, Daniel. Should we keep the chart with electricity savings from local schools?"
          },
          {
            "qId": "b1-t1-q8",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "Definitely, judges love real numbers. And your hand-drawn roof diagram adds real warmth compared with plain photos."
          },
          {
            "qId": "b1-t1-q8",
            "speaker": "Chloe",
            "voice": "female_uk",
            "text": "True, though right now there are five long paragraphs underneath. Nobody stops in a hallway to read that much text."
          },
          {
            "qId": "b1-t1-q8",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "Agreed—let's cut those blocks right down to three short bullet points."
          },
          {
            "qId": "b1-t1-q9",
            "speaker": "Priya",
            "voice": "female_au",
            "text": "Have you tried the reusable-cup scheme at the campus café yet? People moaned about the two-pound deposit last Monday."
          },
          {
            "qId": "b1-t1-q9",
            "speaker": "Harry",
            "voice": "male_uk",
            "text": "Yeah, I worried everyone would forget their flasks at home and just buy takeaway paper cups anyway."
          },
          {
            "qId": "b1-t1-q9",
            "speaker": "Priya",
            "voice": "female_au",
            "text": "I felt the same on day one, honestly. Yet this morning half the queue pulled out metal mugs, so by next term I bet almost everyone will be using them."
          },
          {
            "qId": "b1-t1-q9",
            "speaker": "Harry",
            "voice": "male_uk",
            "text": "Maybe you're right—habits change fast once friends copy each other."
          },
          {
            "qId": "b1-t1-q10",
            "speaker": "Nora",
            "voice": "female_us",
            "text": "Someone tossed a milk carton into the glass recycling bin again. Maybe we should move all the bins onto the balcony where there's more light?"
          },
          {
            "qId": "b1-t1-q10",
            "speaker": "Eli",
            "voice": "male_au",
            "text": "Out there we'd freeze every time we throw an apple core away, and the landlord already refused a fourth box."
          },
          {
            "qId": "b1-t1-q10",
            "speaker": "Eli",
            "voice": "male_au",
            "text": "Why don't we stick bright picture tags across every lid instead, so nobody mixes things up in the dark?"
          },
          {
            "qId": "b1-t1-q10",
            "speaker": "Nora",
            "voice": "female_us",
            "text": "Smart! I've got spare marker pens in my desk."
          },
          {
            "qId": "b1-t1-q11",
            "speaker": "Lucas",
            "voice": "male_uk",
            "text": "Can't believe the river-clean event wrapped up at half past eleven! Did the rain finally force everyone back?"
          },
          {
            "qId": "b1-t1-q11",
            "speaker": "Zoe",
            "voice": "female_uk",
            "text": "No, the forecast was wrong—it stayed completely dry all morning, and we still had half a roll of spare rubbish sacks in the van."
          },
          {
            "qId": "b1-t1-q11",
            "speaker": "Zoe",
            "voice": "female_uk",
            "text": "A local running club showed up unannounced with twenty extra pairs of hands, so we cleared the whole riverbank way ahead of schedule."
          },
          {
            "qId": "b1-t1-q11",
            "speaker": "Lucas",
            "voice": "male_uk",
            "text": "What a brilliant surprise!"
          },
          {
            "qId": "b1-t1-q12",
            "speaker": "Toby",
            "voice": "male_us",
            "text": "That wildlife bake sale raised nearly two hundred pounds! Did everything go smoothly on the stall?"
          },
          {
            "qId": "b1-t1-q12",
            "speaker": "Amira",
            "voice": "female_uk",
            "text": "Nearly—we had plenty of paper plates left over from last week, and sticking to two pounds a slice worked well."
          },
          {
            "qId": "b1-t1-q12",
            "speaker": "Amira",
            "voice": "female_uk",
            "text": "I felt awful though when a customer asked about nuts and dairy, because I'd completely forgotten to print allergy cards for the brownies."
          },
          {
            "qId": "b1-t1-q12",
            "speaker": "Toby",
            "voice": "male_us",
            "text": "Good thing she asked before buying one. We'll definitely prepare cards next time."
          },
          {
            "qId": "b1-t1-q13",
            "speaker": "Sienna",
            "voice": "female_au",
            "text": "Are you registering for the Sunday beach cleanup? The student bus is free this time, and didn't your football match get called off?"
          },
          {
            "qId": "b1-t1-q13",
            "speaker": "Callum",
            "voice": "male_uk",
            "text": "Yes, our match moved to next month, so travel and sports aren't an issue at all."
          },
          {
            "qId": "b1-t1-q13",
            "speaker": "Callum",
            "voice": "male_uk",
            "text": "I'm holding off because my café manager still hasn't replied about swapping my Sunday shift with Jade."
          },
          {
            "qId": "b1-t1-q13",
            "speaker": "Sienna",
            "voice": "female_au",
            "text": "Okay, text me once you hear back and I'll save you a seat."
          }
        ],
        "questions": [
          {
            "id": "b1-t1-q8",
            "num": 8,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What do the two students agree they should NOT keep on their poster?",
            "options": [
              "Statistics from local schools",
              "A hand-drawn roof diagram",
              "Long paragraphs of text"
            ],
            "answer": 2,
            "evidence": "let's cut those blocks right down to three short bullet points",
            "whyWrong": {
              "0": "Cả hai đều đồng ý giữ biểu đồ số liệu tiết kiệm điện vì giám khảo thích số thực tế.",
              "1": "Sơ đồ mái nhà vẽ tay được khen là tạo cảm giác gần gũi, nổi bật."
            },
            "fixTip": "Chú ý sự đồng tình sau từ 'Agreed' và cụm 'cut those blocks right down'.",
            "vocabTags": [
              "solar-panel poster",
              "bullet points",
              "hand-drawn diagram"
            ]
          },
          {
            "id": "b1-t1-q9",
            "num": 9,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Priya feel about the reusable-cup scheme now?",
            "options": [
              "Optimistic it will become popular soon",
              "Annoyed about the two-pound deposit",
              "Doubtful students will remember their flasks"
            ],
            "answer": 0,
            "evidence": "by next term I bet almost everyone will be using them",
            "whyWrong": {
              "1": "Cô nhắc người khác phàn nàn về tiền cọc, không phải thái độ hiện tại của chính cô.",
              "2": "Đó là nỗi lo ban đầu của Harry và cô ở ngày đầu, nay cô đã thay đổi suy nghĩ."
            },
            "fixTip": "Nhận diện bước ngoặt thái độ sau 'Yet this morning' để biết cảm nhận hiện tại.",
            "vocabTags": [
              "reusable-cup scheme",
              "two-pound deposit",
              "next term"
            ]
          },
          {
            "id": "b1-t1-q10",
            "num": 10,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Eli suggest doing about the recycling bins?",
            "options": [
              "Moving the bins onto the balcony",
              "Sticking clear labels on each lid",
              "Asking the landlord for a fourth box"
            ],
            "answer": 1,
            "evidence": "stick bright picture tags across every lid instead",
            "whyWrong": {
              "0": "Eli bác bỏ ý để ngoài ban công vì trời lạnh mỗi lần vứt rác.",
              "2": "Chủ nhà đã từ chối cấp thêm hộp thứ tư."
            },
            "fixTip": "Quy đổi 'bright picture tags across every lid' thành 'clear labels on each lid'.",
            "vocabTags": [
              "picture tags",
              "recycling bin",
              "milk carton"
            ]
          },
          {
            "id": "b1-t1-q11",
            "num": 11,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What was the main reason the river-clean event finished early?",
            "options": [
              "They ran out of rubbish sacks",
              "Heavy rain started unexpectedly",
              "Extra helpers cleared the riverbank quickly"
            ],
            "answer": 2,
            "evidence": "cleared the whole riverbank way ahead of schedule",
            "whyWrong": {
              "0": "Trong xe tải vẫn còn thừa nửa cuộn túi rác.",
              "1": "Dự báo thời tiết sai nên cả buổi sáng hoàn toàn khô ráo."
            },
            "fixTip": "Loại các nguyên nhân bị phủ định bằng 'No' để nắm lý do chính có thêm câu lạc bộ chạy bộ phụ giúp.",
            "vocabTags": [
              "riverbank",
              "ahead of schedule",
              "rubbish sacks"
            ]
          },
          {
            "id": "b1-t1-q12",
            "num": 12,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What mistake did Amira make at the wildlife bake sale?",
            "options": [
              "She forgot to print allergy cards",
              "She brought too few paper plates",
              "She set the slice price too low"
            ],
            "answer": 0,
            "evidence": "completely forgotten to print allergy cards for the brownies",
            "whyWrong": {
              "1": "Cô nói có dư đĩa giấy từ tuần trước.",
              "2": "Mức giá hai bảng một miếng được nhận xét là hợp lý và hiệu quả."
            },
            "fixTip": "Chú ý thông tin sau 'I felt awful though' vì đó là sự cố thật sự.",
            "vocabTags": [
              "allergy cards",
              "wildlife bake sale",
              "paper plates"
            ]
          },
          {
            "id": "b1-t1-q13",
            "num": 13,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What prevents Callum from signing up for the beach cleanup right now?",
            "options": [
              "He has a football match on Sunday",
              "He is waiting to hear from his manager",
              "He cannot afford the bus ticket"
            ],
            "answer": 1,
            "evidence": "my café manager still hasn't replied about swapping my Sunday shift",
            "whyWrong": {
              "0": "Trận bóng đã được dời sang tháng sau.",
              "2": "Xe buýt sinh viên lần này hoàn toàn miễn phí."
            },
            "fixTip": "Tách riêng yếu tố đã giải quyết ('aren't an issue') với lý do thực sự sau 'holding off because'.",
            "vocabTags": [
              "holding off",
              "swapping my Sunday shift",
              "beach cleanup"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "gap",
        "title": "Part 3 — Note completion",
        "instructions": "You will hear a volunteer coordinator giving a briefing about the Riverside Seed Library. For each question, write the missing information in the numbered space.",
        "multiExtract": false,
        "formTitle": "Riverside Seed Library — Volunteer Briefing",
        "script": [
          {
            "qId": "b1-t1-q14",
            "speaker": "Claire Bennett",
            "voice": "female_uk",
            "text": "Welcome everyone to the Riverside Seed Library briefing! Before we step outside, let me cover the key details you'll need this spring."
          },
          {
            "qId": "b1-t1-q14",
            "speaker": "Claire Bennett",
            "voice": "female_uk",
            "text": "We sort donations behind closed doors on Mondays and stay shut on Thursdays. Visitors can borrow seed packets free of charge on Tuesday mornings and Wednesday afternoons."
          },
          {
            "qId": "b1-t1-q15",
            "speaker": "Claire Bennett",
            "voice": "female_uk",
            "text": "If you cycle here, the bike shed near the main gate is closed for repairs this month. Instead, please park bicycles beside the fountain near the glass greenhouse so deliveries aren't blocked."
          },
          {
            "qId": "b1-t1-q16",
            "speaker": "Claire Bennett",
            "voice": "female_uk",
            "text": "Our catalogue is expanding quickly. Last year we lent thirty herb varieties, and by next autumn we're hoping to reach sixty. Our immediate goal before June is to offer 45 different herb varieties."
          },
          {
            "qId": "b1-t1-q17",
            "speaker": "Claire Bennett",
            "voice": "female_uk",
            "text": "Anyone wishing to borrow our rare heritage tomato seeds must first attend a twenty-minute talk on composting, where we demonstrate turning kitchen waste into rich garden soil."
          },
          {
            "qId": "b1-t1-q18",
            "speaker": "Claire Bennett",
            "voice": "female_uk",
            "text": "One practical safety reminder: we hand out clean aprons and spare rubber boots if needed, though please never wear sandals to a shift, because the stone potting floor gets very damp and slippery."
          },
          {
            "qId": "b1-t1-q19",
            "speaker": "Claire Bennett",
            "voice": "female_uk",
            "text": "Finally, if you enjoy working with primary school classes and would like to lead garden visits, send a quick email to our education coordinator at morton, spelt M-O-R-T-O-N, at greenspace.org. Let's head out for a quick tour!"
          }
        ],
        "questions": [
          {
            "id": "b1-t1-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Seed packets can be borrowed for free on ______ mornings and Wednesday afternoons.",
            "hint": "Thứ trong tuần (vd: Friday)",
            "answer": "Tuesday",
            "accept": [
              "Tuesday",
              "Tuesdays",
              "tuesday"
            ],
            "evidence": "borrow seed packets free of charge on Tuesday mornings and Wednesday afternoons",
            "whyWrong": "Dễ nhầm sang Monday (ngày chỉ phân loại hạt kín) hoặc Thursday (ngày đóng cửa).",
            "fixTip": "Nghe chính xác cụm 'borrow seed packets free of charge' để lấy đúng ngày trong tuần.",
            "vocabTags": [
              "seed packets",
              "free of charge",
              "sorting donations"
            ]
          },
          {
            "id": "b1-t1-q15",
            "num": 15,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Volunteers should park their bicycles beside the ______ near the greenhouse.",
            "hint": "Một danh từ địa điểm (1 từ)",
            "answer": "fountain",
            "accept": [
              "fountain",
              "the fountain",
              "old fountain"
            ],
            "evidence": "park bicycles beside the fountain near the glass greenhouse",
            "whyWrong": "Bẫy thường gặp là điền 'shed' hoặc 'main gate', nhưng nhà xe cạnh cổng chính đang sửa.",
            "fixTip": "Chờ từ chỉ phương án thay thế sau 'Instead, please park bicycles beside'.",
            "vocabTags": [
              "fountain",
              "glass greenhouse",
              "bike shed"
            ]
          },
          {
            "id": "b1-t1-q16",
            "num": 16,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The library's target before June is to offer ______ different herb varieties.",
            "hint": "Con số (vd: 50)",
            "answer": "45",
            "accept": [
              "45",
              "forty-five",
              "forty five"
            ],
            "evidence": "goal before June is to offer 45 different herb varieties",
            "whyWrong": "30 là số lượng năm ngoái, còn 60 là mục tiêu xa vào mùa thu năm sau.",
            "fixTip": "Ghi cả ba mốc thời gian (last year / next autumn / before June) để chọn đúng con số.",
            "vocabTags": [
              "herb varieties",
              "immediate goal",
              "catalogue"
            ]
          },
          {
            "id": "b1-t1-q17",
            "num": 17,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Borrowers wanting rare tomato seeds must attend a short talk on ______.",
            "hint": "Danh từ/danh động từ (1 từ)",
            "answer": "composting",
            "accept": [
              "composting",
              "Composting"
            ],
            "evidence": "attend a twenty-minute talk on composting",
            "whyWrong": "Có thể nhầm với 'tomato' hoặc 'soil' thay vì chủ đề chính của buổi nói chuyện 20 phút.",
            "fixTip": "Chú ý phần giải thích phía sau 'turning kitchen waste into rich garden soil' giúp khẳng định từ composting.",
            "vocabTags": [
              "composting",
              "kitchen waste",
              "heritage tomato seeds"
            ]
          },
          {
            "id": "b1-t1-q18",
            "num": 18,
            "type": "gap",
            "skill": "negation",
            "prompt": "New helpers must NOT wear ______ during shifts because the floor gets damp.",
            "hint": "Tên loại giày dép (1 từ)",
            "answer": "sandals",
            "accept": [
              "sandals",
              "Sandals",
              "open sandals"
            ],
            "evidence": "please never wear sandals to a shift",
            "whyWrong": "Tạp dề (aprons) và ủng cao su (rubber boots) là đồ được phát thêm, không phải vật bị cấm.",
            "fixTip": "Nghe sát từ phủ định 'never wear' để không điền nhầm đồ bảo hộ được phép mang.",
            "vocabTags": [
              "sandals",
              "potting floor",
              "rubber boots"
            ]
          },
          {
            "id": "b1-t1-q19",
            "num": 19,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Volunteers interested in leading school visits should email ______@greenspace.org.",
            "hint": "Tên người được đánh vần",
            "answer": "morton",
            "accept": [
              "morton",
              "Morton",
              "morton@greenspace.org"
            ],
            "evidence": "morton, spelt M-O-R-T-O-N, at greenspace.org",
            "whyWrong": "Lỗi phổ biến là viết sai chính tả thành 'martin' hoặc 'moreton' khi không theo dõi nhịp đánh vần.",
            "fixTip": "Viết từng chữ cái theo đúng nhịp phát âm M-O-R-T-O-N và kiểm tra trước khi chuyển câu.",
            "vocabTags": [
              "education coordinator",
              "school visits",
              "spelt"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Radio interview",
        "instructions": "You will hear a radio interview with Nadia Okafor, a university student who created a rooftop pollinator garden. For each question, choose the correct answer (A, B, or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "b1-t1-q20",
            "speaker": "Liam Fraser",
            "voice": "male_uk",
            "text": "My guest today is Nadia Okafor, who turned an empty college rooftop into a buzzing pollinator garden. Nadia, what first made you apply for that space?"
          },
          {
            "qId": "b1-t1-q20",
            "speaker": "Nadia Okafor",
            "voice": "female_au",
            "text": "People assume I wanted to grow cheap vegetables for the canteen or build a sunny study café. Actually, both ideas came months later from friends. Originally I simply needed a quiet, sunny spot upstairs where I could observe local bee species for my biology project."
          },
          {
            "qId": "b1-t1-q21",
            "speaker": "Liam Fraser",
            "voice": "male_uk",
            "text": "And you had to pitch the idea to the college committee. What surprised you most about that meeting?"
          },
          {
            "qId": "b1-t1-q21",
            "speaker": "Nadia Okafor",
            "voice": "female_au",
            "text": "I walked in expecting an immediate refusal because of roof safety rules. The budget they approved was modest—definitely less than I hoped—and they let volunteers plant light trays ourselves instead of demanding expensive builders. What shocked me most was that they didn't turn the idea down straight away."
          },
          {
            "qId": "b1-t1-q22",
            "speaker": "Liam Fraser",
            "voice": "male_uk",
            "text": "Getting soil up four floors sounds exhausting. How did you solve that?"
          },
          {
            "qId": "b1-t1-q22",
            "speaker": "Nadia Okafor",
            "voice": "female_au",
            "text": "The maintenance lift was only available at six in the morning, and hydroponic plants without soil cost far too much. So we formed human chains along the stairwell on Saturday mornings, passing small manageable bags up floor by floor."
          },
          {
            "qId": "b1-t1-q23",
            "speaker": "Liam Fraser",
            "voice": "male_uk",
            "text": "Things look vibrant now, though I imagine winter tested everyone."
          },
          {
            "qId": "b1-t1-q23",
            "speaker": "Nadia Okafor",
            "voice": "female_au",
            "text": "It certainly did. Most hardy flowers survived the frost, and a core group kept checking the drains every week. Nothing grew visibly for months, which taught me that steady planning matters far more than chasing instant results."
          },
          {
            "qId": "b1-t1-q24",
            "speaker": "Liam Fraser",
            "voice": "male_uk",
            "text": "I heard your very first honey jar at the charity market caused quite a scene!"
          },
          {
            "qId": "b1-t1-q24",
            "speaker": "Nadia Okafor",
            "voice": "female_au",
            "text": "We only made a tiny sum, so nobody's retiring rich! Still, a queue wrapped around the courtyard within minutes, and the baker next door offered fresh loaves in return for a jar. I mention it whenever people doubt how fast neighbourhood support can grow."
          },
          {
            "qId": "b1-t1-q25",
            "speaker": "Liam Fraser",
            "voice": "male_uk",
            "text": "For listeners hoping to launch a green project on their own campus, what's your top piece of advice?"
          },
          {
            "qId": "b1-t1-q25",
            "speaker": "Nadia Okafor",
            "voice": "female_au",
            "text": "You don't need a full year's funding before approaching staff, and honestly every living project demands weekly care. Pick one small visible corner, plant a single raised bed, and others will soon ask how they can join in."
          }
        ],
        "questions": [
          {
            "id": "b1-t1-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why did Nadia originally apply to use the college rooftop?",
            "options": [
              "To find a quiet place for biology observations",
              "To grow cheap vegetables for the canteen",
              "To create an outdoor study café"
            ],
            "answer": 0,
            "evidence": "needed a quiet, sunny spot upstairs where I could observe local bee species",
            "whyWrong": {
              "1": "Trồng rau cho căng-tin là ý tưởng nảy ra từ bạn bè nhiều tháng sau.",
              "2": "Quán cà phê học ngoài trời cũng không phải mục đích ban đầu của Nadia."
            },
            "fixTip": "Tìm mốc 'Originally I simply needed' để phân biệt động cơ đầu tiên với ý tưởng về sau.",
            "vocabTags": [
              "pollinator garden",
              "bee species",
              "biology project"
            ]
          },
          {
            "id": "b1-t1-q21",
            "num": 21,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What surprised Nadia most when she pitched her idea to the college committee?",
            "options": [
              "They approved more money than she asked for",
              "They required professional builders for every tray",
              "They did not reject the proposal straight away"
            ],
            "answer": 2,
            "evidence": "they didn't turn the idea down straight away",
            "whyWrong": {
              "0": "Ngân sách được duyệt khá khiêm tốn, thấp hơn mức cô kỳ vọng.",
              "1": "Hội đồng cho phép tình nguyện viên tự trồng các khay nhẹ thay vì thuê thợ chuyên nghiệp."
            },
            "fixTip": "Nghe chính xác câu chốt 'What shocked me most was' cùng dạng phủ định 'didn't turn the idea down'.",
            "vocabTags": [
              "immediate refusal",
              "modest budget",
              "turn down"
            ]
          },
          {
            "id": "b1-t1-q22",
            "num": 22,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How did Nadia solve the problem of carrying heavy soil upstairs?",
            "options": [
              "By using the maintenance lift every morning",
              "By passing small bags up the stairs in teams",
              "By choosing plants that grow without soil"
            ],
            "answer": 1,
            "evidence": "formed human chains along the stairwell on Saturday mornings, passing small manageable bags up",
            "whyWrong": {
              "0": "Thang máy kỹ thuật chỉ mở lúc 6 giờ sáng nên cô không dùng.",
              "2": "Cây thủy canh không đất quá đắt đỏ."
            },
            "fixTip": "Diễn giải 'human chains along the stairwell' tương ứng với 'passing small bags up the stairs in teams'.",
            "vocabTags": [
              "human chains",
              "stairwell",
              "manageable bags"
            ]
          },
          {
            "id": "b1-t1-q23",
            "num": 23,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Nadia say the winter months taught her?",
            "options": [
              "Students quickly abandon outdoor projects in winter",
              "Frost easily ruins rooftop flower beds",
              "Steady planning matters more than quick growth"
            ],
            "answer": 2,
            "evidence": "steady planning matters far more than chasing instant results",
            "whyWrong": {
              "0": "Nhóm nòng cốt vẫn đều đặn kiểm tra ống thoát nước mỗi tuần.",
              "1": "Đa số loài hoa chịu lạnh đều sống sót qua đợt sương giá."
            },
            "fixTip": "Chú ý bài học rút ra sau 'which taught me that' để không bị hút vào thông tin phụ về sương giá.",
            "vocabTags": [
              "hardy flowers",
              "core group",
              "instant results"
            ]
          },
          {
            "id": "b1-t1-q24",
            "num": 24,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why does Nadia mention the first honey jar sold at the charity market?",
            "options": [
              "To show how quickly community support grew",
              "To prove the garden now earns a large profit",
              "To explain why bees prefer market flowers"
            ],
            "answer": 0,
            "evidence": "how fast neighbourhood support can grow",
            "whyWrong": {
              "1": "Cô nói rõ chỉ thu được một khoản tiền nhỏ, không hề lãi lớn.",
              "2": "Cô không nhắc tới việc ong thích hoa ở khu chợ."
            },
            "fixTip": "Nghe câu giải thích mục đích kể chuyện 'I mention it whenever people doubt...'.",
            "vocabTags": [
              "charity market",
              "courtyard",
              "neighbourhood support"
            ]
          },
          {
            "id": "b1-t1-q25",
            "num": 25,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What advice does Nadia give to students hoping to start a green project?",
            "options": [
              "Secure a full year's budget before speaking to staff",
              "Start with one small visible corner others can join",
              "Choose plants that need zero weekly attention"
            ],
            "answer": 1,
            "evidence": "Pick one small visible corner, plant a single raised bed",
            "whyWrong": {
              "0": "Cô khẳng định không cần có ngân sách cả năm trước khi trao đổi với nhà trường.",
              "2": "Mọi dự án cây xanh đều cần chăm sóc hằng tuần."
            },
            "fixTip": "Ghi lại câu mệnh lệnh khuyên trực tiếp của khách mời ở cuối phần phỏng vấn.",
            "vocabTags": [
              "raised bed",
              "visible corner",
              "weekly care"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "b1-t2",
    "level": "B1",
    "index": 2,
    "free": true,
    "durationMin": 30,
    "title": "Smart Travel Apps & Hostel Reviews",
    "topic": "Technology & Travel",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Seven short extracts",
        "instructions": "For each question, choose the correct answer (A, B, or C). You will hear seven short unrelated recordings about travel apps and hostel stays.",
        "multiExtract": true,
        "script": [
          {
            "qId": "b1-t2-q1",
            "speaker": "Kieran",
            "voice": "male_uk",
            "text": "Good news for train travellers using the RailEase app this week. Students always get 15 percent off single fares, and group tickets for four save 25 percent."
          },
          {
            "qId": "b1-t2-q1",
            "speaker": "Kieran",
            "voice": "male_uk",
            "text": "Until Sunday night, enter code OFFPEAK to take 30 percent off any off-peak return journey across the region."
          },
          {
            "qId": "b1-t2-q2",
            "speaker": "Elena",
            "voice": "female_us",
            "text": "Did you find that hostel app helpful in Porto? The room photos matched what we got, didn't they?"
          },
          {
            "qId": "b1-t2-q2",
            "speaker": "Marco",
            "voice": "male_au",
            "text": "Yes, and free cancellation was crystal clear too. My only annoyance is that the cached street views freeze for half a minute whenever your phone loses mobile signal."
          },
          {
            "qId": "b1-t2-q3",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "I panicked thinking I'd dropped my portable charger under the café table by the station, so I even walked back to the hostel reception desk to check lost property."
          },
          {
            "qId": "b1-t2-q3",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "Ten minutes ago the train guard phoned to say a cleaner found it tucked inside the magazine pocket on coach four."
          },
          {
            "qId": "b1-t2-q4",
            "speaker": "Devon",
            "voice": "male_us",
            "text": "Before booking Bayview Hostel, check this review from last month. The airport shuttle runs right on time and the digital keypad lockers are rock solid."
          },
          {
            "qId": "b1-t2-q4",
            "speaker": "Devon",
            "voice": "male_us",
            "text": "Just don't count on the free breakfast after nine in the morning—by 9:05, there wasn't even a slice of toast left."
          },
          {
            "qId": "b1-t2-q5",
            "speaker": "Tariq",
            "voice": "male_uk",
            "text": "My friends teased me for downloading an offline voice-translator pack before our trip, saying it would eat up storage. Sure, it read one baking word strangely and made the baker laugh."
          },
          {
            "qId": "b1-t2-q5",
            "speaker": "Tariq",
            "voice": "male_uk",
            "text": "Still, when I needed to explain my brother's peanut allergy in a busy market, that app handled the whole awkward moment smoothly."
          },
          {
            "qId": "b1-t2-q6",
            "speaker": "Sophie",
            "voice": "female_au",
            "text": "Initially I booked three nights at the seaside hostel, though I secretly wished I could stay a full week by the beach."
          },
          {
            "qId": "b1-t2-q6",
            "speaker": "Sophie",
            "voice": "female_au",
            "text": "Because strong winds cancelled our Thursday ferry, we ended up extending our stay by two extra nights, so it turned into five nights altogether."
          },
          {
            "qId": "b1-t2-q7",
            "speaker": "Grace",
            "voice": "female_us",
            "text": "Attention TripNote app users: tonight's update improves map speed, and it will also reset lists stored only on your device."
          },
          {
            "qId": "b1-t2-q7",
            "speaker": "Grace",
            "voice": "female_us",
            "text": "Before updating, open Settings and tap Cloud Sync so you keep a safe copy of all your saved itineraries and hostel notes."
          }
        ],
        "questions": [
          {
            "id": "b1-t2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What discount does the RailEase app offer on off-peak return tickets this week?",
            "options": [
              "15 percent",
              "25 percent",
              "30 percent"
            ],
            "answer": 2,
            "evidence": "take 30 percent off any off-peak return journey",
            "whyWrong": {
              "0": "15% là mức giảm thường xuyên cho vé lẻ sinh viên.",
              "1": "25% chỉ áp dụng cho vé nhóm bốn người."
            },
            "fixTip": "Ghép đúng từng phần trăm với loại vé (single / group / off-peak return).",
            "vocabTags": [
              "off-peak return",
              "group tickets",
              "promo code"
            ]
          },
          {
            "id": "b1-t2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Which feature of the hostel booking app does Marco dislike?",
            "options": [
              "The offline maps are slow to load",
              "The cancellation policy is confusing",
              "The room photos look misleading"
            ],
            "answer": 0,
            "evidence": "cached street views freeze for half a minute whenever your phone loses mobile signal",
            "whyWrong": {
              "1": "Anh khẳng định chính sách hủy miễn phí rất rõ ràng.",
              "2": "Cả hai đều đồng ý ảnh phòng khớp với thực tế."
            },
            "fixTip": "Nối 'cached street views freeze' với 'offline maps are slow to load'.",
            "vocabTags": [
              "cached street views",
              "mobile signal",
              "free cancellation"
            ]
          },
          {
            "id": "b1-t2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Where did Hannah actually leave her portable phone charger?",
            "options": [
              "Beside the hostel reception desk",
              "Inside a magazine pocket on the train",
              "Under the café table near the station"
            ],
            "answer": 1,
            "evidence": "found it tucked inside the magazine pocket on coach four",
            "whyWrong": {
              "0": "Cô chỉ quay lại quầy lễ tân để hỏi đồ thất lạc chứ không để quên ở đó.",
              "2": "Bàn quán cà phê chỉ là nơi cô đoán nhầm lúc đầu."
            },
            "fixTip": "Phân biệt địa điểm người nói nghi ngờ với nơi nhân viên tàu xác nhận tìm thấy.",
            "vocabTags": [
              "portable charger",
              "lost property",
              "magazine pocket"
            ]
          },
          {
            "id": "b1-t2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does the Bayview Hostel review warn travellers NOT to rely on?",
            "options": [
              "The free breakfast after 9 am",
              "The airport shuttle timetable",
              "The digital keypad lockers"
            ],
            "answer": 0,
            "evidence": "don't count on the free breakfast after nine in the morning",
            "whyWrong": {
              "1": "Xe đưa đón sân bay được đánh giá là chạy rất đúng giờ.",
              "2": "Tủ khóa bàn phím số hoạt động an toàn, chắc chắn."
            },
            "fixTip": "Nghe cụm cảnh báo 'Just don't count on...' để chốt phương án đúng.",
            "vocabTags": [
              "count on",
              "airport shuttle",
              "keypad lockers"
            ]
          },
          {
            "id": "b1-t2-q5",
            "num": 5,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Tariq feel about using the voice-translation app abroad?",
            "options": [
              "Embarrassed by its pronunciation mistake",
              "Frustrated that it used too much storage",
              "Grateful it helped him solve a tricky situation"
            ],
            "answer": 2,
            "evidence": "handled the whole awkward moment smoothly",
            "whyWrong": {
              "0": "Lỗi phát âm chỉ khiến người thợ bánh bật cười chứ không làm anh xấu hổ.",
              "1": "Chỉ bạn bè anh trêu rằng gói offline sẽ tốn bộ nhớ, còn anh vẫn đánh giá cao công dụng."
            },
            "fixTip": "Tập trung vào kết quả sau từ 'Still' để hiểu cảm nhận chung của người nói.",
            "vocabTags": [
              "voice-translator pack",
              "peanut allergy",
              "awkward moment"
            ]
          },
          {
            "id": "b1-t2-q6",
            "num": 6,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many nights did Sophie actually stay at the seaside hostel?",
            "options": [
              "3",
              "5",
              "7"
            ],
            "answer": 1,
            "evidence": "turned into five nights altogether",
            "whyWrong": {
              "0": "3 đêm là lịch đặt ban đầu trước khi phà bị hủy.",
              "2": "7 đêm (một tuần) chỉ là mong muốn ban đầu của Sophie."
            },
            "fixTip": "Nghe phép cộng 'three nights' cộng 'two extra nights' để chốt 'five nights altogether'.",
            "vocabTags": [
              "extending our stay",
              "seaside hostel",
              "cancelled ferry"
            ]
          },
          {
            "id": "b1-t2-q7",
            "num": 7,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the main purpose of the TripNote app announcement?",
            "options": [
              "To explain how to back up saved travel plans",
              "To apologise for a slow map feature",
              "To promote a new hostel booking deal"
            ],
            "answer": 0,
            "evidence": "keep a safe copy of all your saved itineraries and hostel notes",
            "whyWrong": {
              "1": "Bản cập nhật cải thiện tốc độ bản đồ, không phải lời xin lỗi.",
              "2": "Thông báo không quảng cáo ưu đãi đặt phòng mới."
            },
            "fixTip": "Chú ý hướng dẫn hành động ở câu cuối ('open Settings and tap Cloud Sync').",
            "vocabTags": [
              "saved itineraries",
              "Cloud Sync",
              "reset lists"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "mcq",
        "title": "Part 2 — Six short dialogues",
        "instructions": "For each question, choose the correct answer (A, B, or C). You will hear six short conversations testing attitude, agreement, gist, and feeling.",
        "multiExtract": true,
        "script": [
          {
            "qId": "b1-t2-q8",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Should we download MetroGo or WanderGrid for our trip to Lisbon? MetroGo highlights cheap night buses really clearly."
          },
          {
            "qId": "b1-t2-q8",
            "speaker": "Sam",
            "voice": "male_us",
            "text": "True, and it even shows quiet hours for museums. What's special about WanderGrid?"
          },
          {
            "qId": "b1-t2-q8",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "It marks steep hills and long flights of stairs across the old town, so we won't drag heavy suitcases straight uphill to our hostel."
          },
          {
            "qId": "b1-t2-q8",
            "speaker": "Sam",
            "voice": "male_us",
            "text": "Sold! My shoulders thank you already."
          },
          {
            "qId": "b1-t2-q9",
            "speaker": "Maya",
            "voice": "female_us",
            "text": "Look at the reviews for Pine Ridge Hostel. Several guests complain about corridor doors banging shut after midnight."
          },
          {
            "qId": "b1-t2-q9",
            "speaker": "Leo",
            "voice": "male_uk",
            "text": "Oof, that would drive me crazy—I'm such a light sleeper, and I hate weak showers too. Good thing the water pressure gets five stars."
          },
          {
            "qId": "b1-t2-q9",
            "speaker": "Maya",
            "voice": "female_us",
            "text": "One review also warns you have to walk ten minutes uphill from the tram stop. Honestly, I don't mind stretching my legs."
          },
          {
            "qId": "b1-t2-q9",
            "speaker": "Leo",
            "voice": "male_uk",
            "text": "Same here—fresh mountain air beats being stuck next to a noisy highway."
          },
          {
            "qId": "b1-t2-q10",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "I'm comparing eSIM data plans for our week in Madrid. The nine-euro pack lasts ten full days and doesn't block video calls."
          },
          {
            "qId": "b1-t2-q10",
            "speaker": "Tessa",
            "voice": "female_uk",
            "text": "Sounds ideal—why aren't you hitting buy?"
          },
          {
            "qId": "b1-t2-q10",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "Look at the tiny footnote: tethering isn't included, so I couldn't connect my laptop via hotspot to upload my work files."
          },
          {
            "qId": "b1-t2-q10",
            "speaker": "Tessa",
            "voice": "female_uk",
            "text": "Oh, definitely skip it and get the twelve-euro one instead."
          },
          {
            "qId": "b1-t2-q11",
            "speaker": "Priya",
            "voice": "female_au",
            "text": "After that four-hour overnight train delay, I braced myself for weeks of uploading receipts and emailing forms just to claim compensation."
          },
          {
            "qId": "b1-t2-q11",
            "speaker": "Noah",
            "voice": "male_us",
            "text": "Did the rail company app make you jump through hoops too?"
          },
          {
            "qId": "b1-t2-q11",
            "speaker": "Priya",
            "voice": "female_au",
            "text": "Not at all! I snapped one photo of my QR ticket and the refund hit my bank account before my morning coffee had even cooled."
          },
          {
            "qId": "b1-t2-q11",
            "speaker": "Noah",
            "voice": "male_us",
            "text": "Incredible—I'm downloading that right now."
          },
          {
            "qId": "b1-t2-q12",
            "speaker": "Jack",
            "voice": "male_uk",
            "text": "Well, this pod hostel is better than I imagined. The receptionist waited up smiling, and the shared kitchen has every pan we need."
          },
          {
            "qId": "b1-t2-q12",
            "speaker": "Lina",
            "voice": "female_us",
            "text": "Definitely agree on the staff and the spotless cooker. I'm just not sold on the sleeping capsules—the ceiling feels a bit tight when you sit up."
          },
          {
            "qId": "b1-t2-q12",
            "speaker": "Jack",
            "voice": "male_uk",
            "text": "Really? I thought it felt cosy with the reading lamp and curtain shut."
          },
          {
            "qId": "b1-t2-q12",
            "speaker": "Lina",
            "voice": "female_us",
            "text": "Maybe I'll get used to it by tomorrow night."
          },
          {
            "qId": "b1-t2-q13",
            "speaker": "Ruth",
            "voice": "female_uk",
            "text": "I've saved the offline rail timetables and found tickets for the botanical garden in Prague. What should I tackle next?"
          },
          {
            "qId": "b1-t2-q13",
            "speaker": "Adam",
            "voice": "male_uk",
            "text": "Wait—before paying for anything else, measure that backpack against the airline's strict under-seat rules so you don't get hit with a gate fee."
          },
          {
            "qId": "b1-t2-q13",
            "speaker": "Ruth",
            "voice": "female_uk",
            "text": "Oh! Good catch, I'll grab a tape measure tonight."
          }
        ],
        "questions": [
          {
            "id": "b1-t2-q8",
            "num": 8,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Claire prefer WanderGrid for their trip to Lisbon?",
            "options": [
              "It shows cheap night buses",
              "It identifies steep streets and stairs",
              "It lists quiet museum hours"
            ],
            "answer": 1,
            "evidence": "marks steep hills and long flights of stairs across the old town",
            "whyWrong": {
              "0": "Tính năng xe buýt đêm giá rẻ thuộc về ứng dụng MetroGo.",
              "2": "Giờ vắng khách ở bảo tàng cũng là tính năng của MetroGo."
            },
            "fixTip": "Tách rõ hai ứng dụng được nhắc tới và nối 'flights of stairs' với 'steep streets and stairs'.",
            "vocabTags": [
              "steep hills",
              "flights of stairs",
              "heavy suitcases"
            ]
          },
          {
            "id": "b1-t2-q9",
            "num": 9,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What do Maya and Leo agree is NOT a problem for them at Pine Ridge Hostel?",
            "options": [
              "Noisy corridor doors at night",
              "Weak shower pressure",
              "Walking uphill from the tram stop"
            ],
            "answer": 2,
            "evidence": "walk ten minutes uphill from the tram stop. Honestly, I don't mind",
            "whyWrong": {
              "0": "Leo rất khó ngủ nên tiếng cửa sập sau nửa đêm sẽ làm anh phát điên.",
              "1": "Hai người cũng ghét vòi sen yếu, nhưng nơi này được 5 sao về áp lực nước."
            },
            "fixTip": "Chú ý câu đồng tình 'Same here' sau nhận xét 'I don't mind stretching my legs'.",
            "vocabTags": [
              "light sleeper",
              "water pressure",
              "tram stop"
            ]
          },
          {
            "id": "b1-t2-q10",
            "num": 10,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Why does Ben decide against the cheapest eSIM package?",
            "options": [
              "It does not allow hotspot sharing",
              "It expires after only three days",
              "It blocks video calling apps"
            ],
            "answer": 0,
            "evidence": "tethering isn't included, so I couldn't connect my laptop via hotspot",
            "whyWrong": {
              "1": "Gói này có thời hạn tới mười ngày.",
              "2": "Gói cước không hề chặn cuộc gọi video."
            },
            "fixTip": "Tìm thông tin trong 'tiny footnote' về từ khóa 'tethering' và 'hotspot'.",
            "vocabTags": [
              "eSIM data plans",
              "tethering",
              "hotspot"
            ]
          },
          {
            "id": "b1-t2-q11",
            "num": 11,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Priya imply about the compensation app?",
            "options": [
              "It paid back too little money",
              "It processed her claim faster than expected",
              "It demanded too many scanned receipts"
            ],
            "answer": 1,
            "evidence": "refund hit my bank account before my morning coffee had even cooled",
            "whyWrong": {
              "0": "Cô không phàn nàn về số tiền hoàn lại.",
              "2": "Cô chỉ cần chụp đúng một tấm ảnh vé QR mà thôi."
            },
            "fixTip": "Hiểu lối nói ví von 'before my morning coffee had even cooled' nghĩa là xử lý cực nhanh.",
            "vocabTags": [
              "claim compensation",
              "jump through hoops",
              "refund"
            ]
          },
          {
            "id": "b1-t2-q12",
            "num": 12,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do Jack and Lina disagree about at the pod hostel?",
            "options": [
              "Whether the reception staff are friendly",
              "Whether the kitchen has enough equipment",
              "Whether the sleeping pods feel comfortable"
            ],
            "answer": 2,
            "evidence": "ceiling feels a bit tight when you sit up",
            "whyWrong": {
              "0": "Cả hai đều đồng ý nhân viên lễ tân thân thiện.",
              "1": "Cả hai đều khen nhà bếp sạch sẽ, đầy đủ dụng cụ."
            },
            "fixTip": "Nghe phần tương phản sau 'Definitely agree on... I'm just not sold on...'.",
            "vocabTags": [
              "pod hostel",
              "sleeping capsules",
              "spotless cooker"
            ]
          },
          {
            "id": "b1-t2-q13",
            "num": 13,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Adam advise Ruth to do before booking anything else?",
            "options": [
              "Check her backpack size for the flight",
              "Download offline rail timetables",
              "Buy botanical garden tickets"
            ],
            "answer": 0,
            "evidence": "measure that backpack against the airline's strict under-seat rules",
            "whyWrong": {
              "1": "Ruth đã lưu sẵn lịch tàu ngoại tuyến rồi.",
              "2": "Cô cũng đã tìm vé vườn bách thảo từ trước."
            },
            "fixTip": "Hiểu 'measure that backpack against... under-seat rules' đồng nghĩa với kiểm tra kích thước hành lý xách tay.",
            "vocabTags": [
              "under-seat rules",
              "gate fee",
              "tape measure"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "gap",
        "title": "Part 3 — Note completion",
        "instructions": "You will hear an audio guide played for new guests checking into HarbourView Hostel. For each question, write the missing information in the numbered space.",
        "multiExtract": false,
        "formTitle": "HarbourView Hostel — Smart Stay Guide",
        "script": [
          {
            "qId": "b1-t2-q14",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Hello and welcome to HarbourView Hostel! Here is a quick audio summary of how our building and companion app work together during your stay."
          },
          {
            "qId": "b1-t2-q14",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Our ground-floor café serves breakfast from seven sharp, though quiet hours in all upstairs dormitories run from eleven at night until 6:30 in the morning."
          },
          {
            "qId": "b1-t2-q15",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Returning guests receive a free coffee coupon, and stays of four nights or more include a city bike pass. Anyone who booked directly through our app gets a free ferry voucher at reception."
          },
          {
            "qId": "b1-t2-q16",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "If you arrive early, feel free to store heavy rucksacks in our basement luggage lockers. Each lock requires a coin worth 2 euros, which drops back into your hand once you return the key."
          },
          {
            "qId": "b1-t2-q17",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Avoid queues on the rooftop terrace by reserving a washing machine in advance. Simply open the schedule-maker tab inside the app, labelled planner, and pick an empty slot."
          },
          {
            "qId": "b1-t2-q18",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Phones and tablets may be charged normally beside your pillow, though for fire safety guests must never charge scooters inside the sleeping capsules. Please use the outdoor battery rack in the courtyard."
          },
          {
            "qId": "b1-t2-q19",
            "speaker": "Owen Gallagher",
            "voice": "male_uk",
            "text": "Finally, our Wi-Fi password is harbour, while guests booking our guided coastal walking tours should type promo code compass, spelt C-O-M-P-A-S-S, for ten percent off. Enjoy your stay!"
          }
        ],
        "questions": [
          {
            "id": "b1-t2-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Quiet hours in the dormitories run from 11 pm until ______ am.",
            "hint": "Giờ buổi sáng (vd: 7:00)",
            "answer": "6:30",
            "accept": [
              "6:30",
              "6.30",
              "six thirty",
              "half past six"
            ],
            "evidence": "run from eleven at night until 6:30 in the morning",
            "whyWrong": "7:00 là giờ quán cà phê tầng trệt bắt đầu phục vụ bữa sáng, không phải giờ kết thúc yên lặng.",
            "fixTip": "Nghe sát cặp mốc thời gian đi kèm từ 'from... until...' ở vế sau.",
            "vocabTags": [
              "quiet hours",
              "dormitories",
              "seven sharp"
            ]
          },
          {
            "id": "b1-t2-q15",
            "num": 15,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Guests booking directly in the app receive a free ______ voucher at reception.",
            "hint": "Loại phương tiện (1 từ)",
            "answer": "ferry",
            "accept": [
              "ferry",
              "Ferry"
            ],
            "evidence": "gets a free ferry voucher at reception",
            "whyWrong": "Phiếu cà phê dành cho khách quen quay lại, còn thẻ xe đạp dành cho người ở từ bốn đêm trở lên.",
            "fixTip": "Lọc đúng ưu đãi đi kèm điều kiện 'booked directly through our app'.",
            "vocabTags": [
              "ferry voucher",
              "bike pass",
              "coffee coupon"
            ]
          },
          {
            "id": "b1-t2-q16",
            "num": 16,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Basement luggage lockers require a refundable ______-euro coin.",
            "hint": "Con số (vd: 1)",
            "answer": "2",
            "accept": [
              "2",
              "two",
              "Two",
              "€2",
              "2 euros"
            ],
            "evidence": "requires a coin worth 2 euros",
            "whyWrong": "Có thể nhầm với con số bốn đêm ở câu trước hoặc mức giảm 10% ở phần cuối.",
            "fixTip": "Ghi ngay con số đứng trước chữ 'euros' khi nghe tới 'luggage lockers'.",
            "vocabTags": [
              "luggage lockers",
              "refundable",
              "rucksacks"
            ]
          },
          {
            "id": "b1-t2-q17",
            "num": 17,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Washing machines can be reserved inside the ______ section of the app.",
            "hint": "Tên mục ứng dụng (1 từ)",
            "answer": "planner",
            "accept": [
              "planner",
              "Planner"
            ],
            "evidence": "tab inside the app, labelled planner",
            "whyWrong": "Cụm 'schedule-maker' chỉ là mô tả chức năng, không phải tên nhãn chính thức trên ứng dụng.",
            "fixTip": "Chú ý từ khóa đứng ngay sau 'labelled' để lấy đúng tên mục.",
            "vocabTags": [
              "labelled planner",
              "rooftop terrace",
              "empty slot"
            ]
          },
          {
            "id": "b1-t2-q18",
            "num": 18,
            "type": "gap",
            "skill": "negation",
            "prompt": "For fire safety, guests must NOT charge ______ inside the sleeping capsules.",
            "hint": "Danh từ số nhiều (1 từ)",
            "answer": "scooters",
            "accept": [
              "scooters",
              "Scooters",
              "e-scooters",
              "electric scooters"
            ],
            "evidence": "must never charge scooters inside the sleeping capsules",
            "whyWrong": "Điện thoại và máy tính bảng được sạc bình thường cạnh gối ngủ.",
            "fixTip": "Tách phần được phép ('may be charged') khỏi vật bị cấm sau 'must never charge'.",
            "vocabTags": [
              "fire safety",
              "scooters",
              "battery rack"
            ]
          },
          {
            "id": "b1-t2-q19",
            "num": 19,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Enter promo code ______ to get ten percent off guided coastal walking tours.",
            "hint": "Mã giảm giá được đánh vần",
            "answer": "compass",
            "accept": [
              "compass",
              "Compass",
              "COMPASS"
            ],
            "evidence": "promo code compass, spelt C-O-M-P-A-S-S",
            "whyWrong": "Rất dễ điền nhầm mật khẩu Wi-Fi 'harbour' ngay đầu câu.",
            "fixTip": "Phân biệt 'Wi-Fi password' với 'promo code', và ghi từng chữ cái khi đọc đánh vần.",
            "vocabTags": [
              "promo code",
              "coastal walking tours",
              "Wi-Fi password"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Podcast interview",
        "instructions": "You will hear a podcast interview with Tomás Rivera, developer of the hostel-review app TrueBunk. For each question, choose the correct answer (A, B, or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "b1-t2-q20",
            "speaker": "Hannah Cho",
            "voice": "female_us",
            "text": "Today on Tech & Travel we're speaking with Tomás Rivera, creator of TrueBunk, a review app for backpackers. Tomás, what originally sparked the idea?"
          },
          {
            "qId": "b1-t2-q20",
            "speaker": "Tomás Rivera",
            "voice": "male_us",
            "text": "Luckily I've never lost cash on a fake villa, and I wasn't hired by any hotel chain. It started during a three-country rail trip when I spotted identical sentences copied across dozens of five-star hostel reviews. Something felt seriously dishonest."
          },
          {
            "qId": "b1-t2-q21",
            "speaker": "Hannah Cho",
            "voice": "female_us",
            "text": "So how does TrueBunk keep fake ratings off the platform?"
          },
          {
            "qId": "b1-t2-q21",
            "speaker": "Tomás Rivera",
            "voice": "male_us",
            "text": "We refuse to store passport numbers for privacy reasons, and our tiny team obviously can't phone every hostel worldwide. Instead, you can only unlock the review box after scanning a one-time QR code at reception when you physically check in."
          },
          {
            "qId": "b1-t2-q22",
            "speaker": "Hannah Cho",
            "voice": "female_us",
            "text": "Were hostel owners supportive when you first launched?"
          },
          {
            "qId": "b1-t2-q22",
            "speaker": "Tomás Rivera",
            "voice": "male_us",
            "text": "Not immediately! Our commission stayed tiny, and guests hardly argued about free extras. Their real frustration was our layout—a solitary grumpy score dominated the top line for months, even if ninety other guests loved the place."
          },
          {
            "qId": "b1-t2-q23",
            "speaker": "Hannah Cho",
            "voice": "female_us",
            "text": "Let's talk about noise ratings—some travellers still filter out anything below four stars."
          },
          {
            "qId": "b1-t2-q23",
            "speaker": "Tomás Rivera",
            "voice": "male_us",
            "text": "That misses the point completely. A two-star quietness score might mean brilliant guitar nights for a social solo traveller, even if it's dreadful for someone revising for exams. Lively hostels and calm hostels simply match different crowds."
          },
          {
            "qId": "b1-t2-q24",
            "speaker": "Hannah Cho",
            "voice": "female_us",
            "text": "A huge booking chain reportedly offered to buy TrueBunk last autumn. Why did you say no?"
          },
          {
            "qId": "b1-t2-q24",
            "speaker": "Tomás Rivera",
            "voice": "male_us",
            "text": "I've never regretted passing on that deal, even though the cash would've funded faster expansion. Big sponsors always feel pressure to bury bad reviews for their highest-paying partners, and I worried we'd lose control over keeping feedback honest."
          },
          {
            "qId": "b1-t2-q25",
            "speaker": "Hannah Cho",
            "voice": "female_us",
            "text": "Finally, what new tool should travellers expect in next spring's update?"
          },
          {
            "qId": "b1-t2-q25",
            "speaker": "Tomás Rivera",
            "voice": "male_us",
            "text": "Everyone asks about flight-delay alerts or chat currency converters, though plenty of apps do those already. Next spring we're launching a street-lighting tag showing how bright and safe the walk feels for solo travellers arriving after dark."
          }
        ],
        "questions": [
          {
            "id": "b1-t2-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What first gave Tomás the idea for building TrueBunk?",
            "options": [
              "He lost money on a fake villa booking",
              "He spotted suspiciously similar five-star hostel reviews",
              "A hotel chain asked him to build a review site"
            ],
            "answer": 1,
            "evidence": "spotted identical sentences copied across dozens of five-star hostel reviews",
            "whyWrong": {
              "0": "Anh nói may mắn chưa từng mất tiền vì đặt biệt thự giả.",
              "2": "Không có chuỗi khách sạn nào thuê anh thiết kế trang đánh giá."
            },
            "fixTip": "Nghe phần kể sau 'It started during' để bắt nguồn gốc thật sự của ứng dụng.",
            "vocabTags": [
              "identical sentences",
              "backpackers",
              "dishonest"
            ]
          },
          {
            "id": "b1-t2-q21",
            "num": 21,
            "type": "mcq",
            "skill": "negation",
            "prompt": "How does TrueBunk prevent fake ratings from appearing?",
            "options": [
              "By requiring guests to scan a check-in QR code",
              "By phoning every hostel manager before listing",
              "By storing each traveller's passport number"
            ],
            "answer": 0,
            "evidence": "scanning a one-time QR code at reception when you physically check in",
            "whyWrong": {
              "1": "Nhóm nhỏ không thể gọi điện kiểm tra mọi nhà nghỉ trên thế giới.",
              "2": "Họ từ chối lưu số hộ chiếu để bảo vệ quyền riêng tư."
            },
            "fixTip": "Loại trừ hai biện pháp bị phủ định bằng 'refuse' và 'can't', giữ giải pháp sau 'Instead'.",
            "vocabTags": [
              "one-time QR code",
              "privacy reasons",
              "physically check in"
            ]
          },
          {
            "id": "b1-t2-q22",
            "num": 22,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What complaint did hostel owners make when TrueBunk first launched?",
            "options": [
              "The app charged too much commission per booking",
              "Guests focused unfairly on missing free extras",
              "One negative review stayed visible too prominently"
            ],
            "answer": 2,
            "evidence": "a solitary grumpy score dominated the top line for months",
            "whyWrong": {
              "0": "Mức hoa hồng của ứng dụng được giữ rất nhỏ.",
              "1": "Khách hầu như không tranh cãi về các tiện ích miễn phí."
            },
            "fixTip": "Liên kết 'a solitary grumpy score dominated the top line' với 'One negative review stayed visible too prominently'.",
            "vocabTags": [
              "grumpy score",
              "commission",
              "frustration"
            ]
          },
          {
            "id": "b1-t2-q23",
            "num": 23,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why does Tomás say travellers misunderstand noise ratings?",
            "options": [
              "Quiet hostels are usually far more expensive",
              "Lively and quiet hostels suit different types of guests",
              "Cheap earplugs solve every noise issue"
            ],
            "answer": 1,
            "evidence": "Lively hostels and calm hostels simply match different crowds",
            "whyWrong": {
              "0": "Anh không đề cập chênh lệch giá cả giữa nhà nghỉ yên tĩnh và sôi động.",
              "2": "Anh không nhắc đến việc dùng nút bịt tai."
            },
            "fixTip": "Xem ví dụ người thích nhạc guitar buổi tối đối lập người ôn thi để hiểu quan điểm.",
            "vocabTags": [
              "quietness score",
              "solo traveller",
              "different crowds"
            ]
          },
          {
            "id": "b1-t2-q24",
            "num": 24,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why did Tomás reject the offer from a major booking chain?",
            "options": [
              "He worried it would weaken review honesty",
              "He hoped to build a rival chain across Europe",
              "He needed time to fix bugs before selling"
            ],
            "answer": 0,
            "evidence": "worried we'd lose control over keeping feedback honest",
            "whyWrong": {
              "1": "Anh chỉ nhắc việc số tiền có thể giúp mở rộng nhanh hơn chứ không định dựng chuỗi đối thủ.",
              "2": "Không có chi tiết nào về lỗi kỹ thuật cản trở việc bán ứng dụng."
            },
            "fixTip": "Nghe trực tiếp lý do lo ngại liên quan tới việc nhà tài trợ giấu đánh giá xấu.",
            "vocabTags": [
              "bury bad reviews",
              "highest-paying partners",
              "expansion"
            ]
          },
          {
            "id": "b1-t2-q25",
            "num": 25,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What new feature is Tomás launching next spring?",
            "options": [
              "Automatic flight-delay alerts",
              "Currency conversion inside chat",
              "A safety-lighting tag for evening arrivals"
            ],
            "answer": 2,
            "evidence": "a street-lighting tag showing how bright and safe the walk feels",
            "whyWrong": {
              "0": "Cảnh báo trễ chuyến bay đã có nhiều ứng dụng khác làm.",
              "1": "Đổi tiền tệ trong khung chat cũng không phải tính năng sắp ra mắt."
            },
            "fixTip": "Bắt đúng cụm 'Next spring we're launching' ở câu cuối cùng.",
            "vocabTags": [
              "street-lighting tag",
              "after dark",
              "currency converters"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "b1-t3",
    "level": "B1",
    "index": 3,
    "free": false,
    "durationMin": 30,
    "title": "School Radio Show & Local Music Fest",
    "topic": "Media & Culture",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Seven short extracts",
        "instructions": "For each question, choose the correct answer (A, B, or C). You will hear seven short unrelated recordings about student radio and local music festivals.",
        "multiExtract": true,
        "script": [
          {
            "qId": "b1-t3-q1",
            "speaker": "Oliver",
            "voice": "male_uk",
            "text": "Quick flash for music fans tuning in: voting for Singer of the Year stays open until Tuesday, and refunds for cancelled coaches went out yesterday."
          },
          {
            "qId": "b1-t3-q1",
            "speaker": "Oliver",
            "voice": "male_uk",
            "text": "What you really need to know today is that tonight's acoustic showcase has moved indoors from the town square to Old Mill Hall because heavy rain is forecast."
          },
          {
            "qId": "b1-t3-q2",
            "speaker": "Sonia",
            "voice": "female_au",
            "text": "Listeners keep asking about our weekly schedule on Campus FM. Classical favourites stay on Sunday afternoons at four o'clock."
          },
          {
            "qId": "b1-t3-q2",
            "speaker": "Sonia",
            "voice": "female_au",
            "text": "Our jazz hour used to go out on Thursday evenings at half past six, though starting this week it has permanently shifted to Tuesday evenings at seven."
          },
          {
            "qId": "b1-t3-q3",
            "speaker": "Josh",
            "voice": "male_us",
            "text": "I've got a serious favour to ask before tomorrow's festival soundcheck. My brother lent me his acoustic guitar, and the school music department already dropped off a portable keyboard."
          },
          {
            "qId": "b1-t3-q3",
            "speaker": "Josh",
            "voice": "male_us",
            "text": "Unfortunately our bass amplifier blew a fuse during rehearsal last night—does your band happen to have a spare one I can borrow?"
          },
          {
            "qId": "b1-t3-q4",
            "speaker": "Megan",
            "voice": "female_uk",
            "text": "How did recording the live podcast episode go? Did your microphone cable survive this time?"
          },
          {
            "qId": "b1-t3-q4",
            "speaker": "Evan",
            "voice": "male_uk",
            "text": "Oh yeah, the cables worked fine and I remembered to press save twice. We'll need to re-record one clip though, because drilling from the corridor drowned out Maya's answer right in the middle."
          },
          {
            "qId": "b1-t3-q5",
            "speaker": "Leah",
            "voice": "female_us",
            "text": "Before you head to Greenfield Music Fest tomorrow, remember you can show your QR ticket on your phone—printed paper isn't needed."
          },
          {
            "qId": "b1-t3-q5",
            "speaker": "Leah",
            "voice": "female_us",
            "text": "Professional camera lenses aren't permitted without a press badge, and security staff strictly forbid glass bottles anywhere on the field."
          },
          {
            "qId": "b1-t3-q6",
            "speaker": "Dylan",
            "voice": "male_au",
            "text": "Check ticket prices carefully before the weekend. A single-day student ticket is 18 pounds, and paying at the festival gate for the full weekend will cost you 30 pounds."
          },
          {
            "qId": "b1-t3-q6",
            "speaker": "Dylan",
            "voice": "male_au",
            "text": "If you buy a student weekend pass online before Friday noon, though, the price drops to just 22 pounds."
          },
          {
            "qId": "b1-t3-q7",
            "speaker": "Ruby",
            "voice": "female_uk",
            "text": "My hands were literally shaking outside the dressing room waiting to interview my favourite indie band—I feared awkward one-word replies."
          },
          {
            "qId": "b1-t3-q7",
            "speaker": "Ruby",
            "voice": "female_uk",
            "text": "Within two minutes they were cracking jokes about terrible school dinners and asking us questions back! I walked out grinning from ear to ear."
          }
        ],
        "questions": [
          {
            "id": "b1-t3-q1",
            "num": 1,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the radio presenter mainly informing listeners about?",
            "options": [
              "How to vote for Singer of the Year",
              "A change of venue for an acoustic night",
              "A delay in bus ticket refunds"
            ],
            "answer": 1,
            "evidence": "tonight's acoustic showcase has moved indoors from the town square to Old Mill Hall",
            "whyWrong": {
              "0": "Cuộc bình chọn ca sĩ chỉ được lướt qua như lời nhắc phụ.",
              "2": "Tiền hoàn vé xe buýt đã được gửi đi từ hôm qua."
            },
            "fixTip": "Chú ý cụm dẫn vào trọng tâm tin tức 'What you really need to know today'.",
            "vocabTags": [
              "acoustic showcase",
              "moved indoors",
              "town square"
            ]
          },
          {
            "id": "b1-t3-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "When does the radio station now broadcast its jazz hour?",
            "options": [
              "Tuesday evenings at 7:00",
              "Thursday evenings at 6:30",
              "Sunday afternoons at 4:00"
            ],
            "answer": 0,
            "evidence": "permanently shifted to Tuesday evenings at seven",
            "whyWrong": {
              "1": "Tối thứ Năm lúc 6:30 là khung giờ cũ trước tuần này.",
              "2": "Chiều Chủ nhật lúc 4 giờ là chương trình nhạc cổ điển."
            },
            "fixTip": "Phân biệt khung giờ cũ ('used to go out') với lịch mới sau 'permanently shifted to'.",
            "vocabTags": [
              "jazz hour",
              "permanently shifted",
              "weekly schedule"
            ]
          },
          {
            "id": "b1-t3-q3",
            "num": 3,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which piece of equipment does Josh need to borrow for the rehearsal?",
            "options": [
              "An acoustic guitar",
              "A portable keyboard",
              "A bass amplifier"
            ],
            "answer": 2,
            "evidence": "our bass amplifier blew a fuse",
            "whyWrong": {
              "0": "Anh trai Josh đã cho cậu mượn đàn guitar rồi.",
              "1": "Khoa âm nhạc nhà trường đã chuyển sẵn đàn phím di động."
            },
            "fixTip": "Lọc thiết bị đã có sẵn và tìm vật bị hỏng sau từ 'Unfortunately'.",
            "vocabTags": [
              "bass amplifier",
              "blew a fuse",
              "soundcheck"
            ]
          },
          {
            "id": "b1-t3-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What problem occurred during the live podcast recording?",
            "options": [
              "Building noise interrupted a guest's answer",
              "The host forgot to save the recording",
              "A microphone cable stopped working"
            ],
            "answer": 0,
            "evidence": "drilling from the corridor drowned out Maya's answer",
            "whyWrong": {
              "1": "Evan khẳng định cậu đã nhớ nhấn lưu hai lần.",
              "2": "Các dây cáp micro đều hoạt động bình thường."
            },
            "fixTip": "Hiểu 'drilling from the corridor drowned out' nghĩa là tiếng khoan xây dựng át mất câu trả lời.",
            "vocabTags": [
              "drowned out",
              "drilling",
              "corridor"
            ]
          },
          {
            "id": "b1-t3-q5",
            "num": 5,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which rule must visitors obey at Greenfield Music Fest?",
            "options": [
              "Show a printed paper ticket at the gate",
              "Bring professional camera lenses near the stage",
              "Do not bring glass bottles onto the field"
            ],
            "answer": 2,
            "evidence": "security staff strictly forbid glass bottles anywhere on the field",
            "whyWrong": {
              "0": "Khách chỉ cần xuất trình mã QR trên điện thoại, không cần in vé giấy.",
              "1": "Ống kính máy ảnh chuyên nghiệp bị cấm nếu không có thẻ báo chí."
            },
            "fixTip": "Nghe sát động từ cấm 'strictly forbid' để chọn quy định chính xác.",
            "vocabTags": [
              "strictly forbid",
              "press badge",
              "glass bottles"
            ]
          },
          {
            "id": "b1-t3-q6",
            "num": 6,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How much is a student weekend pass bought online before Friday noon?",
            "options": [
              "£18",
              "£22",
              "£30"
            ],
            "answer": 1,
            "evidence": "price drops to just 22 pounds",
            "whyWrong": {
              "0": "18 bảng là giá vé sinh viên cho một ngày lẻ.",
              "2": "30 bảng là giá mua vé cuối tuần trực tiếp tại cổng."
            },
            "fixTip": "Ghi kèm điều kiện 'online before Friday noon' để không lẫn với vé ngày hay vé mua tại cổng.",
            "vocabTags": [
              "weekend pass",
              "festival gate",
              "single-day ticket"
            ]
          },
          {
            "id": "b1-t3-q7",
            "num": 7,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How did Ruby feel during her interview with her favourite indie band?",
            "options": [
              "Disappointed they gave brief replies",
              "Relieved they were friendly and relaxed",
              "Annoyed about waiting outside too long"
            ],
            "answer": 1,
            "evidence": "walked out grinning from ear to ear",
            "whyWrong": {
              "0": "Việc sợ họ trả lời cộc lốc chỉ là nỗi lo trước khi bước vào phòng.",
              "2": "Cô không bực bội vì chờ đợi mà rất vui vẻ sau buổi phỏng vấn."
            },
            "fixTip": "Dựa vào thành ngữ 'grinning from ear to ear' và chi tiết họ đùa vui để suy luận cảm xúc.",
            "vocabTags": [
              "dressing room",
              "cracking jokes",
              "grinning from ear to ear"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "mcq",
        "title": "Part 2 — Six short dialogues",
        "instructions": "For each question, choose the correct answer (A, B, or C). You will hear six short conversations testing attitude, agreement, gist, and feeling.",
        "multiExtract": true,
        "script": [
          {
            "qId": "b1-t3-q8",
            "speaker": "Grace",
            "voice": "female_us",
            "text": "Play back the new school radio jingle one more time. Did the ending chord cut off too suddenly?"
          },
          {
            "qId": "b1-t3-q8",
            "speaker": "Theo",
            "voice": "male_uk",
            "text": "No, the ending fades smoothly, and you read our station name at a great pace. I'd turn down the first percussion loop though, because it swallows our opening greeting."
          },
          {
            "qId": "b1-t3-q8",
            "speaker": "Grace",
            "voice": "female_us",
            "text": "Fair point—let's drop that track a little and re-export."
          },
          {
            "qId": "b1-t3-q9",
            "speaker": "Lukas",
            "voice": "male_au",
            "text": "What did you think of the headliner's set at the music fest? They stuck mostly to their older tracks, didn't they?"
          },
          {
            "qId": "b1-t3-q9",
            "speaker": "Nina",
            "voice": "female_uk",
            "text": "Yeah, though the crowd shouted every single lyric! What caught me off guard was the energy—online their studio album sounds way too polite, yet live with the brass section they felt unstoppable."
          },
          {
            "qId": "b1-t3-q9",
            "speaker": "Lukas",
            "voice": "male_au",
            "text": "Totally! I'm still buzzing from that encore."
          },
          {
            "qId": "b1-t3-q10",
            "speaker": "Amina",
            "voice": "female_uk",
            "text": "We still need someone to host Monday's early breakfast show. What about Sam? He's already passed studio safety training."
          },
          {
            "qId": "b1-t3-q10",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Sam loves early mornings too, so waking up wouldn't bother him. The snag is he's already presenting both the film chat and Friday's chart show this week, so we shouldn't overload him."
          },
          {
            "qId": "b1-t3-q10",
            "speaker": "Amina",
            "voice": "female_uk",
            "text": "Good point—let's ask Priya instead."
          },
          {
            "qId": "b1-t3-q11",
            "speaker": "Oscar",
            "voice": "male_uk",
            "text": "At five o'clock there's the pop stage or the folk trio tent. The pop queue looks tiny right now, and both tents have shaded benches."
          },
          {
            "qId": "b1-t3-q11",
            "speaker": "Ella",
            "voice": "female_au",
            "text": "Normally I'd vote pop straight away, honestly. Wait—I promised to cheer for my cousin because she joined that folk trio on violin last month!"
          },
          {
            "qId": "b1-t3-q11",
            "speaker": "Oscar",
            "voice": "male_uk",
            "text": "Sold—folk tent it is! I want to hear her solo."
          },
          {
            "qId": "b1-t3-q12",
            "speaker": "Mila",
            "voice": "female_us",
            "text": "Did you read the listener comments on our last podcast? One guy complained the microphone sounded echoey in parts."
          },
          {
            "qId": "b1-t3-q12",
            "speaker": "Rafael",
            "voice": "male_us",
            "text": "Fair note—we'll fix the levels before recording Friday. Honestly I'm thrilled though, because three different listeners requested a follow-up episode about creative careers."
          },
          {
            "qId": "b1-t3-q12",
            "speaker": "Mila",
            "voice": "female_us",
            "text": "Nice! That shows people really listened till the end."
          },
          {
            "qId": "b1-t3-q13",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "Look at the draft poster for Greenfield Fest. The photo of the main tent pops brilliantly, and the committee already approved full-colour printing."
          },
          {
            "qId": "b1-t3-q13",
            "speaker": "Devon",
            "voice": "male_au",
            "text": "Agreed, let's keep the photo and colour ink. I squinted twice trying to locate the festival date down at the bottom, though."
          },
          {
            "qId": "b1-t3-q13",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "You're right—let's move the date right to the top in bigger letters before sending it to print."
          }
        ],
        "questions": [
          {
            "id": "b1-t3-q8",
            "num": 8,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Theo suggest changing in the school radio jingle?",
            "options": [
              "Lowering the volume of the opening drums",
              "Speaking the station name more slowly",
              "Extending the final chord"
            ],
            "answer": 0,
            "evidence": "turn down the first percussion loop though, because it swallows our opening greeting",
            "whyWrong": {
              "1": "Anh khen tốc độ đọc tên đài rất ổn.",
              "2": "Đoạn hợp âm kết thúc mờ dần rất mượt nên không cần sửa."
            },
            "fixTip": "Quy đổi 'turn down the first percussion loop' thành 'lowering the volume of the opening drums'.",
            "vocabTags": [
              "percussion loop",
              "radio jingle",
              "opening greeting"
            ]
          },
          {
            "id": "b1-t3-q9",
            "num": 9,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What surprised Nina about the headliner's live performance?",
            "options": [
              "They played hardly any older songs",
              "The audience stayed unusually quiet",
              "They sounded far livelier than on their album"
            ],
            "answer": 2,
            "evidence": "online their studio album sounds way too polite, yet live with the brass section they felt unstoppable",
            "whyWrong": {
              "0": "Ban nhạc chủ yếu chơi lại các bài cũ.",
              "1": "Khán giả hò hét hát theo từng câu lời bài hát."
            },
            "fixTip": "Bắt cụm 'What caught me off guard' cùng sự tương phản giữa 'studio album' và 'live'.",
            "vocabTags": [
              "headliner",
              "brass section",
              "encore"
            ]
          },
          {
            "id": "b1-t3-q10",
            "num": 10,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why do Amina and Ben decide NOT to pick Sam for Monday's breakfast show?",
            "options": [
              "He hates waking up early",
              "He already hosts two other shows this week",
              "He has not finished studio safety training"
            ],
            "answer": 1,
            "evidence": "already presenting both the film chat and Friday's chart show this week",
            "whyWrong": {
              "0": "Sam thực tế rất thích dậy sớm.",
              "2": "Cậu ấy đã vượt qua khóa huấn luyện an toàn phòng thu rồi."
            },
            "fixTip": "Chú ý từ khóa chỉ trở ngại 'The snag is' để tách khỏi hai điểm cộng ban đầu.",
            "vocabTags": [
              "breakfast show",
              "snag",
              "overload"
            ]
          },
          {
            "id": "b1-t3-q11",
            "num": 11,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Why does Ella decide to visit the folk trio tent at five o'clock?",
            "options": [
              "Her cousin plays violin in the trio",
              "The pop stage queue is far too long",
              "Only the folk tent has shaded benches"
            ],
            "answer": 0,
            "evidence": "my cousin because she joined that folk trio on violin",
            "whyWrong": {
              "1": "Hàng chờ ở sân khấu nhạc pop đang rất ngắn.",
              "2": "Cả hai lều đều có ghế ngồi có mái che nắng."
            },
            "fixTip": "Loại thông tin gây nhiễu về hàng chờ và chỗ ngồi mát, bắt lý do cá nhân sau 'Wait—'.",
            "vocabTags": [
              "folk trio",
              "shaded benches",
              "solo"
            ]
          },
          {
            "id": "b1-t3-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Rafael react to the listener comments on their podcast?",
            "options": [
              "Upset by the complaint about echoey sound",
              "Confused why students liked the ending",
              "Encouraged by requests for a follow-up topic"
            ],
            "answer": 2,
            "evidence": "I'm thrilled though, because three different listeners requested a follow-up episode",
            "whyWrong": {
              "0": "Cậu coi lời góp ý về tiếng vang là hợp lý ('Fair note') và bình tĩnh định chỉnh lại.",
              "1": "Cậu không hề bối rối trước phản hồi của người nghe."
            },
            "fixTip": "Phân biệt thái độ tiếp thu bình thường với cảm xúc tích cực nổi bật sau 'Honestly I'm thrilled'.",
            "vocabTags": [
              "echoey",
              "follow-up episode",
              "creative careers"
            ]
          },
          {
            "id": "b1-t3-q13",
            "num": 13,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do Hannah and Devon agree to change on the festival poster?",
            "options": [
              "Switch to black-and-white printing",
              "Move the date to the top in larger letters",
              "Replace the photo of the main tent"
            ],
            "answer": 1,
            "evidence": "move the date right to the top in bigger letters",
            "whyWrong": {
              "0": "Ủy ban đã phê duyệt in màu hoàn toàn.",
              "2": "Cả hai đều ưng bức ảnh lều chính nên quyết định giữ lại."
            },
            "fixTip": "Nghe câu chốt thống nhất hành động 'You're right—let's...'.",
            "vocabTags": [
              "draft poster",
              "full-colour printing",
              "squinted"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "gap",
        "title": "Part 3 — Note completion",
        "instructions": "You will hear the festival media coordinator briefing student radio reporters at Greenfield Music Fest. For each question, write the missing information in the numbered space.",
        "multiExtract": false,
        "formTitle": "Greenfield Music Fest — Youth Radio Crew Notes",
        "script": [
          {
            "qId": "b1-t3-q14",
            "speaker": "Priya Nair",
            "voice": "female_au",
            "text": "Good morning, Youth Radio Crew! Welcome backstage at Greenfield Music Fest. Let's quickly run through your logistics for the weekend."
          },
          {
            "qId": "b1-t3-q14",
            "speaker": "Priya Nair",
            "voice": "female_au",
            "text": "Portakabin 3 is catering and Portakabin 12 is first aid. You can pick up your press passes and crew badges from Portakabin 7, right next to the west gate."
          },
          {
            "qId": "b1-t3-q15",
            "speaker": "Priya Nair",
            "voice": "female_au",
            "text": "It gets way too loud near the main and dance stages for clean audio. All scheduled artist interviews will therefore take place in the quiet cabin directly behind the acoustic tent."
          },
          {
            "qId": "b1-t3-q16",
            "speaker": "Priya Nair",
            "voice": "female_au",
            "text": "Each band gives us a ten-minute slot altogether, which covers greetings and microphone checks. Please make sure every recorded interview itself lasts no longer than 4 minutes."
          },
          {
            "qId": "b1-t3-q17",
            "speaker": "Priya Nair",
            "voice": "female_au",
            "text": "Never rely on a single memory card all weekend. As soon as you finish editing, upload a backup copy of your audio files straight onto the station's shared online storage, called the cloud."
          },
          {
            "qId": "b1-t3-q18",
            "speaker": "Priya Nair",
            "voice": "female_au",
            "text": "When moving cameras or heavy tripods between stages, please stick to the wooden boardwalks. You must not walk across the lawn, as groundkeepers reseeded that grass yesterday."
          },
          {
            "qId": "b1-t3-q19",
            "speaker": "Priya Nair",
            "voice": "female_au",
            "text": "Finally, email your edited headlines before six each evening to our senior producer Ben Dawson, spelt D-A-W-S-O-N, so we can schedule them for the morning bulletin. Have an awesome festival!"
          }
        ],
        "questions": [
          {
            "id": "b1-t3-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Crew badges should be collected from Portakabin ______ next to the west gate.",
            "hint": "Một con số (vd: 5)",
            "answer": "7",
            "accept": [
              "7",
              "seven",
              "Seven"
            ],
            "evidence": "crew badges from Portakabin 7, right next to the west gate",
            "whyWrong": "Số 3 là nhà bếp (catering) và số 12 là phòng sơ cứu (first aid).",
            "fixTip": "Nghe chính xác số nhà đi kèm cụm 'press passes and crew badges'.",
            "vocabTags": [
              "crew badges",
              "press passes",
              "west gate"
            ]
          },
          {
            "id": "b1-t3-q15",
            "num": 15,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Scheduled artist interviews take place directly behind the ______ tent.",
            "hint": "Tên sân khấu/lều (1 từ)",
            "answer": "acoustic",
            "accept": [
              "acoustic",
              "Acoustic"
            ],
            "evidence": "directly behind the acoustic tent",
            "whyWrong": "Hai sân khấu main và dance quá ồn nên không thể thu âm sạch.",
            "fixTip": "Bắt tên khu vực xuất hiện ngay sau 'directly behind the'.",
            "vocabTags": [
              "artist interviews",
              "acoustic tent",
              "clean audio"
            ]
          },
          {
            "id": "b1-t3-q16",
            "num": 16,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Each recorded interview must last no more than ______ minutes.",
            "hint": "Con số (vd: 5)",
            "answer": "4",
            "accept": [
              "4",
              "four",
              "Four"
            ],
            "evidence": "recorded interview itself lasts no longer than 4 minutes",
            "whyWrong": "10 phút là tổng khung giờ bao gồm cả chào hỏi và kiểm tra micro.",
            "fixTip": "Tách tổng thời gian gặp gỡ khỏi giới hạn của phần ghi âm chính ('recorded interview itself').",
            "vocabTags": [
              "ten-minute slot",
              "microphone checks",
              "recorded interview"
            ]
          },
          {
            "id": "b1-t3-q17",
            "num": 17,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Reporters should save backup copies of audio files on the station's ______.",
            "hint": "Danh từ công nghệ (1 từ)",
            "answer": "cloud",
            "accept": [
              "cloud",
              "the cloud",
              "Cloud"
            ],
            "evidence": "shared online storage, called the cloud",
            "whyWrong": "Thẻ nhớ (memory card) là thứ người nói khuyên không nên phụ thuộc hoàn toàn.",
            "fixTip": "Nghe phần định nghĩa 'shared online storage, called...' để điền đúng từ khóa.",
            "vocabTags": [
              "memory card",
              "backup copy",
              "the cloud"
            ]
          },
          {
            "id": "b1-t3-q18",
            "num": 18,
            "type": "gap",
            "skill": "negation",
            "prompt": "Crew members carrying tripods must NOT walk across the ______.",
            "hint": "Danh từ chỉ mặt đất/cảnh quan (1 từ)",
            "answer": "lawn",
            "accept": [
              "lawn",
              "the lawn",
              "Lawn",
              "grass"
            ],
            "evidence": "must not walk across the lawn",
            "whyWrong": "Lối đi bằng gỗ (wooden boardwalks) là nơi được khuyên đi lại thay vì khu vực cấm.",
            "fixTip": "Chú ý cụm cấm 'must not walk across' để điền đúng tên khu vực mới gieo hạt.",
            "vocabTags": [
              "tripods",
              "wooden boardwalks",
              "lawn"
            ]
          },
          {
            "id": "b1-t3-q19",
            "num": 19,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Send edited headlines before 6 pm each evening to producer Ben ______.",
            "hint": "Họ được đánh vần",
            "answer": "Dawson",
            "accept": [
              "Dawson",
              "dawson",
              "DAWSON"
            ],
            "evidence": "Ben Dawson, spelt D-A-W-S-O-N",
            "whyWrong": "Dễ viết nhầm thành 'lawson' hoặc 'doson' nếu nghe lướt qua âm đầu.",
            "fixTip": "Ghi chính xác từng ký tự D-A-W-S-O-N theo đúng nhịp đánh vần.",
            "vocabTags": [
              "edited headlines",
              "senior producer",
              "morning bulletin"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Radio interview",
        "instructions": "You will hear a radio interview with Freya Lind, founder of the volunteer teenage radio station SoundWave. For each question, choose the correct answer (A, B, or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "b1-t3-q20",
            "speaker": "David Morales",
            "voice": "male_us",
            "text": "Joining me in the studio is Freya Lind, who launched SoundWave, a teen-run radio show connected to this year's music fest. Freya, how did your radio career begin?"
          },
          {
            "qId": "b1-t3-q20",
            "speaker": "Freya Lind",
            "voice": "female_uk",
            "text": "It wasn't planned at all! I never won a journalism contest, and nobody forced my class to record clips. One morning the regular school newsreader caught flu, and my media teacher asked if I dared fill in at short notice for the sports bulletin."
          },
          {
            "qId": "b1-t3-q21",
            "speaker": "David Morales",
            "voice": "male_us",
            "text": "Now you train new student presenters yourself. Is there one strict rule everyone must follow on air?"
          },
          {
            "qId": "b1-t3-q21",
            "speaker": "Freya Lind",
            "voice": "female_uk",
            "text": "I love varied playlists, so we never limit rock or folk tracks, and teachers actually make hilarious phone-in guests. My golden rule is never to read a script word for word like a robot—listeners switch off immediately if you stop sounding human."
          },
          {
            "qId": "b1-t3-q22",
            "speaker": "David Morales",
            "voice": "male_us",
            "text": "I heard you still laugh about the day the studio mixing desk failed live on air."
          },
          {
            "qId": "b1-t3-q22",
            "speaker": "Freya Lind",
            "voice": "female_uk",
            "text": "Yeah, an ancient cable died mid-song—nobody spilt juice near it, I promise! My co-host calmly picked up an acoustic guitar while I chatted with callers for four minutes. It proved our team could stay cool under real pressure, even before the headteacher upgraded our gear later."
          },
          {
            "qId": "b1-t3-q23",
            "speaker": "David Morales",
            "voice": "male_us",
            "text": "Beyond technical skills, what difference has SoundWave made to quieter students who join?"
          },
          {
            "qId": "b1-t3-q23",
            "speaker": "Freya Lind",
            "voice": "female_uk",
            "text": "Some haven't chased paid radio jobs or music-exam grades yet. Still, learners who barely raised a hand in class suddenly spoke clearly across the whole school hall—you can watch their self-confidence grow week by week."
          },
          {
            "qId": "b1-t3-q24",
            "speaker": "David Morales",
            "voice": "male_us",
            "text": "Young audiences increasingly listen to short podcasts instead of live radio. Does that worry you?"
          },
          {
            "qId": "b1-t3-q24",
            "speaker": "Freya Lind",
            "voice": "female_uk",
            "text": "Not really—live radio won't vanish overnight, and we aren't scrambling to film videos either. Habits are shifting, sure, so I'm excited to chop our best interviews into short catch-up clips listeners can play whenever they're on the bus."
          },
          {
            "qId": "b1-t3-q25",
            "speaker": "David Morales",
            "voice": "male_us",
            "text": "And what's your main ambition for partnering with Greenfield Music Fest this summer?"
          },
          {
            "qId": "b1-t3-q25",
            "speaker": "Freya Lind",
            "voice": "female_uk",
            "text": "Alumni donations already paid for our soundproof studio walls, and we have plenty of keen playlist managers. My main goal is giving unknown local teen bands their very first chance to be heard on real town radio."
          }
        ],
        "questions": [
          {
            "id": "b1-t3-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "How did Freya first get involved in school radio?",
            "options": [
              "Her media teacher made every pupil record news",
              "She won a local journalism prize at thirteen",
              "She replaced an absent classmate at short notice"
            ],
            "answer": 2,
            "evidence": "asked if I dared fill in at short notice for the sports bulletin",
            "whyWrong": {
              "0": "Cô khẳng định không ai ép buộc cả lớp phải ghi âm.",
              "1": "Cô chưa từng thắng cuộc thi báo chí địa phương nào."
            },
            "fixTip": "Nghe phần bác bỏ hai lựa chọn đầu bằng 'never' và 'nobody', rồi bắt ý thay thế bạn bị cúm.",
            "vocabTags": [
              "newsreader",
              "fill in",
              "sports bulletin"
            ]
          },
          {
            "id": "b1-t3-q21",
            "num": 21,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What rule does Freya insist every new presenter must follow?",
            "options": [
              "Never read scripts word for word unnaturally",
              "Always play three rock songs every hour",
              "Never invite teachers onto live phone-ins"
            ],
            "answer": 0,
            "evidence": "never to read a script word for word like a robot",
            "whyWrong": {
              "1": "Đài thích danh sách nhạc đa dạng và không áp đặt giới hạn rock hay folk.",
              "2": "Các thầy cô còn thường xuyên làm khách mời gọi điện rất vui nhộn."
            },
            "fixTip": "Chú ý cụm nhấn mạnh 'My golden rule is never to...' để chọn đúng quy tắc bắt buộc.",
            "vocabTags": [
              "golden rule",
              "word for word",
              "phone-in guests"
            ]
          },
          {
            "id": "b1-t3-q22",
            "num": 22,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why does Freya still remember the day the mixing desk broke live on air?",
            "options": [
              "She regrets spilling juice on the controls",
              "It showed her team could handle pressure calmly",
              "It was the only reason the school bought gear"
            ],
            "answer": 1,
            "evidence": "proved our team could stay cool under real pressure",
            "whyWrong": {
              "0": "Không ai làm đổ nước trái cây; một sợi dây cáp cũ tự hỏng giữa bài hát.",
              "2": "Cô nhấn mạnh việc nâng cấp thiết bị diễn ra sau đó, không phải trọng tâm kỷ niệm."
            },
            "fixTip": "Tìm câu đánh giá ý nghĩa sự kiện bắt đầu bằng 'It proved our team...'.",
            "vocabTags": [
              "mixing desk",
              "stay cool",
              "under real pressure"
            ]
          },
          {
            "id": "b1-t3-q23",
            "num": 23,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How has SoundWave mainly helped shy students?",
            "options": [
              "By winning them paid weekend studio jobs",
              "By improving their music-exam grades",
              "By building their confidence speaking to groups"
            ],
            "answer": 2,
            "evidence": "learners who barely raised a hand in class suddenly spoke clearly across the whole school hall",
            "whyWrong": {
              "0": "Một số bạn chưa theo đuổi công việc đài phát thanh có trả lương.",
              "1": "Cô không cho biết điểm thi lý thuyết âm nhạc tăng lên."
            },
            "fixTip": "Hiểu việc học sinh rụt rè nói rõ ràng trước toàn trường chính là xây dựng sự tự tin.",
            "vocabTags": [
              "self-confidence",
              "barely raised a hand",
              "school hall"
            ]
          },
          {
            "id": "b1-t3-q24",
            "num": 24,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Freya feel about listeners shifting to short podcasts?",
            "options": [
              "Worried live radio will disappear quickly",
              "Pleased to create short catch-up clips alongside live shows",
              "Frustrated about having to film video content"
            ],
            "answer": 1,
            "evidence": "excited to chop our best interviews into short catch-up clips",
            "whyWrong": {
              "0": "Cô cho rằng phát thanh trực tiếp sẽ không biến mất ngay lập tức.",
              "2": "Nhóm không hề vội vàng quay video nên cô không bực bội về việc đó."
            },
            "fixTip": "Nhận diện từ chỉ cảm xúc tích cực 'excited to' trong câu giải thích kế hoạch thích nghi.",
            "vocabTags": [
              "catch-up clips",
              "vanish overnight",
              "live radio"
            ]
          },
          {
            "id": "b1-t3-q25",
            "num": 25,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is Freya's main aim for SoundWave's partnership with the music festival?",
            "options": [
              "To give unknown local bands radio exposure",
              "To raise funds for soundproof studio walls",
              "To recruit extra playlist managers"
            ],
            "answer": 0,
            "evidence": "giving unknown local teen bands their very first chance to be heard on real town radio",
            "whyWrong": {
              "1": "Tiền đóng góp của cựu học sinh đã chi trả cho tường cách âm rồi.",
              "2": "Đài đã có sẵn rất nhiều người quản lý danh sách phát nhiệt tình."
            },
            "fixTip": "Bắt cụm mục tiêu trực tiếp 'My main goal is...' ở cuối bài phỏng vấn.",
            "vocabTags": [
              "soundproof studio walls",
              "alumni donations",
              "teen bands"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "b1-t4",
    "level": "B1",
    "index": 4,
    "free": false,
    "durationMin": 30,
    "title": "Healthy Sleep Habits & Exam Stress",
    "topic": "Health & Wellbeing",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Seven short extracts",
        "instructions": "For each question, there are three options. Listen carefully to the seven short recordings about sleep habits and exam preparation, and choose the correct option (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "b1-t4-q1",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "Mum, I'm trying to set up my desk before bed, but I can't find my revision timetable anywhere. I checked inside my school backpack and on the kitchen table already."
          },
          {
            "qId": "b1-t4-q1",
            "speaker": "Mum",
            "voice": "female_uk",
            "text": "Oh, I dusted the kitchen table earlier and didn't want tea spilled on it, so I put your timetable on the bedroom windowsill right behind the curtains."
          },
          {
            "qId": "b1-t4-q2",
            "speaker": "Leo",
            "voice": "male_us",
            "text": "Hey Maya, are you still coming to the library for the late revision group tonight? It starts at half past seven."
          },
          {
            "qId": "b1-t4-q2",
            "speaker": "Maya",
            "voice": "female_us",
            "text": "Actually, I haven't finished my essays yet and my cousin is visiting another town this week, so I'm skipping the group just to catch up on a full eight hours of sleep before tomorrow's mock exam."
          },
          {
            "qId": "b1-t4-q3",
            "speaker": "Ms. Carter",
            "voice": "female_au",
            "text": "Good morning, everyone. Just a reminder about this Thursday's calm breathing session in the drama studio. It was originally planned for 8:30, and doors still open at 8:00, but we are starting at 8:15 a.m. this week so Year 11 students can reach morning assembly by 8:45."
          },
          {
            "qId": "b1-t4-q4",
            "speaker": "Chloe",
            "voice": "female_uk",
            "text": "You actually look wide awake today, Ben! Did drinking hot chocolate at nine finally help you sleep?"
          },
          {
            "qId": "b1-t4-q4",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "Hot chocolate didn't do much, and rock music kept my mind racing. Honestly, the biggest change was leaving my phone charging out in the corridor instead of keeping it beside my pillow."
          },
          {
            "qId": "b1-t4-q5",
            "speaker": "Daniel",
            "voice": "male_uk",
            "text": "Three exams left this week, Nora. You've been studying hard — are you feeling alright about history and literature?"
          },
          {
            "qId": "b1-t4-q5",
            "speaker": "Nora",
            "voice": "female_uk",
            "text": "I've got all the history dates memorized and my essay plans for English Literature feel pretty solid. It's those chemistry equations tomorrow morning that keep waking me up at three in the morning."
          },
          {
            "qId": "b1-t4-q6",
            "speaker": "Dr. Patel",
            "voice": "male_uk",
            "text": "On tonight's teen health corner, plenty of listeners ask whether stretching after dinner or reading paper books under dim light harms sleep. Both are fine. Above all, avoid taking long naps on the sofa after four o'clock, because that steals the tiredness you need at bedtime."
          },
          {
            "qId": "b1-t4-q7",
            "speaker": "Owen",
            "voice": "male_us",
            "text": "Excuse me, how much is this printed student sleep-tracking journal? The sticker on the shelf looks faded."
          },
          {
            "qId": "b1-t4-q7",
            "speaker": "Bookshop Assistant",
            "voice": "female_us",
            "text": "The normal price is nine pounds, and the digital download costs six pounds fifty. With your student ID card, though, the printed journal drops to £7.50 today."
          }
        ],
        "questions": [
          {
            "id": "b1-t4-q1",
            "num": 1,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "Where is Sam's revision timetable right now?",
            "options": [
              "On the kitchen table",
              "On the bedroom windowsill",
              "Inside his school backpack"
            ],
            "answer": 1,
            "evidence": "put your timetable on the bedroom windowsill right behind the curtains",
            "whyWrong": {
              "0": "Sam đã tìm trên bàn bếp và mẹ nói đã dời thời gian biểu khỏi đó để tránh đổ trà.",
              "2": "Sam nói anh ấy đã kiểm tra trong ba lô đi học nhưng không thấy."
            },
            "fixTip": "Nghe kỹ người thứ hai cập nhật vị trí cuối cùng sau khi các chỗ cũ bị loại trừ.",
            "vocabTags": [
              "revision timetable",
              "windowsill",
              "backpack"
            ]
          },
          {
            "id": "b1-t4-q2",
            "num": 2,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why is Maya skipping tonight's late revision group?",
            "options": [
              "She has already finished her essays.",
              "She promised to babysit her cousin.",
              "She wants to catch up on sleep."
            ],
            "answer": 2,
            "evidence": "skipping the group just to catch up on a full eight hours of sleep",
            "whyWrong": {
              "0": "Maya phủ định rõ là chưa làm xong các bài luận (haven't finished my essays yet).",
              "1": "Anh/chị họ của Maya đang đi chơi ở thị trấn khác nên không có chuyện trông trẻ."
            },
            "fixTip": "Bắt các cụm phủ định như haven't finished trước khi chọn nguyên nhân chính.",
            "vocabTags": [
              "catch up on sleep",
              "mock exam",
              "revision group"
            ]
          },
          {
            "id": "b1-t4-q3",
            "num": 3,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What time does Thursday's calm breathing session actually start?",
            "options": [
              "8:15 a.m.",
              "8:30 a.m.",
              "8:45 a.m."
            ],
            "answer": 0,
            "evidence": "we are starting at 8:15 a.m. this week",
            "whyWrong": {
              "1": "8:30 là lịch dự kiến ban đầu (originally planned), không phải giờ bắt đầu mới tuần này.",
              "2": "8:45 là giờ học sinh khối 11 phải có mặt ở buổi tập trung sáng (assembly)."
            },
            "fixTip": "Phân biệt giờ cũ dự kiến, giờ mở cửa và giờ bắt đầu chính thức trong thông báo.",
            "vocabTags": [
              "breathing session",
              "originally planned",
              "assembly"
            ]
          },
          {
            "id": "b1-t4-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What change helped Ben fall asleep faster last week?",
            "options": [
              "Drinking hot chocolate at nine",
              "Listening to rock music in bed",
              "Leaving his phone in another room"
            ],
            "answer": 2,
            "evidence": "leaving my phone charging out in the corridor instead of keeping it beside my pillow",
            "whyWrong": {
              "0": "Ben nói sô-cô-la nóng không có nhiều tác dụng (didn't do much).",
              "1": "Nhạc rock lại khiến đầu óc Ben tỉnh táo và suy nghĩ dồn dập hơn."
            },
            "fixTip": "Nhận diện cách diễn đạt lại: charging out in the corridor tương đương leaving in another room.",
            "vocabTags": [
              "corridor",
              "pillow",
              "fall asleep"
            ]
          },
          {
            "id": "b1-t4-q5",
            "num": 5,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Which exam is Nora most worried about sitting tomorrow?",
            "options": [
              "History",
              "Chemistry",
              "English Literature"
            ],
            "answer": 1,
            "evidence": "those chemistry equations tomorrow morning that keep waking me up at three in the morning",
            "whyWrong": {
              "0": "Nora nói đã thuộc hết các mốc ngày tháng môn Lịch sử nên không lo.",
              "2": "Nora cảm thấy dàn ý bài luận Văn học Anh khá vững vàng (pretty solid)."
            },
            "fixTip": "Suy luận môn gây lo lắng nhất từ dấu hiệu mất ngủ vì công thức (keep waking me up).",
            "vocabTags": [
              "equations",
              "memorized",
              "essay plans"
            ]
          },
          {
            "id": "b1-t4-q6",
            "num": 6,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the radio doctor mainly advising teenagers to avoid before bed?",
            "options": [
              "Taking long naps late in the afternoon",
              "Reading paper books under dim light",
              "Stretching gently after dinner"
            ],
            "answer": 0,
            "evidence": "avoid taking long naps on the sofa after four o'clock",
            "whyWrong": {
              "1": "Bác sĩ khẳng định đọc sách giấy dưới đèn dịu là hoàn toàn ổn (Both are fine).",
              "2": "Giãn cơ nhẹ sau bữa tối được bác sĩ đánh giá là an toàn và tốt."
            },
            "fixTip": "Chú ý cụm nhấn mạnh lời khuyên chính như Above all để chốt ý trọng tâm.",
            "vocabTags": [
              "naps",
              "dim light",
              "tiredness"
            ]
          },
          {
            "id": "b1-t4-q7",
            "num": 7,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How much does Owen have to pay for the printed sleep-tracking journal?",
            "options": [
              "£6.50",
              "£9.00",
              "£7.50"
            ],
            "answer": 2,
            "evidence": "the printed journal drops to £7.50 today",
            "whyWrong": {
              "0": "£6.50 là giá bản tải xuống điện tử (digital download), không phải sổ in.",
              "1": "£9.00 là giá gốc khi chưa áp dụng thẻ giảm giá sinh viên."
            },
            "fixTip": "Khớp đúng đối tượng mua (printed journal + student card) với mức giá tương ứng.",
            "vocabTags": [
              "digital download",
              "student ID",
              "normal price"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "mcq",
        "title": "Part 2 — Six short conversations",
        "instructions": "Listen to six short conversations about sleep routines and exam stress. For each question, choose the correct option (A, B or C) focusing on attitude, agreement or main point.",
        "multiExtract": true,
        "script": [
          {
            "qId": "b1-t4-q8",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "Have you tried that new twenty-minute sleep podcast I sent you? Some science bits were slightly detailed, yet the presenter's voice really helped me settle down."
          },
          {
            "qId": "b1-t4-q8",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "I actually found the science parts super easy to follow, and twenty minutes feels just right. Totally agree about the presenter, though — her calm tone alone stops me from checking the clock."
          },
          {
            "qId": "b1-t4-q9",
            "speaker": "Jake",
            "voice": "male_us",
            "text": "I'm thinking of brewing strong coffee and pulling an all-nighter to finish revising biology tonight."
          },
          {
            "qId": "b1-t4-q9",
            "speaker": "Priya",
            "voice": "female_us",
            "text": "I tried that once before a maths paper and blanked out on the easiest formulas. Honestly, staying up until dawn usually hurts your exam marks far more than it helps."
          },
          {
            "qId": "b1-t4-q10",
            "speaker": "Max",
            "voice": "male_au",
            "text": "Did you check out the school's quiet exam-prep room during lunchtime today? Was it too crowded?"
          },
          {
            "qId": "b1-t4-q10",
            "speaker": "Tessa",
            "voice": "female_au",
            "text": "Actually, there were spare desks everywhere and staying open till five is generous. What really frustrated me was the constant whispering near the back window despite silence signs on every wall."
          },
          {
            "qId": "b1-t4-q11",
            "speaker": "Sophie",
            "voice": "female_uk",
            "text": "Our speaking exam starts in twenty minutes. I'm definitely having a small sip of cold water and doing three slow breaths by the door."
          },
          {
            "qId": "b1-t4-q11",
            "speaker": "Noah",
            "voice": "male_uk",
            "text": "Same here. One thing we should definitely avoid is comparing revision notes with anxious classmates in the corridor — that only doubles my panic."
          },
          {
            "qId": "b1-t4-q11",
            "speaker": "Sophie",
            "voice": "female_uk",
            "text": "Completely agree — let's keep our folders zipped up and wait quietly."
          },
          {
            "qId": "b1-t4-q12",
            "speaker": "Ella",
            "voice": "female_us",
            "text": "Is that a sunrise alarm clock on your shelf? I thought you relied on a really loud phone ringtone to jump straight out of bed."
          },
          {
            "qId": "b1-t4-q12",
            "speaker": "Kieran",
            "voice": "male_uk",
            "text": "I switched last month. This one slowly brightens the bedroom over twenty minutes before playing birdsong, so waking up feels gentle instead of shocking."
          },
          {
            "qId": "b1-t4-q13",
            "speaker": "Ms. Lin",
            "voice": "female_au",
            "text": "The feedback from Year 10's forty-minute stress workshop was lovely, and the group games worked nicely without needing parents involved."
          },
          {
            "qId": "b1-t4-q13",
            "speaker": "Mr. Evans",
            "voice": "male_uk",
            "text": "Right, the length and activities were spot on. What we really ought to change next year is timing — rather than waiting until May, let's hold it back in January when coursework first starts piling up."
          }
        ],
        "questions": [
          {
            "id": "b1-t4-q8",
            "num": 8,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do Hannah and Liam agree about the new sleep podcast?",
            "options": [
              "The episodes are far too long to finish.",
              "The presenter's voice sounds very calming.",
              "The scientific explanations are hard to follow."
            ],
            "answer": 1,
            "evidence": "Totally agree about the presenter, though — her calm tone alone stops me from checking the clock",
            "whyWrong": {
              "0": "Liam nói độ dài 20 phút rất vừa vặn (feels just right), không hề dài quá.",
              "2": "Chỉ mình Hannah thấy hơi chi tiết, còn Liam bảo rất dễ theo dõi."
            },
            "fixTip": "Tìm điểm cả hai người cùng đồng thuận bằng các từ như Totally agree.",
            "vocabTags": [
              "calm tone",
              "podcast",
              "settle down"
            ]
          },
          {
            "id": "b1-t4-q9",
            "num": 9,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Priya feel about staying up all night to revise?",
            "options": [
              "She doubts it produces good exam results.",
              "She believes it works well for maths tests.",
              "She wishes she had enough energy to try it."
            ],
            "answer": 0,
            "evidence": "staying up until dawn usually hurts your exam marks far more than it helps",
            "whyWrong": {
              "1": "Cô ấy kể từng quên sạch công thức dễ ngay trong bài thi Toán vì thức trắng.",
              "2": "Priya không hề muốn thử lại mà đang khuyên Jake từ bỏ ý định đó."
            },
            "fixTip": "Chú ý câu đúc kết thái độ sau khi người nói chia sẻ trải nghiệm cá nhân.",
            "vocabTags": [
              "pull an all-nighter",
              "blanked out",
              "formulas"
            ]
          },
          {
            "id": "b1-t4-q10",
            "num": 10,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What disappointed Tessa most about the school's quiet exam-prep room?",
            "options": [
              "There weren't enough desks during lunch.",
              "The room stayed open for only two hours.",
              "Students kept whispering despite the rules."
            ],
            "answer": 2,
            "evidence": "What really frustrated me was the constant whispering near the back window",
            "whyWrong": {
              "0": "Tessa nói còn rất nhiều bàn trống (spare desks everywhere).",
              "1": "Cô ấy đánh giá việc mở cửa đến năm giờ chiều là hào phóng (generous)."
            },
            "fixTip": "Tách rõ điểm hài lòng ban đầu khỏi điểm thất vọng sau cụm What really frustrated me.",
            "vocabTags": [
              "whispering",
              "spare desks",
              "silence signs"
            ]
          },
          {
            "id": "b1-t4-q11",
            "num": 11,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What do Sophie and Noah agree NOT to do right before entering the exam hall?",
            "options": [
              "Drink a small glass of cold water",
              "Compare revision notes with anxious friends",
              "Take three slow breaths by the door"
            ],
            "answer": 1,
            "evidence": "definitely avoid is comparing revision notes with anxious classmates in the corridor",
            "whyWrong": {
              "0": "Cả hai đều đồng ý uống một ngụm nước mát trước khi vào phòng thi.",
              "2": "Cả hai đều chọn cách hít thở chậm ba lần cạnh cửa để giữ bình tĩnh."
            },
            "fixTip": "Đọc kỹ chữ NOT in hoa trong câu hỏi để bắt hành động hai bạn cùng né tránh.",
            "vocabTags": [
              "anxious classmates",
              "slow breaths",
              "corridor"
            ]
          },
          {
            "id": "b1-t4-q12",
            "num": 12,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Kieran prefer his new alarm clock to his old phone alarm?",
            "options": [
              "Its gradual light wakes him up more gently.",
              "It plays loud tunes that force him upright.",
              "It reminds him automatically to drink water."
            ],
            "answer": 0,
            "evidence": "slowly brightens the bedroom over twenty minutes before playing birdsong, so waking up feels gentle",
            "whyWrong": {
              "1": "Nhạc chuông to đánh thức giật mình là cách cũ trên điện thoại, không phải đồng hồ mới.",
              "2": "Đoạn hội thoại không hề nhắc đến tính năng nhắc uống nước."
            },
            "fixTip": "Đối chiếu slowly brightens với cụm gradual light trong phương án đúng.",
            "vocabTags": [
              "sunrise alarm",
              "brightens",
              "birdsong"
            ]
          },
          {
            "id": "b1-t4-q13",
            "num": 13,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Mr. Evans suggest changing about the stress workshop next term?",
            "options": [
              "Shorten the workshop to fifteen minutes",
              "Invite parents to join the group games",
              "Hold the session earlier in the school year"
            ],
            "answer": 2,
            "evidence": "rather than waiting until May, let's hold it back in January when coursework first starts piling up",
            "whyWrong": {
              "0": "Thầy nói thời lượng bốn mươi phút hiện tại đã rất hợp lý (spot on).",
              "1": "Cô Lin đã bảo không cần mời phụ huynh tham gia và thầy đồng ý."
            },
            "fixTip": "Suy luận từ mốc tháng: chuyển từ tháng 5 sang tháng 1 nghĩa là tổ chức sớm hơn.",
            "vocabTags": [
              "coursework",
              "piling up",
              "workshop"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "gap",
        "title": "Part 3 — Note completion",
        "instructions": "You will hear a wellbeing coach named Clara Bennett giving a lunchtime talk about building healthy sleep habits during exam season. Fill in each gap with one word or a number.",
        "formTitle": "Healthy Sleep & Exam Focus Workshop — Student Notes",
        "multiExtract": false,
        "script": [
          {
            "qId": "b1-t4-q14",
            "speaker": "Clara Bennett",
            "voice": "female_uk",
            "text": "Welcome everyone to our lunchtime workshop on sleeping well during exam month. First, check your bedroom environment. Many students crank the heating up to 22 degrees, or shiver at 14, yet research shows deep sleep happens most easily at around 18 degrees Celsius."
          },
          {
            "qId": "b1-t4-q15",
            "speaker": "Clara Bennett",
            "voice": "female_uk",
            "text": "Second, deal with racing thoughts before climbing under the duvet. Rather than scrolling through messages when worries arrive, keep a small notebook beside your bed so you can jot down tomorrow's tasks and close your eyes."
          },
          {
            "qId": "b1-t4-q16",
            "speaker": "Clara Bennett",
            "voice": "female_uk",
            "text": "Movement during the day helps enormously too. Heavy weightlifting at nine at night can leave your pulse racing for hours, so the best option for sleep quality is taking a brisk walk outdoors in natural daylight."
          },
          {
            "qId": "b1-t4-q17",
            "speaker": "Clara Bennett",
            "voice": "female_uk",
            "text": "Be smart about drinks in the afternoon. Most teenagers remember to stop drinking espresso, yet plenty forget that green tea also hides caffeine, so avoid having green tea after two o'clock."
          },
          {
            "qId": "b1-t4-q18",
            "speaker": "Clara Bennett",
            "voice": "female_uk",
            "text": "Whenever exam nerves spike in the evening, try a simple calm-down exercise we call box breathing: inhale for four seconds, hold for four, exhale for four, and rest for four before repeating."
          },
          {
            "qId": "b1-t4-q19",
            "speaker": "Clara Bennett",
            "voice": "female_uk",
            "text": "Finally, if you want a personal sleep chart checked, our normal Tuesday drop-in is cancelled for staff training this week. Instead, our next free sleep clinic will run on Wednesday afternoon inside Room 12. Thanks for coming!"
          }
        ],
        "questions": [
          {
            "id": "b1-t4-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Ideal bedroom temperature for deep sleep is around ______ degrees Celsius.",
            "hint": "Số (độ C, vd: 18)",
            "answer": "18",
            "accept": [
              "18",
              "eighteen",
              "18 degrees",
              "18°C"
            ],
            "evidence": "deep sleep happens most easily at around 18 degrees Celsius",
            "whyWrong": "Dễ nhầm sang 22 hoặc 14 độ — đây là hai mức nhiệt Clara nêu làm ví dụ phòng quá nóng hoặc quá lạnh.",
            "fixTip": "Nghe cụm chốt kết quả nghiên cứu (research shows) trước khi ghi con số cuối cùng.",
            "vocabTags": [
              "deep sleep",
              "temperature",
              "heating"
            ]
          },
          {
            "id": "b1-t4-q15",
            "num": 15,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Keep a small ______ beside your bed to write down tomorrow's worries.",
            "hint": "Danh từ số ít (đồ dùng ghi chép)",
            "answer": "notebook",
            "accept": [
              "notebook",
              "note book",
              "notepad",
              "note pad"
            ],
            "evidence": "keep a small notebook beside your bed so you can jot down tomorrow's tasks",
            "whyWrong": "Ghi sai chính tả thành note hoặc booklet, hoặc nhầm với duvet/messages được nhắc ngay trước đó.",
            "fixTip": "Nghe động từ đồng nghĩa jot down (= write down) để đoán trước vị trí của danh từ.",
            "vocabTags": [
              "jot down",
              "duvet",
              "racing thoughts"
            ]
          },
          {
            "id": "b1-t4-q16",
            "num": 16,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Best daytime activity for sleep quality: a brisk ______ in daylight.",
            "hint": "Danh từ số ít (hoạt động nhẹ)",
            "answer": "walk",
            "accept": [
              "walk",
              "walking"
            ],
            "evidence": "the best option for sleep quality is taking a brisk walk outdoors in natural daylight",
            "whyWrong": "Dễ nghe nhầm sang weightlifting — hoạt động này diễn giả nhắc để khuyên tránh tập nặng lúc tối muộn.",
            "fixTip": "Cụm a brisk ... là dấu hiệu nhận diện gần như chắc chắn của walk ngoài trời.",
            "vocabTags": [
              "brisk walk",
              "sleep quality",
              "natural daylight"
            ]
          },
          {
            "id": "b1-t4-q17",
            "num": 17,
            "type": "gap",
            "skill": "negation",
            "prompt": "Drink to avoid after two o'clock in the afternoon: ______ tea.",
            "hint": "Tính từ chỉ loại trà",
            "answer": "green",
            "accept": [
              "green",
              "green tea"
            ],
            "evidence": "avoid having green tea after two o'clock",
            "whyWrong": "Nhiều người quen tay ghi black hoặc espresso nhưng đề bài có chữ tea ngay sau chỗ trống.",
            "fixTip": "Kiểm tra từ đứng sau chỗ trống (tea) để đảm bảo không ghi thừa espresso hoặc coffee.",
            "vocabTags": [
              "caffeine",
              "espresso",
              "afternoon"
            ]
          },
          {
            "id": "b1-t4-q18",
            "num": 18,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Free calm-down technique taught in the talk: ______ breathing.",
            "hint": "Danh từ ngắn (tên kỹ thuật thở)",
            "answer": "box",
            "accept": [
              "box",
              "Box"
            ],
            "evidence": "a simple calm-down exercise we call box breathing",
            "whyWrong": "Dễ điền sai thành calm hoặc deep dù diễn giả đặt tên kỹ thuật ngay sau cụm we call.",
            "fixTip": "Nghe cụm dẫn tên riêng we call ... để bắt đúng thuật ngữ bốn giây một nhịp.",
            "vocabTags": [
              "box breathing",
              "inhale",
              "exhale"
            ]
          },
          {
            "id": "b1-t4-q19",
            "num": 19,
            "type": "gap",
            "skill": "inference",
            "prompt": "Next free drop-in sleep clinic takes place on ______ afternoon in Room 12.",
            "hint": "Thứ trong tuần (viết hoa chữ đầu)",
            "answer": "Wednesday",
            "accept": [
              "Wednesday",
              "wednesday",
              "Wed"
            ],
            "evidence": "our next free sleep clinic will run on Wednesday afternoon inside Room 12",
            "whyWrong": "Dễ sập bẫy ghi Tuesday — đây là buổi định kỳ bình thường nhưng tuần này đã bị hủy vì họp giáo viên.",
            "fixTip": "Luôn nghe tiếp câu sau từ cancelled hoặc Instead để lấy ngày thay thế chính xác.",
            "vocabTags": [
              "drop-in clinic",
              "staff training",
              "cancelled"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Radio interview",
        "instructions": "You will hear an interview with Dr. Tessa Morgan, a sleep researcher talking about secondary-school students during exam season. For each question, choose the correct option (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "b1-t4-q20",
            "speaker": "David Brooks",
            "voice": "male_us",
            "text": "Welcome, Dr. Morgan. Before you studied sleep in hospitals or read national exam reports, what first got you interested in teenagers' sleep?"
          },
          {
            "qId": "b1-t4-q20",
            "speaker": "Dr. Tessa Morgan",
            "voice": "female_au",
            "text": "Honestly, it started inside my own classroom. Before reading any official report or speaking to hospital workers, I taught sixteen-year-olds and kept noticing how exhausted half the students looked by nine in the morning."
          },
          {
            "qId": "b1-t4-q21",
            "speaker": "David Brooks",
            "voice": "male_us",
            "text": "Parents often blame late-night snacks or energy drinks. Is there a biological reason teenagers stay wide awake until midnight?"
          },
          {
            "qId": "b1-t4-q21",
            "speaker": "Dr. Tessa Morgan",
            "voice": "female_au",
            "text": "Food and drinks matter, sure, yet the main trigger is biology. During adolescence, the internal timing system that tells the brain to release sleep hormones naturally shifts roughly two hours later."
          },
          {
            "qId": "b1-t4-q22",
            "speaker": "David Brooks",
            "voice": "male_us",
            "text": "Many students swear they can survive on five hours during the week and simply catch up on Saturday and Sunday. Does that work?"
          },
          {
            "qId": "b1-t4-q22",
            "speaker": "Dr. Tessa Morgan",
            "voice": "female_au",
            "text": "Sleeping until noon on Saturday feels comforting, yet it cannot completely reverse a whole week of short nights. It doesn't automatically ruin Monday's test, but memory fatigue still lingers underneath."
          },
          {
            "qId": "b1-t4-q23",
            "speaker": "David Brooks",
            "voice": "male_us",
            "text": "In your school trial, one college pushed the morning bell back by thirty minutes. What changed the most?"
          },
          {
            "qId": "b1-t4-q23",
            "speaker": "Dr. Tessa Morgan",
            "voice": "female_au",
            "text": "Teachers handed out the same homework sheets, and sports results barely moved. What amazed the headteacher was how sharply late arrivals to first-period lessons dropped within just three weeks."
          },
          {
            "qId": "b1-t4-q24",
            "speaker": "David Brooks",
            "voice": "male_us",
            "text": "How long should students step away from bright screens before climbing into bed? I've read advice suggesting anywhere from fifteen minutes to a full hour."
          },
          {
            "qId": "b1-t4-q24",
            "speaker": "Dr. Tessa Morgan",
            "voice": "female_au",
            "text": "An hour sounds ideal on paper, and fifteen minutes barely gives your eyes time to calm down. As a realistic starting goal for exam month, I advise aiming for forty-five screen-free minutes."
          },
          {
            "qId": "b1-t4-q25",
            "speaker": "David Brooks",
            "voice": "male_us",
            "text": "Finally, imagine a student wakes up anxious at two in the morning before a big exam. What should they do?"
          },
          {
            "qId": "b1-t4-q25",
            "speaker": "Dr. Tessa Morgan",
            "voice": "female_au",
            "text": "Never open your laptop to revise weak chapters, and don't force yourself to lie staring at the ceiling either. After twenty restless minutes, step out of bed briefly and read a dull magazine under a soft lamp until drowsiness returns."
          }
        ],
        "questions": [
          {
            "id": "b1-t4-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What first sparked Dr. Morgan's interest in teenage sleep patterns?",
            "options": [
              "Noticing how exhausted her own students looked",
              "Reading a government report about exam grades",
              "Studying shift workers at a local hospital"
            ],
            "answer": 0,
            "evidence": "kept noticing how exhausted half the students looked by nine in the morning",
            "whyWrong": {
              "1": "Cô ấy khẳng định việc quan sát học sinh diễn ra trước khi đọc bất kỳ báo cáo chính thức nào.",
              "2": "Làm việc hay khảo sát với nhân viên bệnh viện không phải nguồn cảm hứng ban đầu."
            },
            "fixTip": "Nghe mốc trình tự thời gian (Before reading... it started inside...) để chốt nguyên nhân gốc.",
            "vocabTags": [
              "exhausted",
              "official report",
              "teenage sleep"
            ]
          },
          {
            "id": "b1-t4-q21",
            "num": 21,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "According to Dr. Morgan, why do many teenagers struggle to fall asleep before midnight?",
            "options": [
              "They eat much larger dinners than adults.",
              "They drink energy drinks during every lesson.",
              "Their natural body clock shifts later."
            ],
            "answer": 2,
            "evidence": "the internal timing system that tells the brain to release sleep hormones naturally shifts roughly two hours later",
            "whyWrong": {
              "0": "Thức ăn khuya có ảnh hưởng phụ nhưng không phải nguyên nhân sinh học chính.",
              "1": "Không hề có thông tin học sinh uống nước tăng lực trong mọi tiết học."
            },
            "fixTip": "Hiểu internal timing system là cách diễn đạt lại của body clock (đồng hồ sinh học).",
            "vocabTags": [
              "adolescence",
              "sleep hormones",
              "body clock"
            ]
          },
          {
            "id": "b1-t4-q22",
            "num": 22,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Dr. Morgan say about weekend catch-up sleep?",
            "options": [
              "It completely fixes weekday sleep loss.",
              "It cannot fully reverse a week of late nights.",
              "It always lowers test scores on Monday."
            ],
            "answer": 1,
            "evidence": "it cannot completely reverse a whole week of short nights",
            "whyWrong": {
              "0": "Trái ngược hoàn toàn với câu nói của bác sĩ (cannot completely reverse).",
              "2": "Cô ấy nói nó không tự động làm hỏng bài thi thứ Hai (doesn't automatically ruin)."
            },
            "fixTip": "Phân biệt rõ câu phủ định giới hạn (cannot completely) với khẳng định tuyệt đối (always/completely).",
            "vocabTags": [
              "reverse",
              "memory fatigue",
              "short nights"
            ]
          },
          {
            "id": "b1-t4-q23",
            "num": 23,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "In Dr. Morgan's school study, what improved most after starting lessons thirty minutes later?",
            "options": [
              "Fewer late arrivals to first-period classes",
              "A huge jump in sports-team trophies",
              "Shorter homework sheets from teachers"
            ],
            "answer": 0,
            "evidence": "how sharply late arrivals to first-period lessons dropped within just three weeks",
            "whyWrong": {
              "1": "Thành tích thể thao hầu như không thay đổi (barely moved).",
              "2": "Giáo viên vẫn giao nguyên khối lượng bài tập về nhà như cũ."
            },
            "fixTip": "Tách hai yếu tố không đổi (barely moved, same) ra khỏi yếu tố thay đổi mạnh (sharply dropped).",
            "vocabTags": [
              "late arrivals",
              "first-period",
              "trial"
            ]
          },
          {
            "id": "b1-t4-q24",
            "num": 24,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How much screen-free wind-down time does Dr. Morgan recommend as a realistic starting goal?",
            "options": [
              "Sixty minutes",
              "Fifteen minutes",
              "Forty-five minutes"
            ],
            "answer": 2,
            "evidence": "aiming for forty-five screen-free minutes",
            "whyWrong": {
              "0": "Một tiếng (sixty minutes) chỉ là mức lý tưởng trên lý thuyết (ideal on paper).",
              "1": "Mười lăm phút là quá ít để mắt có thời gian thư giãn (barely gives your eyes time)."
            },
            "fixTip": "Bắt cụm từ khóa mục tiêu thực tế (realistic starting goal) trước khi chọn số phút.",
            "vocabTags": [
              "screen-free",
              "realistic goal",
              "calm down"
            ]
          },
          {
            "id": "b1-t4-q25",
            "num": 25,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What advice does Dr. Morgan give to students who wake up anxious the night before a big exam?",
            "options": [
              "Force yourself to stay still and stare at the ceiling.",
              "Get out of bed briefly and do something quiet in dim light.",
              "Open your laptop and review all weak chapters immediately."
            ],
            "answer": 1,
            "evidence": "step out of bed briefly and read a dull magazine under a soft lamp until drowsiness returns",
            "whyWrong": {
              "0": "Cô ấy dặn không ép bản thân nằm nhìn trần nhà (don't force yourself).",
              "2": "Cô ấy cấm tuyệt đối việc mở laptop ôn lại các chương yếu lúc nửa đêm."
            },
            "fixTip": "Khớp hành động read a dull magazine under a soft lamp với nghĩa tổng quát do something quiet in dim light.",
            "vocabTags": [
              "restless",
              "soft lamp",
              "drowsiness"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "b1-t5",
    "level": "B1",
    "index": 5,
    "free": false,
    "durationMin": 30,
    "title": "Internship Experience & Career Fairs",
    "topic": "Work & Future Plans",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Seven short extracts",
        "instructions": "For each question, there are three options. Listen carefully to the seven short recordings about internships and career fairs, and choose the correct option (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "b1-t5-q1",
            "speaker": "Dev",
            "voice": "male_uk",
            "text": "Are you lugging that giant cardboard display board to the graduate career fair tomorrow, Aria, or your old school photo album?"
          },
          {
            "qId": "b1-t5-q1",
            "speaker": "Aria",
            "voice": "female_uk",
            "text": "Definitely not the board — it barely fits on the train! And my school album isn't relevant. I'll just pack ten printed copies of my one-page CV inside a slim folder."
          },
          {
            "qId": "b1-t5-q2",
            "speaker": "HR Coordinator",
            "voice": "female_us",
            "text": "Hello, this is a message for new summer interns starting next Monday. Regular office staff begin at 9:00 and our induction slides won't start until 9:30, but please check in at main reception at 8:45 a.m. so security can print your building badges."
          },
          {
            "qId": "b1-t5-q3",
            "speaker": "Zoe",
            "voice": "female_uk",
            "text": "I thought you were thrilled about that marketing placement near your flat, Marcus. Did you accept another job offer instead?"
          },
          {
            "qId": "b1-t5-q3",
            "speaker": "Marcus",
            "voice": "male_au",
            "text": "The location was brilliant and I still haven't received a permanent offer anywhere. The problem is it's unpaid, and I simply need income right now to cover my travel and rent."
          },
          {
            "qId": "b1-t5-q4",
            "speaker": "Recruiter",
            "voice": "male_uk",
            "text": "Thanks for joining our mock interview, Ruby. Your written test took average time and your jacket looked tidy, yet what stood out most was how clearly you explained solving that conflict inside your college robotics team."
          },
          {
            "qId": "b1-t5-q4",
            "speaker": "Ruby",
            "voice": "female_au",
            "text": "Thank you! I worried I'd rambled on too long about the robotics project, so that's reassuring to hear."
          },
          {
            "qId": "b1-t5-q5",
            "speaker": "Mina",
            "voice": "female_us",
            "text": "How did week one go at the local radio station, Theo? Did they make you fetch coffee all week?"
          },
          {
            "qId": "b1-t5-q5",
            "speaker": "Theo",
            "voice": "male_us",
            "text": "Not at all! On Tuesday I accidentally clipped two seconds off an advert and panicked, yet the producer just laughed and let me edit Friday's weather update all by myself. I feel way more confident now."
          },
          {
            "qId": "b1-t5-q6",
            "speaker": "Announcer",
            "voice": "female_uk",
            "text": "Attention students: despite the light rain, all employer stands for the autumn career fair will go ahead inside Hall B as scheduled. Please remember to register online before Friday evening to reserve your free workshop slots for CV checks and interview practice."
          },
          {
            "qId": "b1-t5-q7",
            "speaker": "Event Organiser",
            "voice": "male_au",
            "text": "We're thrilled by the turnout for this Saturday's regional tech internship expo. Last spring we hosted 35 exhibitors, and although we initially aimed for 50, we now have 42 confirmed tech firms bringing stands to the hall."
          }
        ],
        "questions": [
          {
            "id": "b1-t5-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which item does Aria decide to bring to the graduate career fair?",
            "options": [
              "A heavy cardboard display board",
              "Her full secondary school photo album",
              "Printed copies of her one-page CV"
            ],
            "answer": 2,
            "evidence": "pack ten printed copies of my one-page CV inside a slim folder",
            "whyWrong": {
              "0": "Aria từ chối mang bảng trưng bày bằng bìa vì quá cồng kềnh khi đi tàu.",
              "1": "Cô ấy bảo album ảnh trường cấp hai không liên quan đến buổi tuyển dụng."
            },
            "fixTip": "Nghe rõ các cụm loại trừ (Definitely not, isn't relevant) để chốt đúng vật được chọn.",
            "vocabTags": [
              "career fair",
              "display board",
              "printed copies"
            ]
          },
          {
            "id": "b1-t5-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What time must summer interns check in at reception on their first Monday?",
            "options": [
              "8:45 a.m.",
              "9:00 a.m.",
              "9:30 a.m."
            ],
            "answer": 0,
            "evidence": "please check in at main reception at 8:45 a.m.",
            "whyWrong": {
              "1": "9:00 là giờ làm việc bình thường của nhân viên chính thức trong văn phòng.",
              "2": "9:30 là lúc bắt đầu phần trình chiếu giới thiệu công ty (induction slides)."
            },
            "fixTip": "Khớp đúng chủ thể interns + động từ check in với khung giờ yêu cầu.",
            "vocabTags": [
              "induction",
              "check in",
              "building badges"
            ]
          },
          {
            "id": "b1-t5-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why did Marcus turn down the unpaid marketing placement?",
            "options": [
              "He disliked the office location.",
              "He needed income to cover travel and rent.",
              "He already held a permanent job offer."
            ],
            "answer": 1,
            "evidence": "need income right now to cover my travel and rent",
            "whyWrong": {
              "0": "Marcus khen vị trí văn phòng rất tuyệt vì ngay sát căn hộ (location was brilliant).",
              "2": "Anh ấy phủ định rõ vẫn chưa nhận được lời mời làm việc chính thức nào."
            },
            "fixTip": "Bắt cụm phủ định haven't received và từ nối nguyên nhân The problem is để loại bẫy.",
            "vocabTags": [
              "placement",
              "unpaid",
              "permanent offer"
            ]
          },
          {
            "id": "b1-t5-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What impressed the engineering recruiter most during Ruby's mock interview?",
            "options": [
              "How clearly she described solving a team problem",
              "The designer suit she wore to the booth",
              "How fast she finished the written test"
            ],
            "answer": 0,
            "evidence": "how clearly you explained solving that conflict inside your college robotics team",
            "whyWrong": {
              "1": "Nhà tuyển dụng chỉ nhận xét áo khoác gọn gàng, không nói là điểm ấn tượng nhất.",
              "2": "Thời gian làm bài kiểm tra viết của Ruby chỉ ở mức trung bình (average time)."
            },
            "fixTip": "Nhận diện cách diễn đạt lại conflict inside your team = a team problem.",
            "vocabTags": [
              "mock interview",
              "conflict",
              "recruiter"
            ]
          },
          {
            "id": "b1-t5-q5",
            "num": 5,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Theo feel after finishing his first week at the local radio station?",
            "options": [
              "Ready to resign immediately",
              "Bored because there is nothing to learn",
              "More confident despite early mistakes"
            ],
            "answer": 2,
            "evidence": "edit Friday's weather update all by myself. I feel way more confident now",
            "whyWrong": {
              "0": "Theo không hề muốn nghỉ việc dù lỡ tay cắt hỏng hai giây quảng cáo hôm thứ Ba.",
              "1": "Anh ấy được giao tự biên tập bản tin thời tiết nên hoàn toàn không nhàm chán."
            },
            "fixTip": "Kết nối chi tiết lỡ cắt nhầm và câu kết cảm xúc way more confident để suy luận thái độ.",
            "vocabTags": [
              "radio station",
              "weather update",
              "confident"
            ]
          },
          {
            "id": "b1-t5-q6",
            "num": 6,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the main purpose of the announcement about the autumn career fair?",
            "options": [
              "To cancel all employer stands due to rain",
              "To remind students to register for workshop slots",
              "To advertise part-time café jobs inside the library"
            ],
            "answer": 1,
            "evidence": "register online before Friday evening to reserve your free workshop slots",
            "whyWrong": {
              "0": "Thông báo nói dù trời mưa nhẹ, tất cả gian hàng vẫn diễn ra bình thường ở Hall B.",
              "2": "Không hề có nội dung quảng cáo việc làm quán cà phê trong thư viện."
            },
            "fixTip": "Chú ý câu kêu gọi hành động Please remember to... để nắm mục đích chính của thông báo.",
            "vocabTags": [
              "employer stands",
              "workshop slots",
              "register online"
            ]
          },
          {
            "id": "b1-t5-q7",
            "num": 7,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many companies are attending the regional tech internship expo this year?",
            "options": [
              "42",
              "35",
              "50"
            ],
            "answer": 0,
            "evidence": "we now have 42 confirmed tech firms bringing stands",
            "whyWrong": {
              "1": "35 là số lượng doanh nghiệp tham gia từ mùa xuân năm ngoái (Last spring).",
              "2": "50 chỉ là mục tiêu dự kiến ban đầu (initially aimed for), chưa đạt tới."
            },
            "fixTip": "Bám sát từ khóa xác nhận hiện tại (now have confirmed) để tránh hai con số gây nhiễu.",
            "vocabTags": [
              "exhibitors",
              "confirmed",
              "internship expo"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "mcq",
        "title": "Part 2 — Six short conversations",
        "instructions": "Listen to six short conversations about internships, networking and job interviews. For each question, choose the correct option (A, B or C) focusing on attitude, agreement or main point.",
        "multiExtract": true,
        "script": [
          {
            "qId": "b1-t5-q8",
            "speaker": "Grace",
            "voice": "female_uk",
            "text": "What did you think of that banking stall? The deadline isn't until November and the pay looks decent, plus rotating across departments every six months really appeals to me."
          },
          {
            "qId": "b1-t5-q8",
            "speaker": "Ryan",
            "voice": "male_uk",
            "text": "Agreed — moving between teams would help you figure out what actually suits you instead of being locked into one desk right away. I wish the deadline were a bit later, though."
          },
          {
            "qId": "b1-t5-q9",
            "speaker": "Freya",
            "voice": "female_us",
            "text": "How's the daily commute to your software internship? At least the company covers your monthly pass, and the station has great coffee kiosks."
          },
          {
            "qId": "b1-t5-q9",
            "speaker": "Omar",
            "voice": "male_us",
            "text": "True, so the ticket price isn't an issue and the coffee helps. What genuinely drains me is rushing from platform four across to platform eleven during the eight o'clock rush hour."
          },
          {
            "qId": "b1-t5-q10",
            "speaker": "Anika",
            "voice": "female_au",
            "text": "Let's polish our LinkedIn profiles before Thursday's networking evening. Definitely keep our volunteering summaries and part-time shop skills."
          },
          {
            "qId": "b1-t5-q10",
            "speaker": "Benji",
            "voice": "male_uk",
            "text": "Yes, retail shows reliability. One thing we should definitely leave off is old primary school awards — employers want recent evidence of responsibility."
          },
          {
            "qId": "b1-t5-q10",
            "speaker": "Anika",
            "voice": "female_au",
            "text": "Good call, I'll delete those spelling certificates right now."
          },
          {
            "qId": "b1-t5-q11",
            "speaker": "Dad",
            "voice": "male_uk",
            "text": "How was the video interview, Leah? Did the laptop camera behave itself?"
          },
          {
            "qId": "b1-t5-q11",
            "speaker": "Leah",
            "voice": "female_uk",
            "text": "The picture stayed crystal clear, thankfully! They asked some tricky questions and I paused briefly on the leadership scenario, yet overall I walked away feeling really positive and encouraged."
          },
          {
            "qId": "b1-t5-q12",
            "speaker": "Sonia",
            "voice": "female_us",
            "text": "You should totally apply for that summer internship in Berlin! Your coding portfolio matches the job brief and the flights are paid for."
          },
          {
            "qId": "b1-t5-q12",
            "speaker": "Lucas",
            "voice": "male_au",
            "text": "I know the technical side fits and I don't mind flying at all. It's just that if I leave for ten weeks, my weekend band loses our chance to play the summer festival."
          },
          {
            "qId": "b1-t5-q13",
            "speaker": "Mr. Singh",
            "voice": "male_uk",
            "text": "Students loved the free tote bags at Tuesday's career fair, and moving the event to a Friday night wouldn't suit commuters heading home."
          },
          {
            "qId": "b1-t5-q13",
            "speaker": "Ms. Brooks",
            "voice": "female_us",
            "text": "Agreed. What we should fix first next semester is signage — several smaller employers in the side corridor felt hidden because there weren't clear arrows pointing there."
          }
        ],
        "questions": [
          {
            "id": "b1-t5-q8",
            "num": 8,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What do Grace and Ryan agree about the banking graduate scheme?",
            "options": [
              "The salary package looks disappointing.",
              "Rotating across departments sounds appealing.",
              "The application deadline is far too early."
            ],
            "answer": 1,
            "evidence": "moving between teams would help you figure out what actually suits you",
            "whyWrong": {
              "0": "Grace nhận xét mức lương khá ổn (decent), không hề đáng thất vọng.",
              "2": "Chỉ mình Ryan ước hạn nộp muộn hơn một chút; Grace không phàn nàn về hạn tháng 11."
            },
            "fixTip": "Nhận ra moving between teams chính là cách nói lại cụm rotating across departments.",
            "vocabTags": [
              "graduate scheme",
              "rotating",
              "departments"
            ]
          },
          {
            "id": "b1-t5-q9",
            "num": 9,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What does Omar find most annoying about his new commute to work?",
            "options": [
              "His bus ticket costs too much money.",
              "The train station lacks any coffee kiosks.",
              "Changing platforms during rush hour is hectic."
            ],
            "answer": 2,
            "evidence": "rushing from platform four across to platform eleven during the eight o'clock rush hour",
            "whyWrong": {
              "0": "Công ty đã hỗ trợ vé tháng nên giá vé không phải vấn đề với Omar.",
              "1": "Nhà ga có sẵn quầy cà phê rất ngon chứ không hề thiếu."
            },
            "fixTip": "Nghe phần nhấn mạnh What genuinely drains me để bắt đúng điều gây mệt mỏi nhất.",
            "vocabTags": [
              "commute",
              "platform",
              "rush hour"
            ]
          },
          {
            "id": "b1-t5-q10",
            "num": 10,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What do Anika and Benji agree NOT to include on their LinkedIn profiles?",
            "options": [
              "Unrelated primary school awards",
              "Short summaries of volunteering projects",
              "Skills learned during part-time retail shifts"
            ],
            "answer": 0,
            "evidence": "definitely leave off is old primary school awards",
            "whyWrong": {
              "1": "Cả hai đều giữ lại tóm tắt các dự án tình nguyện trên hồ sơ.",
              "2": "Kỹ năng bán hàng làm thêm được Benji khen là minh chứng cho sự đáng tin cậy."
            },
            "fixTip": "Chú ý cụm đồng nghĩa với loại bỏ như leave off và delete.",
            "vocabTags": [
              "networking",
              "reliability",
              "leave off"
            ]
          },
          {
            "id": "b1-t5-q11",
            "num": 11,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Overall, how does Leah describe her video interview experience?",
            "options": [
              "A complete disaster because the camera froze",
              "Too easy since they skipped hard questions",
              "Encouraging even though one question surprised her"
            ],
            "answer": 2,
            "evidence": "paused briefly on the leadership scenario, yet overall I walked away feeling really positive and encouraged",
            "whyWrong": {
              "0": "Hình ảnh camera rõ nét suốt buổi (crystal clear), không bị đứng hình.",
              "1": "Buổi phỏng vấn vẫn có các câu hỏi khó (tricky questions) khiến cô ngập ngừng một chút."
            },
            "fixTip": "Bám vào từ overall sau mệnh đề nhượng bộ yet để nắm cảm nhận tổng thể.",
            "vocabTags": [
              "video interview",
              "leadership scenario",
              "crystal clear"
            ]
          },
          {
            "id": "b1-t5-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why is Lucas hesitant to apply for the summer internship in Berlin?",
            "options": [
              "He hates flying long distances.",
              "He worries about leaving his weekend band.",
              "He doubts his technical skills match the role."
            ],
            "answer": 1,
            "evidence": "if I leave for ten weeks, my weekend band loses our chance to play the summer festival",
            "whyWrong": {
              "0": "Lucas nói rõ anh ấy không ngại đi máy bay chút nào (don't mind flying at all).",
              "2": "Anh ấy đồng ý rằng năng lực kỹ thuật của mình phù hợp với vị trí."
            },
            "fixTip": "Đọc kỹ nguyên nhân cá nhân khiến người nói chần chừ dù điều kiện công việc hoàn hảo.",
            "vocabTags": [
              "portfolio",
              "hesitant",
              "summer festival"
            ]
          },
          {
            "id": "b1-t5-q13",
            "num": 13,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What improvement do the two career advisers agree to prioritise next semester?",
            "options": [
              "Putting up clearer signs to smaller company stands",
              "Replacing the free tote bags with water bottles",
              "Moving the entire event to a Friday night"
            ],
            "answer": 0,
            "evidence": "smaller employers in the side corridor felt hidden because there weren't clear arrows",
            "whyWrong": {
              "1": "Sinh viên rất thích túi vải miễn phí và không có đề xuất đổi sang bình nước.",
              "2": "Tối thứ Sáu không phù hợp với sinh viên đi lại xa về nhà nên đã bị bác bỏ."
            },
            "fixTip": "Khớp từ khóa signage và clear arrows với phương án putting up clearer signs.",
            "vocabTags": [
              "signage",
              "tote bags",
              "side corridor"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "gap",
        "title": "Part 3 — Note completion",
        "instructions": "You will hear Oliver Grant, an internship manager at a design agency, explaining how to apply for a summer placement. Fill in each gap with one word or a number.",
        "formTitle": "BrightLine Summer Internship — Applicant Guide",
        "multiExtract": false,
        "script": [
          {
            "qId": "b1-t5-q14",
            "speaker": "Oliver Grant",
            "voice": "male_uk",
            "text": "Hi everyone, I'm Oliver Grant from BrightLine Design. Our paid summer placements used to run for six weeks, and some rivals offer twelve, yet this year every BrightLine internship lasts exactly 8 weeks."
          },
          {
            "qId": "b1-t5-q15",
            "speaker": "Oliver Grant",
            "voice": "male_uk",
            "text": "To keep applications fair, please send one short PDF rather than a huge website link. Inside that file, include up to three project examples that show how you solve creative briefs."
          },
          {
            "qId": "b1-t5-q16",
            "speaker": "Oliver Grant",
            "voice": "male_uk",
            "text": "During your opening week, you'll probably grab coffee with a friendly marketing buddy, though officially each intern is paired with an experienced mentor who reviews your progress every Thursday."
          },
          {
            "qId": "b1-t5-q17",
            "speaker": "Oliver Grant",
            "voice": "male_uk",
            "text": "Unlike previous summers, final presentation day will not take place inside the noisy studio downstairs. Instead, we've reserved the top-floor conference room for all team pitches."
          },
          {
            "qId": "b1-t5-q18",
            "speaker": "Oliver Grant",
            "voice": "male_uk",
            "text": "If you want your cover email to stand out from hundreds of others, skip generic praise. Mention one specific campaign we launched recently and explain briefly what caught your eye."
          },
          {
            "qId": "b1-t5-q19",
            "speaker": "Oliver Grant",
            "voice": "male_uk",
            "text": "As for dates, we announce final offers on 26 June, which is exactly one week after the online portal shuts. That means applications close strictly on 19th June at five o'clock sharp. Good luck!"
          }
        ],
        "questions": [
          {
            "id": "b1-t5-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Summer internship placements last for a total of ______ weeks.",
            "hint": "Số (tuần, vd: 8)",
            "answer": "8",
            "accept": [
              "8",
              "eight",
              "8 weeks",
              "eight weeks"
            ],
            "evidence": "every BrightLine internship lasts exactly 8 weeks",
            "whyWrong": "Dễ ghi nhầm thành 6 (thời lượng các năm cũ) hoặc 12 (chương trình của công ty đối thủ).",
            "fixTip": "Nghe mốc thời gian năm nay (this year ... lasts exactly) thay vì các số so sánh.",
            "vocabTags": [
              "paid placement",
              "rivals",
              "exactly"
            ]
          },
          {
            "id": "b1-t5-q15",
            "num": 15,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Send one short PDF containing up to three ______ examples.",
            "hint": "Danh từ số ít (dự án)",
            "answer": "project",
            "accept": [
              "project",
              "projects"
            ],
            "evidence": "include up to three project examples that show how you solve creative briefs",
            "whyWrong": "Dễ viết thừa website hoặc creative; từ đứng trước examples trong bài là project.",
            "fixTip": "Giữ đúng dạng danh từ số ít project khi nó làm định ngữ đứng trước danh từ examples.",
            "vocabTags": [
              "creative briefs",
              "PDF",
              "examples"
            ]
          },
          {
            "id": "b1-t5-q16",
            "num": 16,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Every intern is paired with an experienced ______ during the first week.",
            "hint": "Danh từ chỉ người hướng dẫn",
            "answer": "mentor",
            "accept": [
              "mentor",
              "Mentor"
            ],
            "evidence": "each intern is paired with an experienced mentor",
            "whyWrong": "Nhiều người dễ ghi nhầm buddy — đây chỉ là bạn cùng đi cà phê bên bộ phận marketing.",
            "fixTip": "Bắt cụm officially ... paired with để lấy chức danh hướng dẫn chính thức.",
            "vocabTags": [
              "experienced mentor",
              "buddy",
              "progress"
            ]
          },
          {
            "id": "b1-t5-q17",
            "num": 17,
            "type": "gap",
            "skill": "negation",
            "prompt": "Final presentation day moves from the studio to the ______ room.",
            "hint": "Danh từ ghép (loại phòng họp)",
            "answer": "conference",
            "accept": [
              "conference",
              "conference room"
            ],
            "evidence": "we've reserved the top-floor conference room for all team pitches",
            "whyWrong": "Nhầm sang studio (nơi cũ năm ngoái bị ồn) hoặc ghi nhầm top-floor thay vì loại phòng.",
            "fixTip": "Nghe cụm phủ định will not take place để chờ từ chỉ địa điểm mới sau Instead.",
            "vocabTags": [
              "conference room",
              "team pitches",
              "reserved"
            ]
          },
          {
            "id": "b1-t5-q18",
            "num": 18,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "To make your cover email stand out, mention one specific ______.",
            "hint": "Danh từ số ít (chiến dịch)",
            "answer": "campaign",
            "accept": [
              "campaign",
              "campaigns"
            ],
            "evidence": "Mention one specific campaign we launched recently",
            "whyWrong": "Dễ ghi nhầm thành praise dù diễn giả bảo hãy bỏ qua những lời khen chung chung (generic praise).",
            "fixTip": "Nghe cụm chỉ dẫn trọng tâm Mention one specific ... để ghi chính xác danh từ theo sau.",
            "vocabTags": [
              "cover email",
              "campaign",
              "generic praise"
            ]
          },
          {
            "id": "b1-t5-q19",
            "num": 19,
            "type": "gap",
            "skill": "inference",
            "prompt": "Applications close strictly on ______ June at five o'clock.",
            "hint": "Ngày trong tháng (vd: 19th)",
            "answer": "19th",
            "accept": [
              "19th",
              "19",
              "nineteenth",
              "19th of June"
            ],
            "evidence": "applications close strictly on 19th June at five o'clock sharp",
            "whyWrong": "Dễ nhầm sang 26 — đó là ngày công bố kết quả trúng tuyển, trễ hơn hạn chót đúng một tuần.",
            "fixTip": "Kiểm tra mốc một tuần trước ngày thông báo kết quả để xác nhận hạn nộp đơn.",
            "vocabTags": [
              "final offers",
              "online portal",
              "strictly"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Podcast interview",
        "instructions": "You will hear an interview with Daniel Mensah, a civil engineering graduate who turned a university career-fair chat into a full-time job. For each question, choose the correct option (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "b1-t5-q20",
            "speaker": "Claire Dawson",
            "voice": "female_au",
            "text": "Welcome to Next Step Careers, Daniel. You're now a full-time civil engineer, yet you almost skipped your university's autumn career fair altogether. Why?"
          },
          {
            "qId": "b1-t5-q20",
            "speaker": "Daniel Mensah",
            "voice": "male_uk",
            "text": "The hall was only ten minutes from campus and my lecturers actually encouraged us to attend. I just assumed big firms only wanted people with top marks in every exam, so walking around felt pointless."
          },
          {
            "qId": "b1-t5-q21",
            "speaker": "Claire Dawson",
            "voice": "female_au",
            "text": "Once you did step inside, how many companies did you actually have proper conversations with?"
          },
          {
            "qId": "b1-t5-q21",
            "speaker": "Daniel Mensah",
            "voice": "male_uk",
            "text": "Some friends bragged about collecting twenty leaflets, and twelve booths were originally on my notebook list. In reality, I spent meaningful ten-minute chats at just five stands — and quality beat quantity."
          },
          {
            "qId": "b1-t5-q22",
            "speaker": "Claire Dawson",
            "voice": "female_au",
            "text": "You still admit your opening conversation at the first stand went awkwardly. What happened?"
          },
          {
            "qId": "b1-t5-q22",
            "speaker": "Daniel Mensah",
            "voice": "male_uk",
            "text": "Luckily I didn't spill coffee on anyone's laptop and I definitely grabbed their email card! My mistake was asking a basic question about what projects the firm built — information sitting right at the top of their homepage."
          },
          {
            "qId": "b1-t5-q23",
            "speaker": "Claire Dawson",
            "voice": "female_au",
            "text": "Still, your fifth chat landed a summer internship. What surprised you most once you started work?"
          },
          {
            "qId": "b1-t5-q23",
            "speaker": "Daniel Mensah",
            "voice": "male_uk",
            "text": "I expected ten weeks stuck indoors photocopying spreadsheets and avoiding client calls. Instead, senior engineers took me outdoors onto a riverbank to help measure real bridge repairs during week two!"
          },
          {
            "qId": "b1-t5-q24",
            "speaker": "Claire Dawson",
            "voice": "female_au",
            "text": "And by September they offered you a permanent contract. What single habit helped you win that offer?"
          },
          {
            "qId": "b1-t5-q24",
            "speaker": "Daniel Mensah",
            "voice": "male_uk",
            "text": "I didn't work unpaid Saturdays, and I never moaned when software lagged. Every Friday afternoon I asked my supervisor for honest feedback and made sure I fixed that exact mistake the very next week."
          },
          {
            "qId": "b1-t5-q25",
            "speaker": "Claire Dawson",
            "voice": "female_au",
            "text": "Finally, what advice would you pass on to first-year students heading to their very first career fair?"
          },
          {
            "qId": "b1-t5-q25",
            "speaker": "Daniel Mensah",
            "voice": "male_uk",
            "text": "Don't wait until final year and don't rehearse a robotic speech about your childhood. Go early just to practise chatting without pressure, and ask curious questions about daily life in the job."
          }
        ],
        "questions": [
          {
            "id": "b1-t5-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why did Daniel almost decide not to attend his university's autumn career fair?",
            "options": [
              "He believed lecturers wanted him to skip it.",
              "The venue was two hours outside the city.",
              "He assumed firms only wanted top-scoring students."
            ],
            "answer": 2,
            "evidence": "assumed big firms only wanted people with top marks in every exam",
            "whyWrong": {
              "0": "Giảng viên thực tế đã khuyến khích sinh viên tới tham dự buổi hội chợ.",
              "1": "Hội trường tổ chức chỉ cách khuôn viên trường đúng mười phút đi bộ."
            },
            "fixTip": "Nghe suy nghĩ tự ti ban đầu (I just assumed...) để hiểu lý do suýt bỏ cuộc.",
            "vocabTags": [
              "top marks",
              "pointless",
              "civil engineer"
            ]
          },
          {
            "id": "b1-t5-q21",
            "num": 21,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many company stands did Daniel speak with meaningfully during the afternoon?",
            "options": [
              "Twelve",
              "Five",
              "Twenty"
            ],
            "answer": 1,
            "evidence": "spent meaningful ten-minute chats at just five stands",
            "whyWrong": {
              "0": "12 là số gian hàng Daniel ghi sẵn trong sổ kế hoạch ban đầu.",
              "2": "20 là số tờ rơi mà bạn bè Daniel khoe thu thập được."
            },
            "fixTip": "Chú ý từ In reality để tách số thực tế ra khỏi số kế hoạch và số người khác.",
            "vocabTags": [
              "leaflets",
              "booths",
              "meaningful chats"
            ]
          },
          {
            "id": "b1-t5-q22",
            "num": 22,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What mistake did Daniel make at his very first stand?",
            "options": [
              "He asked a basic question found on their homepage.",
              "He spilled coffee across the recruiter's laptop.",
              "He forgot to write down the recruiter's email address."
            ],
            "answer": 0,
            "evidence": "asking a basic question about what projects the firm built — information sitting right at the top of their homepage",
            "whyWrong": {
              "1": "Daniel may mắn không hề làm đổ cà phê lên máy tính của ai cả.",
              "2": "Anh ấy chắc chắn đã lấy được danh thiếp email từ nhà tuyển dụng."
            },
            "fixTip": "Tách những việc không xảy ra (didn't spill, grabbed) khỏi cụm chốt My mistake was.",
            "vocabTags": [
              "homepage",
              "awkwardly",
              "email card"
            ]
          },
          {
            "id": "b1-t5-q23",
            "num": 23,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What surprised Daniel most about his summer internship tasks?",
            "options": [
              "Working entirely alone from a home desk",
              "Being banned from attending client calls",
              "Helping measure real bridge repairs outdoors"
            ],
            "answer": 2,
            "evidence": "senior engineers took me outdoors onto a riverbank to help measure real bridge repairs",
            "whyWrong": {
              "0": "Daniel đi ra công trường ven sông cùng các kỹ sư chứ không làm tại nhà.",
              "1": "Việc bị cấm dự cuộc gọi khách hàng chỉ là nỗi lo cũ (I expected), không phải thực tế."
            },
            "fixTip": "Cặp câu I expected... Instead... luôn chỉ rõ điều gây bất ngờ thực sự.",
            "vocabTags": [
              "bridge repairs",
              "riverbank",
              "spreadsheets"
            ]
          },
          {
            "id": "b1-t5-q24",
            "num": 24,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What helped Daniel earn a full-time offer at the end of his placement?",
            "options": [
              "Regularly asking for feedback and acting on it",
              "Working unpaid overtime every Saturday morning",
              "Complaining quietly whenever software slowed down"
            ],
            "answer": 0,
            "evidence": "asked my supervisor for honest feedback and made sure I fixed that exact mistake",
            "whyWrong": {
              "1": "Anh ấy nói rõ mình không hề làm thêm giờ không lương vào thứ Bảy.",
              "2": "Daniel phủ định việc phàn nàn mỗi khi phần mềm chạy chậm (never moaned)."
            },
            "fixTip": "Khớp hành động fixed that exact mistake với cụm acting on it trong đáp án.",
            "vocabTags": [
              "supervisor",
              "honest feedback",
              "permanent contract"
            ]
          },
          {
            "id": "b1-t5-q25",
            "num": 25,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What advice does Daniel offer first-year students attending their first career fair?",
            "options": [
              "Wait until final year before speaking to employers.",
              "Go just to practise chatting without pressure.",
              "Memorise a ten-minute speech about your childhood."
            ],
            "answer": 1,
            "evidence": "Go early just to practise chatting without pressure",
            "whyWrong": {
              "0": "Daniel khuyên thẳng Don't wait until final year (đừng đợi đến năm cuối).",
              "2": "Anh ấy bảo đừng học thuộc bài phát biểu máy móc về tuổi thơ."
            },
            "fixTip": "Chú ý hai mệnh lệnh phủ định Don't... để lọc nhanh lời khuyên tích cực ở câu sau.",
            "vocabTags": [
              "first-year",
              "without pressure",
              "curious questions"
            ]
          }
        ]
      }
    ]
  }
];
})();

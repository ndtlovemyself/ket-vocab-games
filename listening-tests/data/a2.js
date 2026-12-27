/*
 * CEFR Listening A2 — Authentic Exam Format (5 parts, 25 questions/test, 30 min).
 * 5 full original tests (125 questions total). Zero copyrighted text copied.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.A2 = [
  {
    "id": "a2-t1",
    "level": "A2",
    "index": 1,
    "free": true,
    "durationMin": 30,
    "title": "City Library Membership & Study Rooms",
    "topic": "Education & Services",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Short dialogues (Questions 1–5)",
        "instructions": "For each question, choose the correct answer (A, B or C). You will hear five short conversations.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a2-t1-q1",
            "speaker": "Leo",
            "voice": "male_uk",
            "text": "Hi Hannah, are you coming to practise in the library music room on Saturday morning? Does it open at half past nine?"
          },
          {
            "qId": "a2-t1-q1",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "It opens at nine thirty on weekdays, Leo, not on Saturdays. Because the cleaners finish late, it actually opens at 10:15 a.m., and our piano booking starts at eleven."
          },
          {
            "qId": "a2-t1-q2",
            "speaker": "Chloe",
            "voice": "female_us",
            "text": "Mark, are you ready to go? Did you remember your library card? I saw it on the kitchen table earlier."
          },
          {
            "qId": "a2-t1-q2",
            "speaker": "Mark",
            "voice": "male_us",
            "text": "Wait, it's not on the table anymore, and my coat pocket is empty too. Oh, here it is — I slipped it inside my blue folder with my essays."
          },
          {
            "qId": "a2-t1-q3",
            "speaker": "Sam",
            "voice": "male_au",
            "text": "Excuse me, with this new student library card, do I get free colour photocopying or free DVD rentals?"
          },
          {
            "qId": "a2-t1-q3",
            "speaker": "Librarian",
            "voice": "female_uk",
            "text": "I'm afraid colour copies cost twenty pence and new films are two pounds each. However, black-and-white printing doesn't cost anything for the first ten pages every day."
          },
          {
            "qId": "a2-t1-q4",
            "speaker": "Nora",
            "voice": "female_us",
            "text": "Are we walking straight to the cafe from the library? The sun looked bright when I arrived this morning."
          },
          {
            "qId": "a2-t1-q4",
            "speaker": "Dan",
            "voice": "male_uk",
            "text": "Take your umbrella, Nora. Look through the window — the pavements are completely wet and people are rushing past with hoods up. At least snow isn't due until next week."
          },
          {
            "qId": "a2-t1-q5",
            "speaker": "Owen",
            "voice": "male_us",
            "text": "What are you borrowing for your history project, Maya? That travel guide to Rome or the science dictionary?"
          },
          {
            "qId": "a2-t1-q5",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "Neither, actually. The guide didn't cover the right period, so I'm taking this life story about how a famous inventor built his workshop."
          }
        ],
        "questions": [
          {
            "id": "a2-t1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What time does the music room open on Saturday?",
            "options": [
              "9:30 a.m.",
              "10:15 a.m.",
              "11:00 a.m."
            ],
            "answer": 1,
            "evidence": "actually opens at 10:15 a.m.",
            "whyWrong": {
              "0": "9:30 là giờ mở cửa vào các ngày trong tuần (weekdays), không phải thứ Bảy.",
              "2": "11:00 là giờ bắt đầu lịch đặt đàn piano của hai bạn, không phải giờ mở cửa phòng."
            },
            "fixTip": "Nghe kỹ sự khác nhau giữa giờ ngày thường, giờ mở cửa thứ Bảy và giờ bắt đầu buổi tập.",
            "vocabTags": [
              "weekdays",
              "music room",
              "booking"
            ]
          },
          {
            "id": "a2-t1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Where did Mark leave his library card?",
            "options": [
              "On the kitchen table",
              "In his coat pocket",
              "Inside his blue folder"
            ],
            "answer": 2,
            "evidence": "slipped it inside my blue folder",
            "whyWrong": {
              "0": "Chloe thấy thẻ trên bàn bếp trước đó, nhưng giờ thẻ không còn ở đó nữa.",
              "1": "Mark kiểm tra túi áo khoác và thấy túi trống rỗng."
            },
            "fixTip": "Chờ người nói kiểm tra hết các nơi được nhắc rồi mới chốt vị trí thật sự.",
            "vocabTags": [
              "library card",
              "coat pocket",
              "folder"
            ]
          },
          {
            "id": "a2-t1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What is free with a new student library card?",
            "options": [
              "Black-and-white printing",
              "Colour photocopying",
              "Borrowing new films"
            ],
            "answer": 0,
            "evidence": "black-and-white printing doesn't cost anything",
            "whyWrong": {
              "1": "Photo màu tốn 20 xu mỗi trang chứ không miễn phí.",
              "2": "Thuê phim mới tốn 2 bảng mỗi đĩa."
            },
            "fixTip": "Nhận diện cách diễn đạt phủ định 'doesn't cost anything' đồng nghĩa với 'free'.",
            "vocabTags": [
              "photocopying",
              "printing",
              "cost anything"
            ]
          },
          {
            "id": "a2-t1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is the weather like outside the library right now?",
            "options": [
              "Windy and sunny",
              "Rainy and wet",
              "Cold and snowy"
            ],
            "answer": 1,
            "evidence": "pavements are completely wet",
            "whyWrong": {
              "0": "Trời chỉ nắng lúc sáng khi Nora mới đến, không phải thời tiết hiện tại.",
              "2": "Tuyết được dự báo tuần sau mới có chứ không phải lúc này."
            },
            "fixTip": "Kết hợp các manh mối 'umbrella', 'pavements are completely wet' và 'hoods up' để suy ra trời đang mưa.",
            "vocabTags": [
              "umbrella",
              "pavements",
              "hoods up"
            ]
          },
          {
            "id": "a2-t1-q5",
            "num": 5,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Which book does Maya decide to borrow for her project?",
            "options": [
              "A travel guide to Rome",
              "A dictionary of science",
              "A biography of an inventor"
            ],
            "answer": 2,
            "evidence": "life story about how a famous inventor built his workshop",
            "whyWrong": {
              "0": "Maya nói 'Neither' vì cuốn hướng dẫn du lịch Rome không đúng giai đoạn lịch sử cô cần.",
              "1": "Từ điển khoa học bị loại ngay ở câu 'Neither'."
            },
            "fixTip": "Học cách bắt cụm đồng nghĩa: 'life story about a famous inventor' tương ứng với 'biography of an inventor'.",
            "vocabTags": [
              "biography",
              "inventor",
              "travel guide"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Gap fill notes (Questions 6–10)",
        "instructions": "For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        "formTitle": "Central City Library — Study Room Notes",
        "multiExtract": false,
        "script": [
          {
            "qId": "a2-t1-q6",
            "speaker": "Library Manager",
            "voice": "female_uk",
            "text": "Welcome to the redesigned Central City Library. First, please remember our quiet study floor has moved from level two up to level 3, just below the staff offices on level four."
          },
          {
            "qId": "a2-t1-q7",
            "speaker": "Library Manager",
            "voice": "female_uk",
            "text": "If you need a room for group projects, you can reserve one online. In the past groups stayed for three hours, but now the maximum group booking time is 2 hours so more students get a turn."
          },
          {
            "qId": "a2-t1-q8",
            "speaker": "Library Manager",
            "voice": "female_uk",
            "text": "You can also leave heavy bags in our downstairs lockers. There is a refundable deposit of 5 pounds for a locker key, which you get back when you return it. Replacement library cards still cost eight pounds."
          },
          {
            "qId": "a2-t1-q9",
            "speaker": "Library Manager",
            "voice": "female_uk",
            "text": "Need help with printing or Wi-Fi at the weekend? Our weekend IT helper is Mr Benson — I'll spell that surname for you: B-E-N-S-O-N. You can find him beside the main desk."
          },
          {
            "qId": "a2-t1-q10",
            "speaker": "Library Manager",
            "voice": "female_uk",
            "text": "Finally, our evening study club meets on Mondays, Tuesdays, Wednesdays and Fridays from six until eight. Please note it does not run on Thursday because those rooms host local author talks."
          }
        ],
        "questions": [
          {
            "id": "a2-t1-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Quiet study floor: Level ______",
            "hint": "Số tầng (vd: 2)",
            "answer": "3",
            "accept": [
              "3",
              "three",
              "third",
              "3rd"
            ],
            "evidence": "moved from level two up to level 3",
            "whyWrong": "Dễ ghi nhầm số 2 (vị trí cũ) hoặc số 4 (văn phòng nhân viên).",
            "fixTip": "Nghe cụm 'moved from ... up to ...' để bắt đúng con số mới nhất.",
            "vocabTags": [
              "quiet study floor",
              "staff offices"
            ]
          },
          {
            "id": "a2-t1-q7",
            "num": 7,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Maximum group booking time: ______ hours",
            "hint": "Số giờ (vd: 3)",
            "answer": "2",
            "accept": [
              "2",
              "two",
              "2 hours",
              "two hours"
            ],
            "evidence": "maximum group booking time is 2 hours",
            "whyWrong": "Nhiều bạn bị bẫy bởi 'three hours' vốn là quy định cũ trước đây.",
            "fixTip": "Cảnh giác với cụm 'In the past ... but now ...' vì đáp án luôn nằm sau 'but now'.",
            "vocabTags": [
              "group booking",
              "maximum",
              "reserve"
            ]
          },
          {
            "id": "a2-t1-q8",
            "num": 8,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Deposit for a locker key: ______ pounds",
            "hint": "Số tiền bằng bảng (vd: 10)",
            "answer": "5",
            "accept": [
              "5",
              "five",
              "£5",
              "5 pounds",
              "five pounds"
            ],
            "evidence": "refundable deposit of 5 pounds for a locker key",
            "whyWrong": "Dễ nhầm sang mức phí 8 bảng vốn dùng để làm lại thẻ thư viện bị mất.",
            "fixTip": "Gắn chặt số tiền với đúng danh từ ngay sau nó (locker key vs replacement cards).",
            "vocabTags": [
              "refundable deposit",
              "locker key",
              "replacement"
            ]
          },
          {
            "id": "a2-t1-q9",
            "num": 9,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Surname of the weekend IT helper: ______",
            "hint": "Họ người phụ trách (đánh vần)",
            "answer": "Benson",
            "accept": [
              "Benson",
              "benson",
              "Mr Benson",
              "mr benson"
            ],
            "evidence": "B-E-N-S-O-N",
            "whyWrong": "Dễ viết sai thành 'Bensen' hoặc 'Denson' nếu không bám từng chữ cái được đánh vần.",
            "fixTip": "Tập viết nhanh từng chữ cái khi nghe người nói thông báo 'spell that surname'.",
            "vocabTags": [
              "surname",
              "IT helper",
              "main desk"
            ]
          },
          {
            "id": "a2-t1-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "Day the evening study club does NOT meet: ______",
            "hint": "Thứ trong tuần",
            "answer": "Thursday",
            "accept": [
              "Thursday",
              "thursday",
              "Thursdays",
              "thursdays"
            ],
            "evidence": "does not run on Thursday",
            "whyWrong": "Dễ chép nhầm ngày thứ Hai hoặc thứ Sáu trong danh sách ngày câu lạc bộ có mở.",
            "fixTip": "Gạch chân chữ 'NOT' trong đề và đợi cụm 'does not run on' ở vế sau.",
            "vocabTags": [
              "study club",
              "author talks"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Longer conversation (Questions 11–15)",
        "instructions": "For each question, choose the correct answer (A, B or C). You will hear Ben talking to his friend Priya about studying at the city library.",
        "multiExtract": false,
        "script": [
          {
            "qId": "a2-t1-q11",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Hi Priya, why are you heading to the city library today? I thought your home internet was working fine again."
          },
          {
            "qId": "a2-t1-q11",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Yes, the Wi-Fi's great now, and my flatmate's party was last Saturday. It's just that my flat is really noisy because builders are fixing the roof all morning, so I can't concentrate."
          },
          {
            "qId": "a2-t1-q12",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Good idea, I'll join you and finally get a membership card. Is it still twenty pounds a year for adults?"
          },
          {
            "qId": "a2-t1-q12",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Twenty is for full-time workers. Teenagers only pay eight pounds, and because you're a part-time student this term, yours is fifteen pounds for the year."
          },
          {
            "qId": "a2-t1-q13",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Nice! What should I put in my backpack to sign up? I don't have a driving licence, and should I stop for passport photos?"
          },
          {
            "qId": "a2-t1-q13",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Don't bother with photos, the staff take them free at the desk. Just bring a letter with your home address, like a bank statement or electricity bill."
          },
          {
            "qId": "a2-t1-q14",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Easy. Wait — shall I grab two coffees on the way into our group study room? Can we still fit six of us in there with laptops?"
          },
          {
            "qId": "a2-t1-q14",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Yes, up to six students is still fine, and the desk sockets work for laptops. Just skip the takeaway coffees — since last month hot drinks aren't allowed inside, only plain water bottles."
          },
          {
            "qId": "a2-t1-q15",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Thanks for warning me! Once we finish this essay around seven, fancy going to the cinema or browsing the bookshop by the station?"
          },
          {
            "qId": "a2-t1-q15",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "The bookshop closes at half past six, and I'm way too hungry for a film. That new noodle bar across from the park stays open till nine — let's eat there straight after."
          }
        ],
        "questions": [
          {
            "id": "a2-t1-q11",
            "num": 11,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Priya want to study at the library instead of home?",
            "options": [
              "It is quieter than her flat",
              "Her internet at home stopped working",
              "Her flatmate is having a party"
            ],
            "answer": 0,
            "evidence": "my flat is really noisy because builders are fixing the roof",
            "whyWrong": {
              "1": "Priya xác nhận Wi-Fi ở nhà hiện vẫn dùng tốt.",
              "2": "Bữa tiệc của bạn cùng phòng diễn ra từ thứ Bảy tuần trước."
            },
            "fixTip": "Nối ý 'flat is really noisy' với nhu cầu tìm nơi yên tĩnh hơn ('quieter than her flat').",
            "vocabTags": [
              "concentrate",
              "builders",
              "flatmate"
            ]
          },
          {
            "id": "a2-t1-q12",
            "num": 12,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How much does a yearly library membership cost for part-time students?",
            "options": [
              "£8",
              "£12",
              "£15"
            ],
            "answer": 2,
            "evidence": "part-time student this term, yours is fifteen pounds",
            "whyWrong": {
              "0": "8 bảng là mức phí dành cho thanh thiếu niên (teenagers).",
              "1": "Mức 12 bảng hoàn toàn không được nhắc đến trong hội thoại."
            },
            "fixTip": "Chú ý câu phân loại đối tượng rõ ràng trước từng con số giá tiền.",
            "vocabTags": [
              "membership",
              "part-time student",
              "full-time workers"
            ]
          },
          {
            "id": "a2-t1-q13",
            "num": 13,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What does Ben need to bring to get his card?",
            "options": [
              "Two passport photos",
              "A letter with his address",
              "His driving licence"
            ],
            "answer": 1,
            "evidence": "bring a letter with your home address",
            "whyWrong": {
              "0": "Nhân viên chụp ảnh miễn phí tại quầy nên Ben không cần mang ảnh thẻ.",
              "2": "Ben nói rõ mình không có bằng lái xe."
            },
            "fixTip": "Bắt nhanh lời khuyên trực tiếp sau cụm 'Just bring ...' để loại trừ các vật không cần thiết.",
            "vocabTags": [
              "bank statement",
              "electricity bill",
              "sign up"
            ]
          },
          {
            "id": "a2-t1-q14",
            "num": 14,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What rule changed in the group study rooms last month?",
            "options": [
              "Hot drinks are no longer allowed",
              "Laptops cannot be plugged in",
              "Only two students can sit inside"
            ],
            "answer": 0,
            "evidence": "since last month hot drinks aren't allowed inside",
            "whyWrong": {
              "1": "Ổ cắm trên bàn vẫn hoạt động bình thường cho laptop.",
              "2": "Phòng vẫn chứa tối đa 6 sinh viên như cũ."
            },
            "fixTip": "Lắng nghe mốc thời gian 'since last month' kèm phủ định 'aren't allowed'.",
            "vocabTags": [
              "takeaway coffees",
              "plain water",
              "sockets"
            ]
          },
          {
            "id": "a2-t1-q15",
            "num": 15,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Where will Ben and Priya probably go after finishing their essay?",
            "options": [
              "To the cinema on High Street",
              "To a bookshop near the station",
              "To a noodle bar opposite the park"
            ],
            "answer": 2,
            "evidence": "new noodle bar across from the park stays open till nine",
            "whyWrong": {
              "0": "Priya thấy quá đói nên không muốn đi xem phim lúc bảy giờ.",
              "1": "Hiệu sách đóng cửa lúc 6:30 nên họ không kịp ghé sau 7 giờ."
            },
            "fixTip": "Suy ra lựa chọn cuối cùng bằng cách loại trừ hai địa điểm không phù hợp giờ mở cửa và tâm trạng.",
            "vocabTags": [
              "noodle bar",
              "across from",
              "browse"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Gist & attitude (Questions 16–20)",
        "instructions": "For each question, choose the correct answer (A, B or C). You will hear five short recordings.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a2-t1-q16",
            "speaker": "Ms Patel",
            "voice": "female_au",
            "text": "Good morning, everyone. Our coach trip to the central library is still on for Friday. Please pack your notebooks, a list of three research questions, and your student ID card so you're ready when we arrive."
          },
          {
            "qId": "a2-t1-q17",
            "speaker": "Jack",
            "voice": "male_us",
            "text": "Hi Mum, it's Jack. The train's stuck outside the station and the library desk closes in twenty minutes. I'm really nervous I won't return these textbooks before the deadline!"
          },
          {
            "qId": "a2-t1-q18",
            "speaker": "Rachel",
            "voice": "female_uk",
            "text": "I started using the new city library app last week. It doesn't offer author chats or music lessons, but searching for audiobooks takes seconds and the layout is so simple."
          },
          {
            "qId": "a2-t1-q19",
            "speaker": "Toby",
            "voice": "male_au",
            "text": "That study workshop was pretty long, wasn't it? Still, the room felt comfortable and cool."
          },
          {
            "qId": "a2-t1-q19",
            "speaker": "Mia",
            "voice": "female_us",
            "text": "Yeah, I didn't mind the length actually, but those note-taking tips were definitely brilliant — I'll use them for every exam."
          },
          {
            "qId": "a2-t1-q19",
            "speaker": "Toby",
            "voice": "male_au",
            "text": "Totally agree, those tips saved us loads of revision time."
          },
          {
            "qId": "a2-t1-q20",
            "speaker": "David",
            "voice": "male_uk",
            "text": "I really wanted to attend my first book club evening last Thursday. I had the room number written down and I'd finished every chapter, but my boss asked me to stay late at the office."
          }
        ],
        "questions": [
          {
            "id": "a2-t1-q16",
            "num": 16,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why is the teacher speaking to the students?",
            "options": [
              "To cancel the bus",
              "To explain what to prepare",
              "To collect trip money"
            ],
            "answer": 1,
            "evidence": "pack your notebooks, a list of three research questions",
            "whyWrong": {
              "0": "Cô khẳng định chuyến xe buýt vẫn diễn ra bình thường ('is still on').",
              "2": "Đoạn ghi âm không nhắc đến việc thu tiền."
            },
            "fixTip": "Tìm động từ chỉ mục đích thông báo như 'Please pack ... so you're ready'.",
            "vocabTags": [
              "coach trip",
              "research questions",
              "student ID"
            ]
          },
          {
            "id": "a2-t1-q17",
            "num": 17,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does the student feel in the voicemail?",
            "options": [
              "Excited about a new novel",
              "Angry about a fine",
              "Worried about being late"
            ],
            "answer": 2,
            "evidence": "really nervous I won't return these textbooks before the deadline",
            "whyWrong": {
              "0": "Jack không nhắc tới cuốn tiểu thuyết mới nào cả.",
              "1": "Cậu ấy lo không kịp hạn trả sách chứ chưa bị phạt."
            },
            "fixTip": "Chú ý tính từ cảm xúc 'really nervous' để suy ra trạng thái lo lắng.",
            "vocabTags": [
              "stuck",
              "deadline",
              "nervous"
            ]
          },
          {
            "id": "a2-t1-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does the woman like most about the library website?",
            "options": [
              "It is easy to find audiobooks",
              "It lets you chat with authors",
              "It gives free music lessons"
            ],
            "answer": 0,
            "evidence": "searching for audiobooks takes seconds and the layout is so simple",
            "whyWrong": {
              "1": "Cô nói rõ ứng dụng không có tính năng trò chuyện với tác giả.",
              "2": "Ứng dụng cũng không cung cấp bài học nhạc."
            },
            "fixTip": "Cụm 'takes seconds and the layout is so simple' diễn đạt lại cho 'easy to find'.",
            "vocabTags": [
              "audiobooks",
              "layout",
              "simple"
            ]
          },
          {
            "id": "a2-t1-q19",
            "num": 19,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do the two friends agree about after the workshop?",
            "options": [
              "The room was too warm",
              "The talk lasted too long",
              "The note-taking tips were useful"
            ],
            "answer": 2,
            "evidence": "Totally agree, those tips saved us loads of revision time",
            "whyWrong": {
              "0": "Toby nói căn phòng mát mẻ và dễ chịu chứ không nóng.",
              "1": "Chỉ Toby thấy buổi học dài, còn Mia nói cô không ngại độ dài đó."
            },
            "fixTip": "Chỉ chọn phương án cả hai người đều đồng tình, chú ý câu chốt 'Totally agree'.",
            "vocabTags": [
              "workshop",
              "note-taking",
              "revision"
            ]
          },
          {
            "id": "a2-t1-q20",
            "num": 20,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why did the man miss the first book club meeting?",
            "options": [
              "He forgot the room number",
              "He had to stay late at work",
              "He did not finish the book"
            ],
            "answer": 1,
            "evidence": "my boss asked me to stay late at the office",
            "whyWrong": {
              "0": "David đã ghi lại số phòng sẵn sàng từ trước.",
              "2": "Anh ấy đã đọc xong toàn bộ các chương sách."
            },
            "fixTip": "Loại trừ hai yếu tố đã hoàn thành trước từ 'but', lấy lý do thực sự sau 'but'.",
            "vocabTags": [
              "book club",
              "chapter",
              "stay late"
            ]
          }
        ]
      },
      {
        "num": 5,
        "type": "matching",
        "title": "Part 5 — Matching (Questions 21–25)",
        "instructions": "For each question, choose the correct letter (A–H). What is each person going to borrow or use at the library?",
        "matchingHeading": "Items & facilities (A–H)",
        "multiExtract": false,
        "options": [
          {
            "key": "A",
            "text": "Cookbook"
          },
          {
            "key": "B",
            "text": "Film DVD"
          },
          {
            "key": "C",
            "text": "Language coursebook"
          },
          {
            "key": "D",
            "text": "3D printer"
          },
          {
            "key": "E",
            "text": "Local history map"
          },
          {
            "key": "F",
            "text": "Board game"
          },
          {
            "key": "G",
            "text": "Music keyboard"
          },
          {
            "key": "H",
            "text": "Graphic novel"
          }
        ],
        "script": [
          {
            "qId": "a2-t1-q21",
            "speaker": "Sophie",
            "voice": "female_au",
            "text": "Our friends kept busy at the library today, Ryan! Did Lucas borrow a film DVD like he planned?"
          },
          {
            "qId": "a2-t1-q21",
            "speaker": "Ryan",
            "voice": "male_uk",
            "text": "Actually no, he changed his mind because of his village exhibition. He spent two hours copying an old local history map instead."
          },
          {
            "qId": "a2-t1-q22",
            "speaker": "Sophie",
            "voice": "female_au",
            "text": "That's clever. And what about Elena? She's flying to Madrid next month, isn't she?"
          },
          {
            "qId": "a2-t1-q22",
            "speaker": "Ryan",
            "voice": "male_uk",
            "text": "Right, so she picked up a beginner Spanish language coursebook — she wants to practise ordering food before she flies."
          },
          {
            "qId": "a2-t1-q23",
            "speaker": "Sophie",
            "voice": "female_au",
            "text": "Did Oliver try out the new 3D printer upstairs?"
          },
          {
            "qId": "a2-t1-q23",
            "speaker": "Ryan",
            "voice": "male_uk",
            "text": "No, that room was fully booked. He stayed downstairs in the sound booth practising chords on the electric keyboard instead."
          },
          {
            "qId": "a2-t1-q24",
            "speaker": "Sophie",
            "voice": "female_au",
            "text": "What did my cousin Grace choose? She's hosting dinner for six people tonight and wants some fresh meal ideas."
          },
          {
            "qId": "a2-t1-q24",
            "speaker": "Ryan",
            "voice": "male_uk",
            "text": "She headed straight to the recipe shelves and checked out a thick book full of vegetarian dinners."
          },
          {
            "qId": "a2-t1-q25",
            "speaker": "Sophie",
            "voice": "female_au",
            "text": "And your brother Noah? Did he borrow that board game for the weekend?"
          },
          {
            "qId": "a2-t1-q25",
            "speaker": "Ryan",
            "voice": "male_uk",
            "text": "Someone else had already taken it, so Noah grabbed a graphic novel with amazing superhero drawings."
          }
        ],
        "questions": [
          {
            "id": "a2-t1-q21",
            "num": 21,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Lucas (club member)",
            "answer": "E",
            "evidence": "copying an old local history map instead",
            "whyWrong": "Bẫy là Film DVD (B) mà Lucas định mượn ban đầu nhưng sau đó đã đổi ý.",
            "fixTip": "Nghe đến hết câu trả lời của người thứ hai để tránh chọn phương án dự định ban đầu.",
            "vocabTags": [
              "changed his mind",
              "exhibition",
              "history map"
            ]
          },
          {
            "id": "a2-t1-q22",
            "num": 22,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Elena (weekend visitor)",
            "answer": "C",
            "evidence": "picked up a beginner Spanish language coursebook",
            "whyWrong": "Dễ phân tâm bởi kế hoạch đi Madrid nhưng đồ vật thực tế Elena mượn là sách học tiếng Tây Ban Nha.",
            "fixTip": "Nối tên người với cụm động từ 'picked up' để tìm đúng đồ vật được mượn.",
            "vocabTags": [
              "coursebook",
              "beginner",
              "practise"
            ]
          },
          {
            "id": "a2-t1-q23",
            "num": 23,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Oliver (music student)",
            "answer": "G",
            "evidence": "practising chords on the electric keyboard instead",
            "whyWrong": "Bẫy là 3D printer (D) do Sophie hỏi đến trước, nhưng phòng máy in đã kín lịch.",
            "fixTip": "Nhớ từ đồng nghĩa: 'electric keyboard' trong đoạn nghe ứng với 'Music keyboard' (G).",
            "vocabTags": [
              "sound booth",
              "chords",
              "keyboard"
            ]
          },
          {
            "id": "a2-t1-q24",
            "num": 24,
            "type": "matching",
            "skill": "inference",
            "prompt": "Grace (Sophie's cousin)",
            "answer": "A",
            "evidence": "checked out a thick book full of vegetarian dinners",
            "whyWrong": "Dễ nhầm sang Graphic novel (H) vì cùng là sách dày ('thick book').",
            "fixTip": "Dựa vào từ khóa 'recipe shelves' và 'vegetarian dinners' để suy ra Cookbook (A).",
            "vocabTags": [
              "recipe shelves",
              "checked out",
              "cookbook"
            ]
          },
          {
            "id": "a2-t1-q25",
            "num": 25,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Noah (Ryan's brother)",
            "answer": "H",
            "evidence": "Noah grabbed a graphic novel with amazing superhero drawings",
            "whyWrong": "Bẫy là Board game (F), nhưng đã có người khác mượn trước đó.",
            "fixTip": "Tập trung vào từ khóa 'already taken' để loại ngay phương án F và lấy đáp án sau 'so'.",
            "vocabTags": [
              "graphic novel",
              "drawings",
              "grabbed"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a2-t2",
    "level": "A2",
    "index": 2,
    "free": true,
    "durationMin": 30,
    "title": "Booking a Coastal Train Weekend",
    "topic": "Travel & Transport",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Short dialogues (Questions 1–5)",
        "instructions": "For each question, choose the correct answer (A, B or C). You will hear five short conversations.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a2-t2-q1",
            "speaker": "Alice",
            "voice": "female_au",
            "text": "Excuse me, the board shows platform 2 for the coastal train to Brighton. Is that still right?"
          },
          {
            "qId": "a2-t2-q1",
            "speaker": "Station Agent",
            "voice": "male_uk",
            "text": "No, there are track repairs on platform 2, and platform 5 is for Oxford. Please hurry over to platform 7 — your Brighton train boards in six minutes."
          },
          {
            "qId": "a2-t2-q2",
            "speaker": "Tom",
            "voice": "male_au",
            "text": "I'm packing for our seaside walk, Megan. Should I take thick wool gloves and a big beach umbrella?"
          },
          {
            "qId": "a2-t2-q2",
            "speaker": "Megan",
            "voice": "female_uk",
            "text": "Forget the gloves, it's mild, and a big umbrella will turn inside out in the sea breeze. Just pack a light rain jacket in your rucksack."
          },
          {
            "qId": "a2-t2-q3",
            "speaker": "Omar",
            "voice": "male_uk",
            "text": "Does this weekend rail pass cover both our return train seats and the local coastal buses?"
          },
          {
            "qId": "a2-t2-q3",
            "speaker": "Clerk",
            "voice": "female_us",
            "text": "Yes, return seats and local bus rides are completely included. Only breakfast at the guesthouse isn't included — you pay for that there."
          },
          {
            "qId": "a2-t2-q4",
            "speaker": "Liam",
            "voice": "male_us",
            "text": "How are you getting from the train station to the harbour hotel, Ella? Walking or taking the hotel minibus?"
          },
          {
            "qId": "a2-t2-q4",
            "speaker": "Ella",
            "voice": "female_uk",
            "text": "My suitcase is way too heavy to walk, and the minibus doesn't run on Sundays. I'll catch a cab with two other passengers going the same way."
          },
          {
            "qId": "a2-t2-q5",
            "speaker": "Ruby",
            "voice": "female_uk",
            "text": "Oh no, our morning train hasn't moved yet. Is the ticket machine down, or are there too many bicycles onboard?"
          },
          {
            "qId": "a2-t2-q5",
            "speaker": "Conductor",
            "voice": "male_us",
            "text": "Sorry for the delay, everyone. Strong winds blew a fallen tree across the track near Hove, so staff are clearing the rails right now."
          }
        ],
        "questions": [
          {
            "id": "a2-t2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "Which platform does the coastal train to Brighton leave from?",
            "options": [
              "Platform 2",
              "Platform 5",
              "Platform 7"
            ],
            "answer": 2,
            "evidence": "hurry over to platform 7",
            "whyWrong": {
              "0": "Sân ga số 2 đang có sửa chữa đường ray nên không dùng được.",
              "1": "Sân ga số 5 dành cho chuyến tàu đi Oxford."
            },
            "fixTip": "Nghe đến hết thông báo sửa chữa để tránh nhầm sân ga hiển thị cũ trên bảng.",
            "vocabTags": [
              "platform",
              "track repairs",
              "boards"
            ]
          },
          {
            "id": "a2-t2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What should Tom pack for the seaside walk?",
            "options": [
              "A light rain jacket",
              "Thick wool gloves",
              "A large beach umbrella"
            ],
            "answer": 0,
            "evidence": "pack a light rain jacket in your rucksack",
            "whyWrong": {
              "1": "Thời tiết ôn hòa nên Megan bảo bỏ găng tay len dày lại.",
              "2": "Ô lớn dễ bị gió biển thổi lật ngược."
            },
            "fixTip": "Ghi nhớ các món bị loại sau từ 'Forget' và chốt món sau 'Just pack'.",
            "vocabTags": [
              "sea breeze",
              "rucksack",
              "rain jacket"
            ]
          },
          {
            "id": "a2-t2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What is NOT included in the weekend rail pass?",
            "options": [
              "Return train seats",
              "Breakfast at the guesthouse",
              "Local bus rides"
            ],
            "answer": 1,
            "evidence": "breakfast at the guesthouse isn't included",
            "whyWrong": {
              "0": "Ghế tàu khứ hồi đã nằm trong gói vé cuối tuần.",
              "2": "Xe buýt ven biển địa phương cũng được bao gồm."
            },
            "fixTip": "Tập trung vào từ khóa phủ định 'Only ... isn't included'.",
            "vocabTags": [
              "rail pass",
              "included",
              "guesthouse"
            ]
          },
          {
            "id": "a2-t2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How will Ella get from the train station to the harbour hotel?",
            "options": [
              "On foot",
              "By hotel minibus",
              "In a shared taxi"
            ],
            "answer": 2,
            "evidence": "catch a cab with two other passengers",
            "whyWrong": {
              "0": "Va li quá nặng nên Ella không đi bộ được.",
              "1": "Xe trung chuyển của khách sạn không chạy vào Chủ nhật."
            },
            "fixTip": "Nhớ cụm đồng nghĩa Anh-Mỹ: 'catch a cab with two other passengers' chính là 'shared taxi'.",
            "vocabTags": [
              "minibus",
              "cab",
              "harbour"
            ]
          },
          {
            "id": "a2-t2-q5",
            "num": 5,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why is the morning train running late today?",
            "options": [
              "A fallen tree blocked the track",
              "The ticket machine broke down",
              "Too many cyclists got on board"
            ],
            "answer": 0,
            "evidence": "blew a fallen tree across the track",
            "whyWrong": {
              "1": "Ruby chỉ đoán máy bán vé hỏng, người soát vé không xác nhận điều này.",
              "2": "Đoạn giải thích không nhắc gì tới việc quá tải xe đạp."
            },
            "fixTip": "Phân biệt giữa câu hỏi suy đoán của hành khách và nguyên nhân chính thức từ nhân viên tàu.",
            "vocabTags": [
              "delay",
              "track",
              "clearing"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Gap fill notes (Questions 6–10)",
        "instructions": "For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        "formTitle": "Seaside Express — Weekend Trip Form",
        "multiExtract": false,
        "script": [
          {
            "qId": "a2-t2-q6",
            "speaker": "Travel Host",
            "voice": "male_au",
            "text": "Thank you for booking our Seaside Express weekend! Station doors open at 7:15, and remember our old brochure said eight o'clock, but the updated departure time is 7:45 sharp."
          },
          {
            "qId": "a2-t2-q7",
            "speaker": "Travel Host",
            "voice": "male_au",
            "text": "If you haven't paid yet, the standard return fare is thirty-six pounds. However, anyone holding a railcard pays just 24 pounds for the full return ticket."
          },
          {
            "qId": "a2-t2-q8",
            "speaker": "Travel Host",
            "voice": "male_au",
            "text": "When we arrive at the coast, we'll check into our lovely guesthouse called Harbourview. Let me spell it for your form: H-A-R-B-O-U-R-V-I-E-W."
          },
          {
            "qId": "a2-t2-q9",
            "speaker": "Travel Host",
            "voice": "male_au",
            "text": "On Saturday afternoon we'll take a coastal boat tour. Don't wait in the station car park or at the beach cafe — meet our guide by the pier ten minutes before sailing."
          },
          {
            "qId": "a2-t2-q10",
            "speaker": "Travel Host",
            "voice": "male_au",
            "text": "On Sunday afternoon, both the town museum and the old lighthouse stay open as usual. Just keep in mind the aquarium closes on Sunday afternoon for tank cleaning."
          }
        ],
        "questions": [
          {
            "id": "a2-t2-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Early morning departure time: ______",
            "hint": "Giờ tàu chạy (vd: 8:15)",
            "answer": "7:45",
            "accept": [
              "7:45",
              "7.45",
              "07:45",
              "seven forty-five",
              "quarter to eight"
            ],
            "evidence": "updated departure time is 7:45 sharp",
            "whyWrong": "Dễ ghi nhầm giờ mở cửa ga (7:15) hoặc giờ in cũ trong tờ rơi (8:00).",
            "fixTip": "Ưu tiên nghe cụm 'updated departure time' để lấy giờ tàu chạy chính thức.",
            "vocabTags": [
              "brochure",
              "departure time",
              "sharp"
            ]
          },
          {
            "id": "a2-t2-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Return ticket price with railcard: ______ pounds",
            "hint": "Giá vé bảng Anh (vd: 30)",
            "answer": "24",
            "accept": [
              "24",
              "twenty-four",
              "£24",
              "24 pounds",
              "twenty four pounds"
            ],
            "evidence": "holding a railcard pays just 24 pounds",
            "whyWrong": "36 bảng là giá vé tiêu chuẩn cho người không có thẻ giảm giá railcard.",
            "fixTip": "Đọc kỹ điều kiện 'with railcard' trong đề rồi mới bắt số tiền tương ứng.",
            "vocabTags": [
              "return fare",
              "railcard",
              "return ticket"
            ]
          },
          {
            "id": "a2-t2-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Name of the seaside guesthouse: ______",
            "hint": "Tên nhà nghỉ (đánh vần)",
            "answer": "Harbourview",
            "accept": [
              "Harbourview",
              "Harbour View",
              "harbourview",
              "harbour view"
            ],
            "evidence": "H-A-R-B-O-U-R-V-I-E-W",
            "whyWrong": "Dễ bỏ sót chữ 'u' kiểu Anh trong 'Harbour' hoặc ghi sai thứ tự âm cuối.",
            "fixTip": "Luôn nghe kỹ phần đánh vần kiểu Anh để viết đúng 'o-u-r'.",
            "vocabTags": [
              "check into",
              "seaside",
              "guesthouse"
            ]
          },
          {
            "id": "a2-t2-q9",
            "num": 9,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Meeting point for the coastal boat tour: the ______",
            "hint": "Địa điểm gặp mặt",
            "answer": "pier",
            "accept": [
              "pier",
              "old pier",
              "the pier"
            ],
            "evidence": "meet our guide by the pier",
            "whyWrong": "Bãi đậu xe nhà ga và quán cà phê bãi biển là hai điểm không được dùng làm chỗ tập trung.",
            "fixTip": "Bỏ qua danh sách sau 'Don't wait in', chỉ ghi danh từ sau 'meet our guide by'.",
            "vocabTags": [
              "boat tour",
              "pier",
              "sailing"
            ]
          },
          {
            "id": "a2-t2-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "Facility closed on Sunday afternoon: ______",
            "hint": "Địa điểm đóng cửa",
            "answer": "aquarium",
            "accept": [
              "aquarium",
              "the aquarium"
            ],
            "evidence": "aquarium closes on Sunday afternoon",
            "whyWrong": "Bảo tàng và ngọn hải đăng vẫn mở bình thường vào chiều Chủ nhật.",
            "fixTip": "Tách rõ nhóm nơi mở ('stay open') và nơi duy nhất đóng cửa ('closes').",
            "vocabTags": [
              "lighthouse",
              "aquarium",
              "tank cleaning"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Longer conversation (Questions 11–15)",
        "instructions": "For each question, choose the correct answer (A, B or C). You will hear Freya and Dylan planning their coastal train weekend.",
        "multiExtract": false,
        "script": [
          {
            "qId": "a2-t2-q11",
            "speaker": "Freya",
            "voice": "female_uk",
            "text": "Let's book our coastal train tickets today, Dylan. Could we leave Thursday evening?"
          },
          {
            "qId": "a2-t2-q11",
            "speaker": "Dylan",
            "voice": "male_us",
            "text": "I've got a dentist appointment on Thursday evening. Leaving Saturday morning leaves too little time, so let's go with Friday afternoon."
          },
          {
            "qId": "a2-t2-q12",
            "speaker": "Freya",
            "voice": "female_uk",
            "text": "Friday afternoon works well! How long does the journey take? I read the bus takes two hours ten minutes."
          },
          {
            "qId": "a2-t2-q12",
            "speaker": "Dylan",
            "voice": "male_us",
            "text": "Yeah, and the slow train stopping at every village takes two hours thirty-five. Our direct coastal train is much faster — just one hour forty minutes."
          },
          {
            "qId": "a2-t2-q13",
            "speaker": "Freya",
            "voice": "female_uk",
            "text": "Brilliant! I'll pick our seats online now. Just keep us away from the buffet car, okay? Even though the seats have big tables and cost the same price, it's always busy and loud with people passing through."
          },
          {
            "qId": "a2-t2-q13",
            "speaker": "Dylan",
            "voice": "male_us",
            "text": "Fair point, I'll reserve two quiet window seats in coach B instead."
          },
          {
            "qId": "a2-t2-q14",
            "speaker": "Freya",
            "voice": "female_uk",
            "text": "Have you emailed the hotel about hiring bikes or getting a restaurant map?"
          },
          {
            "qId": "a2-t2-q14",
            "speaker": "Dylan",
            "voice": "male_us",
            "text": "We can sort bikes when we arrive. I did ask them for somewhere downstairs on the ground floor so we don't carry heavy suitcases up steps."
          },
          {
            "qId": "a2-t2-q15",
            "speaker": "Freya",
            "voice": "female_uk",
            "text": "Good thinking! What shall we do first once we drop off our bags? Swim in the sea or visit the town castle?"
          },
          {
            "qId": "a2-t2-q15",
            "speaker": "Dylan",
            "voice": "male_us",
            "text": "The sea's freezing in April, and the castle shuts at five. Honestly, I haven't eaten since breakfast, so let's grab fish and chips on the promenade first."
          }
        ],
        "questions": [
          {
            "id": "a2-t2-q11",
            "num": 11,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which departure day do Freya and Dylan finally choose?",
            "options": [
              "Thursday evening",
              "Friday afternoon",
              "Saturday morning"
            ],
            "answer": 1,
            "evidence": "let's go with Friday afternoon",
            "whyWrong": {
              "0": "Dylan có lịch hẹn nha sĩ vào tối thứ Năm.",
              "2": "Đi sáng thứ Bảy thì thời gian chơi ở biển quá ít."
            },
            "fixTip": "Nghe đủ cả ba ngày được cân nhắc rồi chốt ngày cuối cùng sau 'so let's go with'.",
            "vocabTags": [
              "dentist appointment",
              "departure",
              "too little time"
            ]
          },
          {
            "id": "a2-t2-q12",
            "num": 12,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How long does the direct coastal train journey take?",
            "options": [
              "1 hour 40 minutes",
              "2 hours 10 minutes",
              "2 hours 35 minutes"
            ],
            "answer": 0,
            "evidence": "direct coastal train is much faster — just one hour forty minutes",
            "whyWrong": {
              "1": "2 giờ 10 phút là thời gian đi bằng xe buýt.",
              "2": "2 giờ 35 phút là chuyến tàu chậm dừng ở tất cả các làng."
            },
            "fixTip": "Phân biệt rõ ba phương tiện (bus, slow train, direct coastal train) trước khi chọn số phút.",
            "vocabTags": [
              "direct train",
              "journey",
              "village"
            ]
          },
          {
            "id": "a2-t2-q13",
            "num": 13,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why doesn't Freya want to book seats next to the buffet car?",
            "options": [
              "The seats have no tables",
              "They cost ten pounds extra",
              "It is always busy and loud"
            ],
            "answer": 2,
            "evidence": "always busy and loud with people passing through",
            "whyWrong": {
              "0": "Freya nói khu ghế đó có bàn lớn bình thường.",
              "1": "Giá ghế ở đó bằng với các ghế khác chứ không đắt hơn."
            },
            "fixTip": "Chú ý cấu trúc nhượng bộ 'Even though ...' vì lý do thật sự luôn nằm ngay sau dấu phẩy.",
            "vocabTags": [
              "buffet car",
              "coach",
              "busy and loud"
            ]
          },
          {
            "id": "a2-t2-q14",
            "num": 14,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Dylan ask the hotel to keep ready for them?",
            "options": [
              "Two hired bicycles",
              "A room on the ground floor",
              "A map of seafood cafés"
            ],
            "answer": 1,
            "evidence": "ask them for somewhere downstairs on the ground floor",
            "whyWrong": {
              "0": "Hai bạn sẽ tính chuyện thuê xe đạp khi tới nơi.",
              "2": "Dylan không gửi email xin bản đồ quán hải sản."
            },
            "fixTip": "Ghép cụm 'somewhere downstairs on the ground floor' với nhu cầu không phải xách va li lên cầu thang.",
            "vocabTags": [
              "ground floor",
              "suitcases",
              "downstairs"
            ]
          },
          {
            "id": "a2-t2-q15",
            "num": 15,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What will they probably do first after dropping off their bags?",
            "options": [
              "Buy fish and chips on the promenade",
              "Visit the town castle",
              "Go swimming in the sea"
            ],
            "answer": 0,
            "evidence": "grab fish and chips on the promenade first",
            "whyWrong": {
              "1": "Lâu đài thị trấn đóng cửa lúc năm giờ nên không kịp đi.",
              "2": "Nước biển tháng Tư quá lạnh để bơi."
            },
            "fixTip": "Lý do 'freezing' và 'shuts at five' loại bỏ hai đáp án nhiễu trước khi Dylan chốt ăn uống.",
            "vocabTags": [
              "promenade",
              "freezing",
              "drop off"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Gist & attitude (Questions 16–20)",
        "instructions": "For each question, choose the correct answer (A, B or C). You will hear five short recordings.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a2-t2-q16",
            "speaker": "Helen",
            "voice": "female_au",
            "text": "People always stress about driving to the coast in traffic. When I took the train last summer, I just sat back with a paperback, watched green hills glide past, and arrived totally refreshed."
          },
          {
            "qId": "a2-t2-q17",
            "speaker": "Ethan",
            "voice": "male_uk",
            "text": "Hey Sam, you won't believe my luck! I ran down the platform and jumped on the earlier train just as the doors closed — so I'll reach the coast half an hour ahead of schedule!"
          },
          {
            "qId": "a2-t2-q18",
            "speaker": "Claire",
            "voice": "female_us",
            "text": "Welcome to your weekend tour, everyone. You can pay by card almost everywhere and most cafés have free tables, so the main thing I'd advise is wearing comfortable walking shoes for the steep cliff paths."
          },
          {
            "qId": "a2-t2-q19",
            "speaker": "Nina",
            "voice": "female_uk",
            "text": "The hot chocolate in this cafe carriage is a bit sweet for me, isn't it?"
          },
          {
            "qId": "a2-t2-q19",
            "speaker": "Paul",
            "voice": "male_au",
            "text": "Agreed, and it's busy too — though those views of the bay from the huge windows are easily the best part."
          },
          {
            "qId": "a2-t2-q19",
            "speaker": "Nina",
            "voice": "female_uk",
            "text": "Oh definitely, I can't stop taking photos of the water."
          },
          {
            "qId": "a2-t2-q20",
            "speaker": "Jake",
            "voice": "male_us",
            "text": "My coastal weekend was brilliant overall. I loved photographing fishing boats and grabbing ice cream in the square. The only awful bit was standing outside the bus stop in the rain for thirty minutes."
          }
        ],
        "questions": [
          {
            "id": "a2-t2-q16",
            "num": 16,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the woman mainly describing about her summer trip?",
            "options": [
              "How to pack a suitcase",
              "Where to buy cheap souvenirs",
              "Why travelling by train is relaxing"
            ],
            "answer": 2,
            "evidence": "sat back with a paperback, watched green hills glide past, and arrived totally refreshed",
            "whyWrong": {
              "0": "Helen không hề hướng dẫn cách xếp hành lý.",
              "1": "Cô ấy không nhắc tới quà lưu niệm trong đoạn nói."
            },
            "fixTip": "Nghe ý bao quát của cả đoạn: so sánh áp lực lái xe với cảm giác thư giãn khi đi tàu.",
            "vocabTags": [
              "paperback",
              "refreshed",
              "traffic"
            ]
          },
          {
            "id": "a2-t2-q17",
            "num": 17,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why is the passenger relieved when he calls his friend?",
            "options": [
              "He caught the earlier train",
              "He found his lost phone",
              "He got a window seat"
            ],
            "answer": 0,
            "evidence": "jumped on the earlier train just as the doors closed",
            "whyWrong": {
              "1": "Cậu ấy không bị mất điện thoại.",
              "2": "Đoạn ghi âm không nói gì về chỗ ngồi cạnh cửa sổ."
            },
            "fixTip": "Dựa vào cụm 'you won't believe my luck!' và 'ahead of schedule' để hiểu lý do thở phào.",
            "vocabTags": [
              "ahead of schedule",
              "luck",
              "doors closed"
            ]
          },
          {
            "id": "a2-t2-q18",
            "num": 18,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the tour guide's main advice to visitors?",
            "options": [
              "Bring extra cash for taxis",
              "Wear comfortable walking shoes",
              "Book restaurant tables a month ahead"
            ],
            "answer": 1,
            "evidence": "main thing I'd advise is wearing comfortable walking shoes",
            "whyWrong": {
              "0": "Hầu hết các nơi đều chấp nhận thanh toán thẻ nên không cần nhiều tiền mặt.",
              "2": "Đa số quán cà phê đều còn bàn trống."
            },
            "fixTip": "Chú ý cụm dẫn trực tiếp 'the main thing I'd advise is ...'.",
            "vocabTags": [
              "cliff paths",
              "comfortable",
              "pay by card"
            ]
          },
          {
            "id": "a2-t2-q19",
            "num": 19,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What do the two travellers like best about the cafe carriage?",
            "options": [
              "The views from the large windows",
              "The hot chocolate recipe",
              "The friendly waiter"
            ],
            "answer": 0,
            "evidence": "views of the bay from the huge windows are easily the best part",
            "whyWrong": {
              "1": "Cả hai đều thấy sô-cô-la nóng hơi ngọt quá.",
              "2": "Họ không hề nhắc tới người phục vụ."
            },
            "fixTip": "Ghép 'huge windows' với 'large windows' và cụm chốt 'easily the best part'.",
            "vocabTags": [
              "cafe carriage",
              "bay",
              "best part"
            ]
          },
          {
            "id": "a2-t2-q20",
            "num": 20,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What did the boy NOT enjoy during his coastal weekend?",
            "options": [
              "Taking photos of the boats",
              "Eating ice cream in the square",
              "Waiting half an hour in the rain"
            ],
            "answer": 2,
            "evidence": "only awful bit was standing outside the bus stop in the rain for thirty minutes",
            "whyWrong": {
              "0": "Jake rất thích chụp ảnh những chiếc thuyền đánh cá.",
              "1": "Cậu ấy cũng rất thích ăn kem ở quảng trường."
            },
            "fixTip": "Đổi cụm 'thirty minutes' sang 'half an hour' và chú ý từ đánh giá tiêu cực 'only awful bit'.",
            "vocabTags": [
              "awful bit",
              "fishing boats",
              "thirty minutes"
            ]
          }
        ]
      },
      {
        "num": 5,
        "type": "matching",
        "title": "Part 5 — Matching (Questions 21–25)",
        "instructions": "For each question, choose the correct letter (A–H). What activity does each person want to do at the coast?",
        "matchingHeading": "Coastal activities (A–H)",
        "multiExtract": false,
        "options": [
          {
            "key": "A",
            "text": "Art gallery"
          },
          {
            "key": "B",
            "text": "Boat trip"
          },
          {
            "key": "C",
            "text": "Coastal cycling"
          },
          {
            "key": "D",
            "text": "Souvenir shopping"
          },
          {
            "key": "E",
            "text": "Fish market visit"
          },
          {
            "key": "F",
            "text": "Rockpool exploring"
          },
          {
            "key": "G",
            "text": "Lighthouse climb"
          },
          {
            "key": "H",
            "text": "Miniature railway"
          }
        ],
        "script": [
          {
            "qId": "a2-t2-q21",
            "speaker": "Amira",
            "voice": "female_uk",
            "text": "I'm so excited for our big family weekend! Does your mum still want to spend Saturday in the art gallery?"
          },
          {
            "qId": "a2-t2-q21",
            "speaker": "Callum",
            "voice": "male_uk",
            "text": "She considered it, Amira, but now she's much keener to climb the old lighthouse and take sunset photos from the top."
          },
          {
            "qId": "a2-t2-q22",
            "speaker": "Amira",
            "voice": "female_uk",
            "text": "Lovely! And what about your dad? Is he joining her?"
          },
          {
            "qId": "a2-t2-q22",
            "speaker": "Callum",
            "voice": "male_uk",
            "text": "No, Dad wants to set his alarm early so he can visit the harbour fish market before the best catches sell out."
          },
          {
            "qId": "a2-t2-q23",
            "speaker": "Amira",
            "voice": "female_uk",
            "text": "I hope my sister Sana doesn't mind heights if we visit the lighthouse."
          },
          {
            "qId": "a2-t2-q23",
            "speaker": "Callum",
            "voice": "male_uk",
            "text": "Oh, she definitely won't climb those stairs — she booked herself onto a harbour boat trip around the bay instead."
          },
          {
            "qId": "a2-t2-q24",
            "speaker": "Amira",
            "voice": "female_uk",
            "text": "What will keep my little cousin Benny happy on Sunday?"
          },
          {
            "qId": "a2-t2-q24",
            "speaker": "Callum",
            "voice": "male_uk",
            "text": "He's obsessed with tiny locomotives, so he's going straight to that miniature railway along the park lake."
          },
          {
            "qId": "a2-t2-q25",
            "speaker": "Amira",
            "voice": "female_uk",
            "text": "And Uncle Raj is coming by train too, right? What's he hoping to do?"
          },
          {
            "qId": "a2-t2-q25",
            "speaker": "Callum",
            "voice": "male_uk",
            "text": "He's bringing his helmet so he can hire a bike and go coastal cycling along the flat cliff path."
          }
        ],
        "questions": [
          {
            "id": "a2-t2-q21",
            "num": 21,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Mum (Callum's mother)",
            "answer": "G",
            "evidence": "keener to climb the old lighthouse",
            "whyWrong": "Bẫy là Art gallery (A) mà mẹ Callum cân nhắc lúc đầu nhưng sau đã đổi sang leo hải đăng.",
            "fixTip": "Nghe hết mệnh đề sau 'but now' để không dính bẫy dự định cũ.",
            "vocabTags": [
              "lighthouse",
              "sunset",
              "considered"
            ]
          },
          {
            "id": "a2-t2-q22",
            "num": 22,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Dad (Callum's father)",
            "answer": "E",
            "evidence": "visit the harbour fish market before the best catches sell out",
            "whyWrong": "Không chọn nhầm Boat trip (B) dù đều diễn ra gần bến cảng (harbour).",
            "fixTip": "Gạch chân cụm hoạt động chính 'visit the harbour fish market' thay vì chỉ nghe địa điểm 'harbour'.",
            "vocabTags": [
              "fish market",
              "sell out",
              "alarm"
            ]
          },
          {
            "id": "a2-t2-q23",
            "num": 23,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Sana (Amira's sister)",
            "answer": "B",
            "evidence": "booked herself onto a harbour boat trip",
            "whyWrong": "Bẫy là Lighthouse climb (G), nhưng Sana sợ độ cao nên không leo cầu thang hải đăng.",
            "fixTip": "Phân biệt điều nhân vật từ chối ('won't climb') với thứ họ thực sự đặt chỗ ('booked').",
            "vocabTags": [
              "heights",
              "booked",
              "bay"
            ]
          },
          {
            "id": "a2-t2-q24",
            "num": 24,
            "type": "matching",
            "skill": "inference",
            "prompt": "Benny (young cousin)",
            "answer": "H",
            "evidence": "straight to that miniature railway along the park lake",
            "whyWrong": "Đừng chọn Rockpool exploring (F) vì Benny thích tàu hỏa nhỏ chứ không nhắc chuyện tìm sinh vật bãi đá.",
            "fixTip": "Dựa vào sở thích 'obsessed with tiny locomotives' để nối chuẩn với Miniature railway (H).",
            "vocabTags": [
              "locomotives",
              "miniature railway",
              "obsessed"
            ]
          },
          {
            "id": "a2-t2-q25",
            "num": 25,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Uncle Raj (family friend)",
            "answer": "C",
            "evidence": "hire a bike and go coastal cycling",
            "whyWrong": "Khác với những người ở bến cảng, chú Raj chọn thuê xe đạp đi dọc đường vách đá.",
            "fixTip": "Chi tiết 'bringing his helmet' và 'hire a bike' dẫn thẳng đến đáp án Coastal cycling (C).",
            "vocabTags": [
              "helmet",
              "hire a bike",
              "cliff path"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a2-t3",
    "level": "A2",
    "index": 3,
    "free": false,
    "durationMin": 30,
    "title": "New Sports Centre & Fitness Classes",
    "topic": "Sport & Health",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Short dialogues (Questions 1–5)",
        "instructions": "For each question, choose the correct answer (A, B or C). You will hear five short conversations.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a2-t3-q1",
            "speaker": "Kieran",
            "voice": "male_uk",
            "text": "Hi, I'd like to try morning yoga tomorrow. Does the class finish at quarter past eight or half past nine?"
          },
          {
            "qId": "a2-t3-q1",
            "speaker": "Instructor",
            "voice": "female_us",
            "text": "Neither — swimming registration is at 8:15, and our cafe opens at 9:30. Morning yoga starts at 7:45 and runs for one hour, so it ends at 8:45 a.m."
          },
          {
            "qId": "a2-t3-q2",
            "speaker": "Zoe",
            "voice": "female_uk",
            "text": "Are you ready for the gym, Mia? Don't forget a clean towel and your running trainers."
          },
          {
            "qId": "a2-t3-q2",
            "speaker": "Mia",
            "voice": "female_au",
            "text": "Got them both in my bag! Oh wait — my plastic water bottle is still drying beside the kitchen sink. Hold on two seconds."
          },
          {
            "qId": "a2-t3-q3",
            "speaker": "Gavin",
            "voice": "male_au",
            "text": "Is everything at the sports centre open as usual this weekend? I wanted to play tennis outdoors."
          },
          {
            "qId": "a2-t3-q3",
            "speaker": "Receptionist",
            "voice": "male_us",
            "text": "The indoor swimming pool and the cycling studio are open normally. Unfortunately, the outdoor tennis courts are closed for repainting until Monday."
          },
          {
            "qId": "a2-t3-q4",
            "speaker": "Bella",
            "voice": "female_us",
            "text": "How was your very first badminton match tonight, Aaron? Did you manage to win?"
          },
          {
            "qId": "a2-t3-q4",
            "speaker": "Aaron",
            "voice": "male_uk",
            "text": "I lost the final set, actually, but I scored far more points than expected and I'm really proud of how I played. Can't wait for Tuesday!"
          },
          {
            "qId": "a2-t3-q5",
            "speaker": "Matt",
            "voice": "male_us",
            "text": "Did you pick up a cheese sandwich or some biscuits from the vending machine after swimming, Tessa?"
          },
          {
            "qId": "a2-t3-q5",
            "speaker": "Tessa",
            "voice": "female_uk",
            "text": "I wanted something lighter today, so I bought a cup of sliced mango and strawberries from the cafe counter instead."
          }
        ],
        "questions": [
          {
            "id": "a2-t3-q1",
            "num": 1,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What time does the morning yoga class finish?",
            "options": [
              "8:15 a.m.",
              "8:45 a.m.",
              "9:30 a.m."
            ],
            "answer": 1,
            "evidence": "runs for one hour, so it ends at 8:45 a.m.",
            "whyWrong": {
              "0": "8:15 là giờ đăng ký bơi lội chứ không phải giờ kết thúc lớp yoga.",
              "2": "9:30 là giờ quán cà phê của trung tâm mở cửa."
            },
            "fixTip": "Cộng thêm thời lượng buổi học ('starts at 7:45 and runs for one hour') để kiểm chứng con số cuối cùng.",
            "vocabTags": [
              "yoga",
              "registration",
              "ends at"
            ]
          },
          {
            "id": "a2-t3-q2",
            "num": 2,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which item does Mia forget to put in her gym bag?",
            "options": [
              "Her clean towel",
              "Her running trainers",
              "Her plastic water bottle"
            ],
            "answer": 2,
            "evidence": "my plastic water bottle is still drying beside the kitchen sink",
            "whyWrong": {
              "0": "Mia xác nhận đã cho khăn sạch vào túi ('Got them both').",
              "1": "Giày chạy bộ cũng đã nằm sẵn trong túi tập."
            },
            "fixTip": "Chú ý cụm 'Got them both' loại luôn hai món đầu, sau đó bắt món sót lại sau 'Oh wait'.",
            "vocabTags": [
              "gym bag",
              "trainers",
              "kitchen sink"
            ]
          },
          {
            "id": "a2-t3-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What is NOT open at the sports centre this weekend?",
            "options": [
              "The outdoor tennis courts",
              "The indoor swimming pool",
              "The cycling studio"
            ],
            "answer": 0,
            "evidence": "outdoor tennis courts are closed for repainting",
            "whyWrong": {
              "1": "Hồ bơi trong nhà vẫn mở cửa bình thường.",
              "2": "Phòng tập đạp xe cũng hoạt động như thường lệ."
            },
            "fixTip": "Tìm từ khóa báo đóng cửa ('Unfortunately ... closed') để trả lời câu hỏi phủ định NOT.",
            "vocabTags": [
              "tennis courts",
              "repainting",
              "studio"
            ]
          },
          {
            "id": "a2-t3-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Aaron probably feel about his first badminton match?",
            "options": [
              "Disappointed to lose",
              "Pleased with his progress",
              "Too tired to play again"
            ],
            "answer": 1,
            "evidence": "scored far more points than expected and I'm really proud of how I played",
            "whyWrong": {
              "0": "Dù thua séc cuối nhưng Aaron không hề tỏ ra thất vọng.",
              "2": "Cậu ấy hào hứng chờ trận thứ Ba tới chứ không thấy quá mệt."
            },
            "fixTip": "Đừng chỉ bám từ 'lost'; hãy nghe vế sau 'but ... really proud' để nắm thái độ thật.",
            "vocabTags": [
              "badminton",
              "scored",
              "proud"
            ]
          },
          {
            "id": "a2-t3-q5",
            "num": 5,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What kind of snack does Tessa buy after swimming?",
            "options": [
              "A cheese sandwich",
              "A packet of biscuits",
              "A bowl of fresh fruit"
            ],
            "answer": 2,
            "evidence": "cup of sliced mango and strawberries",
            "whyWrong": {
              "0": "Tessa chọn đồ ăn nhẹ hơn bánh mì kẹp phô mai.",
              "1": "Cô ấy không mua bánh quy ở máy bán hàng tự động."
            },
            "fixTip": "Nhận diện cách gọi tên cụ thể 'sliced mango and strawberries' chính là 'fresh fruit'.",
            "vocabTags": [
              "vending machine",
              "sliced mango",
              "strawberries"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Gap fill notes (Questions 6–10)",
        "instructions": "For each question, write the correct answer in the gap. Write one word or a number or a date or a time.",
        "formTitle": "Riverside Sports Centre — Opening Guide",
        "multiExtract": false,
        "script": [
          {
            "qId": "a2-t3-q6",
            "speaker": "Centre Manager",
            "voice": "female_au",
            "text": "Hello everyone, and welcome to the new Riverside Sports Centre. We have a ten-metre children's pool, and our main swimming pool is 25 metres long — half the size of an Olympic pool."
          },
          {
            "qId": "a2-t3-q7",
            "speaker": "Centre Manager",
            "voice": "female_au",
            "text": "Membership is affordable for local families. Adults pay thirty-two pounds a month, while young people under eighteen pay just 18 pounds monthly. There's no ten-pound joining fee during May."
          },
          {
            "qId": "a2-t3-q8",
            "speaker": "Centre Manager",
            "voice": "female_au",
            "text": "Travelling here is easy too. Inside our covered rack there is space for forty bicycles, and right outside the entrance there are 60 parking spaces for cars."
          },
          {
            "qId": "a2-t3-q9",
            "speaker": "Centre Manager",
            "voice": "female_au",
            "text": "If you'd like a personal training plan, book a chat with our head fitness coach, Coach Kowalski. I'll spell her surname carefully: K-O-W-A-L-S-K-I."
          },
          {
            "qId": "a2-t3-q10",
            "speaker": "Centre Manager",
            "voice": "female_au",
            "text": "One quick rule before you start exploring. Light snacks are welcome in the lobby and the viewing area, but food is strictly forbidden inside the gym — water bottles only, please."
          }
        ],
        "questions": [
          {
            "id": "a2-t3-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Length of the main swimming pool: ______ metres",
            "hint": "Chiều dài hồ bơi (mét)",
            "answer": "25",
            "accept": [
              "25",
              "twenty-five",
              "25m",
              "25 metres",
              "25 meters"
            ],
            "evidence": "main swimming pool is 25 metres long",
            "whyWrong": "Dễ ghi nhầm số 10 (hồ bơi trẻ em) hoặc suy đoán sai từ chữ 'Olympic'.",
            "fixTip": "Nghe chính xác danh từ đứng trước con số ('main swimming pool').",
            "vocabTags": [
              "swimming pool",
              "metres",
              "Olympic"
            ]
          },
          {
            "id": "a2-t3-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Monthly fee for young people under 18: ______ pounds",
            "hint": "Phí mỗi tháng (bảng Anh)",
            "answer": "18",
            "accept": [
              "18",
              "eighteen",
              "£18",
              "18 pounds",
              "eighteen pounds"
            ],
            "evidence": "young people under eighteen pay just 18 pounds monthly",
            "whyWrong": "32 bảng là phí tháng dành cho người lớn, còn 10 bảng là phí gia nhập được miễn trong tháng Năm.",
            "fixTip": "Tách rõ ba khoản phí: người lớn, dưới 18 tuổi và phí gia nhập.",
            "vocabTags": [
              "monthly",
              "joining fee",
              "affordable"
            ]
          },
          {
            "id": "a2-t3-q8",
            "num": 8,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Number of car parking spaces outside: ______",
            "hint": "Số chỗ đậu xe",
            "answer": "60",
            "accept": [
              "60",
              "sixty",
              "60 spaces",
              "sixty spaces"
            ],
            "evidence": "60 parking spaces for cars",
            "whyWrong": "40 là số chỗ để xe đạp trong mái che, không phải chỗ đậu ô tô ngoài cổng.",
            "fixTip": "Cẩn thận phân biệt cặp số đọc gần nhau (40 vs 60) và đúng loại phương tiện.",
            "vocabTags": [
              "covered rack",
              "entrance",
              "parking spaces"
            ]
          },
          {
            "id": "a2-t3-q9",
            "num": 9,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Surname of the head fitness coach: ______",
            "hint": "Họ huấn luyện viên (đánh vần)",
            "answer": "Kowalski",
            "accept": [
              "Kowalski",
              "kowalski",
              "Coach Kowalski"
            ],
            "evidence": "K-O-W-A-L-S-K-I",
            "whyWrong": "Dễ viết nhầm chữ 'W' thành 'V' hoặc nhầm chữ 'I' cuối với 'Y'.",
            "fixTip": "Ghi chép chính xác từng chữ cái riêng lẻ khi người nói đánh vần họ nước ngoài.",
            "vocabTags": [
              "fitness coach",
              "training plan",
              "surname"
            ]
          },
          {
            "id": "a2-t3-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "Room where food is strictly forbidden: the ______",
            "hint": "Tên phòng tập",
            "answer": "gym",
            "accept": [
              "gym",
              "main gym",
              "the gym"
            ],
            "evidence": "food is strictly forbidden inside the gym",
            "whyWrong": "Khu sảnh (lobby) và khu ngồi xem (viewing area) vẫn cho phép ăn nhẹ.",
            "fixTip": "Nghe liên từ 'but' để bắt đúng khu vực bị cấm ăn uống hoàn toàn.",
            "vocabTags": [
              "viewing area",
              "forbidden",
              "lobby"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Longer conversation (Questions 11–15)",
        "instructions": "For each question, choose the correct answer (A, B or C). You will hear Liam and Hannah talking about fitness classes at the new sports centre.",
        "multiExtract": false,
        "script": [
          {
            "qId": "a2-t3-q11",
            "speaker": "Hannah",
            "voice": "female_au",
            "text": "Are you really signing up for group classes at Riverside, Liam? Running in the park is free, and your doctor didn't say anything about losing weight."
          },
          {
            "qId": "a2-t3-q11",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "I know, it's just that on my own I always quit after a week. When I train with a group, I feel motivated and actually keep showing up."
          },
          {
            "qId": "a2-t3-q12",
            "speaker": "Hannah",
            "voice": "female_au",
            "text": "Makes total sense! Have you looked at the beginner pilates class? Last month it only took eight people, right?"
          },
          {
            "qId": "a2-t3-q12",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "Yes, though they moved it into the larger upstairs studio this week. The yoga class fits twenty there, and now our pilates group can take up to 16 people — eight places are already booked."
          },
          {
            "qId": "a2-t3-q13",
            "speaker": "Hannah",
            "voice": "female_au",
            "text": "Great, let's try indoor cycling too! One tip: don't wear loose football shorts because they catch on the pedals, and skip any heavy cotton jumper or you'll overheat."
          },
          {
            "qId": "a2-t3-q13",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "Good advice — I'll wear firm sports shoes instead so my feet stay steady."
          },
          {
            "qId": "a2-t3-q14",
            "speaker": "Hannah",
            "voice": "female_au",
            "text": "By the way, the new changing rooms look super clean. The hot showers are brilliant and the code lockers work smoothly."
          },
          {
            "qId": "a2-t3-q14",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "Just remember to pack a towel for wet hair — the manager told me the hairdryers haven't been delivered yet and won't arrive until next month."
          },
          {
            "qId": "a2-t3-q15",
            "speaker": "Hannah",
            "voice": "female_au",
            "text": "Okay, thanks! Shall we go together tomorrow morning or this Friday evening?"
          },
          {
            "qId": "a2-t3-q15",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "Tomorrow I start work early, and Friday evening I'm visiting my grandma. Next Monday afternoon at four looks completely free for both of us."
          }
        ],
        "questions": [
          {
            "id": "a2-t3-q11",
            "num": 11,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the main reason Liam wants to join a group class?",
            "options": [
              "It keeps him motivated to exercise",
              "It is cheaper than running in the park",
              "His doctor told him to lose weight"
            ],
            "answer": 0,
            "evidence": "When I train with a group, I feel motivated and actually keep showing up",
            "whyWrong": {
              "1": "Chạy ngoài công viên miễn phí, rẻ hơn học theo lớp.",
              "2": "Hannah xác nhận bác sĩ không yêu cầu Liam giảm cân."
            },
            "fixTip": "Tìm câu giải thích lý do cá nhân của nhân vật sau cụm 'it's just that'.",
            "vocabTags": [
              "motivated",
              "quit",
              "showing up"
            ]
          },
          {
            "id": "a2-t3-q12",
            "num": 12,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many people can join the beginner pilates class now?",
            "options": [
              "12",
              "16",
              "20"
            ],
            "answer": 1,
            "evidence": "pilates group can take up to 16 people",
            "whyWrong": {
              "0": "Con số 12 không xuất hiện trong hội thoại.",
              "2": "20 người là sức chứa của lớp yoga, không phải pilates."
            },
            "fixTip": "Tách đúng tên môn ('yoga' = 20 vs 'pilates' = 16) và bỏ qua số chỗ đã đặt (8).",
            "vocabTags": [
              "pilates",
              "studio",
              "take up to"
            ]
          },
          {
            "id": "a2-t3-q13",
            "num": 13,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What is best for Liam to wear to indoor cycling?",
            "options": [
              "Loose football shorts",
              "Firm sports shoes",
              "A heavy cotton jumper"
            ],
            "answer": 1,
            "evidence": "wear firm sports shoes instead so my feet stay steady",
            "whyWrong": {
              "0": "Quần đùi rộng dễ vướng vào bàn đạp xe.",
              "2": "Áo len bông dày sẽ làm người tập bị quá nóng."
            },
            "fixTip": "Ghi nhận hai món bị khuyên tránh ('don't wear', 'skip') để chốt trang phục phù hợp.",
            "vocabTags": [
              "pedals",
              "overheat",
              "steady"
            ]
          },
          {
            "id": "a2-t3-q14",
            "num": 14,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which service is NOT yet available inside the changing rooms?",
            "options": [
              "Hairdryers",
              "Hot showers",
              "Lockers with codes"
            ],
            "answer": 0,
            "evidence": "hairdryers haven't been delivered yet",
            "whyWrong": {
              "1": "Vòi sen nước nóng hoạt động rất tốt.",
              "2": "Tủ khóa mã số đã sẵn sàng và dùng mượt."
            },
            "fixTip": "Chú ý thì hiện tại hoàn thành phủ định 'haven't been delivered yet' ứng với 'NOT yet available'.",
            "vocabTags": [
              "changing rooms",
              "code lockers",
              "hairdryers"
            ]
          },
          {
            "id": "a2-t3-q15",
            "num": 15,
            "type": "mcq",
            "skill": "inference",
            "prompt": "When will Liam and Hannah try their first class together?",
            "options": [
              "Tomorrow morning",
              "This Friday evening",
              "Next Monday afternoon"
            ],
            "answer": 2,
            "evidence": "Next Monday afternoon at four looks completely free",
            "whyWrong": {
              "0": "Sáng mai Liam phải đi làm sớm.",
              "1": "Tối thứ Sáu cậu ấy bận đi thăm bà."
            },
            "fixTip": "Loại bỏ các khung giờ bận ở đầu câu để bắt đúng lịch trống cuối cùng.",
            "vocabTags": [
              "free",
              "visiting",
              "start work early"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4 — Gist & attitude (Questions 16–20)",
        "instructions": "For each question, choose the correct answer (A, B or C). You will hear five short recordings.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a2-t3-q16",
            "speaker": "Rachel",
            "voice": "female_uk",
            "text": "Today I'm reviewing the StepUp fitness app. It's actually free for students, and the workout videos are short and friendly. What really makes it shine is how clearly it tracks your daily water and walking habits."
          },
          {
            "qId": "a2-t3-q17",
            "speaker": "Coach Miller",
            "voice": "male_us",
            "text": "Listen up, team! Okay, we didn't win by five goals today, and I don't care about fancy new boots. What made me smile was how calmly you passed the ball to one another in the second half."
          },
          {
            "qId": "a2-t3-q18",
            "speaker": "Isla",
            "voice": "female_au",
            "text": "Before my first adult swimming lesson, I expected cold water and a really strict teacher. The water was chilly, yes, though the instructor turned out really friendly — and the biggest surprise was how fast I improved after just two sessions."
          },
          {
            "qId": "a2-t3-q19",
            "speaker": "Nathan",
            "voice": "male_uk",
            "text": "Sitting at our desks all day makes me stiff. Should we go for long walks after work twice a week?"
          },
          {
            "qId": "a2-t3-q19",
            "speaker": "Sara",
            "voice": "female_us",
            "text": "After work I'm tired, and I don't need new waterproof boots right now. What about a short twenty-minute loop through the park at lunchtime?"
          },
          {
            "qId": "a2-t3-q19",
            "speaker": "Nathan",
            "voice": "male_uk",
            "text": "Love that idea! Let's start with the park loop tomorrow at one."
          },
          {
            "qId": "a2-t3-q20",
            "speaker": "Victor",
            "voice": "male_au",
            "text": "I'm desperate to get back onto the tennis court. My usual partner still lives nearby and the club fees stayed the same, but my doctor told me to rest my knee for another three weeks."
          }
        ],
        "questions": [
          {
            "id": "a2-t3-q16",
            "num": 16,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What does the woman think of the fitness app?",
            "options": [
              "It is too expensive for students",
              "It helps users track daily habits",
              "It has too many difficult videos"
            ],
            "answer": 1,
            "evidence": "clearly it tracks your daily water and walking habits",
            "whyWrong": {
              "0": "Ứng dụng miễn phí cho sinh viên.",
              "2": "Các video bài tập ngắn và dễ tiếp cận chứ không hề khó."
            },
            "fixTip": "Tìm điểm nổi bật nhất được nhấn mạnh sau cụm 'What really makes it shine'.",
            "vocabTags": [
              "tracks",
              "daily habits",
              "workout videos"
            ]
          },
          {
            "id": "a2-t3-q17",
            "num": 17,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why is the football coach happy with the team?",
            "options": [
              "The team passed the ball well",
              "They won by five goals",
              "Every player bought new boots"
            ],
            "answer": 0,
            "evidence": "how calmly you passed the ball to one another",
            "whyWrong": {
              "1": "Đội không thắng cách biệt năm bàn như phương án nhiễu.",
              "2": "Huấn luyện viên nói không quan tâm tới giày mới."
            },
            "fixTip": "Suy ra lý do hài lòng từ cụm cảm xúc 'What made me smile was ...'.",
            "vocabTags": [
              "passed the ball",
              "second half",
              "fancy"
            ]
          },
          {
            "id": "a2-t3-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What surprised the teenager most about her swimming lesson?",
            "options": [
              "How cold the water felt",
              "How strict the teacher was",
              "How quickly she improved"
            ],
            "answer": 2,
            "evidence": "biggest surprise was how fast I improved",
            "whyWrong": {
              "0": "Cô đã lường trước nước có thể lạnh.",
              "1": "Giáo viên thực tế rất dễ thương chứ không nghiêm khắc."
            },
            "fixTip": "Nối cụm đồng nghĩa 'how fast I improved' với 'how quickly she improved'.",
            "vocabTags": [
              "biggest surprise",
              "improved",
              "sessions"
            ]
          },
          {
            "id": "a2-t3-q19",
            "num": 19,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do the two colleagues decide to do?",
            "options": [
              "Walk twice a week after work",
              "Try a short loop through the park",
              "Buy waterproof boots together"
            ],
            "answer": 1,
            "evidence": "short twenty-minute loop through the park at lunchtime",
            "whyWrong": {
              "0": "Sara thấy sau giờ làm quá mệt nên không chọn đi buổi tối.",
              "2": "Sara nói hiện chưa cần mua giày chống nước mới."
            },
            "fixTip": "Theo dõi phương án cuối cùng nhận được câu chốt đồng ý 'Love that idea!'.",
            "vocabTags": [
              "stiff",
              "lunchtime",
              "park loop"
            ]
          },
          {
            "id": "a2-t3-q20",
            "num": 20,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What stopped the man from returning to tennis?",
            "options": [
              "His doctor advised more rest",
              "The club doubled its fees",
              "His partner moved away"
            ],
            "answer": 0,
            "evidence": "my doctor told me to rest my knee for another three weeks",
            "whyWrong": {
              "1": "Phí câu lạc bộ vẫn giữ nguyên chứ không tăng gấp đôi.",
              "2": "Bạn đánh cặp vẫn sống ở gần nhà anh ấy."
            },
            "fixTip": "Chú ý nguyên nhân ngăn cản thực sự xuất hiện sau liên từ tương phản 'but'.",
            "vocabTags": [
              "knee injury",
              "rest",
              "club fees"
            ]
          }
        ]
      },
      {
        "num": 5,
        "type": "matching",
        "title": "Part 5 — Matching (Questions 21–25)",
        "instructions": "For each question, choose the correct letter (A–H). Which fitness class does each person decide to try?",
        "matchingHeading": "Fitness classes (A–H)",
        "multiExtract": false,
        "options": [
          {
            "key": "A",
            "text": "Indoor climbing"
          },
          {
            "key": "B",
            "text": "Water aerobics"
          },
          {
            "key": "C",
            "text": "Table tennis"
          },
          {
            "key": "D",
            "text": "Boxercise"
          },
          {
            "key": "E",
            "text": "Evening yoga"
          },
          {
            "key": "F",
            "text": "Spin cycling"
          },
          {
            "key": "G",
            "text": "Street dance"
          },
          {
            "key": "H",
            "text": "Core strength"
          }
        ],
        "script": [
          {
            "qId": "a2-t3-q21",
            "speaker": "Eva",
            "voice": "female_us",
            "text": "Our street seems so energetic since Riverside opened, Sam! Did your flatmate Maya join boxercise like she said?"
          },
          {
            "qId": "a2-t3-q21",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "She first asked about boxercise, Eva, but once she saw the lights and music inside the bike room, she signed up for spin cycling instead."
          },
          {
            "qId": "a2-t3-q22",
            "speaker": "Eva",
            "voice": "female_us",
            "text": "Fun! What about Arthur from next door? He said he needed something gentle on his joints."
          },
          {
            "qId": "a2-t3-q22",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "He's loving water aerobics in the warm shallow pool every Tuesday morning — says it feels effortless."
          },
          {
            "qId": "a2-t3-q23",
            "speaker": "Eva",
            "voice": "female_us",
            "text": "And what did Chloe from the university house pick?"
          },
          {
            "qId": "a2-t3-q23",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "She wanted a real challenge, so she's learning to pull herself up tall walls using ropes and plastic holds."
          },
          {
            "qId": "a2-t3-q24",
            "speaker": "Eva",
            "voice": "female_us",
            "text": "My brother Daniel thought street dance looked exciting on the poster."
          },
          {
            "qId": "a2-t3-q24",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "Yeah, he changed his mind though — after stressful workdays he prefers calm stretching, so he booked evening yoga instead."
          },
          {
            "qId": "a2-t3-q25",
            "speaker": "Eva",
            "voice": "female_us",
            "text": "Last one — what about your teenage cousin Lily?"
          },
          {
            "qId": "a2-t3-q25",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "She adores fast indoor games where you hit a light ball back and forth with a small wooden paddle."
          }
        ],
        "questions": [
          {
            "id": "a2-t3-q21",
            "num": 21,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Maya (Sam's flatmate)",
            "answer": "F",
            "evidence": "signed up for spin cycling instead",
            "whyWrong": "Bẫy là Boxercise (D) mà Maya hỏi thử lúc đầu nhưng không đăng ký.",
            "fixTip": "Nghe hết câu có từ 'instead' để tránh chọn hoạt động được nhắc đầu tiên.",
            "vocabTags": [
              "bike room",
              "spin cycling",
              "signed up"
            ]
          },
          {
            "id": "a2-t3-q22",
            "num": 22,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Arthur (retired neighbour)",
            "answer": "B",
            "evidence": "loving water aerobics in the warm shallow pool",
            "whyWrong": "Không nhầm với Core strength (H) dù đều là bài tập thể lực nhẹ.",
            "fixTip": "Tập trung vào cụm 'warm shallow pool' gắn trực tiếp với Water aerobics (B).",
            "vocabTags": [
              "joints",
              "shallow pool",
              "effortless"
            ]
          },
          {
            "id": "a2-t3-q23",
            "num": 23,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Chloe (university student)",
            "answer": "A",
            "evidence": "pull herself up tall walls using ropes and plastic holds",
            "whyWrong": "Không bị phân tâm bởi 'challenge' mà nhầm sang Boxercise (D).",
            "fixTip": "Các từ khóa miêu tả 'tall walls', 'ropes', 'plastic holds' chỉ đúng Indoor climbing (A).",
            "vocabTags": [
              "ropes",
              "plastic holds",
              "challenge"
            ]
          },
          {
            "id": "a2-t3-q24",
            "num": 24,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Daniel (Eva's brother)",
            "answer": "E",
            "evidence": "booked evening yoga instead",
            "whyWrong": "Bẫy là Street dance (G) trên áp phích mà Daniel từng thấy thú vị nhưng đổi ý vì muốn thư giãn.",
            "fixTip": "Chú ý câu chuyển ý 'changed his mind though' và lấy lớp học sau 'so he booked'.",
            "vocabTags": [
              "stressful",
              "calm stretching",
              "evening yoga"
            ]
          },
          {
            "id": "a2-t3-q25",
            "num": 25,
            "type": "matching",
            "skill": "inference",
            "prompt": "Lily (teenage cousin)",
            "answer": "C",
            "evidence": "hit a light ball back and forth with a small wooden paddle",
            "whyWrong": "Không nhầm sang môn khác vì đề bài chỉ miêu tả dụng cụ thay vì đọc tên môn.",
            "fixTip": "Kết nối hình ảnh 'light ball' và 'small wooden paddle' để suy ra Table tennis (C).",
            "vocabTags": [
              "paddle",
              "back and forth",
              "indoor games"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a2-t4",
    "level": "A2",
    "index": 4,
    "free": false,
    "durationMin": 30,
    "title": "Cooking Club & Farmers Market Day",
    "topic": "Food & Hobbies",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Conversations — Food & Market",
        "instructions": "Listen to five short conversations about cooking and visiting a farmers market. Choose the correct answer A, B or C.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a2-t4-q1",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Let's check our vegetable soup list before we leave the market. I bought a kilo of carrots at the first stall."
          },
          {
            "qId": "a2-t4-q1",
            "speaker": "Maya",
            "voice": "female_uk",
            "text": "Great, and we already have plenty of onions at home in the cupboard. Wait, didn't we finish the garlic last night?"
          },
          {
            "qId": "a2-t4-q1",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Oh, yes! I nearly bought extra carrots instead, so let's go back for some garlic."
          },
          {
            "qId": "a2-t4-q2",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Those strawberry jam jars look lovely, Tessa. Were they expensive?"
          },
          {
            "qId": "a2-t4-q2",
            "speaker": "Tessa",
            "voice": "female_au",
            "text": "Well, one large jar is normally four pounds fifty, and a small tasting box is six pounds."
          },
          {
            "qId": "a2-t4-q2",
            "speaker": "Tessa",
            "voice": "female_au",
            "text": "Luckily, the stallholder had a weekend deal, so I got two large jars for seven pounds fifty."
          },
          {
            "qId": "a2-t4-q3",
            "speaker": "Sam",
            "voice": "male_au",
            "text": "I'm setting up the Saturday baking table now. Is the big mixing bowl on the bottom shelf?"
          },
          {
            "qId": "a2-t4-q3",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Yes, I washed it earlier, and the rolling pin is right beside the flour bag."
          },
          {
            "qId": "a2-t4-q3",
            "speaker": "Sam",
            "voice": "male_au",
            "text": "Hmm, I checked every drawer twice, and there isn't a wooden spoon anywhere in the room."
          },
          {
            "qId": "a2-t4-q4",
            "speaker": "Liam",
            "voice": "male_us",
            "text": "The poster outside says the pasta workshop starts at quarter past ten, so we are just in time."
          },
          {
            "qId": "a2-t4-q4",
            "speaker": "Chloe",
            "voice": "female_uk",
            "text": "Actually, the chef sent a message. Her train was delayed, so we won't start rolling dough until quarter to eleven."
          },
          {
            "qId": "a2-t4-q4",
            "speaker": "Liam",
            "voice": "male_us",
            "text": "At least we still have time to taste the sauces at quarter past eleven like they planned."
          },
          {
            "qId": "a2-t4-q5",
            "speaker": "Leo",
            "voice": "male_uk",
            "text": "Be careful carrying that fresh basil home, Hannah. Those thin paper envelopes tear easily."
          },
          {
            "qId": "a2-t4-q5",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "I know, and my backpack is packed with heavy cookbooks, so I don't want to squash the leaves inside it."
          },
          {
            "qId": "a2-t4-q5",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "I brought a reusable cotton tote, so the herbs will stay fresh all the way home."
          }
        ],
        "questions": [
          {
            "id": "a2-t4-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What ingredient does Owen still need to buy for the vegetable soup at the farmers market?",
            "options": [
              "Carrots",
              "Garlic",
              "Onions"
            ],
            "answer": 1,
            "evidence": "so let's go back for some garlic.",
            "whyWrong": {
              "0": "Owen đã mua một ký cà rốt ở quầy đầu tiên rồi.",
              "2": "Maya nói ở nhà trong tủ bếp vẫn còn nhiều hành tây."
            },
            "fixTip": "Ghi lại món đã mua và món còn có sẵn ở nhà để chỉ chọn đúng nguyên liệu bị thiếu.",
            "vocabTags": [
              "vegetable soup",
              "stall",
              "garlic"
            ]
          },
          {
            "id": "a2-t4-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How much did Tessa pay for two jars of strawberry jam at the market stall?",
            "options": [
              "£4.50",
              "£6.00",
              "£7.50"
            ],
            "answer": 2,
            "evidence": "so I got two large jars for seven pounds fifty.",
            "whyWrong": {
              "0": "£4.50 là giá bình thường của một lọ mứt lớn, không phải hai lọ.",
              "1": "£6.00 là giá của hộp dùng thử loại nhỏ."
            },
            "fixTip": "Đọc kỹ câu hỏi hỏi số lượng mấy lọ rồi lắng nghe con số đi kèm khuyến mãi cuối tuần.",
            "vocabTags": [
              "strawberry jam",
              "weekend deal",
              "jar"
            ]
          },
          {
            "id": "a2-t4-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What cooking tool is missing from the Saturday baking table?",
            "options": [
              "A wooden spoon",
              "A rolling pin",
              "A mixing bowl"
            ],
            "answer": 0,
            "evidence": "there isn't a wooden spoon anywhere in the room.",
            "whyWrong": {
              "1": "Priya xác nhận cây cán bột đang nằm ngay cạnh túi bột mì.",
              "2": "Cái tô trộn bột đã được rửa sạch và đặt trên kệ dưới cùng."
            },
            "fixTip": "Nghe rõ cụm phủ định 'isn't ... anywhere' để bắt đúng dụng cụ đang bị thiếu.",
            "vocabTags": [
              "wooden spoon",
              "rolling pin",
              "mixing bowl"
            ]
          },
          {
            "id": "a2-t4-q4",
            "num": 4,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What time does the Saturday pasta workshop actually begin?",
            "options": [
              "10:15",
              "10:45",
              "11:15"
            ],
            "answer": 1,
            "evidence": "we won't start rolling dough until quarter to eleven.",
            "whyWrong": {
              "0": "10:15 là giờ cũ ghi trên áp phích trước khi tàu của đầu bếp bị trễ.",
              "2": "11:15 là giờ dự kiến nếm thử nước sốt."
            },
            "fixTip": "Đổi chính xác cách nói giờ 'quarter to eleven' thành 10:45 và chú ý thông tin thay đổi mới nhất.",
            "vocabTags": [
              "pasta workshop",
              "delayed",
              "quarter to eleven"
            ]
          },
          {
            "id": "a2-t4-q5",
            "num": 5,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How will Hannah carry her fresh herbs home from the market?",
            "options": [
              "In a paper envelope",
              "Inside her backpack",
              "In a cloth bag"
            ],
            "answer": 2,
            "evidence": "I brought a reusable cotton tote, so the herbs will stay fresh",
            "whyWrong": {
              "0": "Leo cảnh báo phong bì giấy mỏng rất dễ bị rách.",
              "1": "Ba lô của Hannah đã đầy sách nấu ăn nặng nên rau thơm sẽ bị dập."
            },
            "fixTip": "Nhớ rằng 'cotton tote' đồng nghĩa với 'cloth bag' (túi vải).",
            "vocabTags": [
              "fresh herbs",
              "cotton tote",
              "squash"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Form Completion — Riverside Cooking Club",
        "instructions": "Listen to Chef Clara giving information about the autumn cooking workshop. Write the correct word or number in each gap.",
        "multiExtract": false,
        "formTitle": "Riverside Cooking Club — Autumn Soup & Bread Workshop",
        "script": [
          {
            "qId": "a2-t4-q6",
            "speaker": "Chef Clara",
            "voice": "female_au",
            "text": "Hello everyone, this is Chef Clara with details about our Autumn Soup and Bread Workshop. Booking closes on the twelfth of October, and the workshop itself takes place on the 18th of October."
          },
          {
            "qId": "a2-t4-q7",
            "speaker": "Chef Clara",
            "voice": "female_au",
            "text": "Now let's talk about the cost. Visitors who are not members pay eighteen pounds, but for cooking club members the ticket price is twelve pounds fifty, including all fresh vegetables."
          },
          {
            "qId": "a2-t4-q8",
            "speaker": "Chef Clara",
            "voice": "female_au",
            "text": "We have a strict safety rule this year because two people have allergies. You can bring spices or herbs if you like, but peanuts are not allowed anywhere in the club kitchen."
          },
          {
            "qId": "a2-t4-q9",
            "speaker": "Chef Clara",
            "voice": "female_au",
            "text": "If you are driving, please don't park behind the bank or the corner cafe because those spaces are for staff only. Free parking for workshop guests is behind the library, just two minutes away."
          },
          {
            "qId": "a2-t4-q10",
            "speaker": "Chef Clara",
            "voice": "female_au",
            "text": "Finally, if you need to change your booking or ask about equipment, please call our kitchen desk on extension 416 between nine and five on weekdays. See you soon!"
          }
        ],
        "questions": [
          {
            "id": "a2-t4-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Autumn workshop date: ______ October.",
            "hint": "Ngày (vd: 15th)",
            "answer": "18th",
            "accept": [
              "18th",
              "18",
              "eighteenth"
            ],
            "evidence": "the workshop itself takes place on the 18th of October.",
            "whyWrong": "Ngày 12 tháng 10 là hạn chót đăng ký, còn buổi học thực sự diễn ra vào ngày 18.",
            "fixTip": "Nghe phân biệt giữa ngày đóng đăng ký và ngày tổ chức lớp học, tránh nhầm 12 với 18.",
            "vocabTags": [
              "booking closes",
              "takes place",
              "October"
            ]
          },
          {
            "id": "a2-t4-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Price for cooking club members: £______.",
            "hint": "Số tiền (vd: 9.50)",
            "answer": "12.50",
            "accept": [
              "12.50",
              "£12.50",
              "12.5",
              "twelve fifty",
              "twelve pounds fifty"
            ],
            "evidence": "for cooking club members the ticket price is twelve pounds fifty",
            "whyWrong": "£18 là mức giá dành cho khách ngoài chưa phải thành viên câu lạc bộ.",
            "fixTip": "Đọc kỹ từ khóa 'club members' để điền đúng mức giá £12.50 thay vì £18.",
            "vocabTags": [
              "club members",
              "ticket price",
              "visitors"
            ]
          },
          {
            "id": "a2-t4-q8",
            "num": 8,
            "type": "gap",
            "skill": "negation",
            "prompt": "Food NOT allowed in the club kitchen: ______.",
            "hint": "1 từ chỉ loại thực phẩm",
            "answer": "peanuts",
            "accept": [
              "peanuts",
              "peanut"
            ],
            "evidence": "peanuts are not allowed anywhere in the club kitchen.",
            "whyWrong": "Gia vị (spices) và rau thơm (herbs) được phép mang theo, chỉ có đậu phộng bị cấm do dị ứng.",
            "fixTip": "Chú ý cụm 'not allowed' và kiểm tra chính tả số nhiều của từ 'peanuts'.",
            "vocabTags": [
              "allergies",
              "not allowed",
              "peanuts"
            ]
          },
          {
            "id": "a2-t4-q9",
            "num": 9,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Free parking area: behind the ______.",
            "hint": "1 từ chỉ địa điểm",
            "answer": "library",
            "accept": [
              "library",
              "the library"
            ],
            "evidence": "Free parking for workshop guests is behind the library",
            "whyWrong": "Bãi xe phía sau ngân hàng (bank) và quán cà phê (cafe) chỉ dành riêng cho nhân viên.",
            "fixTip": "Bỏ qua hai địa điểm đi sau 'don't park' và chờ tên tòa nhà dành cho khách.",
            "vocabTags": [
              "free parking",
              "staff only",
              "library"
            ]
          },
          {
            "id": "a2-t4-q10",
            "num": 10,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Kitchen booking desk phone extension: ______.",
            "hint": "Số máy lẻ gồm 3 chữ số",
            "answer": "416",
            "accept": [
              "416",
              "four one six"
            ],
            "evidence": "call our kitchen desk on extension 416 between nine and five",
            "whyWrong": "Chín và năm (nine and five) là khung giờ nghe máy, không phải số máy lẻ cần điền.",
            "fixTip": "Lắng nghe ngay sau từ khóa 'extension' để ghi đúng 3 chữ số 416.",
            "vocabTags": [
              "kitchen desk",
              "extension",
              "weekdays"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Longer Conversation — Sunday Market Stall",
        "instructions": "Listen to Nora talking to her friend David about running a stall at the Sunday farmers market. Choose the correct answer A, B or C.",
        "multiExtract": false,
        "script": [
          {
            "qId": "a2-t4-q11",
            "speaker": "David",
            "voice": "male_uk",
            "text": "Are you excited about running a stall at the Sunday market, Nora? Are you hoping to sell your new recipe book there?"
          },
          {
            "qId": "a2-t4-q11",
            "speaker": "Nora",
            "voice": "female_us",
            "text": "No, I haven't even printed that yet, and I'm not trying to impress restaurant owners. I really just want to raise enough money for the school garden."
          },
          {
            "qId": "a2-t4-q12",
            "speaker": "David",
            "voice": "male_uk",
            "text": "That's a great idea. I noticed you crossed blueberry cakes off our baking list. Did the oven break again?"
          },
          {
            "qId": "a2-t4-q12",
            "speaker": "Nora",
            "voice": "female_us",
            "text": "The oven is working fine, and loads of customers love blueberries. The problem is that the fruit supplier called to say he had no berries left this week."
          },
          {
            "qId": "a2-t4-q13",
            "speaker": "Nora",
            "voice": "female_us",
            "text": "We need to set up the wooden table at six thirty in the morning. Is that going to be hard for you?"
          },
          {
            "qId": "a2-t4-q13",
            "speaker": "David",
            "voice": "male_uk",
            "text": "Not at all! The table is light for two of us, and I actually enjoy waking up before sunrise when the square is quiet. Arriving late is way too stressful."
          },
          {
            "qId": "a2-t4-q14",
            "speaker": "Nora",
            "voice": "female_us",
            "text": "Perfect. What should go right next to the big jug of homemade lemonade? We could place the small jars of honey there."
          },
          {
            "qId": "a2-t4-q14",
            "speaker": "David",
            "voice": "male_uk",
            "text": "Better to put honey jars and cheese biscuits at the far end. If we stack paper cups beside the lemonade and add a few mint leaves, people will grab a drink straight away."
          },
          {
            "qId": "a2-t4-q15",
            "speaker": "Nora",
            "voice": "female_us",
            "text": "Let's check the weather too. Even in light rain, the vans can use the main road and people buy extra cups of hot tea."
          },
          {
            "qId": "a2-t4-q15",
            "speaker": "David",
            "voice": "male_uk",
            "text": "True, so the biggest worry for us is our cardboard price signs getting wet and falling apart if it pours."
          }
        ],
        "questions": [
          {
            "id": "a2-t4-q11",
            "num": 11,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is Nora's main reason for running a stall at the Sunday market?",
            "options": [
              "To raise money for the school garden",
              "To practise selling her own recipe book",
              "To meet local restaurant owners"
            ],
            "answer": 0,
            "evidence": "I really just want to raise enough money for the school garden.",
            "whyWrong": {
              "1": "Nora nói cô ấy thậm chí còn chưa in cuốn sách công thức nấu ăn.",
              "2": "Cô ấy khẳng định không nhằm mục đích gây ấn tượng với các chủ nhà hàng."
            },
            "fixTip": "Nghe câu có từ nhấn mạnh 'really just want' để xác định mục đích chính của nhân vật.",
            "vocabTags": [
              "raise money",
              "school garden",
              "market stall"
            ]
          },
          {
            "id": "a2-t4-q12",
            "num": 12,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why won't Nora and David sell fresh blueberry cakes this Sunday?",
            "options": [
              "The oven stopped working",
              "Nobody likes blueberries",
              "The fruit supplier had no berries left"
            ],
            "answer": 2,
            "evidence": "the fruit supplier called to say he had no berries left this week.",
            "whyWrong": {
              "0": "Lò nướng vẫn hoạt động bình thường.",
              "1": "Nhiều khách hàng rất thích bánh việt quất."
            },
            "fixTip": "Loại trừ các giả định bị bác bỏ ở đầu câu và nghe nguyên nhân thật sự nằm sau 'The problem is'.",
            "vocabTags": [
              "blueberry cakes",
              "fruit supplier",
              "oven"
            ]
          },
          {
            "id": "a2-t4-q13",
            "num": 13,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How does David feel about setting up the wooden table early in the morning?",
            "options": [
              "He thinks it is too heavy for two people",
              "He does not mind getting up before sunrise",
              "He prefers arriving after customers come"
            ],
            "answer": 1,
            "evidence": "I actually enjoy waking up before sunrise when the square is quiet.",
            "whyWrong": {
              "0": "David cho rằng chiếc bàn khá nhẹ đối với hai người.",
              "2": "Anh ấy nói đến muộn còn gây căng thẳng hơn nhiều."
            },
            "fixTip": "Nhớ 'enjoy waking up before sunrise' diễn đạt lại tích cực cho 'does not mind getting up before sunrise'.",
            "vocabTags": [
              "set up",
              "before sunrise",
              "stressful"
            ]
          },
          {
            "id": "a2-t4-q14",
            "num": 14,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What do Nora and David decide to put next to the homemade lemonade?",
            "options": [
              "Paper cups with mint leaves",
              "Small jars of local honey",
              "Bags of spicy cheese biscuits"
            ],
            "answer": 0,
            "evidence": "If we stack paper cups beside the lemonade and add a few mint leaves",
            "whyWrong": {
              "1": "David gợi ý đặt các lọ mật ong ở tận đầu bên kia của bàn.",
              "2": "Bánh quy phô mai cũng được chuyển ra xa chỗ bình nước chanh."
            },
            "fixTip": "Phân biệt đề xuất ban đầu của Nora với phương án bố trí thực tế cuối cùng mà David nêu ra.",
            "vocabTags": [
              "homemade lemonade",
              "mint leaves",
              "paper cups"
            ]
          },
          {
            "id": "a2-t4-q15",
            "num": 15,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do Nora and David agree is the biggest problem if it rains at the market?",
            "options": [
              "The road will be closed to vans",
              "Customers will not buy hot tea",
              "The cardboard signs will get ruined"
            ],
            "answer": 2,
            "evidence": "the biggest worry for us is our cardboard price signs getting wet",
            "whyWrong": {
              "0": "Xe tải vẫn có thể đi vào đường chính khi trời mưa nhẹ.",
              "1": "Ngược lại, khách sẽ mua thêm nhiều cốc trà nóng hơn khi trời mưa."
            },
            "fixTip": "Tập trung vào cụm 'the biggest worry' và diễn đạt đồng nghĩa 'getting wet and falling apart' = 'get ruined'.",
            "vocabTags": [
              "cardboard signs",
              "falling apart",
              "biggest worry"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4: Short Extracts — Food & Cooking Experiences",
        "instructions": "Listen to five short extracts about food and cooking. For each question, choose the correct answer A, B or C.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a2-t4-q16",
            "speaker": "Jake",
            "voice": "male_au",
            "text": "I cooked dinner for my grandparents on Saturday using a spicy tomato sauce I invented. I remembered to buy fruit pie for dessert and it was ready right on time, and both of them loved the new sauce so much they asked for seconds."
          },
          {
            "qId": "a2-t4-q17",
            "speaker": "Tom",
            "voice": "male_us",
            "text": "What did you think of that new cheese stall, Gemma? The prices seemed about the same as the supermarket, and they didn't have free bread today."
          },
          {
            "qId": "a2-t4-q17",
            "speaker": "Gemma",
            "voice": "female_uk",
            "text": "Oh, I'm really happy we went! I finally found a soft mild cheese that my little son actually enjoys on toast."
          },
          {
            "qId": "a2-t4-q18",
            "speaker": "Ruth",
            "voice": "female_au",
            "text": "Hi, it's Ruth from the village bakery calling about your sourdough order. Your flour is fine and we haven't cancelled your delivery, but the oven needed warming up longer, so your loaves won't be ready until four o'clock."
          },
          {
            "qId": "a2-t4-q19",
            "speaker": "Mum",
            "voice": "female_us",
            "text": "Have you packed your ingredients for the school cooking competition, Josh?"
          },
          {
            "qId": "a2-t4-q19",
            "speaker": "Josh",
            "voice": "male_uk",
            "text": "Yes, Mum. We can serve hot or cold food and chop vegetables ourselves, but the rules say we cannot bring any rice that is already cooked from home."
          },
          {
            "qId": "a2-t4-q20",
            "speaker": "Sofia",
            "voice": "female_uk",
            "text": "Our vegetable box just arrived, Matt. We used the last potato yesterday and the tomatoes aren't ripe yet."
          },
          {
            "qId": "a2-t4-q20",
            "speaker": "Matt",
            "voice": "male_au",
            "text": "Look at these huge fresh mushrooms though, and we still have arborio rice in the jar. Let's make something creamy with those tonight!"
          }
        ],
        "questions": [
          {
            "id": "a2-t4-q16",
            "num": 16,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "You hear a teenager talking about making dinner for his grandparents. What does he say about the meal?",
            "options": [
              "His grandparents enjoyed the new sauce",
              "It took much longer than expected",
              "He forgot to buy dessert"
            ],
            "answer": 0,
            "evidence": "both of them loved the new sauce so much they asked for seconds.",
            "whyWrong": {
              "1": "Bữa ăn được nấu xong đúng giờ như dự kiến.",
              "2": "Cậu ấy đã nhớ mua bánh trái cây làm món tráng miệng."
            },
            "fixTip": "Cụm 'asked for seconds' (xin ăn thêm) khẳng định ông bà rất thích nước sốt mới.",
            "vocabTags": [
              "tomato sauce",
              "asked for seconds",
              "dessert"
            ]
          },
          {
            "id": "a2-t4-q17",
            "num": 17,
            "type": "mcq",
            "skill": "inference",
            "prompt": "You hear two friends talking after visiting a new cheese stall. Why is the woman pleased?",
            "options": [
              "The stall gave away free bread rolls",
              "She found a mild cheese her son will eat",
              "Prices were lower than in supermarkets"
            ],
            "answer": 1,
            "evidence": "I finally found a soft mild cheese that my little son actually enjoys",
            "whyWrong": {
              "0": "Hôm nay quầy hàng không có bánh mì tặng kèm miễn phí.",
              "2": "Giá bán ở đây xấp xỉ siêu thị chứ không hề rẻ hơn."
            },
            "fixTip": "Chú ý lý do cá nhân của Gemma sau câu bày tỏ sự vui mừng 'I'm really happy'.",
            "vocabTags": [
              "mild cheese",
              "cheese stall",
              "on toast"
            ]
          },
          {
            "id": "a2-t4-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "You hear a baker leaving a message about a bread order. Why is she calling?",
            "options": [
              "To say the loaves will be ready later",
              "To ask for a different kind of flour",
              "To cancel a weekend delivery"
            ],
            "answer": 0,
            "evidence": "so your loaves won't be ready until four o'clock.",
            "whyWrong": {
              "1": "Cô ấy nói loại bột hiện tại vẫn hoàn toàn ổn.",
              "2": "Cô ấy khẳng định tiệm không hề hủy đơn giao hàng."
            },
            "fixTip": "Nắm bắt thông tin thay đổi thời gian sau 'but' và hiểu 'won't be ready until four o'clock' là xong muộn hơn.",
            "vocabTags": [
              "sourdough order",
              "loaves",
              "bakery"
            ]
          },
          {
            "id": "a2-t4-q19",
            "num": 19,
            "type": "mcq",
            "skill": "negation",
            "prompt": "You hear a boy talking to his mum about a cooking competition. What rule does he mention?",
            "options": [
              "Parents must help cut vegetables",
              "Competitors cannot bring cooked rice",
              "Every dish has to be completely cold"
            ],
            "answer": 1,
            "evidence": "we cannot bring any rice that is already cooked from home.",
            "whyWrong": {
              "0": "Thí sinh phải tự thái rau chứ không nhờ phụ huynh cắt giúp.",
              "2": "Cuộc thi cho phép phục vụ món nóng hoặc món nguội."
            },
            "fixTip": "Nghe rõ giới hạn bị cấm sau cụm 'the rules say we cannot'.",
            "vocabTags": [
              "cooking competition",
              "chop vegetables",
              "already cooked"
            ]
          },
          {
            "id": "a2-t4-q20",
            "num": 20,
            "type": "mcq",
            "skill": "inference",
            "prompt": "You hear two flatmates talking about their vegetable box delivery. What will they probably cook tonight?",
            "options": [
              "Potato pancakes",
              "Tomato omelette",
              "Mushroom risotto"
            ],
            "answer": 2,
            "evidence": "Look at these huge fresh mushrooms though, and we still have arborio rice",
            "whyWrong": {
              "0": "Họ đã dùng hết củ khoai tây cuối cùng từ hôm qua.",
              "1": "Cà chua trong thùng vẫn chưa chín để làm trứng cuộn."
            },
            "fixTip": "Liên hệ hai nguyên liệu sẵn có là nấm tươi và gạo nấu risotto ('arborio rice') để suy ra món ăn.",
            "vocabTags": [
              "vegetable box",
              "mushrooms",
              "arborio rice"
            ]
          }
        ]
      },
      {
        "num": 5,
        "type": "matching",
        "title": "Part 5: Matching — Cooking Club Picnic Dishes",
        "instructions": "Listen to Ella and Marcus talking about what each cooking club member made for the picnic. Match each person with the correct dish A–H.",
        "multiExtract": false,
        "matchingHeading": "What dish did each cooking club member make?",
        "options": [
          {
            "key": "A",
            "text": "Apple pie"
          },
          {
            "key": "B",
            "text": "Beef curry"
          },
          {
            "key": "C",
            "text": "Carrot cake"
          },
          {
            "key": "D",
            "text": "Chicken tacos"
          },
          {
            "key": "E",
            "text": "Mushroom pizza"
          },
          {
            "key": "F",
            "text": "Onion soup"
          },
          {
            "key": "G",
            "text": "Vegetable noodles"
          },
          {
            "key": "H",
            "text": "Lemon biscuits"
          }
        ],
        "script": [
          {
            "qId": "a2-t4-q21",
            "speaker": "Ella",
            "voice": "female_us",
            "text": "Our cooking club picnic was delicious, Marcus! Grace talked about bringing beef curry first, didn't she?"
          },
          {
            "qId": "a2-t4-q21",
            "speaker": "Marcus",
            "voice": "male_uk",
            "text": "Yes, but she ran out of curry spices, so she baked a crispy mushroom pizza with lots of cheese instead."
          },
          {
            "qId": "a2-t4-q22",
            "speaker": "Ella",
            "voice": "female_us",
            "text": "What about Daniel? I saw him carrying a huge pan across the park."
          },
          {
            "qId": "a2-t4-q22",
            "speaker": "Marcus",
            "voice": "male_uk",
            "text": "He fried thin wheat strips with peppers and cabbage instead of meat, and everyone loved his bowl of vegetable noodles."
          },
          {
            "qId": "a2-t4-q23",
            "speaker": "Ella",
            "voice": "female_us",
            "text": "Freya normally brings a sweet carrot cake to every club meeting. Did she make that again?"
          },
          {
            "qId": "a2-t4-q23",
            "speaker": "Marcus",
            "voice": "male_uk",
            "text": "Not this time, because the shop had no cream cheese left. She brought a tin of crisp lemon biscuits instead."
          },
          {
            "qId": "a2-t4-q24",
            "speaker": "Ella",
            "voice": "female_us",
            "text": "I was too busy chatting to try Oliver's dish. Was it those chicken tacos?"
          },
          {
            "qId": "a2-t4-q24",
            "speaker": "Marcus",
            "voice": "male_uk",
            "text": "No, he picked two kilos of green fruit from his uncle's orchard and baked them under golden pastry with cinnamon."
          },
          {
            "qId": "a2-t4-q25",
            "speaker": "Ella",
            "voice": "female_us",
            "text": "And Zara brought a big vacuum flask, right? What was inside?"
          },
          {
            "qId": "a2-t4-q25",
            "speaker": "Marcus",
            "voice": "male_uk",
            "text": "It was her favourite slow-cooked onion soup, and she even packed toasted bread slices to float on top."
          }
        ],
        "questions": [
          {
            "id": "a2-t4-q21",
            "num": 21,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Grace (cooking club picnic dish)",
            "answer": "E",
            "evidence": "she baked a crispy mushroom pizza with lots of cheese instead.",
            "whyWrong": "Grace dự định làm cà ri bò (B) nhưng hết gia vị, nên cuối cùng đã nướng pizza nấm (E).",
            "fixTip": "Cảnh giác với món dự định ban đầu và nghe xem món gì được làm sau từ 'instead'.",
            "vocabTags": [
              "ran out of",
              "mushroom pizza",
              "spices"
            ]
          },
          {
            "id": "a2-t4-q22",
            "num": 22,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Daniel (cooking club picnic dish)",
            "answer": "G",
            "evidence": "everyone loved his bowl of vegetable noodles.",
            "whyWrong": "Daniel không dùng thịt, anh ấy xào sợi mì với ớt chuông và bắp cải thành món mì rau củ (G).",
            "fixTip": "Chú ý cụm mô tả 'fried thin wheat strips with peppers and cabbage' để nhận ra đúng món ăn.",
            "vocabTags": [
              "wheat strips",
              "vegetable noodles",
              "cabbage"
            ]
          },
          {
            "id": "a2-t4-q23",
            "num": 23,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Freya (cooking club picnic dish)",
            "answer": "H",
            "evidence": "She brought a tin of crisp lemon biscuits instead.",
            "whyWrong": "Bánh cà rốt (C) là món Freya hay làm mọi khi, nhưng lần này cô ấy mang bánh quy chanh (H).",
            "fixTip": "Phân biệt thói quen thường ngày ('normally') với món thực sự được mang tới lần này.",
            "vocabTags": [
              "cream cheese",
              "lemon biscuits",
              "tin"
            ]
          },
          {
            "id": "a2-t4-q24",
            "num": 24,
            "type": "matching",
            "skill": "inference",
            "prompt": "Oliver (cooking club picnic dish)",
            "answer": "A",
            "evidence": "picked two kilos of green fruit from his uncle's orchard and baked them under golden pastry",
            "whyWrong": "Bánh taco gà (D) chỉ là câu hỏi đoán sai của Ella; quả xanh nướng dưới lớp vỏ vàng giòn chính là bánh táo (A).",
            "fixTip": "Suy luận từ chi tiết 'orchard' (vườn cây ăn quả), 'pastry' (vỏ bánh nướng) và 'cinnamon' (quế).",
            "vocabTags": [
              "orchard",
              "golden pastry",
              "cinnamon"
            ]
          },
          {
            "id": "a2-t4-q25",
            "num": 25,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Zara (cooking club picnic dish)",
            "answer": "F",
            "evidence": "It was her favourite slow-cooked onion soup",
            "whyWrong": "Zara không mang món tráng miệng hay bánh nướng; trong bình giữ nhiệt là súp hành tây hầm chậm (F).",
            "fixTip": "Nghe trực tiếp vật chứa 'vacuum flask' (bình giữ nhiệt) để liên kết ngay với món nóng là súp hành tây.",
            "vocabTags": [
              "vacuum flask",
              "slow-cooked",
              "onion soup"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a2-t5",
    "level": "A2",
    "index": 5,
    "free": false,
    "durationMin": 30,
    "title": "Part-Time Cafe Job & Cinema Visit",
    "topic": "Work & Entertainment",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Conversations — Cafe Work & Cinema",
        "instructions": "Listen to five short conversations about part-time cafe work and going to the cinema. Choose the correct answer A, B or C.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a2-t5-q1",
            "speaker": "Alex",
            "voice": "male_us",
            "text": "Hi! I'm starting my first afternoon shift at the cafe tomorrow. Should I buy a black baseball cap or bring a spare mug?"
          },
          {
            "qId": "a2-t5-q1",
            "speaker": "Manager",
            "voice": "female_uk",
            "text": "We give you a cap and plenty of mugs here, Alex. The only thing you must bring yourself is a pair of non-slip dark shoes."
          },
          {
            "qId": "a2-t5-q2",
            "speaker": "Eva",
            "voice": "female_au",
            "text": "Let's check the board for tonight's comedy film, Mark. Is it in Screen 5 again?"
          },
          {
            "qId": "a2-t5-q2",
            "speaker": "Mark",
            "voice": "male_uk",
            "text": "No, the big space movie is in Screen 5 and the cartoon is in Screen 7. Our comedy has moved to Screen 3."
          },
          {
            "qId": "a2-t5-q3",
            "speaker": "Dad",
            "voice": "male_au",
            "text": "We're near the front of the cinema counter queue, Ruby. Did you want salted popcorn, hot nachos, and orange juice?"
          },
          {
            "qId": "a2-t5-q3",
            "speaker": "Ruby",
            "voice": "female_us",
            "text": "Keep the salted popcorn and the orange juice, please, but I don't want hot nachos tonight because we just had dinner."
          },
          {
            "qId": "a2-t5-q4",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Excuse me, how much is a student ticket for the Wednesday evening show?"
          },
          {
            "qId": "a2-t5-q4",
            "speaker": "Clerk",
            "voice": "female_au",
            "text": "It's five pounds for young children and six pounds fifty for afternoon shows. In the evening, students pay eight pounds with a valid card."
          },
          {
            "qId": "a2-t5-q5",
            "speaker": "Amy",
            "voice": "female_uk",
            "text": "You arrived early at the cafe today, Toby. Did you count the coins or wash the big front windows?"
          },
          {
            "qId": "a2-t5-q5",
            "speaker": "Toby",
            "voice": "male_us",
            "text": "No, the boss handled the till and the cleaner did the glass. Before our first customer walked in, I wiped down every wooden tabletop."
          }
        ],
        "questions": [
          {
            "id": "a2-t5-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What must Alex bring for his first afternoon shift at the cafe?",
            "options": [
              "A black baseball cap",
              "A spare coffee mug",
              "Non-slip dark shoes"
            ],
            "answer": 2,
            "evidence": "The only thing you must bring yourself is a pair of non-slip dark shoes.",
            "whyWrong": {
              "0": "Quán cà phê sẽ phát sẵn mũ lưỡi trai cho nhân viên mới.",
              "1": "Cốc uống nước cũng có rất nhiều tại quán."
            },
            "fixTip": "Chú ý cụm 'The only thing you must bring' để bỏ qua những món quán đã chuẩn bị sẵn.",
            "vocabTags": [
              "afternoon shift",
              "non-slip dark shoes",
              "spare mug"
            ]
          },
          {
            "id": "a2-t5-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "Which cinema screen is showing the comedy film tonight?",
            "options": [
              "Screen 3",
              "Screen 5",
              "Screen 7"
            ],
            "answer": 0,
            "evidence": "Our comedy has moved to Screen 3.",
            "whyWrong": {
              "1": "Phòng chiếu số 5 đang chiếu bộ phim khoa học viễn tưởng ngoài không gian.",
              "2": "Phòng chiếu số 7 dành cho phim hoạt hình."
            },
            "fixTip": "Ghép đúng tên thể loại phim (comedy) với số phòng chiếu thay vì chọn phòng nhắc đến đầu tiên.",
            "vocabTags": [
              "cinema screen",
              "comedy film",
              "cartoon"
            ]
          },
          {
            "id": "a2-t5-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What snack did Ruby decide NOT to buy at the cinema counter?",
            "options": [
              "Salted popcorn",
              "Hot nachos",
              "Orange juice"
            ],
            "answer": 1,
            "evidence": "I don't want hot nachos tonight because we just had dinner.",
            "whyWrong": {
              "0": "Ruby vẫn giữ lại bắp rang bơ vị mặn.",
              "2": "Cô ấy vẫn muốn mua nước cam uống kèm."
            },
            "fixTip": "Đọc kỹ từ in hoa NOT trong câu hỏi rồi bắt đúng món đứng ngay sau 'don't want'.",
            "vocabTags": [
              "cinema counter",
              "salted popcorn",
              "hot nachos"
            ]
          },
          {
            "id": "a2-t5-q4",
            "num": 4,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How much does a student cinema ticket cost on Wednesday evening?",
            "options": [
              "£5.00",
              "£6.50",
              "£8.00"
            ],
            "answer": 2,
            "evidence": "In the evening, students pay eight pounds with a valid card.",
            "whyWrong": {
              "0": "£5.00 là giá vé cho trẻ em.",
              "1": "£6.50 là giá cho các suất chiếu buổi chiều."
            },
            "fixTip": "Đối chiếu cả hai điều kiện 'student' và 'evening' để không chọn nhầm bảng giá khác.",
            "vocabTags": [
              "student ticket",
              "evening show",
              "valid card"
            ]
          },
          {
            "id": "a2-t5-q5",
            "num": 5,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What job did Toby do first when the cafe opened this morning?",
            "options": [
              "Cleaned the tables",
              "Washed the windows",
              "Counted the coins"
            ],
            "answer": 0,
            "evidence": "I wiped down every wooden tabletop.",
            "whyWrong": {
              "1": "Nhân viên vệ sinh đã lau kính cửa sổ lớn phía trước.",
              "2": "Ông chủ là người tự đếm tiền trong máy tính tiền."
            },
            "fixTip": "Hiểu cụm 'wiped down every wooden tabletop' chính là cách diễn đạt khác của 'Cleaned the tables'.",
            "vocabTags": [
              "wiped down",
              "wooden tabletop",
              "till"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Form Completion — Parkside Cinema Staff Notice",
        "instructions": "Listen to Manager Claire talking about weekend cafe shifts and the cinema staff film club. Write the correct word or number in each gap.",
        "multiExtract": false,
        "formTitle": "Parkside Cinema — Weekend Cafe Job & Staff Notice",
        "script": [
          {
            "qId": "a2-t5-q6",
            "speaker": "Manager Claire",
            "voice": "female_uk",
            "text": "Good morning team, this is Claire with a quick update for new helpers. Interviews finish on the second of November, and the new part-time cafe job starts on the 9th of November."
          },
          {
            "qId": "a2-t5-q7",
            "speaker": "Manager Claire",
            "voice": "female_uk",
            "text": "For weekday training hours, the pay is ten pounds per hour. Once you take weekend shifts, your hourly pay rises to eleven pounds twenty."
          },
          {
            "qId": "a2-t5-q8",
            "speaker": "Manager Claire",
            "voice": "female_uk",
            "text": "Please remember the cafe uniform rules. Everyone wears black aprons and dark trousers, and for cafe waiters the shirt colour must be green."
          },
          {
            "qId": "a2-t5-q9",
            "speaker": "Manager Claire",
            "voice": "female_uk",
            "text": "We have also had a few questions about clothes for evening shows. Trainers are fine because you walk a lot, but staff must not wear jeans during evening shifts."
          },
          {
            "qId": "a2-t5-q10",
            "speaker": "Manager Claire",
            "voice": "female_uk",
            "text": "Finally, don't forget our cinema film club after work! Every week, on the evening right before Friday, our whole team sits together in Screen 1 to enjoy a classic film."
          }
        ],
        "questions": [
          {
            "id": "a2-t5-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "New part-time cafe job starts on ______ November.",
            "hint": "Ngày (vd: 12th)",
            "answer": "9th",
            "accept": [
              "9th",
              "9",
              "ninth"
            ],
            "evidence": "the new part-time cafe job starts on the 9th of November.",
            "whyWrong": "Ngày 2 tháng 11 là ngày kết thúc phỏng vấn, không phải ngày bắt đầu làm việc.",
            "fixTip": "Nghe kỹ mốc thời gian đứng sau động từ 'starts on' để điền đúng ngày.",
            "vocabTags": [
              "part-time cafe job",
              "interviews",
              "November"
            ]
          },
          {
            "id": "a2-t5-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Hourly pay for weekend shifts: £______.",
            "hint": "Số tiền (vd: 8.50)",
            "answer": "11.20",
            "accept": [
              "11.20",
              "£11.20",
              "11.2",
              "eleven twenty",
              "eleven pounds twenty"
            ],
            "evidence": "your hourly pay rises to eleven pounds twenty.",
            "whyWrong": "£10 là mức lương cho giờ học việc trong tuần, không phải ca cuối tuần.",
            "fixTip": "Chú ý từ khóa 'weekend shifts' và phân biệt với 'weekday training hours'.",
            "vocabTags": [
              "hourly pay",
              "weekend shifts",
              "training hours"
            ]
          },
          {
            "id": "a2-t5-q8",
            "num": 8,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Uniform shirt colour for cafe waiters: ______.",
            "hint": "1 từ chỉ màu sắc",
            "answer": "green",
            "accept": [
              "green",
              "Green"
            ],
            "evidence": "for cafe waiters the shirt colour must be green.",
            "whyWrong": "Màu đen (black) là của tạp dề và quần màu tối (dark), còn áo sơ mi phải màu xanh lá cây.",
            "fixTip": "Kiểm tra đúng món trang phục 'shirt' để không nhầm với màu của tạp dề.",
            "vocabTags": [
              "uniform",
              "black aprons",
              "waiters"
            ]
          },
          {
            "id": "a2-t5-q9",
            "num": 9,
            "type": "gap",
            "skill": "negation",
            "prompt": "Staff must NOT wear ______ during evening shifts.",
            "hint": "1 từ chỉ trang phục",
            "answer": "jeans",
            "accept": [
              "jeans",
              "blue jeans"
            ],
            "evidence": "staff must not wear jeans during evening shifts.",
            "whyWrong": "Giày thể thao (trainers) được phép mang vì nhân viên đi lại nhiều; thứ bị cấm là quần bò.",
            "fixTip": "Lắng nghe phần đứng sau 'but staff must not wear' để ghi đúng danh từ số nhiều 'jeans'.",
            "vocabTags": [
              "trainers",
              "jeans",
              "evening shifts"
            ]
          },
          {
            "id": "a2-t5-q10",
            "num": 10,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Cinema staff film club meets every ______ evening.",
            "hint": "Thứ trong tuần",
            "answer": "Thursday",
            "accept": [
              "Thursday",
              "thursday",
              "Thursdays"
            ],
            "evidence": "Every week, on the evening right before Friday, our whole team sits together",
            "whyWrong": "Không ghi Friday vì câu nói nêu 'the evening right before Friday' tức tối thứ Năm.",
            "fixTip": "Dịch nhanh 'the evening right before Friday' để xác định chính xác là tối thứ Năm.",
            "vocabTags": [
              "right before Friday",
              "classic film",
              "film club"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Longer Conversation — Harbour Cafe & Movie Night",
        "instructions": "Listen to Mia talking to her friend Lucas about her new part-time cafe job and going to the cinema tonight. Choose the correct answer A, B or C.",
        "multiExtract": false,
        "script": [
          {
            "qId": "a2-t5-q11",
            "speaker": "Lucas",
            "voice": "male_uk",
            "text": "How is your new job at the Harbour Cafe going, Mia? Do you finish before lunchtime or get free cinema tickets?"
          },
          {
            "qId": "a2-t5-q11",
            "speaker": "Mia",
            "voice": "female_au",
            "text": "No free cinema tickets, and I usually work till four. What I like most is how kindly the other staff help each other during busy hours."
          },
          {
            "qId": "a2-t5-q12",
            "speaker": "Lucas",
            "voice": "male_uk",
            "text": "That makes work so much nicer. Are you confident taking orders on the tablet and carrying plates?"
          },
          {
            "qId": "a2-t5-q12",
            "speaker": "Mia",
            "voice": "female_au",
            "text": "Yeah, typing orders is easy now, and I can even carry three plates at once. I still cannot make nice foam on top of hot chocolate though!"
          },
          {
            "qId": "a2-t5-q13",
            "speaker": "Mia",
            "voice": "female_au",
            "text": "Are we still watching the new adventure film at nine tonight? I haven't seen any spoilers online, and the cinema sound is brilliant."
          },
          {
            "qId": "a2-t5-q13",
            "speaker": "Lucas",
            "voice": "male_uk",
            "text": "Yes, I want to go, but I'm a bit worried about the length. If it runs past eleven, I won't catch the final bus home and I'll have to walk."
          },
          {
            "qId": "a2-t5-q14",
            "speaker": "Mia",
            "voice": "female_au",
            "text": "Then we should sit somewhere easy to exit! Do you want the front row or right in the back corner?"
          },
          {
            "qId": "a2-t5-q14",
            "speaker": "Lucas",
            "voice": "male_uk",
            "text": "Front row hurts my neck, and back corner is too slow to leave. Let's pick two seats near the middle aisle."
          },
          {
            "qId": "a2-t5-q15",
            "speaker": "Mia",
            "voice": "female_au",
            "text": "Good plan. Afterwards, I don't think there's time for a second cartoon or applying for another shift tonight."
          },
          {
            "qId": "a2-t5-q15",
            "speaker": "Lucas",
            "voice": "male_uk",
            "text": "Agreed! Let's just grab a hot bag of chips to share near the bus station while we wait."
          }
        ],
        "questions": [
          {
            "id": "a2-t5-q11",
            "num": 11,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What does Mia like most about working at the Harbour Cafe?",
            "options": [
              "She finishes before lunchtime",
              "The other staff help each other",
              "She gets free cinema tickets"
            ],
            "answer": 1,
            "evidence": "What I like most is how kindly the other staff help each other",
            "whyWrong": {
              "0": "Mia thường làm việc đến tận bốn giờ chiều chứ không nghỉ trước trưa.",
              "2": "Quán không tặng vé xem phim miễn phí cho nhân viên."
            },
            "fixTip": "Nghe trực tiếp cụm 'What I like most' để bắt đúng điểm cộng lớn nhất của công việc.",
            "vocabTags": [
              "busy hours",
              "other staff",
              "work till four"
            ]
          },
          {
            "id": "a2-t5-q12",
            "num": 12,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which task does Mia say she still cannot do well?",
            "options": [
              "Making foam on hot chocolate",
              "Writing orders on the tablet",
              "Carrying three plates at once"
            ],
            "answer": 0,
            "evidence": "I still cannot make nice foam on top of hot chocolate though!",
            "whyWrong": {
              "1": "Mia thấy việc nhập đơn hàng lên máy tính bảng giờ đã dễ dàng.",
              "2": "Cô ấy đã có thể bưng cùng lúc ba chiếc đĩa."
            },
            "fixTip": "Chú ý từ tương phản 'though' và cụm phủ định 'still cannot' ở cuối lượt lời.",
            "vocabTags": [
              "foam",
              "hot chocolate",
              "tablet"
            ]
          },
          {
            "id": "a2-t5-q13",
            "num": 13,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why is Lucas worried about tonight's adventure film?",
            "options": [
              "He already saw the ending online",
              "The sound system is too quiet",
              "The film finishes past his last bus"
            ],
            "answer": 2,
            "evidence": "If it runs past eleven, I won't catch the final bus home",
            "whyWrong": {
              "0": "Chưa ai xem trước phần kết phim trên mạng cả.",
              "1": "Mia khen hệ thống âm thanh của rạp rất tuyệt vời."
            },
            "fixTip": "Hiểu 'won't catch the final bus' là diễn đạt khác cho 'finishes past his last bus'.",
            "vocabTags": [
              "adventure film",
              "final bus",
              "spoilers"
            ]
          },
          {
            "id": "a2-t5-q14",
            "num": 14,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Where do Mia and Lucas agree to sit in the cinema?",
            "options": [
              "In the very front row",
              "Near the middle aisle",
              "Right at the back corner"
            ],
            "answer": 1,
            "evidence": "Let's pick two seats near the middle aisle.",
            "whyWrong": {
              "0": "Hàng ghế đầu tiên khiến Lucas bị mỏi cổ.",
              "2": "Góc cuối cùng làm họ ra ngoài chậm và dễ lỡ chuyến xe buýt."
            },
            "fixTip": "Theo dõi lý do loại hai vị trí đầu và cuối để chốt đúng đề xuất cuối cùng của Lucas.",
            "vocabTags": [
              "front row",
              "middle aisle",
              "back corner"
            ]
          },
          {
            "id": "a2-t5-q15",
            "num": 15,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do Mia and Lucas decide to do after the movie ends?",
            "options": [
              "Apply for an extra Sunday shift",
              "Watch a second cartoon film",
              "Share chips near the station"
            ],
            "answer": 2,
            "evidence": "Let's just grab a hot bag of chips to share near the bus station",
            "whyWrong": {
              "0": "Mia nói tối nay không phù hợp để xin thêm ca làm.",
              "1": "Họ cũng không có đủ thời gian xem thêm một phim hoạt hình nữa."
            },
            "fixTip": "Ghi nhớ từ 'Agreed!' rồi nghe hành động đi sau 'Let's just' để nắm quyết định cuối.",
            "vocabTags": [
              "grab a hot bag",
              "bus station",
              "chips"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4: Short Extracts — Cafe Shifts & Films",
        "instructions": "Listen to five short extracts about cafe jobs and cinema trips. For each question, choose the correct answer A, B or C.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a2-t5-q16",
            "speaker": "Kevin",
            "voice": "male_us",
            "text": "I worked as a cinema usher during Saturday's cartoon showing. The projector worked fine and popcorn boxes were left on the floor as usual, but I was really surprised to see so many older grandparents coming without any kids!"
          },
          {
            "qId": "a2-t5-q17",
            "speaker": "Sandra",
            "voice": "female_us",
            "text": "Hi, it's Sandra calling from the cafe. We have plenty of chocolate syrup and we are staying open until ten tonight, so please don't close early. Could you come in at eight instead of nine on Saturday morning because a large coach group booked breakfast?"
          },
          {
            "qId": "a2-t5-q18",
            "speaker": "Callum",
            "voice": "male_au",
            "text": "What did you think of that new sci-fi trailer, Priya? I loved the funny robots and the loud music."
          },
          {
            "qId": "a2-t5-q18",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Well, the jokes and music were fine, but honestly I didn't think the story looked original at all. It felt just like five other space films."
          },
          {
            "qId": "a2-t5-q19",
            "speaker": "Ethan",
            "voice": "male_uk",
            "text": "Customers were really generous at the cafe this weekend. My friends spend their tips on concert tickets or new phones, but every coin of mine goes straight into a jar until I have enough for a monthly rail card."
          },
          {
            "qId": "a2-t5-q20",
            "speaker": "Zoe",
            "voice": "female_au",
            "text": "I missed the first ten minutes of the film today! My bus was actually on time and my friend had both tickets ready, but I didn't check the cinema website and thought it started at half past seven instead of seven."
          }
        ],
        "questions": [
          {
            "id": "a2-t5-q16",
            "num": 16,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "You hear a cinema usher talking about a busy Saturday night. What surprised him?",
            "options": [
              "So many older people came to the cartoon",
              "Everyone left the hall spotless",
              "The film projector broke twice"
            ],
            "answer": 0,
            "evidence": "I was really surprised to see so many older grandparents coming without any kids!",
            "whyWrong": {
              "1": "Vỏ hộp bắp rang vẫn bị bỏ lại trên sàn nhà như thường lệ.",
              "2": "Máy chiếu phim hoạt động bình thường suốt buổi."
            },
            "fixTip": "Bắt ngay tính từ 'really surprised' để xác định đúng điều khiến nhân viên soát vé bất ngờ.",
            "vocabTags": [
              "cinema usher",
              "projector",
              "spotless"
            ]
          },
          {
            "id": "a2-t5-q17",
            "num": 17,
            "type": "mcq",
            "skill": "inference",
            "prompt": "You hear a cafe manager leaving a voicemail for a waiter. What does she want him to do?",
            "options": [
              "Close the cafe early tonight",
              "Order more chocolate syrup",
              "Start his Saturday shift one hour earlier"
            ],
            "answer": 2,
            "evidence": "Could you come in at eight instead of nine on Saturday morning",
            "whyWrong": {
              "0": "Sandra dặn rõ không được đóng cửa sớm tối nay.",
              "1": "Quán vẫn còn dư si-rô sô-cô-la."
            },
            "fixTip": "Tính khoảng chênh lệch giữa 'eight instead of nine' để suy ra đi làm sớm hơn một tiếng.",
            "vocabTags": [
              "voicemail",
              "chocolate syrup",
              "coach group"
            ]
          },
          {
            "id": "a2-t5-q18",
            "num": 18,
            "type": "mcq",
            "skill": "negation",
            "prompt": "You hear two friends talking about a science-fiction film trailer. Why does the girl dislike it?",
            "options": [
              "The music is too loud",
              "The story does not look original",
              "It has no funny characters"
            ],
            "answer": 1,
            "evidence": "I didn't think the story looked original at all.",
            "whyWrong": {
              "0": "Priya nhận xét phần âm nhạc nghe ổn.",
              "2": "Cô ấy vẫn thấy những câu đùa vui trong đoạn giới thiệu ổn."
            },
            "fixTip": "Tách riêng ý kiến của Priya khỏi lời khen của Callum và nghe cụm phủ định 'didn't think ... original'.",
            "vocabTags": [
              "trailer",
              "original",
              "space films"
            ]
          },
          {
            "id": "a2-t5-q19",
            "num": 19,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "You hear a student talking about tips from his cafe job. What will he do with the money?",
            "options": [
              "Save it for a train pass",
              "Buy a better mobile phone",
              "Spend it on concert tickets"
            ],
            "answer": 0,
            "evidence": "every coin of mine goes straight into a jar until I have enough for a monthly rail card.",
            "whyWrong": {
              "1": "Mua điện thoại mới là cách tiêu tiền của bạn bè Ethan, không phải của cậu ấy.",
              "2": "Mua vé hòa nhạc cũng là sở thích của bạn bè cậu ấy."
            },
            "fixTip": "Nhớ 'monthly rail card' tương đương với 'train pass' (vé tàu tháng).",
            "vocabTags": [
              "tips",
              "monthly rail card",
              "generous"
            ]
          },
          {
            "id": "a2-t5-q20",
            "num": 20,
            "type": "mcq",
            "skill": "negation",
            "prompt": "You hear a girl explaining why she missed the beginning of the film. What went wrong?",
            "options": [
              "Her bus arrived twenty minutes late",
              "She did not check the cinema website time",
              "Her friend lost both tickets"
            ],
            "answer": 1,
            "evidence": "I didn't check the cinema website and thought it started at half past seven",
            "whyWrong": {
              "0": "Chuyến xe buýt của Zoe đến hoàn toàn đúng giờ.",
              "2": "Bạn cô ấy đã cầm sẵn cả hai tấm vé rồi."
            },
            "fixTip": "Loại trừ hai nguyên nhân bình thường ở đầu câu và nghe lỗi thật sau từ 'but'.",
            "vocabTags": [
              "cinema website",
              "on time",
              "half past seven"
            ]
          }
        ]
      },
      {
        "num": 5,
        "type": "matching",
        "title": "Part 5: Matching — Cafe Team Movie Night Choices",
        "instructions": "Listen to Oscar and Lily talking about the film type each cafe colleague chose for movie night. Match each colleague with the correct film type A–H.",
        "multiExtract": false,
        "matchingHeading": "What film type did each cafe colleague choose for movie night?",
        "options": [
          {
            "key": "A",
            "text": "Action thriller"
          },
          {
            "key": "B",
            "text": "Animated film"
          },
          {
            "key": "C",
            "text": "Comedy"
          },
          {
            "key": "D",
            "text": "Documentary"
          },
          {
            "key": "E",
            "text": "Historical drama"
          },
          {
            "key": "F",
            "text": "Musical"
          },
          {
            "key": "G",
            "text": "Mystery"
          },
          {
            "key": "H",
            "text": "Science fiction"
          }
        ],
        "script": [
          {
            "qId": "a2-t5-q21",
            "speaker": "Lily",
            "voice": "female_uk",
            "text": "Let's check the votes for our cafe team movie night, Oscar. Dan usually begs for a fast action thriller, right?"
          },
          {
            "qId": "a2-t5-q21",
            "speaker": "Oscar",
            "voice": "male_us",
            "text": "Usually yes, but this week he picked a documentary about real ocean divers saving coral reefs."
          },
          {
            "qId": "a2-t5-q22",
            "speaker": "Lily",
            "voice": "female_uk",
            "text": "Nice! What did Nadia write down on the sheet?"
          },
          {
            "qId": "a2-t5-q22",
            "speaker": "Oscar",
            "voice": "male_us",
            "text": "She wants catchy songs everyone can sing along to and big dance scenes on stage."
          },
          {
            "qId": "a2-t5-q23",
            "speaker": "Lily",
            "voice": "female_uk",
            "text": "Oh, that sounds fun. Kieran put a comedy first, didn't he?"
          },
          {
            "qId": "a2-t5-q23",
            "speaker": "Oscar",
            "voice": "male_us",
            "text": "He crossed it out and changed to a mystery because he loves guessing who stole the diamond."
          },
          {
            "qId": "a2-t5-q24",
            "speaker": "Lily",
            "voice": "female_uk",
            "text": "And what about Amber? She always reads history books at break time."
          },
          {
            "qId": "a2-t5-q24",
            "speaker": "Oscar",
            "voice": "male_us",
            "text": "True, but after a busy week she said an animated film drawn by hand is the best way for everyone to relax."
          },
          {
            "qId": "a2-t5-q25",
            "speaker": "Lily",
            "voice": "female_uk",
            "text": "Last one is Ryan. Did he change his mind too?"
          },
          {
            "qId": "a2-t5-q25",
            "speaker": "Oscar",
            "voice": "male_us",
            "text": "Never! He always dreams about rockets, distant planets, and robots running a cafe in space."
          }
        ],
        "questions": [
          {
            "id": "a2-t5-q21",
            "num": 21,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Dan (movie night film choice)",
            "answer": "D",
            "evidence": "this week he picked a documentary about real ocean divers",
            "whyWrong": "Phim hành động (A) là lựa chọn thường ngày của Dan, nhưng tuần này anh ấy chọn phim tài liệu (D).",
            "fixTip": "Nghe bước chuyển 'but this week he picked' để không bị bẫy thói quen cũ.",
            "vocabTags": [
              "documentary",
              "ocean divers",
              "coral reefs"
            ]
          },
          {
            "id": "a2-t5-q22",
            "num": 22,
            "type": "matching",
            "skill": "inference",
            "prompt": "Nadia (movie night film choice)",
            "answer": "F",
            "evidence": "She wants catchy songs everyone can sing along to and big dance scenes on stage.",
            "whyWrong": "Các cảnh ca hát và vũ đạo trên sân khấu là đặc trưng của phim nhạc kịch (F), không phải phim lịch sử (E) hay hài (C).",
            "fixTip": "Kết nối các từ khóa 'catchy songs', 'sing along', 'dance scenes' để suy ra thể loại Musical.",
            "vocabTags": [
              "catchy songs",
              "sing along",
              "dance scenes"
            ]
          },
          {
            "id": "a2-t5-q23",
            "num": 23,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Kieran (movie night film choice)",
            "answer": "G",
            "evidence": "He crossed it out and changed to a mystery",
            "whyWrong": "Kieran ban đầu viết phim hài (C), sau đó gạch bỏ và đổi sang phim trinh thám bí ẩn (G).",
            "fixTip": "Chú ý cụm 'crossed it out and changed to' vì đáp án thật luôn nằm sau sự thay đổi.",
            "vocabTags": [
              "crossed it out",
              "mystery",
              "stole the diamond"
            ]
          },
          {
            "id": "a2-t5-q24",
            "num": 24,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Amber (movie night film choice)",
            "answer": "B",
            "evidence": "she said an animated film drawn by hand is the best way for everyone to relax.",
            "whyWrong": "Dù Amber hay đọc sách lịch sử, cô ấy không chọn phim tâm lý lịch sử (E) mà chọn phim hoạt hình (B).",
            "fixTip": "Bỏ qua chi tiết sở thích đọc sách và bám sát loại phim mà Amber cho là giúp mọi người thư giãn.",
            "vocabTags": [
              "animated film",
              "drawn by hand",
              "relax"
            ]
          },
          {
            "id": "a2-t5-q25",
            "num": 25,
            "type": "matching",
            "skill": "inference",
            "prompt": "Ryan (movie night film choice)",
            "answer": "H",
            "evidence": "He always dreams about rockets, distant planets, and robots running a cafe in space.",
            "whyWrong": "Chi tiết tên lửa, hành tinh xa và rô-bốt ngoài không gian mô tả thể loại khoa học viễn tưởng (H), không phải hành động (A).",
            "fixTip": "Dùng nhóm từ vựng 'rockets, distant planets, robots, space' để nhận diện nhanh Science fiction.",
            "vocabTags": [
              "rockets",
              "distant planets",
              "space"
            ]
          }
        ]
      }
    ]
  }
];
})();

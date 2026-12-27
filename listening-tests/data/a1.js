/*
 * CEFR Listening A1 — Authentic Exam Format (4 parts, 20 questions/test, 20 min).
 * 5 full original tests (100 questions total). Zero copyrighted text copied.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.A1 = [
  {
    "id": "a1-t1",
    "level": "A1",
    "index": 1,
    "free": true,
    "durationMin": 20,
    "title": "Daily Greetings & Family Plans",
    "topic": "Family & Daily Life",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Short Everyday Dialogues",
        "instructions": "Listen to five short conversations. For each question, choose the correct answer A, B, or C.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a1-t1-q1",
            "speaker": "Emma",
            "voice": "female_uk",
            "text": "Good morning, Leo. Should we have breakfast at seven o'clock?"
          },
          {
            "qId": "a1-t1-q1",
            "speaker": "Leo",
            "voice": "male_us",
            "text": "I am still sleepy. Maybe half past seven? No, wait, let's eat at eight o'clock instead."
          },
          {
            "qId": "a1-t1-q2",
            "speaker": "Tom",
            "voice": "male_uk",
            "text": "Mum, how many aunts are visiting us this weekend?"
          },
          {
            "qId": "a1-t1-q2",
            "speaker": "Mum",
            "voice": "female_au",
            "text": "Last week we invited four, but only two aunts are coming with your cousin."
          },
          {
            "qId": "a1-t1-q3",
            "speaker": "Sara",
            "voice": "female_us",
            "text": "Dad, are you working late this afternoon?"
          },
          {
            "qId": "a1-t1-q3",
            "speaker": "Dad",
            "voice": "male_au",
            "text": "No, I am not going to the office today. I can cook lunch with you in our kitchen."
          },
          {
            "qId": "a1-t1-q4",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Hello, Anna! How is everything at your house this week?"
          },
          {
            "qId": "a1-t1-q4",
            "speaker": "Anna",
            "voice": "female_uk",
            "text": "Hi, Ben! We are tired but happy because my new baby brother sleeps only two hours at night."
          },
          {
            "qId": "a1-t1-q5",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "When does your family eat together, Grandpa?"
          },
          {
            "qId": "a1-t1-q5",
            "speaker": "Grandpa",
            "voice": "male_uk",
            "text": "We always have dinner at six thirty every Sunday."
          }
        ],
        "questions": [
          {
            "id": "a1-t1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What time will Emma and Leo have breakfast?",
            "options": [
              "7:00",
              "8:00",
              "7:30"
            ],
            "answer": 1,
            "evidence": "let's eat at eight o'clock",
            "whyWrong": {
              "0": "7:00 chỉ là giờ Emma đề nghị lúc đầu, Leo không đồng ý.",
              "2": "7:30 là giờ Leo thoáng nghĩ đến nhưng sau đó đã tự sửa lại thành 8:00."
            },
            "fixTip": "Khi nghe nhiều mốc giờ liên tiếp, chờ từ đổi ý như 'No, wait' để chốt đáp án cuối.",
            "vocabTags": [
              "breakfast",
              "sleepy",
              "o'clock"
            ]
          },
          {
            "id": "a1-t1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many aunts will visit Tom's family this weekend?",
            "options": [
              "One",
              "Three",
              "Two"
            ],
            "answer": 2,
            "evidence": "only two aunts are coming",
            "whyWrong": {
              "0": "Bài không nói chỉ có một người dì đến thăm cuối tuần này.",
              "1": "Nếu tính cả người em họ thì thành ba người, nhưng câu hỏi chỉ hỏi số người dì."
            },
            "fixTip": "Nghe kỹ danh từ đứng sau con số và bỏ qua con số đã mời tuần trước (four).",
            "vocabTags": [
              "aunts",
              "weekend",
              "cousin"
            ]
          },
          {
            "id": "a1-t1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Sara's dad do this afternoon?",
            "options": [
              "He cooks lunch at home.",
              "He goes to the office.",
              "He visits Grandma."
            ],
            "answer": 0,
            "evidence": "not going to the office today",
            "whyWrong": {
              "1": "Bố nói rõ 'not going to the office today' nên phương án này ngược nghĩa.",
              "2": "Đoạn thoại không hề nhắc đến việc đi thăm bà."
            },
            "fixTip": "Chú ý từ phủ định 'not' trước hành động đi làm để loại nhanh phương án bẫy.",
            "vocabTags": [
              "office",
              "cook lunch",
              "kitchen"
            ]
          },
          {
            "id": "a1-t1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What are Ben and Anna talking about?",
            "options": [
              "A birthday cake",
              "A new dog",
              "A new baby"
            ],
            "answer": 2,
            "evidence": "my new baby brother sleeps",
            "whyWrong": {
              "0": "Không có chi tiết nào về bánh sinh nhật trong đoạn chào hỏi này.",
              "1": "Anna nhắc tới em trai mới sinh chứ không phải thú cưng."
            },
            "fixTip": "Tập trung vào cụm từ chính lặp nghĩa về chủ đề gia đình ở câu trả lời của Anna.",
            "vocabTags": [
              "baby brother",
              "tired",
              "happy"
            ]
          },
          {
            "id": "a1-t1-q5",
            "num": 5,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "When does Grandpa's family eat dinner together?",
            "options": [
              "Every Saturday evening",
              "At half past six on Sunday",
              "At six in the morning"
            ],
            "answer": 1,
            "evidence": "dinner at six thirty every Sunday",
            "whyWrong": {
              "0": "Đoạn thoại nói là Chủ nhật (Sunday), không phải Thứ bảy (Saturday).",
              "2": "Bữa tối diễn ra lúc 6:30 tối (six thirty), không phải 6 giờ sáng."
            },
            "fixTip": "Ghi nhớ cách diễn đạt tương đương: 'six thirty' bằng 'half past six'.",
            "vocabTags": [
              "six thirty",
              "Sunday",
              "dinner"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Family Party Note",
        "instructions": "Listen to Lisa and Sam planning a party. Write one word or a number in each gap.",
        "multiExtract": false,
        "formTitle": "Green Family Saturday Party",
        "script": [
          {
            "qId": "a1-t1-q6",
            "speaker": "Lisa",
            "voice": "female_us",
            "text": "Let's write down the details for the family party. It is on Saturday the fourteenth of May, not the thirteenth."
          },
          {
            "qId": "a1-t1-q7",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "Okay! We need chairs for twelve people in total, so let's borrow two extra chairs."
          },
          {
            "qId": "a1-t1-q8",
            "speaker": "Lisa",
            "voice": "female_us",
            "text": "Great. The birthday boy is my youngest cousin Noah, spelled N-O-A-H."
          },
          {
            "qId": "a1-t1-q9",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "Should I get a cake? Grandma does not like chocolate, so let's buy a lemon cake."
          },
          {
            "qId": "a1-t1-q10",
            "speaker": "Lisa",
            "voice": "female_us",
            "text": "Good idea. For the family photo, we thought about two p.m., but let's take it at three p.m. when everyone is here."
          }
        ],
        "questions": [
          {
            "id": "a1-t1-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Party date: Saturday, ______ May.",
            "hint": "Ngày trong tháng (số)",
            "answer": "14",
            "accept": [
              "14",
              "14th",
              "fourteen",
              "fourteenth"
            ],
            "evidence": "Saturday the fourteenth of May",
            "whyWrong": "Không ghi 13 vì đó là ngày bị loại ngay sau cụm 'not the thirteenth'.",
            "fixTip": "Nghe rõ đuôi '-teenth' và đối chiếu với cụm phủ định ngay phía sau để chốt đúng ngày.",
            "vocabTags": [
              "fourteenth",
              "May",
              "details"
            ]
          },
          {
            "id": "a1-t1-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Total number of guests: ______ people.",
            "hint": "Một con số",
            "answer": "12",
            "accept": [
              "12",
              "twelve"
            ],
            "evidence": "chairs for twelve people in total",
            "whyWrong": "Dễ nhầm sang số 2 vì Sam nói mượn thêm hai chiếc ghế (two extra chairs).",
            "fixTip": "Nhận diện từ khóa 'in total' để điền tổng số khách chứ không điền số ghế mượn thêm.",
            "vocabTags": [
              "twelve",
              "in total",
              "extra chairs"
            ]
          },
          {
            "id": "a1-t1-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Name of the birthday child: ______.",
            "hint": "Tên riêng 4 chữ cái",
            "answer": "Noah",
            "accept": [
              "Noah",
              "noah"
            ],
            "evidence": "youngest cousin Noah, spelled N-O-A-H",
            "whyWrong": "Dễ viết sai chính tả tên riêng nếu không nghe từng chữ cái được đánh vần.",
            "fixTip": "Khi nghe từ 'spelled', chép nhanh từng chữ cái N-O-A-H rồi kiểm tra lại sau.",
            "vocabTags": [
              "youngest cousin",
              "birthday boy",
              "spelled"
            ]
          },
          {
            "id": "a1-t1-q9",
            "num": 9,
            "type": "gap",
            "skill": "negation",
            "prompt": "Cake flavour they will buy: ______ cake.",
            "hint": "Một loại trái cây",
            "answer": "lemon",
            "accept": [
              "lemon",
              "Lemon"
            ],
            "evidence": "let's buy a lemon cake",
            "whyWrong": "Dễ điền nhầm 'chocolate' dù câu nói bà không thích vị sô-cô-la.",
            "fixTip": "Bỏ qua món đứng sau 'does not like', chỉ ghi món sau lời chốt 'let's buy'.",
            "vocabTags": [
              "lemon cake",
              "chocolate",
              "Grandma"
            ]
          },
          {
            "id": "a1-t1-q10",
            "num": 10,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Family photo time: ______ p.m.",
            "hint": "Một con số giờ",
            "answer": "3",
            "accept": [
              "3",
              "3:00",
              "three"
            ],
            "evidence": "let's take it at three p.m.",
            "whyWrong": "Dễ ghi nhầm 2 p.m. vì đó là giờ dự định ban đầu trước khi đổi ý.",
            "fixTip": "Chú ý từ 'but' báo hiệu giờ cũ bị thay thế bằng giờ mới phía sau.",
            "vocabTags": [
              "family photo",
              "everyone",
              "thought about"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3 — Saturday Family Jobs",
        "instructions": "Listen to Clara and Nick talking about family chores. Match each person with a job (A–G). There are two extra jobs.",
        "multiExtract": false,
        "matchingHeading": "Match each family member with their Saturday job (A–G).",
        "options": [
          {
            "key": "A",
            "text": "Clean the kitchen"
          },
          {
            "key": "B",
            "text": "Walk the dog"
          },
          {
            "key": "C",
            "text": "Buy fresh bread"
          },
          {
            "key": "D",
            "text": "Wash the car"
          },
          {
            "key": "E",
            "text": "Water the flowers"
          },
          {
            "key": "F",
            "text": "Make sandwiches"
          },
          {
            "key": "G",
            "text": "Set the table"
          }
        ],
        "script": [
          {
            "qId": "a1-t1-q11",
            "speaker": "Clara",
            "voice": "female_uk",
            "text": "Everyone is busy this Saturday morning. Mum is going to the bakery early to buy fresh bread for everyone."
          },
          {
            "qId": "a1-t1-q12",
            "speaker": "Nick",
            "voice": "male_au",
            "text": "And look outside! Dad has a bucket and soap because our car is very muddy."
          },
          {
            "qId": "a1-t1-q13",
            "speaker": "Clara",
            "voice": "female_uk",
            "text": "Tim usually waters the flowers, but today he is taking our dog to the park."
          },
          {
            "qId": "a1-t1-q14",
            "speaker": "Nick",
            "voice": "male_au",
            "text": "Kate is helpful too. She will put the plates, forks, and glasses on the dining table."
          },
          {
            "qId": "a1-t1-q15",
            "speaker": "Clara",
            "voice": "female_uk",
            "text": "Grandpa cannot clean the kitchen today, so he is making sandwiches instead."
          }
        ],
        "questions": [
          {
            "id": "a1-t1-q11",
            "num": 11,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Mum — Saturday morning",
            "answer": "C",
            "evidence": "bakery early to buy fresh bread",
            "whyWrong": "Dễ chọn nhầm việc bếp núc nếu bỏ qua từ khóa 'bakery' và 'fresh bread'.",
            "fixTip": "Nối ngay nơi chốn 'bakery' (tiệm bánh) với hành động mua bánh mì tươi.",
            "vocabTags": [
              "bakery",
              "fresh bread"
            ]
          },
          {
            "id": "a1-t1-q12",
            "num": 12,
            "type": "matching",
            "skill": "inference",
            "prompt": "Dad — Saturday morning",
            "answer": "D",
            "evidence": "bucket and soap because our car is very muddy",
            "whyWrong": "Bố cầm xô và xà phòng cho chiếc xe bị lấm bùn, không phải tưới hoa (E).",
            "fixTip": "Dựa vào đồ vật (bucket, soap) và trạng thái (muddy) để suy ra việc rửa xe.",
            "vocabTags": [
              "bucket",
              "soap",
              "muddy"
            ]
          },
          {
            "id": "a1-t1-q13",
            "num": 13,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Brother Tim — Saturday morning",
            "answer": "B",
            "evidence": "taking our dog to the park",
            "whyWrong": "Phương án E (Water the flowers) là bẫy thói quen cũ vì có từ 'usually'.",
            "fixTip": "Chú ý cặp từ đối lập 'usually... but today...' để chọn việc diễn ra hôm nay.",
            "vocabTags": [
              "usually",
              "dog",
              "park"
            ]
          },
          {
            "id": "a1-t1-q14",
            "num": 14,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Sister Kate — Saturday morning",
            "answer": "G",
            "evidence": "plates, forks, and glasses on the dining table",
            "whyWrong": "Kate không rửa chén hay dọn bếp (A), mà bày bát đĩa lên bàn ăn.",
            "fixTip": "Hiểu cụm 'put plates, forks, and glasses on the dining table' tương đương 'set the table'.",
            "vocabTags": [
              "plates",
              "forks",
              "dining table"
            ]
          },
          {
            "id": "a1-t1-q15",
            "num": 15,
            "type": "matching",
            "skill": "negation",
            "prompt": "Grandpa — Saturday morning",
            "answer": "F",
            "evidence": "cannot clean the kitchen today, so he is making sandwiches",
            "whyWrong": "Phương án A (Clean the kitchen) bị phủ định trực tiếp bởi từ 'cannot'.",
            "fixTip": "Nghe phần đứng sau 'so... instead' để lấy đúng việc thay thế của ông.",
            "vocabTags": [
              "cannot",
              "making sandwiches",
              "instead"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "tf",
        "title": "Part 4 — True or False Statements",
        "instructions": "Listen to five short extracts. Decide if each sentence is True or False.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a1-t1-q16",
            "speaker": "Lucy",
            "voice": "female_au",
            "text": "People ask about my family. I don't have a sister, only a brother named Paul. Helen is my aunt."
          },
          {
            "qId": "a1-t1-q17",
            "speaker": "David",
            "voice": "male_us",
            "text": "My mum works at a clinic helping sick cats and dogs, and I feel very proud of her."
          },
          {
            "qId": "a1-t1-q18",
            "speaker": "Nora",
            "voice": "female_uk",
            "text": "Hi, Sam! Would you like to come to our house for rice and fish tonight?"
          },
          {
            "qId": "a1-t1-q19",
            "speaker": "Peter",
            "voice": "male_uk",
            "text": "My alarm rings at six every weekday morning and I jump straight out of bed."
          },
          {
            "qId": "a1-t1-q20",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Mum, Dad, my brother, and I live here together. That makes four of us in this house."
          }
        ],
        "questions": [
          {
            "id": "a1-t1-q16",
            "num": 16,
            "type": "tf",
            "skill": "negation",
            "prompt": "Lucy has a sister named Helen.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "don't have a sister",
            "whyWrong": {
              "0": "Chọn True là sai vì Lucy nói rõ không có chị em gái, còn Helen là dì."
            },
            "fixTip": "Nghe kỹ phủ định 'don't have' và vai trò thật của tên riêng Helen ở cuối câu.",
            "vocabTags": [
              "sister",
              "brother",
              "aunt"
            ]
          },
          {
            "id": "a1-t1-q17",
            "num": 17,
            "type": "tf",
            "skill": "inference",
            "prompt": "David is happy about his mother's job.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "feel very proud of her",
            "whyWrong": {
              "1": "Chọn False là sai vì cảm giác tự hào ('proud') cho thấy David vui về công việc của mẹ."
            },
            "fixTip": "Liên kết từ chỉ cảm xúc tích cực 'proud of her' với ý vui vẻ trong câu hỏi.",
            "vocabTags": [
              "clinic",
              "proud",
              "sick cats"
            ]
          },
          {
            "id": "a1-t1-q18",
            "num": 18,
            "type": "tf",
            "skill": "main_idea",
            "prompt": "The speaker is inviting a friend to dinner.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "come to our house for rice and fish tonight",
            "whyWrong": {
              "1": "Chọn False là sai vì 'Would you like to come... tonight?' chính là lời mời ăn tối."
            },
            "fixTip": "Nhận diện mẫu câu mời quen thuộc 'Would you like to...' ở mức A1.",
            "vocabTags": [
              "would you like",
              "rice and fish",
              "tonight"
            ]
          },
          {
            "id": "a1-t1-q19",
            "num": 19,
            "type": "tf",
            "skill": "inference",
            "prompt": "Peter wakes up late on weekdays.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "alarm rings at six every weekday morning",
            "whyWrong": {
              "0": "Chọn True là sai vì chuông reo lúc 6 giờ sáng và Peter dậy ngay, không hề muộn."
            },
            "fixTip": "Kết hợp giờ dậy sớm (6 giờ) và hành động 'jump straight out of bed' để suy luận.",
            "vocabTags": [
              "alarm rings",
              "weekday",
              "out of bed"
            ]
          },
          {
            "id": "a1-t1-q20",
            "num": 20,
            "type": "tf",
            "skill": "detail_num",
            "prompt": "There are five people in Hannah's house.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "makes four of us in this house",
            "whyWrong": {
              "0": "Chọn True là sai vì nhà Hannah chỉ có bốn người (four), không phải năm người."
            },
            "fixTip": "Đếm lại thành viên (Mum, Dad, brother, I) để khớp với con số chốt cuối câu.",
            "vocabTags": [
              "together",
              "four of us",
              "house"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a1-t2",
    "level": "A1",
    "index": 2,
    "free": true,
    "durationMin": 20,
    "title": "Shopping at the Corner Market",
    "topic": "Food & Shopping",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — At the Shops",
        "instructions": "Listen to five short conversations about shopping. Choose the correct answer A, B, or C.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a1-t2-q1",
            "speaker": "Customer",
            "voice": "female_us",
            "text": "Hello! Can I have six fresh eggs and two kilos of potatoes, please?"
          },
          {
            "qId": "a1-t2-q1",
            "speaker": "Seller",
            "voice": "male_uk",
            "text": "Of course, here is a paper bag for them."
          },
          {
            "qId": "a1-t2-q2",
            "speaker": "Amy",
            "voice": "female_uk",
            "text": "I am thirsty. Let's get a bottle of apple juice instead of lemonade."
          },
          {
            "qId": "a1-t2-q2",
            "speaker": "Noah",
            "voice": "male_au",
            "text": "Sure, I like cold drinks too."
          },
          {
            "qId": "a1-t2-q3",
            "speaker": "Adam",
            "voice": "male_us",
            "text": "Oh, these mangoes smell so sweet and they are cheap today. I will buy four!"
          },
          {
            "qId": "a1-t2-q4",
            "speaker": "Woman",
            "voice": "female_au",
            "text": "Excuse me, are the tomatoes three pounds a kilo?"
          },
          {
            "qId": "a1-t2-q4",
            "speaker": "Man",
            "voice": "male_uk",
            "text": "No, the red sign says two pounds fifty a kilo."
          },
          {
            "qId": "a1-t2-q5",
            "speaker": "Eva",
            "voice": "female_uk",
            "text": "We have plenty of milk in the fridge, so I only need rice and carrots from the market."
          }
        ],
        "questions": [
          {
            "id": "a1-t2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Where are the two speakers?",
            "options": [
              "At a shoe shop",
              "At a food market",
              "At a bookshop"
            ],
            "answer": 1,
            "evidence": "six fresh eggs and two kilos of potatoes",
            "whyWrong": {
              "0": "Hai người mua trứng và khoai tây chứ không mua giày dép.",
              "2": "Không có sách báo nào được nhắc đến trong hội thoại."
            },
            "fixTip": "Nghe danh sách món đồ (eggs, potatoes) để xác định nhanh địa điểm mua sắm.",
            "vocabTags": [
              "fresh eggs",
              "kilos",
              "potatoes"
            ]
          },
          {
            "id": "a1-t2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Amy decide to buy?",
            "options": [
              "A hot drink",
              "Fizzy lemonade",
              "Fruit juice"
            ],
            "answer": 2,
            "evidence": "bottle of apple juice instead of lemonade",
            "whyWrong": {
              "0": "Cả hai đều thích đồ uống lạnh (cold drinks), không phải đồ uống nóng.",
              "1": "Nước chanh (lemonade) là thứ Amy từ chối nhờ cụm 'instead of'."
            },
            "fixTip": "Nhớ rằng 'apple juice' là một dạng của 'fruit juice' và loại món sau 'instead of'.",
            "vocabTags": [
              "apple juice",
              "lemonade",
              "thirsty"
            ]
          },
          {
            "id": "a1-t2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Adam feel about the mangoes?",
            "options": [
              "He really likes them.",
              "He thinks they are sour.",
              "He thinks they cost too much."
            ],
            "answer": 0,
            "evidence": "smell so sweet and they are cheap today",
            "whyWrong": {
              "1": "Anh ấy khen xoài thơm ngọt (sweet), không phải chua.",
              "2": "Xoài hôm nay rẻ (cheap) nên anh mới mua tận bốn quả."
            },
            "fixTip": "Các tính từ tích cực ('sweet', 'cheap') và quyết định mua nhiều cho thấy người nói thích.",
            "vocabTags": [
              "mangoes",
              "sweet",
              "cheap"
            ]
          },
          {
            "id": "a1-t2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How much is one kilo of tomatoes?",
            "options": [
              "£3.00",
              "£2.50",
              "£2.00"
            ],
            "answer": 1,
            "evidence": "red sign says two pounds fifty a kilo",
            "whyWrong": {
              "0": "£3.00 chỉ là con số người phụ nữ đoán sai trong câu hỏi đầu.",
              "2": "Không có giá £2.00 chẵn; người bán nói rõ thêm 'fifty'."
            },
            "fixTip": "Nghe phần đính chính sau từ 'No' để nắm đúng phần xu lẻ 'fifty'.",
            "vocabTags": [
              "tomatoes",
              "pounds fifty",
              "kilo"
            ]
          },
          {
            "id": "a1-t2-q5",
            "num": 5,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Eva NOT need to buy today?",
            "options": [
              "Carrots",
              "Rice",
              "Milk"
            ],
            "answer": 2,
            "evidence": "plenty of milk in the fridge",
            "whyWrong": {
              "0": "Cà rốt nằm trong danh sách Eva cần mua ('only need rice and carrots').",
              "1": "Gạo cũng là thứ Eva cần mua ở chợ."
            },
            "fixTip": "Chú ý từ 'plenty of' nghĩa là còn nhiều ở nhà rồi nên không cần mua thêm.",
            "vocabTags": [
              "plenty of",
              "fridge",
              "carrots"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Delivery Order Form",
        "instructions": "Listen to a phone order at the corner market. Write one word or a number in each gap.",
        "multiExtract": false,
        "formTitle": "Corner Market Shopping Order",
        "script": [
          {
            "qId": "a1-t2-q6",
            "speaker": "Buyer",
            "voice": "female_us",
            "text": "Hello, I want to order a food box. My house number is twenty-eight, next to the red gate."
          },
          {
            "qId": "a1-t2-q7",
            "speaker": "Keeper",
            "voice": "male_uk",
            "text": "Got it. Earlier you asked for pears, but our note now says oranges instead. Is that right?"
          },
          {
            "qId": "a1-t2-q8",
            "speaker": "Buyer",
            "voice": "female_us",
            "text": "Yes, please pack oranges. How much is the whole box? Fifteen pounds altogether, right?"
          },
          {
            "qId": "a1-t2-q9",
            "speaker": "Keeper",
            "voice": "male_uk",
            "text": "That is correct. We will bring your box tomorrow, on Tuesday morning."
          },
          {
            "qId": "a1-t2-q10",
            "speaker": "Keeper",
            "voice": "male_uk",
            "text": "Sorry, we do not have coffee today, so I put green tea in your bag."
          }
        ],
        "questions": [
          {
            "id": "a1-t2-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Customer house number: ______.",
            "hint": "Một con số",
            "answer": "28",
            "accept": [
              "28",
              "twenty-eight",
              "twenty eight"
            ],
            "evidence": "house number is twenty-eight",
            "whyWrong": "Dễ viết sai thành 20 hoặc 8 nếu không nghe trọn số ghép 'twenty-eight'.",
            "fixTip": "Tập trung ghi ngay con số sau cụm 'house number is'.",
            "vocabTags": [
              "house number",
              "red gate",
              "order"
            ]
          },
          {
            "id": "a1-t2-q7",
            "num": 7,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Fruit in the box: ______.",
            "hint": "Một loại trái cây (số nhiều)",
            "answer": "oranges",
            "accept": [
              "oranges",
              "orange",
              "Oranges"
            ],
            "evidence": "note now says oranges instead",
            "whyWrong": "Dễ điền nhầm 'pears' vì đó là loại quả khách hỏi lúc ban đầu.",
            "fixTip": "Chờ từ khóa 'instead' (thay vì) để chốt đúng loại quả cuối cùng.",
            "vocabTags": [
              "pears",
              "oranges",
              "instead"
            ]
          },
          {
            "id": "a1-t2-q8",
            "num": 8,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Total price of the box: £______.",
            "hint": "Một con số",
            "answer": "15",
            "accept": [
              "15",
              "fifteen"
            ],
            "evidence": "Fifteen pounds altogether",
            "whyWrong": "Dễ nhầm 'fifteen' (15) với 'fifty' (50) khi nghe nhanh.",
            "fixTip": "Nhớ trọng âm: 'fif-TEEN' nhấn âm sau, khác với 'FIF-ty' nhấn âm đầu.",
            "vocabTags": [
              "fifteen pounds",
              "altogether",
              "whole box"
            ]
          },
          {
            "id": "a1-t2-q9",
            "num": 9,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Delivery day: ______ morning.",
            "hint": "Một thứ trong tuần",
            "answer": "Tuesday",
            "accept": [
              "Tuesday",
              "tuesday"
            ],
            "evidence": "tomorrow, on Tuesday morning",
            "whyWrong": "Dễ viết 'tomorrow' nhưng câu hỏi cần tên thứ trong tuần đi kèm chữ 'morning'.",
            "fixTip": "Đọc kỹ chỗ trống trước chữ 'morning' để điền đúng tên thứ (Tuesday) viết hoa đầu chữ.",
            "vocabTags": [
              "Tuesday",
              "tomorrow",
              "bring"
            ]
          },
          {
            "id": "a1-t2-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "The shop has no ______ today.",
            "hint": "Một loại đồ uống",
            "answer": "coffee",
            "accept": [
              "coffee",
              "Coffee"
            ],
            "evidence": "do not have coffee today",
            "whyWrong": "Dễ ghi nhầm 'green tea' dù đó là món có sẵn được bỏ vào thay thế.",
            "fixTip": "Câu hỏi có từ 'no' nên hãy điền thứ nằm ngay sau 'do not have'.",
            "vocabTags": [
              "coffee",
              "green tea",
              "sorry"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3 — What Each Shopper Buys",
        "instructions": "Listen to two friends at the market. Match each shopper with the item they buy (A–G). Two items are extra.",
        "multiExtract": false,
        "matchingHeading": "Match each shopper with what they buy (A–G).",
        "options": [
          {
            "key": "A",
            "text": "Brown rice"
          },
          {
            "key": "B",
            "text": "Strawberry jam"
          },
          {
            "key": "C",
            "text": "Green bananas"
          },
          {
            "key": "D",
            "text": "Cheese and butter"
          },
          {
            "key": "E",
            "text": "Fresh fish"
          },
          {
            "key": "F",
            "text": "Chocolate biscuits"
          },
          {
            "key": "G",
            "text": "Yellow onions"
          }
        ],
        "script": [
          {
            "qId": "a1-t2-q11",
            "speaker": "Mia",
            "voice": "female_au",
            "text": "Look at Owen by the cold ice table. He changed his mind about meat and is buying fresh fish."
          },
          {
            "qId": "a1-t2-q12",
            "speaker": "Sam",
            "voice": "male_us",
            "text": "And Nora is at the dairy stall picking cheddar and something creamy for her morning toast."
          },
          {
            "qId": "a1-t2-q13",
            "speaker": "Mia",
            "voice": "female_au",
            "text": "Leo needs a big bag of brown rice to cook with vegetables tonight."
          },
          {
            "qId": "a1-t2-q14",
            "speaker": "Sam",
            "voice": "male_us",
            "text": "Zoe is smiling at the sweet stall because she found chocolate biscuits for her friends."
          },
          {
            "qId": "a1-t2-q15",
            "speaker": "Mia",
            "voice": "female_au",
            "text": "Paul does not buy fruit or jam today. He only grabs yellow onions for his hot soup."
          }
        ],
        "questions": [
          {
            "id": "a1-t2-q11",
            "num": 11,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Owen — Market basket",
            "answer": "E",
            "evidence": "changed his mind about meat and is buying fresh fish",
            "whyWrong": "Không chọn nhầm đồ khô hay rau củ; Owen đã đổi sang mua cá tươi.",
            "fixTip": "Nghe cụm 'changed his mind' và bàn đá lạnh để nối ngay với cá tươi.",
            "vocabTags": [
              "changed his mind",
              "fresh fish"
            ]
          },
          {
            "id": "a1-t2-q12",
            "num": 12,
            "type": "matching",
            "skill": "inference",
            "prompt": "Nora — Market basket",
            "answer": "D",
            "evidence": "dairy stall picking cheddar and something creamy",
            "whyWrong": "Nora không mua mứt (B) mà mua phô mai cheddar và bơ tại quầy sữa.",
            "fixTip": "Ghi nhớ 'dairy stall' (quầy sữa), 'cheddar' (phô mai) và 'toast' gợi ý đến phô mai và bơ.",
            "vocabTags": [
              "dairy stall",
              "cheddar",
              "toast"
            ]
          },
          {
            "id": "a1-t2-q13",
            "num": 13,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Leo — Market basket",
            "answer": "A",
            "evidence": "big bag of brown rice to cook",
            "whyWrong": "Đoạn của Leo chỉ tập trung vào món gạo lứt để nấu bữa tối.",
            "fixTip": "Bắt đúng cụm danh từ chính 'brown rice' để chọn nhanh phương án A.",
            "vocabTags": [
              "brown rice",
              "vegetables"
            ]
          },
          {
            "id": "a1-t2-q14",
            "num": 14,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Zoe — Market basket",
            "answer": "F",
            "evidence": "found chocolate biscuits for her friends",
            "whyWrong": "Dễ phân vân với mứt dâu (B) vì cùng nằm ở quầy đồ ngọt (sweet stall).",
            "fixTip": "Chờ tên món cụ thể sau 'found' để phân biệt bánh quy sô-cô-la với mứt.",
            "vocabTags": [
              "sweet stall",
              "chocolate biscuits"
            ]
          },
          {
            "id": "a1-t2-q15",
            "num": 15,
            "type": "matching",
            "skill": "negation",
            "prompt": "Paul — Market basket",
            "answer": "G",
            "evidence": "does not buy fruit or jam today. He only grabs yellow onions",
            "whyWrong": "Loại ngay chuối xanh (C) và mứt dâu (B) vì Paul không mua trái cây hay mứt.",
            "fixTip": "Tập trung vào từ khóa 'only grabs' để chốt đúng hành tây vàng.",
            "vocabTags": [
              "yellow onions",
              "soup",
              "grabs"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "tf",
        "title": "Part 4 — True or False Statements",
        "instructions": "Listen to five short extracts about shopping. Decide if each sentence is True or False.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a1-t2-q16",
            "speaker": "Owner",
            "voice": "male_uk",
            "text": "Our corner market opens Monday to Saturday, and we always close on Sunday."
          },
          {
            "qId": "a1-t2-q17",
            "speaker": "Dan",
            "voice": "male_us",
            "text": "The red shirt is too small for me, so I am taking the blue one instead."
          },
          {
            "qId": "a1-t2-q18",
            "speaker": "Kate",
            "voice": "female_us",
            "text": "A whole bag of apples costs just one pound today. What a great price!"
          },
          {
            "qId": "a1-t2-q19",
            "speaker": "Sarah",
            "voice": "female_au",
            "text": "Excuse me, can I pay with my bank card instead of cash?"
          },
          {
            "qId": "a1-t2-q20",
            "speaker": "Mark",
            "voice": "male_au",
            "text": "Please give me four bread rolls, not six. Only two of us are eating tonight."
          }
        ],
        "questions": [
          {
            "id": "a1-t2-q16",
            "num": 16,
            "type": "tf",
            "skill": "negation",
            "prompt": "The corner market is open on Sundays.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "always close on Sunday",
            "whyWrong": {
              "0": "Chọn True là sai vì cửa hàng đóng cửa mỗi Chủ nhật (always close on Sunday)."
            },
            "fixTip": "Nghe rõ từ đối lập giữa 'open' và 'close' gắn với từng ngày trong tuần.",
            "vocabTags": [
              "corner market",
              "close",
              "Sunday"
            ]
          },
          {
            "id": "a1-t2-q17",
            "num": 17,
            "type": "tf",
            "skill": "distractor",
            "prompt": "Dan buys the blue shirt.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "taking the blue one instead",
            "whyWrong": {
              "1": "Chọn False là sai vì Dan loại áo đỏ bị chật và quyết định lấy chiếc áo xanh."
            },
            "fixTip": "Từ 'instead' giúp xác định món đồ cuối cùng mà người mua cầm về.",
            "vocabTags": [
              "too small",
              "blue one",
              "instead"
            ]
          },
          {
            "id": "a1-t2-q18",
            "num": 18,
            "type": "tf",
            "skill": "inference",
            "prompt": "The apples are very expensive today.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "costs just one pound today. What a great price!",
            "whyWrong": {
              "0": "Chọn True là sai vì câu khen 'What a great price!' cho thấy táo đang rất rẻ."
            },
            "fixTip": "Dựa vào từ 'just' và câu cảm thán khen giá hời để suy ra nghĩa ngược với 'expensive'.",
            "vocabTags": [
              "just one pound",
              "great price",
              "apples"
            ]
          },
          {
            "id": "a1-t2-q19",
            "num": 19,
            "type": "tf",
            "skill": "main_idea",
            "prompt": "Sarah wants to pay by card.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "pay with my bank card instead of cash",
            "whyWrong": {
              "1": "Chọn False là sai vì Sarah hỏi rõ có thể trả bằng thẻ ngân hàng thay tiền mặt không."
            },
            "fixTip": "Phân biệt hai cách thanh toán quen thuộc: 'bank card' (thẻ) và 'cash' (tiền mặt).",
            "vocabTags": [
              "bank card",
              "cash",
              "pay"
            ]
          },
          {
            "id": "a1-t2-q20",
            "num": 20,
            "type": "tf",
            "skill": "detail_num",
            "prompt": "Mark buys six bread rolls.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "give me four bread rolls, not six",
            "whyWrong": {
              "0": "Chọn True là sai vì Mark chỉ lấy bốn chiếc bánh mì tròn, không phải sáu."
            },
            "fixTip": "Nghe cẩn thận cặp 'four..., not six' để tránh bị lừa bởi số xuất hiện cuối câu.",
            "vocabTags": [
              "bread rolls",
              "four",
              "not six"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a1-t3",
    "level": "A1",
    "index": 3,
    "free": false,
    "durationMin": 20,
    "title": "My Classroom & School Timetable",
    "topic": "School & Study",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — School Morning Conversations",
        "instructions": "Listen to five short school conversations. Choose the correct answer A, B, or C.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a1-t3-q1",
            "speaker": "Ella",
            "voice": "female_uk",
            "text": "What is our first class on Monday morning?"
          },
          {
            "qId": "a1-t3-q1",
            "speaker": "Josh",
            "voice": "male_us",
            "text": "We start Monday morning painting and drawing in the studio."
          },
          {
            "qId": "a1-t3-q2",
            "speaker": "Kevin",
            "voice": "male_uk",
            "text": "My old school bag was green, but my new one is blue with a white star."
          },
          {
            "qId": "a1-t3-q3",
            "speaker": "Teacher",
            "voice": "female_au",
            "text": "There are twenty-four desks in our English room, and every seat is full today."
          },
          {
            "qId": "a1-t3-q4",
            "speaker": "Ruby",
            "voice": "female_us",
            "text": "I brought my trainers today because we are running and playing football on the field after lunch!"
          },
          {
            "qId": "a1-t3-q5",
            "speaker": "MrHill",
            "voice": "male_au",
            "text": "Remember to write your name at the top and put your phones in your bags before you start."
          }
        ],
        "questions": [
          {
            "id": "a1-t3-q1",
            "num": 1,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Which lesson is first on Monday morning?",
            "options": [
              "Art",
              "History",
              "Science"
            ],
            "answer": 0,
            "evidence": "painting and drawing in the studio",
            "whyWrong": {
              "1": "Đoạn thoại không nói về lịch sử hay quá khứ.",
              "2": "Không có chi tiết về thí nghiệm hay môn khoa học."
            },
            "fixTip": "Liên kết các hoạt động 'painting and drawing' với tên môn học là Art (Mỹ thuật).",
            "vocabTags": [
              "painting",
              "drawing",
              "studio"
            ]
          },
          {
            "id": "a1-t3-q2",
            "num": 2,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What colour is Kevin's new school bag?",
            "options": [
              "Green",
              "White",
              "Blue"
            ],
            "answer": 2,
            "evidence": "new one is blue with a white star",
            "whyWrong": {
              "0": "Màu xanh lá (green) là màu của chiếc cặp cũ trước đây.",
              "1": "Màu trắng (white) chỉ là màu của ngôi sao nhỏ trên cặp."
            },
            "fixTip": "Phân biệt 'old bag' với 'new one' và màu nền với màu họa tiết trang trí.",
            "vocabTags": [
              "school bag",
              "white star",
              "new one"
            ]
          },
          {
            "id": "a1-t3-q3",
            "num": 3,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many students are in the English class today?",
            "options": [
              "20",
              "24",
              "42"
            ],
            "answer": 1,
            "evidence": "twenty-four desks in our English room, and every seat is full",
            "whyWrong": {
              "0": "Cô giáo nói rõ thêm số lẻ 'four' chứ không phải 20 chẵn.",
              "2": "Dễ đảo ngược hai chữ số thành 42 nếu nghe chưa quen số tiếng Anh."
            },
            "fixTip": "Nghe rõ hàng chục trước ('twenty') và hàng đơn vị sau ('four'), kết hợp ý 'every seat is full'.",
            "vocabTags": [
              "twenty-four",
              "desks",
              "every seat"
            ]
          },
          {
            "id": "a1-t3-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why is Ruby wearing trainers today?",
            "options": [
              "She has sports class.",
              "She is going on a bus trip.",
              "Her shoes are wet."
            ],
            "answer": 0,
            "evidence": "running and playing football on the field",
            "whyWrong": {
              "1": "Ruby ở lại sân trường đá bóng, không đi dã ngoại bằng xe buýt.",
              "2": "Đoạn nói không hề nhắc đến chuyện giày bị ướt."
            },
            "fixTip": "Từ các hoạt động chạy nhảy và đá bóng trên sân, suy ra ngay Ruby có giờ Thể dục.",
            "vocabTags": [
              "trainers",
              "football",
              "field"
            ]
          },
          {
            "id": "a1-t3-q5",
            "num": 5,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the teacher talking about?",
            "options": [
              "A school concert",
              "A lunch menu",
              "Rules for a test"
            ],
            "answer": 2,
            "evidence": "write your name at the top and put your phones in your bags",
            "whyWrong": {
              "0": "Không có nhạc cụ hay bài hát nào được đề cập.",
              "1": "Thầy không nói về thức ăn hay giờ nghỉ trưa."
            },
            "fixTip": "Dặn ghi tên lên đầu trang và cất điện thoại là dấu hiệu đặc trưng của nội quy làm bài kiểm tra.",
            "vocabTags": [
              "write your name",
              "at the top",
              "phones"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Homework Club Notice",
        "instructions": "Listen to the teacher talking about a school club. Write one word or a number in each gap.",
        "multiExtract": false,
        "formTitle": "After-School Homework Club",
        "script": [
          {
            "qId": "a1-t3-q6",
            "speaker": "MissLee",
            "voice": "female_uk",
            "text": "Hello everyone. Our after-school homework club meets in Room sixteen on the second floor."
          },
          {
            "qId": "a1-t3-q7",
            "speaker": "MissLee",
            "voice": "female_uk",
            "text": "We start at three thirty and finish at four forty-five every Thursday."
          },
          {
            "qId": "a1-t3-q8",
            "speaker": "MissLee",
            "voice": "female_uk",
            "text": "Mrs Green is busy this term, so Mr Brown will help you with your exercises."
          },
          {
            "qId": "a1-t3-q9",
            "speaker": "MissLee",
            "voice": "female_uk",
            "text": "Bring a pen and your notebook, but do not bring a laptop because we have computers."
          },
          {
            "qId": "a1-t3-q10",
            "speaker": "MissLee",
            "voice": "female_uk",
            "text": "Good news: everyone gets a free yellow fruit that monkeys love to eat during the break!"
          }
        ],
        "questions": [
          {
            "id": "a1-t3-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Club room number: Room ______.",
            "hint": "Một con số",
            "answer": "16",
            "accept": [
              "16",
              "sixteen"
            ],
            "evidence": "meets in Room sixteen on the second floor",
            "whyWrong": "Dễ ghi nhầm thành 2 vì có nhắc 'second floor' (tầng hai) ngay phía sau.",
            "fixTip": "Chú ý danh từ đi trước chỗ trống là 'Room' nên cần điền 16, không phải số tầng.",
            "vocabTags": [
              "Room sixteen",
              "second floor",
              "homework club"
            ]
          },
          {
            "id": "a1-t3-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The club finishes at ______ p.m.",
            "hint": "Giờ kết thúc (vd: 4:45)",
            "answer": "4:45",
            "accept": [
              "4:45",
              "4.45",
              "four forty-five",
              "quarter to five"
            ],
            "evidence": "finish at four forty-five every Thursday",
            "whyWrong": "Dễ điền nhầm 3:30 vì đó là giờ bắt đầu chứ không phải giờ kết thúc.",
            "fixTip": "Nghe động từ 'finish' để phân biệt chính xác giờ kết thúc với giờ bắt đầu 'start'.",
            "vocabTags": [
              "finish",
              "four forty-five",
              "Thursday"
            ]
          },
          {
            "id": "a1-t3-q8",
            "num": 8,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Teacher in charge: Mr ______.",
            "hint": "Họ của giáo viên",
            "answer": "Brown",
            "accept": [
              "Brown",
              "brown"
            ],
            "evidence": "Mr Brown will help you with your exercises",
            "whyWrong": "Dễ nghe nhầm sang họ 'Green' của cô giáo đang bận kỳ này.",
            "fixTip": "Chỗ trống ghi 'Mr' nên loại ngay tên của 'Mrs Green' để điền đúng họ thầy.",
            "vocabTags": [
              "Mr Brown",
              "this term",
              "exercises"
            ]
          },
          {
            "id": "a1-t3-q9",
            "num": 9,
            "type": "gap",
            "skill": "negation",
            "prompt": "Do not bring a ______ to the club.",
            "hint": "Một thiết bị điện tử",
            "answer": "laptop",
            "accept": [
              "laptop",
              "Laptop"
            ],
            "evidence": "do not bring a laptop because we have computers",
            "whyWrong": "Không ghi 'pen' hay 'notebook' vì đó là những vật học sinh cần mang theo.",
            "fixTip": "Lắng nghe đúng cụm 'do not bring a...' để lấy chính xác từ cần điền.",
            "vocabTags": [
              "laptop",
              "notebook",
              "computers"
            ]
          },
          {
            "id": "a1-t3-q10",
            "num": 10,
            "type": "gap",
            "skill": "inference",
            "prompt": "Free snack during the break: a ______.",
            "hint": "Một loại trái cây màu vàng",
            "answer": "banana",
            "accept": [
              "banana",
              "Banana"
            ],
            "evidence": "yellow fruit that monkeys love to eat",
            "whyWrong": "Cần suy luận từ mô tả trái cây màu vàng mà khỉ thích ăn, không chép nguyên chữ 'fruit'.",
            "fixTip": "Kết hợp manh mối màu sắc (yellow) và thói quen (monkeys love) để đoán nhanh quả chuối.",
            "vocabTags": [
              "yellow fruit",
              "monkeys",
              "break"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3 — Weekly School Activities",
        "instructions": "Listen to Oliver and Lily talking about their week at school. Match each day with the special activity (A–G).",
        "multiExtract": false,
        "matchingHeading": "Match each day of the week with the special school activity (A–G).",
        "options": [
          {
            "key": "A",
            "text": "Music concert"
          },
          {
            "key": "B",
            "text": "Science film"
          },
          {
            "key": "C",
            "text": "Library reading"
          },
          {
            "key": "D",
            "text": "Cooking class"
          },
          {
            "key": "E",
            "text": "Football match"
          },
          {
            "key": "F",
            "text": "Chess club"
          },
          {
            "key": "G",
            "text": "Garden visit"
          }
        ],
        "script": [
          {
            "qId": "a1-t3-q11",
            "speaker": "Oliver",
            "voice": "male_us",
            "text": "On Monday after lunch, our whole class walks quietly to the school library to read storybooks."
          },
          {
            "qId": "a1-t3-q12",
            "speaker": "Lily",
            "voice": "female_au",
            "text": "Tuesday is delicious! We make pizza and fruit salad together in the school kitchen."
          },
          {
            "qId": "a1-t3-q13",
            "speaker": "Oliver",
            "voice": "male_us",
            "text": "We aren't playing sports on Wednesday; we are watching a movie about stars and planets."
          },
          {
            "qId": "a1-t3-q14",
            "speaker": "Lily",
            "voice": "female_au",
            "text": "Many students think Thursday is the music concert, but it is actually our board games and chess club."
          },
          {
            "qId": "a1-t3-q15",
            "speaker": "Oliver",
            "voice": "male_us",
            "text": "Bring your boots on Friday because we are planting tomatoes outside behind the school."
          }
        ],
        "questions": [
          {
            "id": "a1-t3-q11",
            "num": 11,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Monday — After lunch",
            "answer": "C",
            "evidence": "school library to read storybooks",
            "whyWrong": "Không có hoạt động thể thao hay âm nhạc nào vào Thứ hai.",
            "fixTip": "Bắt cặp ngay từ khóa 'library' và 'read' để chọn phương án C.",
            "vocabTags": [
              "school library",
              "storybooks",
              "quietly"
            ]
          },
          {
            "id": "a1-t3-q12",
            "num": 12,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Tuesday — After lunch",
            "answer": "D",
            "evidence": "make pizza and fruit salad together in the school kitchen",
            "whyWrong": "Dễ phân vân nếu chưa nối được việc làm pizza/salad với 'Cooking class'.",
            "fixTip": "Nhớ rằng 'make food in the kitchen' chính là cách nói khác của lớp học nấu ăn.",
            "vocabTags": [
              "fruit salad",
              "school kitchen",
              "pizza"
            ]
          },
          {
            "id": "a1-t3-q13",
            "num": 13,
            "type": "matching",
            "skill": "negation",
            "prompt": "Wednesday — After lunch",
            "answer": "B",
            "evidence": "watching a movie about stars and planets",
            "whyWrong": "Bỏ qua phương án E (Football match) vì người nói phủ định việc chơi thể thao.",
            "fixTip": "Chủ đề 'stars and planets' đi cùng 'movie' chính là phim khoa học (Science film).",
            "vocabTags": [
              "stars and planets",
              "movie",
              "sports"
            ]
          },
          {
            "id": "a1-t3-q14",
            "num": 14,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Thursday — After lunch",
            "answer": "F",
            "evidence": "actually our board games and chess club",
            "whyWrong": "Phương án A (Music concert) là bẫy người khác nghĩ nhầm trước từ 'but'.",
            "fixTip": "Chú ý từ 'actually' báo hiệu sự thật đúng nằm ở vế phía sau.",
            "vocabTags": [
              "actually",
              "board games",
              "chess club"
            ]
          },
          {
            "id": "a1-t3-q15",
            "num": 15,
            "type": "matching",
            "skill": "inference",
            "prompt": "Friday — After lunch",
            "answer": "G",
            "evidence": "planting tomatoes outside behind the school",
            "whyWrong": "Đồ đi ủng và trồng cà chua ngoài trời không khớp với lớp nấu ăn trong bếp (D).",
            "fixTip": "Chi tiết đi ủng và trồng cây phía sau trường gợi ý ngay chuyến thăm khu vườn (G).",
            "vocabTags": [
              "boots",
              "planting tomatoes",
              "behind"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "tf",
        "title": "Part 4 — Classroom True or False",
        "instructions": "Listen to five short extracts from school life. Decide if each sentence is True or False.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a1-t3-q16",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "I don't really enjoy maths, but music is my favourite lesson of the week."
          },
          {
            "qId": "a1-t3-q17",
            "speaker": "Mia",
            "voice": "female_uk",
            "text": "Excuse me, has anyone seen my yellow pencil case with my eraser inside?"
          },
          {
            "qId": "a1-t3-q18",
            "speaker": "Tom",
            "voice": "male_au",
            "text": "Last year our lunch break was twelve thirty, but this year lunch starts at twelve fifteen."
          },
          {
            "qId": "a1-t3-q19",
            "speaker": "MissKim",
            "voice": "female_us",
            "text": "Please stop talking now and listen carefully to my instructions."
          },
          {
            "qId": "a1-t3-q20",
            "speaker": "Julia",
            "voice": "female_au",
            "text": "I studied every word last night and my mum tested me twice, so I feel ready for the test."
          }
        ],
        "questions": [
          {
            "id": "a1-t3-q16",
            "num": 16,
            "type": "tf",
            "skill": "negation",
            "prompt": "Sam likes maths more than music.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "don't really enjoy maths, but music is my favourite",
            "whyWrong": {
              "0": "Chọn True là sai vì Sam không thích toán mà thích âm nhạc nhất."
            },
            "fixTip": "Tìm cụm phủ định 'don't really enjoy' để phát hiện môn người nói không thích.",
            "vocabTags": [
              "maths",
              "music",
              "favourite lesson"
            ]
          },
          {
            "id": "a1-t3-q17",
            "num": 17,
            "type": "tf",
            "skill": "main_idea",
            "prompt": "Mia cannot find her pencil case.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "has anyone seen my yellow pencil case",
            "whyWrong": {
              "1": "Chọn False là sai vì câu hỏi 'Has anyone seen...' nghĩa là Mia đang tìm đồ bị lạc."
            },
            "fixTip": "Ghi nhớ mẫu câu hỏi tìm đồ bị mất: 'Has anyone seen my...?'",
            "vocabTags": [
              "pencil case",
              "eraser",
              "anyone seen"
            ]
          },
          {
            "id": "a1-t3-q18",
            "num": 18,
            "type": "tf",
            "skill": "distractor",
            "prompt": "Lunch break starts at twelve thirty this year.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "this year lunch starts at twelve fifteen",
            "whyWrong": {
              "0": "Chọn True là sai vì 12:30 là lịch của năm ngoái, năm nay đổi sang 12:15."
            },
            "fixTip": "Phân biệt rõ hai mốc thời gian 'Last year' và 'this year' khi so sánh lịch học.",
            "vocabTags": [
              "lunch break",
              "last year",
              "twelve fifteen"
            ]
          },
          {
            "id": "a1-t3-q19",
            "num": 19,
            "type": "tf",
            "skill": "paraphrase",
            "prompt": "The teacher wants the students to be quiet.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "stop talking now and listen carefully",
            "whyWrong": {
              "1": "Chọn False là sai vì 'stop talking' đồng nghĩa với yêu cầu học sinh giữ im lặng."
            },
            "fixTip": "Nhớ cặp nghĩa tương đương phổ biến trong lớp học: 'stop talking' = 'be quiet'.",
            "vocabTags": [
              "stop talking",
              "listen carefully",
              "instructions"
            ]
          },
          {
            "id": "a1-t3-q20",
            "num": 20,
            "type": "tf",
            "skill": "inference",
            "prompt": "Julia feels confident about the spelling test.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "mum tested me twice, so I feel ready",
            "whyWrong": {
              "1": "Chọn False là sai vì Julia đã học kỹ và tự thấy sẵn sàng cho bài kiểm tra."
            },
            "fixTip": "Dựa vào quá trình ôn kỹ và cảm giác 'feel ready' để suy ra sự tự tin.",
            "vocabTags": [
              "studied",
              "twice",
              "feel ready"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a1-t4",
    "level": "A1",
    "index": 4,
    "free": false,
    "durationMin": 20,
    "title": "Weekend Weather & Park Activities",
    "topic": "Weather & Free Time",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Weather & Outdoor Plans",
        "instructions": "Listen to five short extracts about weather and free time. Choose the correct answer A, B, or C.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a1-t4-q1",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "Look out of the window. The sun is not out yet, and it is quite windy today, with no rain so far."
          },
          {
            "qId": "a1-t4-q2",
            "speaker": "Zoe",
            "voice": "female_us",
            "text": "Let's bring a big blanket, some cheese sandwiches, and cold drinks to sit beside the lake."
          },
          {
            "qId": "a1-t4-q3",
            "speaker": "Grace",
            "voice": "female_au",
            "text": "I am staying inside today because it is freezing outside and snow covers the road."
          },
          {
            "qId": "a1-t4-q4",
            "speaker": "Max",
            "voice": "male_us",
            "text": "My friends love tennis and I tried basketball once, but on Sunday I always play badminton."
          },
          {
            "qId": "a1-t4-q5",
            "speaker": "Guard",
            "voice": "male_au",
            "text": "In summer the park gate closes at eight, but it is October now, so we lock it at six."
          }
        ],
        "questions": [
          {
            "id": "a1-t4-q1",
            "num": 1,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What is the weather like right now?",
            "options": [
              "Sunny",
              "Windy",
              "Rainy"
            ],
            "answer": 1,
            "evidence": "quite windy today, with no rain so far",
            "whyWrong": {
              "0": "Trời chưa có nắng vì người nói nói 'sun is not out yet'.",
              "2": "Người nói khẳng định chưa có mưa ('with no rain so far')."
            },
            "fixTip": "Loại bỏ các yếu tố đi kèm phủ định 'not' và 'no' để giữ lại đúng thời tiết hiện tại.",
            "vocabTags": [
              "windy",
              "sun is not out",
              "no rain"
            ]
          },
          {
            "id": "a1-t4-q2",
            "num": 2,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What does Zoe want to do beside the lake?",
            "options": [
              "Have a picnic",
              "Go swimming",
              "Catch fish"
            ],
            "answer": 0,
            "evidence": "big blanket, some cheese sandwiches, and cold drinks",
            "whyWrong": {
              "1": "Zoe không nhắc tới đồ bơi hay xuống nước.",
              "2": "Không có cần câu hay hoạt động câu cá nào được nói đến."
            },
            "fixTip": "Gom ba chi tiết chăn trải, bánh mì kẹp và nước mát để suy ngay hoạt động dã ngoại (picnic).",
            "vocabTags": [
              "blanket",
              "sandwiches",
              "lake"
            ]
          },
          {
            "id": "a1-t4-q3",
            "num": 3,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Grace decide to stay indoors?",
            "options": [
              "It is too hot.",
              "It is raining heavily.",
              "It is very cold."
            ],
            "answer": 2,
            "evidence": "freezing outside and snow covers the road",
            "whyWrong": {
              "0": "Ngoài trời có tuyết rơi nên không thể nóng được.",
              "1": "Đoạn nói về tuyết ('snow') chứ không phải mưa lớn."
            },
            "fixTip": "Học từ đồng nghĩa mức độ: 'freezing' có nghĩa là rất lạnh ('very cold').",
            "vocabTags": [
              "freezing",
              "snow",
              "staying inside"
            ]
          },
          {
            "id": "a1-t4-q4",
            "num": 4,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which sport does Max always play on Sunday?",
            "options": [
              "Tennis",
              "Badminton",
              "Basketball"
            ],
            "answer": 1,
            "evidence": "on Sunday I always play badminton",
            "whyWrong": {
              "0": "Tennis chỉ là môn bạn bè của Max thích, không phải môn Max chơi Chủ nhật.",
              "2": "Max chỉ từng thử chơi basketball một lần trước đây."
            },
            "fixTip": "Lọc ra thông tin riêng về Max sau từ nối 'but' để tránh bẫy sở thích của bạn bè.",
            "vocabTags": [
              "tennis",
              "basketball",
              "badminton"
            ]
          },
          {
            "id": "a1-t4-q5",
            "num": 5,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What time does the park gate close today?",
            "options": [
              "6:00 p.m.",
              "8:00 p.m.",
              "7:00 p.m."
            ],
            "answer": 0,
            "evidence": "October now, so we lock it at six",
            "whyWrong": {
              "1": "8:00 là giờ đóng cửa vào mùa hè (summer), không phải tháng Mười.",
              "2": "Đoạn thoại không đề cập đến mốc 7 giờ."
            },
            "fixTip": "Đối chiếu tháng hiện tại ('October now') với động từ đồng nghĩa 'lock it' (đóng cổng).",
            "vocabTags": [
              "park gate",
              "October",
              "lock"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Park Bike Ride Notes",
        "instructions": "Listen to the guide talking about a Saturday bike ride. Write one word or a number in each gap.",
        "multiExtract": false,
        "formTitle": "Sunny Park Bike Ride",
        "script": [
          {
            "qId": "a1-t4-q6",
            "speaker": "Guide",
            "voice": "female_uk",
            "text": "Welcome cyclists! Let's meet at the big fountain at nine thirty in the morning."
          },
          {
            "qId": "a1-t4-q7",
            "speaker": "Guide",
            "voice": "female_uk",
            "text": "Wait near the entrance on the north side of the park so everyone sees you."
          },
          {
            "qId": "a1-t4-q8",
            "speaker": "Guide",
            "voice": "female_uk",
            "text": "I usually wear a black coat, but on Saturday I will wear my bright yellow jacket."
          },
          {
            "qId": "a1-t4-q9",
            "speaker": "Guide",
            "voice": "female_uk",
            "text": "Please bring water and a hat, and do not bring heavy boots because trainers are better."
          },
          {
            "qId": "a1-t4-q10",
            "speaker": "Guide",
            "voice": "female_uk",
            "text": "Our bike ride finishes at the River Cafe for hot soup and warm bread."
          }
        ],
        "questions": [
          {
            "id": "a1-t4-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Meeting time: ______ a.m.",
            "hint": "Giờ gặp mặt (vd: 9:30)",
            "answer": "9:30",
            "accept": [
              "9:30",
              "9.30",
              "nine thirty",
              "half past nine"
            ],
            "evidence": "meet at the big fountain at nine thirty",
            "whyWrong": "Dễ ghi thiếu phút nếu không nghe rõ từ 'thirty' sau số 'nine'.",
            "fixTip": "Chú ý chỗ trống đã có sẵn 'a.m.' nên chỉ cần điền gọn 9:30.",
            "vocabTags": [
              "fountain",
              "nine thirty",
              "cyclists"
            ]
          },
          {
            "id": "a1-t4-q7",
            "num": 7,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Meeting place: the ______ gate.",
            "hint": "Một hướng (vd: east, west)",
            "answer": "north",
            "accept": [
              "north",
              "North"
            ],
            "evidence": "entrance on the north side of the park",
            "whyWrong": "Không viết 'big' hay 'fountain' vì câu hỏi đã ghép sẵn danh từ 'gate' phía sau.",
            "fixTip": "Hiểu 'entrance on the north side' chính là 'the north gate' (cổng phía bắc).",
            "vocabTags": [
              "entrance",
              "north side",
              "park"
            ]
          },
          {
            "id": "a1-t4-q8",
            "num": 8,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Colour of the guide's jacket: ______.",
            "hint": "Một màu sắc",
            "answer": "yellow",
            "accept": [
              "yellow",
              "Yellow"
            ],
            "evidence": "wear my bright yellow jacket",
            "whyWrong": "Dễ điền nhầm 'black' vì đó là áo khoác người hướng dẫn hay mặc bình thường.",
            "fixTip": "Phân biệt thói quen ('usually') với trang phục đặc biệt ngày Thứ bảy ('on Saturday').",
            "vocabTags": [
              "bright yellow",
              "jacket",
              "usually"
            ]
          },
          {
            "id": "a1-t4-q9",
            "num": 9,
            "type": "gap",
            "skill": "negation",
            "prompt": "Do not bring heavy ______.",
            "hint": "Một loại giày dép",
            "answer": "boots",
            "accept": [
              "boots",
              "Boots"
            ],
            "evidence": "do not bring heavy boots",
            "whyWrong": "Không điền 'water', 'hat' hay 'trainers' vì đó là những thứ được khuyên mang theo.",
            "fixTip": "Bám đúng tính từ gợi ý 'heavy' đứng ngay trước chỗ trống để nghe khớp danh từ.",
            "vocabTags": [
              "heavy boots",
              "trainers",
              "water"
            ]
          },
          {
            "id": "a1-t4-q10",
            "num": 10,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Finish at the ______ Cafe.",
            "hint": "Tên quán cà phê (1 từ)",
            "answer": "River",
            "accept": [
              "River",
              "river"
            ],
            "evidence": "finishes at the River Cafe for hot soup",
            "whyWrong": "Dễ viết thừa từ 'Cafe' vào ô trống khi đề đã in sẵn từ đó rồi.",
            "fixTip": "Kiểm tra từ đứng sau chỗ trống để chỉ điền đúng 1 từ tên riêng 'River'.",
            "vocabTags": [
              "River Cafe",
              "hot soup",
              "warm bread"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3 — Weekend Park Activities",
        "instructions": "Listen to Ava and Ben talking about people in the park. Match each person with their activity (A–G).",
        "multiExtract": false,
        "matchingHeading": "Match each person with their weekend park activity (A–G).",
        "options": [
          {
            "key": "A",
            "text": "Fly a kite"
          },
          {
            "key": "B",
            "text": "Feed the ducks"
          },
          {
            "key": "C",
            "text": "Paint a picture"
          },
          {
            "key": "D",
            "text": "Ride a bike"
          },
          {
            "key": "E",
            "text": "Take photos"
          },
          {
            "key": "F",
            "text": "Read a book"
          },
          {
            "key": "G",
            "text": "Have a run"
          }
        ],
        "script": [
          {
            "qId": "a1-t4-q11",
            "speaker": "Ava",
            "voice": "female_us",
            "text": "Ella brought her new camera today to catch pictures of the red birds in the trees."
          },
          {
            "qId": "a1-t4-q12",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Jake thought about riding a bike, but the strong wind is perfect for his blue kite."
          },
          {
            "qId": "a1-t4-q13",
            "speaker": "Ava",
            "voice": "female_us",
            "text": "Mia is relaxing under an oak tree with a long story about space travel."
          },
          {
            "qId": "a1-t4-q14",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Tom does not go running with his dad today; he stands by the pond throwing bread to the ducks."
          },
          {
            "qId": "a1-t4-q15",
            "speaker": "Ava",
            "voice": "female_us",
            "text": "Lily spends the whole afternoon making a watercolour painting of the yellow flowers."
          }
        ],
        "questions": [
          {
            "id": "a1-t4-q11",
            "num": 11,
            "type": "matching",
            "skill": "inference",
            "prompt": "Ella — Sunny afternoon",
            "answer": "E",
            "evidence": "new camera today to catch pictures of the red birds",
            "whyWrong": "Dễ chọn nhầm vẽ tranh (C) nếu chỉ nghe thấy từ 'pictures' mà bỏ sót 'camera'.",
            "fixTip": "Từ khóa 'camera' giúp suy luận ngay hoạt động chụp ảnh (Take photos).",
            "vocabTags": [
              "camera",
              "pictures",
              "red birds"
            ]
          },
          {
            "id": "a1-t4-q12",
            "num": 12,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Jake — Sunny afternoon",
            "answer": "A",
            "evidence": "strong wind is perfect for his blue kite",
            "whyWrong": "Đạp xe (D) chỉ là ý nghĩ ban đầu trước từ nối 'but' của Jake.",
            "fixTip": "Nhìn cụm thời tiết 'strong wind' cùng đồ chơi 'blue kite' để chọn đúng thả diều.",
            "vocabTags": [
              "strong wind",
              "blue kite",
              "thought about"
            ]
          },
          {
            "id": "a1-t4-q13",
            "num": 13,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Mia — Sunny afternoon",
            "answer": "F",
            "evidence": "oak tree with a long story about space travel",
            "whyWrong": "Không có chi tiết chụp ảnh hay vẽ gì liên quan đến Mia.",
            "fixTip": "Cụm 'a long story about space' là cách diễn đạt khác của một quyển sách (book).",
            "vocabTags": [
              "oak tree",
              "long story",
              "space travel"
            ]
          },
          {
            "id": "a1-t4-q14",
            "num": 14,
            "type": "matching",
            "skill": "negation",
            "prompt": "Tom — Sunny afternoon",
            "answer": "B",
            "evidence": "does not go running with his dad today; he stands by the pond throwing bread",
            "whyWrong": "Chạy bộ (G) bị phủ định trực tiếp bởi cụm 'does not go running'.",
            "fixTip": "Nghe vế sau dấu chấm phẩy: đứng cạnh ao ném bánh mì nghĩa là cho vịt ăn.",
            "vocabTags": [
              "pond",
              "throwing bread",
              "ducks"
            ]
          },
          {
            "id": "a1-t4-q15",
            "num": 15,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Lily — Sunny afternoon",
            "answer": "C",
            "evidence": "watercolour painting of the yellow flowers",
            "whyWrong": "Lily dùng màu nước để vẽ, khác hoàn toàn với việc chụp ảnh bằng máy ảnh của Ella.",
            "fixTip": "Bắt đúng từ 'watercolour painting' để chọn nhanh phương án C.",
            "vocabTags": [
              "watercolour",
              "painting",
              "flowers"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "tf",
        "title": "Part 4 — Weather & Free-Time True/False",
        "instructions": "Listen to five short extracts. Decide if each sentence is True or False.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a1-t4-q16",
            "speaker": "Host",
            "voice": "male_uk",
            "text": "Good morning! Take an umbrella tomorrow because wet showers will fall all afternoon."
          },
          {
            "qId": "a1-t4-q17",
            "speaker": "Owen",
            "voice": "male_au",
            "text": "I love music, so I practise my guitar for one hour every Saturday morning."
          },
          {
            "qId": "a1-t4-q18",
            "speaker": "Nina",
            "voice": "female_uk",
            "text": "The lake water looks icy and my teeth are shaking. Let's just sit on the bench."
          },
          {
            "qId": "a1-t4-q19",
            "speaker": "Paul",
            "voice": "male_us",
            "text": "Don't wait at the big car park. Let's meet at the small playground near the swings."
          },
          {
            "qId": "a1-t4-q20",
            "speaker": "Anna",
            "voice": "female_au",
            "text": "Tonight the wind is chilly, so put on a thick coat before you step outside."
          }
        ],
        "questions": [
          {
            "id": "a1-t4-q16",
            "num": 16,
            "type": "tf",
            "skill": "main_idea",
            "prompt": "The radio says tomorrow will be rainy.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "Take an umbrella tomorrow because wet showers will fall",
            "whyWrong": {
              "1": "Chọn False là sai vì khuyên mang ô và nói có 'wet showers' nghĩa là trời mưa."
            },
            "fixTip": "Ghi nhớ cụm dự báo thời tiết 'umbrella' và 'wet showers' luôn chỉ trời mưa.",
            "vocabTags": [
              "umbrella",
              "wet showers",
              "tomorrow"
            ]
          },
          {
            "id": "a1-t4-q17",
            "num": 17,
            "type": "tf",
            "skill": "detail_num",
            "prompt": "Owen plays guitar for two hours every Saturday.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "practise my guitar for one hour every Saturday",
            "whyWrong": {
              "0": "Chọn True là sai vì Owen chỉ tập đàn một giờ (one hour), không phải hai giờ."
            },
            "fixTip": "Nghe cẩn thận số đứng ngay trước chữ 'hour' để không bị nhầm độ dài thời gian.",
            "vocabTags": [
              "practise",
              "guitar",
              "one hour"
            ]
          },
          {
            "id": "a1-t4-q18",
            "num": 18,
            "type": "tf",
            "skill": "inference",
            "prompt": "Nina wants to swim in the lake today.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "water looks icy and my teeth are shaking",
            "whyWrong": {
              "0": "Chọn True là sai vì nước lạnh như băng và Nina chỉ muốn ngồi trên ghế băng."
            },
            "fixTip": "Các dấu hiệu 'icy', 'teeth shaking' và 'sit on the bench' cho thấy cô ấy không muốn bơi.",
            "vocabTags": [
              "icy",
              "shaking",
              "bench"
            ]
          },
          {
            "id": "a1-t4-q19",
            "num": 19,
            "type": "tf",
            "skill": "distractor",
            "prompt": "The friends will meet at the small playground.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "meet at the small playground near the swings",
            "whyWrong": {
              "1": "Chọn False là sai vì bãi đỗ xe bị từ chối, còn sân chơi nhỏ mới là điểm hẹn thật."
            },
            "fixTip": "Chú ý câu mở đầu 'Don't wait at...' để loại nhanh địa điểm bẫy.",
            "vocabTags": [
              "car park",
              "playground",
              "swings"
            ]
          },
          {
            "id": "a1-t4-q20",
            "num": 20,
            "type": "tf",
            "skill": "paraphrase",
            "prompt": "The weather on Friday evening is warm.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "wind is chilly, so put on a thick coat",
            "whyWrong": {
              "0": "Chọn True là sai vì gió se lạnh ('chilly') và cần mặc áo khoác dày nên trời không ấm."
            },
            "fixTip": "Học từ chỉ thời tiết: 'chilly' có nghĩa se lạnh, trái ngược với 'warm'.",
            "vocabTags": [
              "chilly",
              "thick coat",
              "tonight"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "a1-t5",
    "level": "A1",
    "index": 5,
    "free": false,
    "durationMin": 20,
    "title": "Bus Stop Directions & Town Places",
    "topic": "Transport & Town",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Getting Around Town",
        "instructions": "Listen to five short conversations about transport and town places. Choose the correct answer A, B, or C.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a1-t5-q1",
            "speaker": "Maya",
            "voice": "female_us",
            "text": "Oh, look at the clock! Our bus leaves in two minutes and the stop is down the street. Let's run!"
          },
          {
            "qId": "a1-t5-q2",
            "speaker": "Local",
            "voice": "male_uk",
            "text": "The post office is not behind the bank. Walk straight ahead and it is opposite the supermarket."
          },
          {
            "qId": "a1-t5-q3",
            "speaker": "Driver",
            "voice": "male_au",
            "text": "Bus number twelve goes to the beach, while bus number twenty stops at the train station."
          },
          {
            "qId": "a1-t5-q4",
            "speaker": "Guide",
            "voice": "female_uk",
            "text": "The museum is close by. It takes only ten minutes on foot, or five minutes by bike."
          },
          {
            "qId": "a1-t5-q5",
            "speaker": "Visitor",
            "voice": "male_us",
            "text": "Excuse me, where can I borrow some books for free in this town?"
          }
        ],
        "questions": [
          {
            "id": "a1-t5-q1",
            "num": 1,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why does Maya tell her friend to run?",
            "options": [
              "It is starting to rain.",
              "The shop is closing.",
              "They might miss the bus."
            ],
            "answer": 2,
            "evidence": "bus leaves in two minutes and the stop is down the street",
            "whyWrong": {
              "0": "Đoạn thoại không nói gì về trời mưa hay thời tiết.",
              "1": "Maya đang chạy ra trạm xe buýt chứ không chạy tới cửa hàng."
            },
            "fixTip": "Kết hợp chi tiết còn hai phút xe chạy và lời rủ chạy nhanh để suy ra nguy cơ trễ xe.",
            "vocabTags": [
              "clock",
              "bus leaves",
              "down the street"
            ]
          },
          {
            "id": "a1-t5-q2",
            "num": 2,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Where is the post office?",
            "options": [
              "Opposite the supermarket",
              "Behind the bank",
              "Inside the bank"
            ],
            "answer": 0,
            "evidence": "opposite the supermarket",
            "whyWrong": {
              "1": "Người dân địa phương nói rõ bưu điện không nằm sau ngân hàng ('not behind the bank').",
              "2": "Không hề có chi tiết bưu điện nằm bên trong ngân hàng."
            },
            "fixTip": "Nhớ các giới từ chỉ vị trí thường gặp trong A1: 'opposite' (đối diện), 'behind' (phía sau).",
            "vocabTags": [
              "post office",
              "opposite",
              "straight ahead"
            ]
          },
          {
            "id": "a1-t5-q3",
            "num": 3,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which bus goes to the train station?",
            "options": [
              "Bus 12",
              "Bus 20",
              "Bus 2"
            ],
            "answer": 1,
            "evidence": "bus number twenty stops at the train station",
            "whyWrong": {
              "0": "Xe số 12 (twelve) đi ra bãi biển (beach), không tới nhà ga.",
              "2": "Tài xế không nhắc đến tuyến xe buýt số 2."
            },
            "fixTip": "Tách riêng từng số xe đi kèm điểm đến để không nhầm cặp 'twelve/beach' và 'twenty/station'.",
            "vocabTags": [
              "bus number twenty",
              "train station",
              "beach"
            ]
          },
          {
            "id": "a1-t5-q4",
            "num": 4,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How long is the walk to the museum?",
            "options": [
              "10 minutes",
              "5 minutes",
              "15 minutes"
            ],
            "answer": 0,
            "evidence": "only ten minutes on foot",
            "whyWrong": {
              "1": "5 phút là thời gian đi bằng xe đạp (by bike), không phải đi bộ.",
              "2": "Đoạn thoại không có con số 15 phút."
            },
            "fixTip": "Gắn đúng số thời gian với phương tiện di chuyển: 'on foot' nghĩa là đi bộ.",
            "vocabTags": [
              "on foot",
              "by bike",
              "museum"
            ]
          },
          {
            "id": "a1-t5-q5",
            "num": 5,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Which town place does the visitor want to find?",
            "options": [
              "The cinema",
              "The swimming pool",
              "The library"
            ],
            "answer": 2,
            "evidence": "borrow some books for free",
            "whyWrong": {
              "0": "Rạp chiếu phim không phải nơi cho mượn sách miễn phí.",
              "1": "Bể bơi không liên quan đến việc mượn sách."
            },
            "fixTip": "Ghi nhớ cụm giải thích 'borrow some books for free' chính là thư viện (library).",
            "vocabTags": [
              "borrow",
              "books for free",
              "town"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Town Bus Pass Information",
        "instructions": "Listen to information about the town bus pass. Write one word or a number in each gap.",
        "multiExtract": false,
        "formTitle": "Town Bus Day Pass",
        "script": [
          {
            "qId": "a1-t5-q6",
            "speaker": "Clerk",
            "voice": "female_au",
            "text": "Hello! A day pass for one adult costs six pounds and works on all city buses."
          },
          {
            "qId": "a1-t5-q7",
            "speaker": "Clerk",
            "voice": "female_au",
            "text": "The first bus leaves the centre at seven fifteen in the morning."
          },
          {
            "qId": "a1-t5-q8",
            "speaker": "Clerk",
            "voice": "female_au",
            "text": "If you want to jump in the big warm pool, get off at the Sports Centre stop."
          },
          {
            "qId": "a1-t5-q9",
            "speaker": "Clerk",
            "voice": "female_au",
            "text": "The old station was on High Street, but now the bus station is on King Street."
          },
          {
            "qId": "a1-t5-q10",
            "speaker": "Clerk",
            "voice": "female_au",
            "text": "Please keep your paper ticket safe and show it to the driver each time you get on."
          }
        ],
        "questions": [
          {
            "id": "a1-t5-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Adult day pass price: £______.",
            "hint": "Một con số",
            "answer": "6",
            "accept": [
              "6",
              "six",
              "6.00"
            ],
            "evidence": "adult costs six pounds",
            "whyWrong": "Không viết kèm đơn vị 'pounds' vì ký hiệu bảng Anh £ đã có sẵn trước ô trống.",
            "fixTip": "Nghe con số đi ngay trước từ 'pounds' và đối chiếu xem đề đã in sẵn ký hiệu £ chưa.",
            "vocabTags": [
              "day pass",
              "adult",
              "six pounds"
            ]
          },
          {
            "id": "a1-t5-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "First bus leaves at: ______ a.m.",
            "hint": "Giờ khởi hành (vd: 7:15)",
            "answer": "7:15",
            "accept": [
              "7:15",
              "7.15",
              "seven fifteen",
              "quarter past seven"
            ],
            "evidence": "seven fifteen in the morning",
            "whyWrong": "Dễ nhầm 'fifteen' (15) thành 'fifty' (50) khi nghe nhanh giờ tàu xe.",
            "fixTip": "Tập trung trọng âm âm hai ở 'fif-TEEN' và kết hợp ý 'in the morning'.",
            "vocabTags": [
              "first bus",
              "seven fifteen",
              "centre"
            ]
          },
          {
            "id": "a1-t5-q8",
            "num": 8,
            "type": "gap",
            "skill": "inference",
            "prompt": "Best stop for swimming: the ______ Centre.",
            "hint": "Một từ tiếng Anh",
            "answer": "Sports",
            "accept": [
              "Sports",
              "sports",
              "Sport",
              "sport"
            ],
            "evidence": "warm pool, get off at the Sports Centre",
            "whyWrong": "Không viết 'warm' hay 'pool' vì ô trống hỏi tên trạm dừng trước chữ 'Centre'.",
            "fixTip": "Hiểu 'warm pool' gợi ý hoạt động bơi lội để đón đúng tên trạm 'Sports Centre'.",
            "vocabTags": [
              "warm pool",
              "get off",
              "Sports Centre"
            ]
          },
          {
            "id": "a1-t5-q9",
            "num": 9,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Bus station address: ______ Street.",
            "hint": "Tên đường (1 từ)",
            "answer": "King",
            "accept": [
              "King",
              "king"
            ],
            "evidence": "now the bus station is on King Street",
            "whyWrong": "Dễ điền nhầm 'High' vì đó là địa chỉ cũ của trạm xe buýt trước đây.",
            "fixTip": "Chú ý từ tương phản 'old... but now...' để lấy đúng tên đường mới hiện tại.",
            "vocabTags": [
              "bus station",
              "High Street",
              "King Street"
            ]
          },
          {
            "id": "a1-t5-q10",
            "num": 10,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Show your paper ______ to the driver.",
            "hint": "Một vật dùng để lên xe",
            "answer": "ticket",
            "accept": [
              "ticket",
              "Ticket"
            ],
            "evidence": "keep your paper ticket safe",
            "whyWrong": "Không điền từ 'pass' hay 'safe'; câu trong bài nêu rõ danh từ 'ticket' ngay sau 'paper'.",
            "fixTip": "Bắt cụm từ đứng giữa 'paper' và 'safe' khớp với đúng cấu trúc trong ghi chú.",
            "vocabTags": [
              "paper ticket",
              "driver",
              "get on"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3 — Places on the Town Map",
        "instructions": "Listen to a tour guide explaining a town map. Match each place with its location (A–G).",
        "multiExtract": false,
        "matchingHeading": "Match each town place with its location (A–G).",
        "options": [
          {
            "key": "A",
            "text": "Next to the cinema"
          },
          {
            "key": "B",
            "text": "Behind the hospital"
          },
          {
            "key": "C",
            "text": "Opposite the park"
          },
          {
            "key": "D",
            "text": "On Green Street"
          },
          {
            "key": "E",
            "text": "Near the bridge"
          },
          {
            "key": "F",
            "text": "Between the cafe and bank"
          },
          {
            "key": "G",
            "text": "Inside the station"
          }
        ],
        "script": [
          {
            "qId": "a1-t5-q11",
            "speaker": "Guide",
            "voice": "male_uk",
            "text": "The city pharmacy is not behind the hospital anymore. It is right next to the cinema now."
          },
          {
            "qId": "a1-t5-q12",
            "speaker": "Guide",
            "voice": "male_uk",
            "text": "Children love the toy shop, which sits neatly between the cafe and the bank."
          },
          {
            "qId": "a1-t5-q13",
            "speaker": "Guide",
            "voice": "male_uk",
            "text": "Need roses? There is a small flower stall inside the train station hall."
          },
          {
            "qId": "a1-t5-q14",
            "speaker": "Guide",
            "voice": "male_uk",
            "text": "Visitors often look near the bridge, but the new bakery actually opened on Green Street."
          },
          {
            "qId": "a1-t5-q15",
            "speaker": "Guide",
            "voice": "male_uk",
            "text": "And from the public library windows, you can look straight across the road at the green park trees."
          }
        ],
        "questions": [
          {
            "id": "a1-t5-q11",
            "num": 11,
            "type": "matching",
            "skill": "negation",
            "prompt": "City pharmacy — Map location",
            "answer": "A",
            "evidence": "right next to the cinema now",
            "whyWrong": "Không chọn B (Behind the hospital) vì có phủ định 'not... anymore'.",
            "fixTip": "Nghe kỹ từ 'now' để lấy vị trí hiện tại thay cho vị trí cũ đã đóng cửa.",
            "vocabTags": [
              "pharmacy",
              "cinema",
              "anymore"
            ]
          },
          {
            "id": "a1-t5-q12",
            "num": 12,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Toy shop — Map location",
            "answer": "F",
            "evidence": "between the cafe and the bank",
            "whyWrong": "Không có địa danh nào khác kẹp giữa hai cửa hàng ngoài tiệm đồ chơi.",
            "fixTip": "Từ khóa vị trí 'between... and...' khớp trực tiếp với phương án F.",
            "vocabTags": [
              "toy shop",
              "between",
              "bank"
            ]
          },
          {
            "id": "a1-t5-q13",
            "num": 13,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Flower stall — Map location",
            "answer": "G",
            "evidence": "inside the train station hall",
            "whyWrong": "Quầy hoa nằm hẳn bên trong sảnh nhà ga chứ không đứng cạnh rạp phim (A).",
            "fixTip": "Chú ý giới từ 'inside' và cụm 'train station hall' tương đương 'Inside the station'.",
            "vocabTags": [
              "flower stall",
              "inside",
              "station hall"
            ]
          },
          {
            "id": "a1-t5-q14",
            "num": 14,
            "type": "matching",
            "skill": "distractor",
            "prompt": "New bakery — Map location",
            "answer": "D",
            "evidence": "actually opened on Green Street",
            "whyWrong": "Phương án E (Near the bridge) là chỗ du khách hay tìm nhầm trước chữ 'but'.",
            "fixTip": "Tập trung vào tên đường đứng ngay sau cụm 'actually opened on'.",
            "vocabTags": [
              "bakery",
              "bridge",
              "Green Street"
            ]
          },
          {
            "id": "a1-t5-q15",
            "num": 15,
            "type": "matching",
            "skill": "inference",
            "prompt": "Public library — Map location",
            "answer": "C",
            "evidence": "straight across the road at the green park trees",
            "whyWrong": "Thư viện nhìn thẳng qua bên kia đường thấy công viên nên là đối diện (C), không phải sau bệnh viện (B).",
            "fixTip": "Cụm 'across the road' (băng qua bên kia đường) đồng nghĩa với 'opposite' (đối diện).",
            "vocabTags": [
              "public library",
              "across the road",
              "park"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "tf",
        "title": "Part 4 — Directions True or False",
        "instructions": "Listen to five short extracts about directions in town. Decide if each sentence is True or False.",
        "multiExtract": true,
        "script": [
          {
            "qId": "a1-t5-q16",
            "speaker": "Tourist",
            "voice": "female_uk",
            "text": "Excuse me, could you tell me how to walk to the Central Hotel?"
          },
          {
            "qId": "a1-t5-q17",
            "speaker": "Officer",
            "voice": "male_us",
            "text": "All underground trains are stopped for repairs today, so take a taxi if you need to be quick."
          },
          {
            "qId": "a1-t5-q18",
            "speaker": "Woman",
            "voice": "female_au",
            "text": "Do not turn right at the traffic lights. Turn left and walk past the school."
          },
          {
            "qId": "a1-t5-q19",
            "speaker": "Man",
            "voice": "male_au",
            "text": "Just cross the road from the bus stop and the supermarket is right there."
          },
          {
            "qId": "a1-t5-q20",
            "speaker": "Driver",
            "voice": "male_uk",
            "text": "Thank you for riding with us. This is the final stop, Central Square."
          }
        ],
        "questions": [
          {
            "id": "a1-t5-q16",
            "num": 16,
            "type": "tf",
            "skill": "main_idea",
            "prompt": "The tourist is asking for directions to a hotel.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "tell me how to walk to the Central Hotel",
            "whyWrong": {
              "1": "Chọn False là sai vì du khách hỏi rõ đường đi bộ tới khách sạn Central."
            },
            "fixTip": "Mẫu câu 'could you tell me how to walk to...' luôn dùng để hỏi đường.",
            "vocabTags": [
              "excuse me",
              "how to walk",
              "hotel"
            ]
          },
          {
            "id": "a1-t5-q17",
            "num": 17,
            "type": "tf",
            "skill": "inference",
            "prompt": "The underground train is faster than a taxi today.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "underground trains are stopped for repairs",
            "whyWrong": {
              "0": "Chọn True là sai vì tàu điện ngầm đang ngừng hoạt động để sửa chữa nên không thể nhanh hơn taxi."
            },
            "fixTip": "Chú ý thông báo sự cố 'stopped for repairs' để suy ra phương tiện nào khả dụng.",
            "vocabTags": [
              "underground trains",
              "repairs",
              "taxi"
            ]
          },
          {
            "id": "a1-t5-q18",
            "num": 18,
            "type": "tf",
            "skill": "negation",
            "prompt": "You should turn left at the traffic lights.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "Turn left and walk past the school",
            "whyWrong": {
              "1": "Chọn False là sai vì người nói cấm rẽ phải và dặn rẽ trái ở đèn giao thông."
            },
            "fixTip": "Bắt đúng mệnh lệnh khẳng định 'Turn left' và bỏ qua hướng bị cấm 'Do not turn right'.",
            "vocabTags": [
              "turn left",
              "traffic lights",
              "walk past"
            ]
          },
          {
            "id": "a1-t5-q19",
            "num": 19,
            "type": "tf",
            "skill": "paraphrase",
            "prompt": "The supermarket is very far from the bus stop.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "Just cross the road from the bus stop",
            "whyWrong": {
              "0": "Chọn True là sai vì chỉ cần sang đường là tới siêu thị ngay, rất gần chứ không xa."
            },
            "fixTip": "Cụm 'Just cross the road... right there' chỉ khoảng cách rất gần, trái nghĩa 'very far'.",
            "vocabTags": [
              "cross the road",
              "right there",
              "supermarket"
            ]
          },
          {
            "id": "a1-t5-q20",
            "num": 20,
            "type": "tf",
            "skill": "main_idea",
            "prompt": "The driver announces the last stop of the bus.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "This is the final stop, Central Square",
            "whyWrong": {
              "1": "Chọn False là sai vì 'final stop' đồng nghĩa trực tiếp với trạm dừng cuối cùng."
            },
            "fixTip": "Học cặp từ đồng nghĩa hay gặp khi đi xe buýt: 'final stop' = 'last stop'.",
            "vocabTags": [
              "final stop",
              "riding with us",
              "Central Square"
            ]
          }
        ]
      }
    ]
  }
];
})();

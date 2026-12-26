(function () {
  "use strict";
  window.LTDailyTests = window.LTDailyTests || {};
  window.LTDailyTests["2026-12-26"] = [
  {
    "id": "d20261226-a1-1",
    "level": "A1",
    "index": 101,
    "free": false,
    "dailyDate": "2026-12-26",
    "title": "Birthday Party Cake & Pet Shop Visit",
    "topic": "Celebrations & Pets",
    "durationMin": 8,
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Party & Pet Dialogues",
        "instructions": "Nghe 4 đoạn hội thoại ngắn và chọn đáp án đúng (A, B hoặc C) cho mỗi câu hỏi.",
        "script": [
          {
            "qId": "d20261226-a1-1-q1",
            "speaker": "Mia",
            "voice": "female_uk",
            "text": "Hi Leo! Did Mum order a strawberry cake for my birthday party?"
          },
          {
            "qId": "d20261226-a1-1-q1",
            "speaker": "Leo",
            "voice": "male_uk",
            "text": "She wanted strawberry at first, and I asked for chocolate, actually she ordered a lemon cake from the bakery."
          },
          {
            "qId": "d20261226-a1-1-q1",
            "speaker": "Mia",
            "voice": "female_uk",
            "text": "Oh nice! I love fresh lemon cake."
          },
          {
            "qId": "d20261226-a1-1-q2",
            "speaker": "Tom",
            "voice": "male_us",
            "text": "Dad, what birthday present should we buy for my sister Clara?"
          },
          {
            "qId": "d20261226-a1-1-q2",
            "speaker": "Dad",
            "voice": "male_au",
            "text": "She keeps drawing animals on her notebook. She really wants a cute baby cat from the pet shop."
          },
          {
            "qId": "d20261226-a1-1-q2",
            "speaker": "Tom",
            "voice": "male_us",
            "text": "Great! Let's go look at one after lunch."
          },
          {
            "qId": "d20261226-a1-1-q3",
            "speaker": "Ella",
            "voice": "female_au",
            "text": "Look, Mum! That red pet bowl is nice, or should we pick a blue one?"
          },
          {
            "qId": "d20261226-a1-1-q3",
            "speaker": "Mum",
            "voice": "female_uk",
            "text": "The red bowl is too big for our puppy, and the shop does not have any blue bowls left."
          },
          {
            "qId": "d20261226-a1-1-q3",
            "speaker": "Ella",
            "voice": "female_au",
            "text": "Okay, then let's take the small green bowl on the top shelf."
          },
          {
            "qId": "d20261226-a1-1-q4",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "Hi Zoe! Let's get ready for my birthday party on Saturday afternoon."
          },
          {
            "qId": "d20261226-a1-1-q4",
            "speaker": "Zoe",
            "voice": "female_us",
            "text": "Good idea! I can put yellow balloons in the living room and help make orange juice."
          },
          {
            "qId": "d20261226-a1-1-q4",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "Thank you! And we can play music games after we cut the cake."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a1-1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What flavour is Mia's birthday cake?",
            "options": [
              "Strawberry",
              "Chocolate",
              "Lemon"
            ],
            "answer": 2,
            "evidence": "actually she ordered a lemon cake from the bakery",
            "whyWrong": {
              "0": "Dâu tây chỉ là ý định ban đầu của mẹ trước khi đổi sang vị khác.",
              "1": "Sô-cô-la là vị Leo muốn nhưng mẹ không đặt loại đó."
            },
            "fixTip": "Nghe kỹ từ chuyển ý 'actually' để bắt đúng loại bánh thực tế được đặt mua.",
            "vocabTags": [
              "birthday cake",
              "strawberry",
              "lemon cake",
              "bakery"
            ]
          },
          {
            "id": "d20261226-a1-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What birthday gift does Clara want?",
            "options": [
              "A kitten",
              "A puppy",
              "A rabbit"
            ],
            "answer": 0,
            "evidence": "She really wants a cute baby cat from the pet shop",
            "whyWrong": {
              "1": "Không ai nhắc tới chó con trong đoạn hội thoại này.",
              "2": "Thỏ không xuất hiện trong cuộc nói chuyện giữa hai bố con."
            },
            "fixTip": "Nhớ cặp từ đồng nghĩa cơ bản: 'baby cat' có nghĩa là 'kitten' (mèo con).",
            "vocabTags": [
              "baby cat",
              "kitten",
              "pet shop"
            ]
          },
          {
            "id": "d20261226-a1-1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which bowl do Ella and Mum buy?",
            "options": [
              "The red bowl",
              "The green bowl",
              "The blue bowl"
            ],
            "answer": 1,
            "evidence": "the shop does not have any blue bowls left",
            "whyWrong": {
              "0": "Cái bát màu đỏ quá to so với chú chó con của gia đình.",
              "2": "Cửa hàng đã hết sạch bát màu xanh dương nên không mua được."
            },
            "fixTip": "Lắng nghe lý do loại trừ như 'too big' và phủ định 'does not have any ... left'.",
            "vocabTags": [
              "pet bowl",
              "too big",
              "green bowl"
            ]
          },
          {
            "id": "d20261226-a1-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What are Sam and Zoe mainly talking about?",
            "options": [
              "Planning a birthday party",
              "Cleaning a bedroom",
              "Buying a bicycle"
            ],
            "answer": 0,
            "evidence": "Let's get ready for my birthday party on Saturday afternoon",
            "whyWrong": {
              "1": "Hai bạn nhắc tới trang trí phòng khách chứ không phải dọn phòng ngủ.",
              "2": "Đoạn hội thoại không hề nói về việc mua xe đạp."
            },
            "fixTip": "Bắt ngay câu mở đầu của đoạn hội thoại để nhận diện chủ đề chính.",
            "vocabTags": [
              "birthday party",
              "balloons",
              "music games"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Uncle Dan's Voicemail",
        "instructions": "Nghe tin nhắn thoại của chú Dan và điền MỘT từ hoặc số vào mỗi chỗ trống.",
        "formTitle": "Notes: Sunny Paws Pet Shop & Party Cake",
        "script": [
          {
            "qId": "d20261226-a1-1-q5",
            "speaker": "Uncle Dan",
            "voice": "male_au",
            "text": "Hello! This is Uncle Dan calling about Saturday's birthday cake and our pet shop trip."
          },
          {
            "qId": "d20261226-a1-1-q5",
            "speaker": "Uncle Dan",
            "voice": "male_au",
            "text": "Please help me collect the cake at two thirty in the afternoon so it stays fresh."
          },
          {
            "qId": "d20261226-a1-1-q6",
            "speaker": "Uncle Dan",
            "voice": "male_au",
            "text": "Then we will drive to Sunny Paws Pet Shop. It is on Maple Street. I will spell that: M-A-P-L-E."
          },
          {
            "qId": "d20261226-a1-1-q7",
            "speaker": "Uncle Dan",
            "voice": "male_au",
            "text": "At first the kids asked for a fish, and Mum said no bird, so we actually decided to buy a little hamster instead."
          },
          {
            "qId": "d20261226-a1-1-q8",
            "speaker": "Uncle Dan",
            "voice": "male_au",
            "text": "Oh, one last thing: please do not buy any cat food because we already have two full bags at home. Bye!"
          }
        ],
        "questions": [
          {
            "id": "d20261226-a1-1-q5",
            "num": 5,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Party cake pick-up time: ______ in the afternoon",
            "answer": "2:30",
            "accept": [
              "2:30",
              "2.30",
              "two thirty",
              "half past two",
              "2:30 pm",
              "2:30pm"
            ],
            "hint": "Một mốc giờ buổi chiều (dạng số như 3:15)",
            "evidence": "collect the cake at two thirty in the afternoon",
            "whyWrong": "Dễ nghe nhầm 'two thirty' (2:30) thành 'two thirteen' (2:13) hoặc chỉ ghi số 2.",
            "fixTip": "Nghe rõ âm '-ty' ở cuối 'thirty' để ghi đúng 30 phút thay vì 13 phút.",
            "vocabTags": [
              "collect",
              "two thirty",
              "afternoon"
            ]
          },
          {
            "id": "d20261226-a1-1-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Pet shop address: ______ Street",
            "answer": "Maple",
            "accept": [
              "Maple",
              "maple"
            ],
            "hint": "Tên một con phố được đánh vần từng chữ cái",
            "evidence": "It is on Maple Street. I will spell that: M-A-P-L-E.",
            "whyWrong": "Dễ viết sai chính tả thành 'Mable' hoặc 'Mapel' nếu không chú ý từng chữ cái.",
            "fixTip": "Chép ngay từng chữ cái khi người nói đánh vần chậm M-A-P-L-E.",
            "vocabTags": [
              "street",
              "spell",
              "maple"
            ]
          },
          {
            "id": "d20261226-a1-1-q7",
            "num": 7,
            "type": "gap",
            "skill": "distractor",
            "prompt": "New pet to buy: a little ______",
            "answer": "hamster",
            "accept": [
              "hamster",
              "a hamster"
            ],
            "hint": "Tên một loài thú cưng nhỏ (1 từ)",
            "evidence": "we actually decided to buy a little hamster instead",
            "whyWrong": "Đừng điền 'fish' (ý ban đầu) hay 'bird' (đã bị mẹ từ chối).",
            "fixTip": "Chờ cụm 'decided to buy ... instead' để xác định đúng con vật được chốt cuối cùng.",
            "vocabTags": [
              "hamster",
              "decided",
              "instead"
            ]
          },
          {
            "id": "d20261226-a1-1-q8",
            "num": 8,
            "type": "gap",
            "skill": "negation",
            "prompt": "Do NOT buy: ______ food",
            "answer": "cat",
            "accept": [
              "cat",
              "cat food"
            ],
            "hint": "Tên một loài vật nuôi quen thuộc (1 từ)",
            "evidence": "please do not buy any cat food",
            "whyWrong": "Dễ bỏ sót hoặc ghi nhầm 'bags' vì câu sau nhắc tới hai túi còn nguyên.",
            "fixTip": "Nghe sát ngay sau cụm phủ định 'do not buy any' để bắt đúng từ đứng trước 'food'.",
            "vocabTags": [
              "do not buy",
              "cat food",
              "full bags"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Getting Ready for Grandma's Birthday",
        "instructions": "Nghe cuộc trò chuyện giữa Maya và Noah và chọn đáp án đúng (A, B hoặc C).",
        "script": [
          {
            "qId": "d20261226-a1-1-q9",
            "speaker": "Maya",
            "voice": "female_uk",
            "text": "That was a fun morning picking up Grandma's birthday cake and visiting the pet shop!"
          },
          {
            "qId": "d20261226-a1-1-q9",
            "speaker": "Noah",
            "voice": "male_us",
            "text": "Yes, Grandma is going to smile when she sees the big cake box and our cute photos."
          },
          {
            "qId": "d20261226-a1-1-q10",
            "speaker": "Maya",
            "voice": "female_uk",
            "text": "I am so glad we bought those candle packs. They come in bright rainbow colours—red, yellow, green, and purple!"
          },
          {
            "qId": "d20261226-a1-1-q10",
            "speaker": "Noah",
            "voice": "male_us",
            "text": "They will look really cheerful when we turn off the kitchen lights tonight."
          },
          {
            "qId": "d20261226-a1-1-q11",
            "speaker": "Noah",
            "voice": "male_us",
            "text": "Can we catch the bus home soon, Maya? My legs ache and I keep yawning because we walked for three hours."
          },
          {
            "qId": "d20261226-a1-1-q11",
            "speaker": "Maya",
            "voice": "female_uk",
            "text": "Of course! We can sit on the front seats and rest before dinner."
          },
          {
            "qId": "d20261226-a1-1-q12",
            "speaker": "Maya",
            "voice": "female_uk",
            "text": "Did you have a favourite animal back at the pet shop?"
          },
          {
            "qId": "d20261226-a1-1-q12",
            "speaker": "Noah",
            "voice": "male_us",
            "text": "Yes! I really loved sitting next to the water tank and watching the little orange ones swim quietly."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a1-1-q9",
            "num": 9,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What are Maya and Noah mainly talking about?",
            "options": [
              "Their favourite school lessons",
              "A birthday cake and a pet shop visit",
              "Learning how to bake pizza"
            ],
            "answer": 1,
            "evidence": "picking up Grandma's birthday cake and visiting the pet shop",
            "whyWrong": {
              "0": "Hai bạn không hề nhắc tới môn học ở trường.",
              "2": "Cuộc trò chuyện nói về bánh sinh nhật mua sẵn, không phải làm bánh pizza."
            },
            "fixTip": "Để ý hai từ khóa lặp lại ngay ở câu đầu tiên để chốt đúng ý chính toàn bài.",
            "vocabTags": [
              "birthday cake",
              "pet shop",
              "Grandma"
            ]
          },
          {
            "id": "d20261226-a1-1-q10",
            "num": 10,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Maya like the birthday candles?",
            "options": [
              "They were completely free",
              "They look like little animals",
              "They have lots of colours"
            ],
            "answer": 2,
            "evidence": "They come in bright rainbow colours",
            "whyWrong": {
              "0": "Maya nói rõ hai bạn đã mua ('bought') chứ không được tặng miễn phí.",
              "1": "Bài nghe không mô tả nến có hình dạng con vật."
            },
            "fixTip": "Liên kết cụm 'bright rainbow colours' với cách diễn đạt 'lots of colours'.",
            "vocabTags": [
              "candles",
              "rainbow colours",
              "cheerful"
            ]
          },
          {
            "id": "d20261226-a1-1-q11",
            "num": 11,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why does Noah want to go home by bus?",
            "options": [
              "He is very tired after walking",
              "He is scared of big dogs",
              "He lost his coat in the shop"
            ],
            "answer": 0,
            "evidence": "My legs ache and I keep yawning because we walked for three hours",
            "whyWrong": {
              "1": "Noah không nhắc tới việc sợ chó.",
              "2": "Không có chi tiết nào về việc làm mất áo khoác."
            },
            "fixTip": "Kết hợp dấu hiệu 'legs ache' (đau chân) và 'keep yawning' (ngáp liên tục) để suy ra cậu ấy đang mệt.",
            "vocabTags": [
              "legs ache",
              "yawning",
              "catch the bus"
            ]
          },
          {
            "id": "d20261226-a1-1-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Which pet does Noah like best?",
            "options": [
              "Noisy yellow birds",
              "Quiet orange fish",
              "Tall brown horses"
            ],
            "answer": 1,
            "evidence": "watching the little orange ones swim quietly",
            "whyWrong": {
              "0": "Chim không bơi trong bể nước và không yên tĩnh.",
              "2": "Ngựa không có trong cửa hàng thú cưng và không bơi trong bể."
            },
            "fixTip": "Dựa vào cụm 'water tank' (bể nước) và 'swim quietly' (bơi lặng lẽ) để suy ra đó là cá.",
            "vocabTags": [
              "water tank",
              "swim quietly",
              "orange"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "d20261226-a2-1",
    "level": "A2",
    "index": 101,
    "free": false,
    "dailyDate": "2026-12-26",
    "title": "Bike Repair Shop & Cycling Club Ride",
    "topic": "Hobbies & Transport",
    "durationMin": 10,
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Cycling Dialogues",
        "instructions": "Nghe 4 đoạn hội thoại ngắn về xe đạp và chọn đáp án đúng (A, B hoặc C) cho mỗi câu hỏi.",
        "script": [
          {
            "qId": "d20261226-a2-1-q1",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "Hi Rosa, my back tyre went flat this morning. Will I have to wait until tomorrow to pick it up?"
          },
          {
            "qId": "d20261226-a2-1-q1",
            "speaker": "Rosa",
            "voice": "female_au",
            "text": "I normally say three thirty, though another customer just cancelled, wait—no, my parts delivery arrives at three, so your bike will be ready at four fifteen today."
          },
          {
            "qId": "d20261226-a2-1-q1",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "Four fifteen works perfectly. I will drop by right after work."
          },
          {
            "qId": "d20261226-a2-1-q2",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Are we cycling up that steep main road to the lake this Saturday?"
          },
          {
            "qId": "d20261226-a2-1-q2",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "No way, there is too much traffic there. We are sticking to the flat path along the river instead."
          },
          {
            "qId": "d20261226-a2-1-q2",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Brilliant! That sounds much safer and prettier."
          },
          {
            "qId": "d20261226-a2-1-q3",
            "speaker": "Chloe",
            "voice": "female_uk",
            "text": "Are you all packed for tomorrow's club ride, Omar?"
          },
          {
            "qId": "d20261226-a2-1-q3",
            "speaker": "Omar",
            "voice": "male_us",
            "text": "Almost! My gloves are in my bag and both bike lights work fine, but I still do not have a water bottle that fits my frame."
          },
          {
            "qId": "d20261226-a2-1-q3",
            "speaker": "Chloe",
            "voice": "female_uk",
            "text": "Let's swing by the sports shop before it closes at six."
          },
          {
            "qId": "d20261226-a2-1-q4",
            "speaker": "Theo",
            "voice": "male_uk",
            "text": "So, Nora, what did you think of that new folding bike after your test ride?"
          },
          {
            "qId": "d20261226-a2-1-q4",
            "speaker": "Nora",
            "voice": "female_us",
            "text": "Honestly, I carried it up three flights of stairs to my flat without stopping, and it tucks neatly under my office desk."
          },
          {
            "qId": "d20261226-a2-1-q4",
            "speaker": "Theo",
            "voice": "male_uk",
            "text": "Sounds ideal for riding to work in the city!"
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "When can Liam collect his repaired bike?",
            "options": [
              "At 3:30 today",
              "At 4:15 today",
              "Tomorrow morning"
            ],
            "answer": 1,
            "evidence": "your bike will be ready at four fifteen today",
            "whyWrong": {
              "0": "3:30 là giờ báo thông thường trước khi Rosa tính tới thời gian chờ linh kiện.",
              "2": "Liam hỏi có phải đợi tới mai không nhưng Rosa hẹn xong ngay trong hôm nay."
            },
            "fixTip": "Nghe hết câu có tự sửa ý ('wait—no') để lấy đúng mốc giờ chốt cuối cùng.",
            "vocabTags": [
              "flat tyre",
              "cancelled",
              "four fifteen"
            ]
          },
          {
            "id": "d20261226-a2-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How will Hannah and Ben reach the lake on Saturday?",
            "options": [
              "By taking a bus on the motorway",
              "By climbing the steep main road",
              "By following the riverside trail"
            ],
            "answer": 2,
            "evidence": "sticking to the flat path along the river instead",
            "whyWrong": {
              "0": "Không có xe buýt hay đường cao tốc nào được nhắc tới.",
              "1": "Ben từ chối đi đường chính dốc vì xe cộ quá đông."
            },
            "fixTip": "Nhớ cách nói đồng nghĩa: 'flat path along the river' tương đương 'riverside trail'.",
            "vocabTags": [
              "steep road",
              "flat path",
              "along the river"
            ]
          },
          {
            "id": "d20261226-a2-1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Omar still need to buy before the ride?",
            "options": [
              "A water bottle",
              "Riding gloves",
              "Bike lights"
            ],
            "answer": 0,
            "evidence": "I still do not have a water bottle that fits my frame",
            "whyWrong": {
              "1": "Găng tay đã nằm sẵn trong ba lô của Omar rồi.",
              "2": "Cả hai đèn xe đạp đều hoạt động bình thường nên không cần mua mới."
            },
            "fixTip": "Tách riêng đồ đã có ('in my bag', 'work fine') khỏi đồ chưa có ('do not have').",
            "vocabTags": [
              "gloves",
              "bike lights",
              "water bottle"
            ]
          },
          {
            "id": "d20261226-a2-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Nora like about the folding bike?",
            "options": [
              "It is built for fast mountain races",
              "It is too heavy for upstairs flats",
              "It is very light and easy to store"
            ],
            "answer": 2,
            "evidence": "carried it up three flights of stairs to my flat without stopping, and it tucks neatly under my office desk",
            "whyWrong": {
              "0": "Đoạn hội thoại nói về việc đi làm ở thành phố, không phải đua xe trên núi.",
              "1": "Nora xách thẳng lên 3 tầng lầu không cần nghỉ nên xe rất nhẹ chứ không nặng."
            },
            "fixTip": "Gom chi tiết 'xách lên 3 tầng không nghỉ' và 'cất gọn dưới gầm bàn' để suy ra xe nhẹ và nhỏ gọn.",
            "vocabTags": [
              "folding bike",
              "flights of stairs",
              "tucks neatly"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Cycling Club Briefing",
        "instructions": "Nghe thông báo của trưởng nhóm Mark và điền MỘT từ hoặc số vào mỗi chỗ trống.",
        "formTitle": "Saturday Riverside Cycling Club Ride",
        "script": [
          {
            "qId": "d20261226-a2-1-q5",
            "speaker": "Mark",
            "voice": "male_uk",
            "text": "Morning team! Here are the details for this Saturday's Riverside Cycling Club ride."
          },
          {
            "qId": "d20261226-a2-1-q5",
            "speaker": "Mark",
            "voice": "male_uk",
            "text": "Please meet outside the station at eight forty-five in the morning so we can roll out promptly at nine."
          },
          {
            "qId": "d20261226-a2-1-q6",
            "speaker": "Mark",
            "voice": "male_uk",
            "text": "If your gears need tuning, the partner shop usually charges twenty-five pounds, yet club members pay only fifteen pounds for a full check-up."
          },
          {
            "qId": "d20261226-a2-1-q7",
            "speaker": "Mark",
            "voice": "male_uk",
            "text": "Remember, visibility matters on cloudy mornings, so everyone must put on a bright yellow jacket so car drivers can spot you clearly."
          },
          {
            "qId": "d20261226-a2-1-q8",
            "speaker": "Mark",
            "voice": "male_uk",
            "text": "Finally, please do not use the wooden bridge near the park because workers are replacing broken boards all weekend."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-1-q5",
            "num": 5,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Meeting time outside the station: ______ a.m.",
            "answer": "8:45",
            "accept": [
              "8:45",
              "8.45",
              "eight forty-five",
              "quarter to nine",
              "8:45 am",
              "8:45am"
            ],
            "hint": "Mốc giờ tập trung buổi sáng (dạng số như 7:30)",
            "evidence": "meet outside the station at eight forty-five in the morning",
            "whyWrong": "Dễ ghi nhầm thành '9:00' vì 9:00 là giờ xuất phát chứ không phải giờ có mặt tập trung.",
            "fixTip": "Phân biệt rõ động từ 'meet' (8:45) và 'roll out' (xuất phát lúc 9:00).",
            "vocabTags": [
              "meet outside",
              "eight forty-five",
              "roll out"
            ]
          },
          {
            "id": "d20261226-a2-1-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Safety check-up price for club members: £______",
            "answer": "15",
            "accept": [
              "15",
              "£15",
              "fifteen",
              "15 pounds",
              "fifteen pounds"
            ],
            "hint": "Một số tiền (chỉ cần điền chữ số)",
            "evidence": "club members pay only fifteen pounds for a full check-up",
            "whyWrong": "Đừng điền '25' vì đó là giá thường dành cho người ngoài câu lạc bộ.",
            "fixTip": "Nghe kỹ từ đối lập 'yet club members pay only...' để ghi đúng giá ưu đãi.",
            "vocabTags": [
              "gears",
              "club members",
              "check-up"
            ]
          },
          {
            "id": "d20261226-a2-1-q7",
            "num": 7,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Wear a bright yellow ______ so motorists see you",
            "answer": "jacket",
            "accept": [
              "jacket",
              "yellow jacket"
            ],
            "hint": "Một món trang phục mặc bên ngoài (1 từ)",
            "evidence": "put on a bright yellow jacket so car drivers can spot you clearly",
            "whyWrong": "Dễ điền sai thành 'vest' hoặc 'helmet' nếu đoán mà không nghe kỹ từ gốc trong bài.",
            "fixTip": "Nối cách diễn đạt 'motorists see you' với cụm trong bài 'car drivers can spot you' để tìm danh từ đúng.",
            "vocabTags": [
              "visibility",
              "put on",
              "spot you"
            ]
          },
          {
            "id": "d20261226-a2-1-q8",
            "num": 8,
            "type": "gap",
            "skill": "negation",
            "prompt": "Do NOT cross the ______ bridge near the park",
            "answer": "wooden",
            "accept": [
              "wooden",
              "wood"
            ],
            "hint": "Tính từ chỉ chất liệu của cây cầu (1 từ)",
            "evidence": "please do not use the wooden bridge near the park",
            "whyWrong": "Tránh điền nhầm từ 'broken' vì đó là tính từ mô tả tấm ván đang được thay.",
            "fixTip": "Bắt đúng tính từ đứng ngay trước 'bridge' sau lời nhắc phủ định 'please do not use'.",
            "vocabTags": [
              "wooden bridge",
              "replacing",
              "boards"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Podcast Chat with a Bike Shop Owner",
        "instructions": "Nghe cuộc phỏng vấn giữa Rachel và chủ cửa hàng xe đạp David rồi chọn đáp án đúng (A, B hoặc C).",
        "script": [
          {
            "qId": "d20261226-a2-1-q9",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "Welcome back! Today I am chatting with David, who runs a bike shop and helps new cyclists join our weekend club rides."
          },
          {
            "qId": "d20261226-a2-1-q9",
            "speaker": "David",
            "voice": "male_au",
            "text": "Thanks, Rachel! We love making local cycling friendly for ordinary people who have not ridden for years."
          },
          {
            "qId": "d20261226-a2-1-q10",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "Your free basic repair class is super popular. Is it still on Monday evenings?"
          },
          {
            "qId": "d20261226-a2-1-q10",
            "speaker": "David",
            "voice": "male_au",
            "text": "Actually, we moved it to Wednesday evenings because lots of members had gym classes on Mondays. Fridays stay closed for parts deliveries."
          },
          {
            "qId": "d20261226-a2-1-q11",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "What if someone only owns a very old bicycle with scratches on the paint?"
          },
          {
            "qId": "d20261226-a2-1-q11",
            "speaker": "David",
            "voice": "male_au",
            "text": "As long as the brakes work safely, bring it right along! Some of my favourite trips have been on twenty-year-old steel bikes."
          },
          {
            "qId": "d20261226-a2-1-q12",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "Before we finish, what is your top message for nervous beginners?"
          },
          {
            "qId": "d20261226-a2-1-q12",
            "speaker": "David",
            "voice": "male_au",
            "text": "My biggest advice is simply to start slowly on short flat routes and enjoy chatting with the group rather than worrying about speed."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-1-q9",
            "num": 9,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the main topic of Rachel and David's conversation?",
            "options": [
              "Helping new cyclists enjoy local rides and repairs",
              "Opening a large car garage downtown",
              "Training racing champions for the Olympics"
            ],
            "answer": 0,
            "evidence": "helps new cyclists join our weekend club rides",
            "whyWrong": {
              "1": "David mở cửa hàng sửa xe đạp chứ không phải gara ô tô.",
              "2": "Nhóm hướng tới người bình thường đi xe cuối tuần, không phải vận động viên chuyên nghiệp."
            },
            "fixTip": "Nghe phần giới thiệu của người dẫn chương trình để nắm ngay trục nội dung chính.",
            "vocabTags": [
              "bike shop",
              "new cyclists",
              "weekend club"
            ]
          },
          {
            "id": "d20261226-a2-1-q10",
            "num": 10,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "When is the free basic repair class held now?",
            "options": [
              "Every Monday evening",
              "Every Friday morning",
              "Every Wednesday evening"
            ],
            "answer": 2,
            "evidence": "we moved it to Wednesday evenings",
            "whyWrong": {
              "0": "Thứ Hai là lịch cũ trước khi đổi vì nhiều thành viên bận tập gym.",
              "1": "Thứ Sáu cửa hàng đóng cửa để nhận hàng linh kiện mới."
            },
            "fixTip": "Khi nghe thấy câu hỏi xác nhận 'Is it still on...?', chuẩn bị nghe lịch mới sau từ 'Actually'.",
            "vocabTags": [
              "repair class",
              "moved it",
              "Wednesday evenings"
            ]
          },
          {
            "id": "d20261226-a2-1-q11",
            "num": 11,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does David feel about people riding old bikes in the club?",
            "options": [
              "He asks them to leave old bikes at home",
              "He warmly welcomes them as long as they are safe",
              "He refuses to repair scratched frames"
            ],
            "answer": 1,
            "evidence": "As long as the brakes work safely, bring it right along!",
            "whyWrong": {
              "0": "David không hề ngại xe cũ mà còn rất thích đi xe khung thép 20 năm tuổi.",
              "2": "Cậu ấy không từ chối hay chê bai xe bị trầy xước sơn."
            },
            "fixTip": "Chú ý giọng hào hứng và cụm điều kiện 'As long as the brakes work safely' để hiểu thái độ ủng hộ.",
            "vocabTags": [
              "brakes",
              "scratches",
              "steel bikes"
            ]
          },
          {
            "id": "d20261226-a2-1-q12",
            "num": 12,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is David's main advice for beginners?",
            "options": [
              "Begin with short flat routes and enjoy the group",
              "Buy an expensive carbon bike on day one",
              "Always cycle alone as fast as possible"
            ],
            "answer": 0,
            "evidence": "start slowly on short flat routes and enjoy chatting with the group",
            "whyWrong": {
              "1": "David không khuyên người mới phải bỏ tiền mua xe đắt ngay từ đầu.",
              "2": "Ông khuyên đi chậm và trò chuyện cùng nhóm thay vì lo về tốc độ."
            },
            "fixTip": "Ở cuối bài phỏng vấn, cụm 'My biggest advice is...' thường báo hiệu thông điệp trọng tâm.",
            "vocabTags": [
              "beginners",
              "flat routes",
              "worrying about speed"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "d20261226-a2-2",
    "level": "A2",
    "index": 102,
    "free": false,
    "dailyDate": "2026-12-26",
    "title": "Dentist Appointment & Pharmacy Advice",
    "topic": "Health & Everyday Services",
    "durationMin": 11,
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Clinic & Pharmacy Dialogues",
        "instructions": "Nghe 4 đoạn hội thoại ngắn về chăm sóc sức khỏe và chọn đáp án đúng (A, B hoặc C) cho mỗi câu hỏi.",
        "script": [
          {
            "qId": "d20261226-a2-2-q1",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Good morning, I have a dental check-up booked for Tuesday, but I need to travel for work. Could we move it to Thursday?"
          },
          {
            "qId": "d20261226-a2-2-q1",
            "speaker": "Paul",
            "voice": "male_uk",
            "text": "Let me check the diary. Yes, Dr. Evans is free at ten thirty on Thursday morning."
          },
          {
            "qId": "d20261226-a2-2-q1",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "That saves me so much stress. Thank you for moving it!"
          },
          {
            "qId": "d20261226-a2-2-q2",
            "speaker": "Jack",
            "voice": "male_us",
            "text": "Excuse me, I picked up these honey-lemon throat sweets for six fifty, though I actually need something sugar-free."
          },
          {
            "qId": "d20261226-a2-2-q2",
            "speaker": "Emma",
            "voice": "female_au",
            "text": "No problem! The cherry pack is on sale for four ninety-nine, and we have a sugar-free mint pack for five twenty."
          },
          {
            "qId": "d20261226-a2-2-q2",
            "speaker": "Jack",
            "voice": "male_us",
            "text": "Great, I will take the sugar-free mint ones instead."
          },
          {
            "qId": "d20261226-a2-2-q3",
            "speaker": "Dr. Patel",
            "voice": "female_uk",
            "text": "Your new filling is all done, Sofia! You can rinse gently with warm water later and take pain medicine if it aches."
          },
          {
            "qId": "d20261226-a2-2-q3",
            "speaker": "Sofia",
            "voice": "female_us",
            "text": "Should I eat soft food for dinner tonight?"
          },
          {
            "qId": "d20261226-a2-2-q3",
            "speaker": "Dr. Patel",
            "voice": "female_uk",
            "text": "Yes, cool yoghurt is fine, just definitely avoid very hot soup this evening."
          },
          {
            "qId": "d20261226-a2-2-q4",
            "speaker": "Daniel",
            "voice": "male_au",
            "text": "Hello, I am here for my two o'clock check-up with Dr. Lin."
          },
          {
            "qId": "d20261226-a2-2-q4",
            "speaker": "Grace",
            "voice": "female_uk",
            "text": "Welcome, Daniel. I am sorry, Dr. Lin is running about twenty minutes behind schedule right now."
          },
          {
            "qId": "d20261226-a2-2-q4",
            "speaker": "Daniel",
            "voice": "male_au",
            "text": "That is alright, I brought my book to read in the waiting room."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why is Priya calling the dental clinic?",
            "options": [
              "To complain about a noisy waiting room",
              "To change the date of her appointment",
              "To order an electric toothbrush"
            ],
            "answer": 1,
            "evidence": "Could we move it to Thursday?",
            "whyWrong": {
              "0": "Priya không hề phàn nàn về phòng chờ ồn ào.",
              "2": "Đoạn hội thoại không nói về việc đặt mua bàn chải đánh răng."
            },
            "fixTip": "Nghe câu yêu cầu chính 'Could we move it to...' để xác định mục đích cuộc gọi.",
            "vocabTags": [
              "dental check-up",
              "booked",
              "move it"
            ]
          },
          {
            "id": "d20261226-a2-2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which throat sweets does Jack buy?",
            "options": [
              "Mint",
              "Honey-lemon",
              "Cherry"
            ],
            "answer": 0,
            "evidence": "I will take the sugar-free mint ones instead",
            "whyWrong": {
              "1": "Vị mật ong chanh là gói Jack cầm đầu tiên nhưng muốn đổi sang loại không đường.",
              "2": "Vị anh đào đang giảm giá nhưng không được nhắc là loại không đường và Jack không chọn."
            },
            "fixTip": "Bỏ qua sản phẩm cầm thử lúc đầu và chờ câu chốt mua 'I will take ... instead'.",
            "vocabTags": [
              "throat sweets",
              "sugar-free",
              "on sale"
            ]
          },
          {
            "id": "d20261226-a2-2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What should Sofia NOT do this evening?",
            "options": [
              "Rinse gently with warm water",
              "Take medicine if her tooth hurts",
              "Eat very hot soup"
            ],
            "answer": 2,
            "evidence": "definitely avoid very hot soup this evening",
            "whyWrong": {
              "0": "Bác sĩ cho phép súc miệng nhẹ bằng nước ấm sau đó.",
              "1": "Bác sĩ đồng ý uống thuốc giảm đau nếu chỗ trám bị nhức."
            },
            "fixTip": "Nhận diện động từ phủ định ý nghĩa 'avoid' (tránh) đi kèm danh từ 'very hot soup'.",
            "vocabTags": [
              "filling",
              "rinse gently",
              "avoid"
            ]
          },
          {
            "id": "d20261226-a2-2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Grace tell Daniel about Dr. Lin?",
            "options": [
              "She has gone home early today",
              "She will see him later than planned",
              "He came on the wrong afternoon"
            ],
            "answer": 1,
            "evidence": "Dr. Lin is running about twenty minutes behind schedule",
            "whyWrong": {
              "0": "Bác sĩ vẫn đang khám ở phòng khám chứ không về sớm.",
              "2": "Daniel đến đúng giờ hẹn lúc hai giờ chiều."
            },
            "fixTip": "Ghi nhớ thành ngữ công việc: 'behind schedule' nghĩa là trễ hơn lịch hẹn dự kiến.",
            "vocabTags": [
              "behind schedule",
              "waiting room",
              "check-up"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Pharmacist Clara's Phone Message",
        "instructions": "Nghe tin nhắn hướng dẫn dùng thuốc của dược sĩ Clara và điền MỘT từ hoặc số vào mỗi chỗ trống.",
        "formTitle": "Dental Clinic & Pharmacy Patient Notes",
        "script": [
          {
            "qId": "d20261226-a2-2-q5",
            "speaker": "Clara",
            "voice": "female_uk",
            "text": "Hello Mr. Owen, this is Clara from Oakfield Pharmacy with instructions for your new pain tablets."
          },
          {
            "qId": "d20261226-a2-2-q5",
            "speaker": "Clara",
            "voice": "female_uk",
            "text": "Take two tablets each day right after meals, and do not take more than four in total."
          },
          {
            "qId": "d20261226-a2-2-q6",
            "speaker": "Clara",
            "voice": "female_uk",
            "text": "If you have questions for the nurse line, call our main number and press extension three zero nine."
          },
          {
            "qId": "d20261226-a2-2-q7",
            "speaker": "Clara",
            "voice": "female_uk",
            "text": "People often leave bottles in the bathroom, yet it gets too steamy there, so keep yours in a cool cupboard in the kitchen instead."
          },
          {
            "qId": "d20261226-a2-2-q8",
            "speaker": "Clara",
            "voice": "female_uk",
            "text": "Oh, and please do not swallow these tablets with orange juice. Plain water works best."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-2-q5",
            "num": 5,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Daily dose: take ______ tablets each day after meals",
            "answer": "2",
            "accept": [
              "2",
              "two"
            ],
            "hint": "Một số lượng viên thuốc (chỉ cần điền chữ số)",
            "evidence": "Take two tablets each day right after meals",
            "whyWrong": "Dễ ghi nhầm thành '4' vì bốn viên là mức tối đa không được vượt quá chứ không phải liều chuẩn mỗi ngày.",
            "fixTip": "Nghe sát sau động từ mệnh lệnh 'Take...' để lấy đúng liều lượng tiêu chuẩn.",
            "vocabTags": [
              "tablets",
              "after meals",
              "daily dose"
            ]
          },
          {
            "id": "d20261226-a2-2-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Nurse line phone extension: ______",
            "answer": "309",
            "accept": [
              "309",
              "three zero nine",
              "three oh nine"
            ],
            "hint": "Số máy lẻ gồm 3 chữ số",
            "evidence": "press extension three zero nine",
            "whyWrong": "Dễ bỏ sót chữ số '0' ở giữa hoặc nghe nhầm thành '390'.",
            "fixTip": "Chú ý nhịp đọc từng con số riêng lẻ: three (3) – zero (0) – nine (9).",
            "vocabTags": [
              "nurse line",
              "extension",
              "press"
            ]
          },
          {
            "id": "d20261226-a2-2-q7",
            "num": 7,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Storage place: keep in a cool ______",
            "answer": "cupboard",
            "accept": [
              "cupboard",
              "kitchen cupboard"
            ],
            "hint": "Tên một món đồ nội thất cất đồ trong bếp (1 từ)",
            "evidence": "keep yours in a cool cupboard in the kitchen instead",
            "whyWrong": "Đừng điền 'bathroom' vì đó là nơi người ta hay để sai do hơi nước nóng ẩm.",
            "fixTip": "Lọc bỏ nơi bị chê ('gets too steamy') và nghe danh từ ngay sau 'keep yours in a cool...'.",
            "vocabTags": [
              "steamy",
              "cool cupboard",
              "storage"
            ]
          },
          {
            "id": "d20261226-a2-2-q8",
            "num": 8,
            "type": "gap",
            "skill": "negation",
            "prompt": "Do NOT take tablets with ______ juice",
            "answer": "orange",
            "accept": [
              "orange",
              "orange juice"
            ],
            "hint": "Tên một loại trái cây phổ biến (1 từ)",
            "evidence": "do not swallow these tablets with orange juice",
            "whyWrong": "Đừng điền 'water' vì nước lọc chính là loại đồ uống được khuyên dùng.",
            "fixTip": "Gắn chặt câu cấm 'do not swallow ... with' với từ chỉ vị nước ép đứng trước 'juice'.",
            "vocabTags": [
              "swallow",
              "orange juice",
              "plain water"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Maya's Annual Dental Check-up",
        "instructions": "Nghe cuộc nói chuyện giữa sinh viên Maya và nha sĩ Dr. Owen rồi chọn đáp án đúng (A, B hoặc C).",
        "script": [
          {
            "qId": "d20261226-a2-2-q9",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "Thanks for fitting me in, Dr. Owen. I wanted to check my teeth and ask for advice on mouthwash from the pharmacy."
          },
          {
            "qId": "d20261226-a2-2-q9",
            "speaker": "Dr. Owen",
            "voice": "male_uk",
            "text": "Always glad to help, Maya! Let's take a good look at your teeth and talk through your daily routine."
          },
          {
            "qId": "d20261226-a2-2-q10",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "Wait, how often should I really swap my manual toothbrush? I keep forgetting."
          },
          {
            "qId": "d20261226-a2-2-q10",
            "speaker": "Dr. Owen",
            "voice": "male_uk",
            "text": "Good rule of thumb: swap it for a fresh one once a season, around every twelve weeks, before the bristles wear out."
          },
          {
            "qId": "d20261226-a2-2-q11",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "To be honest, I ate far too much chocolate during exams and my back tooth felt strange yesterday, so I was bracing for bad news."
          },
          {
            "qId": "d20261226-a2-2-q11",
            "speaker": "Dr. Owen",
            "voice": "male_uk",
            "text": "Take a deep breath! Let me finish checking that back corner with the small mirror."
          },
          {
            "qId": "d20261226-a2-2-q12",
            "speaker": "Dr. Owen",
            "voice": "male_uk",
            "text": "Honestly, your gums look healthy and there is no sign of serious damage. Just keep brushing twice daily and ease back slightly on sugary snacks."
          },
          {
            "qId": "d20261226-a2-2-q12",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "Oh, what a relief! I will definitely pick up fewer chocolate bars next week."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-2-q9",
            "num": 9,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What are Maya and Dr. Owen mainly discussing?",
            "options": [
              "Picking up new glasses at the optician",
              "Booking a summer beach holiday",
              "Caring for teeth and choosing pharmacy products"
            ],
            "answer": 2,
            "evidence": "check my teeth and ask for advice on mouthwash from the pharmacy",
            "whyWrong": {
              "0": "Cuộc trò chuyện diễn ra tại phòng khám nha khoa, không phải cửa hàng kính mắt.",
              "1": "Hai người không hề nhắc tới kỳ nghỉ ở biển."
            },
            "fixTip": "Nghe lời mở đầu nêu rõ hai mục tiêu của buổi hẹn: khám răng và hỏi về nước súc miệng.",
            "vocabTags": [
              "mouthwash",
              "pharmacy",
              "daily routine"
            ]
          },
          {
            "id": "d20261226-a2-2-q10",
            "num": 10,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How often does Dr. Owen advise changing a toothbrush?",
            "options": [
              "Every three months",
              "Twice a year",
              "Every two weeks"
            ],
            "answer": 0,
            "evidence": "once a season, around every twelve weeks",
            "whyWrong": {
              "1": "Một năm có 4 mùa chứ không phải 2 lần một năm (6 tháng).",
              "2": "12 tuần tương đương khoảng 3 tháng chứ không phải 2 tuần."
            },
            "fixTip": "Quy đổi nhanh mốc thời gian: 'once a season' / 'twelve weeks' ≈ 'every three months'.",
            "vocabTags": [
              "toothbrush",
              "once a season",
              "twelve weeks"
            ]
          },
          {
            "id": "d20261226-a2-2-q11",
            "num": 11,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why does Maya feel nervous before the check-up?",
            "options": [
              "She lost her prescription paper on the bus",
              "She fears eating sweets damaged her tooth",
              "She thinks she went to the wrong clinic"
            ],
            "answer": 1,
            "evidence": "ate far too much chocolate during exams and my back tooth felt strange yesterday, so I was bracing for bad news",
            "whyWrong": {
              "0": "Maya không nhắc tới chuyện làm mất đơn thuốc.",
              "2": "Cô ấy vào đúng phòng khám và đang ngồi trước mặt Dr. Owen."
            },
            "fixTip": "Để ý cụm 'bracing for bad news' (chuẩn bị tinh thần nghe tin xấu) để suy ra nỗi lo lắng.",
            "vocabTags": [
              "back tooth",
              "bracing for",
              "bad news"
            ]
          },
          {
            "id": "d20261226-a2-2-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Dr. Owen's overall view of Maya's dental health?",
            "options": [
              "She needs urgent treatment immediately",
              "She should stop using mouthwash completely",
              "She is doing a good job overall"
            ],
            "answer": 2,
            "evidence": "your gums look healthy and there is no sign of serious damage",
            "whyWrong": {
              "0": "Bác sĩ khẳng định không có dấu hiệu tổn thương nghiêm trọng nào cần điều trị gấp.",
              "1": "Dr. Owen chỉ khuyên giảm nhẹ đồ ngọt chứ không cấm dùng nước súc miệng."
            },
            "fixTip": "Gom các từ tích cực 'healthy', 'no sign of serious damage' và lời thở phào của Maya để chọn ý đúng.",
            "vocabTags": [
              "gums",
              "serious damage",
              "sugary snacks"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "d20261226-b1-1",
    "level": "B1",
    "index": 101,
    "free": false,
    "dailyDate": "2026-12-26",
    "title": "Community Book Swap & Night Market Stall",
    "topic": "Community & Culture",
    "durationMin": 12,
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Community Event Dialogues",
        "instructions": "Listen to four short dialogues about a community book swap and night market. For each question, choose the best answer (A, B or C).",
        "script": [
          {
            "qId": "d20261226-b1-1-q1",
            "speaker": "Tessa",
            "voice": "female_us",
            "text": "Hey Farid, are we still setting up the book swap tables in the town hall courtyard on Friday night?"
          },
          {
            "qId": "d20261226-b1-1-q1",
            "speaker": "Farid",
            "voice": "male_uk",
            "text": "Not anymore. The courtyard is being repainted, and the library basement smelled way too damp when I checked yesterday."
          },
          {
            "qId": "d20261226-b1-1-q1",
            "speaker": "Tessa",
            "voice": "female_us",
            "text": "Oh dear, where did the committee move us to?"
          },
          {
            "qId": "d20261226-b1-1-q1",
            "speaker": "Farid",
            "voice": "male_uk",
            "text": "Thankfully, they gave us space under the covered arcade right beside the fountain."
          },
          {
            "qId": "d20261226-b1-1-q2",
            "speaker": "Ingrid",
            "voice": "female_au",
            "text": "Marcus, a neighbour offered us two crates of old university textbooks for the swap. Shall I put them out?"
          },
          {
            "qId": "d20261226-b1-1-q2",
            "speaker": "Marcus",
            "voice": "male_us",
            "text": "I would politely say no this time. It is not against the committee rules, and I actually have spare shelves at home for storage."
          },
          {
            "qId": "d20261226-b1-1-q2",
            "speaker": "Ingrid",
            "voice": "female_au",
            "text": "Oh really? So why leave them out?"
          },
          {
            "qId": "d20261226-b1-1-q2",
            "speaker": "Marcus",
            "voice": "male_us",
            "text": "Last autumn, two huge boxes of textbooks sat completely untouched all evening."
          },
          {
            "qId": "d20261226-b1-1-q3",
            "speaker": "Elena",
            "voice": "female_uk",
            "text": "Should I stick two-pound price tags on every paperback before Friday?"
          },
          {
            "qId": "d20261226-b1-1-q3",
            "speaker": "Josh",
            "voice": "male_au",
            "text": "Honestly, let's skip fixed prices and put out a charity tin instead. Shoppers can pay whatever they feel like dropping in."
          },
          {
            "qId": "d20261226-b1-1-q3",
            "speaker": "Elena",
            "voice": "female_uk",
            "text": "That sounds far warmer—and saves me an hour with sticky labels!"
          },
          {
            "qId": "d20261226-b1-1-q4",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "How can we make our night market stall feel more inviting after dark?"
          },
          {
            "qId": "d20261226-b1-1-q4",
            "speaker": "Sam",
            "voice": "male_uk",
            "text": "What if we hang warm string lights and ask the local acoustic duo to play quietly next to the book table?"
          },
          {
            "qId": "d20261226-b1-1-q4",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Perfect! People will love browsing novels with gentle guitar music around them."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Where will the book swap tables be placed on Friday?",
            "options": [
              "In the library basement",
              "In the town hall courtyard",
              "Under the arcade by the fountain"
            ],
            "answer": 2,
            "evidence": "they gave us space under the covered arcade right beside the fountain",
            "whyWrong": {
              "0": "Tầng hầm thư viện bị loại vì quá ẩm ướt.",
              "1": "Khoảng sân tòa thị chính là chỗ cũ nhưng đang phải sơn lại."
            },
            "fixTip": "Loại bỏ hai địa điểm có vấn đề ('being repainted', 'too damp') để chọn địa điểm chốt cuối cùng.",
            "vocabTags": [
              "courtyard",
              "repainted",
              "covered arcade",
              "fountain"
            ]
          },
          {
            "id": "d20261226-b1-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why does Marcus decline the old university textbooks?",
            "options": [
              "Visitors ignored them at previous swaps",
              "The event rules ban educational books",
              "He lacks storage space in his house"
            ],
            "answer": 0,
            "evidence": "two huge boxes of textbooks sat completely untouched all evening",
            "whyWrong": {
              "1": "Marcus nói rõ điều này không vi phạm quy định của ban tổ chức.",
              "2": "Cậu ấy thực ra còn nhiều kệ trống ở nhà để cất đồ."
            },
            "fixTip": "Để ý hai phủ định 'not against the committee rules' và chi tiết có kệ trống để tránh rơi vào bẫy.",
            "vocabTags": [
              "crates",
              "committee rules",
              "untouched",
              "spare shelves"
            ]
          },
          {
            "id": "d20261226-b1-1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Josh suggest about pricing at the stall?",
            "options": [
              "Put a two-pound sticker on every book",
              "Let shoppers choose how much to donate",
              "Accept bank card payments only"
            ],
            "answer": 1,
            "evidence": "Shoppers can pay whatever they feel like dropping in",
            "whyWrong": {
              "0": "Đó là ý tưởng ban đầu của Elena nhưng Josh khuyên nên bỏ giá cố định.",
              "2": "Không hề có đề xuất chỉ nhận thanh toán thẻ ngân hàng."
            },
            "fixTip": "Đối chiếu cụm 'charity tin' và 'pay whatever they feel like dropping in' với ý tự chọn mức quyên góp.",
            "vocabTags": [
              "price tags",
              "charity tin",
              "fixed prices"
            ]
          },
          {
            "id": "d20261226-b1-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What are Priya and Sam mainly talking about?",
            "options": [
              "Making their night market stall feel welcoming",
              "Cancelling the market because of bad weather",
              "Charging extra rent to local musicians"
            ],
            "answer": 0,
            "evidence": "How can we make our night market stall feel more inviting after dark?",
            "whyWrong": {
              "1": "Hai bạn không hề bàn về chuyện thời tiết xấu hay hủy sự kiện.",
              "2": "Họ muốn mời nhóm nhạc địa phương chơi miễn phí để tạo không khí, không phải thu tiền thuê."
            },
            "fixTip": "Nghe câu hỏi mở đầu của Priya để bắt đúng từ khóa 'inviting' đồng nghĩa 'welcoming'.",
            "vocabTags": [
              "inviting",
              "string lights",
              "acoustic duo"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Volunteer Briefing Recording",
        "instructions": "Listen to Claire briefing night market volunteers and complete each note with ONE word or number.",
        "formTitle": "Riverside Night Market & Book Swap — Volunteer Brief",
        "script": [
          {
            "qId": "d20261226-b1-1-q5",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Hi volunteers, Claire here with quick logistics for Friday's Riverside Night Market and Book Swap."
          },
          {
            "qId": "d20261226-b1-1-q5",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Gates open to shoppers at six, so please roll up at four thirty to unpack all boxes comfortably beforehand."
          },
          {
            "qId": "d20261226-b1-1-q6",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "We first asked drivers to bring ten boxes each, though that weighed cars down, so each car can carry a maximum of six wooden crates."
          },
          {
            "qId": "d20261226-b1-1-q7",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Because our stall sits tucked beneath an open-air riverside canopy and the breeze off the water gets chilly after eight, please bring a warm coat and scarf."
          },
          {
            "qId": "d20261226-b1-1-q8",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "We originally promised leftover novels to the hospital ward, yet their shelves are packed right now, so every spare book is heading to the local youth shelter instead."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-1-q5",
            "num": 5,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Volunteer arrival time: ______ p.m.",
            "answer": "4:30",
            "accept": [
              "4:30",
              "4.30",
              "four thirty",
              "half past four",
              "4:30 pm",
              "4:30pm"
            ],
            "hint": "A time in the late afternoon (e.g. 5:15)",
            "evidence": "please roll up at four thirty to unpack all boxes comfortably beforehand",
            "whyWrong": "Dễ ghi nhầm thành '6:00' vì sáu giờ là lúc mở cổng cho khách, không phải giờ tình nguyện viên có mặt.",
            "fixTip": "Nghe kỹ cụm động từ 'roll up at' (tới nơi lúc) để tách giờ dọn hàng khỏi giờ đón khách.",
            "vocabTags": [
              "roll up",
              "unpack",
              "beforehand"
            ]
          },
          {
            "id": "d20261226-b1-1-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Maximum wooden crates per car: ______",
            "answer": "6",
            "accept": [
              "6",
              "six"
            ],
            "hint": "A single number",
            "evidence": "each car can carry a maximum of six wooden crates",
            "whyWrong": "Đừng điền '10' vì số lượng đó đã được giảm xuống do làm xe bị quá nặng.",
            "fixTip": "Chú ý thông tin thay đổi sau liên từ 'though' và cụm 'a maximum of'.",
            "vocabTags": [
              "maximum",
              "weighed down",
              "wooden crates"
            ]
          },
          {
            "id": "d20261226-b1-1-q7",
            "num": 7,
            "type": "gap",
            "skill": "inference",
            "prompt": "Bring warm clothes because the stall is ______",
            "answer": "outside",
            "accept": [
              "outside",
              "outdoors",
              "open-air",
              "open air"
            ],
            "hint": "Một từ chỉ không gian ngoài trời",
            "evidence": "tucked beneath an open-air riverside canopy and the breeze off the water gets chilly after eight",
            "whyWrong": "Dễ chép lại từ 'riverside' hoặc 'chilly' khiến câu thiếu ý chính về việc gian hàng không có tường kín.",
            "fixTip": "Kết hợp 'open-air canopy' (mái che thoáng khí) và 'breeze off the water' để suy ra địa điểm nằm ngoài trời.",
            "vocabTags": [
              "open-air",
              "canopy",
              "chilly breeze"
            ]
          },
          {
            "id": "d20261226-b1-1-q8",
            "num": 8,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Leftover books go to the local ______ shelter",
            "answer": "youth",
            "accept": [
              "youth",
              "Youth"
            ],
            "hint": "One word naming who uses the shelter",
            "evidence": "every spare book is heading to the local youth shelter instead",
            "whyWrong": "Đừng điền 'hospital' vì khoa bệnh viện hiện đã hết chỗ chứa sách.",
            "fixTip": "Theo dõi cụm chuyển hướng 'yet their shelves are packed ... instead' để bắt đúng nơi nhận sách mới.",
            "vocabTags": [
              "leftover",
              "spare book",
              "youth shelter"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Radio Interview with Organiser Mei",
        "instructions": "Listen to a radio interview about a neighbourhood book swap and night market. For each question, choose the best answer (A, B or C).",
        "script": [
          {
            "qId": "d20261226-b1-1-q9",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "Today on City Voice I am joined by Mei, who turned a tiny street book swap into our district's busiest Friday night market."
          },
          {
            "qId": "d20261226-b1-1-q9",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "Hello Daniel! It honestly started with two folding tables and a thermos of tea four years ago."
          },
          {
            "qId": "d20261226-b1-1-q10",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "Moving to Friday nights must have brought fresh headaches. What was hardest?"
          },
          {
            "qId": "d20261226-b1-1-q10",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "Finding enough volunteers took effort and lighting the pathways took weeks, yet we have never struggled to attract families with young kids—they turn up straight after dinner."
          },
          {
            "qId": "d20261226-b1-1-q11",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "Why do you think sharing paperbacks creates stronger neighbourhoods than simply shopping online?"
          },
          {
            "qId": "d20261226-b1-1-q11",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "Once someone spots a paperback they adored, they inevitably strike up a chat with a total stranger about the ending."
          },
          {
            "qId": "d20261226-b1-1-q12",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "Any plans to turn this into a massive city-wide festival next year?"
          },
          {
            "qId": "d20261226-b1-1-q12",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "If we hand it over to big event agencies, it loses its homemade charm. I would much rather see neighbours start tiny swaps on different streets."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-1-q9",
            "num": 9,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the main focus of Daniel's interview with Mei?",
            "options": [
              "Why printed novels are disappearing from shops",
              "How a small book swap grew into a lively night market",
              "How to finance a commercial bookstore chain"
            ],
            "answer": 1,
            "evidence": "turned a tiny street book swap into our district's busiest Friday night market",
            "whyWrong": {
              "0": "Cuộc phỏng vấn không tranh luận rằng sách in đang biến mất.",
              "2": "Mei tổ chức trao đổi sách cộng đồng chứ không lập chuỗi nhà sách thương mại."
            },
            "fixTip": "Nghe phần giới thiệu nhân vật của người dẫn để tóm gọn hành trình chính được kể.",
            "vocabTags": [
              "folding tables",
              "district",
              "night market"
            ]
          },
          {
            "id": "d20261226-b1-1-q10",
            "num": 10,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which issue has NOT been difficult for Mei on Friday nights?",
            "options": [
              "Recruiting enough willing helpers",
              "Getting adequate lighting on footpaths",
              "Attracting families with young children"
            ],
            "answer": 2,
            "evidence": "we have never struggled to attract families with young kids",
            "whyWrong": {
              "0": "Việc tìm đủ tình nguyện viên thực sự tốn nhiều công sức.",
              "1": "Lắp đèn chiếu sáng dọc lối đi cũng mất vài tuần mới xong."
            },
            "fixTip": "Bắt cụm phủ định mạnh 'never struggled to' để chọn đúng yếu tố không hề gây khó khăn.",
            "vocabTags": [
              "pathways",
              "struggled",
              "turn up"
            ]
          },
          {
            "id": "d20261226-b1-1-q11",
            "num": 11,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Mei believe book swaps strengthen neighbourhoods?",
            "options": [
              "Readers naturally start conversations about stories",
              "Locals earn big profits selling rare books",
              "Visitors prefer reading quietly on their own"
            ],
            "answer": 0,
            "evidence": "they inevitably strike up a chat with a total stranger about the ending",
            "whyWrong": {
              "1": "Sự kiện tập trung vào trao đổi và quyên góp chứ không nhắm tới lợi nhuận lớn.",
              "2": "Trái lại, Mei nhấn mạnh việc mọi người bắt chuyện trực tiếp với người lạ."
            },
            "fixTip": "Hiểu thành ngữ 'strike up a chat' đồng nghĩa với 'start a conversation' (bắt đầu trò chuyện).",
            "vocabTags": [
              "adored",
              "inevitably",
              "strike up a chat"
            ]
          },
          {
            "id": "d20261226-b1-1-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Mei's attitude toward expanding the event?",
            "options": [
              "She wants big agencies to triple its size",
              "She prefers small, community-run gatherings",
              "She intends to shut the swap down soon"
            ],
            "answer": 1,
            "evidence": "If we hand it over to big event agencies, it loses its homemade charm",
            "whyWrong": {
              "0": "Mei lo ngại giao cho công ty lớn sẽ đánh mất nét thân thiện tự nhiên.",
              "2": "Cô ấy muốn nhân rộng mô hình nhỏ ở nhiều con phố chứ không hề định đóng cửa."
            },
            "fixTip": "Dựa vào cụm 'homemade charm' và 'start tiny swaps' để suy ra mong muốn giữ quy mô gần gũi.",
            "vocabTags": [
              "event agencies",
              "homemade charm",
              "neighbours"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "d20261226-b1-2",
    "level": "B1",
    "index": 102,
    "free": false,
    "dailyDate": "2026-12-26",
    "title": "Photography Workshop & Outdoor Exhibition",
    "topic": "Arts & Learning",
    "durationMin": 13,
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Photography Workshop Dialogues",
        "instructions": "Listen to four short dialogues about a photography workshop and outdoor exhibition. For each question, choose the best answer (A, B or C).",
        "script": [
          {
            "qId": "d20261226-b1-2-q1",
            "speaker": "Lucas",
            "voice": "male_uk",
            "text": "Maya, should I drag my heavy tripod and flash lamps to tomorrow's portrait session?"
          },
          {
            "qId": "d20261226-b1-2-q1",
            "speaker": "Maya",
            "voice": "female_uk",
            "text": "Forget the bulky studio kit—just pack the smallest lens you own and rely on daylight by the window."
          },
          {
            "qId": "d20261226-b1-2-q1",
            "speaker": "Lucas",
            "voice": "male_uk",
            "text": "What a relief! My shoulders will definitely thank you."
          },
          {
            "qId": "d20261226-b1-2-q2",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "Ms. Carter, are we printing the park exhibition photos on glossy poster paper so the colours pop?"
          },
          {
            "qId": "d20261226-b1-2-q2",
            "speaker": "Ms. Carter",
            "voice": "female_us",
            "text": "We tested glossy sheets outside and the glare from the sun ruined them. Stretched canvas costs too much, so I ordered matte weatherproof paper instead."
          },
          {
            "qId": "d20261226-b1-2-q2",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "Smart choice—people will actually be able to see every detail at noon!"
          },
          {
            "qId": "d20261226-b1-2-q3",
            "speaker": "Rosa",
            "voice": "female_au",
            "text": "Have you read the feedback cards from Saturday's landscape photography walk, Owen?"
          },
          {
            "qId": "d20261226-b1-2-q3",
            "speaker": "Owen",
            "voice": "male_us",
            "text": "Yes, nearly everyone loved the coastal views and small-group coaching, though a few requested an extra fifteen-minute break."
          },
          {
            "qId": "d20261226-b1-2-q3",
            "speaker": "Rosa",
            "voice": "female_au",
            "text": "Easy fix for next month's workshop schedule!"
          },
          {
            "qId": "d20261226-b1-2-q4",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "Tom, can I submit a photo to the outdoor exhibition if I only own an ordinary smartphone?"
          },
          {
            "qId": "d20261226-b1-2-q4",
            "speaker": "Tom",
            "voice": "male_uk",
            "text": "Of course! Prints must match the forty-by-fifty frame and be shot within the last year, yet you definitely do not need an expensive professional camera."
          },
          {
            "qId": "d20261226-b1-2-q4",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "Awesome, I will pick out my favourite bridge photo tonight."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Maya advise Lucas to do for the portrait session?",
            "options": [
              "Rent studio lighting from the college",
              "Carry several heavy tripods indoors",
              "Bring minimal gear and use natural light"
            ],
            "answer": 2,
            "evidence": "just pack the smallest lens you own and rely on daylight by the window",
            "whyWrong": {
              "0": "Maya bảo bỏ qua bộ đèn studio cồng kềnh chứ không khuyên thuê thêm.",
              "1": "Cô ấy khuyên không mang chân máy nặng mà chỉ mang ống kính nhỏ nhất."
            },
            "fixTip": "Nối 'smallest lens' với 'minimal gear' và 'daylight by the window' với 'natural light'.",
            "vocabTags": [
              "bulky",
              "portrait session",
              "daylight"
            ]
          },
          {
            "id": "d20261226-b1-2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which material will be used to print the outdoor photos?",
            "options": [
              "Matte weatherproof paper",
              "Glossy poster paper",
              "Stretched cotton canvas"
            ],
            "answer": 0,
            "evidence": "I ordered matte weatherproof paper instead",
            "whyWrong": {
              "1": "Giấy bóng bị chói nắng ngoài trời làm hỏng trải nghiệm xem ảnh.",
              "2": "Vải canvas căng khung bị loại vì chi phí quá đắt."
            },
            "fixTip": "Ghi chú nhanh lý do bị loại của hai chất liệu đầu để chắc chắn nghe ra lựa chọn sau từ 'instead'.",
            "vocabTags": [
              "glossy",
              "glare",
              "matte weatherproof"
            ]
          },
          {
            "id": "d20261226-b1-2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What are Rosa and Owen mainly discussing?",
            "options": [
              "Buying a faster laptop for editing videos",
              "Reviewing feedback from a photography walk",
              "Booking train tickets for a beach holiday"
            ],
            "answer": 1,
            "evidence": "Have you read the feedback cards from Saturday's landscape photography walk",
            "whyWrong": {
              "0": "Hai người không nhắc tới máy tính hay chỉnh sửa video.",
              "2": "Từ 'coastal views' chỉ miêu tả cảnh trong buổi thực hành chụp ảnh, không phải đặt vé đi nghỉ."
            },
            "fixTip": "Chú ý cụm 'feedback cards' ở câu mở đầu để xác định đúng trọng tâm đánh giá buổi học.",
            "vocabTags": [
              "feedback cards",
              "coastal views",
              "coaching"
            ]
          },
          {
            "id": "d20261226-b1-2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What is NOT required to enter the outdoor exhibition?",
            "options": [
              "Fitting a forty-by-fifty frame",
              "Taking the photo within the past year",
              "Using an expensive professional camera"
            ],
            "answer": 2,
            "evidence": "you definitely do not need an expensive professional camera",
            "whyWrong": {
              "0": "Quy định bắt buộc bản in phải vừa khung bốn mươi nhân năm mươi.",
              "1": "Ảnh dự thi bắt buộc phải được chụp trong vòng một năm trở lại đây."
            },
            "fixTip": "Phân biệt hai điều kiện bắt buộc sau 'must' và điều không bắt buộc sau 'do not need'.",
            "vocabTags": [
              "submit",
              "within the last year",
              "professional camera"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Curator Martin's Briefing",
        "instructions": "Listen to curator Martin giving details about the autumn workshop and exhibition. Complete each note with ONE word or number.",
        "formTitle": "Autumn Photography Workshop & Park Exhibition",
        "script": [
          {
            "qId": "d20261226-b1-2-q5",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Welcome everyone! This is Martin with final details for our autumn photography workshop and park exhibition."
          },
          {
            "qId": "d20261226-b1-2-q5",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Twenty people applied this term, yet we capped the group at twelve participants so everyone gets proper one-to-one coaching."
          },
          {
            "qId": "d20261226-b1-2-q6",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Please upload your final edited images by the nineteenth of October at midnight so our printer has time to finish."
          },
          {
            "qId": "d20261226-b1-2-q7",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "The main community centre is booked for yoga that day, so if it pours with rain we will move inside the botanical garden's glass hall instead."
          },
          {
            "qId": "d20261226-b1-2-q8",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Finally, do not worry if you have never switched off auto mode before; every lesson starts right from holding the camera and learning basic shutter speed."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-2-q5",
            "num": 5,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Maximum class size: ______ participants",
            "answer": "12",
            "accept": [
              "12",
              "twelve"
            ],
            "hint": "A single number",
            "evidence": "we capped the group at twelve participants",
            "whyWrong": "Dễ điền nhầm '20' vì hai mươi là tổng số người đăng ký chứ không phải giới hạn sĩ số lớp.",
            "fixTip": "Để ý động từ 'capped ... at' (giới hạn ở mức) để ghi đúng sĩ số thực tế.",
            "vocabTags": [
              "applied",
              "capped",
              "one-to-one coaching"
            ]
          },
          {
            "id": "d20261226-b1-2-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Upload deadline: ______ October",
            "answer": "19",
            "accept": [
              "19",
              "19th",
              "nineteen",
              "nineteenth"
            ],
            "hint": "A date number in October",
            "evidence": "upload your final edited images by the nineteenth of October at midnight",
            "whyWrong": "Dễ nghe nhầm 'nineteenth' (19) thành 'ninetieth' hoặc ghi nhầm âm đuôi '-th'.",
            "fixTip": "Luyện phân biệt rõ trọng âm số mười chín ('nine-TEENTH') so với số chín mươi.",
            "vocabTags": [
              "deadline",
              "edited images",
              "midnight"
            ]
          },
          {
            "id": "d20261226-b1-2-q7",
            "num": 7,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Rainy-day venue: botanical garden's ______ hall",
            "answer": "glass",
            "accept": [
              "glass",
              "Glass"
            ],
            "hint": "One word describing the hall material",
            "evidence": "we will move inside the botanical garden's glass hall instead",
            "whyWrong": "Đừng điền 'community' vì nhà sinh hoạt cộng đồng đã kín lịch cho lớp yoga.",
            "fixTip": "Nghe phần dự phòng sau mệnh đề 'if it pours with rain' và lấy đúng tính từ trước 'hall'.",
            "vocabTags": [
              "pours with rain",
              "botanical garden",
              "glass hall"
            ]
          },
          {
            "id": "d20261226-b1-2-q8",
            "num": 8,
            "type": "gap",
            "skill": "inference",
            "prompt": "Suitable level: designed mainly for ______",
            "answer": "beginners",
            "accept": [
              "beginners",
              "newcomers",
              "starters",
              "learners"
            ],
            "hint": "Một danh từ số nhiều chỉ người mới bắt đầu",
            "evidence": "do not worry if you have never switched off auto mode before; every lesson starts right from holding the camera",
            "whyWrong": "Dễ chép từ 'auto' hoặc 'shutter' khiến câu sai nghĩa về đối tượng học viên.",
            "fixTip": "Gom gợi ý 'chưa từng tắt chế độ tự động' và 'bắt đầu từ cách cầm máy' để suy ra đối tượng là người mới học.",
            "vocabTags": [
              "auto mode",
              "holding the camera",
              "shutter speed"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Interview with Photographer Julian",
        "instructions": "Listen to a radio interview with photographer Julian about public exhibitions and street workshops. For each question, choose the best answer (A, B or C).",
        "script": [
          {
            "qId": "d20261226-b1-2-q9",
            "speaker": "Nadia",
            "voice": "female_uk",
            "text": "Welcome to Art Around Town! Photographer Julian is here to talk about bringing photography out of galleries and into public parks."
          },
          {
            "qId": "d20261226-b1-2-q9",
            "speaker": "Julian",
            "voice": "male_us",
            "text": "Thanks, Nadia! Hanging large prints along park paths makes art reachable for people who might never step inside a formal museum."
          },
          {
            "qId": "d20261226-b1-2-q10",
            "speaker": "Nadia",
            "voice": "female_uk",
            "text": "People always warn outdoor shows face big headaches. What problems did you actually hit?"
          },
          {
            "qId": "d20261226-b1-2-q10",
            "speaker": "Julian",
            "voice": "male_us",
            "text": "Everyone predicted passers-by would rush past without glancing up, yet that never happened—dozens stopped every hour. Heavy rain soaked one corner on Sunday and strong wind bent a frame, though."
          },
          {
            "qId": "d20261226-b1-2-q11",
            "speaker": "Nadia",
            "voice": "female_uk",
            "text": "Why do you think the morning workshop photos won such warm praise from the judges?"
          },
          {
            "qId": "d20261226-b1-2-q11",
            "speaker": "Julian",
            "voice": "male_us",
            "text": "No tricks or harsh flashes—the judges loved that we waited quietly on street corners until everyday life arranged itself naturally."
          },
          {
            "qId": "d20261226-b1-2-q12",
            "speaker": "Nadia",
            "voice": "female_uk",
            "text": "And where would you like to take next spring's workshop?"
          },
          {
            "qId": "d20261226-b1-2-q12",
            "speaker": "Julian",
            "voice": "male_us",
            "text": "I would love to get out of the classroom altogether and spend weekends photographing real faces in bustling neighbourhood markets—without asking anyone to pose."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-2-q9",
            "num": 9,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the main subject of Nadia's interview with Julian?",
            "options": [
              "Making photography accessible in public outdoor spaces",
              "Selling rare antique film cameras at auctions",
              "Building private darkrooms inside small apartments"
            ],
            "answer": 0,
            "evidence": "bringing photography out of galleries and into public parks",
            "whyWrong": {
              "1": "Julian không hề nói tới việc bán máy ảnh phim cổ.",
              "2": "Chủ đề xoay quanh triển lãm ngoài trời chứ không phải làm phòng tối tại nhà."
            },
            "fixTip": "Nghe phần dẫn nhập của MC để nắm ngay chủ đề đưa nhiếp ảnh ra không gian công cộng.",
            "vocabTags": [
              "galleries",
              "reachable",
              "formal museum"
            ]
          },
          {
            "id": "d20261226-b1-2-q10",
            "num": 10,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which problem did Julian NOT actually experience at the park show?",
            "options": [
              "Rain wetting a corner of one print",
              "Wind bending one of the display frames",
              "Too few visitors stopping to look"
            ],
            "answer": 2,
            "evidence": "Everyone predicted passers-by would rush past without glancing up, yet that never happened",
            "whyWrong": {
              "0": "Thực tế mưa to đã làm ướt một góc ảnh vào Chủ nhật.",
              "1": "Gió mạnh thực sự đã làm cong một chiếc khung trưng bày."
            },
            "fixTip": "Tìm cụm 'yet that never happened' để phân biệt nỗi lo không xảy ra với hai sự cố thực tế.",
            "vocabTags": [
              "passers-by",
              "glancing up",
              "soaked",
              "bent a frame"
            ]
          },
          {
            "id": "d20261226-b1-2-q11",
            "num": 11,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why did the judges praise the morning workshop photos?",
            "options": [
              "They relied on bright artificial flashlights",
              "They patiently captured natural everyday moments",
              "They were heavily edited into dark black and white"
            ],
            "answer": 1,
            "evidence": "waited quietly on street corners until everyday life arranged itself naturally",
            "whyWrong": {
              "0": "Julian nói rõ cả nhóm không dùng đèn flash chói hay thủ thuật màu mè.",
              "2": "Bài nghe không đề cập việc chỉnh ảnh đen trắng."
            },
            "fixTip": "Nối cụm 'waited quietly' với 'patiently' và 'everyday life arranged itself naturally' với 'natural everyday moments'.",
            "vocabTags": [
              "harsh flashes",
              "street corners",
              "naturally"
            ]
          },
          {
            "id": "d20261226-b1-2-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What kind of photography will Julian focus on next spring?",
            "options": [
              "Candid portraits of people in lively street markets",
              "Online video editing lessons from a studio desk",
              "Empty landscapes filmed inside mountain parks"
            ],
            "answer": 0,
            "evidence": "photographing real faces in bustling neighbourhood markets—without asking anyone to pose",
            "whyWrong": {
              "1": "Julian muốn ra khỏi lớp học hẳn chứ không dạy chỉnh sửa video online.",
              "2": "Cậu ấy nhắc tới 'real faces' (khuôn mặt thật) ở chợ đông vui, không phải phong cảnh vắng người."
            },
            "fixTip": "Hiểu cụm 'real faces ... without asking anyone to pose' chính là mô tả ảnh chân dung đời thường tự nhiên (candid portraits).",
            "vocabTags": [
              "bustling",
              "neighbourhood markets",
              "pose"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "d20261226-b2-1",
    "level": "B2",
    "index": 101,
    "free": false,
    "dailyDate": "2026-12-26",
    "title": "Vertical Farming & Urban Food Resilience",
    "topic": "Environment & Innovation",
    "durationMin": 14,
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Urban Farming Extracts",
        "instructions": "You will hear people talking in four different situations connected with vertical farming and city food supply. For questions 1–4, choose the best answer (A, B, C or D).",
        "script": [
          {
            "qId": "d20261226-b2-1-q1",
            "speaker": "Miriam",
            "voice": "female_uk",
            "text": "I thought the council had approved turning the empty bus depot on Mill Road into a hydroponic basil farm."
          },
          {
            "qId": "d20261226-b2-1-q1",
            "speaker": "Gareth",
            "voice": "male_au",
            "text": "That was the original bid, yes, and everyone got excited because the roof vents were already there. Unfortunately, the electricity substation next door couldn't supply enough load for round-the-clock LED racks."
          },
          {
            "qId": "d20261226-b2-1-q1",
            "speaker": "Miriam",
            "voice": "female_uk",
            "text": "What a shame. So the whole urban-growing grant got handed back?"
          },
          {
            "qId": "d20261226-b2-1-q1",
            "speaker": "Gareth",
            "voice": "male_au",
            "text": "No, they redirected it into a low-tech glasshouse on the college allotment instead. It won't run through January like stacked LEDs would, yet it slashes start-up bills and trains horticulture students at the same time."
          },
          {
            "qId": "d20261226-b2-1-q2",
            "speaker": "Elena",
            "voice": "female_us",
            "text": "Our supermarket chain wants to swap field-grown spinach for locally stacked leaves this autumn. How did your shoppers react when you trialled it?"
          },
          {
            "qId": "d20261226-b2-1-q2",
            "speaker": "Tariq",
            "voice": "male_uk",
            "text": "Honestly, the crunch and shelf life won them over immediately—hardly anyone threw limp bags away after three days. What tripped us up was the price tag once the promotional stickers came off."
          },
          {
            "qId": "d20261226-b2-1-q2",
            "speaker": "Elena",
            "voice": "female_us",
            "text": "Because shoppers expect pesticide-free to mean cheap?"
          },
          {
            "qId": "d20261226-b2-1-q2",
            "speaker": "Tariq",
            "voice": "male_uk",
            "text": "More that they didn't see why a salad grown ten miles away cost more than one trucked across a border. Until utility rates drop, vertical farms still can't match open-field growers on staple greens."
          },
          {
            "qId": "d20261226-b2-1-q3",
            "speaker": "Chloe",
            "voice": "female_au",
            "text": "Your start-up's pitch deck looks gleaming—zero soil, ninety-five percent less water, year-round strawberries. Are investors biting?"
          },
          {
            "qId": "d20261226-b2-1-q3",
            "speaker": "Owen",
            "voice": "male_us",
            "text": "They love the slide about water savings, right up until the question about heating costs in February. Last Tuesday one fund manager spent twenty minutes smiling at my lettuce photos and then quietly asked how we survive if wholesale power doubles again."
          },
          {
            "qId": "d20261226-b2-1-q3",
            "speaker": "Chloe",
            "voice": "female_au",
            "text": "Did you manage to reassure him?"
          },
          {
            "qId": "d20261226-b2-1-q3",
            "speaker": "Owen",
            "voice": "male_us",
            "text": "I walked him through our battery plan, though judging by how quickly he packed his laptop, hype alone doesn't buy patience in this market anymore."
          },
          {
            "qId": "d20261226-b2-1-q4",
            "speaker": "Fiona",
            "voice": "female_uk",
            "text": "When people describe vertical farms as 'insurance against freak weather', do you think that's fair or just marketing spin?"
          },
          {
            "qId": "d20261226-b2-1-q4",
            "speaker": "Dev",
            "voice": "male_us",
            "text": "It's partly fair, provided you're realistic about the menu. Sealing crops indoors keeps late frosts and flooded fields off your supply line for herbs and salads. Just don't expect a warehouse tower to bail out a city running short on wheat or potatoes."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What did the council ultimately fund with the urban-growing grant?",
            "options": [
              "A hydroponic basil unit inside the disused bus depot",
              "A power-grid upgrade for the substation on Mill Road",
              "A simpler glasshouse located on the college allotment",
              "A year-round LED training lab run by private retailers"
            ],
            "answer": 2,
            "evidence": "No, they redirected it into a low-tech glasshouse on the college allotment instead.",
            "whyWrong": {
              "0": "Sai: phương án trồng húng quế thủy canh ở bến xe buýt cũ chỉ là đề xuất ban đầu ('original bid'), không đủ tải điện nên bị gác lại.",
              "1": "Sai: Gareth nói trạm biến áp không cấp đủ điện, nhưng hội đồng không hề chi tiền nâng cấp lưới điện.",
              "3": "Sai: nhà kính mới là loại công nghệ thấp không chạy quanh năm đến tháng Một và do trường cao đẳng đào tạo, không phải siêu thị tư nhân."
            },
            "fixTip": "Nghe kỹ từ chuyển hướng 'No, they redirected it into...' để phân biệt đề xuất ban đầu với quyết định cấp vốn cuối cùng.",
            "vocabTags": [
              "original bid",
              "redirected",
              "low-tech glasshouse",
              "allotment"
            ]
          },
          {
            "id": "d20261226-b2-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "negation",
            "prompt": "According to Tariq, what prevents vertical farms from competing on everyday leafy greens?",
            "options": [
              "Energy expenses stop them undercutting traditional outdoor farms on price",
              "Their produce spoils faster in plastic bags than field crops do",
              "Shoppers dislike the crunchy texture of hydroponic spinach leaves",
              "Supermarket buyers refuse to stock greens grown within ten miles"
            ],
            "answer": 0,
            "evidence": "Until utility rates drop, vertical farms still can't match open-field growers on staple greens.",
            "whyWrong": {
              "1": "Sai: trái ngược với bài nghe; độ giòn và hạn dùng lâu ('shelf life') lại là điểm giúp khách hàng thích sản phẩm ngay.",
              "2": "Sai: khách hàng rất ưng độ giòn ('the crunch... won them over immediately'), không phải chê kết cấu.",
              "3": "Sai: điều khiến khách thắc mắc là giá cao dù trồng gần, không phải siêu thị từ chối nhập hàng nội địa."
            },
            "fixTip": "Bắt cụm phủ định 'still can't match' và liên kết 'utility rates' với 'energy expenses' thay vì sa vào bẫy chất lượng rau.",
            "vocabTags": [
              "shelf life",
              "utility rates",
              "open-field growers",
              "staple greens"
            ]
          },
          {
            "id": "d20261226-b2-1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Owen imply about the fund manager's reaction to his pitch?",
            "options": [
              "The manager promised extra capital once winter trials conclude",
              "The manager wanted to acquire the battery software immediately",
              "The manager felt reassured by the bright strawberry graphics",
              "The manager remained sceptical about the business model's viability"
            ],
            "answer": 3,
            "evidence": "judging by how quickly he packed his laptop, hype alone doesn't buy patience in this market anymore.",
            "whyWrong": {
              "0": "Sai: nhà đầu tư đóng laptop rời đi nhanh chóng chứ không hề hứa rót thêm vốn sau mùa đông.",
              "1": "Sai: kế hoạch pin dự phòng không thuyết phục nổi ông ta; bài không nhắc đến việc mua lại phần mềm.",
              "2": "Sai: nụ cười khi xem ảnh rau xà lách chỉ là vẻ lịch sự trước khi hỏi xoáy vào chi phí điện khi tăng giá."
            },
            "fixTip": "Chú ý chi tiết ngôn ngữ cơ thể 'how quickly he packed his laptop' và nhận xét 'hype alone doesn't buy patience' để suy ra thái độ nghi ngại.",
            "vocabTags": [
              "pitch deck",
              "hype alone",
              "wholesale power",
              "buy patience"
            ]
          },
          {
            "id": "d20261226-b2-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Dev mean when he says indoor farms cannot 'bail out a city running short on wheat or potatoes'?",
            "options": [
              "They require rural subsidies before they can cultivate root vegetables",
              "They cannot replace high-volume staple crops during serious food shortages",
              "They intentionally avoid partnering with municipal emergency kitchens",
              "They waste too much space transporting grain between warehouse floors"
            ],
            "answer": 1,
            "evidence": "Just don't expect a warehouse tower to bail out a city running short on wheat or potatoes.",
            "whyWrong": {
              "0": "Sai: Dev không nhắc đến trợ cấp nông thôn để trồng rau củ lấy rễ.",
              "2": "Sai: không có ý nào nói trang trại đứng từ chối hợp tác với bếp ăn khẩn cấp của thành phố.",
              "3": "Sai: không đề cập chuyện lãng phí diện tích khi vận chuyển ngũ cốc giữa các tầng nhà kho."
            },
            "fixTip": "Hiểu thành ngữ 'bail out' (giải cứu lúc khủng hoảng) để khớp với vai trò giới hạn của nông trại đứng đối với lương thực chủ lực.",
            "vocabTags": [
              "marketing spin",
              "freak weather",
              "bail out",
              "running short on"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Municipal Resilience Briefing",
        "instructions": "You will hear urban agriculture engineer Dr. Kenneth Osei presenting findings from a city food-resilience pilot. For questions 5–8, complete the sentences with a word or short phrase.",
        "formTitle": "Metro Canopy Pilot — Engineering Findings",
        "script": [
          {
            "qId": "d20261226-b2-1-q5",
            "speaker": "Dr. Kenneth Osei",
            "voice": "male_uk",
            "text": "When our team mapped vacant council buildings, we initially shortlisted nineteen warehouses for conversion. Structural surveys eliminated most of them, leaving just seven sites strong enough to bear stacked water trays."
          },
          {
            "qId": "d20261226-b2-1-q6",
            "speaker": "Dr. Kenneth Osei",
            "voice": "male_uk",
            "text": "Water efficiency exceeded our best models. By capturing condensation from dehumidifiers inside the closed loop, total irrigation dropped by ninety-two percent compared with neighbouring market gardens."
          },
          {
            "qId": "d20261226-b2-1-q7",
            "speaker": "Dr. Kenneth Osei",
            "voice": "male_uk",
            "text": "To cut transport emissions even further, our logistics partner eliminated overnight diesel vans and moved morning deliveries onto electric cargo bikes serving hospitals within three kilometres."
          },
          {
            "qId": "d20261226-b2-1-q8",
            "speaker": "Dr. Kenneth Osei",
            "voice": "male_uk",
            "text": "One persistent misconception is that high-tech racks eliminate pests altogether. Although we never spray chemical insecticides indoors, growers still release beneficial ladybirds to keep aphids in check."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-1-q5",
            "num": 5,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "After structural inspections, only ______ council warehouses were approved to hold stacked water trays.",
            "answer": "seven",
            "accept": [
              "seven",
              "7"
            ],
            "hint": "Số lượng nhà kho thực sự đủ điều kiện chịu tải sau khảo sát (không phải số dự kiến ban đầu).",
            "evidence": "Structural surveys eliminated most of them, leaving just seven sites strong enough to bear stacked water trays.",
            "whyWrong": "Dễ ghi nhầm '19' là danh sách rút gọn ban đầu ('initially shortlisted nineteen'), trong khi đáp án đúng sau khảo sát là '7' / 'seven'.",
            "fixTip": "Chờ cụm chốt 'leaving just...' sau bước loại trừ để không mắc bẫy con số đầu tiên được đọc lên.",
            "vocabTags": [
              "shortlisted",
              "structural surveys",
              "water trays"
            ]
          },
          {
            "id": "d20261226-b2-1-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Recycling condensation inside the closed system reduced overall irrigation water use by ______.",
            "answer": "92%",
            "accept": [
              "92%",
              "92 percent",
              "ninety-two percent",
              "ninety two percent"
            ],
            "hint": "Tỷ lệ phần trăm nước tưới tiết kiệm được so với vườn rau truyền thống gần đó.",
            "evidence": "total irrigation dropped by ninety-two percent compared with neighbouring market gardens.",
            "whyWrong": "Cẩn thận nghe nhầm sang 90% hoặc 95% (hay xuất hiện ở phần khác); phải nghe rõ đuôi 'two' trong 'ninety-two percent'.",
            "fixTip": "Đọc kỹ phần trăm kèm đơn vị '%' hoặc 'percent' ngay sau động từ 'dropped by' để ghi trọn thông số.",
            "vocabTags": [
              "condensation",
              "dehumidifiers",
              "closed loop",
              "market gardens"
            ]
          },
          {
            "id": "d20261226-b2-1-q7",
            "num": 7,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Instead of diesel vans, local hospitals now receive fresh produce via ______.",
            "answer": "electric cargo bikes",
            "accept": [
              "electric cargo bikes",
              "cargo bikes"
            ],
            "hint": "Phương tiện giao hàng chạy điện dùng để thay thế xe tải chạy dầu.",
            "evidence": "moved morning deliveries onto electric cargo bikes serving hospitals within three kilometres.",
            "whyWrong": "Dễ chép nhầm 'diesel vans' là phương tiện đã bị loại bỏ hoặc thiếu tính từ 'electric' đứng trước 'cargo bikes'.",
            "fixTip": "Khớp 'Instead of X... via Y' trong đề với 'eliminated X and moved... onto Y' trong bài nghe.",
            "vocabTags": [
              "transport emissions",
              "logistics partner",
              "electric cargo bikes"
            ]
          },
          {
            "id": "d20261226-b2-1-q8",
            "num": 8,
            "type": "gap",
            "skill": "negation",
            "prompt": "Even though indoor growers never apply ______, they still control aphids biologically.",
            "answer": "chemical insecticides",
            "accept": [
              "chemical insecticides",
              "insecticides"
            ],
            "hint": "Loại hóa chất phòng trừ sâu bệnh mà người trồng trong nhà tuyệt đối không phun.",
            "evidence": "Although we never spray chemical insecticides indoors, growers still release beneficial ladybirds to keep aphids in check.",
            "whyWrong": "Dễ điền nhầm 'beneficial ladybirds' (đây là biện pháp sinh học vẫn dùng) hoặc 'aphids' (sâu rệp bị kiểm soát).",
            "fixTip": "Theo dõi mệnh đề phủ định 'Although we never spray...' tương ứng với 'never apply ______' ở đề bài.",
            "vocabTags": [
              "misconception",
              "chemical insecticides",
              "ladybirds",
              "in check"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Extended Interview",
        "instructions": "You will hear an interview with food-systems professor Martin Kowalski about integrating vertical farms into resilient city planning. For questions 9–12, choose the best answer (A, B, C or D).",
        "script": [
          {
            "qId": "d20261226-b2-1-q9",
            "speaker": "Laura Bennett",
            "voice": "female_au",
            "text": "Martin, several high-profile vertical farming ventures went bankrupt recently. Does that prove the entire concept was flawed from the start?"
          },
          {
            "qId": "d20261226-b2-1-q9",
            "speaker": "Prof. Martin Kowalski",
            "voice": "male_uk",
            "text": "Not at all—it proves investors tried to scale software-style ambitions onto biological margins. Growing food inside a warehouse works brilliantly as a specialist supplement, just not as a venture-capital replacement for entire agricultural valleys."
          },
          {
            "qId": "d20261226-b2-1-q10",
            "speaker": "Laura Bennett",
            "voice": "female_au",
            "text": "Cities like Singapore often top rankings for indoor-farm ambition. What single design choice made their better sites stay solvent?"
          },
          {
            "qId": "d20261226-b2-1-q10",
            "speaker": "Prof. Martin Kowalski",
            "voice": "male_uk",
            "text": "Everyone assumes rooftop solar panels did the heavy lifting, and they certainly look good in press photos. In reality, the profitable facilities tucked themselves beside data centres or bakeries and siphoned off waste heat that would otherwise vanish into the sky."
          },
          {
            "qId": "d20261226-b2-1-q11",
            "speaker": "Laura Bennett",
            "voice": "female_au",
            "text": "If you were advising a mid-sized city council tomorrow on food resilience, what overarching principle should guide their spending?"
          },
          {
            "qId": "d20261226-b2-1-q11",
            "speaker": "Prof. Martin Kowalski",
            "voice": "male_uk",
            "text": "Diversify rather than chase a single flagship tower. Combine modest indoor units for perishable herbs with protected regional farmland, robust cold storage, and cooperative buying contracts—resilience comes from overlapping safety nets, never from one showpiece gadget."
          },
          {
            "qId": "d20261226-b2-1-q12",
            "speaker": "Laura Bennett",
            "voice": "female_au",
            "text": "Yet residents often complain that high-tech farms feel disconnected from community gardening. Is that tension solvable?"
          },
          {
            "qId": "d20261226-b2-1-q12",
            "speaker": "Prof. Martin Kowalski",
            "voice": "male_uk",
            "text": "Only if planners stop pretending automation builds civic pride on its own. The sites earning real neighbourhood loyalty hand over a ground-floor bench to school workshops and donate imperfect trays straight to community fridges before anyone starts talking about megawatts."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-1-q9",
            "num": 9,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is Professor Kowalski's overarching view of recent vertical-farming bankruptcies?",
            "options": [
              "They demonstrate that indoor cultivation fails to produce safe food",
              "They reflect unrealistic expansion models rather than a flawed technology",
              "They happened mainly because urban shoppers stopped eating leafy salads",
              "They prove rural valleys will soon vanish as viable growing areas"
            ],
            "answer": 1,
            "evidence": "it proves investors tried to scale software-style ambitions onto biological margins.",
            "whyWrong": {
              "0": "Sai: ông bác bỏ ngay bằng 'Not at all' và gọi nông trại đứng là phần bổ trợ chuyên biệt hiệu quả.",
              "2": "Sai: không hề có ý nói người dân thành phố ngừng ăn rau xà lách.",
              "3": "Sai: ông khẳng định nó không thay thế nổi cả vùng nông nghiệp truyền thống chứ không dự đoán nông thôn biến mất."
            },
            "fixTip": "Tóm ý đối lập 'works brilliantly as a specialist supplement, just not as a venture-capital replacement' để chọn luận điểm chính xác.",
            "vocabTags": [
              "biological margins",
              "specialist supplement",
              "went bankrupt",
              "scale"
            ]
          },
          {
            "id": "d20261226-b2-1-q10",
            "num": 10,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What actually kept the more successful indoor farms financially viable?",
            "options": [
              "Covering every available rooftop with high-capacity solar arrays",
              "Licensing press photography packages to international news outlets",
              "Moving production beneath underground car parks outside city limits",
              "Reusing surplus heat generated by neighbouring industrial facilities"
            ],
            "answer": 3,
            "evidence": "the profitable facilities tucked themselves beside data centres or bakeries and siphoned off waste heat that would otherwise vanish into the sky.",
            "whyWrong": {
              "0": "Sai: pin mặt trời chỉ là suy đoán phổ biến ('Everyone assumes...'), không phải yếu tố quyết định lợi nhuận thực tế.",
              "1": "Sai: ông chỉ nhắc ảnh báo chí để nói pin mặt trời nhìn đẹp trên truyền thông chứ không phải nguồn thu.",
              "2": "Sai: bài không đề cập chuyện đặt nông trại dưới bãi đỗ xe ngầm ngoại thành."
            },
            "fixTip": "Cảnh giác bẫy 'Everyone assumes...' và bám sát phần giải thích thật ngay sau 'In reality,...'.",
            "vocabTags": [
              "stay solvent",
              "did the heavy lifting",
              "siphoned off",
              "waste heat"
            ]
          },
          {
            "id": "d20261226-b2-1-q11",
            "num": 11,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What core planning strategy does Professor Kowalski recommend to mid-sized cities?",
            "options": [
              "Build layered resilience across local farms, cold storage and indoor units",
              "Channel the entire food budget into a single landmark vertical farm",
              "Sell off regional farmland to pay for automated downtown towers",
              "Eliminate perishable herbs from municipal procurement lists altogether"
            ],
            "answer": 0,
            "evidence": "resilience comes from overlapping safety nets, never from one showpiece gadget.",
            "whyWrong": {
              "1": "Sai: trái ngược với lời khuyên; ông phản đối chạy theo một tòa tháp biểu tượng duy nhất ('flagship tower').",
              "2": "Sai: ông khuyên bảo vệ đất nông nghiệp vùng ('protected regional farmland') chứ không bán đi.",
              "3": "Sai: không đề nghị loại bỏ rau thơm dễ hỏng khỏi danh sách mua sắm công."
            },
            "fixTip": "Đọc cụm ẩn dụ chốt hạ 'overlapping safety nets' để nắm đúng thông điệp bao quát cả câu trả lời.",
            "vocabTags": [
              "flagship tower",
              "perishable herbs",
              "cold storage",
              "safety nets"
            ]
          },
          {
            "id": "d20261226-b2-1-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Professor Kowalski imply is essential for residents to accept a high-tech farm?",
            "options": [
              "Publishing transparent weekly electricity reports in every apartment lobby",
              "Replacing school science curricula with compulsory indoor-farming degrees",
              "Letting neighbours see tangible social benefits beyond technical metrics",
              "Forbidding automated machinery from operating after sunset"
            ],
            "answer": 2,
            "evidence": "The sites earning real neighbourhood loyalty hand over a ground-floor bench to school workshops and donate imperfect trays straight to community fridges before anyone starts talking about megawatts.",
            "whyWrong": {
              "0": "Sai: ông đặt việc bàn về 'megawatts' xuống sau lợi ích cộng đồng thực tế, không khuyên dán hóa đơn điện ở sảnh.",
              "1": "Sai: chỉ nhắc các buổi thực hành cho học sinh tại tầng trệt chứ không yêu cầu bằng cấp bắt buộc.",
              "3": "Sai: bài không đề cập cấm máy tự động chạy sau khi mặt trời lặn."
            },
            "fixTip": "Rút ra điểm chung của hai hành động 'school workshops' và 'community fridges' để hiểu hàm ý gắn kết xã hội trước thông số kỹ thuật.",
            "vocabTags": [
              "civic pride",
              "neighbourhood loyalty",
              "imperfect trays",
              "community fridges"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "d20261226-b2-2",
    "level": "B2",
    "index": 102,
    "free": false,
    "dailyDate": "2026-12-26",
    "title": "Podcast Boom & Attention Economics",
    "topic": "Media & Society",
    "durationMin": 15,
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Audio Industry Extracts",
        "instructions": "You will hear people talking in four different situations related to podcasting and digital attention. For questions 1–4, choose the best answer (A, B, C or D).",
        "script": [
          {
            "qId": "d20261226-b2-2-q1",
            "speaker": "Sophie",
            "voice": "female_uk",
            "text": "Everyone predicts video podcasts will kill audio-only shows within two years, don't they?"
          },
          {
            "qId": "d20261226-b2-2-q1",
            "speaker": "Dan",
            "voice": "male_us",
            "text": "I'm not convinced. Studios film episodes mostly so clip editors can chase algorithmic reach on social feeds. When you're washing dishes or catching the seven-thirty train, nobody wants to stare at two hosts nodding over microphones."
          },
          {
            "qId": "d20261226-b2-2-q2",
            "speaker": "Amara",
            "voice": "female_us",
            "text": "Did your sponsor renew for season three of the history show?"
          },
          {
            "qId": "d20261226-b2-2-q2",
            "speaker": "Liam",
            "voice": "male_au",
            "text": "Almost! We pitched a mid-roll reading slot because that's what brought in our biggest cheque last year. They came back saying completion rates dropped sharply during ads, so they switched to funding a bonus mini-series at the end of the feed instead."
          },
          {
            "qId": "d20261226-b2-2-q3",
            "speaker": "Rachel",
            "voice": "female_au",
            "text": "How are you coping with launching a daily news briefing on top of your editing job?"
          },
          {
            "qId": "d20261226-b2-2-q3",
            "speaker": "Samir",
            "voice": "male_uk",
            "text": "Tougher than the download charts suggested. Our launch week hit twenty thousand streams, yet listeners barely stuck around when episodes stretched past half an hour. It doesn't matter how slick your intro music is if people haven't got the headspace for forty minutes every morning."
          },
          {
            "qId": "d20261226-b2-2-q4",
            "speaker": "Jenna",
            "voice": "female_uk",
            "text": "I notice you've started listening to essays at one-point-five speed whenever we commute."
          },
          {
            "qId": "d20261226-b2-2-q4",
            "speaker": "Pete",
            "voice": "male_us",
            "text": "Guilty as charged. My queue got so absurdly long that finishing episodes started feeling like clearing unread emails. Yesterday I realised I couldn't recall a single book title from a two-hour interview I'd sped through."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is Dan's main argument about filming podcast episodes on video?",
            "options": [
              "Video podcasts exist primarily for social-media discovery rather than everyday listening",
              "Audiences commuting by train now demand high-definition studio visuals",
              "Audio-only shows cannot survive unless hosts hire full film crews",
              "Recording video dramatically lowers microphone editing costs for studios"
            ],
            "answer": 0,
            "evidence": "Studios film episodes mostly so clip editors can chase algorithmic reach on social feeds.",
            "whyWrong": {
              "1": "Sai: ngược lại hoàn toàn; Dan nhấn mạnh khi rửa bát hay đi tàu sáng không ai muốn dán mắt nhìn hai người dẫn.",
              "2": "Sai: Dan nói 'I'm not convinced' khi Sophie bảo video sẽ khai tử podcast thuần âm thanh.",
              "3": "Sai: đoạn thoại không nhắc chuyện quay video làm giảm chi phí chỉnh sửa âm thanh."
            },
            "fixTip": "Nghe câu lý do mở đầu 'Studios film episodes mostly so...' để nắm đúng trọng tâm thay vì bị nhiễu bởi ví dụ đi tàu.",
            "vocabTags": [
              "algorithmic reach",
              "social feeds",
              "audio-only",
              "clip editors"
            ]
          },
          {
            "id": "d20261226-b2-2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "How did the sponsor decide to back season three of Liam's history show?",
            "options": [
              "By paying double for the mid-roll slot that worked last year",
              "By dropping the podcast entirely after checking completion data",
              "By underwriting a short extra series attached to the feed",
              "By placing banner ads inside an unrelated news newsletter"
            ],
            "answer": 2,
            "evidence": "they switched to funding a bonus mini-series at the end of the feed instead.",
            "whyWrong": {
              "0": "Sai: đọc quảng cáo giữa tập ('mid-roll reading slot') chỉ là thứ Liam đề xuất ban đầu nhưng nhà tài trợ không chọn nữa.",
              "1": "Sai: họ không rút tài trợ hoàn toàn mà chuyển hình thức tài trợ.",
              "3": "Sai: bài không đề cập đến bản tin email hay quảng cáo biểu ngữ."
            },
            "fixTip": "Đợi cụm lật ngược 'they switched to... instead' sau khi người nói nhắc tới hình thức tài trợ năm ngoái.",
            "vocabTags": [
              "mid-roll",
              "completion rates",
              "bonus mini-series",
              "renew"
            ]
          },
          {
            "id": "d20261226-b2-2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why did Samir's daily briefing struggle to keep listeners after launch week?",
            "options": [
              "The show failed to break into the download charts on day one",
              "Better intro music could not offset excessive episode length in busy mornings",
              "Sound quality worsened whenever guests dialled in remotely",
              "Subscribers demanded hourly afternoon updates alongside morning editions"
            ],
            "answer": 1,
            "evidence": "It doesn't matter how slick your intro music is if people haven't got the headspace for forty minutes every morning.",
            "whyWrong": {
              "0": "Sai: tuần đầu đạt 20.000 lượt nghe, tức là mở màn tốt chứ không phải thất bại.",
              "2": "Sai: không hề nhắc đến lỗi âm thanh hay khách mời gọi từ xa.",
              "3": "Sai: người nghe còn thấy bản tin sáng quá dài nên không đòi thêm bản cập nhật mỗi giờ buổi chiều."
            },
            "fixTip": "Chú ý cấu trúc phủ định 'It doesn't matter how...' và 'haven't got the headspace for...' để bắt đúng nguyên nhân mất thính giả.",
            "vocabTags": [
              "stuck around",
              "slick",
              "headspace",
              "download charts"
            ]
          },
          {
            "id": "d20261226-b2-2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Pete seem to recognise about his habit of listening at 1.5x speed?",
            "options": [
              "It improves his memory for literary references during commutes",
              "It helps producers earn higher advertising royalties per episode",
              "It prevents his queue from syncing properly between headphones",
              "It turns leisure listening into a chore that undermines genuine retention"
            ],
            "answer": 3,
            "evidence": "Yesterday I realised I couldn't recall a single book title from a two-hour interview I'd sped through.",
            "whyWrong": {
              "0": "Sai: ngược lại hoàn toàn; anh không nhớ nổi một tên sách nào sau buổi phỏng vấn dài hai tiếng.",
              "1": "Sai: Pete không nhắc gì tới tiền bản quyền quảng cáo của nhà sản xuất.",
              "2": "Sai: không có lỗi kỹ thuật đồng bộ tai nghe nào trong đoạn thoại."
            },
            "fixTip": "Kết hợp phép so sánh 'like clearing unread emails' với việc quên sạch tên sách để nhận ra thái độ tự phê phán của Pete.",
            "vocabTags": [
              "guilty as charged",
              "sped through",
              "recall",
              "queue"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Audience Behaviour Lecture",
        "instructions": "You will hear media economist Dr. Hannah Morales sharing survey results on podcast listening and attention. For questions 5–8, complete the sentences with a word or short phrase.",
        "formTitle": "Attention & Audio — Consumer Survey Notes",
        "script": [
          {
            "qId": "d20261226-b2-2-q5",
            "speaker": "Dr. Hannah Morales",
            "voice": "female_us",
            "text": "Our university lab tracked listening logs rather than relying on self-reported memories. Out of six hundred volunteers initially recruited, four hundred and fifteen kept clean playback histories for the full semester."
          },
          {
            "qId": "d20261226-b2-2-q6",
            "speaker": "Dr. Hannah Morales",
            "voice": "female_us",
            "text": "Listeners also showed a remarkably tight tolerance for opening chatter. Across comedy and science shows alike, nearly half of first-time clicks exited if the host waited longer than ninety seconds before tackling the promised topic."
          },
          {
            "qId": "d20261226-b2-2-q7",
            "speaker": "Dr. Hannah Morales",
            "voice": "female_us",
            "text": "Where programmes did earn fierce loyalty was rarely through flashy celebrity cameos. Instead, regular subscribers cited a sense of calm companionship during repetitive chores as their primary reason for staying tuned."
          },
          {
            "qId": "d20261226-b2-2-q8",
            "speaker": "Dr. Hannah Morales",
            "voice": "female_us",
            "text": "Crucially, paying for ad-free feeds did not automatically stop distraction. Even subscribers on paid tiers reported pausing episodes constantly because they never silenced pop-up alerts on their lock screens."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-2-q5",
            "num": 5,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Complete playback logs were ultimately collected from ______ volunteers across the semester.",
            "answer": "415",
            "accept": [
              "415",
              "four hundred and fifteen",
              "four hundred fifteen"
            ],
            "hint": "Số lượng tình nguyện viên duy trì nhật ký phát đầy đủ (khác con số tuyển ban đầu).",
            "evidence": "Out of six hundred volunteers initially recruited, four hundred and fifteen kept clean playback histories for the full semester.",
            "whyWrong": "Dễ ghi nhầm '600' là tổng số người được tuyển ban đầu ('initially recruited') thay vì số hoàn thành trọn học kỳ ('415').",
            "fixTip": "Tách rõ cụm 'Out of X... Y kept...' để chỉ lấy đúng nhóm dữ liệu sạch cuối cùng.",
            "vocabTags": [
              "playback histories",
              "self-reported",
              "recruited"
            ]
          },
          {
            "id": "d20261226-b2-2-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Nearly half of new listeners left if hosts spent over ______ chatting before the main subject.",
            "answer": "90 seconds",
            "accept": [
              "90 seconds",
              "ninety seconds",
              "90 secs",
              "ninety secs"
            ],
            "hint": "Thời lượng tối đa trước khi người nghe mới thoát khỏi tập podcast.",
            "evidence": "nearly half of first-time clicks exited if the host waited longer than ninety seconds before tackling the promised topic.",
            "whyWrong": "Dễ quên đơn vị 'seconds' hoặc nhầm thành 'ninety minutes' / 'nineteen seconds' do phát âm gần nhau.",
            "fixTip": "Phân biệt rõ trọng âm NINE-ty (90) với nine-TEEN (19) và ghi kèm đơn vị 'seconds'.",
            "vocabTags": [
              "first-time clicks",
              "opening chatter",
              "promised topic"
            ]
          },
          {
            "id": "d20261226-b2-2-q7",
            "num": 7,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Loyal subscribers mainly kept listening for the feeling of ______ while doing routine tasks.",
            "answer": "calm companionship",
            "accept": [
              "calm companionship",
              "companionship"
            ],
            "hint": "Cảm giác đồng hành nhẹ nhàng giúp người nghe gắn bó khi làm việc nhà lặp đi lặp lại.",
            "evidence": "regular subscribers cited a sense of calm companionship during repetitive chores as their primary reason for staying tuned.",
            "whyWrong": "Dễ điền nhầm 'celebrity cameos' (chính là yếu tố ít tạo trung thành) hoặc bỏ sót tính từ 'calm' bổ nghĩa trực tiếp.",
            "fixTip": "Khớp 'repetitive chores' với 'routine tasks' để định vị đúng cụm danh từ đi sau 'a sense of'.",
            "vocabTags": [
              "celebrity cameos",
              "calm companionship",
              "repetitive chores"
            ]
          },
          {
            "id": "d20261226-b2-2-q8",
            "num": 8,
            "type": "gap",
            "skill": "negation",
            "prompt": "Even paying subscribers kept pausing episodes because they never muted ______ on their phones.",
            "answer": "pop-up alerts",
            "accept": [
              "pop-up alerts",
              "popup alerts",
              "alerts"
            ],
            "hint": "Thông báo bật lên trên màn hình khóa khiến người nghe trả phí vẫn bị phân tâm.",
            "evidence": "they never silenced pop-up alerts on their lock screens.",
            "whyWrong": "Dễ điền nhầm 'ad-free feeds' hoặc 'lock screens' (vị trí hiện thông báo chứ không phải thứ cần tắt tiếng).",
            "fixTip": "Bắt cặp 'never muted' với 'never silenced' trong bài nghe để lấy đúng cụm tân ngữ 'pop-up alerts'.",
            "vocabTags": [
              "ad-free feeds",
              "silenced",
              "pop-up alerts",
              "lock screens"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Extended Interview",
        "instructions": "You will hear an interview with veteran audio producer Nina Lind about sustaining depth inside an attention-driven media market. For questions 9–12, choose the best answer (A, B, C or D).",
        "script": [
          {
            "qId": "d20261226-b2-2-q9",
            "speaker": "Greg Holloway",
            "voice": "male_au",
            "text": "Nina, when podcast networks talk about 'the attention economy', it often sounds sinister. Has the rush for scale actually ruined narrative audio?"
          },
          {
            "qId": "d20261226-b2-2-q9",
            "speaker": "Nina Lind",
            "voice": "female_uk",
            "text": "Ruined is too dramatic, though it definitely tilted the playing field. Platforms reward habit-forming chat shows that publish thrice weekly, whereas slow documentary series that take nine months to fact-check struggle to recoup a fraction of their budget."
          },
          {
            "qId": "d20261226-b2-2-q10",
            "speaker": "Greg Holloway",
            "voice": "male_au",
            "text": "A lot of independent hosts blame algorithm tweaks for their falling audience. Do your metrics back that up?"
          },
          {
            "qId": "d20261226-b2-2-q10",
            "speaker": "Nina Lind",
            "voice": "female_uk",
            "text": "Algorithm updates grab all the headlines, certainly, and I spent a whole quarter cursing them myself. Yet when we surveyed lapsed listeners, the number-one reason they drifted away was far humbler: inconsistent release schedules that broke their weekday routine."
          },
          {
            "qId": "d20261226-b2-2-q11",
            "speaker": "Greg Holloway",
            "voice": "male_au",
            "text": "How are smaller producers keeping listener trust without resorting to sensational clickbait titles?"
          },
          {
            "qId": "d20261226-b2-2-q11",
            "speaker": "Nina Lind",
            "voice": "female_uk",
            "text": "By treating episode headlines as a clear promise rather than a teaser trap. If a title oversells a minor disagreement as an explosive scandal, listeners might click once, yet they'll quietly unsubscribe before you publish the follow-up."
          },
          {
            "qId": "d20261226-b2-2-q12",
            "speaker": "Greg Holloway",
            "voice": "male_au",
            "text": "Looking five years ahead, are you optimistic that thoughtful long-form audio will carve out a stable niche?"
          },
          {
            "qId": "d20261226-b2-2-q12",
            "speaker": "Nina Lind",
            "voice": "female_uk",
            "text": "Cautiously so, yes—just not on mega-network budgets. People are plainly tiring of breathless hot takes, which opens room for lean, listener-supported shows that would rather serve ten thousand devoted patrons than chase a million indifferent scrollers."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-2-q9",
            "num": 9,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What point does Nina make about how platforms affect different podcast formats?",
            "options": [
              "They have pushed every narrative documentary completely offline",
              "They split advertising revenue equally between small and large studios",
              "They force hosts to publish shorter fact-checking disclaimers each week",
              "They favour frequent conversational shows over slow investigative work"
            ],
            "answer": 3,
            "evidence": "Platforms reward habit-forming chat shows that publish thrice weekly, whereas slow documentary series that take nine months to fact-check struggle to recoup a fraction of their budget.",
            "whyWrong": {
              "0": "Sai: cô nói 'Ruined is too dramatic', nghĩa là phim tài liệu âm thanh chưa bị xóa sổ hoàn toàn.",
              "1": "Sai: bài cho thấy sự thiên lệch rõ rệt ('tilted the playing field') chứ không chia đều doanh thu.",
              "2": "Sai: không hề nhắc tới quy định công bố kiểm chứng ngắn hàng tuần."
            },
            "fixTip": "Nắm cấu trúc tương phản 'reward X, whereas Y struggle...' để gom trọn ý chính về sự bất lợi của thể loại đầu tư chậm.",
            "vocabTags": [
              "tilted the playing field",
              "habit-forming",
              "fact-check",
              "recoup"
            ]
          },
          {
            "id": "d20261226-b2-2-q10",
            "num": 10,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What turned out to be the main reason former listeners stopped following indie shows?",
            "options": [
              "Unannounced updates to podcast-app ranking algorithms",
              "Erratic publication dates that disrupted weekly listening habits",
              "Excessive audio-volume spikes during commercial breaks",
              "Host replacements halfway through successful documentary seasons"
            ],
            "answer": 1,
            "evidence": "the number-one reason they drifted away was far humbler: inconsistent release schedules that broke their weekday routine.",
            "whyWrong": {
              "0": "Sai: thuật toán chỉ là lý do bị đổ lỗi nhiều nhất trên báo ('grab all the headlines'), không phải kết quả khảo sát thực tế.",
              "2": "Sai: bài không đề cập âm lượng quảng cáo đột ngột.",
              "3": "Sai: không nhắc chuyện đổi người dẫn giữa mùa phát sóng."
            },
            "fixTip": "Bỏ qua bẫy 'grab all the headlines' và nghe kỹ phần tiết lộ sau dấu hai chấm ở cuối câu 'Yet when we surveyed...'.",
            "vocabTags": [
              "lapsed listeners",
              "drifted away",
              "inconsistent release schedules",
              "grab all the headlines"
            ]
          },
          {
            "id": "d20261226-b2-2-q11",
            "num": 11,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Nina advise regarding episode titles?",
            "options": [
              "Frame minor debates as major scandals to attract first-time sharers",
              "Hide the guest's identity so curious subscribers replay the opening minutes",
              "Write accurate summaries that set realistic expectations instead of exaggerating drama",
              "Leave titles blank except for episode numbers and publication dates"
            ],
            "answer": 2,
            "evidence": "By treating episode headlines as a clear promise rather than a teaser trap.",
            "whyWrong": {
              "0": "Sai: phóng đại tranh cãi nhỏ thành bê bối ('oversells a minor disagreement') chính là điều khiến khán giả hủy theo dõi.",
              "1": "Sai: cách giấu thông tin để gây tò mò đi ngược lại ý 'clear promise' cô khuyên.",
              "3": "Sai: bài không khuyến khích bỏ trống tiêu đề chỉ để số tập."
            },
            "fixTip": "Chuyển hóa ẩn dụ 'clear promise rather than a teaser trap' thành lời khuyên đặt tiêu đề trung thực, đúng nội dung.",
            "vocabTags": [
              "teaser trap",
              "oversells",
              "clickbait",
              "quietly unsubscribe"
            ]
          },
          {
            "id": "d20261226-b2-2-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What future business model does Nina expect thoughtful long-form podcasts to rely on?",
            "options": [
              "Operating leanly with direct backing from smaller, dedicated audiences",
              "Acquiring massive corporate sponsorships that guarantee viral reach",
              "Merging with television broadcasters to eliminate production staff",
              "Publishing automated news roundups every hour to retain scrollers"
            ],
            "answer": 0,
            "evidence": "opens room for lean, listener-supported shows that would rather serve ten thousand devoted patrons than chase a million indifferent scrollers.",
            "whyWrong": {
              "1": "Sai: cô nói rõ không dựa trên ngân sách mạng lưới khổng lồ ('not on mega-network budgets').",
              "2": "Sai: không hề nhắc tới việc sáp nhập đài truyền hình để cắt nhân sự.",
              "3": "Sai: khán giả đang mệt mỏi với bình luận vội vàng ('breathless hot takes') chứ không cần tổng hợp tin mỗi giờ."
            },
            "fixTip": "Đối chiếu 'ten thousand devoted patrons' với 'a million indifferent scrollers' để hiểu mô hình bền vững quy mô gọn.",
            "vocabTags": [
              "breathless hot takes",
              "lean",
              "devoted patrons",
              "indifferent scrollers"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "d20261226-c1-1",
    "level": "C1",
    "index": 101,
    "free": false,
    "dailyDate": "2026-12-26",
    "title": "Acoustic Ecology & Quiet Urban Design",
    "topic": "Science & Cities",
    "durationMin": 16,
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Acoustic Design Extracts",
        "instructions": "You will hear four short extracts involving architects, planners and ecologists discussing urban soundscapes. For questions 1–4, choose the best answer (A, B, C or D).",
        "script": [
          {
            "qId": "d20261226-c1-1-q1",
            "speaker": "Beatrix",
            "voice": "female_uk",
            "text": "When residents complained about the new timber-roofed civic plaza, the acoustic consultant handed out maps showing average decibels well below statutory ceilings."
          },
          {
            "qId": "d20261226-c1-1-q1",
            "speaker": "Rafael",
            "voice": "male_us",
            "text": "Classic mistake. A flat decibel reading averages out the low rumble of delivery brakes and the screech of trams turning at dawn. You can tick every legal box on a spreadsheet and still leave neighbours lying awake bracing for the next metallic jolt."
          },
          {
            "qId": "d20261226-c1-1-q2",
            "speaker": "Keiko",
            "voice": "female_us",
            "text": "I read that adding narrow stone channels of running water cut perceived stress in the hospital courtyard, even though the sound meter actually ticked up two decibels."
          },
          {
            "qId": "d20261226-c1-1-q2",
            "speaker": "Alistair",
            "voice": "male_uk",
            "text": "Right—because acoustic comfort hinges less on chasing absolute silence than on replacing harsh, erratic traffic hiss with textured sound that the brain reads as benign and restorative."
          },
          {
            "qId": "d20261226-c1-1-q3",
            "speaker": "Freya",
            "voice": "female_au",
            "text": "Wasn't the city planning to line the bypass wall with recycled glass panels to bounce motorway noise back upward?"
          },
          {
            "qId": "d20261226-c1-1-q3",
            "speaker": "Jon",
            "voice": "male_us",
            "text": "They drafted that tender back in spring, and the visual mock-ups were sleek. Then field modelling showed reflections bouncing straight into the top floors of the estate opposite. In the end, they ripped up the reflective design and planted layered willow earthworks to absorb sound instead."
          },
          {
            "qId": "d20261226-c1-1-q4",
            "speaker": "Ingrid",
            "voice": "female_uk",
            "text": "Your avian survey argues LED streetlights and night-freight hubs have altered blackbird song across the docklands—surely light explains most of that?"
          },
          {
            "qId": "d20261226-c1-1-q4",
            "speaker": "Theo",
            "voice": "male_au",
            "text": "Artificial glare nudges birds into singing earlier, I'll grant you that. Yet the upward pitch shift we recorded didn't show up on brightly lit quiet lanes—only where diesel idling drowned out the lower frequencies males need to hold territory."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Rafael imply about the consultant's reliance on average decibel maps?",
            "options": [
              "It concealed legal violations committed by the plaza's timber suppliers",
              "It ignored sudden, jarring noises that actually prevent residents from resting",
              "It exaggerated tram frequencies to secure higher municipal funding",
              "It proved residents fabricated complaints out of dislike for modern timber roofs"
            ],
            "answer": 1,
            "evidence": "You can tick every legal box on a spreadsheet and still leave neighbours lying awake bracing for the next metallic jolt.",
            "whyWrong": {
              "0": "Sai: Rafael thừa nhận kết quả vẫn đạt chuẩn pháp lý ('tick every legal box'), không hề tố nhà cung cấp gỗ phạm luật.",
              "2": "Sai: không đề cập việc thổi phồng tần suất tàu điện để xin thêm ngân sách.",
              "3": "Sai: anh đứng về phía sự khó chịu thật của người dân chứ không cho rằng họ bịa đặt."
            },
            "fixTip": "Đọc sắc thái mỉa mai 'tick every legal box on a spreadsheet' để suy ra giới hạn của số đo trung bình so với tiếng động đột ngột.",
            "vocabTags": [
              "statutory ceilings",
              "metallic jolt",
              "bracing for",
              "tick every legal box"
            ]
          },
          {
            "id": "d20261226-c1-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What principle of acoustic ecology does Alistair highlight?",
            "options": [
              "Replacing jarring noise with gentler natural sounds matters more than total silence",
              "Sound meters reliably predict whether patients feel calm outdoors",
              "Hospital courtyards should block every measurable decibel from entering wards",
              "Stone channels work only when installed underneath major city highways"
            ],
            "answer": 0,
            "evidence": "acoustic comfort hinges less on chasing absolute silence than on replacing harsh, erratic traffic hiss with textured sound that the brain reads as benign and restorative.",
            "whyWrong": {
              "1": "Sai: Keiko nêu rõ đồng hồ đo còn tăng 2 dB nhưng mức căng thẳng vẫn giảm.",
              "2": "Sai: ngược lại; ông bảo sự dễ chịu ít phụ thuộc vào việc theo đuổi im lặng tuyệt đối ('absolute silence').",
              "3": "Sai: đoạn thoại nói về sân bệnh viện chứ không đề cập đường cao tốc."
            },
            "fixTip": "Theo dõi cấu trúc so sánh học thuật 'hinges less on A than on B' để xác định ngay luận điểm cốt lõi.",
            "vocabTags": [
              "hinges less on",
              "erratic",
              "benign and restorative",
              "textured sound"
            ]
          },
          {
            "id": "d20261226-c1-1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "How did the city ultimately tackle motorway noise along the bypass?",
            "options": [
              "By erecting sleek recycled-glass panels angled toward the sky",
              "By lowering overnight motorway speed limits past the spring estate",
              "By relocating upper-floor flats inside the estate across the road",
              "By constructing vegetated earth banks designed to soak up noise"
            ],
            "answer": 3,
            "evidence": "In the end, they ripped up the reflective design and planted layered willow earthworks to absorb sound instead.",
            "whyWrong": {
              "0": "Sai: tấm kính tái chế phản xạ âm chỉ nằm trên bản thảo đấu thầu mùa xuân và bị hủy bỏ sau khi mô phỏng thực địa.",
              "1": "Sai: không nhắc chuyện giảm tốc độ đường cao tốc ban đêm.",
              "2": "Sai: sóng âm phản xạ lên tầng cao là rủi ro của phương án cũ, không phải việc di dời cư dân."
            },
            "fixTip": "Chú ý cụm loại bỏ 'ripped up the reflective design' và giải pháp thực tế sau 'In the end...'.",
            "vocabTags": [
              "drafted that tender",
              "visual mock-ups",
              "ripped up",
              "earthworks"
            ]
          },
          {
            "id": "d20261226-c1-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "negation",
            "prompt": "According to Theo, what did the bright lighting on quiet lanes fail to cause?",
            "options": [
              "An earlier start time for morning blackbird choruses",
              "Greater insect density near dockland LED fixtures",
              "Higher-pitched singing among male blackbirds",
              "Longer nesting seasons inside warehouse rooftops"
            ],
            "answer": 2,
            "evidence": "Yet the upward pitch shift we recorded didn't show up on brightly lit quiet lanes—only where diesel idling drowned out the lower frequencies males need to hold territory.",
            "whyWrong": {
              "0": "Sai: Theo thừa nhận ánh sáng nhân tạo thúc chim hót sớm hơn ('nudges birds into singing earlier').",
              "1": "Sai: đoạn thoại không nhắc mật độ côn trùng.",
              "3": "Sai: không đề cập mùa làm tổ kéo dài trên mái nhà kho."
            },
            "fixTip": "Tách riêng hai tác nhân: ánh sáng (hót sớm) vs tiếng xe tải nổ máy (tăng cao độ giọng) nhờ mệnh đề phủ định 'didn't show up on'.",
            "vocabTags": [
              "artificial glare",
              "pitch shift",
              "diesel idling",
              "drowned out"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Urban Soundscape Keynote",
        "instructions": "You will hear acoustic researcher Prof. Julian Mercer discussing a multi-city study on urban quiet zones. For questions 5–8, complete the sentences with a word or short phrase.",
        "formTitle": "Designing Quiet Infrastructure — Research Briefing",
        "script": [
          {
            "qId": "d20261226-c1-1-q5",
            "speaker": "Prof. Julian Mercer",
            "voice": "male_uk",
            "text": "Our European observatory deployed fixed audio sensors across fourteen port and rail districts, though equipment vandalism forced us to analyse continuous data from eleven municipalities over the full monitoring cycle."
          },
          {
            "qId": "d20261226-c1-1-q6",
            "speaker": "Prof. Julian Mercer",
            "voice": "male_uk",
            "text": "When councils tested porous rubberised asphalt along commuter arteries, tyre-pavement roar fell by an average of four point six decibels—roughly equivalent to cutting peak-hour traffic volumes in half without banning a single car."
          },
          {
            "qId": "d20261226-c1-1-q7",
            "speaker": "Prof. Julian Mercer",
            "voice": "male_uk",
            "text": "Beyond road surfaces, architects are reconsidering blank glass towers that ricochet siren echoes down narrow avenues. Breaking flat walls with recessed balconies and vertical moss screens scatters sound waves before they gather force."
          },
          {
            "qId": "d20261226-c1-1-q8",
            "speaker": "Prof. Julian Mercer",
            "voice": "male_uk",
            "text": "Equally revealing was our policy review: quiet-zone plaques rarely alter public conduct by themselves. Residents reported virtually no drop in nocturnal shouting unless boroughs paired signage with narrower lane markings that naturally calmed late-night drivers."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-1-q5",
            "num": 5,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Because of sensor damage, full-cycle audio data came from ______ municipalities.",
            "answer": "11",
            "accept": [
              "11",
              "eleven"
            ],
            "hint": "Số lượng đô thị thực sự có dữ liệu liên tục trọn chu kỳ quan trắc.",
            "evidence": "equipment vandalism forced us to analyse continuous data from eleven municipalities over the full monitoring cycle.",
            "whyWrong": "Dễ ghi nhầm '14' là số khu vực lắp đặt ban đầu ('across fourteen port and rail districts') trước khi bị phá hoại thiết bị.",
            "fixTip": "Nghe kỹ mệnh đề nguyên nhân 'equipment vandalism forced us to...' để lấy con số sau điều chỉnh.",
            "vocabTags": [
              "audio sensors",
              "equipment vandalism",
              "monitoring cycle"
            ]
          },
          {
            "id": "d20261226-c1-1-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Porous rubberised asphalt lowered average tyre-pavement noise by ______ decibels.",
            "answer": "4.6",
            "accept": [
              "4.6",
              "four point six"
            ],
            "hint": "Mức giảm độ ồn trung bình tính bằng số thập phân (không ghi thêm đơn vị decibels đã có sẵn).",
            "evidence": "tyre-pavement roar fell by an average of four point six decibels",
            "whyWrong": "Cẩn thận nhầm 'in half' hoặc ghi thừa từ 'decibels' khi phía sau chỗ trống đã có sẵn chữ 'decibels'.",
            "fixTip": "Nghe rõ số thập phân 'four point six' và luôn đối chiếu từ đứng ngay sau chỗ trống để tránh lặp đơn vị.",
            "vocabTags": [
              "porous rubberised asphalt",
              "commuter arteries",
              "tyre-pavement roar"
            ]
          },
          {
            "id": "d20261226-c1-1-q7",
            "num": 7,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Facades incorporating vertical moss screens and ______ disperse echo waves along narrow streets.",
            "answer": "recessed balconies",
            "accept": [
              "recessed balconies",
              "recessed balcony"
            ],
            "hint": "Chi tiết kiến trúc thụt vào mặt tiền giúp phân tán sóng âm thay vì dội lại.",
            "evidence": "Breaking flat walls with recessed balconies and vertical moss screens scatters sound waves before they gather force.",
            "whyWrong": "Dễ điền nhầm 'blank glass towers' (thứ gây dội tiếng còi) hoặc thiếu tính từ 'recessed' trước 'balconies'.",
            "fixTip": "Khớp 'disperse echo waves' với 'scatters sound waves' để chọn đúng thành phần song song cùng 'vertical moss screens'.",
            "vocabTags": [
              "ricochet",
              "recessed balconies",
              "scatters sound waves"
            ]
          },
          {
            "id": "d20261226-c1-1-q8",
            "num": 8,
            "type": "gap",
            "skill": "negation",
            "prompt": "Quiet-zone notices achieved virtually no reduction in ______ unless accompanied by narrower lane markings.",
            "answer": "nocturnal shouting",
            "accept": [
              "nocturnal shouting",
              "night-time shouting",
              "nighttime shouting"
            ],
            "hint": "Hành vi gây ồn ban đêm hầu như không giảm nếu chỉ treo biển nhắc nhở.",
            "evidence": "Residents reported virtually no drop in nocturnal shouting unless boroughs paired signage with narrower lane markings",
            "whyWrong": "Dễ ghi nhầm 'public conduct' chung chung hoặc 'late-night drivers' thay vì cụm cụ thể sau giới từ 'no drop in'.",
            "fixTip": "Bắt cặp 'virtually no reduction in' với 'virtually no drop in' để chép nguyên văn cụm danh từ mục tiêu.",
            "vocabTags": [
              "quiet-zone plaques",
              "nocturnal shouting",
              "lane markings"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Policy & Architecture Roundtable",
        "instructions": "You will hear a roundtable discussion between host Maya Deshmukh, acoustician Dr. Henrik Solberg, and urban equity researcher Tamsin Price. For questions 9–12, choose the best answer (A, B, C or D).",
        "script": [
          {
            "qId": "d20261226-c1-1-q9",
            "speaker": "Maya Deshmukh",
            "voice": "female_us",
            "text": "Tamsin, your recent paper frames quietness as a public-health entitlement rather than a luxury amenity. What drove that reframing?"
          },
          {
            "qId": "d20261226-c1-1-q9",
            "speaker": "Tamsin Price",
            "voice": "female_au",
            "text": "When we overlay noise contours onto household income maps, silence tracks wealth almost as tightly as tree cover does. Lower-income estates absorb night-freight corridors while affluent suburbs lobby successfully to divert flight paths, so acoustic exposure quietly widens existing health inequalities."
          },
          {
            "qId": "d20261226-c1-1-q10",
            "speaker": "Maya Deshmukh",
            "voice": "female_us",
            "text": "Henrik, acoustic engineers often prescribe triple-glazed windows as the swiftest remedy. Does Tamsin's framing shift how you view sealing flats indoors?"
          },
          {
            "qId": "d20261226-c1-1-q10",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "Decidedly so. Thick glazing protects sleeping bedrooms, yet treating a flat like a sealed submarine simply concedes the street itself to diesel noise. If elderly residents can't crack open a sash window in July without sacrificing conversation, the city hasn't solved noise—it's merely outsourced it outside the frame."
          },
          {
            "qId": "d20261226-c1-1-q11",
            "speaker": "Maya Deshmukh",
            "voice": "female_us",
            "text": "Critics push back against acoustic zoning by warning it will turn lively neighbourhoods into sterile museums. How did Oslo avoid that trap?"
          },
          {
            "qId": "d20261226-c1-1-q11",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "We flirted with blanket curfew bans at first, which café owners understandably hated. What actually defused resistance was shifting from decibel caps on human chatter to cutting mechanical drone—electrifying harbour ferries and waste trucks so lively voices stayed audible without having to shout over engines."
          },
          {
            "qId": "d20261226-c1-1-q12",
            "speaker": "Maya Deshmukh",
            "voice": "female_us",
            "text": "If councils only had budget for one intervention next fiscal year, where should that cheque land?"
          },
          {
            "qId": "d20261226-c1-1-q12",
            "speaker": "Tamsin Price",
            "voice": "female_au",
            "text": "If you ask consultants selling hardware, they'll push smart noise sensors on every lamppost. I'd sooner spend it rerouting heavy overnight lorries away from dense school estates—mapping distress endlessly achieves very little if the lorries keep rolling past midnight."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-1-q9",
            "num": 9,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why does Tamsin describe quietness as a public-health entitlement?",
            "options": [
              "Noise-monitoring apps charge higher subscription fees in suburban districts",
              "Affluent residents have begun abandoning tree-lined neighbourhoods near airports",
              "Uneven exposure to disruptive noise mirrors income gaps and worsens health disparities",
              "Freight corridors generate equal sleep loss across all socioeconomic brackets"
            ],
            "answer": 2,
            "evidence": "acoustic exposure quietly widens existing health inequalities.",
            "whyWrong": {
              "0": "Sai: cô không nhắc đến phí ứng dụng đo tiếng ồn ở vùng ngoại ô.",
              "1": "Sai: khu giàu vận động hành lang để đổi đường bay ra xa chứ không bỏ đi nơi khác.",
              "3": "Sai: ngược lại hoàn toàn; sự yên tĩnh gắn chặt với mức thu nhập chứ không đồng đều mọi tầng lớp."
            },
            "fixTip": "Nối hình ảnh 'overlay noise contours onto household income maps' với kết luận 'widens existing health inequalities'.",
            "vocabTags": [
              "noise contours",
              "affluent suburbs",
              "divert flight paths",
              "health inequalities"
            ]
          },
          {
            "id": "d20261226-c1-1-q10",
            "num": 10,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What flaw does Henrik identify in relying exclusively on triple-glazed windows?",
            "options": [
              "They crack unpredictably when temperatures climb sharply in July",
              "They amplify diesel fumes inside bedrooms instead of venting them outward",
              "They block emergency sirens from waking heavy sleepers overnight",
              "They surrender outdoor public life to noise rather than tackling its source"
            ],
            "answer": 3,
            "evidence": "treating a flat like a sealed submarine simply concedes the street itself to diesel noise.",
            "whyWrong": {
              "0": "Sai: chi tiết tháng Bảy nhắc việc người cao tuổi không thể hé cửa sổ chứ không phải kính nứt vì nhiệt.",
              "1": "Sai: không đề cập khí thải dầu diesel tích tụ bên trong phòng ngủ.",
              "2": "Sai: không nhắc tới nguy cơ chặn mất còi xe cấp cứu ban đêm."
            },
            "fixTip": "Diễn giải phép ẩn dụ 'sealed submarine' và 'outsourced it outside the frame' thành việc bỏ mặc không gian đường phố cho tiếng ồn.",
            "vocabTags": [
              "triple-glazed",
              "sealed submarine",
              "concedes",
              "outsourced"
            ]
          },
          {
            "id": "d20261226-c1-1-q11",
            "num": 11,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "How did Oslo ultimately calm opposition from café owners?",
            "options": [
              "By introducing strict midnight curfews covering outdoor terraces",
              "By removing mechanical engine noise while permitting lively human conversation",
              "By subsidising indoor soundproof booths for late-night patrons",
              "By lifting every municipal restriction on commercial harbour vessels"
            ],
            "answer": 1,
            "evidence": "What actually defused resistance was shifting from decibel caps on human chatter to cutting mechanical drone—electrifying harbour ferries and waste trucks so lively voices stayed audible without having to shout over engines.",
            "whyWrong": {
              "0": "Sai: lệnh giới nghiêm toàn diện chỉ là dự định ban đầu bị chủ quán cà phê phản đối ('flirted with blanket curfew bans at first').",
              "2": "Sai: bài không nhắc đến việc trợ giá buồng cách âm trong nhà hàng.",
              "3": "Sai: phà cảng được điện khí hóa để giảm tiếng ồn máy chứ không bãi bỏ quy định."
            },
            "fixTip": "Phân biệt ý định sớm ('flirted with...') với biện pháp thực sự giải quyết phản kháng ('What actually defused resistance was...').",
            "vocabTags": [
              "sterile museums",
              "blanket curfew bans",
              "defused resistance",
              "mechanical drone"
            ]
          },
          {
            "id": "d20261226-c1-1-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Tamsin's attitude toward installing smart noise sensors on every lamppost?",
            "options": [
              "She considers continuous measurement wasteful if the underlying cause stays untouched",
              "She believes sensor maps must precede any lorry rerouting debate",
              "She doubts municipal sensors are accurate enough to detect school estates",
              "She supports buying sensors solely to attract external hardware grants"
            ],
            "answer": 0,
            "evidence": "mapping distress endlessly achieves very little if the lorries keep rolling past midnight.",
            "whyWrong": {
              "1": "Sai: cô ưu tiên đổi tuyến xe tải trước chứ không bảo phải lập bản đồ trước rồi mới bàn.",
              "2": "Sai: cô không chê độ chính xác kỹ thuật của cảm biến mà chê việc đo đạc không giải quyết tận gốc nguồn ồn.",
              "3": "Sai: cô không hề ủng hộ việc mua cảm biến để xin tài trợ phần cứng."
            },
            "fixTip": "Nhận ra sắc thái châm biếm trong 'mapping distress endlessly achieves very little' để hiểu thái độ ưu tiên hành động trực tiếp.",
            "vocabTags": [
              "fiscal year",
              "rerouting",
              "mapping distress",
              "rolling past midnight"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "d20261226-c1-2",
    "level": "C1",
    "index": 102,
    "free": false,
    "dailyDate": "2026-12-26",
    "title": "Restorative Justice & Mediation Programs",
    "topic": "Law & Society",
    "durationMin": 17,
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Justice & Mediation Extracts",
        "instructions": "You will hear four short extracts featuring legal practitioners and researchers discussing restorative justice and community mediation. For questions 1–4, choose the best answer (A, B, C or D).",
        "script": [
          {
            "qId": "d20261226-c1-2-q1",
            "speaker": "Claire",
            "voice": "female_au",
            "text": "People often dismiss restorative conferencing as a soft option handed to offenders who want an easier ride than prison."
          },
          {
            "qId": "d20261226-c1-2-q1",
            "speaker": "Victor",
            "voice": "male_uk",
            "text": "Which tells you they've never sat inside one. Sitting behind glass in court lets someone hide behind a barrister's script; facing the person whose shop you wrecked without anyone speaking on your behalf is far from painless."
          },
          {
            "qId": "d20261226-c1-2-q2",
            "speaker": "Leila",
            "voice": "female_uk",
            "text": "Did the burglary victim in Tuesday's mediation actually want financial restitution?"
          },
          {
            "qId": "d20261226-c1-2-q2",
            "speaker": "Grant",
            "voice": "male_us",
            "text": "Her insurers had already replaced the locks and laptop months ago. What had been gnawing at her ever since was the nagging dread that she'd been singled out personally—until the teenager explained he'd simply tried an unlatched gate down the alley."
          },
          {
            "qId": "d20261226-c1-2-q3",
            "speaker": "Simone",
            "voice": "female_us",
            "text": "If diversion mediation saves court time, why are some local defence lawyers still hesitant to refer cases?"
          },
          {
            "qId": "d20261226-c1-2-q3",
            "speaker": "Aris",
            "voice": "male_uk",
            "text": "Because eligibility requires admitting factual responsibility up front. Understandably, counsel worry that if talks collapse halfway through, a candid remark made in the circle could later haunt their client before a sentencing judge."
          },
          {
            "qId": "d20261226-c1-2-q4",
            "speaker": "Ruth",
            "voice": "female_uk",
            "text": "I heard the youth panel initially planned to run every referral jointly with the local police station."
          },
          {
            "qId": "d20261226-c1-2-q4",
            "speaker": "Malcolm",
            "voice": "male_au",
            "text": "That was drafted into the pilot charter, yes, chiefly for security reasons. Once community elders pointed out that uniformed officers inside the room made teenagers shut down, they moved the meetings to the library annex and brought in independent facilitators instead."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "negation",
            "prompt": "How does Victor counter the claim that restorative conferencing is 'a soft option'?",
            "options": [
              "Offenders face lengthy custodial terms whenever meetings conclude early",
              "Barristers routinely advise clients to avoid speaking politely during trials",
              "Shopkeepers are permitted to impose unlimited financial fines themselves",
              "Direct accountability without a lawyer shielding you is emotionally demanding"
            ],
            "answer": 3,
            "evidence": "facing the person whose shop you wrecked without anyone speaking on your behalf is far from painless.",
            "whyWrong": {
              "0": "Sai: Victor không nói người vi phạm luôn phải ngồi tù dài sau cuộc hòa giải.",
              "1": "Sai: hình ảnh luật sư nói thay tại tòa dùng để đối chiếu chứ không phải lời khuyên tránh lịch sự.",
              "2": "Sai: bài không đề cập chuyện chủ cửa hàng tự quyền đặt mức phạt vô hạn."
            },
            "fixTip": "Chú ý cụm phủ định giảm nhẹ 'far from painless' (chẳng hề dễ dàng chút nào) đối lập với cách mô tả 'soft option'.",
            "vocabTags": [
              "soft option",
              "barrister's script",
              "far from painless",
              "on your behalf"
            ]
          },
          {
            "id": "d20261226-c1-2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Grant suggest mattered most to the burglary victim in Tuesday's session?",
            "options": [
              "Securing a quick insurance payout for her stolen laptop",
              "Confirming the offender would receive a harsh neighbourhood ban",
              "Learning the break-in was opportunistic rather than personally targeted",
              "Persuading the alley committee to install brighter floodlights"
            ],
            "answer": 2,
            "evidence": "What had been gnawing at her ever since was the nagging dread that she'd been singled out personally—until the teenager explained he'd simply tried an unlatched gate down the alley.",
            "whyWrong": {
              "0": "Sai: bảo hiểm đã đền khóa và máy tính xách tay từ nhiều tháng trước đó rồi.",
              "1": "Sai: đoạn thoại không nhắc đến lệnh cấm cư trú trong khu phố.",
              "3": "Sai: không hề nói cô muốn ủy ban ngõ lắp đèn pha chiếu sáng."
            },
            "fixTip": "Nắm cụm 'singled out personally' đối lập 'simply tried an unlatched gate' để suy ra nỗi ám ảnh tinh thần được giải tỏa.",
            "vocabTags": [
              "restitution",
              "gnawing at",
              "nagging dread",
              "singled out"
            ]
          },
          {
            "id": "d20261226-c1-2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What primarily makes some defence lawyers reluctant to recommend diversion mediation?",
            "options": [
              "Fear that upfront admissions might prejudice clients if mediation breaks down",
              "Unclear fee structures when hearings finish before scheduled dates",
              "Lack of qualified judges willing to attend voluntary community circles",
              "Strict media rules forcing lawyers to publish client transcripts online"
            ],
            "answer": 0,
            "evidence": "counsel worry that if talks collapse halfway through, a candid remark made in the circle could later haunt their client before a sentencing judge.",
            "whyWrong": {
              "1": "Sai: bài không đề cập chuyện thù lao bị thiếu rõ ràng.",
              "2": "Sai: không hề nhắc sự thiếu hụt thẩm phán sẵn lòng dự vòng tròn cộng đồng.",
              "3": "Sai: không có ý nào về việc bắt buộc đăng biên bản buổi hòa giải lên mạng."
            },
            "fixTip": "Bắt mạch nhân quả 'requires admitting factual responsibility up front' dẫn đến rủi ro 'haunt their client before a sentencing judge'.",
            "vocabTags": [
              "diversion mediation",
              "up front",
              "candid remark",
              "sentencing judge"
            ]
          },
          {
            "id": "d20261226-c1-2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Where and by whom were the youth mediation sessions ultimately run?",
            "options": [
              "Inside the police station with uniformed officers chairing discussions",
              "In a library annex guided by independent facilitators",
              "At the local courthouse with retired prosecutors observing silently",
              "Inside community elders' homes without formal oversight"
            ],
            "answer": 1,
            "evidence": "they moved the meetings to the library annex and brought in independent facilitators instead.",
            "whyWrong": {
              "0": "Sai: tổ chức chung với cảnh sát chỉ là dự thảo ban đầu vì lý do an ninh, sau đó đã bỏ vì khiến thanh thiếu niên thu mình.",
              "2": "Sai: không đề cập tòa án địa phương hay công tố viên nghỉ hưu.",
              "3": "Sai: các trưởng lão cộng đồng chỉ nêu góp ý chứ không đưa cuộc họp về nhà riêng."
            },
            "fixTip": "Đợi cụm chuyển 'moved the meetings to... and brought in... instead' để không nhầm kế hoạch thí điểm cũ.",
            "vocabTags": [
              "pilot charter",
              "shut down",
              "library annex",
              "independent facilitators"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Judicial Review Briefing",
        "instructions": "You will hear Judge Patricia Brennan reviewing longitudinal outcomes from a regional restorative-justice programme. For questions 5–8, complete the sentences with a word or short phrase.",
        "formTitle": "Regional Mediation Review — Five-Year Outcomes",
        "script": [
          {
            "qId": "d20261226-c1-2-q5",
            "speaker": "Judge Patricia Brennan",
            "voice": "female_au",
            "text": "Our five-year audit originally budgeted to review three hundred and forty criminal referrals. Because several rural magistrates submitted incomplete follow-ups, the peer-reviewed cohort comprised two hundred and ninety-six cases."
          },
          {
            "qId": "d20261226-c1-2-q6",
            "speaker": "Judge Patricia Brennan",
            "voice": "female_au",
            "text": "The headline indicator most politicians ask about is reoffending. Within twenty-four months of completing mediation, repeat convictions among participating offenders were twenty-seven percent lower than in a matched group sentenced conventionally."
          },
          {
            "qId": "d20261226-c1-2-q7",
            "speaker": "Judge Patricia Brennan",
            "voice": "female_au",
            "text": "Equally striking was what sustained victim confidence over time. Rather than dramatic courtroom apologies, participants pointed to written agreements containing concrete timelines—small, trackable pledges that let them measure whether repair actually happened."
          },
          {
            "qId": "d20261226-c1-2-q8",
            "speaker": "Judge Patricia Brennan",
            "voice": "female_au",
            "text": "Yet safeguards matter enormously. Our protocol strictly prohibits pushing reluctant victims into a room merely to boost clearance statistics; nobody should ever enter a mediation circle through subtle emotional pressure."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-2-q5",
            "num": 5,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The final peer-reviewed study sample consisted of ______ cases.",
            "answer": "296",
            "accept": [
              "296",
              "two hundred and ninety-six",
              "two hundred ninety-six"
            ],
            "hint": "Số vụ việc cuối cùng đủ chuẩn thẩm định ngang hàng (không phải dự toán ban đầu).",
            "evidence": "the peer-reviewed cohort comprised two hundred and ninety-six cases.",
            "whyWrong": "Dễ ghi nhầm '340' là ngân sách rà soát dự kiến ban đầu ('originally budgeted to review three hundred and forty') thay vì nhóm cuối cùng '296'.",
            "fixTip": "Đợi cụm 'the peer-reviewed cohort comprised...' để phân tách dữ liệu lọc rồi với con số khởi đầu.",
            "vocabTags": [
              "criminal referrals",
              "peer-reviewed cohort",
              "incomplete follow-ups"
            ]
          },
          {
            "id": "d20261226-c1-2-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Two years post-mediation, repeat convictions fell by ______ compared with conventionally sentenced matches.",
            "answer": "27%",
            "accept": [
              "27%",
              "27 percent",
              "twenty-seven percent",
              "twenty seven percent"
            ],
            "hint": "Tỷ lệ phần trăm giảm tái phạm trong vòng 24 tháng sau khi hoàn tất hòa giải.",
            "evidence": "repeat convictions among participating offenders were twenty-seven percent lower than in a matched group sentenced conventionally.",
            "whyWrong": "Dễ nhầm số '24' (tháng) vào chỗ trống tỷ lệ giảm hoặc quên đơn vị '%' / 'percent'.",
            "fixTip": "Đọc kỹ câu hỏi đã viết sẵn 'Two years' tương đương 'twenty-four months', vậy ô trống chỉ cần tỷ lệ giảm '27%'.",
            "vocabTags": [
              "reoffending",
              "repeat convictions",
              "matched group"
            ]
          },
          {
            "id": "d20261226-c1-2-q7",
            "num": 7,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Long-term victim trust depended less on dramatic apologies than on ______ with clear deadlines.",
            "answer": "written agreements",
            "accept": [
              "written agreements",
              "written agreement"
            ],
            "hint": "Văn bản cam kết có mốc thời gian cụ thể giúp theo dõi quá trình khắc phục hậu quả.",
            "evidence": "participants pointed to written agreements containing concrete timelines—small, trackable pledges that let them measure whether repair actually happened.",
            "whyWrong": "Dễ điền nhầm 'trackable pledges' (nằm ở vế giải thích phía sau) hoặc quên chữ 'written' trước 'agreements'.",
            "fixTip": "Khớp 'clear deadlines' với 'concrete timelines' để lấy chuẩn danh từ đứng ngay phía trước cụm 'containing'.",
            "vocabTags": [
              "concrete timelines",
              "trackable pledges",
              "victim confidence"
            ]
          },
          {
            "id": "d20261226-c1-2-q8",
            "num": 8,
            "type": "gap",
            "skill": "negation",
            "prompt": "Protocol rules insist no participant should join a circle as a result of ______.",
            "answer": "subtle emotional pressure",
            "accept": [
              "subtle emotional pressure",
              "emotional pressure"
            ],
            "hint": "Hình thức tác động tâm lý tinh vi bị nghiêm cấm khi mời người tham gia hòa giải.",
            "evidence": "nobody should ever enter a mediation circle through subtle emotional pressure.",
            "whyWrong": "Dễ ghi nhầm 'clearance statistics' (mục đích xấu của việc thúc ép) thay vì cách thức thúc ép đi sau giới từ 'through'.",
            "fixTip": "Bắt cặp 'no participant should join... as a result of' với 'nobody should ever enter... through' để nhặt nguyên cụm.",
            "vocabTags": [
              "reluctant victims",
              "clearance statistics",
              "subtle emotional pressure"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Legal Ethics Panel",
        "instructions": "You will hear a panel discussion hosted by Oliver Cheung featuring criminologist Dr. Naomi Okafor and senior mediator Paulina Novak. For questions 9–12, choose the best answer (A, B, C or D).",
        "script": [
          {
            "qId": "d20261226-c1-2-q9",
            "speaker": "Oliver Cheung",
            "voice": "male_uk",
            "text": "Naomi, restorative justice is routinely praised for healing trauma, yet sceptics warn it sometimes shifts too much burden onto victims. Where do you land on that tension?"
          },
          {
            "qId": "d20261226-c1-2-q9",
            "speaker": "Dr. Naomi Okafor",
            "voice": "female_us",
            "text": "The sceptics deserve a fair hearing. Restorative models flourish only as a genuine supplement to formal courts, never as a wholesale substitute—expecting exhausted victims to act as unpaid moral tutors for the state is both unfair and counterproductive."
          },
          {
            "qId": "d20261226-c1-2-q10",
            "speaker": "Oliver Cheung",
            "voice": "male_uk",
            "text": "Paulina, funding committees often expect quick cost-saving projections before approving mediation units. What surprised your finance team most after three years?"
          },
          {
            "qId": "d20261226-c1-2-q10",
            "speaker": "Paulina Novak",
            "voice": "female_au",
            "text": "Consultants projected immediate savings on courtroom rent and judge salaries, which sounded wonderfully tidy on Treasury slides. In practice, meticulous preparation takes far more facilitator hours than a ten-minute hearing; the true fiscal payoff surfaces years downstream through fewer repeat arrests and lighter prison bills."
          },
          {
            "qId": "d20261226-c1-2-q11",
            "speaker": "Oliver Cheung",
            "voice": "male_uk",
            "text": "Many guidelines treat a spoken apology as the crowning milestone of a successful circle. Do you share that benchmark?"
          },
          {
            "qId": "d20261226-c1-2-q11",
            "speaker": "Paulina Novak",
            "voice": "female_au",
            "text": "Frankly, chasing a tidy 'I'm sorry' can derail the whole session. Coached remorse rings hollow instantly; victims far prefer seeing an offender stop making excuses and listen without interrupting, even if forgiveness stays entirely off the table."
          },
          {
            "qId": "d20261226-c1-2-q12",
            "speaker": "Oliver Cheung",
            "voice": "male_uk",
            "text": "Before we close, Naomi—how should courts decide which serious offences remain strictly inappropriate for mediation?"
          },
          {
            "qId": "d20261226-c1-2-q12",
            "speaker": "Dr. Naomi Okafor",
            "voice": "female_us",
            "text": "Not via a blanket list written once in Whitehall, since two cases sharing the same statute can carry wildly different power dynamics. Any exclusion framework should audit ongoing coercion first—where one party still controls the other's safety or finances, an informal table merely reproduces the harm."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-2-q9",
            "num": 9,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What central position does Dr. Okafor take on restorative justice versus formal courts?",
            "options": [
              "Victim participation should remain a complement to courts rather than a substitute",
              "Restorative circles should gradually replace criminal courtrooms nationwide",
              "Sceptics exaggerate the emotional effort required from harmed citizens",
              "Formal sentencing works best only when victims waive legal representation"
            ],
            "answer": 0,
            "evidence": "Restorative models flourish only as a genuine supplement to formal courts, never as a wholesale substitute",
            "whyWrong": {
              "1": "Sai: ngược lại; bà khẳng định nó không bao giờ được trở thành phương án thay thế toàn diện ('wholesale substitute').",
              "2": "Sai: bà thừa nhận giới hoài nghi có lý khi cảnh báo nạn nhân bị đẩy vào vai 'người dạy đạo đức không lương'.",
              "3": "Sai: bài không nói việc tuyên án chỉ hiệu quả khi nạn nhân từ bỏ luật sư."
            },
            "fixTip": "Tóm cặp đối lập 'a genuine supplement... never as a wholesale substitute' để chọn đúng quan điểm trung dung có điều kiện.",
            "vocabTags": [
              "genuine supplement",
              "wholesale substitute",
              "moral tutors",
              "counterproductive"
            ]
          },
          {
            "id": "d20261226-c1-2-q10",
            "num": 10,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "According to Paulina, where do the real financial savings from mediation appear?",
            "options": [
              "In sharply reduced courtroom rent during the very first quarter",
              "Later on through reduced reoffending and lower incarceration expenses",
              "In lower facilitator staffing costs compared with rapid hearings",
              "In automated online templates that replace pre-session preparation"
            ],
            "answer": 1,
            "evidence": "the true fiscal payoff surfaces years downstream through fewer repeat arrests and lighter prison bills.",
            "whyWrong": {
              "0": "Sai: tiết kiệm tiền thuê phòng xử và lương thẩm phán chỉ là dự phóng trên slide trình bày Bộ Tài chính ('sounded wonderfully tidy on Treasury slides').",
              "2": "Sai: thực tế khâu chuẩn bị cần nhiều giờ làm việc của điều phối viên hơn phiên xử 10 phút.",
              "3": "Sai: không đề cập mẫu biểu tự động trực tuyến thay thế chuẩn bị trực tiếp."
            },
            "fixTip": "Cảnh giác bẫy 'Consultants projected...' và nghe phần thực tế đối lập 'In practice... the true fiscal payoff surfaces...'.",
            "vocabTags": [
              "Treasury slides",
              "meticulous preparation",
              "fiscal payoff",
              "downstream"
            ]
          },
          {
            "id": "d20261226-c1-2-q11",
            "num": 11,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Paulina reject treating a spoken apology as the main marker of success?",
            "options": [
              "Mediators prefer silence because audio recorders capture pauses inaccurately",
              "Legal rules forbid offenders from saying sorry before paying court costs",
              "Victims frequently interpret spoken apologies as an admission of wider crimes",
              "Rehearsed apologies sound insincere, whereas genuine listening counts more even without forgiveness"
            ],
            "answer": 3,
            "evidence": "Coached remorse rings hollow instantly; victims far prefer seeing an offender stop making excuses and listen without interrupting, even if forgiveness stays entirely off the table.",
            "whyWrong": {
              "0": "Sai: không hề nói về máy ghi âm bắt khoảng lặng thiếu chính xác.",
              "1": "Sai: không nhắc luật cấm xin lỗi trước khi đóng án phí.",
              "2": "Sai: không đề cập nạn nhân hiểu lời xin lỗi là thú nhận thêm nhiều tội khác."
            },
            "fixTip": "Liên kết 'Coached remorse rings hollow' với 'Rehearsed apologies sound insincere' và 'forgiveness stays entirely off the table'.",
            "vocabTags": [
              "coached remorse",
              "rings hollow",
              "off the table",
              "crowning milestone"
            ]
          },
          {
            "id": "d20261226-c1-2-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Dr. Okafor imply is dangerous about informal mediation when ongoing coercion exists?",
            "options": [
              "It slows down Whitehall legislative updates across different statutes",
              "It prevents victims from claiming statutory tax rebates on legal fees",
              "It allows a dominant party to perpetuate control inside an unguarded setting",
              "It guarantees that two identical charges receive matching prison terms"
            ],
            "answer": 2,
            "evidence": "where one party still controls the other's safety or finances, an informal table merely reproduces the harm.",
            "whyWrong": {
              "0": "Sai: bà phản đối danh sách cứng nhắc viết ở Whitehall vì không tính hết tương quan quyền lực từng vụ.",
              "1": "Sai: bài không đề cập chuyện hoàn thuế cho phí luật sư.",
              "3": "Sai: ngược lại; hai vụ cùng điều luật vẫn có quan hệ quyền lực khác hẳn nhau."
            },
            "fixTip": "Hiểu hàm ý 'merely reproduces the harm' để thấy bàn hòa giải thiếu rào chắn có thể tiếp tay cho kẻ đang kiểm soát nạn nhân.",
            "vocabTags": [
              "blanket list",
              "power dynamics",
              "ongoing coercion",
              "reproduces the harm"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "d20261226-c2-1",
    "level": "C2",
    "index": 101,
    "free": false,
    "dailyDate": "2026-12-26",
    "title": "Translational Loss in Literary Adaptation",
    "topic": "Literature & Aesthetics",
    "durationMin": 18,
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Translation Colloquium Extracts",
        "instructions": "You will hear four short extracts involving translators, critics and directors discussing literary translation and adaptation. For questions 1–4, choose the best answer (A, B, C or D).",
        "script": [
          {
            "qId": "d20261226-c2-1-q1",
            "speaker": "Eleanor",
            "voice": "female_uk",
            "text": "The publisher praised the new English edition for reading 'as smoothly as a contemporary London novel'—presumably a glowing endorsement?"
          },
          {
            "qId": "d20261226-c2-1-q1",
            "speaker": "Gabriel",
            "voice": "male_us",
            "text": "Only if you believe a nineteenth-century coastal dialect should sound as if it were overheard on a commuter bus in Clapham. Smoothing every awkward idiom into spotless domestic prose strips away the very friction that made the source text electric."
          },
          {
            "qId": "d20261226-c2-1-q2",
            "speaker": "Marta",
            "voice": "female_au",
            "text": "Whenever a film adaptation drops an interior monologue, purists lament that the director betrayed the novelist."
          },
          {
            "qId": "d20261226-c2-1-q2",
            "speaker": "Hugh",
            "voice": "male_uk",
            "text": "I find that verdict curiously ungenerous. Cinema isn't a photocopy machine for syntax; a lingering close-up on an untouched teacup can shoulder precisely the emotional freight that three pages of prose carried on the page, albeit in a different currency."
          },
          {
            "qId": "d20261226-c2-1-q3",
            "speaker": "Yasmin",
            "voice": "female_us",
            "text": "Don't footnotes rescue the jokes and historical puns that evaporate when translated across centuries?"
          },
          {
            "qId": "d20261226-c2-1-q3",
            "speaker": "Bernard",
            "voice": "male_au",
            "text": "They rescue the information, certainly, though never the comic timing. Nothing drains the blood from a witty aside faster than instructing a reader to pause mid-sentence, glance downward, and absorb a miniature lecture on municipal tax law."
          },
          {
            "qId": "d20261226-c2-1-q4",
            "speaker": "Camilla",
            "voice": "female_uk",
            "text": "Didn't the festival commission a strict verse-for-verse rendering of the lyric cycle for opening night?"
          },
          {
            "qId": "d20261226-c2-1-q4",
            "speaker": "Ravi",
            "voice": "male_us",
            "text": "The board voted for strict rhyme initially, fearing donors would call free verse lazy. Yet once the actors rehearsed those forced inversions aloud, the lines sounded comical rather than mournful—so the artistic team quietly commissioned a leaner, unrhymed version that preserves the original cadence instead."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c2-1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What objection does Gabriel raise to the publisher's praise of the translation?",
            "options": [
              "Nineteenth-century coastal fiction requires archaic spelling throughout modern editions",
              "British publishers should avoid marketing foreign classics to London commuters",
              "Overly polished domestication erases the distinctive texture and strangeness of the original",
              "Idiom errors accidentally introduced regional slang from southern England"
            ],
            "answer": 2,
            "evidence": "Smoothing every awkward idiom into spotless domestic prose strips away the very friction that made the source text electric.",
            "whyWrong": {
              "0": "Sai: Gabriel không đòi giữ chính tả cổ mà phản đối việc mài phẳng mọi góc cạnh lạ của nguyên tác.",
              "1": "Sai: hình ảnh xe buýt Clapham chỉ dùng mỉa mai sự nội địa hóa quá mức, không phải bàn về chiến lược quảng bá.",
              "3": "Sai: không phải lỗi vô tình trộn tiếng lóng mà là sự thuần hóa văn phong có chủ đích cho 'mượt mà'."
            },
            "fixTip": "Giải mã cặp đối lập 'spotless domestic prose' với 'the very friction that made the source text electric' để nắm luận điểm chống thuần hóa quá đà.",
            "vocabTags": [
              "glowing endorsement",
              "domestic prose",
              "strips away",
              "friction"
            ]
          },
          {
            "id": "d20261226-c2-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What central claim does Hugh make about adapting literary prose for the screen?",
            "options": [
              "Directors should retain lengthy voice-overs to protect novelists' original sentences",
              "Visual storytelling can achieve comparable emotional resonance through entirely different means",
              "Most film adaptations fail because audiences ignore subtle household props",
              "Literary purists usually approve of adaptations that omit minor tea-table scenes"
            ],
            "answer": 1,
            "evidence": "a lingering close-up on an untouched teacup can shoulder precisely the emotional freight that three pages of prose carried on the page, albeit in a different currency.",
            "whyWrong": {
              "0": "Sai: ông phản bác quan điểm coi điện ảnh như 'máy photocopy cú pháp' phải sao chép y nguyên lời thoại.",
              "2": "Sai: ông dùng hình ảnh chén trà chưa uống để ca ngợi khả năng truyền cảm của đạo cụ chứ không chê khán giả lờ đi.",
              "3": "Sai: không có ý nào nói giới bảo thủ hoan nghênh việc cắt cảnh bàn trà."
            },
            "fixTip": "Nắm ẩn dụ 'in a different currency' (bằng một loại ngôn ngữ/đơn vị khác) để hiểu ý tương đương cảm xúc khác phương tiện.",
            "vocabTags": [
              "curiously ungenerous",
              "photocopy machine for syntax",
              "emotional freight",
              "different currency"
            ]
          },
          {
            "id": "d20261226-c2-1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "According to Bernard, what can footnotes never recover from an older humorous text?",
            "options": [
              "The spontaneous pace and comic effect of the original wit",
              "The lexical accuracy of sixteenth-century tax documents",
              "The historical definitions behind obsolete municipal regulations",
              "The exact spelling variations across competing early manuscripts"
            ],
            "answer": 0,
            "evidence": "They rescue the information, certainly, though never the comic timing.",
            "whyWrong": {
              "1": "Sai: không nói chú thích thất bại ở độ chuẩn xác từ vựng hành chính.",
              "2": "Sai: chú thích cứu được phần thông tin bối cảnh ('rescue the information'), kể cả giải thích luật thuế.",
              "3": "Sai: không hề nhắc chuyện đối chiếu chính tả giữa các bản thảo cổ."
            },
            "fixTip": "Tách rõ thứ được giữ ('information') với thứ bị mất ('never the comic timing') trong câu nhượng bộ 'certainly, though never...'.",
            "vocabTags": [
              "comic timing",
              "drains the blood from",
              "witty aside",
              "evaporate"
            ]
          },
          {
            "id": "d20261226-c2-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which translation was ultimately commissioned for the festival's opening night?",
            "options": [
              "A strict verse-for-verse version preserving the original rhyme scheme",
              "A prose synopsis narrated offstage between orchestral movements",
              "A bilingual recital pairing archaic inversions with donor commentary",
              "A leaner, unrhymed script designed to retain the poem's rhythmic flow"
            ],
            "answer": 3,
            "evidence": "so the artistic team quietly commissioned a leaner, unrhymed version that preserves the original cadence instead.",
            "whyWrong": {
              "0": "Sai: bản dịch giữ chặt vần điệu là quyết định ban đầu của ban quản trị nhưng khi tập đọc lại nghe gượng gạo buồn cười.",
              "1": "Sai: bài không đề cập bản tóm tắt văn xuôi xen giữa phần nhạc giao hưởng.",
              "2": "Sai: không nhắc chuyện ngâm song ngữ kèm bình luận của nhà tài trợ."
            },
            "fixTip": "Nghe kỹ kết quả chuyển hướng 'so the artistic team quietly commissioned... instead' sau phản ứng khi diễn tập.",
            "vocabTags": [
              "verse-for-verse",
              "forced inversions",
              "mournful",
              "cadence"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Literary Translation Lecture",
        "instructions": "You will hear comparative-literature scholar Prof. Arthur Pendelton examining translational loss across archival editions and adaptations. For questions 5–8, complete the sentences with a word or short phrase.",
        "formTitle": "Afterlives of the Text — Archival & Aesthetic Notes",
        "script": [
          {
            "qId": "d20261226-c2-1-q5",
            "speaker": "Prof. Arthur Pendelton",
            "voice": "male_uk",
            "text": "Our comparative archive initially catalogued forty-two English renderings of the epic published since eighteen ninety. Once abridgements aimed solely at children were excluded, only nineteen full-length literary translations remained for close reading."
          },
          {
            "qId": "d20261226-c2-1-q6",
            "speaker": "Prof. Arthur Pendelton",
            "voice": "male_uk",
            "text": "Examining manuscript margins reveals just how swiftly rhythm collapses under compression. When a prominent stage adaptation trimmed nearly thirty-five percent of the opening act's silences, test audiences described the protagonist as irritable rather than grief-stricken."
          },
          {
            "qId": "d20261226-c2-1-q7",
            "speaker": "Prof. Arthur Pendelton",
            "voice": "male_uk",
            "text": "Lexical loss is rarely confined to obscure flora or forgotten tools. Far more pervasive is what theorists term register flattening—the quiet tendency of timid translations to smooth discordant class accents into one polite, uniform dialect."
          },
          {
            "qId": "d20261226-c2-1-q8",
            "speaker": "Prof. Arthur Pendelton",
            "voice": "male_uk",
            "text": "Even authoritative bilingual editions remain vulnerable to false equivalence. Readers should never assume that a literal dictionary match automatically carries the cultural resonance embedded in a mother tongue."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c2-1-q5",
            "num": 5,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Excluding children's abridgements, researchers analysed ______ unabridged English translations.",
            "answer": "19",
            "accept": [
              "19",
              "nineteen"
            ],
            "hint": "Số lượng bản dịch văn học đầy đủ còn lại sau khi loại các bản rút gọn cho thiếu nhi.",
            "evidence": "only nineteen full-length literary translations remained for close reading.",
            "whyWrong": "Dễ ghi nhầm '42' là tổng số bản lưu trữ ban đầu ('initially catalogued forty-two') hoặc '1890' là năm xuất bản.",
            "fixTip": "Chú ý trọng âm nine-TEEN (19) phân biệt với NINE-ty (90) và cụm lọc 'only... remained'.",
            "vocabTags": [
              "abridgements",
              "full-length",
              "close reading",
              "renderings"
            ]
          },
          {
            "id": "d20261226-c2-1-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "After a stage version cut almost ______ of the opening act's pauses, the lead character felt impatient instead of grieving.",
            "answer": "35%",
            "accept": [
              "35%",
              "35 percent",
              "thirty-five percent",
              "thirty five percent"
            ],
            "hint": "Tỷ lệ khoảng lặng ở hồi mở màn bị cắt bỏ khiến cảm xúc nhân vật biến đổi.",
            "evidence": "When a prominent stage adaptation trimmed nearly thirty-five percent of the opening act's silences",
            "whyWrong": "Cẩn thận nghe nhầm sang 53% hoặc quên ký hiệu '%' / từ 'percent' đứng sau con số.",
            "fixTip": "Khớp 'cut almost' với 'trimmed nearly' và ghi đầy đủ tỷ lệ phần trăm '35%'.",
            "vocabTags": [
              "stage adaptation",
              "trimmed",
              "grief-stricken",
              "irritable"
            ]
          },
          {
            "id": "d20261226-c2-1-q7",
            "num": 7,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Theorists use the term ______ to describe smoothing distinct social dialects into a single polite style.",
            "answer": "register flattening",
            "accept": [
              "register flattening"
            ],
            "hint": "Thuật ngữ lý thuyết dịch thuật chỉ hiện tượng làm phẳng sắc thái giọng điệu giai tầng.",
            "evidence": "Far more pervasive is what theorists term register flattening—the quiet tendency of timid translations to smooth discordant class accents into one polite, uniform dialect.",
            "whyWrong": "Dễ ghi nhầm 'uniform dialect' (kết quả đầu ra) hoặc 'lexical loss' (khái niệm ở câu trước) thay vì đúng thuật ngữ 'register flattening'.",
            "fixTip": "Bám sát tín hiệu giới thiệu thuật ngữ 'what theorists term ______' ngay trước dấu gạch ngang giải thích.",
            "vocabTags": [
              "lexical loss",
              "register flattening",
              "discordant",
              "uniform dialect"
            ]
          },
          {
            "id": "d20261226-c2-1-q8",
            "num": 8,
            "type": "gap",
            "skill": "negation",
            "prompt": "Readers should not assume that a ______ automatically preserves the native cultural weight of a phrase.",
            "answer": "literal dictionary match",
            "accept": [
              "literal dictionary match",
              "dictionary match"
            ],
            "hint": "Cách đối chiếu từng từ thuần nghĩa từ điển không tự động giữ được âm hưởng văn hóa.",
            "evidence": "Readers should never assume that a literal dictionary match automatically carries the cultural resonance embedded in a mother tongue.",
            "whyWrong": "Dễ điền nhầm 'false equivalence' (tên hiện tượng sai lệch) hoặc 'cultural resonance' (thứ bị đánh mất, đã paraphrase thành 'native cultural weight').",
            "fixTip": "Ánh xạ cấu trúc 'should not assume that a ______' trực tiếp sang 'should never assume that a...'.",
            "vocabTags": [
              "false equivalence",
              "literal dictionary match",
              "cultural resonance",
              "embedded"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Symposium Roundtable",
        "instructions": "You will hear a literary symposium chaired by Harriet Shaw with translator Prof. Eduardo Mendes and adaptation scholar Dr. Zoe Gallagher. For questions 9–12, choose the best answer (A, B, C or D).",
        "script": [
          {
            "qId": "d20261226-c2-1-q9",
            "speaker": "Harriet Shaw",
            "voice": "female_uk",
            "text": "Eduardo, your essays bristle at calling translational loss a tragedy. Why push back against such a foundational metaphor?"
          },
          {
            "qId": "d20261226-c2-1-q9",
            "speaker": "Prof. Eduardo Mendes",
            "voice": "male_us",
            "text": "Because mourning loss presupposes that an original text possessed one sealed, immutable essence waiting to be smuggled intact across borders. Every translation certainly surrenders local echoes, yet simultaneously unlocks resonances dormant even inside the source language—treating it solely as deficit blinds us to its generative afterlife."
          },
          {
            "qId": "d20261226-c2-1-q10",
            "speaker": "Harriet Shaw",
            "voice": "female_uk",
            "text": "Zoe, critics routinely acclaim television adaptations that shoot on original cobblestone streets with period costumes. Does that guarantee aesthetic fidelity?"
          },
          {
            "qId": "d20261226-c2-1-q10",
            "speaker": "Dr. Zoe Gallagher",
            "voice": "female_au",
            "text": "Quite often it masks the very opposite. Obsessing over museum-grade brooches and authentic door-knockers buys surface credibility while allowing screenwriters to sand down morally ambiguous endings into tidy therapeutic closure."
          },
          {
            "qId": "d20261226-c2-1-q11",
            "speaker": "Harriet Shaw",
            "voice": "female_uk",
            "text": "There's growing buzz around neural translation engines handling draft literary prose before human editors polish the voice. Eduardo, could that finally eliminate translator fatigue?"
          },
          {
            "qId": "d20261226-c2-1-q11",
            "speaker": "Prof. Eduardo Mendes",
            "voice": "male_us",
            "text": "The software sales decks promised we'd shave forty percent off turnaround times and keep nuance intact. In our studio pilot, however, editors spent longer unravelling plausible-sounding misreadings than translating from blank paper—statistical fluency turns out to be remarkably seductive precisely because it hides its subtle blunders."
          },
          {
            "qId": "d20261226-c2-1-q12",
            "speaker": "Harriet Shaw",
            "voice": "female_uk",
            "text": "Let's finish with a provocative thought, Zoe: if every act of translation and adaptation necessarily alters the work, what duty does the adapter actually owe the source?"
          },
          {
            "qId": "d20261226-c2-1-q12",
            "speaker": "Dr. Zoe Gallagher",
            "voice": "female_au",
            "text": "Not slavish obedience to letter or chronology, which merely produces an embalmed exhibit. I'd frame the obligation as lucid hospitality—making your own interpretive choices transparent enough that the audience senses a dialogue between two distinct voices rather than one quietly overwriting the other."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c2-1-q9",
            "num": 9,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why does Professor Mendes object to framing translation strictly as 'loss'?",
            "options": [
              "It discourages publishers from paying royalties to living foreign novelists",
              "It assumes a fixed singular meaning and overlooks creative gains generated in the target language",
              "It proves bilingual editions convey every local echo without any surrender",
              "It implies modern readers reject historical works set across national borders"
            ],
            "answer": 1,
            "evidence": "treating it solely as deficit blinds us to its generative afterlife.",
            "whyWrong": {
              "0": "Sai: không hề nhắc đến tiền bản quyền tác giả nước ngoài còn sống.",
              "2": "Sai: chính ông thừa nhận bản dịch luôn đánh rơi âm vang địa phương ('certainly surrenders local echoes').",
              "3": "Sai: ông không bàn tới việc độc giả hiện đại quay lưng với tác phẩm lịch sử."
            },
            "fixTip": "Gom cả hai vế lập luận 'immutable essence' (giả định cứng nhắc bị bác bỏ) và 'generative afterlife' (sức sống sáng tạo mới).",
            "vocabTags": [
              "immutable essence",
              "smuggled intact",
              "dormant",
              "generative afterlife"
            ]
          },
          {
            "id": "d20261226-c2-1-q10",
            "num": 10,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Dr. Gallagher imply about lavish period costumes and authentic locations?",
            "options": [
              "They can disguise a failure to honour the moral complexity of the source",
              "They prevent screenwriters from making any structural cuts to classic novels",
              "They guarantee high critical acclaim only when paired with literal dialogue",
              "They drain production budgets before sound designers can mix exterior streets"
            ],
            "answer": 0,
            "evidence": "Obsessing over museum-grade brooches and authentic door-knockers buys surface credibility while allowing screenwriters to sand down morally ambiguous endings into tidy therapeutic closure.",
            "whyWrong": {
              "1": "Sai: ngược lại; chúng tạo vỏ bọc để biên kịch gọt giũa lại kết thúc mơ hồ cho gọn gàng.",
              "2": "Sai: bà không đặt ra điều kiện kèm lời thoại dịch sát nghĩa mới được khen ngợi.",
              "3": "Sai: bài không đề cập ngân sách thiết kế âm thanh ngoại cảnh."
            },
            "fixTip": "Đối chiếu 'surface credibility' (vẻ ngoài thuyết phục) với 'sand down morally ambiguous endings' (mài nhẵn chiều sâu đạo đức).",
            "vocabTags": [
              "surface credibility",
              "sand down",
              "morally ambiguous",
              "therapeutic closure"
            ]
          },
          {
            "id": "d20261226-c2-1-q11",
            "num": 11,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What happened in Eduardo's studio pilot using neural translation drafts?",
            "options": [
              "Turnaround times fell by forty percent with virtually zero loss of literary nuance",
              "Translators abandoned the software mainly due to copyright litigation over drafts",
              "Editors took more time repairing convincing-looking errors than translating fresh",
              "The engine produced obviously garbled syntax that editors rejected on sight"
            ],
            "answer": 2,
            "evidence": "editors spent longer unravelling plausible-sounding misreadings than translating from blank paper",
            "whyWrong": {
              "0": "Sai: rút ngắn 40% thời gian chỉ là lời hứa trên tài liệu bán hàng ('software sales decks promised'), không phải kết quả thực tế.",
              "1": "Sai: không đề cập tranh chấp bản quyền đối với bản nháp.",
              "3": "Sai: lỗi nguy hiểm vì câu văn trôi chảy rất thuyết phục ('plausible-sounding', 'statistical fluency') chứ không hề lủng củng dễ nhận ra."
            },
            "fixTip": "Tách lời quảng cáo 'sales decks promised...' khỏi thực tế thử nghiệm 'In our studio pilot, however...'.",
            "vocabTags": [
              "sales decks",
              "unravelling",
              "plausible-sounding",
              "statistical fluency"
            ]
          },
          {
            "id": "d20261226-c2-1-q12",
            "num": 12,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Dr. Gallagher mean by recommending 'lucid hospitality' in adaptation?",
            "options": [
              "Preserving every chapter order literally so scholars can compare texts line by line",
              "Inviting the original author to co-author closing scenes during live Q&As",
              "Eliminating the adapter's creative voice until the source feels untouched",
              "Making interpretive departures visible so source and adaptation converse openly"
            ],
            "answer": 3,
            "evidence": "making your own interpretive choices transparent enough that the audience senses a dialogue between two distinct voices rather than one quietly overwriting the other.",
            "whyWrong": {
              "0": "Sai: bà bác bỏ việc tuân thủ mù quáng câu chữ hay trình tự ('slavish obedience to letter or chronology').",
              "1": "Sai: không nhắc chuyện mời tác giả gốc đồng viết cảnh kết trong buổi hỏi đáp.",
              "2": "Sai: bà trân trọng cuộc đối thoại giữa hai tiếng nói riêng biệt chứ không bắt người chuyển thể xóa bỏ dấu ấn."
            },
            "fixTip": "Giải thích cụm 'lucid hospitality' bằng phần định nghĩa ngay sau dấu gạch ngang: minh bạch hóa lựa chọn diễn giải để hai giọng nói đối thoại.",
            "vocabTags": [
              "slavish obedience",
              "embalmed exhibit",
              "lucid hospitality",
              "overwriting"
            ]
          }
        ]
      }
    ]
  }
];
})();

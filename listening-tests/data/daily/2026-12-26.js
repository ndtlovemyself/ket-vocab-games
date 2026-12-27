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
    "durationMin": 20,
    "title": "Birthday Party Cake & Pet Shop Visit",
    "topic": "Celebrations & Pets",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Party & Pet Shop Dialogues",
        "instructions": "Nghe 5 đoạn hội thoại ngắn về tiệc sinh nhật và cửa hàng thú cưng, rồi chọn đáp án đúng (A, B hoặc C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-a1-1-q1",
            "speaker": "Mum",
            "voice": "female_uk",
            "text": "Tom, we need to order Lily's birthday cake today. Should we ask for chocolate?"
          },
          {
            "qId": "d20261226-a1-1-q1",
            "speaker": "Tom",
            "voice": "male_uk",
            "text": "She wanted chocolate last year, but this time she asked for a fresh strawberry cake with cream."
          },
          {
            "qId": "d20261226-a1-1-q1",
            "speaker": "Mum",
            "voice": "female_uk",
            "text": "Good idea. I will also ask for a little lemon biscuit on the side for Grandpa."
          },
          {
            "qId": "d20261226-a1-1-q2",
            "speaker": "Lisa",
            "voice": "female_us",
            "text": "Dad, are the guests coming to our garden party at three o'clock?"
          },
          {
            "qId": "d20261226-a1-1-q2",
            "speaker": "Dad",
            "voice": "male_us",
            "text": "Your cousins are arriving at two thirty to hang balloons, and the party officially begins at three thirty."
          },
          {
            "qId": "d20261226-a1-1-q2",
            "speaker": "Lisa",
            "voice": "female_us",
            "text": "Great, that gives us an extra hour to finish putting out the chairs."
          },
          {
            "qId": "d20261226-a1-1-q3",
            "speaker": "Zoe",
            "voice": "female_au",
            "text": "Hi Sam! Are you taking the bus to Sunny Pet Shop this morning?"
          },
          {
            "qId": "d20261226-a1-1-q3",
            "speaker": "Sam",
            "voice": "male_au",
            "text": "No, it is a dry morning, so I ride my bike there every Saturday with my helmet on."
          },
          {
            "qId": "d20261226-a1-1-q3",
            "speaker": "Zoe",
            "voice": "female_au",
            "text": "Nice! My dad is driving me in his taxi later, so see you there."
          },
          {
            "qId": "d20261226-a1-1-q4",
            "speaker": "Shopkeeper",
            "voice": "male_uk",
            "text": "Welcome in, Ben! We have cute white rabbits, bright goldfish, and noisy green parrots today."
          },
          {
            "qId": "d20261226-a1-1-q4",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "The rabbits and goldfish look lovely, but I definitely do not want a parrot because it talks too loudly at night."
          },
          {
            "qId": "d20261226-a1-1-q4",
            "speaker": "Shopkeeper",
            "voice": "male_uk",
            "text": "That makes sense if you like a quiet bedroom."
          },
          {
            "qId": "d20261226-a1-1-q5",
            "speaker": "Mia",
            "voice": "female_uk",
            "text": "Listen, Leo! Those tiny puppies are barking near the window, and look at all those bags of cat food."
          },
          {
            "qId": "d20261226-a1-1-q5",
            "speaker": "Leo",
            "voice": "male_au",
            "text": "Oh, and the blue bird cages are next to the fish tanks. Let's look at the kittens first!"
          },
          {
            "qId": "d20261226-a1-1-q5",
            "speaker": "Mia",
            "voice": "female_uk",
            "text": "Okay, walk slowly so we don't scare them."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a1-1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What kind of birthday cake do Mum and Tom decide to order for Lily?",
            "options": [
              "Chocolate",
              "Strawberry",
              "Lemon"
            ],
            "answer": 1,
            "evidence": "this time she asked for a fresh strawberry cake with cream",
            "whyWrong": {
              "0": "Bánh sô-cô-la là loại Lily muốn năm ngoái, không phải năm nay.",
              "2": "Vị chanh chỉ nhắc tới bánh quy nhỏ cho ông chứ không phải bánh sinh nhật."
            },
            "fixTip": "Nghe kỹ cụm chuyển ý 'but this time' để tách lựa chọn cũ ra khỏi quyết định hiện tại.",
            "vocabTags": [
              "birthday cake",
              "strawberry",
              "cream"
            ]
          },
          {
            "id": "d20261226-a1-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What time does the garden birthday party start?",
            "options": [
              "2:30",
              "3:00",
              "3:30"
            ],
            "answer": 2,
            "evidence": "the party officially begins at three thirty",
            "whyWrong": {
              "0": "2:30 là giờ anh chị em họ đến sớm để phụ treo bóng bay.",
              "1": "3:00 chỉ là giờ Lisa đoán hỏi lại bố chứ không phải giờ bắt đầu."
            },
            "fixTip": "Phân biệt giờ đến chuẩn bị và giờ 'officially begins' khi câu hỏi có nhiều mốc thời gian.",
            "vocabTags": [
              "three thirty",
              "balloons",
              "arriving"
            ]
          },
          {
            "id": "d20261226-a1-1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How does Sam travel to Sunny Pet Shop on Saturdays?",
            "options": [
              "By bicycle",
              "By bus",
              "By taxi"
            ],
            "answer": 0,
            "evidence": "I ride my bike there every Saturday",
            "whyWrong": {
              "1": "Sam đã trả lời 'No' khi Zoe hỏi cậu ấy có đi xe buýt không.",
              "2": "Taxi là cách bố của Zoe định đưa Zoe đi sau đó."
            },
            "fixTip": "Ghi nhớ cụm đồng nghĩa: 'ride my bike' tương ứng với đáp án 'by bicycle'.",
            "vocabTags": [
              "ride my bike",
              "bicycle",
              "pet shop"
            ]
          },
          {
            "id": "d20261226-a1-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which animal does Ben NOT want to buy?",
            "options": [
              "A rabbit",
              "A parrot",
              "A goldfish"
            ],
            "answer": 1,
            "evidence": "I definitely do not want a parrot",
            "whyWrong": {
              "0": "Ben khen những chú thỏ trắng trông rất đáng yêu.",
              "2": "Ben cũng thấy cá vàng đẹp chứ không từ chối mua."
            },
            "fixTip": "Chú ý từ phủ định mạnh 'definitely do not want' và lý do đi kèm phía sau.",
            "vocabTags": [
              "parrot",
              "goldfish",
              "rabbit"
            ]
          },
          {
            "id": "d20261226-a1-1-q5",
            "num": 5,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Where are Mia and Leo right now?",
            "options": [
              "At a flower shop",
              "At a pet shop",
              "At a clothes shop"
            ],
            "answer": 1,
            "evidence": "Those tiny puppies are barking near the window, and look at all those bags of cat food",
            "whyWrong": {
              "0": "Không có chi tiết nào liên quan đến hoa hay cây cảnh.",
              "2": "Hai bạn nhắc đến cún con, thức ăn cho mèo, lồng chim và bể cá chứ không phải quần áo."
            },
            "fixTip": "Kết nối các từ gợi ý như 'puppies', 'cat food', 'bird cages', 'fish tanks' để suy ra địa điểm.",
            "vocabTags": [
              "puppies",
              "cat food",
              "bird cages"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Birthday Cake Order Form",
        "instructions": "Nghe cuộc gọi đặt bánh sinh nhật và điền một từ hoặc một con số vào mỗi chỗ trống.",
        "formTitle": "Happy Oven Bakery — Birthday Cake Order",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-a1-1-q6",
            "speaker": "Baker",
            "voice": "male_uk",
            "text": "Good morning, Happy Oven Bakery. How can I help you with your party order today?"
          },
          {
            "qId": "d20261226-a1-1-q6",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Hello! I want a birthday cake for my daughter Maya. She is turning 9 next week, so please add 9 candles on top."
          },
          {
            "qId": "d20261226-a1-1-q7",
            "speaker": "Baker",
            "voice": "male_uk",
            "text": "Lovely! Would you like pink frosting on the cake?"
          },
          {
            "qId": "d20261226-a1-1-q7",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "I thought about pink at first, but Maya's favourite colour is yellow, so let's make the whole cake yellow."
          },
          {
            "qId": "d20261226-a1-1-q8",
            "speaker": "Baker",
            "voice": "male_uk",
            "text": "Yellow looks very sunny! When do you want to collect it? Saturday morning?"
          },
          {
            "qId": "d20261226-a1-1-q8",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "No, the party is on Saturday, so I want to pick it up the day before Saturday, on Friday afternoon."
          },
          {
            "qId": "d20261226-a1-1-q9",
            "speaker": "Baker",
            "voice": "male_uk",
            "text": "Got it. A medium cake is normally twenty pounds, but with your birthday discount the total price is eighteen pounds."
          },
          {
            "qId": "d20261226-a1-1-q10",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Thank you so much. Oh, one more thing: please put no nuts inside the cake because one of Maya's friends cannot eat them."
          },
          {
            "qId": "d20261226-a1-1-q10",
            "speaker": "Baker",
            "voice": "male_uk",
            "text": "No problem at all. We will keep it completely nut-free and see you then."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a1-1-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Number of candles on the cake: ______",
            "hint": "Một con số (vd: 8)",
            "answer": "9",
            "accept": [
              "9",
              "nine"
            ],
            "evidence": "please add 9 candles on top",
            "whyWrong": "Dễ nhầm nếu nghe vội sang số tuổi của bạn hoặc ghi thêm chữ 'candles' vào chỗ trống.",
            "fixTip": "Nghe kỹ con số đi ngay trước danh từ 'candles' và chỉ điền số vào ô trống.",
            "vocabTags": [
              "candles",
              "daughter",
              "turning nine"
            ]
          },
          {
            "id": "d20261226-a1-1-q7",
            "num": 7,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Main colour of the birthday cake: ______",
            "hint": "Một màu sắc",
            "answer": "yellow",
            "accept": [
              "yellow",
              "Yellow"
            ],
            "evidence": "let's make the whole cake yellow",
            "whyWrong": "Bẫy là màu 'pink' được người làm bánh gợi ý trước và Claire cũng nghĩ tới ban đầu nhưng đã đổi ý.",
            "fixTip": "Đợi hết câu sau từ 'but' để ghi đúng màu cuối cùng khách chốt đơn.",
            "vocabTags": [
              "frosting",
              "favourite colour",
              "yellow"
            ]
          },
          {
            "id": "d20261226-a1-1-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Pick-up day before the weekend: ______",
            "hint": "Thứ trong tuần (vd: Monday)",
            "answer": "Friday",
            "accept": [
              "Friday",
              "friday"
            ],
            "evidence": "pick it up the day before Saturday, on Friday afternoon",
            "whyWrong": "Saturday là ngày tổ chức tiệc, còn câu hỏi hỏi ngày lấy bánh trước cuối tuần.",
            "fixTip": "Nghe cụm diễn giải 'the day before Saturday' và đối chiếu trực tiếp với tên thứ đi kèm.",
            "vocabTags": [
              "pick it up",
              "Friday afternoon",
              "day before"
            ]
          },
          {
            "id": "d20261226-a1-1-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Final cake price: £______",
            "hint": "Một con số (vd: 15)",
            "answer": "18",
            "accept": [
              "18",
              "£18",
              "eighteen",
              "18 pounds"
            ],
            "evidence": "the total price is eighteen pounds",
            "whyWrong": "20 bảng là giá gốc bình thường trước khi áp dụng giảm giá sinh nhật.",
            "fixTip": "Nghe cụm 'normally ... but with your discount' để chọn đúng số tiền thực trả.",
            "vocabTags": [
              "discount",
              "total price",
              "eighteen pounds"
            ]
          },
          {
            "id": "d20261226-a1-1-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "Food NOT to put inside the cake: ______",
            "hint": "Tên một loại hạt/thức ăn",
            "answer": "nuts",
            "accept": [
              "nuts",
              "Nuts",
              "nut"
            ],
            "evidence": "please put no nuts inside the cake",
            "whyWrong": "Nhiều bạn nghe chữ 'no' rồi bỏ qua hoặc ghi sai thành tên thực phẩm khác.",
            "fixTip": "Chú ý cấu trúc phủ định 'put no ... inside' để bắt chính xác thứ cần loại trừ.",
            "vocabTags": [
              "nuts",
              "inside",
              "nut-free"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3: Pet Shop & Party Corner Choices",
        "instructions": "Nghe hai người nói chuyện về 5 bạn nhỏ đi cửa hàng thú cưng và góc tiệc. Nối mỗi bạn (11–15) với món đồ hoặc thú cưng đúng (A–G).",
        "matchingHeading": "What does each child choose?",
        "multiExtract": false,
        "options": [
          {
            "key": "A",
            "text": "White rabbit"
          },
          {
            "key": "B",
            "text": "Orange goldfish"
          },
          {
            "key": "C",
            "text": "Blue balloon pack"
          },
          {
            "key": "D",
            "text": "Puppy toy ball"
          },
          {
            "key": "E",
            "text": "Hamster cage"
          },
          {
            "key": "F",
            "text": "Cat picture book"
          },
          {
            "key": "G",
            "text": "Bird seed box"
          }
        ],
        "script": [
          {
            "qId": "d20261226-a1-1-q11",
            "speaker": "Hannah",
            "voice": "female_au",
            "text": "Uncle Pete, taking all five children to Sunny Pet Shop was so much fun! Noah went straight to the white rabbit and held it gently because he wanted a quiet furry pet."
          },
          {
            "qId": "d20261226-a1-1-q12",
            "speaker": "Uncle Pete",
            "voice": "male_au",
            "text": "Yes, he loved those long ears! Sophie looked at the metal hamster cage first, but her bedroom is too small, so she chose a little orange goldfish in a bowl instead."
          },
          {
            "qId": "d20261226-a1-1-q13",
            "speaker": "Hannah",
            "voice": "female_au",
            "text": "And Jack did not pick a live animal this time. He is crazy about reading, so he bought something with big colourful photos of baby kittens to look at in bed."
          },
          {
            "qId": "d20261226-a1-1-q14",
            "speaker": "Uncle Pete",
            "voice": "male_au",
            "text": "That suits Jack well! Amira wanted to help decorate the garden table for the birthday picnic, so she picked the blue bags we will blow up and tie to the chairs."
          },
          {
            "qId": "d20261226-a1-1-q15",
            "speaker": "Hannah",
            "voice": "female_au",
            "text": "What about Toby? He told me he came mainly because two tiny robins visit his window every morning and he wanted to keep feeding them."
          },
          {
            "qId": "d20261226-a1-1-q15",
            "speaker": "Uncle Pete",
            "voice": "male_au",
            "text": "So he grabbed the yellow box of seeds for them. Everyone left smiling!"
          }
        ],
        "questions": [
          {
            "id": "d20261226-a1-1-q11",
            "num": 11,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Noah",
            "answer": "A",
            "evidence": "Noah went straight to the white rabbit and held it gently",
            "whyWrong": "Dễ nhầm sang D hoặc E nếu không theo sát tên nhân vật 'Noah' và cụm 'white rabbit'.",
            "fixTip": "Nghe tên từng bạn rồi bắt ngay danh từ chính chỉ món đồ bạn đó giữ hoặc mua.",
            "vocabTags": [
              "white rabbit",
              "gently",
              "furry pet"
            ]
          },
          {
            "id": "d20261226-a1-1-q12",
            "num": 12,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Sophie",
            "answer": "B",
            "evidence": "she chose a little orange goldfish in a bowl instead",
            "whyWrong": "Bẫy rất mạnh là E (hamster cage) vì Sophie xem chuồng chuột trước nhưng phòng quá nhỏ nên không mua.",
            "fixTip": "Khi nghe từ 'instead', bỏ ngay phương án đứng trước và chọn món được nhắc sau.",
            "vocabTags": [
              "hamster cage",
              "goldfish",
              "instead"
            ]
          },
          {
            "id": "d20261226-a1-1-q13",
            "num": 13,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Jack",
            "answer": "F",
            "evidence": "big colourful photos of baby kittens to look at in bed",
            "whyWrong": "Lời thoại không nói thẳng 'cat picture book' mà diễn tả là sách có ảnh mèo con để đọc trên giường.",
            "fixTip": "Ghép ý 'reading' + 'photos of baby kittens' để nhận ra đúng cụm 'Cat picture book'.",
            "vocabTags": [
              "kittens",
              "colourful photos",
              "reading"
            ]
          },
          {
            "id": "d20261226-a1-1-q14",
            "num": 14,
            "type": "matching",
            "skill": "inference",
            "prompt": "Amira",
            "answer": "C",
            "evidence": "she picked the blue bags we will blow up and tie to the chairs",
            "whyWrong": "Nếu chỉ nghe 'garden table' dễ đoán nhầm sang đồ chơi D; chi tiết 'blow up and tie' chỉ bóng bay.",
            "fixTip": "Từ hành động 'blow up' (thổi phồng) và 'tie to the chairs' suy ra gói bóng bay xanh C.",
            "vocabTags": [
              "decorate",
              "blow up",
              "balloons"
            ]
          },
          {
            "id": "d20261226-a1-1-q15",
            "num": 15,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Toby",
            "answer": "G",
            "evidence": "he grabbed the yellow box of seeds for them",
            "whyWrong": "Vì câu đầu nhắc tới chim cổ đỏ nên có thể lúng túng nếu không chờ câu sau nói rõ 'box of seeds'.",
            "fixTip": "Xâu chuỗi mục đích chính (cho chim ăn sáng) với vật mua (hộp hạt giống) để chốt G.",
            "vocabTags": [
              "robins",
              "feeding",
              "box of seeds"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "tf",
        "title": "Part 4: True or False Statements",
        "instructions": "Nghe 5 đoạn ngắn và chọn Đúng (True) hoặc Sai (False) cho từng câu phát biểu.",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-a1-1-q16",
            "speaker": "Emma",
            "voice": "female_us",
            "text": "Every morning I give my new kitten warm milk in a blue dish. After she eats, I put fresh water beside the sofa so she stays happy."
          },
          {
            "qId": "d20261226-a1-1-q17",
            "speaker": "Lily",
            "voice": "female_uk",
            "text": "Today is my dog Max's birthday! I saw a funny red hat in the shop window, but I did not buy it because he prefers his soft yellow scarf."
          },
          {
            "qId": "d20261226-a1-1-q18",
            "speaker": "Kevin",
            "voice": "male_uk",
            "text": "Don't worry about giving me a lift to the birthday picnic. My flat is only a short walk from the park gate, so I will be there in five minutes."
          },
          {
            "qId": "d20261226-a1-1-q19",
            "speaker": "Rosa",
            "voice": "female_au",
            "text": "My little turtle enjoys playing in the sunny garden, but he is very sleepy. It takes him ten whole minutes just to walk across one small picnic mat."
          },
          {
            "qId": "d20261226-a1-1-q20",
            "speaker": "Omar",
            "voice": "male_us",
            "text": "I planned to bring fizzy cola to Nina's birthday lunch, but Mum reminded me that her friends love fruit, so I am bringing fresh apple juice instead."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a1-1-q16",
            "num": 16,
            "type": "tf",
            "skill": "main_idea",
            "prompt": "This message is mainly about taking care of a new kitten with food and water.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "Every morning I give my new kitten warm milk in a blue dish",
            "whyWrong": {
              "1": "Toàn bộ hai câu đều nói về việc cho mèo con uống sữa ấm và đặt nước sạch hằng sáng nên phát biểu là Đúng."
            },
            "fixTip": "Tóm tắt ý chính của toàn đoạn ngắn thay vì chỉ tập trung vào màu chiếc bát.",
            "vocabTags": [
              "kitten",
              "warm milk",
              "fresh water"
            ]
          },
          {
            "id": "d20261226-a1-1-q17",
            "num": 17,
            "type": "tf",
            "skill": "negation",
            "prompt": "Lily buys a red hat for her dog's birthday.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "I saw a funny red hat in the shop window, but I did not buy it",
            "whyWrong": {
              "0": "Lily chỉ nhìn thấy chiếc mũ đỏ ngoài cửa kính chứ không hề mua nó."
            },
            "fixTip": "Nghe rõ trợ động từ phủ định 'did not buy' để tránh bị lừa bởi danh từ 'red hat'.",
            "vocabTags": [
              "red hat",
              "did not buy",
              "scarf"
            ]
          },
          {
            "id": "d20261226-a1-1-q18",
            "num": 18,
            "type": "tf",
            "skill": "paraphrase",
            "prompt": "Kevin lives very close to the party park.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "My flat is only a short walk from the park gate",
            "whyWrong": {
              "1": "Kevin từ chối đi nhờ xe vì nhà chỉ cách cổng công viên vài phút đi bộ nên đúng là ở rất gần."
            },
            "fixTip": "Ghi nhớ cụm 'only a short walk from' đồng nghĩa với 'very close to'.",
            "vocabTags": [
              "short walk",
              "park gate",
              "very close"
            ]
          },
          {
            "id": "d20261226-a1-1-q19",
            "num": 19,
            "type": "tf",
            "skill": "inference",
            "prompt": "Rosa's pet turtle moves very quickly across the grass.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 1,
            "evidence": "It takes him ten whole minutes just to walk across one small picnic mat",
            "whyWrong": {
              "0": "Mất tận 10 phút chỉ để đi hết một tấm thảm nhỏ nghĩa là chú rùa bò rất chậm."
            },
            "fixTip": "Dùng chi tiết thời gian 'ten whole minutes' cho quãng đường ngắn để suy ra tốc độ chậm.",
            "vocabTags": [
              "turtle",
              "ten whole minutes",
              "picnic mat"
            ]
          },
          {
            "id": "d20261226-a1-1-q20",
            "num": 20,
            "type": "tf",
            "skill": "distractor",
            "prompt": "Omar brings fruit juice to the birthday picnic.",
            "options": [
              "True (Đúng)",
              "False (Sai)"
            ],
            "answer": 0,
            "evidence": "I am bringing fresh apple juice instead",
            "whyWrong": {
              "1": "Nước ngọt có ga chỉ là dự định ban đầu; cuối cùng Omar mang nước táo tươi đúng như phát biểu."
            },
            "fixTip": "Kiểm tra hành động cuối cùng sau từ 'instead' khi câu có thay đổi đồ uống.",
            "vocabTags": [
              "apple juice",
              "fizzy cola",
              "instead"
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
    "durationMin": 30,
    "title": "Bike Repair Shop & Cycling Club Ride",
    "topic": "Hobbies & Transport",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Bike Shop & Club Dialogues",
        "instructions": "Nghe 5 đoạn hội thoại ngắn và chọn đáp án đúng (A, B hoặc C) cho từng câu hỏi.",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-a2-1-q1",
            "speaker": "Mechanic",
            "voice": "male_uk",
            "text": "Ravi, I checked your bicycle. The front wheel and seat are completely fine, so you don't need to worry about them."
          },
          {
            "qId": "d20261226-a2-1-q1",
            "speaker": "Ravi",
            "voice": "male_us",
            "text": "That's good news! What was making that clicking noise when I slowed down?"
          },
          {
            "qId": "d20261226-a2-1-q1",
            "speaker": "Mechanic",
            "voice": "male_uk",
            "text": "It is the rear brake cable. It is badly worn, so I should fit a new one before your weekend ride."
          },
          {
            "qId": "d20261226-a2-1-q2",
            "speaker": "Tina",
            "voice": "female_uk",
            "text": "Excuse me, how much is a basic bike safety check? The sign outside says fifteen pounds."
          },
          {
            "qId": "d20261226-a2-1-q2",
            "speaker": "Clerk",
            "voice": "female_au",
            "text": "Yes, a regular check is fifteen pounds, and a full clean is twenty, but club members only pay twelve pounds with their card."
          },
          {
            "qId": "d20261226-a2-1-q2",
            "speaker": "Tina",
            "voice": "female_uk",
            "text": "Brilliant, here is my club card right here."
          },
          {
            "qId": "d20261226-a2-1-q3",
            "speaker": "Marta",
            "voice": "female_us",
            "text": "Sorry I am so late for the cycling meeting! Did you wait long?"
          },
          {
            "qId": "d20261226-a2-1-q3",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "Only ten minutes. Did you ride to the wrong shop or forget your helmet again?"
          },
          {
            "qId": "d20261226-a2-1-q3",
            "speaker": "Marta",
            "voice": "female_us",
            "text": "Neither! My train stopped outside the station for twenty minutes because of a signal fault."
          },
          {
            "qId": "d20261226-a2-1-q4",
            "speaker": "Supervisor",
            "voice": "male_uk",
            "text": "Before you go inside for coffee, remember to hang your water bottles and pumps on the wooden rack."
          },
          {
            "qId": "d20261226-a2-1-q4",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Okay! Can I lean my bicycle next to the blue gate?"
          },
          {
            "qId": "d20261226-a2-1-q4",
            "speaker": "Supervisor",
            "voice": "male_uk",
            "text": "Only if you fasten it properly. You must never leave unlocked bikes standing in the repair yard."
          },
          {
            "qId": "d20261226-a2-1-q5",
            "speaker": "Dan",
            "voice": "male_us",
            "text": "Are we finishing Saturday's club ride near the library like last month?"
          },
          {
            "qId": "d20261226-a2-1-q5",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "Not this week! We meet at the station first, then cycle south and stop where we can get coffee, cake, and watch boats drifting past along the water."
          },
          {
            "qId": "d20261226-a2-1-q5",
            "speaker": "Dan",
            "voice": "male_us",
            "text": "That sounds like a much nicer view for lunch!"
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What part of Ravi's bicycle needs replacing?",
            "options": [
              "The front wheel",
              "The seat",
              "The rear brake cable"
            ],
            "answer": 2,
            "evidence": "It is the rear brake cable. It is badly worn, so I should fit a new one",
            "whyWrong": {
              "0": "Thợ sửa xe khẳng định bánh trước vẫn hoàn toàn ổn.",
              "1": "Yên xe cũng không có vấn đề gì và không cần thay thế."
            },
            "fixTip": "Loại ngay các bộ phận được xác nhận 'completely fine' và chỉ chốt phần 'fit a new one'.",
            "vocabTags": [
              "rear brake cable",
              "badly worn",
              "fit a new one"
            ]
          },
          {
            "id": "d20261226-a2-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How much does the bike safety check cost with a club card?",
            "options": [
              "£12",
              "£15",
              "£20"
            ],
            "answer": 0,
            "evidence": "club members only pay twelve pounds with their card",
            "whyWrong": {
              "1": "15 bảng là mức giá thông thường cho khách không có thẻ câu lạc bộ.",
              "2": "20 bảng là giá gói rửa xe toàn bộ, không phải kiểm tra an toàn."
            },
            "fixTip": "Ghép chính xác từng mức giá với từng đối tượng khách hàng để không chọn nhầm giá gốc.",
            "vocabTags": [
              "safety check",
              "club members",
              "twelve pounds"
            ]
          },
          {
            "id": "d20261226-a2-1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why is Marta late for the cycling meeting?",
            "options": [
              "She lost her helmet",
              "Her train was delayed",
              "She went to the wrong shop"
            ],
            "answer": 1,
            "evidence": "My train stopped outside the station for twenty minutes because of a signal fault",
            "whyWrong": {
              "0": "Đây chỉ là câu hỏi đoán vui của Ben và Marta đã phủ nhận ('Neither!').",
              "2": "Marta nói rõ không phải đi nhầm cửa hàng mà do sự cố tàu."
            },
            "fixTip": "Hiểu cụm 'stopped outside the station for twenty minutes' chính là cách diễn giải cho 'train was delayed'.",
            "vocabTags": [
              "signal fault",
              "delayed",
              "neither"
            ]
          },
          {
            "id": "d20261226-a2-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What must cyclists NOT leave in the repair yard?",
            "options": [
              "Water bottles",
              "Pumps",
              "Unlocked bikes"
            ],
            "answer": 2,
            "evidence": "You must never leave unlocked bikes standing in the repair yard",
            "whyWrong": {
              "0": "Bình nước được phép treo trên giá gỗ trước khi vào trong.",
              "1": "Ống bơm cũng được treo gọn trên giá gỗ cùng bình nước."
            },
            "fixTip": "Chú ý từ cấm 'must never leave' đi sát ngay trước cụm danh từ đáp án.",
            "vocabTags": [
              "unlocked bikes",
              "repair yard",
              "fasten"
            ]
          },
          {
            "id": "d20261226-a2-1-q5",
            "num": 5,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Where is the Saturday club ride going to finish?",
            "options": [
              "At a riverside cafe",
              "Outside the railway station",
              "Near the town library"
            ],
            "answer": 0,
            "evidence": "get coffee, cake, and watch boats drifting past along the water",
            "whyWrong": {
              "1": "Nhà ga chỉ là điểm tập trung xuất phát lúc đầu chứ không phải điểm kết thúc.",
              "2": "Gần thư viện là lộ trình của tháng trước, không phải tuần này."
            },
            "fixTip": "Gom các gợi ý 'coffee, cake' và 'boats drifting past along the water' để suy ra quán cà phê ven sông.",
            "vocabTags": [
              "boats",
              "along the water",
              "club ride"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Sunday Club Ride Notes",
        "instructions": "Nghe huấn luyện viên Owen thông báo về chuyến đạp xe Chủ nhật và điền thông tin còn thiếu vào phiếu ghi chú.",
        "formTitle": "Riverside Cycling Club — Sunday Ride Notes",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-a2-1-q6",
            "speaker": "Nadia",
            "voice": "female_au",
            "text": "Hi Owen, could you double-check the details for this Sunday's ride so I can post them in the group chat?"
          },
          {
            "qId": "d20261226-a2-1-q6",
            "speaker": "Coach Owen",
            "voice": "male_uk",
            "text": "Of course! We usually meet at eight thirty, but this Sunday we need to meet outside the bike shop at eight fifteen a.m. so we beat the traffic."
          },
          {
            "qId": "d20261226-a2-1-q7",
            "speaker": "Nadia",
            "voice": "female_au",
            "text": "And is it still the thirty-kilometre forest loop?"
          },
          {
            "qId": "d20261226-a2-1-q7",
            "speaker": "Coach Owen",
            "voice": "male_uk",
            "text": "We shortened it because of wet leaves. The total ride distance is now twenty-four kilometres along the flat canal path."
          },
          {
            "qId": "d20261226-a2-1-q8",
            "speaker": "Nadia",
            "voice": "female_au",
            "text": "Good idea. Is Mr. Patel leading the front group again?"
          },
          {
            "qId": "d20261226-a2-1-q8",
            "speaker": "Coach Owen",
            "voice": "male_uk",
            "text": "He is away visiting family, so Mr. Barker is leading us this week. That is spelled B-A-R-K-E-R."
          },
          {
            "qId": "d20261226-a2-1-q9",
            "speaker": "Nadia",
            "voice": "female_au",
            "text": "Got it. What should I remind new riders to wear before leaving?"
          },
          {
            "qId": "d20261226-a2-1-q9",
            "speaker": "Coach Owen",
            "voice": "male_uk",
            "text": "Bright jackets are nice, yet the one rule is that every rider must put on a helmet before we set off."
          },
          {
            "qId": "d20261226-a2-1-q10",
            "speaker": "Nadia",
            "voice": "female_au",
            "text": "Will the club bring spare snacks and gloves if it turns chilly?"
          },
          {
            "qId": "d20261226-a2-1-q10",
            "speaker": "Coach Owen",
            "voice": "male_uk",
            "text": "We have bananas and water ready in the van, though we do not provide gloves, so everyone should bring their own pair."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-1-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Meeting time outside the bike shop: ______ a.m.",
            "hint": "Giờ (vd: 7:45)",
            "answer": "8:15",
            "accept": [
              "8:15",
              "8.15",
              "eight fifteen",
              "quarter past eight"
            ],
            "evidence": "meet outside the bike shop at eight fifteen a.m.",
            "whyWrong": "8:30 là giờ tập trung thông thường mọi tuần, không phải giờ mới của Chủ nhật này.",
            "fixTip": "Nghe cụm 'usually ... but this Sunday' để bắt đúng mốc giờ sớm hơn.",
            "vocabTags": [
              "eight fifteen",
              "beat the traffic",
              "meet outside"
            ]
          },
          {
            "id": "d20261226-a2-1-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Total ride distance: ______ kilometres",
            "hint": "Một con số (vd: 20)",
            "answer": "24",
            "accept": [
              "24",
              "twenty-four",
              "24 km"
            ],
            "evidence": "The total ride distance is now twenty-four kilometres",
            "whyWrong": "30 km là cung đường cũ đã bị rút ngắn vì lá ướt.",
            "fixTip": "Chú ý động từ 'shortened it' và con số đi ngay sau 'is now'.",
            "vocabTags": [
              "shortened",
              "twenty-four kilometres",
              "canal path"
            ]
          },
          {
            "id": "d20261226-a2-1-q8",
            "num": 8,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Ride leader's surname: Mr. ______",
            "hint": "Tên họ tiếng Anh",
            "answer": "Barker",
            "accept": [
              "Barker",
              "barker"
            ],
            "evidence": "Mr. Barker is leading us this week. That is spelled B-A-R-K-E-R",
            "whyWrong": "Dễ viết nhầm thành 'Patel' (người dẫn cũ đang đi vắng) hoặc viết sai chính tả thành 'Parker'.",
            "fixTip": "Viết theo từng chữ cái được đánh vần chậm rãi, đặc biệt kiểm tra chữ B đầu tiên.",
            "vocabTags": [
              "leading",
              "surname",
              "spelled"
            ]
          },
          {
            "id": "d20261226-a2-1-q9",
            "num": 9,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Required item riders must wear before leaving: ______",
            "hint": "Một danh từ số ít",
            "answer": "helmet",
            "accept": [
              "helmet",
              "a helmet",
              "Helmet"
            ],
            "evidence": "every rider must put on a helmet before we set off",
            "whyWrong": "Áo khoác sáng màu chỉ là khuyến khích ('nice'), không phải quy định bắt buộc.",
            "fixTip": "Ghi nhớ 'put on ... before we set off' tương ứng với 'wear before leaving'.",
            "vocabTags": [
              "helmet",
              "set off",
              "put on"
            ]
          },
          {
            "id": "d20261226-a2-1-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "Item NOT supplied by the club: ______",
            "hint": "Một danh từ số nhiều",
            "answer": "gloves",
            "accept": [
              "gloves",
              "Gloves",
              "cycling gloves"
            ],
            "evidence": "we do not provide gloves, so everyone should bring their own pair",
            "whyWrong": "Chuối và nước uống đều có sẵn trên xe hỗ trợ nên không phải thứ bị thiếu.",
            "fixTip": "Nghe cấu trúc 'do not provide ...' để chọn đúng món đồ câu lạc bộ không chuẩn bị sẵn.",
            "vocabTags": [
              "provide",
              "gloves",
              "chilly"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Preparing for the Group Ride",
        "instructions": "Nghe đoạn hội thoại dài giữa Emma và Tariq về chiếc xe đạp đang sửa và chuyến đi cuối tuần, rồi chọn đáp án đúng (A, B hoặc C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-a2-1-q11",
            "speaker": "Tariq",
            "voice": "male_uk",
            "text": "Hi Emma! I heard you dropped your bike at the workshop this morning. Are we still getting it ready for Sunday's group ride?"
          },
          {
            "qId": "d20261226-a2-1-q11",
            "speaker": "Emma",
            "voice": "female_us",
            "text": "Yes, definitely! I am not buying a new bike, I just want my old blue one safe and comfortable before we cycle with the club."
          },
          {
            "qId": "d20261226-a2-1-q12",
            "speaker": "Tariq",
            "voice": "male_uk",
            "text": "Good move. When will the workshop finish fixing it? Wednesday afternoon?"
          },
          {
            "qId": "d20261226-a2-1-q12",
            "speaker": "Emma",
            "voice": "female_us",
            "text": "They promised Wednesday at first, then called to say a part arrived late, so I will pick it up on Thursday evening after work instead."
          },
          {
            "qId": "d20261226-a2-1-q12",
            "speaker": "Tariq",
            "voice": "male_uk",
            "text": "Okay, that still leaves Friday free to do a short test ride."
          },
          {
            "qId": "d20261226-a2-1-q13",
            "speaker": "Emma",
            "voice": "female_us",
            "text": "Right! By the way, I hope our route doesn't cross Miller Hill. The road is open and my lights work fine, but that climb is far too steep for my knees."
          },
          {
            "qId": "d20261226-a2-1-q13",
            "speaker": "Tariq",
            "voice": "male_uk",
            "text": "Don't worry, we are staying down by the canal path this time."
          },
          {
            "qId": "d20261226-a2-1-q14",
            "speaker": "Emma",
            "voice": "female_us",
            "text": "Oh, and the mechanic told me to replace both thin tyres with thicker ones. It cost a bit extra, yet I feel much calmer knowing I probably won't get a flat tyre halfway through the trip."
          },
          {
            "qId": "d20261226-a2-1-q15",
            "speaker": "Tariq",
            "voice": "male_uk",
            "text": "Smart choice! Once we finish cycling on Sunday, why don't we grab a bowl of hot soup and some warm bread at the corner bakery?"
          },
          {
            "qId": "d20261226-a2-1-q15",
            "speaker": "Emma",
            "voice": "female_us",
            "text": "I would love that! My hands are always freezing after a long ride."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-1-q11",
            "num": 11,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What are Emma and Tariq mainly discussing in this conversation?",
            "options": [
              "Buying a brand-new electric bike",
              "Preparing Emma's bicycle for a group ride",
              "Opening a repair shop near the park"
            ],
            "answer": 1,
            "evidence": "just want my old blue one safe and comfortable before we cycle with the club",
            "whyWrong": {
              "0": "Emma nói rõ cô ấy không mua xe đạp mới.",
              "2": "Hai người không nhắc tới việc mở cửa hàng sửa xe."
            },
            "fixTip": "Nghe phần mở đầu để xác định mục tiêu chính xuyên suốt cả bài đối thoại.",
            "vocabTags": [
              "workshop",
              "group ride",
              "comfortable"
            ]
          },
          {
            "id": "d20261226-a2-1-q12",
            "num": 12,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "When will Emma collect her repaired bicycle?",
            "options": [
              "Thursday evening",
              "Wednesday afternoon",
              "Friday morning"
            ],
            "answer": 0,
            "evidence": "I will pick it up on Thursday evening after work instead",
            "whyWrong": {
              "1": "Chiều thứ Tư chỉ là lịch hẹn ban đầu trước khi phụ tùng giao trễ.",
              "2": "Thứ Sáu là ngày dự định đạp thử sau khi đã lấy xe."
            },
            "fixTip": "Bám sát từ 'instead' khi tiệm thông báo dời ngày trả xe.",
            "vocabTags": [
              "part arrived late",
              "pick it up",
              "instead"
            ]
          },
          {
            "id": "d20261226-a2-1-q13",
            "num": 13,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why doesn't Emma want to cycle over Miller Hill?",
            "options": [
              "The road is closed to bikes",
              "Her lights are broken",
              "She thinks the climb is too steep"
            ],
            "answer": 2,
            "evidence": "that climb is far too steep for my knees",
            "whyWrong": {
              "0": "Emma nói rõ con đường vẫn mở cho xe đạp.",
              "1": "Đèn xe của Emma vẫn hoạt động bình thường."
            },
            "fixTip": "Nghe cấu trúc nhượng bộ '... fine, but ...' để tìm lý do thật sự phía sau.",
            "vocabTags": [
              "steep",
              "climb",
              "knees"
            ]
          },
          {
            "id": "d20261226-a2-1-q14",
            "num": 14,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Emma feel about the mechanic's advice on her tyres?",
            "options": [
              "Annoyed by the extra price",
              "Relieved to avoid a puncture",
              "Confused about the tyre size"
            ],
            "answer": 1,
            "evidence": "I feel much calmer knowing I probably won't get a flat tyre halfway through the trip",
            "whyWrong": {
              "0": "Cô ấy có nhắc tới chi phí thêm nhưng giọng hài lòng chứ không bực bội.",
              "2": "Emma hiểu rõ tác dụng của lốp dày nên không hề bối rối về kích cỡ."
            },
            "fixTip": "Liên kết 'feel much calmer' + 'won't get a flat tyre' với cảm giác nhẹ nhõm ('relieved').",
            "vocabTags": [
              "flat tyre",
              "puncture",
              "relieved"
            ]
          },
          {
            "id": "d20261226-a2-1-q15",
            "num": 15,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Tariq suggest they do after the bike ride?",
            "options": [
              "Watch a race on TV",
              "Fix Tariq's bike chain",
              "Have a warm meal together"
            ],
            "answer": 2,
            "evidence": "grab a bowl of hot soup and some warm bread at the corner bakery",
            "whyWrong": {
              "0": "Đoạn thoại không đề cập đến việc xem đua xe trên TV.",
              "1": "Tariq không nhờ sửa xích xe đạp của cậu ấy."
            },
            "fixTip": "Cụm 'hot soup and some warm bread' được viết gọn lại thành 'a warm meal'.",
            "vocabTags": [
              "hot soup",
              "corner bakery",
              "warm meal"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4: Five Short Cycling Extracts",
        "instructions": "Nghe 5 đoạn ghi âm ngắn độc lập và chọn đáp án đúng (A, B hoặc C) về ý chính, lý do hoặc thái độ người nói.",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-a2-1-q16",
            "speaker": "Mechanic Lee",
            "voice": "male_au",
            "text": "Hi Jonas, this is Lee from City Cycles. Just letting you know the new chain is on your silver bike and the gears run smoothly now. You can drop by anytime before six today to collect it."
          },
          {
            "qId": "d20261226-a2-1-q17",
            "speaker": "Sarah",
            "voice": "female_uk",
            "text": "Do you think I should get the bright orange helmet or the classic black one?"
          },
          {
            "qId": "d20261226-a2-1-q17",
            "speaker": "Paul",
            "voice": "male_uk",
            "text": "Honestly, colour doesn't bother me as long as it feels light and fits comfortably for two hours."
          },
          {
            "qId": "d20261226-a2-1-q17",
            "speaker": "Sarah",
            "voice": "female_uk",
            "text": "True, comfort matters way more than what colour it is."
          },
          {
            "qId": "d20261226-a2-1-q18",
            "speaker": "Chloe",
            "voice": "female_us",
            "text": "I was nervous before my first club ride, yet everyone chatted with me, waited at the corners, and shared snacks at the break. I cannot wait to join them again next weekend!"
          },
          {
            "qId": "d20261226-a2-1-q19",
            "speaker": "Announcer",
            "voice": "female_au",
            "text": "Good morning, shoppers. Our indoor lock counter and repair booking desk are open as usual, though our outdoor tyre pumping stand is closed for maintenance until tomorrow morning."
          },
          {
            "qId": "d20261226-a2-1-q20",
            "speaker": "Tom",
            "voice": "male_us",
            "text": "I finally bought a strong bike lock online. The heavy model was twenty-eight pounds, so I checked the mid-range one on sale for nineteen pounds instead of fourteen for a weak wire lock."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-1-q16",
            "num": 16,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "You hear a mechanic leaving a voicemail. What is the main purpose of his message?",
            "options": [
              "To confirm a bike is ready to pick up",
              "To cancel a cycling lesson",
              "To ask about a missing helmet"
            ],
            "answer": 0,
            "evidence": "You can drop by anytime before six today to collect it",
            "whyWrong": {
              "1": "Tin nhắn không liên quan đến lớp học đạp xe hay việc hủy lịch.",
              "2": "Người thợ không nhắc tới chiếc mũ bảo hiểm bị thất lạc."
            },
            "fixTip": "Nghe câu cuối của tin nhắn thoại để nắm ngay mục đích gọi ('collect it').",
            "vocabTags": [
              "voicemail",
              "gears",
              "drop by"
            ]
          },
          {
            "id": "d20261226-a2-1-q17",
            "num": 17,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "You hear two cyclists talking about a helmet. What do they agree on?",
            "options": [
              "Black helmets look the smartest",
              "Cheap helmets last just as long",
              "Comfort matters more than colour"
            ],
            "answer": 2,
            "evidence": "comfort matters way more than what colour it is",
            "whyWrong": {
              "0": "Cả hai đều không khen mũ đen đẹp nhất.",
              "1": "Hai bạn không hề so sánh độ bền giữa mũ rẻ và mũ đắt."
            },
            "fixTip": "Đợi câu chốt 'True, ...' để nhận biết điều cả hai người nói đồng thuận.",
            "vocabTags": [
              "comfort",
              "fits comfortably",
              "helmet"
            ]
          },
          {
            "id": "d20261226-a2-1-q18",
            "num": 18,
            "type": "mcq",
            "skill": "inference",
            "prompt": "You hear a woman talking after her first club ride. How does she sound?",
            "options": [
              "Disappointed with the weather",
              "Pleased with how friendly the group was",
              "Worried about cycling in traffic"
            ],
            "answer": 1,
            "evidence": "everyone chatted with me, waited at the corners, and shared snacks",
            "whyWrong": {
              "0": "Chloe không hề phàn nàn về thời tiết trong lời chia sẻ.",
              "2": "Cô ấy chỉ hơi lo trước khi đi, còn hiện tại rất hào hứng muốn đi tiếp."
            },
            "fixTip": "Kết hợp các chi tiết chờ nhau ở góc đường và chia đồ ăn với mong muốn đi lại tuần sau.",
            "vocabTags": [
              "chatted",
              "shared snacks",
              "nervous"
            ]
          },
          {
            "id": "d20261226-a2-1-q19",
            "num": 19,
            "type": "mcq",
            "skill": "negation",
            "prompt": "You hear a shop announcement. Which service is unavailable today?",
            "options": [
              "Tyre pumping at the outdoor stand",
              "Buying new locks inside the shop",
              "Booking a repair for next week"
            ],
            "answer": 0,
            "evidence": "our outdoor tyre pumping stand is closed for maintenance until tomorrow morning",
            "whyWrong": {
              "1": "Quầy khóa bên trong vẫn mở cửa bình thường.",
              "2": "Bàn đặt lịch sửa xe cũng mở hoạt động như mọi ngày."
            },
            "fixTip": "Tách rõ vế 'open as usual' với vế sau từ 'though' báo dịch vụ tạm đóng.",
            "vocabTags": [
              "tyre pumping",
              "closed for maintenance",
              "unavailable"
            ]
          },
          {
            "id": "d20261226-a2-1-q20",
            "num": 20,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "You hear a cyclist calling a friend about a bike lock. How much did he pay for it?",
            "options": [
              "£14",
              "£19",
              "£28"
            ],
            "answer": 1,
            "evidence": "the mid-range one on sale for nineteen pounds",
            "whyWrong": {
              "0": "14 bảng là giá mẫu khóa dây yếu mà Tom không chọn mua.",
              "2": "28 bảng là mẫu khóa nặng hơn giá cao mà Tom bỏ qua."
            },
            "fixTip": "Nghe liên kết 'checked the ... on sale for ... instead of ...' để bắt đúng giá đã trả.",
            "vocabTags": [
              "mid-range",
              "on sale",
              "bike lock"
            ]
          }
        ]
      },
      {
        "num": 5,
        "type": "matching",
        "title": "Part 5: Bike Counter Orders",
        "instructions": "Nghe Kenji và Laura kiểm tra đơn đặt đồ của 5 người đi xe đạp. Nối mỗi người (21–25) với món đồ hoặc dịch vụ đúng (A–H).",
        "matchingHeading": "What accessory or service does each cyclist choose?",
        "multiExtract": false,
        "options": [
          {
            "key": "A",
            "text": "Bright front light"
          },
          {
            "key": "B",
            "text": "Folding rear basket"
          },
          {
            "key": "C",
            "text": "Water bottle holder"
          },
          {
            "key": "D",
            "text": "Chain oiling service"
          },
          {
            "key": "E",
            "text": "Yellow rain jacket"
          },
          {
            "key": "F",
            "text": "Thick cable lock"
          },
          {
            "key": "G",
            "text": "Soft padded saddle"
          },
          {
            "key": "H",
            "text": "Mini hand pump"
          }
        ],
        "script": [
          {
            "qId": "d20261226-a2-1-q21",
            "speaker": "Kenji",
            "voice": "male_us",
            "text": "Laura, let's check the five cyclist orders before closing. Megan looked at a bright front light first, but she parks outside college all day, so she ordered a thick cable lock instead."
          },
          {
            "qId": "d20261226-a2-1-q22",
            "speaker": "Laura",
            "voice": "female_uk",
            "text": "Right! Next is Devon. He cycles home late along dark lanes, so he wants something powerful mounted on his handlebars so drivers notice him clearly."
          },
          {
            "qId": "d20261226-a2-1-q23",
            "speaker": "Kenji",
            "voice": "male_us",
            "text": "And Sofia mainly wanted to stay dry during heavy autumn showers, so she chose the yellow waterproof jacket."
          },
          {
            "qId": "d20261226-a2-1-q24",
            "speaker": "Laura",
            "voice": "female_uk",
            "text": "What did Arthur pick? He complained that his hard racing seat hurts badly whenever he rides for more than an hour."
          },
          {
            "qId": "d20261226-a2-1-q25",
            "speaker": "Kenji",
            "voice": "male_us",
            "text": "So he went for the soft padded saddle! Finally, Priya dropped by mainly because she rides far out in the countryside and wants to put air back into a flat tyre herself."
          },
          {
            "qId": "d20261226-a2-1-q25",
            "speaker": "Laura",
            "voice": "female_uk",
            "text": "Her mini hand pump is sitting right next to the till ready for collection."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-1-q21",
            "num": 21,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Megan",
            "answer": "F",
            "evidence": "she ordered a thick cable lock instead",
            "whyWrong": "Dễ nhầm sang A (bright front light) vì Megan xem đèn trước đầu tiên nhưng sau đó đổi sang ổ khóa cáp.",
            "fixTip": "Gạch bỏ món chỉ mới xem qua ('looked at ... first') và chốt món sau chữ 'instead'.",
            "vocabTags": [
              "cable lock",
              "parks outside",
              "instead"
            ]
          },
          {
            "id": "d20261226-a2-1-q22",
            "num": 22,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Devon",
            "answer": "A",
            "evidence": "something powerful mounted on his handlebars so drivers notice him clearly",
            "whyWrong": "Đoạn nghe không đọc nguyên cụm 'bright front light' mà diễn giải chức năng giúp tài xế nhìn thấy rõ.",
            "fixTip": "Hiểu vật gắn trên ghi-đông phát sáng trong đêm tối chính là đèn pha trước A.",
            "vocabTags": [
              "handlebars",
              "dark lanes",
              "notice"
            ]
          },
          {
            "id": "d20261226-a2-1-q23",
            "num": 23,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Sofia",
            "answer": "E",
            "evidence": "she chose the yellow waterproof jacket",
            "whyWrong": "Mục đích chống ướt mùa mưa giúp loại bỏ các phụ kiện sắt như giỏ xe hay giá đựng bình nước.",
            "fixTip": "Bắt cặp tính từ 'waterproof' với từ 'rain jacket' ở phương án E.",
            "vocabTags": [
              "waterproof jacket",
              "autumn showers",
              "stay dry"
            ]
          },
          {
            "id": "d20261226-a2-1-q24",
            "num": 24,
            "type": "matching",
            "skill": "inference",
            "prompt": "Arthur",
            "answer": "G",
            "evidence": "his hard racing seat hurts badly whenever he rides for more than an hour",
            "whyWrong": "Cần suy luận từ phàn nàn về yên đua cứng gây đau sang lựa chọn yên có đệm mềm.",
            "fixTip": "Liên hệ cặp từ trái nghĩa 'hard racing seat' -> 'soft padded saddle'.",
            "vocabTags": [
              "racing seat",
              "padded saddle",
              "hurts badly"
            ]
          },
          {
            "id": "d20261226-a2-1-q25",
            "num": 25,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Priya",
            "answer": "H",
            "evidence": "Her mini hand pump is sitting right next to the till",
            "whyWrong": "Vì nhắc tới xẹp lốp vùng quê nên có thể nhầm sang dịch vụ D (tra dầu xích) nếu không nghe câu kết.",
            "fixTip": "Theo dõi tới câu xác nhận cuối của Laura để nghe đúng tên món hàng đặt cạnh quầy thu ngân.",
            "vocabTags": [
              "mini hand pump",
              "flat tyre",
              "till"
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
    "durationMin": 30,
    "title": "Dentist Appointment & Pharmacy Advice",
    "topic": "Health & Everyday Services",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Dentist & Pharmacy Dialogues",
        "instructions": "Nghe 5 đoạn hội thoại ngắn về lịch khám răng và hiệu thuốc, rồi chọn đáp án đúng (A, B hoặc C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-a2-2-q1",
            "speaker": "Receptionist",
            "voice": "female_uk",
            "text": "Adam, you were booked with the dentist on Monday, but the clinic is moving your visit."
          },
          {
            "qId": "d20261226-a2-2-q1",
            "speaker": "Adam",
            "voice": "male_uk",
            "text": "Oh! Can we make it Thursday afternoon?"
          },
          {
            "qId": "d20261226-a2-2-q1",
            "speaker": "Receptionist",
            "voice": "female_uk",
            "text": "Thursday is full, actually we have a morning slot on Wednesday if that works for you."
          },
          {
            "qId": "d20261226-a2-2-q2",
            "speaker": "Pharmacist",
            "voice": "male_au",
            "text": "Here is your cough medicine, Rosa. Take one small spoonful three times a day after meals."
          },
          {
            "qId": "d20261226-a2-2-q2",
            "speaker": "Rosa",
            "voice": "female_us",
            "text": "Three times a day? My cousin only took hers twice."
          },
          {
            "qId": "d20261226-a2-2-q2",
            "speaker": "Pharmacist",
            "voice": "male_au",
            "text": "Hers was stronger. For this mild bottle, morning, lunch, and evening is best."
          },
          {
            "qId": "d20261226-a2-2-q3",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Excuse me, is there a pharmacy open on Sunday near the cinema?"
          },
          {
            "qId": "d20261226-a2-2-q3",
            "speaker": "Woman",
            "voice": "female_au",
            "text": "That one shuts on Sundays, sorry. The nearest open one is right across the road from where the buses leave."
          },
          {
            "qId": "d20261226-a2-2-q3",
            "speaker": "Ben",
            "voice": "male_us",
            "text": "Great, I know the square behind the supermarket isn't far from there."
          },
          {
            "qId": "d20261226-a2-2-q4",
            "speaker": "Dentist",
            "voice": "female_uk",
            "text": "Your new filling looks great, Omar. You may eat warm soup or plain yoghurt once you get home."
          },
          {
            "qId": "d20261226-a2-2-q4",
            "speaker": "Omar",
            "voice": "male_uk",
            "text": "Thanks! Is there anything I should stay away from?"
          },
          {
            "qId": "d20261226-a2-2-q4",
            "speaker": "Dentist",
            "voice": "female_uk",
            "text": "Please do not eat any sticky sweets for at least two hours while it finishes setting."
          },
          {
            "qId": "d20261226-a2-2-q5",
            "speaker": "Ellie",
            "voice": "female_us",
            "text": "Hi, do you have gentle drops I can use while working at my desk?"
          },
          {
            "qId": "d20261226-a2-2-q5",
            "speaker": "Chemist",
            "voice": "male_uk",
            "text": "Sure, tell me what is bothering you today."
          },
          {
            "qId": "d20261226-a2-2-q5",
            "speaker": "Ellie",
            "voice": "female_us",
            "text": "Every afternoon my eyes feel dusty and I cannot stop rubbing them when I look at my laptop."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What day is Adam's new dentist appointment?",
            "options": [
              "Monday",
              "Wednesday",
              "Thursday"
            ],
            "answer": 1,
            "evidence": "actually we have a morning slot on Wednesday",
            "whyWrong": {
              "0": "Thứ Hai là lịch hẹn cũ đã bị phòng khám đổi đi.",
              "2": "Thứ Năm lễ tân báo đã kín lịch hoàn toàn."
            },
            "fixTip": "Nghe từ 'actually' sau khi bác bỏ lựa chọn cũ để chốt đúng ngày mới.",
            "vocabTags": [
              "morning slot",
              "appointment",
              "full"
            ]
          },
          {
            "id": "d20261226-a2-2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many times a day should Rosa take the cough medicine?",
            "options": [
              "Once",
              "Twice",
              "Three times"
            ],
            "answer": 2,
            "evidence": "Take one small spoonful three times a day after meals",
            "whyWrong": {
              "0": "Số 'one' chỉ lượng một thìa nhỏ mỗi lần uống, không phải số lần mỗi ngày.",
              "1": "Hai lần là liều lượng của chị/em họ Rosa dùng loại thuốc mạnh hơn."
            },
            "fixTip": "Tách rõ 'one spoonful' (liều) và 'three times a day' (tần suất uống).",
            "vocabTags": [
              "spoonful",
              "cough medicine",
              "three times"
            ]
          },
          {
            "id": "d20261226-a2-2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Where is the nearest open pharmacy on Sunday?",
            "options": [
              "Opposite the bus station",
              "Next to the cinema",
              "Behind the supermarket"
            ],
            "answer": 0,
            "evidence": "right across the road from where the buses leave",
            "whyWrong": {
              "1": "Hiệu thuốc gần rạp chiếu phim đóng cửa vào Chủ nhật.",
              "2": "Phía sau siêu thị chỉ là mốc Ben nhắc tới để tự định hướng đường."
            },
            "fixTip": "Ghi nhớ cụm 'right across the road from' đồng nghĩa với 'opposite'.",
            "vocabTags": [
              "across the road",
              "opposite",
              "bus station"
            ]
          },
          {
            "id": "d20261226-a2-2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What must Omar avoid eating for two hours after his filling?",
            "options": [
              "Warm soup",
              "Sticky sweets",
              "Plain yoghurt"
            ],
            "answer": 1,
            "evidence": "Please do not eat any sticky sweets for at least two hours",
            "whyWrong": {
              "0": "Súp ấm là món nha sĩ cho phép Omar ăn khi về nhà.",
              "2": "Sữa chua không đường cũng nằm trong nhóm món ăn an toàn."
            },
            "fixTip": "Chú ý câu nhắc phủ định 'do not eat any ...' thay vì những món được phép ở câu đầu.",
            "vocabTags": [
              "filling",
              "sticky sweets",
              "stay away from"
            ]
          },
          {
            "id": "d20261226-a2-2-q5",
            "num": 5,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What problem is Ellie having today?",
            "options": [
              "A sore back",
              "A toothache",
              "Dry, itchy eyes"
            ],
            "answer": 2,
            "evidence": "my eyes feel dusty and I cannot stop rubbing them when I look at my laptop",
            "whyWrong": {
              "0": "Ellie không hề nhắc tới đau lưng hay vấn đề về ghế ngồi.",
              "1": "Không có chi tiết nào về đau răng trong đoạn trao đổi tại quầy thuốc."
            },
            "fixTip": "Suy ra triệu chứng khô ngứa mắt từ cụm 'feel dusty' và hành động 'rubbing them'.",
            "vocabTags": [
              "dusty",
              "rubbing",
              "drops"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Patient Booking Card",
        "instructions": "Nghe nhân viên lễ tân xác nhận lịch khám nha khoa với Daniel và điền thông tin còn thiếu vào phiếu.",
        "formTitle": "Oak Street Dental Clinic — Patient Booking Card",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-a2-2-q6",
            "speaker": "Receptionist",
            "voice": "female_uk",
            "text": "Hello, Oak Street Dental Clinic. Let me confirm your booking card for Friday, Daniel."
          },
          {
            "qId": "d20261226-a2-2-q6",
            "speaker": "Daniel",
            "voice": "male_au",
            "text": "Thanks! Is it still at four fifteen?"
          },
          {
            "qId": "d20261226-a2-2-q6",
            "speaker": "Receptionist",
            "voice": "female_uk",
            "text": "We had a slight delay earlier in the day, so your appointment time is now four forty-five p.m."
          },
          {
            "qId": "d20261226-a2-2-q7",
            "speaker": "Daniel",
            "voice": "male_au",
            "text": "Okay, no problem. Am I seeing Dr. Green again?"
          },
          {
            "qId": "d20261226-a2-2-q7",
            "speaker": "Receptionist",
            "voice": "female_uk",
            "text": "Dr. Green is away on holiday this week, so Dr. Hughes will check your teeth. That is H-U-G-H-E-S."
          },
          {
            "qId": "d20261226-a2-2-q8",
            "speaker": "Daniel",
            "voice": "male_au",
            "text": "Got it. Which room should I go to upstairs?"
          },
          {
            "qId": "d20261226-a2-2-q8",
            "speaker": "Receptionist",
            "voice": "female_uk",
            "text": "Room nine is being painted today, so just knock on room twelve at the end of the corridor."
          },
          {
            "qId": "d20261226-a2-2-q9",
            "speaker": "Daniel",
            "voice": "male_au",
            "text": "Great, and how much is the basic check-up fee?"
          },
          {
            "qId": "d20261226-a2-2-q9",
            "speaker": "Receptionist",
            "voice": "female_uk",
            "text": "A full clean is forty pounds, while the basic check-up costs twenty-six pounds."
          },
          {
            "qId": "d20261226-a2-2-q10",
            "speaker": "Receptionist",
            "voice": "female_uk",
            "text": "Oh, and one quick reminder: please do not drink coffee for one hour before you arrive so your teeth are easy to check."
          },
          {
            "qId": "d20261226-a2-2-q10",
            "speaker": "Daniel",
            "voice": "male_au",
            "text": "Sure, I will stick to plain water until then!"
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-2-q6",
            "num": 6,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Patient's appointment time: ______ p.m.",
            "hint": "Giờ (vd: 3:30)",
            "answer": "4:45",
            "accept": [
              "4:45",
              "4.45",
              "four forty-five",
              "quarter to five"
            ],
            "evidence": "your appointment time is now four forty-five p.m.",
            "whyWrong": "4:15 là giờ hẹn cũ trước khi bị lùi lại nửa tiếng.",
            "fixTip": "Nghe cụm 'is now' khi lễ tân cập nhật lại mốc giờ mới.",
            "vocabTags": [
              "four forty-five",
              "slight delay",
              "confirm"
            ]
          },
          {
            "id": "d20261226-a2-2-q7",
            "num": 7,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Dentist's surname: Dr. ______",
            "hint": "Tên họ tiếng Anh",
            "answer": "Hughes",
            "accept": [
              "Hughes",
              "hughes"
            ],
            "evidence": "Dr. Hughes will check your teeth. That is H-U-G-H-E-S",
            "whyWrong": "Dr. Green là bác sĩ cũ đang nghỉ phép; dễ sai chính tả chữ 'g' và 'h' trong Hughes nếu không chú ý đánh vần.",
            "fixTip": "Chép từng chữ cái khi lễ tân đánh vần để tránh viết nhầm tên họ lạ.",
            "vocabTags": [
              "on holiday",
              "surname",
              "dentist"
            ]
          },
          {
            "id": "d20261226-a2-2-q8",
            "num": 8,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Clinic room number: ______",
            "hint": "Một con số (vd: 5)",
            "answer": "12",
            "accept": [
              "12",
              "twelve",
              "Room 12"
            ],
            "evidence": "just knock on room twelve at the end of the corridor",
            "whyWrong": "Phòng 9 đang sơn sửa nên không phải phòng khám hôm nay.",
            "fixTip": "Phân biệt phòng bị đóng bảo trì với số phòng hướng dẫn bệnh nhân đi tới.",
            "vocabTags": [
              "corridor",
              "room twelve",
              "painted"
            ]
          },
          {
            "id": "d20261226-a2-2-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Cost of basic check-up: £______",
            "hint": "Một con số (vd: 30)",
            "answer": "26",
            "accept": [
              "26",
              "£26",
              "twenty-six",
              "26 pounds"
            ],
            "evidence": "the basic check-up costs twenty-six pounds",
            "whyWrong": "40 bảng là giá dịch vụ vệ sinh răng toàn bộ chứ không phải khám cơ bản.",
            "fixTip": "Nghe sát sau từ 'while' để gắn đúng số tiền 26 với cụm 'basic check-up'.",
            "vocabTags": [
              "basic check-up",
              "twenty-six pounds",
              "fee"
            ]
          },
          {
            "id": "d20261226-a2-2-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "Drink NOT allowed before the appointment: ______",
            "hint": "Tên một đồ uống",
            "answer": "coffee",
            "accept": [
              "coffee",
              "Coffee"
            ],
            "evidence": "please do not drink coffee for one hour before you arrive",
            "whyWrong": "Nước lọc ('plain water') là thức uống được Daniel chọn uống thay thế nên không phải đáp án.",
            "fixTip": "Bắt nhanh danh từ đi sau cụm phủ định 'do not drink'.",
            "vocabTags": [
              "do not drink",
              "coffee",
              "plain water"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Sore Throat Advice at the Pharmacy",
        "instructions": "Nghe đoạn hội thoại dài giữa Hannah và dược sĩ tại quầy thuốc, rồi chọn đáp án đúng (A, B hoặc C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-a2-2-q11",
            "speaker": "Pharmacist",
            "voice": "male_uk",
            "text": "Good afternoon! Are you looking for a toothbrush today or something else?"
          },
          {
            "qId": "d20261226-a2-2-q11",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "No, I have had a sore throat and a mild fever since yesterday morning, so I hoped you could give me some advice."
          },
          {
            "qId": "d20261226-a2-2-q12",
            "speaker": "Pharmacist",
            "voice": "male_uk",
            "text": "I'm sorry to hear that. Mint cough syrup helps if you have a cough, and nose spray helps colds, but for your throat I recommend these honey throat tablets."
          },
          {
            "qId": "d20261226-a2-2-q12",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Oh, honey sounds much nicer than strong syrup! I will take a box of those."
          },
          {
            "qId": "d20261226-a2-2-q13",
            "speaker": "Pharmacist",
            "voice": "male_uk",
            "text": "Also, you can sip warm water with lemon and get to bed early. Just remember you must not drive tonight after taking the night pills because they make people sleepy."
          },
          {
            "qId": "d20261226-a2-2-q13",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Thanks for warning me. I will take the bus straight home instead."
          },
          {
            "qId": "d20261226-a2-2-q14",
            "speaker": "Pharmacist",
            "voice": "male_uk",
            "text": "Give the medicine about two days to help you feel properly better."
          },
          {
            "qId": "d20261226-a2-2-q14",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "Two whole days? Oh no, I have my music exam on Friday morning and I really don't want to miss it because of my throat."
          },
          {
            "qId": "d20261226-a2-2-q15",
            "speaker": "Pharmacist",
            "voice": "male_uk",
            "text": "Resting your voice will help a lot. Still, if you are no better by the end of four days, please make a doctor's appointment right away."
          },
          {
            "qId": "d20261226-a2-2-q15",
            "speaker": "Hannah",
            "voice": "female_us",
            "text": "I will keep an eye on it. Thank you so much for your help!"
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-2-q11",
            "num": 11,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why does Hannah visit the pharmacy this afternoon?",
            "options": [
              "To get advice for a sore throat and mild fever",
              "To buy a new toothbrush for her brother",
              "To collect cream for a football injury"
            ],
            "answer": 0,
            "evidence": "I have had a sore throat and a mild fever since yesterday morning, so I hoped you could give me some advice",
            "whyWrong": {
              "1": "Bàn chải đánh răng chỉ là câu hỏi gợi ý của dược sĩ và Hannah đã phủ nhận.",
              "2": "Không hề có chấn thương bóng đá hay kem bôi nào được nhắc tới."
            },
            "fixTip": "Nghe rõ triệu chứng và mục đích Hannah tự nêu ở ngay lượt nói đầu tiên.",
            "vocabTags": [
              "sore throat",
              "mild fever",
              "advice"
            ]
          },
          {
            "id": "d20261226-a2-2-q12",
            "num": 12,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which product does the pharmacist recommend Hannah buy?",
            "options": [
              "Mint cough syrup",
              "Cold nose spray",
              "Honey throat tablets"
            ],
            "answer": 2,
            "evidence": "for your throat I recommend these honey throat tablets",
            "whyWrong": {
              "0": "Siro ho bạc hà chỉ dùng cho người bị ho.",
              "1": "Xịt mũi chỉ phù hợp cho trường hợp nghẹt mũi cảm lạnh."
            },
            "fixTip": "Chú ý cụm 'but for your throat I recommend' để loại bỏ các sản phẩm chỉ được liệt kê phụ.",
            "vocabTags": [
              "recommend",
              "honey throat tablets",
              "cough syrup"
            ]
          },
          {
            "id": "d20261226-a2-2-q13",
            "num": 13,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does the pharmacist warn Hannah NOT to do tonight?",
            "options": [
              "Drink warm water with lemon",
              "Drive after taking the night pills",
              "Go to bed before ten o'clock"
            ],
            "answer": 1,
            "evidence": "you must not drive tonight after taking the night pills because they make people sleepy",
            "whyWrong": {
              "0": "Dược sĩ khuyên nên nhấp nước ấm pha chanh.",
              "2": "Đi ngủ sớm là điều được khuyến khích, không phải điều bị cấm."
            },
            "fixTip": "Nghe động từ khuyết thiếu phủ định 'must not' đi kèm cảnh báo buồn ngủ.",
            "vocabTags": [
              "must not drive",
              "sleepy",
              "night pills"
            ]
          },
          {
            "id": "d20261226-a2-2-q14",
            "num": 14,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Hannah feel when she learns the medicine takes two days to help?",
            "options": [
              "Worried about missing her music exam",
              "Angry about the cost of the tablets",
              "Excited to stay at home from college"
            ],
            "answer": 0,
            "evidence": "Oh no, I have my music exam on Friday morning and I really don't want to miss it",
            "whyWrong": {
              "1": "Hannah không nhắc đến giá tiền của hộp thuốc.",
              "2": "Cô ấy tỏ ra lo lắng ('Oh no') chứ không vui mừng khi được nghỉ."
            },
            "fixTip": "Bắt cụm cảm thán 'Oh no' và lý do thi nhạc để suy ra tâm trạng lo lắng.",
            "vocabTags": [
              "music exam",
              "miss it",
              "worried"
            ]
          },
          {
            "id": "d20261226-a2-2-q15",
            "num": 15,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "When should Hannah return to see a doctor?",
            "options": [
              "Early tomorrow morning",
              "If she still feels unwell after four days",
              "Right after her next dentist visit"
            ],
            "answer": 1,
            "evidence": "if you are no better by the end of four days, please make a doctor's appointment",
            "whyWrong": {
              "0": "Sáng mai chưa cần đi khám vì thuốc cần khoảng hai ngày để có tác dụng.",
              "2": "Cuộc hội thoại không liên hệ lịch khám bác sĩ với lịch khám nha khoa."
            },
            "fixTip": "Cụm 'no better by the end of four days' tương đương với 'still feels unwell after four days'.",
            "vocabTags": [
              "no better",
              "four days",
              "doctor's appointment"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4: Five Short Health Announcements & Chats",
        "instructions": "Nghe 5 đoạn ghi âm ngắn và chọn đáp án đúng (A, B hoặc C) về ý chính, lý do hoặc thái độ.",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-a2-2-q16",
            "speaker": "Dr. Patel",
            "voice": "female_au",
            "text": "Remember, Leo, spending two full minutes brushing gently every morning and night washes away sugar and keeps your teeth bright and strong for years."
          },
          {
            "qId": "d20261226-a2-2-q17",
            "speaker": "Recording",
            "voice": "male_uk",
            "text": "Thank you for calling Green Cross Pharmacy. Our address and prices remain unchanged, but please note that on Saturdays we now close at five thirty instead of seven o'clock."
          },
          {
            "qId": "d20261226-a2-2-q18",
            "speaker": "Owen",
            "voice": "male_us",
            "text": "I walked into the clinic feeling terrified, yet the check-up took ten minutes and the dentist said I don't need any fillings at all. What a relief!"
          },
          {
            "qId": "d20261226-a2-2-q19",
            "speaker": "Nurse Joy",
            "voice": "female_uk",
            "text": "Apologies for the long wait today, everyone. Our doctors are all on time, though our screen froze this morning so staff are checking every name on paper."
          },
          {
            "qId": "d20261226-a2-2-q20",
            "speaker": "Tessa",
            "voice": "female_us",
            "text": "Hard brushes actually hurt my gums, so the hygienist told me to switch to a soft one."
          },
          {
            "qId": "d20261226-a2-2-q20",
            "speaker": "Mark",
            "voice": "male_au",
            "text": "Same here! Switching to soft bristles made brushing so much gentler."
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-2-q16",
            "num": 16,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "You hear a dentist talking to a child. What is she mainly explaining?",
            "options": [
              "Where to park outside the clinic",
              "How to call the clinic at night",
              "Why brushing twice a day matters"
            ],
            "answer": 2,
            "evidence": "brushing gently every morning and night washes away sugar and keeps your teeth bright and strong",
            "whyWrong": {
              "0": "Bác sĩ không hề nhắc tới bãi đậu xe ngoài phòng khám.",
              "1": "Lời dặn không có số điện thoại hay hướng dẫn gọi ban đêm."
            },
            "fixTip": "Tóm tắt lợi ích của thói quen chải răng sáng và tối được nhấn mạnh xuyên suốt câu.",
            "vocabTags": [
              "brushing gently",
              "morning and night",
              "sugar"
            ]
          },
          {
            "id": "d20261226-a2-2-q17",
            "num": 17,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "You hear a recorded phone message from a pharmacy. What has changed?",
            "options": [
              "The Saturday closing time",
              "The clinic street address",
              "The price of vitamin bottles"
            ],
            "answer": 0,
            "evidence": "on Saturdays we now close at five thirty instead of seven o'clock",
            "whyWrong": {
              "1": "Thông báo khẳng định địa chỉ vẫn giữ nguyên ('unchanged').",
              "2": "Giá cả cũng được giữ nguyên, không có thay đổi."
            },
            "fixTip": "Chú ý thông tin nằm sau chữ 'but please note' để nhận diện điểm thay đổi chính.",
            "vocabTags": [
              "unchanged",
              "closing time",
              "recorded message"
            ]
          },
          {
            "id": "d20261226-a2-2-q18",
            "num": 18,
            "type": "mcq",
            "skill": "inference",
            "prompt": "You hear a man talking after his dental check-up. How does he feel?",
            "options": [
              "Upset about needing two fillings",
              "Nervous about next week's test",
              "Happy that his teeth are healthy"
            ],
            "answer": 2,
            "evidence": "the dentist said I don't need any fillings at all. What a relief!",
            "whyWrong": {
              "0": "Anh ấy không cần trám chiếc răng nào cả.",
              "1": "Anh ấy đã hết lo sợ sau khi khám xong chứ không nói tới bài kiểm tra tuần sau."
            },
            "fixTip": "Cảm thán 'What a relief!' thể hiện niềm vui nhẹ nhõm khi răng khỏe mạnh.",
            "vocabTags": [
              "terrified",
              "fillings",
              "relief"
            ]
          },
          {
            "id": "d20261226-a2-2-q19",
            "num": 19,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "You hear a nurse talking about a waiting room. Why is it busy today?",
            "options": [
              "A doctor arrived late",
              "The booking computer stopped working",
              "Two rooms are being painted"
            ],
            "answer": 1,
            "evidence": "our screen froze this morning so staff are checking every name on paper",
            "whyWrong": {
              "0": "Y tá khẳng định tất cả bác sĩ đều đến đúng giờ.",
              "2": "Không có chi tiết nào về việc sơn phòng trong thông báo này."
            },
            "fixTip": "Hiểu 'our screen froze' và phải dò tên bằng giấy nghĩa là máy tính đặt lịch bị treo/hỏng.",
            "vocabTags": [
              "screen froze",
              "on paper",
              "on time"
            ]
          },
          {
            "id": "d20261226-a2-2-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "You hear two friends discussing toothbrushes. What is the main point of the conversation?",
            "options": [
              "Choosing a soft brush to protect gums",
              "Finding the cheapest travel case",
              "Checking toothpaste flavours online"
            ],
            "answer": 0,
            "evidence": "Switching to soft bristles made brushing so much gentler",
            "whyWrong": {
              "1": "Không ai nhắc tới hộp đựng bàn chải du lịch.",
              "2": "Cả hai không thảo luận về mùi vị kem đánh răng hay mua sắm trực tuyến."
            },
            "fixTip": "Nhìn điểm chung trong lời nói của cả Tessa và Mark để nắm đúng chủ đề chính.",
            "vocabTags": [
              "gums",
              "soft bristles",
              "hygienist"
            ]
          }
        ]
      },
      {
        "num": 5,
        "type": "matching",
        "title": "Part 5: Pharmacy Customer Requests",
        "instructions": "Nghe dược sĩ Nora và trợ lý Sam xem lại yêu cầu của 5 khách hàng. Nối mỗi người (21–25) với món đồ đúng (A–H).",
        "matchingHeading": "What item does each customer need from the pharmacy?",
        "multiExtract": false,
        "options": [
          {
            "key": "A",
            "text": "Soft-bristle toothbrush"
          },
          {
            "key": "B",
            "text": "Travel sickness tablets"
          },
          {
            "key": "C",
            "text": "Box of adhesive plasters"
          },
          {
            "key": "D",
            "text": "Bottle of sun cream"
          },
          {
            "key": "E",
            "text": "Digital thermometer"
          },
          {
            "key": "F",
            "text": "Cold ice pack"
          },
          {
            "key": "G",
            "text": "Sensitive toothpaste"
          },
          {
            "key": "H",
            "text": "Small first-aid scissors"
          }
        ],
        "script": [
          {
            "qId": "d20261226-a2-2-q21",
            "speaker": "Pharmacist Nora",
            "voice": "female_au",
            "text": "Sam, let's pack the five pickup baskets. George picked up a cold ice pack first, yet he only cut his thumb chopping carrots, so he just needs a box of adhesive plasters."
          },
          {
            "qId": "d20261226-a2-2-q22",
            "speaker": "Assistant Sam",
            "voice": "male_us",
            "text": "Okay, plasters in George's basket. Next is Mei: she wants a fast way to measure her little son's temperature accurately at home."
          },
          {
            "qId": "d20261226-a2-2-q23",
            "speaker": "Pharmacist Nora",
            "voice": "female_au",
            "text": "That will be the digital thermometer for Mei. And Victor says his teeth hurt sharply every time he drinks iced water or bites cold fruit."
          },
          {
            "qId": "d20261226-a2-2-q24",
            "speaker": "Assistant Sam",
            "voice": "male_us",
            "text": "So let's give him the special sensitive toothpaste. For Fatima, she does not need plasters or sun cream at all; she simply feels sick whenever she rides a ferry."
          },
          {
            "qId": "d20261226-a2-2-q25",
            "speaker": "Pharmacist Nora",
            "voice": "female_au",
            "text": "Put a packet of travel sickness tablets in Fatima's bag. Last is Caleb: he is spending all weekend at the beach and his skin burns easily in midday heat."
          },
          {
            "qId": "d20261226-a2-2-q25",
            "speaker": "Assistant Sam",
            "voice": "male_us",
            "text": "Right away — one large bottle of sun cream for Caleb!"
          }
        ],
        "questions": [
          {
            "id": "d20261226-a2-2-q21",
            "num": 21,
            "type": "matching",
            "skill": "distractor",
            "prompt": "George",
            "answer": "C",
            "evidence": "he just needs a box of adhesive plasters",
            "whyWrong": "Dễ nhầm sang F (cold ice pack) vì George cầm túi chườm đá trước nhưng vết đứt tay chỉ cần băng cá nhân.",
            "fixTip": "Nghe phần sửa lại sau từ 'yet' để biết đúng món George thật sự cần mua.",
            "vocabTags": [
              "adhesive plasters",
              "cut his thumb",
              "ice pack"
            ]
          },
          {
            "id": "d20261226-a2-2-q22",
            "num": 22,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Mei",
            "answer": "E",
            "evidence": "measure her little son's temperature accurately at home",
            "whyWrong": "Trong câu đầu không nêu thẳng từ nhiệt kế mà mô tả công dụng đo thân nhiệt chính xác.",
            "fixTip": "Ghép cụm 'measure ... temperature' với 'digital thermometer' ở phương án E.",
            "vocabTags": [
              "temperature",
              "digital thermometer",
              "accurately"
            ]
          },
          {
            "id": "d20261226-a2-2-q23",
            "num": 23,
            "type": "matching",
            "skill": "inference",
            "prompt": "Victor",
            "answer": "G",
            "evidence": "his teeth hurt sharply every time he drinks iced water or bites cold fruit",
            "whyWrong": "Cảm giác ê buốt khi ăn uống lạnh là dấu hiệu răng nhạy cảm, không phải chọn bàn chải hay băng gạc.",
            "fixTip": "Suy ra vấn đề răng ê buốt để nối đúng với kem đánh răng nhạy cảm G.",
            "vocabTags": [
              "iced water",
              "hurt sharply",
              "sensitive toothpaste"
            ]
          },
          {
            "id": "d20261226-a2-2-q24",
            "num": 24,
            "type": "matching",
            "skill": "negation",
            "prompt": "Fatima",
            "answer": "B",
            "evidence": "she does not need plasters or sun cream at all; she simply feels sick whenever she rides a ferry",
            "whyWrong": "Bẫy phủ định nằm ở chỗ nhắc tới plasters và sun cream nhưng nói rõ Fatima không hề cần chúng.",
            "fixTip": "Bỏ qua danh sách sau 'does not need' và tập trung vào nhu cầu đi phà bị say sóng.",
            "vocabTags": [
              "ferry",
              "travel sickness tablets",
              "does not need"
            ]
          },
          {
            "id": "d20261226-a2-2-q25",
            "num": 25,
            "type": "matching",
            "skill": "inference",
            "prompt": "Caleb",
            "answer": "D",
            "evidence": "his skin burns easily in midday heat",
            "whyWrong": "Đồ bảo vệ da khỏi nắng trưa ở bãi biển là kem chống nắng D chứ không phải túi đá lạnh F.",
            "fixTip": "Kết hợp 'at the beach' + 'skin burns easily' để chốt nhanh kem chống nắng.",
            "vocabTags": [
              "sun cream",
              "midday heat",
              "burns easily"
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
    "durationMin": 30,
    "title": "Community Book Swap & Night Market Stall",
    "topic": "Community & Culture",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Extracts — Book Swap & Night Market",
        "instructions": "Listen to seven short recordings about a community book swap and night market. For each question, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-b1-1-q1",
            "speaker": "Tessa",
            "voice": "female_uk",
            "text": "Hi Gavin, I've loaded the folding table into the car. Are we still setting up the book swap right beside the square fountain tonight?"
          },
          {
            "qId": "d20261226-b1-1-q1",
            "speaker": "Gavin",
            "voice": "male_us",
            "text": "Not this evening, Tessa. Two big food vans took the fountain spots an hour ago, and the library steps are closed off because the railings have just been painted."
          },
          {
            "qId": "d20261226-b1-1-q1",
            "speaker": "Tessa",
            "voice": "female_uk",
            "text": "Oh, right. Where did the market coordinator put us then?"
          },
          {
            "qId": "d20261226-b1-1-q1",
            "speaker": "Gavin",
            "voice": "male_us",
            "text": "We're directly under the red archway next to the corner bakery. At least it keeps the books sheltered if it spits with rain."
          },
          {
            "qId": "d20261226-b1-1-q2",
            "speaker": "Nadia",
            "voice": "female_au",
            "text": "Hello everyone, quick voicemail for tonight's stallholders at the night market. The loading lane opens for cars at 4:45 p.m., and please drive slowly past the flower stalls."
          },
          {
            "qId": "d20261226-b1-1-q2",
            "speaker": "Nadia",
            "voice": "female_au",
            "text": "Pedestrians will start arriving at 5:30 p.m., so the safety team needs every vehicle completely off the lane by 5:15 p.m. at the latest. Thanks for cooperating!"
          },
          {
            "qId": "d20261226-b1-1-q3",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Wow, Sonia, those two bags look heavy! What genres are you bringing to swap tonight?"
          },
          {
            "qId": "d20261226-b1-1-q3",
            "speaker": "Sonia",
            "voice": "female_us",
            "text": "Mostly travel guides and a pile of old cookery books I never open anymore."
          },
          {
            "qId": "d20261226-b1-1-q3",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Brilliant—did you pack your crime novels too? People always grab those first."
          },
          {
            "qId": "d20261226-b1-1-q3",
            "speaker": "Sonia",
            "voice": "female_us",
            "text": "I meant to, honestly, but my brother borrowed the whole box of crime novels for his holiday yesterday, so I didn't manage to bring any of them."
          },
          {
            "qId": "d20261226-b1-1-q4",
            "speaker": "Tariq",
            "voice": "male_au",
            "text": "Hey Holly, the new bookmarks for the swap stall look slightly shinier than last month's batch. Did the print shop change the design?"
          },
          {
            "qId": "d20261226-b1-1-q4",
            "speaker": "Holly",
            "voice": "female_uk",
            "text": "No, the colours and font are identical, and their printer worked fine this time."
          },
          {
            "qId": "d20261226-b1-1-q4",
            "speaker": "Tariq",
            "voice": "male_au",
            "text": "Ah, so why did you go with the glossy finish then?"
          },
          {
            "qId": "d20261226-b1-1-q4",
            "speaker": "Holly",
            "voice": "female_uk",
            "text": "They had completely run out of the thick recycled card I asked for, so I had to take glossy sheets instead so we'd have bookmarks ready for tonight."
          },
          {
            "qId": "d20261226-b1-1-q5",
            "speaker": "Callum",
            "voice": "male_us",
            "text": "Freya, I saw the market map put your book stall right next to the live taco stand. Aren't you annoyed about the loud music and garlic smell?"
          },
          {
            "qId": "d20261226-b1-1-q5",
            "speaker": "Freya",
            "voice": "female_au",
            "text": "Honestly, I braced myself for a tough evening when I heard their speakers during setup."
          },
          {
            "qId": "d20261226-b1-1-q5",
            "speaker": "Callum",
            "voice": "male_us",
            "text": "I bet you'll ask for a quieter corner next month."
          },
          {
            "qId": "d20261226-b1-1-q5",
            "speaker": "Freya",
            "voice": "female_au",
            "text": "No way! Everyone waiting in the taco queue ends up wandering over to browse our paperbacks, so the noise has actually been brilliant for us."
          },
          {
            "qId": "d20261226-b1-1-q6",
            "speaker": "Meera",
            "voice": "female_uk",
            "text": "Dan, let's check our stall kit before we lock the van. Did you grab the string lights and the sticky tape?"
          },
          {
            "qId": "d20261226-b1-1-q6",
            "speaker": "Dan",
            "voice": "male_uk",
            "text": "Yep, the fairy lights, scissors, and tape are in that blue crate, and I tucked the cash tin into my backpack."
          },
          {
            "qId": "d20261226-b1-1-q6",
            "speaker": "Meera",
            "voice": "female_uk",
            "text": "Great, what about the waterproof plastic cover in case it pours later?"
          },
          {
            "qId": "d20261226-b1-1-q6",
            "speaker": "Dan",
            "voice": "male_uk",
            "text": "Oh no—I laid it on the hall chair to wipe it dry and walked straight past it! Good thing we checked."
          },
          {
            "qId": "d20261226-b1-1-q7",
            "speaker": "Kenji",
            "voice": "male_us",
            "text": "Attention all night market stallholders, this is Kenji at the info booth. The lantern parade is still starting on schedule at seven, and free tea tokens are ready whenever you need a break."
          },
          {
            "qId": "d20261226-b1-1-q7",
            "speaker": "Kenji",
            "voice": "male_us",
            "text": "However, a brief line of windy showers is heading over the park in about twenty minutes, so please weigh down loose flyers and pull any paper goods back under your canopies right now."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Where will Tessa and Gavin set up their book swap stall tonight?",
            "options": [
              "Beside the square fountain",
              "On the library steps",
              "Under the red archway"
            ],
            "answer": 2,
            "evidence": "We're directly under the red archway next to the corner bakery.",
            "whyWrong": {
              "0": "Khu vực đài phun nước đã bị hai xe bán đồ ăn chiếm chỗ trước đó một tiếng.",
              "1": "Bậc thang thư viện đang bị chặn lại vì lan can vừa mới sơn xong."
            },
            "fixTip": "Khi nghe 'Not this evening', gạch ngay địa điểm cũ và đợi câu chốt địa chỉ mới từ người phối hợp.",
            "vocabTags": [
              "folding table",
              "archway",
              "sheltered",
              "railings"
            ]
          },
          {
            "id": "d20261226-b1-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What time must stallholders finish moving their cars off the lane?",
            "options": [
              "4:45 p.m.",
              "5:15 p.m.",
              "5:30 p.m."
            ],
            "answer": 1,
            "evidence": "the safety team needs every vehicle completely off the lane by 5:15 p.m. at the latest.",
            "whyWrong": {
              "0": "4:45 p.m. là giờ làn bốc dỡ mở cửa cho xe chạy vào chứ không phải hạn chót rời đi.",
              "2": "5:30 p.m. là giờ khách đi bộ bắt đầu vào khu chợ đêm."
            },
            "fixTip": "Khi có 3 mốc giờ gần nhau, ghi tắt nhãn cạnh từng số: 4:45 open, 5:15 cars off, 5:30 visitors.",
            "vocabTags": [
              "loading lane",
              "stallholders",
              "pedestrians",
              "at the latest"
            ]
          },
          {
            "id": "d20261226-b1-1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which type of book did Sonia NOT manage to bring tonight?",
            "options": [
              "Crime novels",
              "Travel guides",
              "Cookery books"
            ],
            "answer": 0,
            "evidence": "so I didn't manage to bring any of them.",
            "whyWrong": {
              "1": "Sonia nói rõ cô ấy mang theo chủ yếu sách hướng dẫn du lịch.",
              "2": "Sách dạy nấu ăn cũ nằm sẵn trong hai túi đồ cô ấy mang tới chợ."
            },
            "fixTip": "Cẩn thận với cấu trúc 'I meant to, ... but ... didn't manage to' báo hiệu món đồ bị thiếu.",
            "vocabTags": [
              "genres",
              "crime novels",
              "cookery books",
              "manage to"
            ]
          },
          {
            "id": "d20261226-b1-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why were the new bookmarks printed on glossy paper?",
            "options": [
              "The print shop's colour printer had stopped working.",
              "The stall volunteers asked for a brand-new design.",
              "The paper she originally wanted was unavailable."
            ],
            "answer": 2,
            "evidence": "They had completely run out of the thick recycled card I asked for, so I had to take glossy sheets instead",
            "whyWrong": {
              "0": "Holly khẳng định máy in của cửa hàng vẫn hoạt động bình thường.",
              "1": "Màu sắc và phông chữ hoàn toàn giống hệt đợt in tháng trước."
            },
            "fixTip": "Nối cụm đồng nghĩa 'completely run out of ... I asked for' với 'originally wanted was unavailable'.",
            "vocabTags": [
              "glossy",
              "recycled card",
              "run out of",
              "identical"
            ]
          },
          {
            "id": "d20261226-b1-1-q5",
            "num": 5,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Freya feel about being located next to the taco stand?",
            "options": [
              "She plans to request a quieter space next month.",
              "She welcomes it because it brings more visitors over.",
              "She regrets spending so much time on setup."
            ],
            "answer": 1,
            "evidence": "Everyone waiting in the taco queue ends up wandering over to browse our paperbacks, so the noise has actually been brilliant for us.",
            "whyWrong": {
              "0": "Đó là dự đoán của Callum, nhưng Freya phản bác ngay bằng 'No way!'.",
              "2": "Cô ấy chỉ nói đã chuẩn bị tâm lý lúc đầu chứ không hề hối tiếc chuyện dựng quầy."
            },
            "fixTip": "Nghe lời đáp sau 'No way!' và tính từ tích cực 'brilliant' để suy ra thái độ thật của người nói.",
            "vocabTags": [
              "braced myself",
              "queue",
              "wander over",
              "browse"
            ]
          },
          {
            "id": "d20261226-b1-1-q6",
            "num": 6,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What did Dan forget to pack in the stall kit?",
            "options": [
              "The waterproof cover",
              "The fairy lights",
              "The cash tin"
            ],
            "answer": 0,
            "evidence": "Oh no—I laid it on the hall chair to wipe it dry and walked straight past it!",
            "whyWrong": {
              "1": "Dây đèn trang trí đã nằm gọn trong thùng nhựa màu xanh cùng kéo và băng dính.",
              "2": "Hộp đựng tiền đã được Dan cất sẵn trong ba lô của anh ấy."
            },
            "fixTip": "Đánh dấu tích các món có trong 'crate/backpack' và bắt tiếng thở dài 'Oh no' để chốt đúng đồ bị bỏ quên.",
            "vocabTags": [
              "stall kit",
              "waterproof cover",
              "fairy lights",
              "cash tin"
            ]
          },
          {
            "id": "d20261226-b1-1-q7",
            "num": 7,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the main purpose of Kenji's announcement?",
            "options": [
              "To announce that the lantern parade has been cancelled",
              "To advise stallholders to protect items from bad weather",
              "To invite visitors to collect free tea tokens"
            ],
            "answer": 1,
            "evidence": "please weigh down loose flyers and pull any paper goods back under your canopies right now.",
            "whyWrong": {
              "0": "Kenji nói rõ lễ diễu hành đèn lồng vẫn diễn ra đúng lịch lúc 7 giờ.",
              "2": "Phiếu trà miễn phí dành cho người bán khi nghỉ giải lao, không phải mục đích chính của thông báo."
            },
            "fixTip": "Chú ý câu sau từ nối 'However' và mệnh lệnh 'right now' — đó luôn là thông điệp khẩn cần làm ngay.",
            "vocabTags": [
              "on schedule",
              "weigh down",
              "loose flyers",
              "canopies"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "mcq",
        "title": "Part 2: Short Conversations — Opinions & Agreements",
        "instructions": "Listen to six short conversations at the book swap and night market. For each question, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-b1-1-q8",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "Our teenage visitors walked straight past the book table last week. Should we halve the swap token price or invite a history speaker?"
          },
          {
            "qId": "d20261226-b1-1-q8",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "Lower fees won't change much if titles look boring, and a talk might drag on past sunset."
          },
          {
            "qId": "d20261226-b1-1-q8",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "What if we wrap mystery picks in brown paper and write three short clues about the plot on the front?"
          },
          {
            "qId": "d20261226-b1-1-q8",
            "speaker": "Liam",
            "voice": "male_uk",
            "text": "Yes, a blind-date table is spot on—everyone loves guessing what's hidden inside!"
          },
          {
            "qId": "d20261226-b1-1-q9",
            "speaker": "Chloe",
            "voice": "female_us",
            "text": "Raj, the council's new night market permit took me nearly an hour to fill out, and the fee crept up slightly too."
          },
          {
            "qId": "d20261226-b1-1-q9",
            "speaker": "Raj",
            "voice": "male_au",
            "text": "True, the paperwork is fiddlier than last summer, I won't pretend otherwise."
          },
          {
            "qId": "d20261226-b1-1-q9",
            "speaker": "Chloe",
            "voice": "female_us",
            "text": "So you think they made a mistake bringing it in?"
          },
          {
            "qId": "d20261226-b1-1-q9",
            "speaker": "Raj",
            "voice": "male_au",
            "text": "Actually, no. It keeps unlicensed vans out of the emergency lane, and regular stalls finally get a guaranteed spot each week. Overall, it's been well worth it."
          },
          {
            "qId": "d20261226-b1-1-q10",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "I stared at that vintage railway map at the stall opposite us for ages, Rosa, and walked away empty-handed."
          },
          {
            "qId": "d20261226-b1-1-q10",
            "speaker": "Rosa",
            "voice": "female_uk",
            "text": "Was he asking too much for it? I noticed a tiny crease in one corner."
          },
          {
            "qId": "d20261226-b1-1-q10",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Not at all, he even offered me a fiver off because of that crease."
          },
          {
            "qId": "d20261226-b1-1-q10",
            "speaker": "Rosa",
            "voice": "female_uk",
            "text": "Then why didn't you buy it?"
          },
          {
            "qId": "d20261226-b1-1-q10",
            "speaker": "Ben",
            "voice": "male_uk",
            "text": "Honestly, I literally have nowhere left on my flat walls to hang anything else."
          },
          {
            "qId": "d20261226-b1-1-q11",
            "speaker": "Aisha",
            "voice": "female_au",
            "text": "I'm starving, Tom! Want to grab dinner from the spicy noodle van before the eight o'clock rush?"
          },
          {
            "qId": "d20261226-b1-1-q11",
            "speaker": "Tom",
            "voice": "male_us",
            "text": "Have you seen the line? Half the park is standing there already, and the dumpling booth sold out ten minutes ago."
          },
          {
            "qId": "d20261226-b1-1-q11",
            "speaker": "Aisha",
            "voice": "female_au",
            "text": "Good catch! What about the wood-fired flatbread wraps next to the fountain?"
          },
          {
            "qId": "d20261226-b1-1-q11",
            "speaker": "Tom",
            "voice": "male_us",
            "text": "Zero queue and they come straight out of the oven—let's go for those right now."
          },
          {
            "qId": "d20261226-b1-1-q12",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "People keep dropping off huge bags of paper tonight, Nico. Should we just put everything straight onto the table?"
          },
          {
            "qId": "d20261226-b1-1-q12",
            "speaker": "Nico",
            "voice": "male_us",
            "text": "Check the boxes quickly first. Clean paperback fiction and laminated recipe cards are always welcome."
          },
          {
            "qId": "d20261226-b1-1-q12",
            "speaker": "Hannah",
            "voice": "female_uk",
            "text": "What about those torn school workbooks with pen marks all through the exercises?"
          },
          {
            "qId": "d20261226-b1-1-q12",
            "speaker": "Nico",
            "voice": "male_us",
            "text": "Definitely don't put written-in workbooks on the swap table—nobody wants someone else's half-finished homework."
          },
          {
            "qId": "d20261226-b1-1-q13",
            "speaker": "Zoe",
            "voice": "female_us",
            "text": "Omar, could I possibly swap the eight o'clock desk shift with you so you take the first half-hour instead?"
          },
          {
            "qId": "d20261226-b1-1-q13",
            "speaker": "Omar",
            "voice": "male_uk",
            "text": "Sure, I don't mind. Need to rush off for the early train, or is your sister visiting?"
          },
          {
            "qId": "d20261226-b1-1-q13",
            "speaker": "Zoe",
            "voice": "female_us",
            "text": "No, I'm staying till closing—I just want twenty quiet minutes to wander around and see what the other stalls are selling before everyone packs up."
          },
          {
            "qId": "d20261226-b1-1-q13",
            "speaker": "Omar",
            "voice": "male_uk",
            "text": "Fair enough! Go check out the pottery stand before the mugs disappear."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-1-q8",
            "num": 8,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do Maya and Liam agree is the best way to attract teenage readers?",
            "options": [
              "Wrapping mystery books with short written clues",
              "Cutting the swap token fee in half",
              "Inviting a local historian to give a talk"
            ],
            "answer": 0,
            "evidence": "Yes, a blind-date table is spot on—everyone loves guessing what's hidden inside!",
            "whyWrong": {
              "1": "Liam cho rằng giảm phí đổi sách không hiệu quả nếu tựa sách trông nhàm chán.",
              "2": "Cậu ấy lo buổi nói chuyện lịch sử có thể kéo dài quá lâu sau khi mặt trời lặn."
            },
            "fixTip": "Tìm câu đồng thuận 'Yes, ... is spot on' để xác định giải pháp cả hai cùng chốt.",
            "vocabTags": [
              "token price",
              "drag on",
              "blind-date",
              "spot on"
            ]
          },
          {
            "id": "d20261226-b1-1-q9",
            "num": 9,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Raj's overall attitude toward the council's new permit rules?",
            "options": [
              "He regrets signing up for a regular stall.",
              "He believes the extra paperwork wastes everyone's time.",
              "He considers the system beneficial despite minor hassle."
            ],
            "answer": 2,
            "evidence": "It keeps unlicensed vans out of the emergency lane, and regular stalls finally get a guaranteed spot each week. Overall, it's been well worth it.",
            "whyWrong": {
              "0": "Raj không hề hối hận; trái lại anh thấy hài lòng vì có chỗ bán cố định.",
              "1": "Dù thừa nhận giấy tờ rắc rối hơn, anh vẫn khẳng định quy định mới rất đáng công sức."
            },
            "fixTip": "Tách biệt câu nhượng bộ ban đầu ('True, ... fiddlier') với đánh giá tổng kết sau 'Overall'.",
            "vocabTags": [
              "permit",
              "fiddlier",
              "unlicensed",
              "guaranteed spot"
            ]
          },
          {
            "id": "d20261226-b1-1-q10",
            "num": 10,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why did Ben decide NOT to buy the vintage railway map?",
            "options": [
              "The seller refused to lower the asking price.",
              "He lacks space at home to display it.",
              "A large tear had ruined the map's corner."
            ],
            "answer": 1,
            "evidence": "I literally have nowhere left on my flat walls to hang anything else.",
            "whyWrong": {
              "0": "Người bán thậm chí đã chủ động giảm cho Ben 5 bảng Anh.",
              "2": "Bản đồ chỉ có một nếp gấp nhỏ chứ không bị rách lớn."
            },
            "fixTip": "Nhớ cách nói diễn giải 'have nowhere left on my flat walls' đồng nghĩa với 'lacks space at home'.",
            "vocabTags": [
              "vintage",
              "empty-handed",
              "crease",
              "fiver off"
            ]
          },
          {
            "id": "d20261226-b1-1-q11",
            "num": 11,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which meal do Aisha and Tom agree to buy?",
            "options": [
              "Spicy noodles",
              "Fresh dumplings",
              "Flatbread wraps"
            ],
            "answer": 2,
            "evidence": "Zero queue and they come straight out of the oven—let's go for those right now.",
            "whyWrong": {
              "0": "Quầy mì cay đang có hàng người xếp dài ngoằng.",
              "1": "Quầy bánh bao đã bán hết sạch từ mười phút trước."
            },
            "fixTip": "Chú ý hai lý do loại bỏ đầu tiên (đông người, hết hàng) để chọn đúng món cuối cùng hai bạn cùng đồng ý.",
            "vocabTags": [
              "starving",
              "rush",
              "sold out",
              "flatbread wraps"
            ]
          },
          {
            "id": "d20261226-b1-1-q12",
            "num": 12,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Nico say they must NOT put on the swap table?",
            "options": [
              "School workbooks that have writing inside",
              "Clean paperback fiction",
              "Laminated recipe cards"
            ],
            "answer": 0,
            "evidence": "Definitely don't put written-in workbooks on the swap table",
            "whyWrong": {
              "1": "Tiểu thuyết bìa mềm còn sạch sẽ luôn được quầy đón nhận.",
              "2": "Các thẻ công thức ép nhựa cũng được Nico xác nhận là nhận đổi."
            },
            "fixTip": "Bắt cụm phủ định mạnh 'Definitely don't' để phân biệt thứ bị từ chối với hai món 'always welcome'.",
            "vocabTags": [
              "drop off",
              "paperback fiction",
              "laminated",
              "workbooks"
            ]
          },
          {
            "id": "d20261226-b1-1-q13",
            "num": 13,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Zoe ask to swap her shift with Omar?",
            "options": [
              "She needs to catch an earlier train home.",
              "She wants time to browse the rest of the market.",
              "She is meeting her sister near the pottery stand."
            ],
            "answer": 1,
            "evidence": "I just want twenty quiet minutes to wander around and see what the other stalls are selling",
            "whyWrong": {
              "0": "Zoe khẳng định cô ấy sẽ ở lại đến lúc đóng cửa chứ không về sớm.",
              "2": "Chuyện chị gái đến thăm chỉ là câu hỏi đoán sai của Omar."
            },
            "fixTip": "Liên kết 'wander around and see what the other stalls are selling' với 'browse the rest of the market'.",
            "vocabTags": [
              "swap shifts",
              "closing",
              "wander around",
              "pottery stand"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "gap",
        "title": "Part 3: Volunteer Briefing — Harbourview Night Market",
        "instructions": "Listen to a coordinator briefing volunteers before the book swap opens. Write the correct word or number in each gap.",
        "multiExtract": false,
        "formTitle": "Harbourview Book Swap & Night Market — Volunteer Briefing",
        "script": [
          {
            "qId": "d20261226-b1-1-q14",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Good evening, everyone, and welcome to the Harbourview Book Swap! Please check your map carefully: we were originally allocated Stall 12 next to the vintage jackets, but that moved yesterday, so you'll find our book swap at Stall 14 tonight, right between the candles and Stall 16's herbal tea."
          },
          {
            "qId": "d20261226-b1-1-q15",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "If a visitor needs to sign up for next month's slot or report a lost item, send them directly to our night market manager, David Marlowe. For the contact sheet, his surname is spelled M-A-R-L-O-W-E."
          },
          {
            "qId": "d20261226-b1-1-q16",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Once the tables are up, helpers get a free warm drink from the community van. We normally serve filter coffee, though the machine ran out of beans earlier, and bottled tea costs extra, so tonight everyone gets a mug of hot chocolate instead."
          },
          {
            "qId": "d20261226-b1-1-q17",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "A quick reminder on what goes in the swap crates: graphic novels, history books, and clean comics are fine, though please politely turn away glossy magazines because their loose pages tear almost immediately during evening browsing."
          },
          {
            "qId": "d20261226-b1-1-q18",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "To keep things lively, anyone who brings and swaps five books tonight earns a small reward—not a cash prize, just a three-pound bakery voucher you can spend on sourdough loaves or cinnamon buns at the stall beside us."
          },
          {
            "qId": "d20261226-b1-1-q19",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Finally, let's check the evening schedule. The acoustic band finishes at 9:30 p.m. and market gates clear of visitors ten minutes later, while volunteers need to finish packing the last crates away by 9:45 p.m. before the park floodlights go off at ten."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-1-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Book swap stall number: Stall ______",
            "hint": "Một con số (vị trí quầy)",
            "answer": "14",
            "accept": [
              "14",
              "fourteen"
            ],
            "evidence": "so you'll find our book swap at Stall 14 tonight",
            "whyWrong": "Rất dễ điền nhầm số 12 (vị trí cũ đã đổi) hoặc 16 (quầy trà thảo mộc kế bên).",
            "fixTip": "Ghi nhanh mọi số nghe được nhưng gạch bỏ số đứng sau 'originally' và kiểm tra lại số gắn với 'our book swap'.",
            "vocabTags": [
              "allocated",
              "vintage jackets",
              "herbal tea",
              "moved"
            ]
          },
          {
            "id": "d20261226-b1-1-q15",
            "num": 15,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Surname of night market manager: David ______",
            "hint": "Họ người được đánh vần từng chữ cái",
            "answer": "Marlowe",
            "accept": [
              "Marlowe",
              "marlowe"
            ],
            "evidence": "his surname is spelled M-A-R-L-O-W-E.",
            "whyWrong": "Người nghe dễ viết thiếu chữ E câm ở cuối từ ('Marlow') hoặc nhầm nguyên âm A/O.",
            "fixTip": "Viết đúng từng chữ cái khi loa đánh vần, rồi đọc lại để chắc chắn không bỏ sót chữ E cuối cùng.",
            "vocabTags": [
              "lost item",
              "contact sheet",
              "surname",
              "spelled"
            ]
          },
          {
            "id": "d20261226-b1-1-q16",
            "num": 16,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Free drink offered to helpers after setup: hot ______",
            "hint": "Một danh từ đồ uống nóng",
            "answer": "chocolate",
            "accept": [
              "chocolate"
            ],
            "evidence": "so tonight everyone gets a mug of hot chocolate instead.",
            "whyWrong": "Bẫy rất quen thuộc: 'coffee' được nhắc đầu tiên nhưng máy pha hết hạt, còn trà đóng chai phải trả tiền.",
            "fixTip": "Nghe đến tận từ 'instead' ở cuối câu trước khi chốt tên món đồ uống miễn phí.",
            "vocabTags": [
              "filter coffee",
              "ran out of beans",
              "mug",
              "instead"
            ]
          },
          {
            "id": "d20261226-b1-1-q17",
            "num": 17,
            "type": "gap",
            "skill": "negation",
            "prompt": "Item volunteers must politely refuse for swapping: ______",
            "hint": "Danh từ số nhiều (loại ấn phẩm)",
            "answer": "magazines",
            "accept": [
              "magazines",
              "magazine",
              "glossy magazines"
            ],
            "evidence": "please politely turn away glossy magazines",
            "whyWrong": "Cẩn thận đừng điền 'comics' hay 'history books' vì đó là các loại được chấp nhận; nhớ thêm 's' số nhiều cho 'magazines'.",
            "fixTip": "Chú ý cụm từ chối lịch sự 'politely turn away' để chọn đúng món không được nhận đổi.",
            "vocabTags": [
              "graphic novels",
              "turn away",
              "loose pages",
              "tear"
            ]
          },
          {
            "id": "d20261226-b1-1-q18",
            "num": 18,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Reward for swapping five books: a three-pound ______ voucher.",
            "hint": "Một danh từ (cửa hàng bánh)",
            "answer": "bakery",
            "accept": [
              "bakery"
            ],
            "evidence": "just a three-pound bakery voucher you can spend on sourdough loaves or cinnamon buns",
            "whyWrong": "Đề bài dễ gây nhiễu với 'cash' (tiền mặt), nhưng phần thưởng chỉ là phiếu mua tại tiệm bánh kế bên.",
            "fixTip": "Nghe cụm phủ định 'not a cash prize' và bắt đúng danh từ đứng ngay trước chữ 'voucher'.",
            "vocabTags": [
              "reward",
              "bakery voucher",
              "sourdough loaves",
              "cinnamon buns"
            ]
          },
          {
            "id": "d20261226-b1-1-q19",
            "num": 19,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Time volunteers must finish packing up: ______ p.m.",
            "hint": "Một mốc giờ buổi tối (vd: 9:45)",
            "answer": "9:45",
            "accept": [
              "9:45",
              "9.45",
              "nine forty-five",
              "quarter to ten"
            ],
            "evidence": "volunteers need to finish packing the last crates away by 9:45 p.m.",
            "whyWrong": "Dễ nhầm với 9:30 (nhạc kết thúc) hoặc 10:00 (đèn pha tắt) thay vì hạn thu dọn của tình nguyện viên.",
            "fixTip": "Ghi riêng ba mốc giờ trên nháp: 9:30 band, 9:45 packing, 10:00 lights off.",
            "vocabTags": [
              "acoustic band",
              "gates clear",
              "crates",
              "floodlights"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4: Radio Interview — Founder of the Lantern Book Swap",
        "instructions": "Listen to a radio interview with Saffron, who organises a community book swap at the night market. For each question, choose the best answer (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-b1-1-q20",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Welcome back to Neighbourhood Voices. I'm chatting with Saffron, founder of the Lantern Book Swap. Saffron, what sparked the idea in the first place?"
          },
          {
            "qId": "d20261226-b1-1-q20",
            "speaker": "Saffron",
            "voice": "female_au",
            "text": "Well, people assume my tiny flat was overflowing or that our branch library had shut down, which actually isn't true—the library is thriving. What pushed me was seeing boxes of perfectly good paperbacks left beside apartment bins every moving weekend. I asked the night market team for one spare trestle table, and off we went."
          },
          {
            "qId": "d20261226-b1-1-q21",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "You get a huge mix of ages stopping by. Have teenagers warmed to the stall too?"
          },
          {
            "qId": "d20261226-b1-1-q21",
            "speaker": "Saffron",
            "voice": "female_au",
            "text": "At first, I wondered if they only came over for the free origami bookmarks. They'd hover nervously beside the thick classic novels. Yet the moment we shifted graphic novels and sci-fi up front, they stayed chatting for ages—nobody quizzes them or grades their choice, so they genuinely love picking something out on their own terms."
          },
          {
            "qId": "d20261226-b1-1-q22",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Running an outdoor table all year can't be smooth sailing. What headaches have come up?"
          },
          {
            "qId": "d20261226-b1-1-q22",
            "speaker": "Saffron",
            "voice": "female_au",
            "text": "Oh, sudden autumn showers have definitely soaked a few covers, and there were Fridays when volunteers caught flu and cancelled at the last minute. One worry that never happened, though, was backlash from local bookshop owners—in fact, the independent shop up the high street drops off proof copies and shares our flyers."
          },
          {
            "qId": "d20261226-b1-1-q23",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "What a lovely community spirit! Thinking back to last winter's busiest evening, what surprised you most?"
          },
          {
            "qId": "d20261226-b1-1-q23",
            "speaker": "Saffron",
            "voice": "female_au",
            "text": "I'd braced myself to run out of hot spiced juice, and romance titles flying off the table is totally normal in December. What actually caught me off guard was a retired carpenter turning up unannounced with two custom oak shelves measured perfectly to fit our trestle tables."
          },
          {
            "qId": "d20261226-b1-1-q24",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "Listeners in other towns often email asking how to start a swap like yours. What's the golden rule?"
          },
          {
            "qId": "d20261226-b1-1-q24",
            "speaker": "Saffron",
            "voice": "female_au",
            "text": "Forget collecting deposits or waiting until you've stored five hundred donated titles in your garage. Keep the exchange rules effortless—one book in, one book out, or borrow one and bring it next week—so first-timers don't feel intimidated when they step up."
          },
          {
            "qId": "d20261226-b1-1-q25",
            "speaker": "Martin",
            "voice": "male_uk",
            "text": "And looking ahead to next year, where would you love to take the Lantern Book Swap?"
          },
          {
            "qId": "d20261226-b1-1-q25",
            "speaker": "Saffron",
            "voice": "female_au",
            "text": "I have no interest in renting a paid high-street shop, and I don't think curiosity is fading anytime soon. My dream is to connect volunteer teams so pop-up swaps appear across four or five evening markets around town—still completely free, just reaching more neighbours."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-1-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why did Saffron originally start the book swap at the night market?",
            "options": [
              "Her local branch library had recently closed down.",
              "She noticed good books being thrown away near flats.",
              "She wanted to clear extra shelves in her own apartment."
            ],
            "answer": 1,
            "evidence": "What pushed me was seeing boxes of perfectly good paperbacks left beside apartment bins every moving weekend.",
            "whyWrong": {
              "0": "Saffron khẳng định thư viện địa phương vẫn đang hoạt động rất tốt.",
              "2": "Đó chỉ là giả định sai lầm của mọi người chứ không phải lý do thật."
            },
            "fixTip": "Nghe mệnh đề 'What pushed me was...' để nắm đúng động lực khởi nguồn thay vì các phỏng đoán bị bác bỏ.",
            "vocabTags": [
              "thriving",
              "moving weekend",
              "trestle table",
              "sparked"
            ]
          },
          {
            "id": "d20261226-b1-1-q21",
            "num": 21,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Saffron imply about teenage visitors at the stall?",
            "options": [
              "They enjoy reading when given freedom and appealing genres.",
              "They only visit the stall to collect free bookmarks.",
              "They refuse to read anything besides thick classic novels."
            ],
            "answer": 0,
            "evidence": "nobody quizzes them or grades their choice, so they genuinely love picking something out on their own terms.",
            "whyWrong": {
              "1": "Saffron từng nghĩ như vậy ban đầu nhưng sau đó thực tế chứng minh ngược lại.",
              "2": "Thanh thiếu niên tỏ ra e dè trước tiểu thuyết cổ điển dày và hào hứng hơn với truyện tranh, khoa học viễn tưởng."
            },
            "fixTip": "Chú ý sự đối lập 'At first ... Yet the moment...' để hiểu đúng nhận định sau cùng của người được phỏng vấn.",
            "vocabTags": [
              "hover nervously",
              "classic novels",
              "sci-fi",
              "on their own terms"
            ]
          },
          {
            "id": "d20261226-b1-1-q22",
            "num": 22,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which problem has Saffron NOT experienced since starting the stall?",
            "options": [
              "Volunteers cancelling at short notice",
              "Rainwater damaging book covers",
              "Opposition from nearby bookshops"
            ],
            "answer": 2,
            "evidence": "One worry that never happened, though, was backlash from local bookshop owners",
            "whyWrong": {
              "0": "Đã có những tối thứ Sáu tình nguyện viên bị cúm và báo nghỉ sát giờ.",
              "1": "Những cơn mưa bất chợt mùa thu từng làm ướt bìa sách."
            },
            "fixTip": "Tìm cụm phủ định 'One worry that never happened' để loại hai khó khăn từng thực sự xảy ra.",
            "vocabTags": [
              "smooth sailing",
              "backlash",
              "independent shop",
              "proof copies"
            ]
          },
          {
            "id": "d20261226-b1-1-q23",
            "num": 23,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What surprised Saffron most during last winter's busiest evening?",
            "options": [
              "Running low on hot spiced juice",
              "A local carpenter donating custom-built shelves",
              "Selling out of romance novels quickly"
            ],
            "answer": 1,
            "evidence": "What actually caught me off guard was a retired carpenter turning up unannounced with two custom oak shelves",
            "whyWrong": {
              "0": "Việc cạn đồ uống nóng là chuyện cô ấy đã dự tính trước ('braced myself').",
              "2": "Saffron nói sách tình cảm hết nhanh vào tháng 12 là điều hoàn toàn bình thường."
            },
            "fixTip": "Cụm 'caught me off guard' đồng nghĩa trực tiếp với 'surprised me most' — nghe ngay danh từ đi sau nó.",
            "vocabTags": [
              "caught off guard",
              "unannounced",
              "oak shelves",
              "spiced juice"
            ]
          },
          {
            "id": "d20261226-b1-1-q24",
            "num": 24,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is Saffron's main advice for starting a book swap in another town?",
            "options": [
              "Store at least five hundred books before opening.",
              "Charge a small refundable deposit from day one.",
              "Make the borrowing rules simple and welcoming."
            ],
            "answer": 2,
            "evidence": "Keep the exchange rules effortless—one book in, one book out, or borrow one and bring it next week—so first-timers don't feel intimidated",
            "whyWrong": {
              "0": "Saffron khuyên không cần chờ tích đủ năm trăm cuốn mới bắt đầu.",
              "1": "Cô ấy nói thẳng nên quên việc thu tiền đặt cọc ('Forget collecting deposits')."
            },
            "fixTip": "Đừng mắc bẫy lời khuyên phủ định sau 'Forget...'; tập trung vào động từ khẳng định 'Keep...'.",
            "vocabTags": [
              "golden rule",
              "deposits",
              "effortless",
              "intimidated"
            ]
          },
          {
            "id": "d20261226-b1-1-q25",
            "num": 25,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Saffron feel about the swap's future over the next year?",
            "options": [
              "Optimistic it will spread across more markets for free",
              "Worried that local curiosity is starting to fade",
              "Eager to convert it into a paid high-street bookshop"
            ],
            "answer": 0,
            "evidence": "My dream is to connect volunteer teams so pop-up swaps appear across four or five evening markets around town—still completely free",
            "whyWrong": {
              "1": "Cô ấy tin rằng sự quan tâm của người dân sẽ chưa hề giảm đi trong thời gian tới.",
              "2": "Saffron khẳng định rõ mình không có ý định thuê mặt bằng cửa hàng thu phí."
            },
            "fixTip": "Nghe phần sau 'My dream is...' và kiểm tra cả yếu tố điều kiện 'still completely free'.",
            "vocabTags": [
              "high-street shop",
              "curiosity",
              "fading",
              "pop-up swaps"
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
    "durationMin": 30,
    "title": "Photography Workshop & Outdoor Exhibition",
    "topic": "Arts & Learning",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Extracts — Photography Workshop & Exhibition",
        "instructions": "Listen to seven short recordings about a photography workshop and outdoor exhibition. For each question, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-b1-2-q1",
            "speaker": "Rachel",
            "voice": "female_uk",
            "text": "Ready for the street-portrait workshop, Ben? Which lens are you slipping into your camera bag?"
          },
          {
            "qId": "d20261226-b1-2-q1",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "I'd love to bring my heavy zoom lens, but my cousin borrowed it for a football match. The wide-angle one is great for buildings, though it makes faces look weirdly stretched up close."
          },
          {
            "qId": "d20261226-b1-2-q1",
            "speaker": "Rachel",
            "voice": "female_uk",
            "text": "Good point—so you're going light today?"
          },
          {
            "qId": "d20261226-b1-2-q1",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "Yeah, I'll stick with the compact 50mm portrait lens. It handles afternoon shade brilliantly."
          },
          {
            "qId": "d20261226-b1-2-q2",
            "speaker": "Derek",
            "voice": "male_uk",
            "text": "Hi everyone, this is Derek leaving a quick update about Saturday's photography workshop. Our original timetable listed a 9:30 a.m. start, but the museum courtyard doesn't open its main gate until ten o'clock."
          },
          {
            "qId": "d20261226-b1-2-q2",
            "speaker": "Derek",
            "voice": "male_uk",
            "text": "Please grab a coffee across the road around 9:45 if you arrive early, and we'll officially kick off the session together at 10:15 a.m."
          },
          {
            "qId": "d20261226-b1-2-q3",
            "speaker": "Priya",
            "voice": "female_au",
            "text": "Sam, I'm signing up for the weekend outdoor exhibition workshop—what's actually covered in the fee?"
          },
          {
            "qId": "d20261226-b1-2-q3",
            "speaker": "Sam",
            "voice": "male_us",
            "text": "It includes one mounted A3 print for the garden display, plus morning coffee and pastries during the critique."
          },
          {
            "qId": "d20261226-b1-2-q3",
            "speaker": "Priya",
            "voice": "female_au",
            "text": "Nice! What about spare memory cards? Mine is almost full from last weekend."
          },
          {
            "qId": "d20261226-b1-2-q3",
            "speaker": "Sam",
            "voice": "male_us",
            "text": "Oh, spare memory cards aren't included, so definitely clear yours or buy an extra one before Saturday."
          },
          {
            "qId": "d20261226-b1-2-q4",
            "speaker": "Toby",
            "voice": "male_uk",
            "text": "What did you make of the temporary gallery layout at the exhibition yesterday, Mia? I thought the lighting looked sharp."
          },
          {
            "qId": "d20261226-b1-2-q4",
            "speaker": "Mia",
            "voice": "female_us",
            "text": "The spotlights were great, and the ticket queue moved super fast."
          },
          {
            "qId": "d20261226-b1-2-q4",
            "speaker": "Toby",
            "voice": "male_uk",
            "text": "Sounds like everything went smoothly then!"
          },
          {
            "qId": "d20261226-b1-2-q4",
            "speaker": "Mia",
            "voice": "female_us",
            "text": "Not quite—the panels were squeezed so tightly near the desk that you couldn't step back properly to see the big panoramic prints."
          },
          {
            "qId": "d20261226-b1-2-q5",
            "speaker": "Lucy",
            "voice": "female_uk",
            "text": "Are you still submitting that night-bus photo to the park exhibition, Gabe?"
          },
          {
            "qId": "d20261226-b1-2-q5",
            "speaker": "Gabe",
            "voice": "male_us",
            "text": "I nearly pulled it out last night! It's a little grainy, and half the entrants own much pricier gear than mine."
          },
          {
            "qId": "d20261226-b1-2-q5",
            "speaker": "Lucy",
            "voice": "female_uk",
            "text": "Come on, the reflections on the rain-soaked window are gorgeous."
          },
          {
            "qId": "d20261226-b1-2-q5",
            "speaker": "Gabe",
            "voice": "male_us",
            "text": "Well, the workshop tutor singled out the atmosphere in class, so I've decided to mount it and see what visitors think."
          },
          {
            "qId": "d20261226-b1-2-q6",
            "speaker": "Naomi",
            "voice": "female_au",
            "text": "Leo, where should we hang the weatherproof banners for the garden exhibition this morning?"
          },
          {
            "qId": "d20261226-b1-2-q6",
            "speaker": "Leo",
            "voice": "male_uk",
            "text": "Forget the iron railings—gardeners are trimming the hedges right behind them until noon. And covering the glass café windows would make the tearoom far too dark."
          },
          {
            "qId": "d20261226-b1-2-q6",
            "speaker": "Naomi",
            "voice": "female_au",
            "text": "Right, what about the wooden fence beside the fountain pond?"
          },
          {
            "qId": "d20261226-b1-2-q6",
            "speaker": "Leo",
            "voice": "male_uk",
            "text": "Ideal! It gets soft tree shade and everyone walking past can read them clearly."
          },
          {
            "qId": "d20261226-b1-2-q7",
            "speaker": "Callum",
            "voice": "male_us",
            "text": "Welcome to our riverfront photo walk, folks. Keep an eye on your footing near the damp grass, and remember your return tram ticket is stamped for four o'clock."
          },
          {
            "qId": "d20261226-b1-2-q7",
            "speaker": "Callum",
            "voice": "male_us",
            "text": "Above all, before pointing your lens closely at any stranger, please smile and ask permission first—if someone shakes their head, move politely on to the next scene."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which lens will Ben take to the street-portrait workshop?",
            "options": [
              "His heavy zoom lens",
              "The compact 50mm portrait lens",
              "His wide-angle building lens"
            ],
            "answer": 1,
            "evidence": "Yeah, I'll stick with the compact 50mm portrait lens.",
            "whyWrong": {
              "0": "Ống kính zoom nặng đã được anh họ của Ben mượn đi chụp trận bóng đá.",
              "2": "Ống kính góc rộng làm khuôn mặt bị méo khi chụp chân dung cận cảnh."
            },
            "fixTip": "Nghe cụm chốt quyết định 'I'll stick with...' sau khi hai ống kính kia lần lượt bị loại trừ.",
            "vocabTags": [
              "zoom lens",
              "wide-angle",
              "portrait lens",
              "compact"
            ]
          },
          {
            "id": "d20261226-b1-2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What time will Saturday's photography workshop officially begin?",
            "options": [
              "9:30 a.m.",
              "9:45 a.m.",
              "10:15 a.m."
            ],
            "answer": 2,
            "evidence": "we'll officially kick off the session together at 10:15 a.m.",
            "whyWrong": {
              "0": "9:30 a.m. là giờ cũ trên lịch trình trước khi bị điều chỉnh.",
              "1": "9:45 a.m. chỉ là giờ gợi ý uống cà phê bên kia đường nếu học viên tới sớm."
            },
            "fixTip": "Bắt cụm 'officially kick off' thay vì lấy ngay con số đầu tiên nhắc về lịch trình cũ.",
            "vocabTags": [
              "timetable",
              "courtyard",
              "kick off",
              "officially"
            ]
          },
          {
            "id": "d20261226-b1-2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which item is NOT included in the weekend workshop fee?",
            "options": [
              "Spare memory cards",
              "One mounted A3 print",
              "Morning coffee and pastries"
            ],
            "answer": 0,
            "evidence": "Oh, spare memory cards aren't included, so definitely clear yours or buy an extra one",
            "whyWrong": {
              "1": "Học phí đã bao gồm một bản in khổ A3 gắn khung trưng bày trong vườn.",
              "2": "Cà phê và bánh ngọt buổi sáng cũng nằm trong quyền lợi của khóa học."
            },
            "fixTip": "Để ý thể phủ định ngắn 'aren't included' để xác định thứ học viên phải tự chuẩn bị.",
            "vocabTags": [
              "mounted",
              "critique",
              "pastries",
              "memory cards"
            ]
          },
          {
            "id": "d20261226-b1-2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What criticism does Mia make about yesterday's gallery layout?",
            "options": [
              "The spotlights were too dim to see the colours.",
              "The ticket queue took far too long to clear.",
              "There was not enough space to view large prints properly."
            ],
            "answer": 2,
            "evidence": "the panels were squeezed so tightly near the desk that you couldn't step back properly to see the big panoramic prints.",
            "whyWrong": {
              "0": "Mia khen ánh đèn rọi rất ổn ('spotlights were great').",
              "1": "Cô ấy nói hàng mua vé di chuyển cực nhanh."
            },
            "fixTip": "Diễn giải lại 'squeezed so tightly ... couldn't step back' thành 'not enough space to view'.",
            "vocabTags": [
              "spotlights",
              "squeezed tightly",
              "panoramic",
              "layout"
            ]
          },
          {
            "id": "d20261226-b1-2-q5",
            "num": 5,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Gabe feel about entering his night-bus photograph?",
            "options": [
              "Nervous at first, but encouraged enough to display it",
              "Angry that other entrants own more expensive gear",
              "Certain that it will win first prize at the park"
            ],
            "answer": 0,
            "evidence": "the workshop tutor singled out the atmosphere in class, so I've decided to mount it and see what visitors think.",
            "whyWrong": {
              "1": "Cậu ấy chỉ lo ngại thiết bị của người khác đắt tiền hơn chứ không tức giận.",
              "2": "Gabe vẫn còn khá khiêm tốn, chỉ muốn treo thử xem phản hồi của khách."
            },
            "fixTip": "Kết hợp cảm xúc lo lúc đầu ('nearly pulled it out') với quyết định tích cực sau lời khen của giáo viên.",
            "vocabTags": [
              "grainy",
              "entrants",
              "singled out",
              "atmosphere"
            ]
          },
          {
            "id": "d20261226-b1-2-q6",
            "num": 6,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Where will Naomi and Leo hang the exhibition banners?",
            "options": [
              "Along the iron railings",
              "On the wooden fence beside the pond",
              "Across the café glass windows"
            ],
            "answer": 1,
            "evidence": "Right, what about the wooden fence beside the fountain pond?",
            "whyWrong": {
              "0": "Thợ làm vườn đang tỉa hàng rào cây ngay sau lan can sắt đến trưa.",
              "2": "Treo lên cửa kính sẽ khiến bên trong quán trà bị quá tối."
            },
            "fixTip": "Theo dõi phản ứng 'Ideal!' của Leo ngay sau câu đề xuất về hàng rào gỗ cạnh ao đài phun nước.",
            "vocabTags": [
              "weatherproof banners",
              "railings",
              "trimming hedges",
              "wooden fence"
            ]
          },
          {
            "id": "d20261226-b1-2-q7",
            "num": 7,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the main rule Callum emphasises before the photo walk begins?",
            "options": [
              "Keep camera bags closed near the tram stop",
              "Walk only along dry paths away from the river",
              "Ask strangers for permission before close-up shots"
            ],
            "answer": 2,
            "evidence": "Above all, before pointing your lens closely at any stranger, please smile and ask permission first",
            "whyWrong": {
              "0": "Ông ấy chỉ nhắc giờ hiệu lực của vé tàu điện chứ không cấm mở túi máy ảnh.",
              "1": "Callum chỉ nhắc cẩn thận bước chân chỗ cỏ ẩm, không cấm đi gần bờ sông."
            },
            "fixTip": "Cụm mở đầu 'Above all' báo hiệu quy tắc quan trọng nhất cả đoạn hướng dẫn.",
            "vocabTags": [
              "footing",
              "damp grass",
              "above all",
              "ask permission"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "mcq",
        "title": "Part 2: Short Conversations — Workshop Feedback & Prep",
        "instructions": "Listen to six short conversations about the photography workshop and outdoor exhibition. For each question, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-b1-2-q8",
            "speaker": "Eva",
            "voice": "female_us",
            "text": "That morning editing session flew by! The biscuit table was nice and the keyboard shortcuts saved me time."
          },
          {
            "qId": "d20261226-b1-2-q8",
            "speaker": "Kiran",
            "voice": "male_uk",
            "text": "Definitely, though I reckon we'd pick up keyboard tricks from any video online."
          },
          {
            "qId": "d20261226-b1-2-q8",
            "speaker": "Eva",
            "voice": "female_us",
            "text": "Same here. What truly changed my pictures was getting honest feedback on my own raw shots in front of the group."
          },
          {
            "qId": "d20261226-b1-2-q8",
            "speaker": "Kiran",
            "voice": "male_uk",
            "text": "Oh, completely! Hearing strangers spot my cropping mistakes helped more than anything else."
          },
          {
            "qId": "d20261226-b1-2-q9",
            "speaker": "Sienna",
            "voice": "female_au",
            "text": "What did you think of turning the entire exhibition into black-and-white prints, Oscar?"
          },
          {
            "qId": "d20261226-b1-2-q9",
            "speaker": "Oscar",
            "voice": "male_us",
            "text": "It would look really cohesive, wouldn't it? Very classic museum style."
          },
          {
            "qId": "d20261226-b1-2-q9",
            "speaker": "Sienna",
            "voice": "female_au",
            "text": "I agree monochrome works brilliantly for the old brick architecture shots. Still, those autumn market stalls would lose half their warmth without colour."
          },
          {
            "qId": "d20261226-b1-2-q9",
            "speaker": "Oscar",
            "voice": "male_us",
            "text": "Fair point—maybe we just keep the strongest buildings in black and white."
          },
          {
            "qId": "d20261226-b1-2-q10",
            "speaker": "Jordan",
            "voice": "male_uk",
            "text": "Is that your dad's old metal tripod, Tess? It weighs a ton! Why didn't you order a lighter carbon one?"
          },
          {
            "qId": "d20261226-b1-2-q10",
            "speaker": "Tess",
            "voice": "female_uk",
            "text": "I almost clicked buy last week—delivery was even free and super quick."
          },
          {
            "qId": "d20261226-b1-2-q10",
            "speaker": "Jordan",
            "voice": "male_uk",
            "text": "So what stopped you?"
          },
          {
            "qId": "d20261226-b1-2-q10",
            "speaker": "Tess",
            "voice": "female_uk",
            "text": "I barely shoot long exposures twice a year, so splashing out eighty pounds on gear I hardly touch just didn't make sense."
          },
          {
            "qId": "d20261226-b1-2-q11",
            "speaker": "Felix",
            "voice": "male_au",
            "text": "Hana, before I mount my seaside cliff print, does the dark wooden frame suit the caption font?"
          },
          {
            "qId": "d20261226-b1-2-q11",
            "speaker": "Hana",
            "voice": "female_us",
            "text": "The frame looks classy and the font is crisp from two metres back."
          },
          {
            "qId": "d20261226-b1-2-q11",
            "speaker": "Felix",
            "voice": "male_au",
            "text": "Awesome, so it's ready to hang?"
          },
          {
            "qId": "d20261226-b1-2-q11",
            "speaker": "Hana",
            "voice": "female_us",
            "text": "Wait—look at the water. It slopes down slightly on the left, so just straighten that sea line before it goes up on the board."
          },
          {
            "qId": "d20261226-b1-2-q12",
            "speaker": "Amira",
            "voice": "female_uk",
            "text": "Noah, I've sorted the welcome desk rota for Saturday's outdoor show. I'm happy to greet visitors and jot down comments in the guestbook all afternoon."
          },
          {
            "qId": "d20261226-b1-2-q12",
            "speaker": "Noah",
            "voice": "male_us",
            "text": "Lovely! Someone also suggested bringing a laptop so you can polish late prints behind the desk."
          },
          {
            "qId": "d20261226-b1-2-q12",
            "speaker": "Amira",
            "voice": "female_uk",
            "text": "Oh, count me out for that. I refuse to sit staring at a screen editing files while guests are standing right there wanting to chat."
          },
          {
            "qId": "d20261226-b1-2-q13",
            "speaker": "Dylan",
            "voice": "male_uk",
            "text": "Grace, why did the exhibition team spend extra money laminating every little photo caption card?"
          },
          {
            "qId": "d20261226-b1-2-q13",
            "speaker": "Grace",
            "voice": "female_au",
            "text": "Well, visitors aren't really spilling coffee on them, and string holds them fine in a breeze."
          },
          {
            "qId": "d20261226-b1-2-q13",
            "speaker": "Dylan",
            "voice": "male_uk",
            "text": "Ah, morning dampness?"
          },
          {
            "qId": "d20261226-b1-2-q13",
            "speaker": "Grace",
            "voice": "female_au",
            "text": "Exactly—ordinary card curls up completely after one night of garden mist and light drizzle."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-2-q8",
            "num": 8,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What do Eva and Kiran agree was the most useful part of the editing session?",
            "options": [
              "Learning quick keyboard shortcuts",
              "Receiving honest feedback on their raw shots",
              "Enjoying snacks during the break"
            ],
            "answer": 1,
            "evidence": "What truly changed my pictures was getting honest feedback on my own raw shots in front of the group.",
            "whyWrong": {
              "0": "Kiran nói phím tắt có thể tự học từ bất kỳ video nào trên mạng.",
              "2": "Đồ ăn nhẹ chỉ được nhắc lướt qua là dễ thương chứ không phải điều hữu ích nhất."
            },
            "fixTip": "Tìm cụm nhấn mạnh chung 'What truly changed...' đi kèm lời tán thành 'Oh, completely!'.",
            "vocabTags": [
              "editing session",
              "shortcuts",
              "raw shots",
              "cropping"
            ]
          },
          {
            "id": "d20261226-b1-2-q9",
            "num": 9,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Sienna respond to Oscar's black-and-white exhibition idea?",
            "options": [
              "She thinks it suits certain photos rather than all of them.",
              "She insists the entire show must stay completely in colour.",
              "She believes monochrome ruins old architecture photos."
            ],
            "answer": 0,
            "evidence": "I agree monochrome works brilliantly for the old brick architecture shots. Still, those autumn market stalls would lose half their warmth without colour.",
            "whyWrong": {
              "1": "Sienna vẫn ủng hộ dùng ảnh đen trắng cho loạt ảnh kiến trúc gạch cũ.",
              "2": "Cô ấy nói ngược lại: đơn sắc rất hợp với ảnh kiến trúc."
            },
            "fixTip": "Nắm rõ thái độ cân bằng khi người nói khen một phần ('I agree ... works brilliantly') rồi nêu ngoại lệ sau 'Still'.",
            "vocabTags": [
              "cohesive",
              "monochrome",
              "brick architecture",
              "warmth"
            ]
          },
          {
            "id": "d20261226-b1-2-q10",
            "num": 10,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why did Tess decide to borrow her father's old tripod?",
            "options": [
              "The online shop charged too much for slow delivery.",
              "The new carbon model felt heavier than expected.",
              "She would not use a new one often enough to justify buying it."
            ],
            "answer": 2,
            "evidence": "I barely shoot long exposures twice a year, so splashing out eighty pounds on gear I hardly touch just didn't make sense.",
            "whyWrong": {
              "0": "Giao hàng của cửa hàng trực tuyến vừa miễn phí vừa rất nhanh.",
              "1": "Chân máy mới bằng carbon nhẹ hơn, chỉ có chân máy của bố cô ấy mới nặng."
            },
            "fixTip": "Chuyển đổi thành ngữ 'splashing out ... on gear I hardly touch' thành 'not use ... often enough to justify buying'.",
            "vocabTags": [
              "tripod",
              "long exposures",
              "splashing out",
              "make sense"
            ]
          },
          {
            "id": "d20261226-b1-2-q11",
            "num": 11,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Hana suggest Felix fix before displaying his cliff photo?",
            "options": [
              "Level the tilted horizon line",
              "Replace the dark wooden frame",
              "Choose a larger caption font"
            ],
            "answer": 0,
            "evidence": "It slopes down slightly on the left, so just straighten that sea line before it goes up on the board.",
            "whyWrong": {
              "1": "Hana khen khung gỗ tối màu trông rất sang trọng ('classy').",
              "2": "Phông chữ chú thích rõ ràng từ khoảng cách hai mét."
            },
            "fixTip": "Nhận diện từ đồng nghĩa 'straighten that sea line' tương đương 'level the tilted horizon line'.",
            "vocabTags": [
              "slopes down",
              "straighten",
              "sea line",
              "mount"
            ]
          },
          {
            "id": "d20261226-b1-2-q12",
            "num": 12,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Amira say she will NOT do during Saturday's show?",
            "options": [
              "Welcome guests at the entrance desk",
              "Edit photo files on a laptop while open",
              "Record comments in the visitor guestbook"
            ],
            "answer": 1,
            "evidence": "I refuse to sit staring at a screen editing files while guests are standing right there wanting to chat.",
            "whyWrong": {
              "0": "Amira vui vẻ nhận nhiệm vụ đón tiếp khách tham quan suốt buổi chiều.",
              "2": "Cô ấy cũng tự nguyện ghi lại nhận xét vào sổ lưu bút của triển lãm."
            },
            "fixTip": "Bắt cụm từ chối thẳng 'count me out' và 'I refuse to' để chọn đúng công việc bị bác bỏ.",
            "vocabTags": [
              "rota",
              "guestbook",
              "count me out",
              "refuse to"
            ]
          },
          {
            "id": "d20261226-b1-2-q13",
            "num": 13,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why were the exhibition caption cards laminated?",
            "options": [
              "To keep them safe from spilled coffee cups",
              "To stop them blowing away on windy days",
              "To protect them from outdoor dampness overnight"
            ],
            "answer": 2,
            "evidence": "ordinary card curls up completely after one night of garden mist and light drizzle.",
            "whyWrong": {
              "0": "Grace khẳng định khách tham quan không làm đổ cà phê lên thẻ.",
              "1": "Dây buộc đã giữ thẻ chắc chắn khi có gió nhẹ."
            },
            "fixTip": "Gom nghĩa của 'garden mist and light drizzle' thành cụm khái quát 'outdoor dampness overnight'.",
            "vocabTags": [
              "laminating",
              "caption card",
              "curls up",
              "drizzle"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "gap",
        "title": "Part 3: Entry Notes — Riverside Outdoor Exhibition",
        "instructions": "Listen to the exhibition curator explaining how to submit photographs. Write the correct word or number in each gap.",
        "multiExtract": false,
        "formTitle": "Riverside Outdoor Photography Exhibition — Entry Notes",
        "script": [
          {
            "qId": "d20261226-b1-2-q14",
            "speaker": "Graham",
            "voice": "male_uk",
            "text": "Hello everyone, I'm Graham, curator of the Riverside Outdoor Photography Exhibition. For our indoor table display last winter, prints had to stay under 40 cm wide, and an 80 cm poster is simply too big for the rails. This year, our outdoor frames accept a maximum print width of 60 cm."
          },
          {
            "qId": "d20261226-b1-2-q15",
            "speaker": "Graham",
            "voice": "male_uk",
            "text": "Keep an eye on your calendar too. Our final editing workshop wraps up on 12 October, and the printing lab shuts its orders on the twenty-first, so every entrant must email high-resolution digital files no later than 18 October."
          },
          {
            "qId": "d20261226-b1-2-q16",
            "speaker": "Graham",
            "voice": "male_uk",
            "text": "If you need practical advice on choosing backing board or hanging clips, drop a note to our assistant curator, Ms Fletcher. That's spelt F-L-E-T-C-H-E-R on the entry form."
          },
          {
            "qId": "d20261226-b1-2-q17",
            "speaker": "Graham",
            "voice": "male_uk",
            "text": "Our Friday opening reception usually happens inside the glass atrium, though a wedding party has booked that hall all evening, so welcome drinks and speeches are moving out to the courtyard right behind the rose beds."
          },
          {
            "qId": "d20261226-b1-2-q18",
            "speaker": "Graham",
            "voice": "male_uk",
            "text": "When setting up your caption cards on Saturday morning, nylon string and small wooden pegs work fine on the painted rails. However, please never stick labels onto the wooden boards with tape, because peeling it off strips the paint."
          },
          {
            "qId": "d20261226-b1-2-q19",
            "speaker": "Graham",
            "voice": "male_uk",
            "text": "Finally, instead of a cash prize this year, the top photographer receives a free weekend studio course focused on shadows and lamps—that's our popular portrait lighting course worth two hundred pounds. Good luck!"
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-2-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Maximum photo width accepted for outdoor frames: ______ cm",
            "hint": "Một con số (kích thước chiều ngang)",
            "answer": "60",
            "accept": [
              "60",
              "sixty"
            ],
            "evidence": "This year, our outdoor frames accept a maximum print width of 60 cm.",
            "whyWrong": "Dễ ghi nhầm 40 (cỡ trưng bày trong nhà năm ngoái) hoặc 80 (quá khổ so với khung treo).",
            "fixTip": "Nghe rõ mốc thời gian 'This year' và cụm 'maximum print width' để loại trừ số liệu cũ.",
            "vocabTags": [
              "curator",
              "outdoor frames",
              "maximum",
              "width"
            ]
          },
          {
            "id": "d20261226-b1-2-q15",
            "num": 15,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Deadline to email digital files: ______ October",
            "hint": "Một con số chỉ ngày trong tháng",
            "answer": "18",
            "accept": [
              "18",
              "18th",
              "eighteen",
              "eighteenth"
            ],
            "evidence": "every entrant must email high-resolution digital files no later than 18 October.",
            "whyWrong": "Đừng nhầm ngày 12 (kết thúc buổi workshop) hoặc ngày 21 (xưởng in khóa đơn đặt hàng).",
            "fixTip": "Ghi thứ tự ba ngày trên nháp: 12 workshop, 18 email files, 21 print lab.",
            "vocabTags": [
              "wraps up",
              "high-resolution",
              "no later than",
              "entrant"
            ]
          },
          {
            "id": "d20261226-b1-2-q16",
            "num": 16,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Assistant curator to contact for mounting advice: Ms ______",
            "hint": "Họ người được đánh vần từng chữ cái",
            "answer": "Fletcher",
            "accept": [
              "Fletcher",
              "fletcher"
            ],
            "evidence": "That's spelt F-L-E-T-C-H-E-R on the entry form.",
            "whyWrong": "Cụm phụ âm 'tch' rất dễ viết nhầm thành 'ch' ('Flecher') nếu không dò theo từng chữ cái đọc chậm.",
            "fixTip": "Chép từng chữ rời ngay khi nghe đánh vần rồi kiểm tra lại cụm T-C-H trước E-R.",
            "vocabTags": [
              "backing board",
              "hanging clips",
              "assistant curator",
              "entry form"
            ]
          },
          {
            "id": "d20261226-b1-2-q17",
            "num": 17,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Venue for Friday's opening reception: the ______",
            "hint": "Một danh từ chỉ không gian ngoài trời",
            "answer": "courtyard",
            "accept": [
              "courtyard",
              "court yard"
            ],
            "evidence": "welcome drinks and speeches are moving out to the courtyard right behind the rose beds.",
            "whyWrong": "Nhiều bạn điền 'atrium' vì nghe thấy trước, nhưng sảnh kính đã có tiệc cưới đặt chỗ cả tối.",
            "fixTip": "Nghe hết câu sau 'moving out to' để bắt đúng địa điểm thay thế cuối cùng.",
            "vocabTags": [
              "opening reception",
              "atrium",
              "courtyard",
              "rose beds"
            ]
          },
          {
            "id": "d20261226-b1-2-q18",
            "num": 18,
            "type": "gap",
            "skill": "negation",
            "prompt": "Do NOT attach labels to wooden boards using ______.",
            "hint": "Một danh từ chỉ vật dụng dán",
            "answer": "tape",
            "accept": [
              "tape",
              "sticky tape"
            ],
            "evidence": "please never stick labels onto the wooden boards with tape",
            "whyWrong": "Không điền 'string' hay 'pegs' vì dây nilon và kẹp gỗ là hai vật được phép dùng.",
            "fixTip": "Chú ý từ cấm mạnh 'never stick ... with' sau từ chuyển ý 'However'.",
            "vocabTags": [
              "nylon string",
              "wooden pegs",
              "peeling off",
              "strips paint"
            ]
          },
          {
            "id": "d20261226-b1-2-q19",
            "num": 19,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Top prize winner receives a free weekend ______ course.",
            "hint": "Một danh từ (kỹ thuật nhiếp ảnh)",
            "answer": "lighting",
            "accept": [
              "lighting"
            ],
            "evidence": "that's our popular portrait lighting course worth two hundred pounds.",
            "whyWrong": "Tránh viết nhầm 'cash' hoặc 'portrait' nếu đề bài muốn nhấn kỹ thuật ánh sáng (bóng tối và đèn studio).",
            "fixTip": "Đọc cụm gợi nghĩa 'shadows and lamps' để nghe đúng danh từ 'lighting' đứng trước 'course'.",
            "vocabTags": [
              "studio course",
              "shadows",
              "lighting",
              "worth"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4: Radio Interview — Outdoor Documentary Photographer",
        "instructions": "Listen to a radio interview with Victor, a photographer who leads outdoor workshops. For each question, choose the best answer (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-b1-2-q20",
            "speaker": "Sarah",
            "voice": "female_us",
            "text": "Welcome to Creative City. My guest today is Victor, who runs beginner photography workshops across the city parks. Victor, why teach outdoors instead of inside a studio?"
          },
          {
            "qId": "d20261226-b1-2-q20",
            "speaker": "Victor",
            "voice": "male_au",
            "text": "People guess it's because city studio rent is sky-high, or that beginners keep knocking over lamps, which actually isn't my worry. For me, stepping outside exposes learners to shifting street light immediately, so they learn to read real conditions rather than relying on controlled switches."
          },
          {
            "qId": "d20261226-b1-2-q21",
            "speaker": "Sarah",
            "voice": "female_us",
            "text": "Do beginners ever turn up apologising because they only brought a smartphone?"
          },
          {
            "qId": "d20261226-b1-2-q21",
            "speaker": "Victor",
            "voice": "male_au",
            "text": "Nearly every Saturday! I never split them into a separate group or tell them to save up for a mirrorless body straight away. A sharp eye for framing and patient timing will beat an expensive lens in careless hands every single time."
          },
          {
            "qId": "d20261226-b1-2-q22",
            "speaker": "Sarah",
            "voice": "female_us",
            "text": "You keep the afternoon photo walks fairly structured. What rules do you set before everyone splits up?"
          },
          {
            "qId": "d20261226-b1-2-q22",
            "speaker": "Victor",
            "voice": "male_au",
            "text": "First, everybody stays within a ten-minute walk of our meeting café so we regroup easily. I also ask each person to pick one colour theme—say yellow or deep blue—to train observation. I definitely don't tell them to click fifty shots before coming back; five thoughtful frames beat fifty rushed ones."
          },
          {
            "qId": "d20261226-b1-2-q23",
            "speaker": "Sarah",
            "voice": "female_us",
            "text": "Let's talk about your public riverside exhibitions. What was the biggest setback last spring?"
          },
          {
            "qId": "d20261226-b1-2-q23",
            "speaker": "Victor",
            "voice": "male_au",
            "text": "Fortunately, crowds stayed cheerful and nothing was stolen or vandalised overnight. The real panic hit ten minutes before my welcome speech, when a sudden gust blew two lightweight wooden easels straight into the rose hedge and scattered the mounted boards!"
          },
          {
            "qId": "d20261226-b1-2-q24",
            "speaker": "Sarah",
            "voice": "female_us",
            "text": "What do you notice beginners gain most from putting their own prints on public display?"
          },
          {
            "qId": "d20261226-b1-2-q24",
            "speaker": "Victor",
            "voice": "male_au",
            "text": "Nobody expects magazine contracts or prize money from a park rail. What genuinely transforms their confidence is standing nearby quietly and watching total strangers pause, smile, and debate the story inside a photograph they almost deleted at home."
          },
          {
            "qId": "d20261226-b1-2-q25",
            "speaker": "Sarah",
            "voice": "female_us",
            "text": "I heard rumours you might expand these outdoor displays to suburban railway stations next year. How do you feel about that?"
          },
          {
            "qId": "d20261226-b1-2-q25",
            "speaker": "Victor",
            "voice": "male_au",
            "text": "Printing costs stay manageable thanks to local sponsors, and commuters actually love pausing by something colourful while waiting for a train. Honestly, I can't wait—slipping neighbourhood stories into people's daily journeys feels like the best home for street photography."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b1-2-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why does Victor prefer teaching beginner workshops outdoors?",
            "options": [
              "Natural light teaches learners to read real conditions quickly.",
              "Studio rent in the city centre is far too expensive.",
              "Beginners regularly damage fragile studio lamps."
            ],
            "answer": 0,
            "evidence": "stepping outside exposes learners to shifting street light immediately, so they learn to read real conditions",
            "whyWrong": {
              "1": "Đó chỉ là phỏng đoán phổ biến mà Victor gạt đi ngay đầu câu.",
              "2": "Ông ấy khẳng định chuyện học viên làm đổ đèn studio không phải mối lo của mình."
            },
            "fixTip": "Tìm câu bắt đầu bằng 'For me...' để xác định triết lý giảng dạy thực sự của khách mời.",
            "vocabTags": [
              "sky-high",
              "shifting light",
              "read conditions",
              "controlled"
            ]
          },
          {
            "id": "d20261226-b1-2-q21",
            "num": 21,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Victor's view of students who only use smartphones?",
            "options": [
              "They should attend a separate beginner-only workshop.",
              "They need to upgrade to a mirrorless camera promptly.",
              "Good composition and timing matter more than pricey gear."
            ],
            "answer": 2,
            "evidence": "A sharp eye for framing and patient timing will beat an expensive lens in careless hands every single time.",
            "whyWrong": {
              "0": "Victor không hề tách học viên dùng điện thoại sang nhóm riêng.",
              "1": "Ông ấy không bao giờ khuyên người mới phải vội vàng mua máy ảnh không gương lật."
            },
            "fixTip": "Đọc kỹ câu ẩn dụ 'beat an expensive lens in careless hands' để suy ra thông điệp về kỹ năng hơn thiết bị.",
            "vocabTags": [
              "mirrorless",
              "framing",
              "patient timing",
              "careless"
            ]
          },
          {
            "id": "d20261226-b1-2-q22",
            "num": 22,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which rule does Victor NOT give participants on the photo walk?",
            "options": [
              "Focus on one chosen colour theme",
              "Take at least fifty photos before returning",
              "Stay within ten minutes of the meeting café"
            ],
            "answer": 1,
            "evidence": "I definitely don't tell them to click fifty shots before coming back; five thoughtful frames beat fifty rushed ones.",
            "whyWrong": {
              "0": "Học viên được yêu cầu chọn một chủ đề màu sắc để rèn khả năng quan sát.",
              "2": "Mọi người phải ở trong bán kính đi bộ 10 phút quanh quán cà phê tập trung."
            },
            "fixTip": "Nghe cụm phủ định rõ ràng 'I definitely don't tell them' để tránh chọn nhầm hai quy định có thật.",
            "vocabTags": [
              "regroup",
              "colour theme",
              "observation",
              "thoughtful frames"
            ]
          },
          {
            "id": "d20261226-b1-2-q23",
            "num": 23,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What caused the biggest problem during last spring's exhibition?",
            "options": [
              "Strong wind knocked two easels into a hedge.",
              "Very few visitors attended the opening speech.",
              "Several prints were stolen during the night."
            ],
            "answer": 0,
            "evidence": "a sudden gust blew two lightweight wooden easels straight into the rose hedge",
            "whyWrong": {
              "1": "Đám đông đến xem vẫn rất đông vui và hào hứng.",
              "2": "Victor nói rõ không có bức ảnh nào bị đánh cắp hay phá hoại qua đêm."
            },
            "fixTip": "Bắt cụm 'The real panic hit...' sau khi các rủi ro khác đã được loại bằng 'Fortunately'.",
            "vocabTags": [
              "setback",
              "vandalised",
              "gust",
              "easels"
            ]
          },
          {
            "id": "d20261226-b1-2-q24",
            "num": 24,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What does Victor believe beginners gain most from exhibiting publicly?",
            "options": [
              "Paid contracts with local magazines",
              "Confidence from seeing strangers appreciate their work",
              "Valuable prize money for new camera gear"
            ],
            "answer": 1,
            "evidence": "What genuinely transforms their confidence is standing nearby quietly and watching total strangers pause, smile, and debate the story inside a photograph",
            "whyWrong": {
              "0": "Victor khẳng định không ai mong đợi hợp đồng tạp chí từ triển lãm công viên.",
              "2": "Tiền thưởng cũng không phải điều họ kỳ vọng hay nhận được nhiều nhất."
            },
            "fixTip": "Cấu trúc nhấn mạnh 'What genuinely transforms...' chỉ thẳng lợi ích cốt lõi nhất.",
            "vocabTags": [
              "contracts",
              "transforms",
              "confidence",
              "debate"
            ]
          },
          {
            "id": "d20261226-b1-2-q25",
            "num": 25,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Victor feel about bringing exhibitions to railway stations next year?",
            "options": [
              "Doubtful that busy commuters will notice the photos",
              "Concerned that printing expenses will double",
              "Excited to share local stories with daily travellers"
            ],
            "answer": 2,
            "evidence": "Honestly, I can't wait—slipping neighbourhood stories into people's daily journeys feels like the best home for street photography.",
            "whyWrong": {
              "0": "Victor tin rằng người đi làm thích dừng chân ngắm ảnh màu sắc khi chờ tàu.",
              "1": "Chi phí in ấn vẫn kiểm soát được nhờ sự hỗ trợ của các nhà tài trợ địa phương."
            },
            "fixTip": "Cụm cảm thán 'Honestly, I can't wait' bộc lộ rõ sự hào hứng của người được phỏng vấn.",
            "vocabTags": [
              "suburban",
              "sponsors",
              "commuters",
              "daily journeys"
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
    "durationMin": 40,
    "title": "Vertical Farming & Urban Food Resilience",
    "topic": "Environment & Innovation",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Urban Farming Extracts",
        "instructions": "You will hear people talking in eight different situations related to vertical farming and urban food supply. For questions 1–8, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-b2-1-q1",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "Did the council committee finally approve the rooftop greenhouse above the municipal library for the vertical herbs trial?"
          },
          {
            "qId": "d20261226-b2-1-q1",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "No, the structural survey ruled that out because the timber beams couldn't take the extra weight once the irrigation tanks were full. We looked at the old railway depot too, yet the roof needed far too much asbestos work."
          },
          {
            "qId": "d20261226-b2-1-q1",
            "speaker": "Owen",
            "voice": "male_uk",
            "text": "So has the urban-agriculture budget been pushed back to next spring?"
          },
          {
            "qId": "d20261226-b2-1-q1",
            "speaker": "Maya",
            "voice": "female_au",
            "text": "Not at all. Instead, we've signed a five-year lease on the disused basement car park beneath Broad Street Market, which stays naturally insulated year-round."
          },
          {
            "qId": "d20261226-b2-1-q2",
            "speaker": "Nadia",
            "voice": "female_uk",
            "text": "Listeners often ask why our warehouse farm suspends bare roots in mid-air rather than flooding trays with water. With aeroponic misting nozzles spraying on a timed cycle, the roots absorb nutrients directly, and our closed-loop pipes cut runoff to next to nothing compared with open-field sprinklers."
          },
          {
            "qId": "d20261226-b2-1-q3",
            "speaker": "Liam",
            "voice": "male_us",
            "text": "Your new microgreens look vibrant on the lunch plates. Did switching to that indoor supplier three blocks away save you much?"
          },
          {
            "qId": "d20261226-b2-1-q3",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "Honestly, the shelf life has doubled, so we throw away far fewer soggy leaves by Friday. That part's been brilliant."
          },
          {
            "qId": "d20261226-b2-1-q3",
            "speaker": "Liam",
            "voice": "male_us",
            "text": "And I bet their courier fee dropped since they're practically next door."
          },
          {
            "qId": "d20261226-b2-1-q3",
            "speaker": "Priya",
            "voice": "female_uk",
            "text": "I assumed it would, too, but despite promising a local discount when we signed the contract, they haven't knocked a penny off the delivery charge yet."
          },
          {
            "qId": "d20261226-b2-1-q4",
            "speaker": "Tessa",
            "voice": "female_us",
            "text": "You've been running late-night trials on those red-and-blue LED bars all week. Are we nearly ready to equip Phase Two?"
          },
          {
            "qId": "d20261226-b2-1-q4",
            "speaker": "Carlos",
            "voice": "male_us",
            "text": "The basil growth curves look encouraging, sure. It's just—senior partners already announced a launch date to the press before we'd logged even one winter electricity cycle."
          },
          {
            "qId": "d20261226-b2-1-q4",
            "speaker": "Tessa",
            "voice": "female_us",
            "text": "That sounds slightly premature."
          },
          {
            "qId": "d20261226-b2-1-q4",
            "speaker": "Carlos",
            "voice": "male_us",
            "text": "I don't want to throw cold water on everyone's excitement, only if our kilowatt bill spikes in January, it's the engineering crew who'll end up explaining the shortfall."
          },
          {
            "qId": "d20261226-b2-1-q5",
            "speaker": "Graham",
            "voice": "male_uk",
            "text": "Welcome to the climate gallery. Visitors usually guess that specialist seeds or chilled vans eat up most of an indoor farm's budget. Actually, packaging and seeds together represent roughly twenty-eight percent, while lighting and climate control push electricity to forty-two percent of total operating costs—well below the sixty-five percent some critics used to quote a decade ago."
          },
          {
            "qId": "d20261226-b2-1-q6",
            "speaker": "Elena",
            "voice": "female_au",
            "text": "Hi everyone, Elena here from the harbourfront community farm. Thank you to all twelve volunteers who offered to help transplant pak choi seedlings on Saturday morning. Unfortunately, a pressure valve split inside the main nutrient tank overnight, and the plumber can't replace the seal until Monday afternoon. Rather than cancelling altogether, we're moving the hands-on session to next Wednesday evening at six, and I'll circulate the revised checklist tonight."
          },
          {
            "qId": "d20261226-b2-1-q7",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "We need to finalise the retail pack for the vertical-farm butterhead lettuce before Friday's buyer meeting."
          },
          {
            "qId": "d20261226-b2-1-q7",
            "speaker": "Chloe",
            "voice": "female_uk",
            "text": "If we send them in loose open crates, the misted leaves bruise during unloading. Sealed plastic film kept them crispest in the lab, though our sustainability survey showed shoppers actively boycott single-use wrap."
          },
          {
            "qId": "d20261226-b2-1-q7",
            "speaker": "Ben",
            "voice": "male_au",
            "text": "So the moulded recyclable pulp trays are the realistic compromise?"
          },
          {
            "qId": "d20261226-b2-1-q7",
            "speaker": "Chloe",
            "voice": "female_uk",
            "text": "Yes, they cost two pence more per unit, yet they protect the roots and satisfy the store's plastic-free pledge."
          },
          {
            "qId": "d20261226-b2-1-q8",
            "speaker": "Marcus",
            "voice": "male_uk",
            "text": "Last night's documentary on forty-storey farming towers certainly offered dazzling drone shots of glowing coriander walls. Where the film drifts into wishful thinking, however, is implying that glass skyscrapers can soon take over from prairie wheat belts or rice paddies. Until someone cracks the sheer calories-per-kilowatt problem, those glossy towers belong in salad aisles, not at the core of our staple harvest."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-1-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which site did the council eventually select for the vertical herbs trial?",
            "options": [
              "A disused basement car park",
              "A rooftop greenhouse above a library",
              "A converted railway depot"
            ],
            "answer": 0,
            "evidence": "Instead, we've signed a five-year lease on the disused basement car park beneath Broad Street Market",
            "whyWrong": {
              "1": "Mái thư viện đã bị loại vì khảo sát kết cấu cho thấy dầm gỗ không chịu nổi trọng lượng bể nước tưới.",
              "2": "Nhà ga đường sắt cũ chỉ được xem xét qua nhưng mái đòi hỏi xử lý amiăng quá tốn kém."
            },
            "fixTip": "Nghe cụm chuyển hướng 'Instead, we've signed...' để tách địa điểm đã chốt khỏi các phương án bị loại.",
            "vocabTags": [
              "structural survey",
              "disused basement",
              "insulated"
            ]
          },
          {
            "id": "d20261226-b2-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "According to Nadia, what is the main advantage of the closed-loop aeroponic system?",
            "options": [
              "It eliminates the need to sterilise growing racks",
              "It dramatically lowers the amount of wasted water",
              "It operates without automated spray timers"
            ],
            "answer": 1,
            "evidence": "our closed-loop pipes cut runoff to next to nothing compared with open-field sprinklers.",
            "whyWrong": {
              "0": "Nadia không hề nhắc đến việc bỏ qua khâu khử trùng giá trồng.",
              "2": "Cô ấy nói rõ vòi phun sương chạy theo chu kỳ hẹn giờ ('on a timed cycle'), không phải không cần bộ hẹn giờ."
            },
            "fixTip": "Chú ý cách diễn đạt lại cụm 'cut runoff to next to nothing' nghĩa là giảm tối đa lượng nước chảy tràn lãng phí.",
            "vocabTags": [
              "aeroponic misting",
              "closed-loop",
              "runoff"
            ]
          },
          {
            "id": "d20261226-b2-1-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What expectation has the local indoor supplier failed to meet for Priya's cafe?",
            "options": [
              "Delivering brighter leaves for lunch dishes",
              "Extending the freshness of the microgreens",
              "Reducing the price charged for local deliveries"
            ],
            "answer": 2,
            "evidence": "despite promising a local discount when we signed the contract, they haven't knocked a penny off the delivery charge yet.",
            "whyWrong": {
              "0": "Liam khen rau mầm nhìn rất tươi tắn và rực màu trên đĩa ăn trưa.",
              "1": "Priya xác nhận hạn sử dụng thực tế đã tăng gấp đôi, giảm hẳn lá hư vào thứ Sáu."
            },
            "fixTip": "Bắt cụm phủ định 'haven't knocked a penny off' sau từ nối 'despite promising' để tìm đúng cam kết chưa được thực hiện.",
            "vocabTags": [
              "microgreens",
              "shelf life",
              "knocked a penny off"
            ]
          },
          {
            "id": "d20261226-b2-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Carlos feel about the announced launch schedule for Phase Two?",
            "options": [
              "Concerned that management moved ahead before testing full energy costs",
              "Relieved that the press welcomed the basil growth figures",
              "Eager to replace the LED bars with cheaper fluorescent tubes"
            ],
            "answer": 0,
            "evidence": "senior partners already announced a launch date to the press before we'd logged even one winter electricity cycle.",
            "whyWrong": {
              "1": "Anh ấy không hề thấy nhẹ nhõm; ngược lại lo đội kỹ thuật phải giải trình nếu chi phí điện mùa đông tăng vọt.",
              "2": "Đoạn thoại không đề cập đến ý định thay LED bằng đèn huỳnh quang."
            },
            "fixTip": "Lắng nghe giọng điệu dè chừng ('I don't want to throw cold water on...') để suy ra nỗi lo về tiến độ vội vàng.",
            "vocabTags": [
              "throw cold water on",
              "electricity cycle",
              "shortfall"
            ]
          },
          {
            "id": "d20261226-b2-1-q5",
            "num": 5,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What percentage of operating expenses goes toward electricity at the farm Graham describes?",
            "options": [
              "28 percent",
              "42 percent",
              "65 percent"
            ],
            "answer": 1,
            "evidence": "while lighting and climate control push electricity to forty-two percent of total operating costs",
            "whyWrong": {
              "0": "Con số 28% là tỷ lệ gộp của bao bì và hạt giống, không phải tiền điện.",
              "2": "Con số 65% là ước tính cũ mà giới phê bình hay trích dẫn từ một thập kỷ trước."
            },
            "fixTip": "Ghi nhanh từng con số kèm nhãn hạng mục chi phí để tránh nhầm giữa số hiện tại và số liệu lịch sử.",
            "vocabTags": [
              "operating costs",
              "climate control",
              "critics"
            ]
          },
          {
            "id": "d20261226-b2-1-q6",
            "num": 6,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why is Elena leaving this message for the community farm volunteers?",
            "options": [
              "To recruit additional plumbers for weekend repairs",
              "To cancel the pak choi planting project permanently",
              "To postpone the seedling workshop to a weekday evening"
            ],
            "answer": 2,
            "evidence": "Rather than cancelling altogether, we're moving the hands-on session to next Wednesday evening at six",
            "whyWrong": {
              "0": "Thợ sửa ống nước đã được hẹn sẵn vào chiều thứ Hai, không phải tuyển tình nguyện viên.",
              "1": "Elena nói rõ 'Rather than cancelling altogether', tức buổi thực hành vẫn diễn ra chứ không hủy vĩnh viễn."
            },
            "fixTip": "Tìm câu chốt hành động sau lời giải thích sự cố để nắm đúng mục đích chính của tin nhắn thoại.",
            "vocabTags": [
              "pressure valve",
              "seedlings",
              "hands-on session"
            ]
          },
          {
            "id": "d20261226-b2-1-q7",
            "num": 7,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which packaging option do Ben and Chloe agree to present to the buyers?",
            "options": [
              "Moulded recyclable pulp trays",
              "Loose open transport crates",
              "Hermetically sealed plastic film"
            ],
            "answer": 0,
            "evidence": "So the moulded recyclable pulp trays are the realistic compromise?",
            "whyWrong": {
              "1": "Thùng hở làm dập lá cải khi bốc dỡ hàng hóa.",
              "2": "Màng nhựa kín giữ tươi nhất nhưng khách hàng đang tẩy chay bao bì nhựa dùng một lần."
            },
            "fixTip": "Chú ý từ 'compromise' để xác định giải pháp dung hòa được cả hai người thống nhất cuối cùng.",
            "vocabTags": [
              "pulp trays",
              "single-use wrap",
              "compromise"
            ]
          },
          {
            "id": "d20261226-b2-1-q8",
            "num": 8,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Marcus's overall view of the vertical farming documentary?",
            "options": [
              "He finds its visual footage dull despite its accurate economics",
              "He believes it exaggerates how soon towers can supply staple grains",
              "He thinks it ignores the appeal of indoor salad herbs"
            ],
            "answer": 1,
            "evidence": "Where the film drifts into wishful thinking, however, is implying that glass skyscrapers can soon take over from prairie wheat belts or rice paddies.",
            "whyWrong": {
              "0": "Ngược lại, Marcus khen cảnh quay bằng drone rất ấn tượng ('dazzling drone shots') nhưng nghi ngờ tính thực tế kinh tế.",
              "2": "Anh ấy công nhận mô hình tháp phù hợp cho rau thơm và xà lách, chứ không cho rằng phim bỏ qua điều đó."
            },
            "fixTip": "Nhận diện cụm phê bình 'drifts into wishful thinking' để đoán thái độ hoài nghi của người đánh giá.",
            "vocabTags": [
              "wishful thinking",
              "staple harvest",
              "calories-per-kilowatt"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Keynote Talk — Urban Hydroponic Resilience",
        "instructions": "You will hear agricultural engineer Dr Hannah Mercer giving a talk about a commercial vertical farming project. For questions 9–18, complete the sentences with a word or short phrase.",
        "formTitle": "Urban Vertical Farms — Lecture Notes",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-b2-1-q9",
            "speaker": "Dr Hannah Mercer",
            "voice": "female_uk",
            "text": "Good evening, everyone. People often assume our indoor farm sprang up overnight after the pandemic, yet the rough sketches actually sat on my desk back in twenty seventeen. After eighteen months of small lab tests, we finally launched our first commercial hydroponic rack in twenty nineteen, before adding a second floor in twenty twenty-one."
          },
          {
            "qId": "d20261226-b2-1-q10",
            "speaker": "Dr Hannah Mercer",
            "voice": "female_uk",
            "text": "Unlike conventional market gardens, we don't haul bags of heavy soil up the freight lift. We tested mineral rockwool slabs at first, although disposal turned messy, so now every seedling tray relies on shredded coconut fibre, which drains evenly and breaks down safely in community compost."
          },
          {
            "qId": "d20261226-b2-1-q11",
            "speaker": "Dr Hannah Mercer",
            "voice": "female_uk",
            "text": "Food miles are where the urban model truly shines. Regional wholesale lettuce typically travels around one hundred and forty kilometres in refrigerated lorries from rural valleys. By contrast, our leafy greens cover fewer than eighteen kilometres between the vertical tower and neighbourhood greengrocers."
          },
          {
            "qId": "d20261226-b2-1-q12",
            "speaker": "Dr Hannah Mercer",
            "voice": "female_uk",
            "text": "Still, let's stay honest about what belongs inside LED racks. Shoppers occasionally email requesting carrots or potatoes, yet commercial towers rarely grow root vegetables because bulky crops tie up shelf height for months while selling at far lower prices per kilo."
          },
          {
            "qId": "d20261226-b2-1-q13",
            "speaker": "Dr Hannah Mercer",
            "voice": "female_uk",
            "text": "Water recovery matters enormously in a warm sealed hall. Thousands of growing leaves transpire humid air constantly, and instead of venting it outdoors, we draw the vapour across cool condensation panels bolted along the ceiling, feeding nearly all that distilled moisture straight back into the irrigation loop."
          },
          {
            "qId": "d20261226-b2-1-q14",
            "speaker": "Dr Hannah Mercer",
            "voice": "female_uk",
            "text": "Tightly controlled light and temperature also speed up turnover. Outdoors, butterhead lettuce usually takes around forty-five days to reach marketable size during spring. Inside our stacked racks, a full batch reaches harvest weight in just twenty-six days, giving us fourteen cycles a year."
          },
          {
            "qId": "d20261226-b2-1-q15",
            "speaker": "Dr Hannah Mercer",
            "voice": "female_uk",
            "text": "If you ask me what keeps our operations manager awake at night, it isn't aphids or fungal spores—biosecurity airlocks handle those well. The single biggest threat to indoor crops is sudden grid outages, because losing circulation pumps and cooling airflow for even a few hours puts an entire floor at risk."
          },
          {
            "qId": "d20261226-b2-1-q16",
            "speaker": "Dr Hannah Mercer",
            "voice": "female_uk",
            "text": "Circular partnerships help offset utility expenses. Initially we discussed linking our vents to an adjacent bakery, though oven heat proved too unpredictable. Instead, we pipe surplus carbon dioxide captured from a nearby brewery straight into the growing bays, lifting photosynthesis without burning extra gas."
          },
          {
            "qId": "d20261226-b2-1-q17",
            "speaker": "Dr Hannah Mercer",
            "voice": "female_uk",
            "text": "Finding staff used to require recruiting from distant rural colleges, where graduates often took a twelve-week university module focused on tractors and open fields. Now we hire curious local candidates and guide them through a six-week practical apprenticeship before they supervise overnight monitoring shifts."
          },
          {
            "qId": "d20261226-b2-1-q18",
            "speaker": "Dr Hannah Mercer",
            "voice": "female_uk",
            "text": "Looking ahead, cutting cold-weather heating costs sits at the top of our capital plan. Solar panels alone won't rescue us on grey December afternoons, so next autumn our team intends to install industrial heat pumps to capture spare warmth from the LED drivers and stabilise winter utility bills."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-1-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Hannah's team launched their first commercial hydroponic rack in ______.",
            "hint": "Năm (4 chữ số)",
            "answer": "2019",
            "accept": [
              "2019",
              "twenty nineteen"
            ],
            "evidence": "we finally launched our first commercial hydroponic rack in twenty nineteen",
            "whyWrong": "Đề bài hỏi năm khai trương giàn thủy canh thương mại đầu tiên; 2017 là năm phác thảo ý tưởng và 2021 là năm mở rộng tầng hai.",
            "fixTip": "Nghe rõ động từ 'launched our first commercial' để không lấy nhầm mốc năm trước hoặc sau đó.",
            "vocabTags": [
              "hydroponic rack",
              "commercial",
              "lab tests"
            ]
          },
          {
            "id": "d20261226-b2-1-q10",
            "num": 10,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Rather than soil or peat, the trays hold seedlings in ______.",
            "hint": "Cụm 2 từ (vật liệu trồng)",
            "answer": "coconut fibre",
            "accept": [
              "coconut fibre",
              "coconut fiber",
              "shredded coconut fibre",
              "shredded coconut fiber"
            ],
            "evidence": "so now every seedling tray relies on shredded coconut fibre",
            "whyWrong": "Bông khoáng (mineral rockwool) chỉ được thử nghiệm lúc đầu rồi bỏ vì khó xử lý chất thải.",
            "fixTip": "Chú ý từ nối 'so now' báo hiệu vật liệu đang được sử dụng chính thức hiện nay.",
            "vocabTags": [
              "rockwool slabs",
              "coconut fibre",
              "compost"
            ]
          },
          {
            "id": "d20261226-b2-1-q11",
            "num": 11,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Leafy greens travel fewer than ______ kilometres from tower to shop.",
            "hint": "Số",
            "answer": "18",
            "accept": [
              "18",
              "eighteen"
            ],
            "evidence": "our leafy greens cover fewer than eighteen kilometres between the vertical tower and neighbourhood greengrocers.",
            "whyWrong": "Số 140 km là quãng đường vận chuyển của xà lách bán buôn từ vùng nông thôn, không phải mô hình trồng đứng.",
            "fixTip": "Bắt cụm so sánh 'By contrast' và chú ý cách viết số khớp với đơn vị 'kilometres' đã in sẵn.",
            "vocabTags": [
              "food miles",
              "wholesale",
              "greengrocers"
            ]
          },
          {
            "id": "d20261226-b2-1-q12",
            "num": 12,
            "type": "gap",
            "skill": "negation",
            "prompt": "Commercial urban towers rarely attempt to cultivate ______ due to low returns.",
            "hint": "Cụm danh từ số nhiều (2 từ)",
            "answer": "root vegetables",
            "accept": [
              "root vegetables"
            ],
            "evidence": "commercial towers rarely grow root vegetables because bulky crops tie up shelf height for months",
            "whyWrong": "Cà rốt và khoai tây chỉ là ví dụ cụ thể do khách hỏi qua email, còn cụm khái quát chính là 'root vegetables'.",
            "fixTip": "Tìm đúng cụm từ tổng quát đi kèm 'rarely grow' để câu hoàn chỉnh đúng ngữ pháp và nghĩa rộng.",
            "vocabTags": [
              "root vegetables",
              "bulky crops",
              "shelf height"
            ]
          },
          {
            "id": "d20261226-b2-1-q13",
            "num": 13,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Surplus moisture evaporated by plants is recycled using ______ along the ceiling.",
            "hint": "Cụm 2 từ (thiết bị)",
            "answer": "condensation panels",
            "accept": [
              "condensation panels",
              "cool condensation panels"
            ],
            "evidence": "we draw the vapour across cool condensation panels bolted along the ceiling",
            "whyWrong": "Không được điền 'irrigation loop' vì đó là nơi nước quay về chứ không phải bộ phận gắn trên trần nhà thu hơi nước.",
            "fixTip": "Kiểm tra ngữ cảnh vị trí 'along the ceiling' và chú ý chính tả từ 'condensation'.",
            "vocabTags": [
              "transpire",
              "condensation panels",
              "distilled moisture"
            ]
          },
          {
            "id": "d20261226-b2-1-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "A full batch of butterhead lettuce reaches harvest weight in ______ days.",
            "hint": "Số",
            "answer": "26",
            "accept": [
              "26",
              "twenty-six",
              "twenty six"
            ],
            "evidence": "a full batch reaches harvest weight in just twenty-six days",
            "whyWrong": "45 ngày là thời gian trồng ngoài trời; 14 là số vụ thu hoạch mỗi năm, không phải số ngày của một lứa.",
            "fixTip": "Phân biệt kỹ 'days' (26) với 'cycles a year' (14) và số liệu đối chứng ngoài trời (45).",
            "vocabTags": [
              "turnover",
              "butterhead lettuce",
              "harvest weight"
            ]
          },
          {
            "id": "d20261226-b2-1-q15",
            "num": 15,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Hannah describes sudden ______ as the single biggest threat to indoor crops.",
            "hint": "Cụm 2 từ số nhiều",
            "answer": "grid outages",
            "accept": [
              "grid outages",
              "power outages"
            ],
            "evidence": "The single biggest threat to indoor crops is sudden grid outages",
            "whyWrong": "Rệp cây ('aphids') và bào tử nấm ('fungal spores') đều được nói rõ là không phải nỗi lo lớn nhất.",
            "fixTip": "Chú ý cấu trúc phủ định loại trừ 'it isn't ... The single biggest threat is...' để chép đúng đáp án.",
            "vocabTags": [
              "biosecurity airlocks",
              "grid outages",
              "circulation pumps"
            ]
          },
          {
            "id": "d20261226-b2-1-q16",
            "num": 16,
            "type": "gap",
            "skill": "distractor",
            "prompt": "To boost photosynthesis, the farm pipes surplus gas from a nearby ______.",
            "hint": "1 danh từ số ít",
            "answer": "brewery",
            "accept": [
              "brewery"
            ],
            "evidence": "we pipe surplus carbon dioxide captured from a nearby brewery straight into the growing bays",
            "whyWrong": "Tiệm bánh mì ('bakery') chỉ là phương án thảo luận ban đầu rồi bị bỏ do nhiệt lượng lò khó đoán định.",
            "fixTip": "Đợi hết câu chuyển ý 'Instead, we pipe...' để tránh điền nhầm địa điểm đã bàn rồi từ chối.",
            "vocabTags": [
              "circular partnerships",
              "brewery",
              "photosynthesis"
            ]
          },
          {
            "id": "d20261226-b2-1-q17",
            "num": 17,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "New technicians complete a ______ practical programme before supervising night shifts.",
            "hint": "Khoảng thời gian (vd: four-week)",
            "answer": "six-week",
            "accept": [
              "six-week",
              "6-week",
              "six week",
              "6 week"
            ],
            "evidence": "guide them through a six-week practical apprenticeship before they supervise overnight monitoring shifts.",
            "whyWrong": "12 tuần là học phần đại học truyền thống ở vùng nông thôn, không phải khóa đào tạo nội bộ.",
            "fixTip": "Giữ nguyên dạng tính từ ghép 'six-week' để khớp hoàn hảo trước cụm 'practical programme'.",
            "vocabTags": [
              "apprenticeship",
              "monitoring shifts",
              "candidates"
            ]
          },
          {
            "id": "d20261226-b2-1-q18",
            "num": 18,
            "type": "gap",
            "skill": "inference",
            "prompt": "The director plans to install ______ next autumn to trim heating bills.",
            "hint": "Cụm 2 từ số nhiều",
            "answer": "heat pumps",
            "accept": [
              "heat pumps",
              "industrial heat pumps"
            ],
            "evidence": "next autumn our team intends to install industrial heat pumps to capture spare warmth from the LED drivers",
            "whyWrong": "Tấm pin mặt trời ('solar panels') được nhắc tới như giải pháp chưa đủ vào chiều mùa đông u ám.",
            "fixTip": "Nghe động từ 'intends to install' ở cuối bài để xác định hạng mục đầu tư sắp tới.",
            "vocabTags": [
              "capital plan",
              "heat pumps",
              "utility bills"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3: Five Voices — Urban Food Projects",
        "instructions": "You will hear five short extracts in which people talk about working on urban food projects. For questions 19–23, choose from the list (A–H) the main challenge each speaker faced. Use the letters only once. There are three extra letters which you do not need to use.",
        "matchingHeading": "Main challenge faced when joining an urban food project",
        "multiExtract": true,
        "options": [
          {
            "key": "A",
            "text": "Navigating strict municipal planning permissions"
          },
          {
            "key": "B",
            "text": "Persuading conservative shoppers to trust soil-free produce"
          },
          {
            "key": "C",
            "text": "Coping with noise generated by overnight cooling fans"
          },
          {
            "key": "D",
            "text": "Securing reliable funding beyond the initial grant phase"
          },
          {
            "key": "E",
            "text": "Retaining technicians who lacked agricultural experience"
          },
          {
            "key": "F",
            "text": "Balancing water salinity levels during seasonal shifts"
          },
          {
            "key": "G",
            "text": "Adapting recipes because harvest quantities fluctuated sharply"
          },
          {
            "key": "H",
            "text": "Finding affordable warehouse space with sufficient ceiling height"
          }
        ],
        "script": [
          {
            "qId": "d20261226-b2-1-q19",
            "extractGroup": "s1",
            "speaker": "Raj",
            "voice": "male_uk",
            "text": "When our bistro partnered with a rooftop hydroponic collective, I assumed fresh coriander would arrive like clockwork. Finding decent ceiling height or noise wasn't my worry at all—I just ran the kitchen. What caught us off guard was getting twenty kilos of sorrel one week and barely three the next, so I spent Sunday evenings rewriting the lunch specials around whatever actually came down the stairs."
          },
          {
            "qId": "d20261226-b2-1-q20",
            "extractGroup": "s2",
            "speaker": "Sofia",
            "voice": "female_us",
            "text": "Our non-profit won a generous municipal innovation cheque for year one, which covered racks, sensors, and free workshops. Everyone assumed getting landlords to sign permits would sink us, yet that sailed through in six weeks. The genuine headache arrived twelve months later when that pilot money dried up and we had to persuade cautious local banks to back an ongoing operating line."
          },
          {
            "qId": "d20261226-b2-1-q21",
            "extractGroup": "s3",
            "speaker": "Derek",
            "voice": "male_au",
            "text": "Coming from telecoms, I thought keeping humidity pumps steady would be the hardest hurdle. Actually, water chemistry stayed remarkably predictable once calibrated. What I didn't foresee was how quickly newly hired engineers walked out; most had zero farming background, found repotting trays repetitive, and never stayed past their first quarter."
          },
          {
            "qId": "d20261226-b2-1-q22",
            "extractGroup": "s4",
            "speaker": "Keiko",
            "voice": "female_au",
            "text": "I've run a stall at the Saturday market for fifteen years, and selling indoor basil nearly broke my patience. Long-time regulars squinted at the clean white roots and asked whether chemicals replaced proper earth. Until I handed out taste-test sprigs alongside a photo of the misting tower, half my older customers walked straight past to the muddy bunch next door."
          },
          {
            "qId": "d20261226-b2-1-q23",
            "extractGroup": "s5",
            "speaker": "Tomasz",
            "voice": "male_us",
            "text": "Retrofitting our housing estate's spare laundry block into a salad hub sounded effortless on paper—plenty of height, zero complaints about fans, and eager residents ready to subscribe. Yet every time we changed a vent duct or drainage pipe, city inspectors sent back thick paperwork demanding fresh fire-code sign-offs, dragging our opening date back by nine frustrating months."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-1-q19",
            "num": 19,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Speaker 1 — Raj (bistro chef)",
            "answer": "G",
            "evidence": "getting twenty kilos of sorrel one week and barely three the next, so I spent Sunday evenings rewriting the lunch specials",
            "whyWrong": "Không chọn H hay C vì Raj nói rõ chiều cao kho và tiếng ồn không phải mối bận tâm của anh ấy.",
            "fixTip": "Nghe hệ quả thực tế ('rewriting the lunch specials') để nhận diện ngay thách thức về sản lượng bấp bênh.",
            "vocabTags": [
              "like clockwork",
              "caught off guard",
              "lunch specials"
            ]
          },
          {
            "id": "d20261226-b2-1-q20",
            "num": 20,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Speaker 2 — Sofia (non-profit co-founder)",
            "answer": "D",
            "evidence": "when that pilot money dried up and we had to persuade cautious local banks to back an ongoing operating line.",
            "whyWrong": "Dễ nhầm sang A (giấy phép) nhưng Sofia khẳng định thủ tục xin phép trôi chảy chỉ trong sáu tuần.",
            "fixTip": "Ghi nhận cụm 'genuine headache arrived' để lọc đúng trở ngại tài chính sau giai đoạn trợ cấp ban đầu.",
            "vocabTags": [
              "pilot money",
              "dried up",
              "operating line"
            ]
          },
          {
            "id": "d20261226-b2-1-q21",
            "num": 21,
            "type": "matching",
            "skill": "negation",
            "prompt": "Speaker 3 — Derek (farm manager)",
            "answer": "E",
            "evidence": "most had zero farming background, found repotting trays repetitive, and never stayed past their first quarter.",
            "whyWrong": "Không chọn F (nồng độ nước) vì Derek xác nhận chỉ số nước rất ổn định sau khi cân chỉnh.",
            "fixTip": "Chú ý chi tiết 'zero farming background' và 'never stayed past' khớp sát với việc giữ chân kỹ thuật viên.",
            "vocabTags": [
              "calibrated",
              "farming background",
              "repetitive"
            ]
          },
          {
            "id": "d20261226-b2-1-q22",
            "num": 22,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Speaker 4 — Keiko (market stallholder)",
            "answer": "B",
            "evidence": "Long-time regulars squinted at the clean white roots and asked whether chemicals replaced proper earth.",
            "whyWrong": "Đoạn nói không hề đề cập đến vấn đề tài trợ hay giấy phép; trọng tâm là sự hoài nghi của khách hàng truyền thống.",
            "fixTip": "Dịch thoáng hình ảnh khách quen nheo mắt hỏi về hóa chất sang ý thuyết phục người mua tin rau không đất.",
            "vocabTags": [
              "long-time regulars",
              "proper earth",
              "taste-test"
            ]
          },
          {
            "id": "d20261226-b2-1-q23",
            "num": 23,
            "type": "matching",
            "skill": "inference",
            "prompt": "Speaker 5 — Tomasz (housing estate retrofitter)",
            "answer": "A",
            "evidence": "city inspectors sent back thick paperwork demanding fresh fire-code sign-offs, dragging our opening date back by nine frustrating months.",
            "whyWrong": "Đừng chọn C hoặc H vì anh ấy khẳng định đủ chiều cao trần và không ai phàn nàn tiếng quạt.",
            "fixTip": "Kết nối chi tiết thanh tra thành phố và hồ sơ phòng cháy với thách thức vượt qua quy định cấp phép đô thị.",
            "vocabTags": [
              "retrofitting",
              "fire-code sign-offs",
              "paperwork"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4: Long Interview — Economics of Urban Food Resilience",
        "instructions": "You will hear an interview with food-systems economist Dr David Okafor about vertical farming and urban food security. For questions 24–30, choose the best answer (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-b2-1-q24",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "Dr Okafor, headlines swung wildly from calling vertical towers the future of dinner to declaring the whole sector dead. Where do you honestly stand?"
          },
          {
            "qId": "d20261226-b2-1-q24",
            "speaker": "Dr David Okafor",
            "voice": "male_uk",
            "text": "Neither extreme reflects reality. Indoor farms aren't going to empty the countryside or feed a nation by themselves. What they do remarkably well is sit alongside rural growers, supplying delicate perishables right where people live when droughts or floods disrupt fields."
          },
          {
            "qId": "d20261226-b2-1-q25",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "Even so, several high-profile startups folded abruptly in twenty twenty-three. Was the technology fundamentally flawed?"
          },
          {
            "qId": "d20261226-b2-1-q25",
            "speaker": "Dr David Okafor",
            "voice": "male_uk",
            "text": "Usually the engineering worked fine. The collapse stemmed from venture capital chasing headline valuations instead of unit economics—firms built gigantic warehouses in expensive postcodes before proving a single tray of spinach could break even."
          },
          {
            "qId": "d20261226-b2-1-q26",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "Should municipal governments step in with subsidies to keep promising indoor growers afloat?"
          },
          {
            "qId": "d20261226-b2-1-q26",
            "speaker": "Dr David Okafor",
            "voice": "male_uk",
            "text": "Public money definitely has a smart role in co-funding shared research labs or upgrading clean-energy grid links. What councils must avoid is covering routine electricity bills indefinitely, because a business hooked on permanent fuel cheques never learns to cut waste."
          },
          {
            "qId": "d20261226-b2-1-q27",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "When producers ask you which crops actually pay their way indoors today, what surprises them most?"
          },
          {
            "qId": "d20261226-b2-1-q27",
            "speaker": "Dr David Okafor",
            "voice": "male_uk",
            "text": "People still daydream about indoor wheat fields or sacks of potatoes, neither of which competes on price. Yet high-value culinary herbs and out-of-season strawberries are quietly turning steady margins because chefs pay extra for intense aroma and zero transport bruising."
          },
          {
            "qId": "d20261226-b2-1-q28",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "Tech brochures love promising autonomous robotic arms that pick every leaf cheaply. Are those machines genuinely ready?"
          },
          {
            "qId": "d20261226-b2-1-q28",
            "speaker": "Dr David Okafor",
            "voice": "male_uk",
            "text": "They make impressive trade-show videos, I'll grant you. In a damp warehouse handling paper-thin herbs, however, delicate grippers still bruise stems frequently and require costly specialist servicing, so I'm hesitant to bank on immediate labour savings."
          },
          {
            "qId": "d20261226-b2-1-q29",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "You often cite the term regional resilience after coastal storms cut motorway links last winter. What does that actually look like for ordinary households?"
          },
          {
            "qId": "d20261226-b2-1-q29",
            "speaker": "Dr David Okafor",
            "voice": "male_uk",
            "text": "Imagine bridges closing for four days during severe gales. Rather than shoppers facing bare produce aisles until lorries clear the detour, local backup hubs keep basic greens flowing to hospitals, schools, and corner shops until national freight resumes."
          },
          {
            "qId": "d20261226-b2-1-q30",
            "speaker": "Rachel",
            "voice": "female_us",
            "text": "Finally, why are investors warming to modular shipping-container units instead of towering urban skyscrapers?"
          },
          {
            "qId": "d20261226-b2-1-q30",
            "speaker": "Dr David Okafor",
            "voice": "male_uk",
            "text": "Skyscrapers aren't magically easier to ventilate—quite the opposite, balancing heat across twenty floors is brutal. Smaller modular boxes win because operators dodge crushing upfront construction debt and can simply bolt on another unit once real demand proves itself."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-1-q24",
            "num": 24,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "How does Dr Okafor sum up the real role of vertical farming today?",
            "options": [
              "It is steadily replacing traditional rural agriculture worldwide",
              "It works best as a partner to rural farms for fragile crops",
              "It has largely failed to deliver any reliable urban harvests"
            ],
            "answer": 1,
            "evidence": "What they do remarkably well is sit alongside rural growers, supplying delicate perishables right where people live",
            "whyWrong": {
              "0": "Ông bác bỏ rõ ý kiến rằng nông trại trong nhà sẽ thay thế nông thôn ('aren't going to empty the countryside').",
              "2": "Ông cũng phản bác quan điểm cực đoan coi cả ngành đã chết hoặc không hiệu quả."
            },
            "fixTip": "Nắm bắt thái độ trung dung 'Neither extreme reflects reality' để xác định luận điểm chính của khách mời.",
            "vocabTags": [
              "neither extreme",
              "delicate perishables",
              "rural growers"
            ]
          },
          {
            "id": "d20261226-b2-1-q25",
            "num": 25,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Dr Okafor believe several well-known startups collapsed in 2023?",
            "options": [
              "They prioritised rapid prestige expansion over profitable costs",
              "They relied on faulty irrigation pumps that ruined crops",
              "They built tiny experimental sites too far from major cities"
            ],
            "answer": 0,
            "evidence": "The collapse stemmed from venture capital chasing headline valuations instead of unit economics",
            "whyWrong": {
              "1": "Ông nói phần kỹ thuật thường vận hành tốt ('engineering worked fine').",
              "2": "Thực tế là họ xây kho quá lớn ở các khu đắt đỏ, không phải kho quá nhỏ xa thành phố."
            },
            "fixTip": "Học cách diễn giải cặp đối lập 'headline valuations' (định giá gây chú ý) và 'unit economics' (lợi nhuận trên từng đơn vị).",
            "vocabTags": [
              "venture capital",
              "headline valuations",
              "unit economics"
            ]
          },
          {
            "id": "d20261226-b2-1-q26",
            "num": 26,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which use of public subsidies does Dr Okafor warn councils against?",
            "options": [
              "Co-funding shared agricultural research laboratories",
              "Upgrading connections to clean-energy power grids",
              "Paying ongoing power bills with no end date"
            ],
            "answer": 2,
            "evidence": "What councils must avoid is covering routine electricity bills indefinitely",
            "whyWrong": {
              "0": "Ông ủng hộ việc dùng tiền công đồng tài trợ phòng thí nghiệm nghiên cứu dùng chung.",
              "1": "Nâng cấp kết nối lưới điện sạch cũng nằm trong danh sách nên hỗ trợ."
            },
            "fixTip": "Chú ý cụm cảnh báo 'What councils must avoid is...' để tách việc nên làm và việc không nên tài trợ.",
            "vocabTags": [
              "subsidies",
              "indefinitely",
              "hooked on"
            ]
          },
          {
            "id": "d20261226-b2-1-q27",
            "num": 27,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which indoor crops are currently generating dependable profits according to Dr Okafor?",
            "options": [
              "High-value culinary herbs and out-of-season strawberries",
              "Bulk bags of organic potatoes and root crops",
              "Fast-growing dwarf wheat bred for urban towers"
            ],
            "answer": 0,
            "evidence": "high-value culinary herbs and out-of-season strawberries are quietly turning steady margins",
            "whyWrong": {
              "1": "Khoai tây được nhắc rõ là không cạnh tranh nổi về giá trong nhà.",
              "2": "Lúa mì trồng trong nhà chỉ là mơ mộng chưa khả thi về mặt kinh tế."
            },
            "fixTip": "Đợi vế đối lập sau 'Yet...' để ghi nhận đúng nhóm cây thực sự sinh lời ổn định.",
            "vocabTags": [
              "culinary herbs",
              "turning steady margins",
              "transport bruising"
            ]
          },
          {
            "id": "d20261226-b2-1-q28",
            "num": 28,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What attitude does Dr Okafor express toward robotic harvesting systems?",
            "options": [
              "Enthusiastic about their immediate replacement of warehouse crews",
              "Cautiously sceptical about their near-term financial payoff",
              "Convinced they should be banned from food-handling facilities"
            ],
            "answer": 1,
            "evidence": "delicate grippers still bruise stems frequently and require costly specialist servicing, so I'm hesitant to bank on immediate labour savings.",
            "whyWrong": {
              "0": "Ông chỉ thừa nhận video hội chợ đẹp mắt chứ chưa tin chúng sớm thay thế được nhân công hiệu quả.",
              "2": "Ông không hề kêu gọi cấm robot, chỉ khuyên đừng kỳ vọng quá sớm vào tiết kiệm chi phí lao động."
            },
            "fixTip": "Nghe thành ngữ 'hesitant to bank on' để nắm sắc thái hoài nghi thận trọng thay vì phản đối tuyệt đối.",
            "vocabTags": [
              "trade-show videos",
              "bruise stems",
              "bank on"
            ]
          },
          {
            "id": "d20261226-b2-1-q29",
            "num": 29,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is the main point of Dr Okafor's coastal-storm example?",
            "options": [
              "Local backup hubs keep essential greens available during transport disruptions",
              "Urban farms should export surplus spinach abroad during winter gales",
              "Motorways must be rebuilt underground to protect farm lorries"
            ],
            "answer": 0,
            "evidence": "local backup hubs keep basic greens flowing to hospitals, schools, and corner shops until national freight resumes.",
            "whyWrong": {
              "1": "Ví dụ nói về cung ứng khẩn cấp tại chỗ cho bệnh viện và trường học, không hề nhắc đến xuất khẩu.",
              "2": "Không có đề xuất xây đường cao tốc ngầm nào trong đoạn phỏng vấn."
            },
            "fixTip": "Liên kết tình huống cầu đóng cửa 4 ngày với giải pháp duy trì chuỗi cung ứng thiết yếu tại địa phương.",
            "vocabTags": [
              "regional resilience",
              "bare produce aisles",
              "backup hubs"
            ]
          },
          {
            "id": "d20261226-b2-1-q30",
            "num": 30,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why do modular container units appeal more to operators than skyscraper farms?",
            "options": [
              "Skyscrapers are much simpler to ventilate across twenty storeys",
              "Container units eliminate any need for consumer demand testing",
              "Smaller units avoid heavy upfront construction debt before demand is proven"
            ],
            "answer": 2,
            "evidence": "Smaller modular boxes win because operators dodge crushing upfront construction debt",
            "whyWrong": {
              "0": "Ông bác bỏ điều này: cân bằng nhiệt độ qua 20 tầng cực kỳ khó ('quite the opposite, balancing heat across twenty floors is brutal').",
              "1": "Ngược lại, mô hình container giúp thử nghiệm và mở rộng dần khi nhu cầu thực tế được chứng minh."
            },
            "fixTip": "Nghe cụm phủ định 'aren't magically easier' để loại nhanh đáp án bẫy về thông gió nhà cao tầng.",
            "vocabTags": [
              "modular boxes",
              "crushing upfront",
              "ventilate"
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
    "durationMin": 40,
    "title": "Podcast Boom & Attention Economics",
    "topic": "Media & Society",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Short Audio Industry Extracts",
        "instructions": "You will hear people talking in eight different situations related to podcasting and attention economics. For questions 1–8, choose the best answer (A, B or C).",
        "multiExtract": true,
        "script": [
          {
            "qId": "d20261226-b2-2-q1",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "Our pilot season wraps on Friday, so we need to lock in an episode length before the autumn launch. Still leaning toward a full sixty minutes?"
          },
          {
            "qId": "d20261226-b2-2-q1",
            "speaker": "Sam",
            "voice": "male_us",
            "text": "Actually, our drop-off graph sinks past minute forty. We tested snappy fifteen-minute digests too, yet listeners commented that those rushed the guest stories."
          },
          {
            "qId": "d20261226-b2-2-q1",
            "speaker": "Claire",
            "voice": "female_uk",
            "text": "So right in the middle?"
          },
          {
            "qId": "d20261226-b2-2-q1",
            "speaker": "Sam",
            "voice": "male_us",
            "text": "Exactly—thirty-five minutes gives guests breathing room and still fits a single train ride home."
          },
          {
            "qId": "d20261226-b2-2-q2",
            "speaker": "Mei",
            "voice": "female_au",
            "text": "When we baked sponsor spots permanently into an episode five years ago, listeners in twenty twenty-four still heard expired winter sales. Dynamic ad insertion changed the game by stitching in timely spots on the fly, meaning someone streaming an old interview today gets a fresh, relevant advert."
          },
          {
            "qId": "d20261226-b2-2-q3",
            "speaker": "Josh",
            "voice": "male_uk",
            "text": "Did you binge the final two episodes of that coastal mystery podcast over the weekend? Everyone in the office is raving about the sound design."
          },
          {
            "qId": "d20261226-b2-2-q3",
            "speaker": "Leila",
            "voice": "female_us",
            "text": "The audio engineering really was crisp, I'll give them that. Still, I bailed halfway through episode five because the hosts spent twenty minutes guessing at rumours instead of reporting confirmed facts."
          },
          {
            "qId": "d20261226-b2-2-q4",
            "speaker": "Farah",
            "voice": "female_uk",
            "text": "Our analytics dashboard jumped eighteen percent after marketing swapped last week's headline for 'The shocking mistake banks hide'. Shouldn't we keep that tone?"
          },
          {
            "qId": "d20261226-b2-2-q4",
            "speaker": "Adam",
            "voice": "male_au",
            "text": "Short-term clicks look flattering on Monday morning, sure. I just worry that if our titles start shouting louder than the evidence inside, loyal subscribers will feel tricked and quietly unsubscribe."
          },
          {
            "qId": "d20261226-b2-2-q5",
            "speaker": "Greg",
            "voice": "male_us",
            "text": "Before refurbishing Studio B, the glass wall bounced speech everywhere. Plain heavy curtains trimmed echo by around forty percent, whereas the acoustic manufacturer promised eighty-five. After installing bass traps and foam panels last Tuesday, our actual measurement came in at sixty-eight percent—clean enough for documentary narration."
          },
          {
            "qId": "d20261226-b2-2-q6",
            "speaker": "Tessa",
            "voice": "female_uk",
            "text": "Hi Maya, it's Tessa from the science desk. The studio slot with Professor Patel is confirmed for eleven tomorrow morning, and the audio gear is already booked. Before we roll tape, could you double-check the three historical dates highlighted in yellow on page four of the interview transcript? One statistic looked ten years out, and I'd rather fix it before he sits down."
          },
          {
            "qId": "d20261226-b2-2-q7",
            "speaker": "Noah",
            "voice": "male_us",
            "text": "Our student-union podcast barely gained thirty new followers from those paid social clips last term."
          },
          {
            "qId": "d20261226-b2-2-q7",
            "speaker": "Nina",
            "voice": "female_au",
            "text": "And printed posters on the noticeboards rarely convert into actual app subscriptions either. What consistently moved the needle for our campus history show was guest swaps—appearing on a similar feed so existing listeners already trust your voice."
          },
          {
            "qId": "d20261226-b2-2-q8",
            "speaker": "Helen",
            "voice": "female_uk",
            "text": "Everyone in broadcasting seems obsessed with sticking three HD cameras inside tiny podcast booths nowadays. On paper, video widens reach. Yet watch carefully and you notice the magic shifts: hosts stop leaning back in wool jumpers with unguarded curiosity and start delivering rehearsed performances tailored for viral sixty-second clips."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-2-q1",
            "num": 1,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What episode length do Claire and Sam decide to use for the autumn season?",
            "options": [
              "60 minutes",
              "35 minutes",
              "15 minutes"
            ],
            "answer": 1,
            "evidence": "thirty-five minutes gives guests breathing room and still fits a single train ride home.",
            "whyWrong": {
              "0": "60 phút bị loại vì biểu đồ cho thấy lượng người nghe sụt giảm sau phút 40.",
              "2": "15 phút được thử nghiệm nhưng khán giả phản hồi là quá vội, cắt mất chiều sâu câu chuyện."
            },
            "fixTip": "Nghe câu đồng thuận chốt hạ sau khi cả hai lần lượt loại bỏ bản dài và bản ngắn.",
            "vocabTags": [
              "drop-off graph",
              "breathing room",
              "digests"
            ]
          },
          {
            "id": "d20261226-b2-2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How does Mei explain the benefit of dynamic ad insertion?",
            "options": [
              "It lets older episodes carry updated adverts when played later",
              "It removes all advertising from archived interviews automatically",
              "It lets hosts record personalised greetings for every sponsor"
            ],
            "answer": 0,
            "evidence": "Dynamic ad insertion changed the game by stitching in timely spots on the fly, meaning someone streaming an old interview today gets a fresh, relevant advert.",
            "whyWrong": {
              "1": "Công nghệ này không xóa bỏ quảng cáo mà thay thế bằng quảng cáo mới đúng thời điểm.",
              "2": "Mei không nói về việc dẫn chương trình tự ghi lời chào cá nhân cho từng nhà tài trợ."
            },
            "fixTip": "Bắt cụm 'stitching in timely spots on the fly' để ghép với cách diễn đạt cập nhật quảng cáo linh hoạt.",
            "vocabTags": [
              "dynamic ad insertion",
              "on the fly",
              "archived"
            ]
          },
          {
            "id": "d20261226-b2-2-q3",
            "num": 3,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why did Leila stop listening to the coastal mystery podcast before the ending?",
            "options": [
              "The audio quality sounded muffled on her headphones",
              "Her colleagues spoilt the plot twist during lunch",
              "The hosts devoted too much time to unverified speculation"
            ],
            "answer": 2,
            "evidence": "I bailed halfway through episode five because the hosts spent twenty minutes guessing at rumours instead of reporting confirmed facts.",
            "whyWrong": {
              "0": "Leila thừa nhận kỹ thuật âm thanh rất sắc nét ('audio engineering really was crisp').",
              "1": "Không có chi tiết nào nói đồng nghiệp tiết lộ trước cái kết."
            },
            "fixTip": "Phân biệt lời khen mở đầu ('I'll give them that') với lý do thực sự khiến cô ấy bỏ dở ('bailed halfway through').",
            "vocabTags": [
              "raving about",
              "bailed halfway",
              "speculation"
            ]
          },
          {
            "id": "d20261226-b2-2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What is Adam's underlying concern about using dramatic episode titles?",
            "options": [
              "They might disappoint marketing staff with weaker Monday traffic",
              "They could gradually erode trust among loyal subscribers",
              "They are likely to break copyright rules on banking reports"
            ],
            "answer": 1,
            "evidence": "if our titles start shouting louder than the evidence inside, loyal subscribers will feel tricked and quietly unsubscribe.",
            "whyWrong": {
              "0": "Ngược lại, tiêu đề giật gân đang giúp lượt bấm ngắn hạn tăng 18%.",
              "2": "Đoạn thoại không hề nhắc đến vấn đề bản quyền báo cáo ngân hàng."
            },
            "fixTip": "Đọc kỹ hình ảnh 'titles start shouting louder than the evidence' để suy ra nỗi lo mất uy tín dài hạn.",
            "vocabTags": [
              "analytics dashboard",
              "short-term clicks",
              "unsubscribe"
            ]
          },
          {
            "id": "d20261226-b2-2-q5",
            "num": 5,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "By what percentage did the new acoustic panels and bass traps reduce echo in Studio B?",
            "options": [
              "40 percent",
              "68 percent",
              "85 percent"
            ],
            "answer": 1,
            "evidence": "After installing bass traps and foam panels last Tuesday, our actual measurement came in at sixty-eight percent",
            "whyWrong": {
              "0": "40% là mức giảm khi mới treo rèm vải nặng thông thường.",
              "2": "85% chỉ là con số hứa hẹn từ nhà sản xuất, không phải kết quả đo thực tế."
            },
            "fixTip": "Chú ý từ khóa 'actual measurement' để không bị bẫy bởi lời hứa quảng cáo hoặc phép thử cũ.",
            "vocabTags": [
              "acoustic",
              "bass traps",
              "narration"
            ]
          },
          {
            "id": "d20261226-b2-2-q6",
            "num": 6,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What is Tessa asking Maya to do before tomorrow's recording?",
            "options": [
              "Verify highlighted historical dates in the transcript",
              "Reserve a larger recording room for Professor Patel",
              "Upload finished audio clips to the science feed"
            ],
            "answer": 0,
            "evidence": "could you double-check the three historical dates highlighted in yellow on page four of the interview transcript?",
            "whyWrong": {
              "1": "Phòng thu và thiết bị đã được đặt xong cho 11 giờ sáng mai.",
              "2": "Buổi thu còn chưa bắt đầu nên chưa thể tải file âm thanh thành phẩm lên."
            },
            "fixTip": "Lọc ra mệnh đề yêu cầu trực tiếp ('could you double-check...') khỏi các thông tin nền đã hoàn tất.",
            "vocabTags": [
              "roll tape",
              "double-check",
              "transcript"
            ]
          },
          {
            "id": "d20261226-b2-2-q7",
            "num": 7,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which promotion tactic worked best for Nina's campus history podcast?",
            "options": [
              "Buying short promotional clips on social media",
              "Pinning printed flyers on university noticeboards",
              "Arranging guest appearances on related podcasts"
            ],
            "answer": 2,
            "evidence": "What consistently moved the needle for our campus history show was guest swaps—appearing on a similar feed",
            "whyWrong": {
              "0": "Video ngắn trả phí chỉ mang về gần 30 người theo dõi mới.",
              "1": "Áp phích giấy dán bảng tin hiếm khi chuyển đổi thành lượt đăng ký nghe."
            },
            "fixTip": "Nghe thành ngữ 'moved the needle' để xác định giải pháp mang lại hiệu quả thực chất.",
            "vocabTags": [
              "moved the needle",
              "guest swaps",
              "convert"
            ]
          },
          {
            "id": "d20261226-b2-2-q8",
            "num": 8,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What drawback does Helen suggest video cameras create inside podcast studios?",
            "options": [
              "They make relaxed conversations feel staged for short clips",
              "They force producers to cut guest interviews below ten minutes",
              "They lower the sound quality captured by studio microphones"
            ],
            "answer": 0,
            "evidence": "hosts stop leaning back in wool jumpers with unguarded curiosity and start delivering rehearsed performances tailored for viral sixty-second clips.",
            "whyWrong": {
              "1": "Cô ấy chỉ nói video cắt clip 60 giây để lan truyền, không nói ép phỏng vấn còn dưới 10 phút.",
              "2": "Đoạn nhận xét không hề nhắc đến lỗi chất lượng thu âm do máy quay gây ra."
            },
            "fixTip": "Đối chiếu hình ảnh 'unguarded curiosity' với 'rehearsed performances' để nhận ra sự mất đi tính tự nhiên.",
            "vocabTags": [
              "unguarded curiosity",
              "rehearsed performances",
              "viral clips"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Lecture — Attention Economics in Podcasting",
        "instructions": "You will hear independent producer Martin Cole giving a talk on podcast growth and listener attention. For questions 9–18, complete the sentences with a word or short phrase.",
        "formTitle": "Attention Economics in Podcasting — Notes",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-b2-2-q9",
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "Thanks for inviting me tonight. When I uploaded my first independent audio diary, only about one hundred and twenty friends downloaded the test trailer. Once word spread across local forums, the series settled at four hundred and fifty regular listeners, before climbing above two thousand four hundred two years later."
          },
          {
            "qId": "d20261226-b2-2-q10",
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "Understanding when people actually press play changes how you write. Contrary to the old stereotype of late-night headphone listening, our annual survey shows audiences most frequently play long-form episodes on their morning commutes, squeezing a thoughtful interview between home and the office."
          },
          {
            "qId": "d20261226-b2-2-q11",
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "Competition for ears is ruthless. App retention graphs reveal that listener abandonment peaks sharply during the opening ninety seconds of an episode. If your cold open wanders through ten minutes of throat-clearing, nearly a third of newcomers tap away before meeting your guest."
          },
          {
            "qId": "d20261226-b2-2-q12",
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "That impatience affects revenue too. Years ago, casual chatting about weekend weather sounded charming. Nowadays, major sponsors increasingly steer clear of lengthy unscripted banter before the main topic, because listener skip buttons hammer mid-intro ad placements mercilessly."
          },
          {
            "qId": "d20261226-b2-2-q13",
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "So how do subscription channels keep paying members renewing month after month? An ad-free archive helps convince people to sign up initially, yet surveys confirm networks rely heavily on bonus episodes—extra Q-and-As and behind-the-scenes diaries—to cut annual cancellations."
          },
          {
            "qId": "d20261226-b2-2-q14",
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "Remember that audiences face finite waking hours. A curious listener might sample fourteen new podcasts across a busy quarter, though only three become daily habits. Overall, regular audiences tend to keep roughly seven active shows in their queue at any given time."
          },
          {
            "qId": "d20261226-b2-2-q15",
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "Everyone blames subscription fees or clunky apps for slowing discovery. Frankly, looking at over four million feeds sitting online, I identify choice fatigue as the primary barrier preventing casual users from even trying a new show after a long workday."
          },
          {
            "qId": "d20261226-b2-2-q16",
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "We experimented with several interface tweaks to lift completion rates. Publishing downloadable quizzes drew minimal clicks, and full plain-text transcripts mostly helped search engines. What genuinely pushed mobile completion up eleven percent was adding clickable chapter markers so busy readers could jump straight to a subtopic."
          },
          {
            "qId": "d20261226-b2-2-q17",
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "Patience is vital financially. Plenty of hobbyists quit around month six expecting rapid sponsorship cheques. Looking strictly at our ledger, my documentary feed required fourteen months of consistent output before advertising and live screenings finally covered equipment and editing costs."
          },
          {
            "qId": "d20261226-b2-2-q18",
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "I'm even rethinking our release pressure for next spring. Pushing out deeply researched interviews every single week wears down producers and floods listeners' queues. Instead, I intend to switch to a fortnightly release calendar, trading sheer volume for sharper storytelling."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-2-q9",
            "num": 9,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Martin's independent audio series initially attracted ______ regular listeners.",
            "hint": "Số",
            "answer": "450",
            "accept": [
              "450",
              "four hundred and fifty",
              "four hundred fifty"
            ],
            "evidence": "the series settled at four hundred and fifty regular listeners",
            "whyWrong": "120 là số bạn bè tải bản trailer thử nghiệm; 2,400 là con số đạt được sau hai năm.",
            "fixTip": "Tìm đúng cụm 'regular listeners' để tách số người nghe thường xuyên ban đầu khỏi trailer và đỉnh sau này.",
            "vocabTags": [
              "audio diary",
              "test trailer",
              "regular listeners"
            ]
          },
          {
            "id": "d20261226-b2-2-q10",
            "num": 10,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Survey respondents most frequently play long-form episodes on their ______.",
            "hint": "Cụm 2 từ số nhiều",
            "answer": "morning commutes",
            "accept": [
              "morning commutes",
              "morning commute"
            ],
            "evidence": "audiences most frequently play long-form episodes on their morning commutes",
            "whyWrong": "Đừng điền nghe đêm khuya vì Martin bác bỏ định kiến cũ đó ngay trước số liệu khảo sát.",
            "fixTip": "Bắt cụm 'Contrary to the old stereotype' để tránh bẫy nghe đêm khuya.",
            "vocabTags": [
              "long-form",
              "morning commutes",
              "stereotype"
            ]
          },
          {
            "id": "d20261226-b2-2-q11",
            "num": 11,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Listener abandonment peaks during the opening ______ seconds of an episode.",
            "hint": "Số",
            "answer": "90",
            "accept": [
              "90",
              "ninety"
            ],
            "evidence": "listener abandonment peaks sharply during the opening ninety seconds of an episode.",
            "whyWrong": "Không lấy số 10 phút vì đó chỉ là ví dụ cường điệu về đoạn mở đầu lan man.",
            "fixTip": "Kiểm tra đơn vị 'seconds' phía sau chỗ trống để chắc chắn điền con số 90.",
            "vocabTags": [
              "retention graphs",
              "abandonment",
              "cold open"
            ]
          },
          {
            "id": "d20261226-b2-2-q12",
            "num": 12,
            "type": "gap",
            "skill": "negation",
            "prompt": "Major sponsors increasingly steer clear of lengthy ______ before the main topic.",
            "hint": "Cụm 2 từ",
            "answer": "unscripted banter",
            "accept": [
              "unscripted banter"
            ],
            "evidence": "major sponsors increasingly steer clear of lengthy unscripted banter before the main topic",
            "whyWrong": "Chỗ trống cần cụm danh từ đứng sau 'lengthy', không điền 'weekend weather' (đó chỉ là ví dụ cũ).",
            "fixTip": "Học cụm 'steer clear of' (tránh xa) để nhận ra đối tượng mà nhà tài trợ không còn chuộng.",
            "vocabTags": [
              "steer clear of",
              "unscripted banter",
              "skip buttons"
            ]
          },
          {
            "id": "d20261226-b2-2-q13",
            "num": 13,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "To reduce cancellations, subscription channels offer ad-free archives and ______.",
            "hint": "Cụm 2 từ số nhiều",
            "answer": "bonus episodes",
            "accept": [
              "bonus episodes"
            ],
            "evidence": "networks rely heavily on bonus episodes—extra Q-and-As and behind-the-scenes diaries—to cut annual cancellations.",
            "whyWrong": "Kho lưu trữ không quảng cáo đã được ghi sẵn trong đề; không được điền lại cụm đó.",
            "fixTip": "Nhìn song song trước sau chữ 'and' để điền đúng đặc quyền giúp giữ chân hội viên.",
            "vocabTags": [
              "ad-free archive",
              "bonus episodes",
              "cancellations"
            ]
          },
          {
            "id": "d20261226-b2-2-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Regular audiences tend to keep roughly ______ active shows in their queue.",
            "hint": "Số",
            "answer": "7",
            "accept": [
              "7",
              "seven"
            ],
            "evidence": "regular audiences tend to keep roughly seven active shows in their queue at any given time.",
            "whyWrong": "14 là số kênh nghe thử trong một quý và 3 là số kênh nghe hàng ngày, không phải tổng số kênh đang theo dõi tích cực.",
            "fixTip": "Theo dõi kỹ cụm danh từ 'active shows in their queue' để chép chuẩn số 7.",
            "vocabTags": [
              "finite waking hours",
              "active shows",
              "queue"
            ]
          },
          {
            "id": "d20261226-b2-2-q15",
            "num": 15,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Martin identifies ______ as the primary barrier preventing casual users from starting new shows.",
            "hint": "Cụm 2 từ",
            "answer": "choice fatigue",
            "accept": [
              "choice fatigue"
            ],
            "evidence": "I identify choice fatigue as the primary barrier preventing casual users from even trying a new show",
            "whyWrong": "Phí đăng ký ('subscription fees') và ứng dụng khó dùng chỉ là những thứ người ta hay đổ lỗi nhầm.",
            "fixTip": "Ghi đúng cụm thuật ngữ kinh tế chú ý 'choice fatigue' (mệt mỏi vì quá nhiều lựa chọn).",
            "vocabTags": [
              "choice fatigue",
              "clunky apps",
              "casual users"
            ]
          },
          {
            "id": "d20261226-b2-2-q16",
            "num": 16,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Adding clickable ______ raised episode completion rates across mobile apps.",
            "hint": "Cụm 2 từ số nhiều",
            "answer": "chapter markers",
            "accept": [
              "chapter markers"
            ],
            "evidence": "What genuinely pushed mobile completion up eleven percent was adding clickable chapter markers",
            "whyWrong": "Câu đố tải về ít lượt bấm và bản chép lời chủ yếu hỗ trợ công cụ tìm kiếm chứ không nâng tỷ lệ nghe hết.",
            "fixTip": "Chú ý tính từ 'clickable' đứng sẵn trước chỗ trống để đối chiếu chính xác với 'chapter markers'.",
            "vocabTags": [
              "completion rates",
              "chapter markers",
              "transcripts"
            ]
          },
          {
            "id": "d20261226-b2-2-q17",
            "num": 17,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "His documentary feed required ______ months to recover production expenses.",
            "hint": "Số",
            "answer": "14",
            "accept": [
              "14",
              "fourteen"
            ],
            "evidence": "my documentary feed required fourteen months of consistent output before advertising and live screenings finally covered equipment and editing costs.",
            "whyWrong": "Tháng thứ 6 là thời điểm nhiều người làm nghiệp dư bỏ cuộc vì thiếu kiên nhẫn.",
            "fixTip": "Nghe cẩn thận cặp 'month six' và 'fourteen months' để không bị nhầm giữa mốc bỏ cuộc và mốc hòa vốn.",
            "vocabTags": [
              "consistent output",
              "ledger",
              "live screenings"
            ]
          },
          {
            "id": "d20261226-b2-2-q18",
            "num": 18,
            "type": "gap",
            "skill": "inference",
            "prompt": "Martin intends to switch from weekly episodes to a ______ release calendar.",
            "hint": "1 tính từ chỉ chu kỳ",
            "answer": "fortnightly",
            "accept": [
              "fortnightly",
              "biweekly",
              "bi-weekly"
            ],
            "evidence": "I intend to switch to a fortnightly release calendar, trading sheer volume for sharper storytelling.",
            "whyWrong": "Lịch hàng tuần ('weekly') là lịch cũ đang gây kiệt sức cho ê-kíp mà anh ấy muốn rời bỏ.",
            "fixTip": "Ghi nhớ từ 'fortnightly' (hai tuần một lần) rất hay gặp trong bài nghe chuẩn Cambridge B2 Anh-Anh.",
            "vocabTags": [
              "fortnightly",
              "release calendar",
              "sheer volume"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "matching",
        "title": "Part 3: Five Listeners — Changing Podcast Habits",
        "instructions": "You will hear five short extracts in which people explain how their podcast listening habits changed over the past year. For questions 19–23, choose from the list (A–H) the main change each speaker describes. Use the letters only once. There are three extra letters which you do not need to use.",
        "matchingHeading": "How each speaker changed their listening habits",
        "multiExtract": true,
        "options": [
          {
            "key": "A",
            "text": "Listening at faster playback speeds to keep up with news"
          },
          {
            "key": "B",
            "text": "Switching entirely to paid ad-free documentary feeds"
          },
          {
            "key": "C",
            "text": "Downloading episodes only for offline travel days"
          },
          {
            "key": "D",
            "text": "Dropping shows that depend heavily on celebrity guests"
          },
          {
            "key": "E",
            "text": "Replacing solo hosts with panel debates for wider views"
          },
          {
            "key": "F",
            "text": "Limiting playback strictly to household chores and walks"
          },
          {
            "key": "G",
            "text": "Returning to short daily bulletins instead of long series"
          },
          {
            "key": "H",
            "text": "Taking notes during specialist interviews for work projects"
          }
        ],
        "script": [
          {
            "qId": "d20261226-b2-2-q19",
            "extractGroup": "s1",
            "speaker": "Amira",
            "voice": "female_uk",
            "text": "For ages I treated podcasts like pure background noise while washing up, barely absorbing half the names mentioned. Last autumn I started preparing new history units for year-ten classes, so now I sit at my desk with a coffee, replay key interviews from museum curators, and jot down exact quotes and reading leads in a dedicated notebook."
          },
          {
            "qId": "d20261226-b2-2-q20",
            "extractGroup": "s2",
            "speaker": "Lucas",
            "voice": "male_au",
            "text": "My friends swear by cranking episodes up to one-point-five speed, yet rushed speech just makes me anxious. Instead, I noticed I was staring blankly at my laptop with chatter leaking into my ears, so I made a house rule: headphones stay in the drawer during work, and I only press play while folding laundry or walking the dog."
          },
          {
            "qId": "d20261226-b2-2-q21",
            "extractGroup": "s3",
            "speaker": "Brenda",
            "voice": "female_us",
            "text": "During long hospital commutes I used to devour ten-part investigative series every week. Honestly, I haven't paid for any premium documentary bundle, and I still stream on mobile data. These days I'm simply too wiped out to track twenty suspects across hours of audio, so I unsubscribed and went back to crisp eight-minute morning round-ups."
          },
          {
            "qId": "d20261226-b2-2-q22",
            "extractGroup": "s4",
            "speaker": "Omar",
            "voice": "male_uk",
            "text": "Keeping on top of market briefings and tech policy used to chew up my entire evening. I considered ditching half my feeds, although each analyst covers something slightly different. The trick that finally stuck was bumping the player dial up to one-point-four times normal pace—odd at first, though now ordinary voices sound almost sluggish."
          },
          {
            "qId": "d20261226-b2-2-q23",
            "extractGroup": "s5",
            "speaker": "Ingrid",
            "voice": "female_au",
            "text": "Don't get me wrong, I still love hearing an ordinary author chat passionately about a niche novel. What quietly faded from my queue were those glossy talk shows built purely around famous actors plugging their latest film. Halfway through the season I realised every star repeated the same rehearsed anecdote, so I cleared them all out."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-2-q19",
            "num": 19,
            "type": "matching",
            "skill": "main_idea",
            "prompt": "Speaker 1 — Amira (history teacher)",
            "answer": "H",
            "evidence": "jot down exact quotes and reading leads in a dedicated notebook.",
            "whyWrong": "Thói quen bật nền lúc rửa bát chỉ là cách nghe cũ; hiện tại Amira ghi chép phục vụ bài giảng.",
            "fixTip": "Tìm câu chuyển sang hiện tại ('so now I sit...') để chọn đúng sự thay đổi mới.",
            "vocabTags": [
              "background noise",
              "jot down",
              "reading leads"
            ]
          },
          {
            "id": "d20261226-b2-2-q20",
            "num": 20,
            "type": "matching",
            "skill": "distractor",
            "prompt": "Speaker 2 — Lucas (software developer)",
            "answer": "F",
            "evidence": "headphones stay in the drawer during work, and I only press play while folding laundry or walking the dog.",
            "whyWrong": "Đừng chọn A vì Lucas từ chối nghe tua nhanh 1.5x do thấy căng thẳng.",
            "fixTip": "Chú ý quy tắc tự đặt ('house rule') mô tả việc chỉ nghe lúc gấp quần áo hoặc dắt chó đi dạo.",
            "vocabTags": [
              "cranking episodes up",
              "house rule",
              "folding laundry"
            ]
          },
          {
            "id": "d20261226-b2-2-q21",
            "num": 21,
            "type": "matching",
            "skill": "negation",
            "prompt": "Speaker 3 — Brenda (hospital nurse)",
            "answer": "G",
            "evidence": "I unsubscribed and went back to crisp eight-minute morning round-ups.",
            "whyWrong": "Không chọn B hay C vì Brenda khẳng định không mua gói trả phí và vẫn nghe bằng dữ liệu di động.",
            "fixTip": "Nối cụm 'crisp eight-minute morning round-ups' với ý quay lại bản tin ngắn hàng ngày.",
            "vocabTags": [
              "devour",
              "wiped out",
              "morning round-ups"
            ]
          },
          {
            "id": "d20261226-b2-2-q22",
            "num": 22,
            "type": "matching",
            "skill": "paraphrase",
            "prompt": "Speaker 4 — Omar (finance analyst)",
            "answer": "A",
            "evidence": "bumping the player dial up to one-point-four times normal pace",
            "whyWrong": "Omar có nghĩ đến việc bỏ bớt kênh nhưng không làm; anh chỉ tăng tốc độ phát lên 1.4x.",
            "fixTip": "Nhận diện cách diễn đạt khác của 'faster playback speeds' qua cụm '1.4 times normal pace'.",
            "vocabTags": [
              "chew up",
              "normal pace",
              "sluggish"
            ]
          },
          {
            "id": "d20261226-b2-2-q23",
            "num": 23,
            "type": "matching",
            "skill": "inference",
            "prompt": "Speaker 5 — Ingrid (bookshop manager)",
            "answer": "D",
            "evidence": "What quietly faded from my queue were those glossy talk shows built purely around famous actors plugging their latest film.",
            "whyWrong": "Cô vẫn nghe tác giả bình thường nói về sách; nhóm bị xóa sạch chỉ là talk show dựa vào người nổi tiếng.",
            "fixTip": "Ghi nhớ động từ 'plugging' (quảng bá phim) và 'cleared them all out' để suy ra quyết định bỏ chương trình sao.",
            "vocabTags": [
              "glossy talk shows",
              "plugging",
              "rehearsed anecdote"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "mcq",
        "title": "Part 4: Long Interview — Economics of Audio Attention",
        "instructions": "You will hear an interview with media economist Dr Fiona Gallagher discussing the podcast industry and listener attention. For questions 24–30, choose the best answer (A, B or C).",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-b2-2-q24",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "Dr Gallagher, after headlines warned the podcast bubble had popped, are audiences actually deserting audio?"
          },
          {
            "qId": "d20261226-b2-2-q24",
            "speaker": "Dr Fiona Gallagher",
            "voice": "female_au",
            "text": "Not at all. Weekly listening hours actually held steady across most age groups. What ended was the speculative gold rush; the market simply matured from blind hype into smaller networks built on dependable, niche loyalty."
          },
          {
            "qId": "d20261226-b2-2-q25",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "Brands still pay a surprising premium for what marketers call host-read intimacy. Why does it outperform glossier radio jingles?"
          },
          {
            "qId": "d20261226-b2-2-q25",
            "speaker": "Dr Fiona Gallagher",
            "voice": "female_au",
            "text": "When a familiar voice reads a quick note about software they genuinely use, it sounds like a recommendation across a kitchen table rather than a polished commercial shouted from a billboard, so listeners tune in instead of automatically tuning out."
          },
          {
            "qId": "d20261226-b2-2-q26",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "There's a popular claim that multitasking listeners absorb complex statistics faster through audio than by reading an article. Does research back that up?"
          },
          {
            "qId": "d20261226-b2-2-q26",
            "speaker": "Dr Fiona Gallagher",
            "voice": "female_au",
            "text": "I'm afraid that's mostly wishful marketing. Controlled trials show people commuting or washing dishes don't retain dense numerical tables better than focused readers; where spoken audio truly excels is conveying emotional pacing and human nuance."
          },
          {
            "qId": "d20261226-b2-2-q27",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "With huge platforms tightening exclusive cheques, how do mid-sized independent shows actually pay their bills today?"
          },
          {
            "qId": "d20261226-b2-2-q27",
            "speaker": "Dr Fiona Gallagher",
            "voice": "female_au",
            "text": "Mass banner-style audio ads barely cover hosting costs unless you reach millions, and corporate buyouts have practically frozen. The sturdy lifeblood right now is direct community memberships paired with small live theatre events where fans meet hosts in person."
          },
          {
            "qId": "d20261226-b2-2-q28",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "Several apps now offer instant AI-generated voice summaries so users can 'listen' to a two-hour episode in three minutes. Clever time-saver?"
          },
          {
            "qId": "d20261226-b2-2-q28",
            "speaker": "Dr Fiona Gallagher",
            "voice": "female_au",
            "text": "Handy if you only need bullet points before a meeting, I suppose. My worry is that audiences start mistaking frictionless summaries for genuine cultural connection—when you strip away pauses, jokes, and hesitation, the whole human reason we love audio vanishes."
          },
          {
            "qId": "d20261226-b2-2-q29",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "You recently studied regional-language podcasts across rural Europe and Southeast Asia. What stood out most in those subscriber numbers?"
          },
          {
            "qId": "d20261226-b2-2-q29",
            "speaker": "Dr Fiona Gallagher",
            "voice": "female_au",
            "text": "The biggest takeaway wasn't total download volume—it was loyalty. Shows serving underserved local communities achieved nearly double the year-round retention of glossy global hits, because listeners felt genuinely reflected rather than talked at."
          },
          {
            "qId": "d20261226-b2-2-q30",
            "speaker": "Daniel",
            "voice": "male_us",
            "text": "What single piece of advice would you give a newcomer launching their first documentary feed this month?"
          },
          {
            "qId": "d20261226-b2-2-q30",
            "speaker": "Dr Fiona Gallagher",
            "voice": "female_au",
            "text": "Resist the urge to chase weekly ranking algorithms immediately. Forcing yourself onto an exhausting treadmill triggers burnout and erodes consistency right when your small audience is just beginning to trust your voice."
          }
        ],
        "questions": [
          {
            "id": "d20261226-b2-2-q24",
            "num": 24,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "How does Dr Gallagher characterise the current state of the podcast market?",
            "options": [
              "It has shrunk sharply because young listeners abandoned audio",
              "It has matured from speculative hype into loyal niche networks",
              "It relies mostly on government grants to keep channels online"
            ],
            "answer": 1,
            "evidence": "the market simply matured from blind hype into smaller networks built on dependable, niche loyalty.",
            "whyWrong": {
              "0": "Số giờ nghe hàng tuần thực tế vẫn ổn định ở hầu hết nhóm tuổi ('held steady').",
              "2": "Cô ấy không hề nhắc đến trợ cấp chính phủ trong phần mở đầu."
            },
            "fixTip": "Tóm tắt ý tương phản giữa 'speculative gold rush' (cơn sốt đầu cơ) và 'niche loyalty' (lòng trung thành thị trường ngách).",
            "vocabTags": [
              "bubble had popped",
              "gold rush",
              "niche loyalty"
            ]
          },
          {
            "id": "d20261226-b2-2-q25",
            "num": 25,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Dr Gallagher mean by comparing host-read ads to 'a recommendation across a kitchen table'?",
            "options": [
              "They sound like a personal tip rather than a scripted broadcast advert",
              "They are usually recorded while families prepare evening meals",
              "They work exclusively for companies selling kitchen appliances"
            ],
            "answer": 0,
            "evidence": "it sounds like a recommendation across a kitchen table rather than a polished commercial shouted from a billboard",
            "whyWrong": {
              "1": "Đây chỉ là phép ẩn dụ về sự gần gũi chứ không nói đến địa điểm thu âm.",
              "2": "Ví dụ được nhắc tới thực tế là phần mềm ('software they genuinely use'), không phải đồ bếp."
            },
            "fixTip": "Phân tích ẩn dụ 'across a kitchen table' đối lập với 'billboard' để hiểu sắc thái thân mật cá nhân.",
            "vocabTags": [
              "host-read intimacy",
              "polished commercial",
              "tuning out"
            ]
          },
          {
            "id": "d20261226-b2-2-q26",
            "num": 26,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which claim about audio learning does Dr Gallagher reject?",
            "options": [
              "Spoken voices convey emotional pacing effectively",
              "Multitaskers remember complex statistics better via audio than reading",
              "Controlled studies can measure recall during household tasks"
            ],
            "answer": 1,
            "evidence": "Controlled trials show people commuting or washing dishes don't retain dense numerical tables better than focused readers",
            "whyWrong": {
              "0": "Ngược lại, cô xác nhận điểm mạnh thực sự của âm thanh nằm ở nhịp cảm xúc và sắc thái con người.",
              "2": "Cô dựa chính vào các thử nghiệm đối chứng để bác bỏ lời quảng cáo thiếu căn cứ."
            },
            "fixTip": "Chú ý phủ định 'don't retain dense numerical tables better than' để chọn đúng luận điểm bị bác bỏ.",
            "vocabTags": [
              "wishful marketing",
              "dense numerical tables",
              "emotional pacing"
            ]
          },
          {
            "id": "d20261226-b2-2-q27",
            "num": 27,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What currently provides the most dependable income for mid-sized independent podcasts?",
            "options": [
              "Mass automated banner-style audio adverts",
              "Exclusive buyouts from global tech giants",
              "Direct memberships combined with small live events"
            ],
            "answer": 2,
            "evidence": "The sturdy lifeblood right now is direct community memberships paired with small live theatre events",
            "whyWrong": {
              "0": "Quảng cáo đại trà khó bù nổi phí lưu trữ nếu không đạt hàng triệu lượt nghe.",
              "1": "Các thương vụ mua lại từ tập đoàn lớn hiện gần như đóng băng."
            },
            "fixTip": "Tìm cụm hình ảnh 'sturdy lifeblood right now' để xác định nguồn thu trụ cột hiện hành.",
            "vocabTags": [
              "buyouts",
              "lifeblood",
              "memberships"
            ]
          },
          {
            "id": "d20261226-b2-2-q28",
            "num": 28,
            "type": "mcq",
            "skill": "inference",
            "prompt": "How does Dr Gallagher react to apps offering three-minute AI voice summaries?",
            "options": [
              "She welcomes them as a superior replacement for documentary pauses",
              "She fears they strip out the human warmth that makes audio valuable",
              "She expects them to double membership revenue for independent hosts"
            ],
            "answer": 1,
            "evidence": "when you strip away pauses, jokes, and hesitation, the whole human reason we love audio vanishes.",
            "whyWrong": {
              "0": "Cô chỉ thấy tiện nếu cần gạch đầu dòng trước cuộc họp, không coi chúng thay thế tốt cho nhịp nghỉ tự nhiên.",
              "2": "Đoạn trả lời không nhắc tới lợi ích doanh thu hội viên từ bản tóm tắt AI."
            },
            "fixTip": "Chú ý cảnh báo 'My worry is...' và cụm 'human reason we love audio vanishes' để nắm thái độ lo ngại.",
            "vocabTags": [
              "frictionless summaries",
              "strip away",
              "hesitation"
            ]
          },
          {
            "id": "d20261226-b2-2-q29",
            "num": 29,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What key lesson emerged from Dr Gallagher's study of regional-language podcasts?",
            "options": [
              "Global hit formats always outperform smaller cultural feeds",
              "Serving underserved communities generates stronger long-term loyalty",
              "Listeners prefer translated global news over local voices"
            ],
            "answer": 1,
            "evidence": "Shows serving underserved local communities achieved nearly double the year-round retention of glossy global hits",
            "whyWrong": {
              "0": "Số liệu nghiên cứu cho thấy điều ngược lại về tỷ lệ giữ chân quanh năm.",
              "2": "Người nghe gắn bó chính vì cảm thấy cộng đồng địa phương của họ được phản ánh chân thực."
            },
            "fixTip": "Bắt cụm 'The biggest takeaway wasn't...' để xác định kết luận cốt lõi của khảo sát.",
            "vocabTags": [
              "underserved communities",
              "retention",
              "talked at"
            ]
          },
          {
            "id": "d20261226-b2-2-q30",
            "num": 30,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why does Dr Gallagher advise newcomers against chasing weekly ranking algorithms immediately?",
            "options": [
              "It risks burning them out before listener trust takes root",
              "Algorithms block any show using fewer than two hosts",
              "Weekly schedules automatically violate hosting contracts"
            ],
            "answer": 0,
            "evidence": "Forcing yourself onto an exhausting treadmill triggers burnout and erodes consistency right when your small audience is just beginning to trust your voice.",
            "whyWrong": {
              "1": "Cô không đề cập quy định thuật toán cấm chương trình một người dẫn.",
              "2": "Đoạn cuối không nói lịch hàng tuần vi phạm hợp đồng lưu trữ."
            },
            "fixTip": "Chú ý lời khuyên trực tiếp 'Resist the urge to...' và hệ quả kép 'triggers burnout and erodes consistency'.",
            "vocabTags": [
              "ranking algorithms",
              "treadmill",
              "consistency"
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
    "durationMin": 40,
    "title": "Acoustic Ecology & Quiet Urban Design",
    "topic": "Science & Cities",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Three Extracts: Acoustic Choices in Public Spaces",
        "instructions": "You will hear three different extracts about managing sound in urban and public environments. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "extractGroup": "e1",
            "qId": "d20261226-c1-1-q1",
            "speaker": "Claire Bennett",
            "voice": "female_uk",
            "text": "When we commissioned the polycarbonate noise barrier along the east edge of Mercer Pocket Park, residents applauded how quickly the raw hiss of traffic dropped. Six months later, though, evening footfall is still half what the landscape team projected, and the complaints inbox is oddly busy."
          },
          {
            "extractGroup": "e1",
            "qId": "d20261226-c1-1-q1",
            "speaker": "Marcus Hall",
            "voice": "male_us",
            "text": "That's the classic fallacy of chasing silence on a spreadsheet. A transparent wall cuts tyre roar, sure, yet it also flattens the acoustic horizon so people feel trapped inside a fishbowl with every stray cough echoing back at them. What restores a park isn't absolute quiet, it's introducing textured masking sounds—shallow rills, gravel paths, rustling canopies—that keep private conversations naturally obscured."
          },
          {
            "extractGroup": "e1",
            "qId": "d20261226-c1-1-q2",
            "speaker": "Claire Bennett",
            "voice": "female_uk",
            "text": "So you're proposing we dismantle the barrier before the council budget review? I doubt the ward chair would stomach writing off an entire capital line item inside a single financial year."
          },
          {
            "extractGroup": "e1",
            "qId": "d20261226-c1-1-q2",
            "speaker": "Marcus Hall",
            "voice": "male_us",
            "text": "Not at all—tearing it down would be wasteful and would simply invite the bus acceleration noise straight back in. Leave the frame standing, climb evergreen ivy up the inner face to break up the harsh reflections, and sink a low timber water trough near the north bench so the ear has somewhere softer to settle."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c1-1-q3",
            "speaker": "Dr. Hannah Reid",
            "voice": "female_au",
            "text": "The port authority keeps quoting the drop in engine decibels after swapping three diesel commuter ferries to hybrid hulls. On the hydrophone rig beneath the eastern jetty, broadband noise only fell by four decibels during peak morning crossings, not the nine decibels touted in the press summary."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c1-1-q3",
            "speaker": "David Osei",
            "voice": "male_uk",
            "text": "Wait—was the nine-decibel figure measured inside the passenger cabin rather than underwater? Because propeller cavitation produces most of the low-frequency thrum that disrupts foraging dolphins, and switching the drive train alone doesn't reshape the blades."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c1-1-q4",
            "speaker": "Dr. Hannah Reid",
            "voice": "female_au",
            "text": "Exactly, cabin readings look terrific to commuters, yet cavitation still hammers the shipping channel between six and nine every weekday morning. If operators simply trimmed cruising speed by two knots through the narrows, the acoustic footprint would contract immediately without another dockside refit."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c1-1-q4",
            "speaker": "David Osei",
            "voice": "male_uk",
            "text": "Easier said than done when the timetable leaves barely ninety seconds of turnaround slack at the terminal. Still, publishing the real underwater baseline might persuade scheduling managers that punctual arrivals aren't the only metric worth defending."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c1-1-q5",
            "speaker": "Tomas Alvarez",
            "voice": "male_us",
            "text": "Before our acoustic refurbishment of the cardiac step-down ward, everyone assumed rolling trolleys and corridor chatter were the chief sleep disruptors. When we finally ran seventy-two hours of calibrated logging, those barely registered beside repetitive infusion-pump chimes and slamming utility doors."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c1-1-q5",
            "speaker": "Dr. Mei Lin",
            "voice": "female_au",
            "text": "The slamming doors are easy enough to tame with soft-close hinges, though nursing teams push back whenever anyone suggests muting clinical alerts—and rightly so. Nobody wants a genuine deterioration missed just to boost a satisfaction score."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c1-1-q6",
            "speaker": "Tomas Alvarez",
            "voice": "male_us",
            "text": "Quite. That's why we re-engineered alarm routing rather than turning volume down: routine reminder tones now vibrate softly on assigned staff wristlets, reserving audible bedside chimes strictly for urgent physiological thresholds."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c1-1-q6",
            "speaker": "Dr. Mei Lin",
            "voice": "female_au",
            "text": "And once the constant false-positive drone disappeared, patients actually slept in longer unbroken stretches, while nurses said they reacted faster to the handful of alerts that genuinely demanded intervention."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-1-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — Two urban planners discussing a pocket-park acoustic screen",
            "skill": "main_idea",
            "prompt": "What central flaw does Marcus identify in the pocket park's original noise-reduction plan?",
            "options": [
              "It underestimated the speed of evening bus traffic along the east perimeter.",
              "It prioritised lowering decibels over creating a comfortable layer of background sound.",
              "It selected an opaque panel material that cut visitors off visually from the street."
            ],
            "answer": 1,
            "evidence": "What restores a park isn't absolute quiet, it's introducing textured masking sounds",
            "whyWrong": {
              "0": "Không có chi tiết nào nói dự án tính sai tốc độ xe buýt buổi tối; xe buýt chỉ được nhắc khi bàn việc có nên tháo vách chắn hay không.",
              "2": "Vách chắn được mô tả là trong suốt ('transparent wall'), không phải vật liệu đục gây khuất tầm nhìn."
            },
            "fixTip": "Nghe cấu trúc đối lập 'isn't absolute quiet, it's...' để nắm ngay luận điểm chính của người nói.",
            "vocabTags": [
              "acoustic horizon",
              "masking sounds",
              "pocket park"
            ]
          },
          {
            "id": "d20261226-c1-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "negation",
            "prompt": "How does Marcus respond to the suggestion of removing the polycarbonate barrier?",
            "options": [
              "He proposes relocating it along the north bench after the budget review.",
              "He argues it should be replaced immediately with a masonry acoustic wall.",
              "He rejects demolishing it and advocates modifying its inner surface instead."
            ],
            "answer": 2,
            "evidence": "tearing it down would be wasteful and would simply invite the bus acceleration noise straight back in",
            "whyWrong": {
              "0": "Khu vực ghế băng phía bắc là nơi đặt máng nước bằng gỗ, không phải nơi di dời vách chắn.",
              "1": "Marcus không hề đề xuất xây tường gạch mới; anh khuyên giữ lại khung vách cũ và trồng dây leo."
            },
            "fixTip": "Bắt cụm phủ định mạnh 'Not at all—tearing it down would be wasteful' để loại nhanh các phương án thay thế hoặc tháo dỡ.",
            "vocabTags": [
              "polycarbonate barrier",
              "evergreen ivy",
              "capital line item"
            ]
          },
          {
            "id": "d20261226-c1-1-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — A marine bioacoustician and a harbour engineer on ferry noise",
            "skill": "detail_num",
            "prompt": "By how much did the hybrid ferries reduce measured underwater broadband noise during peak hours?",
            "options": [
              "Four decibels.",
              "Nine decibels.",
              "Six decibels."
            ],
            "answer": 0,
            "evidence": "broadband noise only fell by four decibels during peak morning crossings, not the nine decibels touted",
            "whyWrong": {
              "1": "Chín decibel là con số trong thông cáo báo chí (có thể đo trong khoang khách), không phải kết quả đo dưới nước.",
              "2": "Số sáu chỉ khung giờ cao điểm buổi sáng từ sáu đến chín giờ, không phải mức giảm độ ồn."
            },
            "fixTip": "Cẩn thận bẫy số được trích dẫn đối lập ('only fell by X, not the Y touted'). Luôn ghi nhớ đơn vị và vị trí đo.",
            "vocabTags": [
              "hydrophone rig",
              "broadband noise",
              "cavitation"
            ]
          },
          {
            "id": "d20261226-c1-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does David imply about the prospect of lowering ferry speeds through the narrows?",
            "options": [
              "Passenger safety regulations prohibit travelling slower in busy channels.",
              "Tight scheduling buffers make operators reluctant to adopt it despite its benefits.",
              "Unionised ferry crews would oppose publishing any underwater acoustic data."
            ],
            "answer": 1,
            "evidence": "Easier said than done when the timetable leaves barely ninety seconds of turnaround slack at the terminal",
            "whyWrong": {
              "0": "David không nhắc tới quy định an toàn cấm chạy chậm hơn.",
              "2": "Không hề đề cập đến công đoàn thủy thủ phản đối công bố dữ liệu âm thanh dưới nước."
            },
            "fixTip": "Thành ngữ 'Easier said than done' báo hiệu rào cản thực tế; đọc tiếp vế sau để suy ra nguyên nhân là lịch trình quá sít sao.",
            "vocabTags": [
              "turnaround slack",
              "acoustic footprint",
              "cruising speed"
            ]
          },
          {
            "id": "d20261226-c1-1-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — Two hospital architects reviewing ward soundscapes",
            "skill": "distractor",
            "prompt": "Before acoustic logging began, what had staff mistakenly blamed most for disturbing patients' sleep?",
            "options": [
              "Routine chimes emitted by bedside infusion pumps.",
              "Utility doors closing abruptly along the night corridor.",
              "Conversations in hallways and the movement of wheeled carts."
            ],
            "answer": 2,
            "evidence": "everyone assumed rolling trolleys and corridor chatter were the chief sleep disruptors",
            "whyWrong": {
              "0": "Chuông máy truyền dịch chính là nguyên nhân thực sự được thiết bị đo phát hiện sau đó, không phải giả định ban đầu.",
              "1": "Cửa phòng tiện ích đóng sập cũng là nguyên nhân thực tế ghi nhận qua đo đạc 72 giờ."
            },
            "fixTip": "Phân biệt rõ 'everyone assumed' (giả định sai trước đó) với dữ liệu đo đạc thực tế được đưa ra ở câu sau.",
            "vocabTags": [
              "rolling trolleys",
              "calibrated logging",
              "sleep disruptors"
            ]
          },
          {
            "id": "d20261226-c1-1-q6",
            "num": 6,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How did the refurbishment solve the problem of intrusive clinical alarms?",
            "options": [
              "It shifted non-urgent notifications to silent wearable devices for nurses.",
              "It lowered speaker output across every monitor during overnight shifts.",
              "It eliminated automated patient alerts in favour of manual hourly rounds."
            ],
            "answer": 0,
            "evidence": "routine reminder tones now vibrate softly on assigned staff wristlets, reserving audible bedside chimes strictly for urgent",
            "whyWrong": {
              "1": "Tomas nói rõ nhóm thiết kế không hề hạ âm lượng chung ('rather than turning volume down').",
              "2": "Các cảnh báo không bị bãi bỏ; tình huống khẩn cấp vẫn phát chuông cạnh giường bình thường."
            },
            "fixTip": "Ghép cụm paraphrase: 'non-urgent notifications' ↔ 'routine reminder tones' và 'silent wearable devices' ↔ 'vibrate softly on assigned staff wristlets'.",
            "vocabTags": [
              "alarm routing",
              "false-positive drone",
              "wearable wristlets"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Academic Lecture: Mapping Urban Quiet Zones",
        "instructions": "You will hear an urban acoustics researcher giving a lecture on quiet-zone design in European cities. For questions 7–14, complete the sentences with a word or short phrase.",
        "formTitle": "Urban Soundscape Mapping & Quiet-Zone Design — Lecture Notes",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-c1-1-q7",
            "speaker": "Dr. Fiona Gallagher",
            "voice": "female_uk",
            "text": "Good evening. Most municipal noise directives still chase a single daytime ceiling—typically fifty-five decibels measured along arterial facades. Yet our longitudinal study across nine mid-sized cities shows that restorative calm correlates far better with keeping night-time courtyard levels below thirty-eight decibels, even when streetfronts remain lively."
          },
          {
            "qId": "d20261226-c1-1-q8",
            "speaker": "Dr. Fiona Gallagher",
            "voice": "female_uk",
            "text": "When we talk about physical street treatments, residents often picture tall concrete barriers flanking dual carriageways. In practice, resurfacing lanes with porous asphalt cuts tyre-pavement friction dramatically, especially above fifty kilometres an hour, without severing neighbourhoods visually."
          },
          {
            "qId": "d20261226-c1-1-q9",
            "speaker": "Dr. Fiona Gallagher",
            "voice": "female_uk",
            "text": "One surprising audit came from a railway-adjacent district where councillors had spent months blaming freight locomotives for residents' insomnia. Our spectral breakdown revealed that late-night waste collection trucks actually accounted for more sharp awakening spikes than passing cargo trains."
          },
          {
            "qId": "d20261226-c1-1-q10",
            "speaker": "Dr. Fiona Gallagher",
            "voice": "female_uk",
            "text": "That distinction matters because policy-makers frequently reach for punitive bans first. Effective quiet-zone schemes do not depend on total silence inside residential blocks; instead, they regulate abrupt tonal surges, erratic horns, and low-frequency idling engines that trigger involuntary vigilance."
          },
          {
            "qId": "d20261226-c1-1-q11",
            "speaker": "Dr. Fiona Gallagher",
            "voice": "female_uk",
            "text": "During our pilot in Utrecht's courtyard network, retrofitting shaded facades with vertical planting bays and repositioning rooftop chillers trimmed perceived annoyance scores by forty-two percent within a single summer—well above the twenty-eight percent drop our acoustic model had conservatively projected."
          },
          {
            "qId": "d20261226-c1-1-q12",
            "speaker": "Dr. Fiona Gallagher",
            "voice": "female_uk",
            "text": "Why do people respond so powerfully to small acoustic shifts? Environmental psychologists describe a mechanism called auditory fatigue: when the brain must continuously filter unpredictable mechanical din, working memory degrades and conversational patience wears thin long before anyone notices measurable hearing loss."
          },
          {
            "qId": "d20261226-c1-1-q13",
            "speaker": "Dr. Fiona Gallagher",
            "voice": "female_uk",
            "text": "Capturing those shifting rhythms required far denser monitoring than legacy roof stations provide. Our field engineers deployed two hundred and sixty solar-powered kerbside sensors across school zones, tram bends, and riverside promenades, refreshing median spectra every five minutes."
          },
          {
            "qId": "d20261226-c1-1-q14",
            "speaker": "Dr. Fiona Gallagher",
            "voice": "female_uk",
            "text": "Finally, if you remember only one design finding, let it be this: stepped timber pergolas lined with moss outperformed smooth glass canopies in every courtyard trial. Glass looks sleek in architectural renderings, yet only irregular organic geometry scatters mid-frequency chatter before it ricochets up into bedroom windows."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-1-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Research suggests night-time noise inside residential courtyards should stay under ______ decibels to feel restorative.",
            "hint": "Số (vd: 40)",
            "answer": "38",
            "accept": [
              "38",
              "thirty-eight",
              "thirty eight"
            ],
            "evidence": "keeping night-time courtyard levels below thirty-eight decibels",
            "whyWrong": "Số 55 là ngưỡng ban ngày theo quy định chung ở mặt tiền đường lớn, không phải ngưỡng ban đêm trong sân nội khu.",
            "fixTip": "Nghe kỹ mốc thời gian 'night-time courtyard levels' để tránh điền nhầm con số ban ngày xuất hiện ngay trước đó.",
            "vocabTags": [
              "arterial facades",
              "courtyard levels",
              "decibels"
            ]
          },
          {
            "id": "d20261226-c1-1-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Dr. Gallagher favours paving roads with ______ to reduce tyre noise without dividing communities.",
            "hint": "2 từ (loại vật liệu mặt đường)",
            "answer": "porous asphalt",
            "accept": [
              "porous asphalt"
            ],
            "evidence": "resurfacing lanes with porous asphalt cuts tyre-pavement friction dramatically",
            "whyWrong": "Rào chắn bê tông cao ('tall concrete barriers') bị nêu như ví dụ cản trở tầm nhìn, không phải giải pháp được ưu tiên.",
            "fixTip": "Liên kết cụm 'paving roads with' với cách nói học thuật 'resurfacing lanes with' để bắt đúng tên vật liệu.",
            "vocabTags": [
              "porous asphalt",
              "tyre-pavement friction",
              "concrete barriers"
            ]
          },
          {
            "id": "d20261226-c1-1-q9",
            "num": 9,
            "type": "gap",
            "skill": "distractor",
            "prompt": "In the district beside the railway, ______ caused more overnight awakenings than freight trains.",
            "hint": "Cụm danh từ (loại xe)",
            "answer": "waste collection trucks",
            "accept": [
              "waste collection trucks",
              "late-night waste collection trucks",
              "rubbish trucks",
              "garbage trucks"
            ],
            "evidence": "late-night waste collection trucks actually accounted for more sharp awakening spikes than passing cargo trains",
            "whyWrong": "Đầu máy tàu hàng ('freight locomotives') chỉ là thủ phạm bị nghi ngờ ban đầu, không phải tác nhân gây thức giấc nhiều nhất theo dữ liệu.",
            "fixTip": "Chú ý từ 'actually' báo hiệu kết quả phân tích đảo ngược nhận định phổ biến của hội đồng địa phương.",
            "vocabTags": [
              "spectral breakdown",
              "awakening spikes",
              "waste collection trucks"
            ]
          },
          {
            "id": "d20261226-c1-1-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "Successful quiet-zone policies do not rely on enforcing ______ across residential interiors.",
            "hint": "2 từ",
            "answer": "total silence",
            "accept": [
              "total silence",
              "complete silence",
              "absolute silence"
            ],
            "evidence": "Effective quiet-zone schemes do not depend on total silence inside residential blocks",
            "whyWrong": "Các tiếng đột biến, còi xe và động cơ nổ cầm chừng là thứ ĐƯỢC kiểm soát, không phải yếu tố mà câu phủ định nhắc tới.",
            "fixTip": "Nghe cấu trúc phủ định 'do not depend on' để điền đúng cụm danh từ đi sau chứ không phải giải pháp thay thế sau chữ 'instead'.",
            "vocabTags": [
              "total silence",
              "tonal surges",
              "involuntary vigilance"
            ]
          },
          {
            "id": "d20261226-c1-1-q11",
            "num": 11,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "After the Utrecht courtyard retrofit, residents' reported annoyance fell by ______ percent.",
            "hint": "Số phần trăm (vd: 30)",
            "answer": "42",
            "accept": [
              "42",
              "forty-two",
              "forty two",
              "42%"
            ],
            "evidence": "trimmed perceived annoyance scores by forty-two percent within a single summer",
            "whyWrong": "Số 28% chỉ là mức dự báo thận trọng ban đầu của mô hình âm thanh, không phải kết quả thực tế đo được.",
            "fixTip": "Trong bài điền số C1, con số thật thường đặt cạnh con số dự kiến ('well above the twenty-eight percent drop...').",
            "vocabTags": [
              "perceived annoyance",
              "vertical planting",
              "acoustic model"
            ]
          },
          {
            "id": "d20261226-c1-1-q12",
            "num": 12,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Continuous mental strain from filtering erratic urban noise is termed ______ by psychologists.",
            "hint": "2 từ (thuật ngữ tâm lý)",
            "answer": "auditory fatigue",
            "accept": [
              "auditory fatigue"
            ],
            "evidence": "Environmental psychologists describe a mechanism called auditory fatigue",
            "whyWrong": "Mất thính lực ('hearing loss') chỉ là thứ được đem ra so sánh xảy ra muộn hơn, không phải tên cơ chế quá tải tinh thần.",
            "fixTip": "Tìm tín hiệu định nghĩa 'describe a mechanism called...' để tóm gọn thuật ngữ chuyên ngành chính xác hai từ.",
            "vocabTags": [
              "auditory fatigue",
              "working memory",
              "mechanical din"
            ]
          },
          {
            "id": "d20261226-c1-1-q13",
            "num": 13,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The research team installed ______ solar-powered kerbside sensors across the study sites.",
            "hint": "Số nguyên",
            "answer": "260",
            "accept": [
              "260",
              "two hundred and sixty",
              "two hundred sixty"
            ],
            "evidence": "deployed two hundred and sixty solar-powered kerbside sensors across school zones",
            "whyWrong": "Con số 5 phút chỉ tần suất cập nhật phổ âm trung bình, không phải tổng số cảm biến được lắp đặt.",
            "fixTip": "Phân biệt rõ số lượng thiết bị ('two hundred and sixty') với chu kỳ cập nhật dữ liệu ('every five minutes').",
            "vocabTags": [
              "kerbside sensors",
              "median spectra",
              "monitoring"
            ]
          },
          {
            "id": "d20261226-c1-1-q14",
            "num": 14,
            "type": "gap",
            "skill": "distractor",
            "prompt": "In courtyard trials, ______ lined with moss beat glass canopies at scattering conversation noise.",
            "hint": "Cụm danh từ (cấu trúc gỗ)",
            "answer": "stepped timber pergolas",
            "accept": [
              "stepped timber pergolas",
              "timber pergolas"
            ],
            "evidence": "stepped timber pergolas lined with moss outperformed smooth glass canopies in every courtyard trial",
            "whyWrong": "Mái che kính ('smooth glass canopies') tuy trông đẹp trên bản vẽ nhưng lại bị đánh bại trong mọi thử nghiệm thực tế.",
            "fixTip": "Cẩn thận bẫy thẩm mỹ ở câu tiếp theo; ghi chú cụm chủ ngữ đứng trước động từ 'outperformed'.",
            "vocabTags": [
              "timber pergolas",
              "glass canopies",
              "mid-frequency chatter"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — In-Depth Interview: Listening to Future Cities",
        "instructions": "You will hear an interview with Professor Nadia Farah, an acoustic ecologist advising municipal transport planners. For questions 15–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-c1-1-q15",
            "speaker": "Daniel Brooks",
            "voice": "male_uk",
            "text": "Welcome back. Professor Nadia Farah has spent two decades arguing that urban sound should be treated as shared civic infrastructure rather than a nuisance dealt with after buildings go up. Nadia, why do you think city halls routinely leave acoustics to the final week of planning?"
          },
          {
            "qId": "d20261226-c1-1-q15",
            "speaker": "Prof. Nadia Farah",
            "voice": "female_us",
            "text": "Partly habit, and partly because noise maps are framed purely around compliance lawsuits rather than human flourishing. When an authority only asks whether a junction stays inside a statutory cap, engineers treat sound as an unwelcome by-product to bury in an appendix—never as a spatial quality alongside daylight, shade, or pedestrian dignity."
          },
          {
            "qId": "d20261226-c1-1-q16",
            "speaker": "Daniel Brooks",
            "voice": "male_uk",
            "text": "Yet residents often say they want vibrancy—café terraces, buskers, lively squares. Surely prescribing acoustic rules risks turning diverse neighbourhoods into sterile museums?"
          },
          {
            "qId": "d20261226-c1-1-q16",
            "speaker": "Prof. Nadia Farah",
            "voice": "female_us",
            "text": "That anxiety usually surfaces when people conflate acoustic ecology with curfew enforcement. Nobody studying restorative soundscapes wants street musicians evicted. We're distinguishing voluntary social warmth from relentless mechanical imposition—a distinction planners grasp instantly the moment we talk about light pollution rather than banning lamps altogether."
          },
          {
            "qId": "d20261226-c1-1-q17",
            "speaker": "Daniel Brooks",
            "voice": "male_uk",
            "text": "Electric buses and scooters are often billed as the silver bullet for downtown roar. Your recent field report sounded noticeably cooler about that promise."
          },
          {
            "qId": "d20261226-c1-1-q17",
            "speaker": "Prof. Nadia Farah",
            "voice": "female_us",
            "text": "Don't get me wrong—I welcome electrification for cleaner air and quieter stops at traffic lights. What it won't magically erase is rolling tyre noise once speeds climb past thirty-five kilometres an hour, nor does swapping tailpipes slow delivery vans rattling over cracked manhole covers."
          },
          {
            "qId": "d20261226-c1-1-q18",
            "speaker": "Daniel Brooks",
            "voice": "male_uk",
            "text": "You've also piloted community 'sound walks' during consultation meetings. Aren't those rather subjective compared with calibrated decibel charts?"
          },
          {
            "qId": "d20261226-c1-1-q18",
            "speaker": "Prof. Nadia Farah",
            "voice": "female_us",
            "text": "Subjectivity isn't the enemy—unexamined blind spots are. A sound meter can't tell whether a low hum triggers dread because it belongs to an overnight generator beneath a nursery window, or reassurance because it's the distant tram carrying neighbours home. Walking the block with residents surfaces meanings that averaged numbers obliterate."
          },
          {
            "qId": "d20261226-c1-1-q19",
            "speaker": "Daniel Brooks",
            "voice": "male_uk",
            "text": "Developers counter that acoustic glazing and double facades add costs that squeeze affordable housing margins. Who ends up footing the bill in your model?"
          },
          {
            "qId": "d20261226-c1-1-q19",
            "speaker": "Prof. Nadia Farah",
            "voice": "female_us",
            "text": "It only feels ruinous when acoustics arrives as a bolt-on repair after massing is locked. Orienting bedrooms toward sheltered courtyards and placing stairwells along traffic corridors costs next to nothing at sketch stage. Subsidising expensive triple-glazed windows while letting trucks barrel through residential lanes treats the symptom while shielding the culprit."
          },
          {
            "qId": "d20261226-c1-1-q20",
            "speaker": "Daniel Brooks",
            "voice": "male_uk",
            "text": "Looking ten years ahead, what single metric would convince you that municipal thinking had genuinely turned a corner?"
          },
          {
            "qId": "d20261226-c1-1-q20",
            "speaker": "Prof. Nadia Farah",
            "voice": "female_us",
            "text": "Stop celebrating flagship quiet parks fenced off for well-off boroughs. When a housing estate next to an interchange automatically guarantees openable bedroom windows without traffic roaring in—without residents forming a campaign committee—then we'll know sound equity has finally moved from seminar jargon into routine governance."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-1-q15",
            "num": 15,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "According to Professor Farah, why do city authorities neglect acoustics until late in the planning process?",
            "options": [
              "Acoustic consultants lack standardised tools for mapping outdoor streets.",
              "Residents rarely complain about urban noise until construction is finished.",
              "Officials view sound narrowly as a legal compliance issue rather than a design asset.",
              "Municipal budgets forbid spending money on outdoor landscaping measures."
            ],
            "answer": 2,
            "evidence": "noise maps are framed purely around compliance lawsuits rather than human flourishing",
            "whyWrong": {
              "0": "Nadia không nói thiếu công cụ chuẩn; vấn đề nằm ở cách chính quyền đóng khung bản đồ tiếng ồn.",
              "1": "Cô không đổ lỗi cho việc cư dân ít phàn nàn trước khi xây dựng xong.",
              "3": "Không có quy định ngân sách nào cấm chi cho cảnh quan ngoài trời."
            },
            "fixTip": "Tìm cặp đối lập 'framed purely around X rather than Y' để tóm gọn góc nhìn thể chế mà diễn giả phê phán.",
            "vocabTags": [
              "compliance lawsuits",
              "statutory cap",
              "civic infrastructure"
            ]
          },
          {
            "id": "d20261226-c1-1-q16",
            "num": 16,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why does Professor Farah draw an analogy with light pollution?",
            "options": [
              "To show that regulating intrusive noise need not mean banning welcome public life.",
              "To argue that cities should fund LED street lighting before acoustic studies.",
              "To suggest evening cafés generate more complaints than overnight traffic.",
              "To warn that acoustic bylaws are harder to draft than lighting ordinances."
            ],
            "answer": 0,
            "evidence": "distinguishing voluntary social warmth from relentless mechanical imposition—a distinction planners grasp instantly the moment we talk about light pollution",
            "whyWrong": {
              "1": "Cô không hề đề nghị ưu tiên tài trợ đèn LED trước nghiên cứu âm thanh.",
              "2": "Cô nhấn mạnh không muốn đuổi nghệ sĩ đường phố hay dẹp không khí sinh động của quán cà phê.",
              "3": "Phép so sánh được dùng vì nhà quy hoạch HIỂU NGAY lập tức, không phải để cảnh báo sự khó soạn thảo."
            },
            "fixTip": "Trong câu hỏi về phép ẩn dụ/so sánh, xác định ý ngay trước dấu gạch ngang vì nó giải thích trực tiếp mục đích ví von.",
            "vocabTags": [
              "light pollution",
              "curfew enforcement",
              "mechanical imposition"
            ]
          },
          {
            "id": "d20261226-c1-1-q17",
            "num": 17,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What reservation does Professor Farah express about switching to electric buses and scooters?",
            "options": [
              "They emit high-pitched warning tones that disturb older pedestrians.",
              "Their battery charging depots are frequently built inside public parks.",
              "They fail to lower noise even when idling stationary at traffic intersections.",
              "They cannot eliminate tyre-road friction at speed or rattling from worn street surfaces."
            ],
            "answer": 3,
            "evidence": "What it won't magically erase is rolling tyre noise once speeds climb past thirty-five kilometres an hour",
            "whyWrong": {
              "0": "Không có chi tiết nào đề cập tiếng cảnh báo chói tai đối với người cao tuổi.",
              "1": "Vị trí trạm sạc pin không được nhắc tới trong cuộc phỏng vấn.",
              "2": "Cô thừa nhận xe điện thực sự giúp các điểm dừng đèn đỏ yên tĩnh hơn ('quieter stops at traffic lights')."
            },
            "fixTip": "Chú ý động từ phủ định 'won't magically erase' đi sau lời nhượng bộ 'Don't get me wrong' để tách rõ giới hạn công nghệ.",
            "vocabTags": [
              "rolling tyre noise",
              "electrification",
              "manhole covers"
            ]
          },
          {
            "id": "d20261226-c1-1-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What unique value do community 'sound walks' provide beyond decibel readings?",
            "options": [
              "They offer cheaper alternatives to purchasing certified acoustic hardware.",
              "They capture residents' emotional associations with particular urban noises.",
              "They produce legally binding maps accepted immediately in planning courts.",
              "They discourage landlords from disputing municipal noise enforcement notices."
            ],
            "answer": 1,
            "evidence": "Walking the block with residents surfaces meanings that averaged numbers obliterate",
            "whyWrong": {
              "0": "Giá mua máy đo âm thanh không được đem ra so sánh với hoạt động đi bộ khảo sát.",
              "2": "Không hề khẳng định khảo sát cộng đồng có hiệu lực pháp lý ràng buộc tại tòa.",
              "3": "Mục tiêu là thấu hiểu cảm nhận người dân, không phải răn đe chủ nhà tranh chấp."
            },
            "fixTip": "Liên kết 'emotional associations' với ví dụ tương phản giữa nỗi lo ('triggers dread') và cảm giác yên tâm ('reassurance') trong đoạn nói.",
            "vocabTags": [
              "sound walks",
              "averaged numbers",
              "blind spots"
            ]
          },
          {
            "id": "d20261226-c1-1-q19",
            "num": 19,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "How does Professor Farah react to developers' claim that quiet design makes housing unaffordable?",
            "options": [
              "She agrees triple-glazed facades should receive universal government grants.",
              "She insists developers must absorb full acoustic retrofit fees after completion.",
              "She recommends prioritising luxury towers so profits subsidise public estates.",
              "She notes thoughtful early room layout costs very little compared with late repairs."
            ],
            "answer": 3,
            "evidence": "Orienting bedrooms toward sheltered courtyards and placing stairwells along traffic corridors costs next to nothing at sketch stage",
            "whyWrong": {
              "0": "Cô phê phán việc trợ giá kính ba lớp khi vẫn để xe tải chạy rầm rầm qua khu dân cư.",
              "1": "Cô bác bỏ tư duy sửa chữa muộn kiểu lắp thêm ('bolt-on repair'), không bắt chủ đầu tư gánh phí cải tạo sau xây.",
              "2": "Cô hoàn toàn không đề xuất dùng lợi nhuận nhà cao cấp để trợ cấp nhà ở công cộng."
            },
            "fixTip": "Bắt cụm 'costs next to nothing at sketch stage' để tránh sập bẫy ở phương án nói về trợ giá cửa kính ba lớp.",
            "vocabTags": [
              "bolt-on repair",
              "acoustic glazing",
              "sketch stage"
            ]
          },
          {
            "id": "d20261226-c1-1-q20",
            "num": 20,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What would signal true progress in municipal acoustic policy to Professor Farah?",
            "options": [
              "Building larger gated quiet reserves inside wealthier central districts.",
              "Forming resident advisory committees for every new highway interchange.",
              "Ensuring quiet bedrooms become standard in lower-income estates without public lobbying.",
              "Eliminating the phrase 'sound equity' from academic planning publications."
            ],
            "answer": 2,
            "evidence": "automatically guarantees openable bedroom windows without traffic roaring in—without residents forming a campaign committee",
            "whyWrong": {
              "0": "Cô phản đối việc chỉ khoe công viên yên tĩnh đóng kín dành cho khu phố giàu có.",
              "1": "Cô mong người dân KHÔNG cần lập ủy ban vận động mới có được quyền ngủ yên tĩnh.",
              "3": "Cô muốn 'sound equity' đi vào quản trị thực tế chứ không phải xóa khỏi tài liệu học thuật."
            },
            "fixTip": "Chú ý hai chữ 'without' lặp lại: tiêu chuẩn thành công là yên tĩnh trở thành điều hiển nhiên cho mọi khu dân cư.",
            "vocabTags": [
              "sound equity",
              "campaign committee",
              "routine governance"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Multiple Matching: Acoustic Redesign Projects",
        "instructions": "You will hear five short extracts in which professionals talk about redesigning the acoustics of a space. Complete both tasks while listening. For questions 21–25 (Task 1), choose from the list (A–H) each speaker's main reason for changing the space. For questions 26–30 (Task 2), choose from the list (A–H) the unexpected outcome or limitation each speaker reports.",
        "multiExtract": true,
        "taskOneTitle": "Task 1 — Main reason for modifying the space (Q21–Q25)",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "To cut staff stress caused by amplified echo in a busy lobby"
          },
          {
            "key": "B",
            "text": "To make spoken explanations intelligible during outdoor guided tours"
          },
          {
            "key": "C",
            "text": "To prevent night-time complaints from neighbouring apartment residents"
          },
          {
            "key": "D",
            "text": "To comply with stricter broadcast standards during live recordings"
          },
          {
            "key": "E",
            "text": "To persuade diners to stay longer by improving table conversation"
          },
          {
            "key": "F",
            "text": "To protect fragile archival instruments from low-frequency vibration"
          },
          {
            "key": "G",
            "text": "To help neurodivergent visitors navigate a crowded public hall"
          },
          {
            "key": "H",
            "text": "To lower heating losses alongside improving corridor sound absorption"
          }
        ],
        "taskTwoTitle": "Task 2 — Unexpected outcome or limitation (Q26–Q30)",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "Maintenance crews struggled to keep the new fabric clean and intact"
          },
          {
            "key": "B",
            "text": "Adjacent streets grew noticeably louder once barriers were raised"
          },
          {
            "key": "C",
            "text": "Visitors mistakenly treated the quieter zone as a restricted area"
          },
          {
            "key": "D",
            "text": "Revenue per guest dipped slightly because tables turned over more slowly"
          },
          {
            "key": "E",
            "text": "Musicians complained that the room now felt unnaturally dead onstage"
          },
          {
            "key": "F",
            "text": "The acoustic treatment unexpectedly lowered cooling demand in summer"
          },
          {
            "key": "G",
            "text": "Project approval was delayed by local heritage facade rules"
          },
          {
            "key": "H",
            "text": "An unrelated electrical buzz became far more audible afterwards"
          }
        ],
        "script": [
          {
            "extractGroup": "s1",
            "qId": "d20261226-c1-1-q21",
            "qIds": [
              "d20261226-c1-1-q21",
              "d20261226-c1-1-q26"
            ],
            "speaker": "Callum Ward",
            "voice": "male_au",
            "text": "Our civic auditorium hosts quarterly radio debates, and producers threatened to walk away after the national broadcaster tightened reverberation limits for live speech. Neighbours never complained about us, mind you—it was strictly about passing studio compliance. So we suspended dense mineral-wool baffles across the skylight well. Ironically, none of us predicted the side-effect on energy bills: shading that glass void trimmed our July air-conditioning runtime substantially, even though cutting heat hadn't figured in the brief at all."
          },
          {
            "extractGroup": "s2",
            "qId": "d20261226-c1-1-q22",
            "qIds": [
              "d20261226-c1-1-q22",
              "d20261226-c1-1-q27"
            ],
            "speaker": "Priya Patel",
            "voice": "female_uk",
            "text": "Receptionists at our municipal health clinic were finishing shifts exhausted, not from patient volume but from vocal strain competing against marble floors and vaulted ceilings. We installed perforated oak panels behind the check-in desk and soft acoustic fins overhead. Within weeks, everyone spoke two notches lower, yet there was a quirky hitch: three days running, newcomers hesitated outside the lobby whispering because the hush felt so solemn they assumed the desk was closed to walk-ins."
          },
          {
            "extractGroup": "s3",
            "qId": "d20261226-c1-1-q23",
            "qIds": [
              "d20261226-c1-1-q23",
              "d20261226-c1-1-q28"
            ],
            "speaker": "Graham Foster",
            "voice": "male_us",
            "text": "People keep assuming we padded the museum atrium to appease heritage donors or stage chamber concerts. Actually, it came directly from sensory-audit feedback showing autistic and noise-sensitive patrons left within ten minutes because layered footsteps felt overwhelming. Softening that reverberation worked wonders on footstep bounce—right until everyone could suddenly hear a faint sixty-hertz hum radiating from the ticket-kiosk transformers, which the old clatter had obligingly masked."
          },
          {
            "extractGroup": "s4",
            "qId": "d20261226-c1-1-q24",
            "qIds": [
              "d20261226-c1-1-q24",
              "d20261226-c1-1-q29"
            ],
            "speaker": "Tessa Nguyen",
            "voice": "female_au",
            "text": "Along our waterfront botanical terrace, docents used to lose half their group's attention whenever container barges swept past, so we wove willow-framed reed screens beside the gathering bays to keep narration crisp without handing out headsets. Acoustically it was a minor miracle, though we clearly underestimated coastal humidity and inquisitive toddlers: the woven linen backing frayed badly within four months, giving our grounds team a relentless patching headache."
          },
          {
            "extractGroup": "s5",
            "qId": "d20261226-c1-1-q25",
            "qIds": [
              "d20261226-c1-1-q25",
              "d20261226-c1-1-q30"
            ],
            "speaker": "Martin Cole",
            "voice": "male_uk",
            "text": "As a neighbourhood bistro, we weren't trying to appease upstairs tenants or chase design prizes—we were simply haemorrhaging repeat bookings because couples had to lean across the bread basket shouting over bare brick walls. Fitting recessed felt strips beneath every tabletop transformed the buzz into a relaxed murmur. Diners lingered happily over dessert, which boosted satisfaction reviews overnight, though Friday receipts nudged down slightly because each table averaged twenty minutes longer before flipping."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-1-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 (Callum Ward) — Task 1: Main reason for modifying the space",
            "answer": "D",
            "evidence": "national broadcaster tightened reverberation limits for live speech",
            "whyWrong": "Ông phủ nhận việc hàng xóm phàn nàn (bẫy C); lý do duy nhất là đáp ứng chuẩn âm thanh của đài phát thanh trực tiếp.",
            "fixTip": "Nghe lý do buộc phải hành động ('producers threatened to walk away after...') và loại nhanh phương án nhiễu C.",
            "vocabTags": [
              "reverberation limits",
              "mineral-wool baffles",
              "live speech"
            ]
          },
          {
            "id": "d20261226-c1-1-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "paraphrase",
            "prompt": "Speaker 2 (Priya Patel) — Task 1: Main reason for modifying the space",
            "answer": "A",
            "evidence": "Receptionists at our municipal health clinic were finishing shifts exhausted, not from patient volume but from vocal strain",
            "whyWrong": "Đừng nhầm với B (hướng dẫn ngoài trời) hay E (nhà hàng); mục tiêu là giảm căng thẳng do tiếng vang dội lại ở sảnh tiếp đón.",
            "fixTip": "Nối ý 'vocal strain competing against marble floors and vaulted ceilings' với cụm 'amplified echo in a busy lobby'.",
            "vocabTags": [
              "vocal strain",
              "perforated oak panels",
              "vaulted ceilings"
            ]
          },
          {
            "id": "d20261226-c1-1-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "negation",
            "prompt": "Speaker 3 (Graham Foster) — Task 1: Main reason for modifying the space",
            "answer": "G",
            "evidence": "showing autistic and noise-sensitive patrons left within ten minutes because layered footsteps felt overwhelming",
            "whyWrong": "Diễn giả bác bỏ giả định bảo vệ cổ vật hay tổ chức hòa nhạc (bẫy F); lý do thật là hỗ trợ khách nhạy cảm giác quan và tự kỷ.",
            "fixTip": "Chú ý chuyển ý 'People keep assuming... Actually, it came directly from...' để tránh chọn sai phương án gây nhiễu.",
            "vocabTags": [
              "sensory-audit feedback",
              "noise-sensitive patrons",
              "neurodivergent"
            ]
          },
          {
            "id": "d20261226-c1-1-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "inference",
            "prompt": "Speaker 4 (Tessa Nguyen) — Task 1: Main reason for modifying the space",
            "answer": "B",
            "evidence": "wove willow-framed reed screens beside the gathering bays to keep narration crisp without handing out headsets",
            "whyWrong": "Không có yếu tố tuân thủ chuẩn phát thanh (D) hay giảm tiếng ồn hàng xóm (C); vách lau sậy phục vụ khách nghe thuyết minh ngoài trời.",
            "fixTip": "Từ khóa ngữ cảnh 'docents', 'waterfront botanical terrace' và 'narration crisp' dẫn trực tiếp tới 'outdoor guided tours'.",
            "vocabTags": [
              "gathering bays",
              "reed screens",
              "narration"
            ]
          },
          {
            "id": "d20261226-c1-1-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 (Martin Cole) — Task 1: Main reason for modifying the space",
            "answer": "E",
            "evidence": "haemorrhaging repeat bookings because couples had to lean across the bread basket shouting over bare brick walls",
            "whyWrong": "Chủ quán bác bỏ chuyện làm vừa lòng cư dân tầng trên (bẫy C); mục đích thật là cải thiện trò chuyện tại bàn ăn để giữ khách.",
            "fixTip": "Bắt ngay chi tiết 'weren't trying to appease upstairs tenants' để loại bẫy C trước khi chốt đáp án E.",
            "vocabTags": [
              "repeat bookings",
              "felt strips",
              "bare brick walls"
            ]
          },
          {
            "id": "d20261226-c1-1-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "negation",
            "prompt": "Speaker 1 (Callum Ward) — Task 2: Unexpected outcome or limitation",
            "answer": "F",
            "evidence": "shading that glass void trimmed our July air-conditioning runtime substantially, even though cutting heat hadn't figured in the brief",
            "whyWrong": "Không nhắc đến việc chậm phê duyệt di sản (G) hay tiếng điện rè (H); hệ quả ngoài ý muốn là giảm chạy điều hòa mùa hè.",
            "fixTip": "Cụm 'even though cutting heat hadn't figured in the brief' khẳng định đây chính là kết quả bất ngờ ở Task 2.",
            "vocabTags": [
              "air-conditioning runtime",
              "skylight well",
              "side-effect"
            ]
          },
          {
            "id": "d20261226-c1-1-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "detail_num",
            "prompt": "Speaker 2 (Priya Patel) — Task 2: Unexpected outcome or limitation",
            "answer": "C",
            "evidence": "three days running, newcomers hesitated outside the lobby whispering because the hush felt so solemn they assumed the desk was closed",
            "whyWrong": "Không phải hỏng vải bảo trì (A) hay phòng bị 'chết âm' cho nhạc công (E); khách mới tưởng không gian im ắng nghĩa là quầy đóng cửa.",
            "fixTip": "Để ý cụm chuyển ý 'yet there was a quirky hitch' rồi bám tình huống cụ thể suốt ba ngày liên tiếp.",
            "vocabTags": [
              "quirky hitch",
              "solemn hush",
              "walk-ins"
            ]
          },
          {
            "id": "d20261226-c1-1-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "inference",
            "prompt": "Speaker 3 (Graham Foster) — Task 2: Unexpected outcome or limitation",
            "answer": "H",
            "evidence": "everyone could suddenly hear a faint sixty-hertz hum radiating from the ticket-kiosk transformers",
            "whyWrong": "Dù có từ 'chamber concerts' ở đầu, không hề có nhạc công phàn nàn (E); tiếng ồn mới lộ ra là tiếng ù điện từ máy bán vé.",
            "fixTip": "Nghe thành ngữ 'masked' — khi tiếng bước chân mất đi, tiếng ù điện 60 Hz trước đó bị che khuất nay trở nên rõ mồn một.",
            "vocabTags": [
              "sixty-hertz hum",
              "transformers",
              "reverberation"
            ]
          },
          {
            "id": "d20261226-c1-1-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 (Tessa Nguyen) — Task 2: Unexpected outcome or limitation",
            "answer": "A",
            "evidence": "the woven linen backing frayed badly within four months, giving our grounds team a relentless patching headache",
            "whyWrong": "Không nói đường phố bên cạnh ồn hơn (B) hay vướng di sản (G); hạn chế là lớp vải lót nhanh sờn và khó bảo dưỡng.",
            "fixTip": "Nối cụm 'frayed badly within four months' và 'relentless patching headache' với ý 'struggled to keep the new fabric clean and intact'.",
            "vocabTags": [
              "woven linen backing",
              "grounds team",
              "coastal humidity"
            ]
          },
          {
            "id": "d20261226-c1-1-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "main_idea",
            "prompt": "Speaker 5 (Martin Cole) — Task 2: Unexpected outcome or limitation",
            "answer": "D",
            "evidence": "Friday receipts nudged down slightly because each table averaged twenty minutes longer before flipping",
            "whyWrong": "Không hề giảm số đánh giá hài lòng hay gây tiếng ồn điện (H); doanh thu giảm nhẹ do khách ngồi lại lâu hơn nên quay vòng bàn chậm.",
            "fixTip": "Nghe cụm 'nudged down slightly' + 'before flipping' để bắt đúng tác động phụ đến doanh thu theo lượt bàn.",
            "vocabTags": [
              "Friday receipts",
              "table turnover",
              "relaxed murmur"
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
    "durationMin": 40,
    "title": "Restorative Justice & Mediation Programs",
    "topic": "Law & Society",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Three Extracts: Dilemmas in Restorative Practice",
        "instructions": "You will hear three different extracts in which legal practitioners and researchers discuss restorative justice and mediation. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "extractGroup": "e1",
            "qId": "d20261226-c1-2-q1",
            "speaker": "Harriet Shaw",
            "voice": "female_uk",
            "text": "When the youth panel started diverting first-time shoplifting cases into face-to-face conferences with independent shopkeepers, I expected retailers to turn up purely demanding cash restitution. Remarkably, half of them arrived wanting an explanation rather than a cheque."
          },
          {
            "extractGroup": "e1",
            "qId": "d20261226-c1-2-q1",
            "speaker": "Owen Mercer",
            "voice": "male_au",
            "text": "That chimes with our evaluations, though I'm wary of mistaking relief for durable remorse. Teenagers often echo whatever apologetic script seems fastest to end an awkward ninety-minute circle, especially when parents sit beside them glaring silently across the table."
          },
          {
            "extractGroup": "e1",
            "qId": "d20261226-c1-2-q2",
            "speaker": "Harriet Shaw",
            "voice": "female_uk",
            "text": "Fair caution—so should we suspend face-to-face conferences and stick to written apology letters drafted in probation offices? At least those remove the theatre of a packed room."
          },
          {
            "extractGroup": "e1",
            "qId": "d20261226-c1-2-q2",
            "speaker": "Owen Mercer",
            "voice": "male_au",
            "text": "Written letters tend to read even more formulaically. What actually steadies sincerity is holding separate pre-conference briefings with each party—testing whether the young person grasps the harm unprompted, rather than letting them improvise under parental pressure."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c1-2-q3",
            "speaker": "Dr. Samuel Brooks",
            "voice": "male_us",
            "text": "The council's latest press briefing boasted that eighty-five percent of referred neighbourhood disputes reached a signed agreement through mediation. When we pulled the raw intake ledger, though, only fifty-four percent of initial referrals even converted into an actual joint session."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c1-2-q3",
            "speaker": "Dr. Leila Haddad",
            "voice": "female_uk",
            "text": "Aha—so the headline success rate counts only the pairs who willingly sat down together, leaving out every case where one resident refused to answer the phone. That's a classic denominator shift, though it doesn't prove mediation itself fails."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c1-2-q4",
            "speaker": "Dr. Samuel Brooks",
            "voice": "male_us",
            "text": "Agreed, and what troubles me more is funding volatility. When grant administrators evaluate programmes strictly by short-term settlement tallies, mediators face subtle pressure to cherry-pick tidy boundary disputes and quietly sideline entrenched harassment claims."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c1-2-q4",
            "speaker": "Dr. Leila Haddad",
            "voice": "female_uk",
            "text": "Yes, reward metrics that celebrate quick paper signatures end up starving the very high-conflict cases where neighbours most urgently need neutral facilitation."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c1-2-q5",
            "speaker": "Rachel Kim",
            "voice": "female_us",
            "text": "My fear with expanding pre-sentence mediation into domestic abuse allegations isn't just emotional discomfort. Where an imbalance of coercive control already exists, neutrality on the facilitator's part doesn't level the playing field—it inadvertently amplifies the stronger party's leverage."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c1-2-q5",
            "speaker": "Peter Davies",
            "voice": "male_uk",
            "text": "I wouldn't dream of defending automatic referrals in cases involving ongoing coercion. Our statutory protocol explicitly bars joint conferences unless independent risk screening clears both safety and genuinely unpressured consent—and even then, victims may withdraw at any point without forfeiting court protection."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c1-2-q6",
            "speaker": "Rachel Kim",
            "voice": "female_us",
            "text": "And what happens to an offender's sentencing outcome if the victim declines to participate? If refusal slows down plea credit or draws resentment from defence counsel, consent stops being voluntary."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c1-2-q6",
            "speaker": "Peter Davies",
            "voice": "male_uk",
            "text": "That firewall is non-negotiable: judicial notes record solely that restorative options were declined, never which side declined them, so neither party faces tactical punishment for choosing the standard trial track."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-2-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — A magistrate and a community mediator discussing youth shoplifting conferences",
            "skill": "inference",
            "prompt": "Why is Owen cautious about interpreting apologies made during youth shoplifting conferences?",
            "options": [
              "Young offenders may say what sounds expedient just to bring an uncomfortable meeting to a close.",
              "Shopkeepers rarely accept verbal apologies unless accompanied by full financial repayment.",
              "Parents usually interrupt sessions to minimise their children's responsibility."
            ],
            "answer": 0,
            "evidence": "Teenagers often echo whatever apologetic script seems fastest to end an awkward ninety-minute circle",
            "whyWrong": {
              "1": "Harriet nêu rõ một nửa chủ cửa hàng chỉ muốn nghe lời giải thích chứ không đòi séc bồi thường.",
              "2": "Phụ huynh được mô tả là ngồi nhìn nghiêm nghị trong im lặng ('glaring silently'), không phải ngắt lời bào chữa."
            },
            "fixTip": "Bắt cụm ẩn dụ 'echo whatever apologetic script' để suy ra mối lo về lời xin lỗi mang tính đối phó.",
            "vocabTags": [
              "cash restitution",
              "apologetic script",
              "durable remorse"
            ]
          },
          {
            "id": "d20261226-c1-2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which safeguard does Owen recommend to improve honesty in youth mediation?",
            "options": [
              "Replacing live meetings with supervised written apology letters.",
              "Inviting magistrates to sit inside every conference circle.",
              "Conducting individual preparatory talks with each side beforehand."
            ],
            "answer": 2,
            "evidence": "holding separate pre-conference briefings with each party—testing whether the young person grasps the harm unprompted",
            "whyWrong": {
              "0": "Owen bác bỏ thư viết sẵn vì chúng còn sáo rỗng và công thức hơn ('even more formulaically').",
              "1": "Ông không đề nghị thẩm phán tham dự trực tiếp vòng tròn hòa giải."
            },
            "fixTip": "Loại nhanh phương án lặp lại câu hỏi gợi ý của Harriet ('written apology letters') và giữ lại giải pháp sau chữ 'What actually steadies'.",
            "vocabTags": [
              "pre-conference briefings",
              "formulaically",
              "unprompted"
            ]
          },
          {
            "id": "d20261226-c1-2-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — Two university researchers reviewing neighbourhood mediation funding",
            "skill": "detail_num",
            "prompt": "What share of all initial neighbourhood referrals actually progressed to a joint mediation session?",
            "options": [
              "Eighty-five percent.",
              "Fifty-four percent.",
              "Thirty-one percent."
            ],
            "answer": 1,
            "evidence": "only fifty-four percent of initial referrals even converted into an actual joint session",
            "whyWrong": {
              "0": "85% là tỷ lệ đạt thỏa thuận trong nhóm các cặp ĐÃ đồng ý ngồi họp chung, không phải tổng hồ sơ giới thiệu ban đầu.",
              "2": "31% là phép trừ sai không hề được phát biểu trong đoạn nghe."
            },
            "fixTip": "Chú ý cụm 'denominator shift' và phân biệt rõ mẫu số: tất cả hồ sơ giới thiệu (54%) so với nhóm đã họp chung (85%).",
            "vocabTags": [
              "intake ledger",
              "denominator shift",
              "joint session"
            ]
          },
          {
            "id": "d20261226-c1-2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What unintended consequence of short-term settlement targets do both researchers highlight?",
            "options": [
              "Mediators may avoid complex disputes in favour of straightforward ones.",
              "Residents start filing duplicate claims to receive extra municipal grants.",
              "Courts transfer unresolved commercial lawsuits into volunteer centres."
            ],
            "answer": 0,
            "evidence": "mediators face subtle pressure to cherry-pick tidy boundary disputes and quietly sideline entrenched harassment claims",
            "whyWrong": {
              "1": "Không có chi tiết nào về việc cư dân nộp đơn trùng lặp để hưởng trợ cấp.",
              "2": "Không đề cập tòa án chuyển các vụ kiện thương mại sang trung tâm tình nguyện."
            },
            "fixTip": "Nối cặp từ paraphrase: 'avoid complex disputes' ↔ 'sideline entrenched harassment claims' và 'straightforward ones' ↔ 'tidy boundary disputes'.",
            "vocabTags": [
              "cherry-pick",
              "entrenched harassment",
              "funding volatility"
            ]
          },
          {
            "id": "d20261226-c1-2-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — A victim-support advocate and a probation officer on safeguarding standards",
            "skill": "negation",
            "prompt": "Under Peter's statutory protocol, when are joint restorative conferences prohibited?",
            "options": [
              "Whenever a defence lawyer requests a public trial date.",
              "Whenever the financial loss exceeds municipal insurance limits.",
              "Whenever independent assessment fails to clear safety and unforced consent."
            ],
            "answer": 2,
            "evidence": "explicitly bars joint conferences unless independent risk screening clears both safety and genuinely unpressured consent",
            "whyWrong": {
              "0": "Việc luật sư bào chữa xin ngày xét xử không được nêu làm điều kiện cấm hòa giải.",
              "1": "Không có hạn mức bảo hiểm tài chính nào được nhắc trong cuộc trao đổi."
            },
            "fixTip": "Cấu trúc 'bars X unless Y' tương đương với 'cấm X nếu không thỏa mãn Y' — kiểm tra kỹ phủ định đảo chiều.",
            "vocabTags": [
              "coercive control",
              "risk screening",
              "unpressured consent"
            ]
          },
          {
            "id": "d20261226-c1-2-q6",
            "num": 6,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why does the court keep judicial records vague about who declined mediation?",
            "options": [
              "To protect the anonymity of private volunteer facilitators.",
              "To ensure neither side is penalised in sentencing or trial strategy for opting out.",
              "To prevent local journalists from publishing statistics on declined cases."
            ],
            "answer": 1,
            "evidence": "judicial notes record solely that restorative options were declined, never which side declined them, so neither party faces tactical punishment",
            "whyWrong": {
              "0": "Biện pháp này không liên quan đến việc ẩn danh hòa giải viên tình nguyện.",
              "2": "Không hề nhắc tới nhà báo hay số liệu thống kê truyền thông."
            },
            "fixTip": "Nghe liên từ chỉ mục đích 'so neither party faces...' để bắt trọn lý do cốt lõi phía sau 'firewall'.",
            "vocabTags": [
              "judicial notes",
              "tactical punishment",
              "non-negotiable"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Keynote Lecture: Court-Connected Mediation in Practice",
        "instructions": "You will hear Judge Arthur Bellamy delivering a keynote lecture on restorative mediation programmes linked to municipal courts. For questions 7–14, complete the sentences with a word or short phrase.",
        "formTitle": "Restorative Mediation in Municipal Courts — Keynote Notes",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-c1-2-q7",
            "speaker": "Judge Arthur Bellamy",
            "voice": "male_uk",
            "text": "Good morning. Over the past decade, restorative justice has moved from small grassroots pilots into established court-annexed units. In our regional pilot, cases referred prior to formal arraignment averaged nineteen days to reach closure, whereas comparable matters routed through standard contested hearings took nearly fourteen weeks."
          },
          {
            "qId": "d20261226-c1-2-q8",
            "speaker": "Judge Arthur Bellamy",
            "voice": "male_uk",
            "text": "Yet speed alone is a dangerously thin benchmark. What differentiates a robust programme is procedural fairness—meaning participants feel heard in a structured setting and understand how outcomes are drafted, even when nobody receives every concession they originally sought."
          },
          {
            "qId": "d20261226-c1-2-q9",
            "speaker": "Judge Arthur Bellamy",
            "voice": "male_uk",
            "text": "When we first audited participant feedback, commentators assumed unpaid fines were the primary reason victims withdrew from follow-up surveys. In reality, missed progress updates from caseworkers triggered far more disillusionment than delayed monetary instalments."
          },
          {
            "qId": "d20261226-c1-2-q10",
            "speaker": "Judge Arthur Bellamy",
            "voice": "male_uk",
            "text": "Let me also clarify an enduring misconception inside law schools. Accredited community mediation does not aim to establish factual guilt; contested questions of evidence and liability belong strictly before a magistrate or jury before any restorative dialogue begins."
          },
          {
            "qId": "d20261226-c1-2-q11",
            "speaker": "Judge Arthur Bellamy",
            "voice": "male_uk",
            "text": "Tracking long-term outcomes demands patience and honest comparison groups. Across six hundred and forty property-damage cases followed for two years, participants who completed facilitated conferences reoffended roughly twenty-seven percent less often than matched peers completing community service alone."
          },
          {
            "qId": "d20261226-c1-2-q12",
            "speaker": "Judge Arthur Bellamy",
            "voice": "male_uk",
            "text": "One under-appreciated ingredient is physical environment. Early schemes borrowed fluorescent-lit custody annexes, and participants visibly retreated into guarded defensiveness. Relocating dialogues to neutral spaces such as a public library reading room lowered baseline tension almost immediately."
          },
          {
            "qId": "d20261226-c1-2-q13",
            "speaker": "Judge Arthur Bellamy",
            "voice": "male_uk",
            "text": "We must also stop treating facilitation as an unpaid civic hobby. Every newly appointed mediator in our district completes seventy-two hours of supervised role-play and trauma-literacy training before co-chairing even a minor commercial-damage conference."
          },
          {
            "qId": "d20261226-c1-2-q14",
            "speaker": "Judge Arthur Bellamy",
            "voice": "male_uk",
            "text": "Finally, beware the tempting label of 'quick wins'. When our evaluation team compared repair pledges after twelve months, community gardening hours had a markedly higher completion rate than lump-sum bank transfers, precisely because offenders could fulfil obligations alongside visible mentors rather than retreating into isolation."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-2-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "In the regional pilot, pre-arraignment restorative cases closed in an average of ______ days.",
            "hint": "Số (vd: 20)",
            "answer": "19",
            "accept": [
              "19",
              "nineteen"
            ],
            "evidence": "averaged nineteen days to reach closure, whereas comparable matters routed through standard contested hearings took nearly fourteen weeks",
            "whyWrong": "Số 14 đi với đơn vị TUẦN (14 weeks) dành cho phiên xét xử tranh tụng thông thường, không phải số ngày của hòa giải.",
            "fixTip": "Kiểm tra đơn vị ngay sau khoảng trống ('days' vs 'weeks') để không chép nhầm con số của nhóm đối chứng.",
            "vocabTags": [
              "pre-arraignment",
              "contested hearings",
              "reach closure"
            ]
          },
          {
            "id": "d20261226-c1-2-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Strong mediation programmes prioritise ______ so participants feel listened to and informed.",
            "hint": "2 từ (khái niệm pháp lý)",
            "answer": "procedural fairness",
            "accept": [
              "procedural fairness"
            ],
            "evidence": "What differentiates a robust programme is procedural fairness",
            "whyWrong": "Tốc độ ('speed alone') bị cảnh báo là thước đo mỏng manh và nguy hiểm, không phải yếu tố làm nên chương trình vững mạnh.",
            "fixTip": "Chú ý cấu trúc nhấn mạnh 'What differentiates a robust programme is...' để lấy đúng cụm danh từ cốt lõi.",
            "vocabTags": [
              "procedural fairness",
              "concession",
              "benchmark"
            ]
          },
          {
            "id": "d20261226-c1-2-q9",
            "num": 9,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Survey audits showed victims were most disappointed by ______ rather than late payments.",
            "hint": "Cụm danh từ (3 từ)",
            "answer": "missed progress updates",
            "accept": [
              "missed progress updates",
              "lack of progress updates"
            ],
            "evidence": "missed progress updates from caseworkers triggered far more disillusionment than delayed monetary instalments",
            "whyWrong": "Tiền phạt chưa thanh toán ('unpaid fines' / 'delayed monetary instalments') là giả định sai của các bình luận viên.",
            "fixTip": "Chờ tín hiệu 'In reality' để ghi đúng tác nhân gây thất vọng thực sự đứng trước cấu trúc so sánh 'more... than...'.",
            "vocabTags": [
              "progress updates",
              "disillusionment",
              "caseworkers"
            ]
          },
          {
            "id": "d20261226-c1-2-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "Community mediation is not intended to determine ______ in contested criminal cases.",
            "hint": "2 từ",
            "answer": "factual guilt",
            "accept": [
              "factual guilt"
            ],
            "evidence": "Accredited community mediation does not aim to establish factual guilt",
            "whyWrong": "Các câu hỏi tranh cãi về chứng cứ và trách nhiệm pháp lý thuộc quyền của thẩm phán hoặc bồi thẩm đoàn, không phải đáp án sau 'does not aim to establish'.",
            "fixTip": "Bắt động từ phủ định 'does not aim to establish' tương ứng trực tiếp với 'is not intended to determine'.",
            "vocabTags": [
              "factual guilt",
              "liability",
              "misconception"
            ]
          },
          {
            "id": "d20261226-c1-2-q11",
            "num": 11,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Over two years, offenders finishing conferences reoffended ______ percent less often than peers.",
            "hint": "Số phần trăm (vd: 25)",
            "answer": "27",
            "accept": [
              "27",
              "twenty-seven",
              "twenty seven",
              "27%"
            ],
            "evidence": "reoffended roughly twenty-seven percent less often than matched peers",
            "whyWrong": "Số 640 là tổng số vụ hư hại tài sản được theo dõi, không phải tỷ lệ phần trăm giảm tái phạm.",
            "fixTip": "Nghe kỹ cụm số gắn với 'percent less often' và bỏ qua số lượng mẫu nghiên cứu đứng đầu câu.",
            "vocabTags": [
              "reoffended",
              "matched peers",
              "comparison groups"
            ]
          },
          {
            "id": "d20261226-c1-2-q12",
            "num": 12,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Moving meetings into calmer venues like a ______ quickly reduced initial hostility.",
            "hint": "3–4 từ (tên địa điểm)",
            "answer": "public library reading room",
            "accept": [
              "public library reading room",
              "library reading room",
              "public library"
            ],
            "evidence": "Relocating dialogues to neutral spaces such as a public library reading room lowered baseline tension almost immediately",
            "whyWrong": "Phòng giam phụ đèn huỳnh quang ('fluorescent-lit custody annexes') là nơi cũ làm người tham gia co cụm phòng thủ.",
            "fixTip": "Ghép paraphrase: 'calmer venues' ↔ 'neutral spaces' và 'initial hostility' ↔ 'baseline tension'.",
            "vocabTags": [
              "custody annexes",
              "baseline tension",
              "defensiveness"
            ]
          },
          {
            "id": "d20261226-c1-2-q13",
            "num": 13,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "New district mediators must finish ______ hours of supervised practice and trauma training first.",
            "hint": "Số giờ",
            "answer": "72",
            "accept": [
              "72",
              "seventy-two",
              "seventy two"
            ],
            "evidence": "completes seventy-two hours of supervised role-play and trauma-literacy training",
            "whyWrong": "Số 12 (tháng) chỉ xuất hiện ở đoạn kế tiếp về cam kết bồi hoàn, không liên quan số giờ đào tạo hòa giải viên.",
            "fixTip": "Ghi ngay con số đứng trước 'hours of supervised role-play' để tránh phân tâm bởi thuật ngữ dài theo sau.",
            "vocabTags": [
              "supervised role-play",
              "trauma-literacy",
              "co-chairing"
            ]
          },
          {
            "id": "d20261226-c1-2-q14",
            "num": 14,
            "type": "gap",
            "skill": "distractor",
            "prompt": "After one year, ______ achieved stronger completion rates than lump-sum bank transfers.",
            "hint": "3 từ (hoạt động cộng đồng)",
            "answer": "community gardening hours",
            "accept": [
              "community gardening hours",
              "community gardening"
            ],
            "evidence": "community gardening hours had a markedly higher completion rate than lump-sum bank transfers",
            "whyWrong": "Chuyển khoản ngân hàng một lần ('lump-sum bank transfers') là hình thức có tỷ lệ hoàn thành thấp hơn.",
            "fixTip": "Đọc kỹ cấu trúc so sánh hơn '...had a markedly higher completion rate than...' để lấy vế đứng trước.",
            "vocabTags": [
              "repair pledges",
              "lump-sum transfers",
              "community gardening"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Radio Interview: Accountability Without Spectacle",
        "instructions": "You will hear an interview with Dr. Victor Okafor, a legal sociologist studying public attitudes to mediation and sentencing. For questions 15–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-c1-2-q15",
            "speaker": "Sophie Grant",
            "voice": "female_au",
            "text": "Dr. Okafor, politicians routinely dismiss restorative justice as 'soft sentencing' that lets rule-breakers off lightly. Yet when you polled voters across three provinces, their answers looked surprisingly different from newspaper headlines."
          },
          {
            "qId": "d20261226-c1-2-q15",
            "speaker": "Dr. Victor Okafor",
            "voice": "male_uk",
            "text": "They do—provided you actually describe what happens in a room. When pollsters ask an abstract question like 'Should courts get tougher?', majorities reflexively say yes. Yet when you hand respondents a realistic burglary case alongside structured restitution and face-to-face accountability, support shifts noticeably away from brief custodial terms that teach offenders nothing and tell victims nothing."
          },
          {
            "qId": "d20261226-c1-2-q16",
            "speaker": "Sophie Grant",
            "voice": "female_au",
            "text": "Critics still insist that mediation undermines consistency—similar offences ending in wildly different promises depending on how vocal or forgiving a victim happens to be."
          },
          {
            "qId": "d20261226-c1-2-q16",
            "speaker": "Dr. Victor Okafor",
            "voice": "male_uk",
            "text": "That's the sharpest philosophical objection, and I don't brush it aside. Restorative outcomes aren't meant to replace proportionality caps set by legislation. A mediator shouldn't let an enraged victim extract ruinous repayments far beyond the harm, nor erase public accountability for repeat dangerous conduct simply because one victim prefers quiet closure."
          },
          {
            "qId": "d20261226-c1-2-q17",
            "speaker": "Sophie Grant",
            "voice": "female_au",
            "text": "You've also observed corporate workplace mediation spilling into university campuses. Do those adaptations translate smoothly from neighbourhood courts?"
          },
          {
            "qId": "d20261226-c1-2-q17",
            "speaker": "Dr. Victor Okafor",
            "voice": "male_uk",
            "text": "Only when institutions resist outsourcing awkward disputes purely to tidy up reputation metrics. Where a dean uses mediation strictly to keep complaints off the public register, students sense the cynicism instantaneously—and the entire ethos collapses from repair into damage control."
          },
          {
            "qId": "d20261226-c1-2-q18",
            "speaker": "Sophie Grant",
            "voice": "female_au",
            "text": "What role should lawyers play in restorative dialogues? Some advocates argue keeping counsel outside the room encourages plain human speech."
          },
          {
            "qId": "d20261226-c1-2-q18",
            "speaker": "Dr. Victor Okafor",
            "voice": "male_uk",
            "text": "Excluding lawyers altogether leaves vulnerable parties exposed to unintended admissions or lopsided terms. The workable compromise is repositioning counsel as quiet advisors before drafting and on standby outside—safeguarding legal boundaries without turning a conversation about impact into cross-examination theatre."
          },
          {
            "qId": "d20261226-c1-2-q19",
            "speaker": "Sophie Grant",
            "voice": "female_au",
            "text": "Treasuries often fund restorative units hoping to trim prison budgets overnight. Does the balance sheet support that sales pitch?"
          },
          {
            "qId": "d20261226-c1-2-q19",
            "speaker": "Dr. Victor Okafor",
            "voice": "male_uk",
            "text": "Short-term? Rarely. Genuine preparation—vetting risk, briefing families, chasing compliance—demands skilled staff time up front. You only see fiscal savings five or six years downstream when repeat call-outs decline, which unfortunately sits past most ministerial budget cycles."
          },
          {
            "qId": "d20261226-c1-2-q20",
            "speaker": "Sophie Grant",
            "voice": "female_au",
            "text": "So if you had to offer one practical warning to a city launching its first restorative justice office this autumn, what would it be?"
          },
          {
            "qId": "d20261226-c1-2-q20",
            "speaker": "Dr. Victor Okafor",
            "voice": "male_uk",
            "text": "Resist expanding eligibility charts to impress politicians in year one. Build slow, bulletproof safeguarding on modest caseloads, publish every drop-out alongside every success, and let earned public trust—not glossy brochures—pull the mandate wider."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-2-q15",
            "num": 15,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What did Dr. Okafor's voter polling reveal about public attitudes toward sentencing?",
            "options": [
              "Voters strongly favour harsher prison terms regardless of case detail.",
              "Newspapers accurately mirror residents' reluctance to fund victim surveys.",
              "Most citizens reject restitution schemes unless approved by local juries.",
              "Support for restorative alternatives rises sharply when people see concrete case details."
            ],
            "answer": 3,
            "evidence": "when you hand respondents a realistic burglary case alongside structured restitution and face-to-face accountability, support shifts noticeably away from brief custodial terms",
            "whyWrong": {
              "0": "Câu hỏi trừu tượng mới khiến đa số chọn tăng nặng án; khi có chi tiết vụ án cụ thể, xu hướng đổi ngược.",
              "1": "Bài phỏng vấn mở đầu bằng việc chỉ ra kết quả khảo sát KHÁC xa tít báo.",
              "2": "Không hề đề cập việc cử tri đòi bồi thẩm đoàn phê duyệt kế hoạch bồi hoàn."
            },
            "fixTip": "So sánh câu 'ask an abstract question' với 'hand respondents a realistic burglary case' để nắm điểm mấu chốt về dư luận.",
            "vocabTags": [
              "custodial terms",
              "structured restitution",
              "reflexively"
            ]
          },
          {
            "id": "d20261226-c1-2-q16",
            "num": 16,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which safeguard does Dr. Okafor believe prevents inconsistent restorative outcomes?",
            "options": [
              "Allowing victims unrestricted authority to set final repayment amounts.",
              "Keeping mediated agreements bounded by statutory proportionality limits.",
              "Waiving public prosecution whenever repeat offenders apologise quietly.",
              "Assigning identical community-work schedules regardless of harm caused."
            ],
            "answer": 1,
            "evidence": "Restorative outcomes aren't meant to replace proportionality caps set by legislation",
            "whyWrong": {
              "0": "Ông phản đối việc để nạn nhân giận dữ áp đặt khoản bồi thường quá mức thiệt hại thực tế.",
              "2": "Ông khẳng định không được xóa trách nhiệm công cộng với hành vi nguy hiểm tái diễn.",
              "3": "Không đề xuất áp dụng lịch lao động giống hệt nhau cho mọi mức độ tổn hại."
            },
            "fixTip": "Bắt cụm phủ định 'aren't meant to replace' và 'shouldn't let... far beyond the harm' để tìm giới hạn pháp luật bảo vệ sự công bằng.",
            "vocabTags": [
              "proportionality caps",
              "repeat dangerous conduct",
              "consistency"
            ]
          },
          {
            "id": "d20261226-c1-2-q17",
            "num": 17,
            "type": "mcq",
            "skill": "inference",
            "prompt": "Why does Dr. Okafor warn against universities using mediation primarily for reputation management?",
            "options": [
              "Students quickly detect insincerity, eroding trust in the entire process.",
              "External insurers refuse to cover campus hearings led by academic deans.",
              "Public registers legally require every minor dispute to go to high court.",
              "Faculty unions discourage academics from chairing informal dialogues."
            ],
            "answer": 0,
            "evidence": "students sense the cynicism instantaneously—and the entire ethos collapses from repair into damage control",
            "whyWrong": {
              "1": "Không hề nhắc tới công ty bảo hiểm từ chối bảo lãnh phiên họp trong trường.",
              "2": "Không có chi tiết luật bắt mọi tranh chấp nhỏ phải ra tòa tối cao.",
              "3": "Không đề cập công đoàn giảng viên trong cuộc phỏng vấn."
            },
            "fixTip": "Chú ý cặp ẩn dụ đối lập 'from repair into damage control' để nhận ra tác động tâm lý đến niềm tin sinh viên.",
            "vocabTags": [
              "damage control",
              "cynicism",
              "reputation metrics"
            ]
          },
          {
            "id": "d20261226-c1-2-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What role does Dr. Okafor endorse for lawyers in restorative processes?",
            "options": [
              "Questioning both parties directly inside the conference circle.",
              "Remaining completely barred until judges sign the finished contract.",
              "Advising clients beforehand and staying accessible outside the room.",
              "Replacing community mediators whenever property values are involved."
            ],
            "answer": 2,
            "evidence": "repositioning counsel as quiet advisors before drafting and on standby outside",
            "whyWrong": {
              "0": "Ông muốn tránh biến buổi đối thoại thành màn thẩm vấn chéo ('cross-examination theatre').",
              "1": "Ông cảnh báo việc loại bỏ hẳn luật sư khiến bên yếu thế dễ bất lợi hoặc lỡ lời bất lợi.",
              "3": "Không đề nghị để luật sư thay thế hòa giải viên cộng đồng."
            },
            "fixTip": "Ghép paraphrase: 'staying accessible outside the room' ↔ 'on standby outside' và 'advising beforehand' ↔ 'quiet advisors before drafting'.",
            "vocabTags": [
              "on standby",
              "cross-examination theatre",
              "unintended admissions"
            ]
          },
          {
            "id": "d20261226-c1-2-q19",
            "num": 19,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "What does Dr. Okafor say about claims that mediation rapidly cuts prison spending?",
            "options": [
              "Upfront staffing costs delay net savings beyond typical political budget horizons.",
              "Programmes break even within twelve months if volunteers replace salaried officers.",
              "Treasury officials refuse to measure repeat call-outs across public services.",
              "Long-term savings disappear once legal aid grants are deducted."
            ],
            "answer": 0,
            "evidence": "You only see fiscal savings five or six years downstream when repeat call-outs decline, which unfortunately sits past most ministerial budget cycles",
            "whyWrong": {
              "1": "Ông bác bỏ khả năng tiết kiệm ngắn hạn ('Short-term? Rarely.') và nhấn mạnh cần nhân sự có chuyên môn.",
              "2": "Không nói bộ tài chính từ chối đo lường số vụ gọi lặp lại.",
              "3": "Không nhắc đến việc khoản trợ cấp pháp lý làm biến mất tiết kiệm dài hạn."
            },
            "fixTip": "Nghe mốc thời gian 'five or six years downstream' để đối chiếu với 'ministerial budget cycles' (chu kỳ ngân sách ngắn).",
            "vocabTags": [
              "fiscal savings",
              "budget cycles",
              "vetting risk"
            ]
          },
          {
            "id": "d20261226-c1-2-q20",
            "num": 20,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What priority does Dr. Okafor advise for a brand-new municipal restorative justice office?",
            "options": [
              "Maximising caseload totals in year one to attract national press coverage.",
              "Hiding withdrawal statistics until multi-year university audits finish.",
              "Restricting referral eligibility strictly to commercial contract claims.",
              "Starting small with rigorous safety rules and transparent reporting of setbacks."
            ],
            "answer": 3,
            "evidence": "Build slow, bulletproof safeguarding on modest caseloads, publish every drop-out alongside every success",
            "whyWrong": {
              "0": "Ông khuyên CHỐNG LẠI việc mở rộng ồ ạt nhằm lấy lòng chính trị gia năm đầu.",
              "1": "Ông yêu cầu công bố cả những ca bỏ cuộc chứ không che giấu số liệu.",
              "2": "Không đề nghị giới hạn hồ sơ chỉ cho hợp đồng thương mại."
            },
            "fixTip": "Nghe hai mệnh lệnh thức liền kề 'Resist expanding...' và 'Build slow, bulletproof safeguarding...' để chốt đúng lời khuyên chiến lược.",
            "vocabTags": [
              "modest caseloads",
              "bulletproof safeguarding",
              "earned public trust"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Multiple Matching: Voices from Mediation Centres",
        "instructions": "You will hear five short extracts in which practitioners describe launching or running a mediation programme. Complete both tasks while listening. For questions 21–25 (Task 1), choose from the list (A–H) the sector where each programme operated. For questions 26–30 (Task 2), choose from the list (A–H) the primary obstacle each speaker encountered.",
        "multiExtract": true,
        "taskOneTitle": "Task 1 — Sector or setting of the mediation programme (Q21–Q25)",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "Secondary school disciplinary panels"
          },
          {
            "key": "B",
            "text": "Multi-storey public housing estates"
          },
          {
            "key": "C",
            "text": "Municipal licensing disputes with street vendors"
          },
          {
            "key": "D",
            "text": "Cross-border family inheritance claims"
          },
          {
            "key": "E",
            "text": "Hospital patient-safety complaint reviews"
          },
          {
            "key": "F",
            "text": "Rural farm-boundary and irrigation conflicts"
          },
          {
            "key": "G",
            "text": "Juvenile transit-fare evasion diversions"
          },
          {
            "key": "H",
            "text": "Workplace grievances inside regional logistics depots"
          }
        ],
        "taskTwoTitle": "Task 2 — Primary obstacle encountered (Q26–Q30)",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "Insurance policies barred informal settlement promises"
          },
          {
            "key": "B",
            "text": "Distrust caused by facilitators sharing local social ties"
          },
          {
            "key": "C",
            "text": "Shift patterns prevented parties from meeting at the same hour"
          },
          {
            "key": "D",
            "text": "Paperwork backlogs delayed referrals past statutory deadlines"
          },
          {
            "key": "E",
            "text": "Experienced staff initially feared losing formal authority"
          },
          {
            "key": "F",
            "text": "Local media leaked confidential conference details"
          },
          {
            "key": "G",
            "text": "Interpreters were unavailable for minority languages spoken by tenants"
          },
          {
            "key": "H",
            "text": "Seasonal trade fluctuations left no spare budget for training"
          }
        ],
        "script": [
          {
            "extractGroup": "s1",
            "qId": "d20261226-c1-2-q21",
            "qIds": [
              "d20261226-c1-2-q21",
              "d20261226-c1-2-q26"
            ],
            "speaker": "Nora Delgado",
            "voice": "female_us",
            "text": "Our mediator team operates entirely across fourteen tower blocks managed by the city's housing authority, stepping in whenever hallway clutter or balcony noise escalates into eviction threats. Residents jumped at the chance to avoid tribunal fees. Where we genuinely stumbled was language access: our roster lacked accredited interpreters for three West African and Kurdish dialects spoken on the upper floors, leaving several elderly leaseholders reluctant to enter the room."
          },
          {
            "extractGroup": "s2",
            "qId": "d20261226-c1-2-q22",
            "qIds": [
              "d20261226-c1-2-q22",
              "d20261226-c1-2-q27"
            ],
            "speaker": "Liam Kerr",
            "voice": "male_au",
            "text": "Out in the valley, we adapt restorative circles for neighbouring growers arguing over dry-season water gates and drifting herbicide spray. Lawyers rarely helped because harvest couldn't wait six months for a courthouse date. The trickiest hurdle wasn't funding or weather—it was neutrality. Because everyone attends the same cricket club and council meetings, farmers refused to trust a volunteer facilitator drawn from their own parish, so we eventually began swapping mediators across neighbouring shires."
          },
          {
            "extractGroup": "s3",
            "qId": "d20261226-c1-2-q23",
            "qIds": [
              "d20261226-c1-2-q23",
              "d20261226-c1-2-q28"
            ],
            "speaker": "Miriam Goldstein",
            "voice": "female_uk",
            "text": "We introduced peer-supported restorative conferences in three comprehensives to replace automatic five-day exclusions after classroom vandalism and bullying incidents. Ironically, pupils adapted faster than the adults. For the first two terms, roughly forty percent of senior heads of year pushed back sharply, worrying that sitting in a circle stripped away the decisive sanction authority needed to keep corridors orderly."
          },
          {
            "extractGroup": "s4",
            "qId": "d20261226-c1-2-q24",
            "qIds": [
              "d20261226-c1-2-q24",
              "d20261226-c1-2-q29"
            ],
            "speaker": "Derek Vaughn",
            "voice": "male_us",
            "text": "Over at our parcel-sorting and freight hubs, supervisors brought in restorative check-ins to resolve heated disputes between loading-bay crews and dispatch coordinators before formal HR warnings piled up. Nobody doubted the fairness of the idea, yet scheduling nearly sank the pilot: forklift drivers worked split overnight rotations while dispatchers clocked daytime hours, making it almost impossible to gather both sides in one quiet room without paying overtime."
          },
          {
            "extractGroup": "s5",
            "qId": "d20261226-c1-2-q25",
            "qIds": [
              "d20261226-c1-2-q25",
              "d20261226-c1-2-q30"
            ],
            "speaker": "Hannah Byrne",
            "voice": "female_au",
            "text": "You'd expect pavement clashes between council inspectors and mobile food-cart owners to end up straight in magistrate summonses, yet our city piloted structured mediation around pitch permits and late-night generator rules instead. Staff were keen and stalls cooperated warmly. What truly stalled expansion was calendar volatility: market revenues plummeted every winter quarter, wiping out the discretionary fee pool earmarked to certify fresh co-mediators."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c1-2-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 (Nora Delgado) — Task 1: Sector or setting of the programme",
            "answer": "B",
            "evidence": "operates entirely across fourteen tower blocks managed by the city's housing authority",
            "whyWrong": "Không có chi tiết về trường học (A) hay di chúc xuyên biên giới (D); chương trình xử lý mâu thuẫn trong các tòa nhà chung cư công cộng.",
            "fixTip": "Cụm 'fourteen tower blocks', 'housing authority' và 'balcony noise' trỏ trực tiếp tới 'Multi-storey public housing estates'.",
            "vocabTags": [
              "tower blocks",
              "housing authority",
              "eviction threats"
            ]
          },
          {
            "id": "d20261226-c1-2-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "paraphrase",
            "prompt": "Speaker 2 (Liam Kerr) — Task 1: Sector or setting of the programme",
            "answer": "F",
            "evidence": "neighbouring growers arguing over dry-season water gates and drifting herbicide spray",
            "whyWrong": "Tránh nhầm với C (người bán hàng rong) hay H (kho vận); ngữ cảnh 'growers', 'harvest' và 'water gates' chỉ rõ tranh chấp nông nghiệp.",
            "fixTip": "Ghép từ đồng nghĩa: 'irrigation conflicts' ↔ 'dry-season water gates' và 'neighbouring growers' ↔ 'rural farm'.",
            "vocabTags": [
              "water gates",
              "herbicide spray",
              "parish"
            ]
          },
          {
            "id": "d20261226-c1-2-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "negation",
            "prompt": "Speaker 3 (Miriam Goldstein) — Task 1: Sector or setting of the programme",
            "answer": "A",
            "evidence": "replace automatic five-day exclusions after classroom vandalism and bullying incidents",
            "whyWrong": "Không phải trốn vé tàu điện ngầm (G) hay bệnh viện (E); 'comprehensives' (trường trung học ở Anh) và 'classroom vandalism' khớp với A.",
            "fixTip": "Chú ý từ Anh-Anh 'comprehensives' (= secondary schools) và hành động thay thế kỷ luật đình chỉ học tự động.",
            "vocabTags": [
              "comprehensives",
              "exclusions",
              "classroom vandalism"
            ]
          },
          {
            "id": "d20261226-c1-2-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "inference",
            "prompt": "Speaker 4 (Derek Vaughn) — Task 1: Sector or setting of the programme",
            "answer": "H",
            "evidence": "resolve heated disputes between loading-bay crews and dispatch coordinators before formal HR warnings piled up",
            "whyWrong": "Đừng nhầm với B (chung cư) hay C (quầy hàng phố); 'parcel-sorting and freight hubs' chính là trung tâm logistics vùng.",
            "fixTip": "Nhận diện bộ từ khóa ngành vận chuyển: 'parcel-sorting', 'freight hubs', 'loading-bay crews' và 'forklift drivers'.",
            "vocabTags": [
              "freight hubs",
              "loading-bay crews",
              "HR warnings"
            ]
          },
          {
            "id": "d20261226-c1-2-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 (Hannah Byrne) — Task 1: Sector or setting of the programme",
            "answer": "C",
            "evidence": "structured mediation around pitch permits and late-night generator rules instead",
            "whyWrong": "Dù có nhắc 'magistrate summonses' nhưng vụ việc KHÔNG bị đưa ra tòa án; trọng tâm là tranh chấp giấy phép buôn bán của xe hàng lưu động.",
            "fixTip": "Nối 'mobile food-cart owners' + 'pitch permits' với 'Municipal licensing disputes with street vendors'.",
            "vocabTags": [
              "pitch permits",
              "mobile food-cart",
              "generator rules"
            ]
          },
          {
            "id": "d20261226-c1-2-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 (Nora Delgado) — Task 2: Primary obstacle encountered",
            "answer": "G",
            "evidence": "our roster lacked accredited interpreters for three West African and Kurdish dialects spoken on the upper floors",
            "whyWrong": "Không phải kẹt ca làm việc (C) hay rò rỉ báo chí (F); rào cản chính là thiếu phiên dịch viên cho cư dân nói tiếng thiểu số.",
            "fixTip": "Cụm 'Where we genuinely stumbled was language access' dẫn thẳng tới đáp án G.",
            "vocabTags": [
              "accredited interpreters",
              "dialects",
              "leaseholders"
            ]
          },
          {
            "id": "d20261226-c1-2-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "negation",
            "prompt": "Speaker 2 (Liam Kerr) — Task 2: Primary obstacle encountered",
            "answer": "B",
            "evidence": "farmers refused to trust a volunteer facilitator drawn from their own parish",
            "whyWrong": "Liam loại bỏ rõ ràng chuyện tiền bạc hay thời tiết ('wasn't funding or weather', loại H); khó khăn là hòa giải viên quá thân quen trong cùng cộng đồng.",
            "fixTip": "Bắt cụm phủ định loại trừ 'wasn't funding or weather—it was neutrality' trước khi đọc chi tiết câu lạc bộ cricket chung.",
            "vocabTags": [
              "neutrality",
              "neighbouring shires",
              "parish"
            ]
          },
          {
            "id": "d20261226-c1-2-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "detail_num",
            "prompt": "Speaker 3 (Miriam Goldstein) — Task 2: Primary obstacle encountered",
            "answer": "E",
            "evidence": "roughly forty percent of senior heads of year pushed back sharply, worrying that sitting in a circle stripped away the decisive sanction authority",
            "whyWrong": "Không phải chậm hồ sơ (D) hay thiếu ngân sách mùa vụ (H); 40% giáo viên khối kỳ cựu lo mất quyền xử phạt trực tiếp.",
            "fixTip": "Gắn con số 40% với nhóm 'senior heads of year' và cụm 'stripped away the decisive sanction authority'.",
            "vocabTags": [
              "heads of year",
              "sanction authority",
              "pushed back"
            ]
          },
          {
            "id": "d20261226-c1-2-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 (Derek Vaughn) — Task 2: Primary obstacle encountered",
            "answer": "C",
            "evidence": "forklift drivers worked split overnight rotations while dispatchers clocked daytime hours, making it almost impossible to gather both sides",
            "whyWrong": "Không nhắc đến hợp đồng bảo hiểm (A) hay báo chí địa phương (F); vướng mắc nằm ở lịch ca kíp ngày-đêm lệch nhau.",
            "fixTip": "Liên kết 'split overnight rotations' vs 'daytime hours' với 'Shift patterns prevented parties from meeting at the same hour'.",
            "vocabTags": [
              "split overnight rotations",
              "dispatchers",
              "overtime"
            ]
          },
          {
            "id": "d20261226-c1-2-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 (Hannah Byrne) — Task 2: Primary obstacle encountered",
            "answer": "H",
            "evidence": "market revenues plummeted every winter quarter, wiping out the discretionary fee pool earmarked to certify fresh co-mediators",
            "whyWrong": "Không hề có phàn nàn về ca làm (C) hay bảo hiểm (A); doanh thu chợ sụt giảm theo mùa đông khiến quỹ đào tạo hòa giải viên cạn kiệt.",
            "fixTip": "Cụm 'every winter quarter' + 'wiping out the discretionary fee pool' là phép diễn đạt C1 của 'Seasonal trade fluctuations left no spare budget'.",
            "vocabTags": [
              "winter quarter",
              "discretionary fee pool",
              "co-mediators"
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
    "durationMin": 40,
    "title": "Translational Loss in Literary Adaptation",
    "topic": "Literature & Aesthetics",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Three Extracts: What Vanishes Between Mediums",
        "instructions": "You will hear three different extracts in which translators, dramaturgs, and critics examine losses and compromises in literary adaptation. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "extractGroup": "e1",
            "qId": "d20261226-c2-1-q1",
            "speaker": "Dr. Beatrice Aldridge",
            "voice": "female_uk",
            "text": "Purists forever bewail the excised subplots when a sprawling nineteenth-century novel migrates to the screen, as though literary integrity resided in sheer page count. What genuinely evaporates isn't plot machinery—it's free indirect discourse, that mischievous narrative shimmer where nobody can quite tell whether a tart observation belongs to the heroine or to the narrator smirking behind her shoulder."
          },
          {
            "extractGroup": "e1",
            "qId": "d20261226-c2-1-q1",
            "speaker": "Julian Novak",
            "voice": "male_us",
            "text": "I couldn't agree more, yet directors keep reaching for voice-over whenever panic sets in—which is the aesthetic equivalent of pinning an explanatory placard onto a painting. Once spoken aloud, irony loses its plausible deniability; the camera can approximate that sly distance far better through framing, held silences, or letting a character misread an awkward glance."
          },
          {
            "extractGroup": "e1",
            "qId": "d20261226-c2-1-q2",
            "speaker": "Dr. Beatrice Aldridge",
            "voice": "female_uk",
            "text": "Still, audiences schooled on brisk dialogue sometimes resent visual ambiguity—if you refuse to spell out the narrator's verdict, viewers accuse the screenplay of muddle rather than restraint."
          },
          {
            "extractGroup": "e1",
            "qId": "d20261226-c2-1-q2",
            "speaker": "Julian Novak",
            "voice": "male_us",
            "text": "Then let them stew in productive uncertainty for five minutes. An adaptation that resolves every interpretive friction on the viewer's behalf isn't rendering the novel faithfully; it's domesticating it into something flatter and altogether safer."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c2-1-q3",
            "speaker": "Dr. Rowan Fraser",
            "voice": "male_au",
            "text": "When we staged the classical verse tragedy with live surtitles, our first draft reproduced every metrical metaphor verbatim—averaging twenty-four words per caption cue. Audience eye-tracking during dress rehearsals showed spectators spent nearly seventy percent of the climax staring upward at the LED lintel instead of watching the actors' faces."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c2-1-q3",
            "speaker": "Camilla Vermeer",
            "voice": "female_uk",
            "text": "Oh, that's catastrophic for a scene hinging on betrayal expressed through stillness. By pruning those lines down to eleven spare words per cue, did you not invite accusations from philologists that you were vandalising the poet's diction?"
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c2-1-q4",
            "speaker": "Dr. Rowan Fraser",
            "voice": "male_au",
            "text": "Naturally a couple of reviewers bristled before opening night, yet the task of a surtitle isn't to furnish a scholarly anthology hovering above the proscenium arch. It's a theatrical lens meant to recede behind spoken breath."
          },
          {
            "extractGroup": "e2",
            "qId": "d20261226-c2-1-q4",
            "speaker": "Camilla Vermeer",
            "voice": "female_uk",
            "text": "Quite—paradoxically, compressing the written gloss preserved far more of the original dramatic cadence precisely because the audience stopped treating the performance as a timed reading exercise."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c2-1-q5",
            "speaker": "Prof. Arthur Lin",
            "voice": "male_us",
            "text": "Critics often blame commercial syndication deadlines for flattening radio abridgements of modernist novels. From the scripts crossing my desk, the real culprit is an unexamined reverence for linear chronology—producers reorder fragmented memory loops into neat morning-to-evening sequences so commuters allegedly won't lose their bearings."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c2-1-q5",
            "speaker": "Fiona McBride",
            "voice": "female_au",
            "text": "Which is terribly condescending to listeners, given that contemporary radio drama audiences routinely juggle layered acoustic cues without blinking. Straightening a novel's temporal knots doesn't clarify its meaning; it amputates the very cognitive disorientation the author engineered."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c2-1-q6",
            "speaker": "Prof. Arthur Lin",
            "voice": "male_us",
            "text": "Precisely—the book isn't a puzzle waiting for a helpful editor to sort the pieces by sky colour. If a five-part broadcast omits a minor cousin's courtship, hardly a tear is shed; if it irons out the protagonist's fractured sense of time, nothing worth adapting survives."
          },
          {
            "extractGroup": "e3",
            "qId": "d20261226-c2-1-q6",
            "speaker": "Fiona McBride",
            "voice": "female_au",
            "text": "Sound design—echo decay, abrupt scene splices, overlapping footsteps—can actually carry that psychological instability far more viscerally than a tidy narrator reassuring listeners what year it is."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c2-1-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — A literary translator and a screenwriter debating interior monologue",
            "skill": "inference",
            "prompt": "What do both speakers imply about the challenge of adapting irony from prose to cinema?",
            "options": [
              "Audiences generally ignore facial expressions whenever literary dialogue is retained.",
              "Removing secondary subplots inevitably destroys a novel's satirical credibility.",
              "Explicit narration tends to flatten ambiguity that the page leaves delicately unresolved."
            ],
            "answer": 2,
            "evidence": "Once spoken aloud, irony loses its plausible deniability",
            "whyWrong": {
              "0": "Ngược lại, Julian cho rằng biểu cảm và ánh nhìn bị hiểu nhầm trên khung hình mới truyền tải sự mỉa mai tinh tế tốt hơn lời dẫn.",
              "1": "Beatrice bác bỏ ý cho rằng mất tuyến truyện phụ là tổn thất nghiêm trọng nhất ('What genuinely evaporates isn't plot machinery')."
            },
            "fixTip": "Ở cấp C2, chú ý cụm ẩn dụ sắc sảo 'loses its plausible deniability' — lời thuyết minh nói thẳng làm mất đi độ mơ hồ thú vị của văn bản gốc.",
            "vocabTags": [
              "free indirect discourse",
              "plausible deniability",
              "voice-over"
            ]
          },
          {
            "id": "d20261226-c2-1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How does Julian regard adaptations that remove all interpretive difficulty for viewers?",
            "options": [
              "They dilute the source text into a tamer, less challenging work.",
              "They rescue dense novels from alienating younger cinema-goers.",
              "They faithfully replicate the author's original structural restraint."
            ],
            "answer": 0,
            "evidence": "it's domesticating it into something flatter and altogether safer",
            "whyWrong": {
              "1": "Ông không hề tán thành việc đơn giản hóa để hút khán giả trẻ; ông khuyên cứ để người xem suy ngẫm trong 'productive uncertainty'.",
              "2": "Ông phủ nhận rõ ràng việc đó là trung thành với nguyên tác ('isn't rendering the novel faithfully')."
            },
            "fixTip": "Bắt cặp paraphrase học thuật: 'domesticating it into something flatter and altogether safer' ↔ 'dilute... into a tamer, less challenging work'.",
            "vocabTags": [
              "domesticating",
              "interpretive friction",
              "productive uncertainty"
            ]
          },
          {
            "id": "d20261226-c2-1-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — Two theatre dramaturgs discussing verse-drama surtitles",
            "skill": "detail_num",
            "prompt": "During dress rehearsals with the original twenty-four-word surtitles, roughly what share of the climax did viewers watch the screen instead of the stage?",
            "options": [
              "Twenty-four percent.",
              "Seventy percent.",
              "Eleven percent."
            ],
            "answer": 1,
            "evidence": "spectators spent nearly seventy percent of the climax staring upward at the LED lintel instead of watching the actors' faces",
            "whyWrong": {
              "0": "Con số 24 chỉ số từ trung bình mỗi lượt phụ đề ở bản nháp đầu, không phải tỷ lệ phần trăm thời gian nhìn màn hình.",
              "2": "Con số 11 chỉ số từ rút gọn sau khi biên tập lại phụ đề."
            },
            "fixTip": "Cả ba con số đều xuất hiện trong đoạn ngắn — luôn gắn chặt số với đơn vị đi kèm ('words per cue' vs 'percent of the climax').",
            "vocabTags": [
              "surtitles",
              "eye-tracking",
              "LED lintel"
            ]
          },
          {
            "id": "d20261226-c2-1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Why does Rowan dismiss complaints that his shorter surtitles betrayed the poet's language?",
            "options": [
              "Because surtitles are not meant to serve as a displayed literary edition competing with live acting.",
              "Because classical verse drama rarely relied on rhythmic cadence during emotional climaxes.",
              "Because philologists generally prefer modern prose paraphrases over rhymed verse."
            ],
            "answer": 0,
            "evidence": "the task of a surtitle isn't to furnish a scholarly anthology hovering above the proscenium arch",
            "whyWrong": {
              "1": "Ngược lại, Camilla nhấn mạnh chính nhờ rút gọn chữ mà nhịp điệu kịch tính gốc ('dramatic cadence') được bảo toàn hơn.",
              "2": "Không hề nói giới ngữ văn học thích bản diễn xuôi hiện đại; thực tế vài nhà phê bình đã phản ứng khó chịu."
            },
            "fixTip": "Nhận diện câu phủ định định nghĩa vai trò 'isn't to furnish a scholarly anthology' để loại các phương án bóp méo quan điểm về thơ cổ.",
            "vocabTags": [
              "scholarly anthology",
              "proscenium arch",
              "dramatic cadence"
            ]
          },
          {
            "id": "d20261226-c2-1-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — A radio dramatist and a comparative literature professor on abridged classics",
            "skill": "distractor",
            "prompt": "What does Professor Lin consider the main reason modernist novels lose their edge on radio?",
            "options": [
              "Tight commercial broadcast deadlines forcing hurried editing.",
              "Actors failing to articulate subtle regional accents accurately.",
              "Producers imposing tidy chronological order onto fragmented narratives."
            ],
            "answer": 2,
            "evidence": "the real culprit is an unexamined reverence for linear chronology—producers reorder fragmented memory loops into neat morning-to-evening sequences",
            "whyWrong": {
              "0": "Thời hạn phát sóng thương mại là nguyên nhân hay bị các nhà phê bình đổ lỗi nhầm, không phải thủ phạm thật sự theo giáo sư.",
              "1": "Giọng vùng miền của diễn viên không hề được đề cập trong đoạn trích."
            },
            "fixTip": "Phân biệt 'Critics often blame...' (bẫy) với 'the real culprit is...' (đáp án chuẩn) khi nghe tranh luận học thuật.",
            "vocabTags": [
              "linear chronology",
              "memory loops",
              "cognitive disorientation"
            ]
          },
          {
            "id": "d20261226-c2-1-q6",
            "num": 6,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "On what principle do both Professor Lin and Fiona agree regarding successful radio adaptation?",
            "options": [
              "Omitting minor family subplots ruins a listener's emotional investment.",
              "Preserving fractured subjective time matters more than retaining every peripheral event.",
              "Adding an omniscient narrator reassures commuters whenever flashbacks occur."
            ],
            "answer": 1,
            "evidence": "If a five-part broadcast omits a minor cousin's courtship, hardly a tear is shed; if it irons out the protagonist's fractured sense of time, nothing worth adapting survives",
            "whyWrong": {
              "0": "Giáo sư nói ngược lại: lược bỏ tuyến truyện phụ kiểu 'minor cousin's courtship' chẳng mấy ai tiếc nuối.",
              "2": "Fiona chế giễu lối thuyết minh 'reassuring listeners what year it is' và ưu tiên thiết kế âm thanh chồng lớp."
            },
            "fixTip": "Cặp mệnh đề điều kiện đối xứng 'If... hardly a tear is shed; if... nothing worth adapting survives' thể hiện rõ thang ưu tiên nghệ thuật.",
            "vocabTags": [
              "fractured sense of time",
              "echo decay",
              "peripheral"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Colloquium Paper: The Aesthetics of Translational Loss",
        "instructions": "You will hear Professor Evelyn Sinclair presenting a colloquium paper on translational loss and cultural refraction in literary adaptation. For questions 7–15, complete the sentences with a word or short phrase.",
        "formTitle": "Fidelity, Loss, and Afterlife in Literary Adaptation — Colloquium Notes",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-c2-1-q7",
            "speaker": "Prof. Evelyn Sinclair",
            "voice": "female_uk",
            "text": "Good afternoon. Literary historians often treat screen adaptation as a late-twentieth-century anxiety, yet theatrical borrowings surged much earlier: our archival catalogue logs one hundred and eighty-four stage versions of Gothic novels licensed in London alone between eighteen fifteen and eighteen forty-two—exceeding the sixty-two editions printed in France during the same span."
          },
          {
            "qId": "d20261226-c2-1-q8",
            "speaker": "Prof. Evelyn Sinclair",
            "voice": "female_uk",
            "text": "To talk lucidly about what drops out during transfer, critics distinguish plot erasure from register slippage—that subtle flattening where class-marked dialect, archaic hesitation, or regional wit dissolves into brisk, undifferentiated studio diction."
          },
          {
            "qId": "d20261226-c2-1-q9",
            "speaker": "Prof. Evelyn Sinclair",
            "voice": "female_uk",
            "text": "Many commentators still imagine that copyright holders are the fiercest barrier to bold formal reinterpretation. Comparing thirty estate files across two continents revealed instead that flagship book-club distributors vetoed unconventional endings far more routinely than authors' literary executors ever did."
          },
          {
            "qId": "d20261226-c2-1-q10",
            "speaker": "Prof. Evelyn Sinclair",
            "voice": "female_uk",
            "text": "Equally vital is questioning the moral vocabulary clinging to this debate. Serious adaptation theory does not demand mechanical equivalence between page and frame; a translation or screenplay becomes impoverished precisely when it apes superficial syntax while missing the original's animating friction."
          },
          {
            "qId": "d20261226-c2-1-q11",
            "speaker": "Prof. Evelyn Sinclair",
            "voice": "female_uk",
            "text": "Quantitative corpus comparisons underscore how drastically pacing shifts even in celebrated retellings. In our sample of twelve canonical modernist novels adapted into prestige miniseries, dialogue accounted for barely nineteen percent of the printed prose, yet swelled to fifty-eight percent of total verbal airtime on screen."
          },
          {
            "qId": "d20261226-c2-1-q12",
            "speaker": "Prof. Evelyn Sinclair",
            "voice": "female_uk",
            "text": "What fills the silence once omniscient prose disappears? Scholars speak of visual metonymy—letting a cracked porcelain teacup, an unmade collar, or a retreating rain-soaked umbrella bear the emotional compression that three paragraphs of introspective analysis previously shouldered."
          },
          {
            "qId": "d20261226-c2-1-q13",
            "speaker": "Prof. Evelyn Sinclair",
            "voice": "female_uk",
            "text": "Not every loss stems from cinema's appetite for spectacle; sometimes archival censorship does the pruning silently. Our collation of post-war bilingual anthologies uncovered forty-three lyric poems whose final stanzas were severed purely to satisfy cold-war import licences."
          },
          {
            "qId": "d20261226-c2-1-q14",
            "speaker": "Prof. Evelyn Sinclair",
            "voice": "female_uk",
            "text": "When testing audience memory six weeks after screening, we assumed ornate period costumes would dominate spectators' lasting impressions of a classic novel. Remarkably, recurring sound motifs—such as a hesitant cello phrase tied to unspoken regret—proved markedly more durable in recall interviews than lavish historical decor."
          },
          {
            "qId": "d20261226-c2-1-q15",
            "speaker": "Prof. Evelyn Sinclair",
            "voice": "female_uk",
            "text": "I would urge you, then, to retire the tired metaphor of 'betrayal'. Every compelling translation or adaptation operates as creative refraction: it inevitably loses certain wavelengths of the source, yet by bending the beam through a contemporary prism it reveals textures the original epoch could scarcely glimpse."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c2-1-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Between 1815 and 1842, London archives recorded ______ licensed stage adaptations of Gothic novels.",
            "hint": "Số nguyên",
            "answer": "184",
            "accept": [
              "184",
              "one hundred and eighty-four",
              "one hundred eighty-four"
            ],
            "evidence": "logs one hundred and eighty-four stage versions of Gothic novels licensed in London alone",
            "whyWrong": "Số 62 là số ấn bản in tại Pháp trong cùng giai đoạn, không phải số bản chuyển thể sân khấu ở London.",
            "fixTip": "Tách rõ đối tượng và địa điểm ('stage versions... in London' = 184 vs 'editions printed in France' = 62).",
            "vocabTags": [
              "archival catalogue",
              "Gothic novels",
              "stage versions"
            ]
          },
          {
            "id": "d20261226-c2-1-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "The loss of distinctive dialect and period tone in uniform dialogue is labelled ______.",
            "hint": "2 từ (thuật ngữ phê bình)",
            "answer": "register slippage",
            "accept": [
              "register slippage"
            ],
            "evidence": "critics distinguish plot erasure from register slippage—that subtle flattening where class-marked dialect, archaic hesitation, or regional wit dissolves",
            "whyWrong": "Xóa cốt truyện ('plot erasure') là khái niệm đối chiếu khác được nhắc ngay trước đó.",
            "fixTip": "Bắt thuật ngữ nằm giữa 'distinguish X from...' và dấu gạch ngang giải nghĩa ngay phía sau.",
            "vocabTags": [
              "register slippage",
              "plot erasure",
              "studio diction"
            ]
          },
          {
            "id": "d20261226-c2-1-q9",
            "num": 9,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Archival files showed ______ blocked daring narrative endings more frequently than literary estates.",
            "hint": "Cụm danh từ (3 từ)",
            "answer": "flagship book-club distributors",
            "accept": [
              "flagship book-club distributors",
              "book-club distributors",
              "book club distributors"
            ],
            "evidence": "flagship book-club distributors vetoed unconventional endings far more routinely than authors' literary executors ever did",
            "whyWrong": "Người giữ bản quyền hay đại diện di sản tác giả ('literary executors') chỉ là đối tượng bị nghi oan, không phải bên phủ quyết thường xuyên hơn.",
            "fixTip": "Từ 'instead' báo hiệu chủ thể bất ngờ: chú ý vế đứng trước 'vetoed unconventional endings far more routinely than...'.",
            "vocabTags": [
              "literary executors",
              "unconventional endings",
              "book-club distributors"
            ]
          },
          {
            "id": "d20261226-c2-1-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "Rigorous adaptation theory does not insist on ______ between written text and filmed version.",
            "hint": "2 từ",
            "answer": "mechanical equivalence",
            "accept": [
              "mechanical equivalence"
            ],
            "evidence": "Serious adaptation theory does not demand mechanical equivalence between page and frame",
            "whyWrong": "Cụm 'animating friction' là thứ cần giữ lại, không phải khái niệm bị phủ định bởi 'does not demand'.",
            "fixTip": "Khớp 'does not insist on' với 'does not demand' để bắt đúng cặp danh-tính từ chuyên ngành.",
            "vocabTags": [
              "mechanical equivalence",
              "superficial syntax",
              "animating friction"
            ]
          },
          {
            "id": "d20261226-c2-1-q11",
            "num": 11,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "In prestige miniseries adapted from modernist novels, spoken dialogue expanded to ______ percent of verbal airtime.",
            "hint": "Số phần trăm (vd: 50)",
            "answer": "58",
            "accept": [
              "58",
              "fifty-eight",
              "fifty eight",
              "58%"
            ],
            "evidence": "swelled to fifty-eight percent of total verbal airtime on screen",
            "whyWrong": "19% là tỷ lệ lời thoại trong văn xuôi gốc in trên sách, còn 12 là số lượng tiểu thuyết trong mẫu khảo sát.",
            "fixTip": "Theo dõi cặp đối chiếu 'accounted for X in prose, yet swelled to Y on screen' để chốt đúng con số Y.",
            "vocabTags": [
              "corpus comparisons",
              "verbal airtime",
              "modernist novels"
            ]
          },
          {
            "id": "d20261226-c2-1-q12",
            "num": 12,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Using evocative physical objects to carry unspoken inner states is known as ______.",
            "hint": "2 từ (thuật ngữ tu từ)",
            "answer": "visual metonymy",
            "accept": [
              "visual metonymy"
            ],
            "evidence": "Scholars speak of visual metonymy—letting a cracked porcelain teacup, an unmade collar, or a retreating rain-soaked umbrella bear the emotional compression",
            "whyWrong": "Đừng chép tên các ví dụ như 'porcelain teacup'; câu hỏi yêu cầu tên thuật ngữ học thuật chỉ thủ pháp đó.",
            "fixTip": "Cụm 'Scholars speak of...' luôn dẫn thẳng tới thuật ngữ khái quát hóa trước chuỗi ví dụ minh họa.",
            "vocabTags": [
              "visual metonymy",
              "emotional compression",
              "introspective analysis"
            ]
          },
          {
            "id": "d20261226-c2-1-q13",
            "num": 13,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Research into post-war bilingual anthologies identified ______ lyric poems stripped of their concluding stanzas.",
            "hint": "Số nguyên",
            "answer": "43",
            "accept": [
              "43",
              "forty-three",
              "forty three"
            ],
            "evidence": "uncovered forty-three lyric poems whose final stanzas were severed purely to satisfy cold-war import licences",
            "whyWrong": "Chú ý câu không nhắc con số nào khác gần đó, nhưng cần nghe chính xác cách phát âm 'forty-three' tránh nhầm 'thirty-three' hoặc 'fourteen'.",
            "fixTip": "Rèn phản xạ tách phụ âm đầu và trọng âm giữa 'forty-three' (43) với 'thirty-four' hay 'fourteen' khi nghe tốc độ CPE.",
            "vocabTags": [
              "bilingual anthologies",
              "lyric poems",
              "stanzas"
            ]
          },
          {
            "id": "d20261226-c2-1-q14",
            "num": 14,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Six weeks post-screening, ______ lingered more strongly in viewers' memories than period interiors.",
            "hint": "3 từ (yếu tố âm nhạc)",
            "answer": "recurring sound motifs",
            "accept": [
              "recurring sound motifs",
              "sound motifs"
            ],
            "evidence": "recurring sound motifs—such as a hesitant cello phrase tied to unspoken regret—proved markedly more durable in recall interviews than lavish historical decor",
            "whyWrong": "Trang phục cổ trang cầu kỳ ('ornate period costumes') là giả định ban đầu của nhóm nghiên cứu chứ không phải yếu tố được nhớ lâu nhất.",
            "fixTip": "Chờ từ 'Remarkably' để ghi đúng chủ thể đối lập với giả thuyết sai 'we assumed ornate period costumes would dominate'.",
            "vocabTags": [
              "sound motifs",
              "historical decor",
              "recall interviews"
            ]
          },
          {
            "id": "d20261226-c2-1-q15",
            "num": 15,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Professor Sinclair urges critics to replace the idea of 'betrayal' with the concept of ______.",
            "hint": "2 từ (ẩn dụ quang học)",
            "answer": "creative refraction",
            "accept": [
              "creative refraction"
            ],
            "evidence": "Every compelling translation or adaptation operates as creative refraction",
            "whyWrong": "Ẩn dụ 'betrayal' là cách gọi cũ mà bà kêu gọi từ bỏ ('retire the tired metaphor'), không phải khái niệm thay thế.",
            "fixTip": "Trong kết luận bài giảng C2, cụm sau 'operates as...' thường gói gọn luận đề chính mà diễn giả muốn người nghe ghi nhớ.",
            "vocabTags": [
              "creative refraction",
              "contemporary prism",
              "wavelengths"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Scholarly Roundtable: Authorship, Ghosts, and Afterlives",
        "instructions": "You will hear an extended conversation with Dr. Renata Morales, a translation theorist and literary biographer. For questions 16–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "d20261226-c2-1-q16",
            "speaker": "Alistair Finch",
            "voice": "male_uk",
            "text": "Renata, your monograph argues that translators should stop masquerading as panes of spotless glass. Surely readers still buy a classic novel hoping to commune directly with the original author's voice, unmediated by a modern intermediary?"
          },
          {
            "qId": "d20261226-c2-1-q16",
            "speaker": "Dr. Renata Morales",
            "voice": "female_us",
            "text": "That romantic longing is entirely understandable—and entirely illusory. Every lexical choice carries the fingerprints of the translator's century, gender, and idiom; pretending invisibility simply masks those judgements behind seamless fluency, turning an interpretive act into something falsely natural. Honest craftsmanship announces its mediation rather than smuggling it beneath polite prose."
          },
          {
            "qId": "d20261226-c2-1-q17",
            "speaker": "Alistair Finch",
            "voice": "male_uk",
            "text": "When novelists themselves collaborate closely with screenwriters on an adaptation, does their presence protect the work from translational loss—or complicate matters further?"
          },
          {
            "qId": "d20261226-c2-1-q17",
            "speaker": "Dr. Renata Morales",
            "voice": "female_us",
            "text": "Paradoxically, authorial oversight rarely safeguards a book's deepest tensions. Writers who have lived beside their own manuscript for a decade aren't necessarily its sharpest readers; they frequently sand down precisely the unsettling contradictions that gave the text its afterlife, chasing the tidy clarity they wish they had achieved in print."
          },
          {
            "qId": "d20261226-c2-1-q18",
            "speaker": "Alistair Finch",
            "voice": "male_uk",
            "text": "Let's test that against machine-assisted literary translation, which publishers now hail as a cost-saving bridge for under-translated languages. Does it merely accelerate draft preparation?"
          },
          {
            "qId": "d20261226-c2-1-q18",
            "speaker": "Dr. Renata Morales",
            "voice": "female_us",
            "text": "Draft acceleration sounds innocuous until you notice what statistical fluency privileges. Algorithms gravitate instinctively toward the most probable phrasing, smoothing away idiosyncratic syntax, deliberate clumsiness, or syntactic stammers. A translator paid merely to 'polish' such output is invited to repair grammatical blemishes while leaving an eerily homogenised voice unexamined."
          },
          {
            "qId": "d20261226-c2-1-q19",
            "speaker": "Alistair Finch",
            "voice": "male_uk",
            "text": "In your final chapter, you defend 'unfaithful' retellings—transposing an Edwardian drawing-room drama into contemporary Lagos or Seoul—against charges of cultural opportunism."
          },
          {
            "qId": "d20261226-c2-1-q19",
            "speaker": "Dr. Renata Morales",
            "voice": "female_us",
            "text": "Only where the relocation performs genuine social friction. Swapping crinolines for skyscrapers merely as cosmetic wallpaper produces shallow novelty. Where transplantation succeeds, it resurrects structural anxieties—inheritance, deference, precarious status—that museum-piece costume dramas quietly embalmed beneath soft candlelight."
          },
          {
            "qId": "d20261226-c2-1-q20",
            "speaker": "Alistair Finch",
            "voice": "male_uk",
            "text": "So if translational loss is inescapable, what separates a haunting adaptation from a merely forgettable footnote?"
          },
          {
            "qId": "d20261226-c2-1-q20",
            "speaker": "Dr. Renata Morales",
            "voice": "female_us",
            "text": "Not the inventory of scenes rescued, and certainly not reverence measured by footnotes. It's whether the new work accepts accountability for its omissions—mourning what cannot cross the border while forging an independent aesthetic urgency potent enough to compel viewers back to the original page."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c2-1-q16",
            "num": 16,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "Why does Dr. Morales reject the ideal of the 'invisible' literary translator?",
            "options": [
              "Smooth translations legally weaken the original author's estate copyright.",
              "Claiming invisibility merely hides inevitable interpretive choices behind polished prose.",
              "Modern readers strongly prefer lengthy translator prefaces over uncluttered stories.",
              "Historical texts cannot be understood without updating every proper noun."
            ],
            "answer": 1,
            "evidence": "pretending invisibility simply masks those judgements behind seamless fluency, turning an interpretive act into something falsely natural",
            "whyWrong": {
              "0": "Không có yếu tố luật bản quyền nào được nhắc tới trong luận điểm này.",
              "2": "Bà không khẳng định độc giả thích lời tựa dài hơn câu chuyện chính.",
              "3": "Không đề xuất hiện đại hóa mọi danh từ riêng trong văn bản cổ."
            },
            "fixTip": "Bắt cặp ẩn dụ đối lập 'pretending invisibility' vs 'announces its mediation' để nắm lập luận chống lại ảo tưởng trung tính tuyệt đối.",
            "vocabTags": [
              "seamless fluency",
              "mediation",
              "interpretive act"
            ]
          },
          {
            "id": "d20261226-c2-1-q17",
            "num": 17,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What counter-intuitive observation does Dr. Morales make about authors adapting their own books?",
            "options": [
              "They usually demand higher licensing royalties than independent screenwriters.",
              "They prefer keeping secondary dialogues untouched regardless of film runtime.",
              "They refuse to consult editors once theatrical drafts enter production.",
              "Their closeness often leads them to smooth away valuable ambiguities rather than preserve them."
            ],
            "answer": 3,
            "evidence": "they frequently sand down precisely the unsettling contradictions that gave the text its afterlife",
            "whyWrong": {
              "0": "Tiền bản quyền tác giả không xuất hiện trong phần trả lời.",
              "1": "Ngược lại, bà chỉ ra tác giả thường tự cắt gọt bớt mâu thuẫn vốn làm tác phẩm sống lâu hơn.",
              "2": "Không hề đề cập việc từ chối tham khảo biên tập viên khi vào sản xuất."
            },
            "fixTip": "Nghe động từ ẩn dụ 'sand down' (= mài phẳng) sau lời phủ định 'rarely safeguards' để nắm đúng nghịch lý.",
            "vocabTags": [
              "authorial oversight",
              "sand down",
              "unsettling contradictions"
            ]
          },
          {
            "id": "d20261226-c2-1-q18",
            "num": 18,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What deeper risk does Dr. Morales associate with post-editing machine-translated fiction?",
            "options": [
              "It quietly eliminates unusual stylistic quirks in favour of predictable phrasing.",
              "It multiplies factual errors about historical dates inside scholarly notes.",
              "It discourages publishers from commissioning contemporary paperback covers.",
              "It violates bilateral treaties protecting endangered regional dialects."
            ],
            "answer": 0,
            "evidence": "Algorithms gravitate instinctively toward the most probable phrasing, smoothing away idiosyncratic syntax, deliberate clumsiness, or syntactic stammers",
            "whyWrong": {
              "1": "Không nói máy dịch làm sai lệch ngày tháng lịch sử trong chú thích học thuật.",
              "2": "Thiết kế bìa sách không hề được nhắc đến.",
              "3": "Không đề cập hiệp ước song phương bảo vệ phương ngữ."
            },
            "fixTip": "Chú ý hậu quả của 'statistical fluency': cái bị mất đi là cú pháp lập dị và dấu ấn riêng ('idiosyncratic syntax').",
            "vocabTags": [
              "statistical fluency",
              "idiosyncratic syntax",
              "post-editing"
            ]
          },
          {
            "id": "d20261226-c2-1-q19",
            "num": 19,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "When does Dr. Morales believe relocating a classic story to a new culture succeeds artistically?",
            "options": [
              "When visual designers substitute period costumes solely for exotic glamour.",
              "When actors deliver archaic lines verbatim inside ultramodern architecture.",
              "When the new setting revitalises enduring social tensions hidden in traditional costume pieces.",
              "When adaptations remove all references to wealth and inherited class status."
            ],
            "answer": 2,
            "evidence": "it resurrects structural anxieties—inheritance, deference, precarious status—that museum-piece costume dramas quietly embalmed",
            "whyWrong": {
              "0": "Bà bác bỏ kiểu thay trang phục thuần túy làm nền trang trí ('cosmetic wallpaper').",
              "1": "Không đề xuất giữ nguyên câu thoại cổ trong tòa nhà hiện đại.",
              "3": "Ngược lại, bà muốn làm sống lại chính những lo âu về thừa kế và địa vị xã hội."
            },
            "fixTip": "Liên kết 'resurrects structural anxieties' đối lập với 'quietly embalmed beneath soft candlelight' (= ướp xác dưới ánh nến êm dịu).",
            "vocabTags": [
              "cosmetic wallpaper",
              "embalmed",
              "structural anxieties"
            ]
          },
          {
            "id": "d20261226-c2-1-q20",
            "num": 20,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "According to Dr. Morales, what ultimately defines an enduring literary adaptation?",
            "options": [
              "Rescuing the highest possible proportion of chapters from the source text.",
              "Acknowledging what is lost while building vital artistic force of its own.",
              "Supplying scholarly footnotes inside accompanying cinema programmes.",
              "Guaranteeing viewers never feel the need to reopen the original novel."
            ],
            "answer": 1,
            "evidence": "mourning what cannot cross the border while forging an independent aesthetic urgency potent enough to compel viewers back to the original page",
            "whyWrong": {
              "0": "Bà bác bỏ tiêu chí đếm số cảnh giữ lại ('Not the inventory of scenes rescued').",
              "2": "Bà gạt bỏ lối đo lòng tôn kính bằng chú thích ('not reverence measured by footnotes').",
              "3": "Trái lại, bản chuyển thể xuất sắc phải thôi thúc người xem quay lại đọc nguyên tác."
            },
            "fixTip": "Tách rõ hai mệnh đề bác bỏ đầu câu ('Not..., and certainly not...') khỏi định nghĩa tích cực sau 'It's whether...'.",
            "vocabTags": [
              "aesthetic urgency",
              "omissions",
              "inventory of scenes"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Multiple Matching: Five Practitioners on Adaptation Loss",
        "instructions": "You will hear five short extracts in which practitioners discuss adapting literary works into new media or languages. Complete both tasks while listening. For questions 21–25 (Task 1), choose from the list (A–H) the specific element each speaker found hardest to preserve. For questions 26–30 (Task 2), choose from the list (A–H) the attitude or conclusion each speaker expresses afterwards.",
        "multiExtract": true,
        "taskOneTitle": "Task 1 — Element hardest to preserve in adaptation (Q21–Q25)",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "Comic puns built on multiple meanings of archaic spellings"
          },
          {
            "key": "B",
            "text": "Subtle shifts in social register signalled by pronoun choice"
          },
          {
            "key": "C",
            "text": "Deliberate silences separating unanswered questions in dialogue"
          },
          {
            "key": "D",
            "text": "Visual rhythm created by unconventional page typography"
          },
          {
            "key": "E",
            "text": "An unreliable narrator's contradictory memory fragments"
          },
          {
            "key": "F",
            "text": "Regional folk-song refrains woven into ordinary prose"
          },
          {
            "key": "G",
            "text": "Layered footnotes mocking the protagonist's academic vanity"
          },
          {
            "key": "H",
            "text": "Dense botanical names evoking a vanished rural landscape"
          }
        ],
        "taskTwoTitle": "Task 2 — Speaker's attitude or eventual conclusion (Q26–Q30)",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "Regrets yielding to nervous executives who demanded simplification"
          },
          {
            "key": "B",
            "text": "Accepts that inventing a parallel cultural idiom beats literal imitation"
          },
          {
            "key": "C",
            "text": "Feels vindicated after initially hostile critics revised their stance"
          },
          {
            "key": "D",
            "text": "Believes pairing performance with a printed booklet resolves most tension"
          },
          {
            "key": "E",
            "text": "Doubts future adaptations should attempt such formal experiments"
          },
          {
            "key": "F",
            "text": "Notes an unexpected surge of scholarly interest in the neglected original"
          },
          {
            "key": "G",
            "text": "Wonders whether digital formats will render translators redundant"
          },
          {
            "key": "H",
            "text": "Maintains that losing total clarity paradoxically sharpened emotional impact"
          }
        ],
        "script": [
          {
            "extractGroup": "s1",
            "qId": "d20261226-c2-1-q21",
            "qIds": [
              "d20261226-c2-1-q21",
              "d20261226-c2-1-q26"
            ],
            "speaker": "Hugo Pemberton",
            "voice": "male_uk",
            "text": "Adapting a psychological novella written from the vantage point of a self-deceiving archivist nearly broke our writers' room. The dialogue wasn't archaic, nor were the settings exotic; the devilish problem was conveying mutually incompatible recollections of the same dinner without tipping our hand with clumsy flashback tints. We ultimately left two contradictory shots unresolved in the final cut—and far from baffling audiences, stripping away tidy certainty seemed to make the grief ache far longer after the credits rolled."
          },
          {
            "extractGroup": "s2",
            "qId": "d20261226-c2-1-q22",
            "qIds": [
              "d20261226-c2-1-q22",
              "d20261226-c2-1-q27"
            ],
            "speaker": "Tessa Halstead",
            "voice": "female_au",
            "text": "Everyone warned me that translating a seventeenth-century satirical comedy into modern English would flatten the political barbs. Surprisingly, the politics travelled effortlessly—what nearly defeated me were nested wordplays turning on obsolete vowel spellings printed side by side in the folio. Rather than smuggling clunky approximations into the actors' mouths, I kept straight playable lines onstage while tucking crisp glosses into the lobby programme booklet, which freed spectators to enjoy both immediacy and archival wit without resentment."
          },
          {
            "extractGroup": "s3",
            "qId": "d20261226-c2-1-q23",
            "qIds": [
              "d20261226-c2-1-q23",
              "d20261226-c2-1-q28"
            ],
            "speaker": "Gabriel Ortiz",
            "voice": "male_us",
            "text": "The comic campus novel I adapted for a six-episode streaming drama didn't owe its bite to obscure slang or poetry—its deadpan sting lived inside thirty-two wry marginal notes where an unseen editor gently punctured the hero's pomposity. Initially I wanted an intrusive visual banner flashing those jabs onscreen; nervous network notes persuaded me to drop them and fold one-liners into casual café chatter instead. Looking back two years later, caving in robbed the series of its sharpest ironic spine."
          },
          {
            "extractGroup": "s4",
            "qId": "d20261226-c2-1-q24",
            "qIds": [
              "d20261226-c2-1-q24",
              "d20261226-c2-1-q29"
            ],
            "speaker": "Dr. Ingrid Holm",
            "voice": "female_uk",
            "text": "When staging an austere Nordic chamber play, I discovered that English rehearsal rooms instinctively rushed every blank pause as though empty air meant a forgotten cue. Preserving those aching four-beat silences between evasive questions demanded relentless discipline—actors had to hold a glance without filling the gap with comforting nods. Ticket sales remained modest, yet university reading groups suddenly flooded the bookshop demanding the long-out-of-print translation I had feared nobody would ever revisit."
          },
          {
            "extractGroup": "s5",
            "qId": "d20261226-c2-1-q25",
            "qIds": [
              "d20261226-c2-1-q25",
              "d20261226-c2-1-q30"
            ],
            "speaker": "Benedict Rowe",
            "voice": "male_au",
            "text": "I was hired to render an island memoir steeped in harvest ballad choruses drifting invisibly through ordinary family arguments. A literal dictionary rendering left those refrains sounding stiff as museum labels—even though purists swore anything looser amounted to vandalism. In the end, I borrowed cadences from coastal sea shanties familiar to our target audience, and I'm thoroughly reconciled to that leap: echoing the social resonance of a homegrown song honours the memoir far better than dead verbal fidelity ever could."
          }
        ],
        "questions": [
          {
            "id": "d20261226-c2-1-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 (Hugo Pemberton) — Task 1: Element hardest to preserve",
            "answer": "E",
            "evidence": "conveying mutually incompatible recollections of the same dinner without tipping our hand",
            "whyWrong": "Ông bác bỏ chuyện ngôn từ cổ (A) hay bối cảnh lạ; thách thức là tái hiện những ký ức mâu thuẫn của người kể chuyện thiếu đáng tin.",
            "fixTip": "Nối 'self-deceiving archivist' + 'mutually incompatible recollections' với 'An unreliable narrator's contradictory memory fragments'.",
            "vocabTags": [
              "self-deceiving archivist",
              "incompatible recollections",
              "flashback tints"
            ]
          },
          {
            "id": "d20261226-c2-1-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "paraphrase",
            "prompt": "Speaker 2 (Tessa Halstead) — Task 1: Element hardest to preserve",
            "answer": "A",
            "evidence": "nested wordplays turning on obsolete vowel spellings printed side by side in the folio",
            "whyWrong": "Châm biếm chính trị được dịch dễ dàng; cái làm cô bí nhất là lối chơi chữ dựa trên chính tả nguyên âm cổ.",
            "fixTip": "Ghép paraphrase: 'nested wordplays' ↔ 'comic puns' và 'obsolete vowel spellings' ↔ 'archaic spellings'.",
            "vocabTags": [
              "obsolete vowel spellings",
              "nested wordplays",
              "folio"
            ]
          },
          {
            "id": "d20261226-c2-1-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "negation",
            "prompt": "Speaker 3 (Gabriel Ortiz) — Task 1: Element hardest to preserve",
            "answer": "G",
            "evidence": "thirty-two wry marginal notes where an unseen editor gently punctured the hero's pomposity",
            "whyWrong": "Gabriel phủ nhận vai trò của tiếng lóng hay thơ ca (loại A/F); nét đặc trưng khó giữ là loạt chú thích lề giễu nhại sự tự phụ của nhân vật chính.",
            "fixTip": "Chú ý 'didn't owe its bite to obscure slang or poetry—its deadpan sting lived inside thirty-two wry marginal notes'.",
            "vocabTags": [
              "marginal notes",
              "pomposity",
              "deadpan sting"
            ]
          },
          {
            "id": "d20261226-c2-1-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "inference",
            "prompt": "Speaker 4 (Dr. Ingrid Holm) — Task 1: Element hardest to preserve",
            "answer": "C",
            "evidence": "Preserving those aching four-beat silences between evasive questions demanded relentless discipline",
            "whyWrong": "Không nói tới phông chữ trình bày trang sách (D) hay tên thực vật cổ (H); khó khăn là giữ những khoảng lặng dài bốn nhịp giữa các câu hỏi né tránh.",
            "fixTip": "Liên hệ 'four-beat silences between evasive questions' với 'Deliberate silences separating unanswered questions in dialogue'.",
            "vocabTags": [
              "chamber play",
              "four-beat silences",
              "evasive questions"
            ]
          },
          {
            "id": "d20261226-c2-1-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 (Benedict Rowe) — Task 1: Element hardest to preserve",
            "answer": "F",
            "evidence": "harvest ballad choruses drifting invisibly through ordinary family arguments",
            "whyWrong": "Đừng nhầm với B (đại từ xưng hô) hay H (tên cây cỏ); thách thức là các điệp khúc dân ca mùa gặt lồng ghép trong hội thoại gia đình.",
            "fixTip": "Đồng nghĩa trực tiếp: 'harvest ballad choruses' ↔ 'Regional folk-song refrains'.",
            "vocabTags": [
              "harvest ballad",
              "refrains",
              "sea shanties"
            ]
          },
          {
            "id": "d20261226-c2-1-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 (Hugo Pemberton) — Task 2: Speaker's attitude or conclusion",
            "answer": "H",
            "evidence": "stripping away tidy certainty seemed to make the grief ache far longer after the credits rolled",
            "whyWrong": "Không hề hối tiếc nhượng bộ lãnh đạo (A) hay nói về sách in kèm (D); ông thấy việc từ bỏ sự rõ ràng gọn gàng làm cảm xúc đau đáu sâu hơn.",
            "fixTip": "Cặp ý 'stripping away tidy certainty' ↔ 'losing total clarity' và 'make the grief ache far longer' ↔ 'sharpened emotional impact'.",
            "vocabTags": [
              "tidy certainty",
              "unresolved",
              "credits rolled"
            ]
          },
          {
            "id": "d20261226-c2-1-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "negation",
            "prompt": "Speaker 2 (Tessa Halstead) — Task 2: Speaker's attitude or conclusion",
            "answer": "D",
            "evidence": "tucking crisp glosses into the lobby programme booklet, which freed spectators to enjoy both immediacy and archival wit",
            "whyWrong": "Cô không cho rằng công nghệ số sẽ thay thế dịch giả (G) hay hoài nghi thử nghiệm hình thức (E); việc kết hợp diễn sống với tập chương trình in sẵn giải quyết gọn căng thẳng.",
            "fixTip": "Nghe vế phủ định 'Rather than smuggling clunky approximations...' để bám đúng giải pháp 'lobby programme booklet'.",
            "vocabTags": [
              "crisp glosses",
              "programme booklet",
              "immediacy"
            ]
          },
          {
            "id": "d20261226-c2-1-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "detail_num",
            "prompt": "Speaker 3 (Gabriel Ortiz) — Task 2: Speaker's attitude or conclusion",
            "answer": "A",
            "evidence": "Looking back two years later, caving in robbed the series of its sharpest ironic spine",
            "whyWrong": "Không phải giới phê bình đổi ý (C) hay tăng nhu cầu học thuật (F); hai năm sau anh vẫn tiếc vì đã nhượng bộ đề xuất làm đơn giản hóa của đài.",
            "fixTip": "Thành ngữ 'caving in' (= nhượng bộ dưới áp lực) + 'nervous network notes' khớp chính xác với lựa chọn A.",
            "vocabTags": [
              "caving in",
              "ironic spine",
              "network notes"
            ]
          },
          {
            "id": "d20261226-c2-1-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "inference",
            "prompt": "Speaker 4 (Dr. Ingrid Holm) — Task 2: Speaker's attitude or conclusion",
            "answer": "F",
            "evidence": "university reading groups suddenly flooded the bookshop demanding the long-out-of-print translation",
            "whyWrong": "Doanh thu vé chỉ khiêm tốn, không hề nhắc nhà phê bình rút lại chỉ trích (C); kết quả bất ngờ là giới học thuật đổ xô tìm đọc bản dịch cũ bị lãng quên.",
            "fixTip": "Cụm 'university reading groups... demanding the long-out-of-print translation' thể hiện đúng 'unexpected surge of scholarly interest in the neglected original'.",
            "vocabTags": [
              "long-out-of-print",
              "reading groups",
              "bookshop"
            ]
          },
          {
            "id": "d20261226-c2-1-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 (Benedict Rowe) — Task 2: Speaker's attitude or conclusion",
            "answer": "B",
            "evidence": "echoing the social resonance of a homegrown song honours the memoir far better than dead verbal fidelity ever could",
            "whyWrong": "Ông không hề nghi ngờ tương lai các thử nghiệm (E) hay tiếc nuối nhượng bộ (A); ông hài lòng vì dùng chất liệu dân ca tương đương tốt hơn dịch sát từng chữ.",
            "fixTip": "Cụm 'thoroughly reconciled to that leap' cùng phép đối chiếu 'social resonance of a homegrown song' vs 'dead verbal fidelity' chốt đáp án B.",
            "vocabTags": [
              "social resonance",
              "homegrown song",
              "dead verbal fidelity"
            ]
          }
        ]
      }
    ]
  }
];
})();

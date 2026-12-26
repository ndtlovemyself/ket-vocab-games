/*
 * CEFR Listening A1 (Starters / Movers) — 5 Original Practice Tests (60 Questions)
 * 100% original Cambridge A1-format scripts, questions, distractors & Vietnamese diagnostics.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.A1 = [
    /* =====================================================================
     * TEST 1: Daily Greetings & Family Plans
     * ===================================================================== */
    {
      id: "a1-t1",
      level: "A1",
      index: 1,
      free: true,
      title: "Daily Greetings & Family Plans",
      topic: "Family & Daily Life",
      durationMin: 8,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Family Dialogues",
          instructions: "Nghe 4 đoạn hội thoại ngắn và chọn đáp án đúng (A, B hoặc C) cho mỗi câu hỏi.",
          script: [
            { qId: "a1-t1-q1", speaker: "Anna", voice: "female_uk", text: "Hi Ben! Is dinner at six o'clock tonight?" },
            { qId: "a1-t1-q1", speaker: "Ben", voice: "male_uk", text: "Mum said six o'clock before, actually she just called and moved it to seven o'clock." },
            { qId: "a1-t1-q1", speaker: "Anna", voice: "female_uk", text: "Okay, great! I have more time to finish my drawing." },

            { qId: "a1-t1-q2", speaker: "Lucy", voice: "female_us", text: "Good afternoon, Dad. How is Grandma going to Uncle Sam's house?" },
            { qId: "a1-t1-q2", speaker: "Dad", voice: "male_us", text: "It is a nice sunny street, so she goes on foot with my brother." },
            { qId: "a1-t1-q2", speaker: "Lucy", voice: "female_us", text: "That's nice! Walking is good for them." },

            { qId: "a1-t1-q3", speaker: "Mum", voice: "female_au", text: "Good morning, Grandpa. Are we ready for breakfast?" },
            { qId: "a1-t1-q3", speaker: "Grandpa", voice: "male_au", text: "I have bread and eggs on the table, but we don't have any milk left." },
            { qId: "a1-t1-q3", speaker: "Mum", voice: "female_au", text: "Alright, I will buy a bottle from the shop now." },

            { qId: "a1-t1-q4", speaker: "Anna", voice: "female_uk", text: "Morning, Grandpa! Look at my big bag and boots." },
            { qId: "a1-t1-q4", speaker: "Grandpa", voice: "male_au", text: "Wow, Anna! Where are you going with your parents today?" },
            { qId: "a1-t1-q4", speaker: "Anna", voice: "female_uk", text: "We are going to see the cows, sheep, and little yellow ducks!" }
          ],
          questions: [
            {
              id: "a1-t1-q1",
              prompt: "What time is dinner tonight?",
              options: ["6:00", "7:00", "8:00"],
              answer: 1,
              skill: "distractor",
              evidence: "actually she just called and moved it to seven o'clock",
              whyWrong: {
                0: "6:00 là giờ ban đầu mẹ nói trước khi đổi lịch.",
                2: "8:00 hoàn toàn không được nhắc tới trong đoạn hội thoại."
              },
              fixTip: "Nghe kỹ từ chuyển ý 'actually' và cụm 'moved it to' để bắt đúng giờ mới.",
              vocabTags: ["dinner", "seven o'clock", "moved it"]
            },
            {
              id: "a1-t1-q2",
              prompt: "How does Grandma get to Uncle Sam's house?",
              options: ["By bus", "By car", "She walks"],
              answer: 2,
              skill: "paraphrase",
              evidence: "so she goes on foot with my brother",
              whyWrong: {
                0: "Không ai nhắc tới xe buýt trong đoạn hội thoại này.",
                1: "Bố không nói bà đi ô tô mà nói đi bộ cùng chú."
              },
              fixTip: "Ghi nhớ cụm đồng nghĩa: 'go on foot' có nghĩa là 'walk' (đi bộ).",
              vocabTags: ["on foot", "walk", "sunny street"]
            },
            {
              id: "a1-t1-q3",
              prompt: "What do Mum and Grandpa need to buy for breakfast?",
              options: ["Milk", "Bread", "Eggs"],
              answer: 0,
              skill: "negation",
              evidence: "we don't have any milk left",
              whyWrong: {
                1: "Bánh mì đã có sẵn trên bàn rồi.",
                2: "Trứng cũng đã có sẵn trên bàn nên không cần mua."
              },
              fixTip: "Chú ý cụm phủ định 'don't have any ... left' (không còn chút nào) để chọn thứ bị thiếu.",
              vocabTags: ["breakfast", "milk", "bread and eggs"]
            },
            {
              id: "a1-t1-q4",
              prompt: "Where is Anna going today?",
              options: ["To the zoo", "To school", "To a farm"],
              answer: 2,
              skill: "inference",
              evidence: "see the cows, sheep, and little yellow ducks",
              whyWrong: {
                0: "Sở thú thường có sư tử hay voi, còn bò, cừu, vịt là vật nuôi nông trại.",
                1: "Anna đi cùng bố mẹ xem động vật chứ không đi học."
              },
              fixTip: "Gom các gợi ý như 'boots', 'cows', 'sheep', 'ducks' để suy ra địa điểm là nông trại.",
              vocabTags: ["cows", "sheep", "ducks", "boots"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Voicemail Note Completion",
          instructions: "Nghe tin nhắn thoại của dì Lisa và điền MỘT từ hoặc số vào mỗi chỗ trống.",
          formTitle: "Notes: Aunt Lisa's Family Picnic",
          script: [
            { qId: "a1-t1-q5", speaker: "Aunt Lisa", voice: "female_au", text: "Hello everyone! It's Aunt Lisa calling about our family picnic on Saturday." },
            { qId: "a1-t1-q5", speaker: "Aunt Lisa", voice: "female_au", text: "Please come to the park at ten thirty in the morning so we can find a good table." },
            { qId: "a1-t1-q6", speaker: "Aunt Lisa", voice: "female_au", text: "Let's meet near the West Gate. I'll spell that for you: W-E-S-T." },
            { qId: "a1-t1-q7", speaker: "Aunt Lisa", voice: "female_au", text: "First I thought we could eat sandwiches, but Grandpa is bringing pizza instead. So could you bring some fruit?" },
            { qId: "a1-t1-q8", speaker: "Aunt Lisa", voice: "female_au", text: "Oh, and please don't bring a ball. Our little dog always runs away with it! See you on Saturday!" }
          ],
          questions: [
            {
              id: "a1-t1-q5",
              prompt: "Meeting time: ______ in the morning",
              answer: "10:30",
              accept: ["10:30", "10.30", "ten thirty", "half past ten", "10:30 am", "10:30am"],
              hint: "Một mốc giờ buổi sáng (dạng số như 9:15)",
              skill: "detail_num",
              evidence: "at ten thirty in the morning",
              whyWrong: "Dễ nghe nhầm 'ten thirty' (10:30) thành 'ten thirteen' (10:13) hoặc bỏ sót phần phút.",
              fixTip: "Nghe kỹ đuôi '-ty' ở 'thirty' để phân biệt rõ 30 phút với 13 phút.",
              vocabTags: ["picnic", "ten thirty", "morning"]
            },
            {
              id: "a1-t1-q6",
              prompt: "Place to meet: near the ______ Gate",
              answer: "West",
              accept: ["West", "west"],
              hint: "Tên một hướng được đánh vần từng chữ cái",
              skill: "detail_num",
              evidence: "meet near the West Gate. I'll spell that for you: W-E-S-T",
              whyWrong: "Dễ viết sai 'West' thành 'East' hoặc 'Best' nếu không theo dõi phần đánh vần.",
              fixTip: "Ghi ngay từng chữ cái khi người nói đọc chậm W-E-S-T.",
              vocabTags: ["gate", "spell", "west"]
            },
            {
              id: "a1-t1-q7",
              prompt: "What to bring: some ______",
              answer: "fruit",
              accept: ["fruit", "some fruit"],
              hint: "Một nhóm đồ ăn tươi ngọt (1 từ)",
              skill: "distractor",
              evidence: "So could you bring some fruit?",
              whyWrong: "Dễ điền nhầm 'sandwiches' (ý cũ) hoặc 'pizza' (món ông nội mang đi).",
              fixTip: "Tách rõ người nói muốn bạn mang gì bằng cách nghe cụm câu hỏi 'could you bring...'.",
              vocabTags: ["sandwiches", "pizza", "fruit"]
            },
            {
              id: "a1-t1-q8",
              prompt: "Do NOT bring: a ______",
              answer: "ball",
              accept: ["ball", "a ball"],
              hint: "Một món đồ chơi ngoài trời (1 từ)",
              skill: "negation",
              evidence: "please don't bring a ball",
              whyWrong: "Đừng điền 'dog' vì chó là lý do không được mang đồ vật đó tới công viên.",
              fixTip: "Bắt từ ngay sau câu mệnh lệnh phủ định 'please don't bring a...'.",
              vocabTags: ["don't bring", "ball", "dog"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Sunday at Home",
          instructions: "Nghe cuộc trò chuyện giữa Ben và em gái Anna về ngày Chủ nhật và chọn đáp án đúng (A, B hoặc C).",
          script: [
            { qId: "a1-t1-q9", speaker: "Ben", voice: "male_uk", text: "Hi Anna! What are we doing on Sunday with Mum and Dad?" },
            { qId: "a1-t1-q9", speaker: "Anna", voice: "female_uk", text: "Well, in the morning we can tidy our bedrooms and help Dad clean the kitchen." },
            { qId: "a1-t1-q10", speaker: "Ben", voice: "male_uk", text: "Is Lucy coming to play with us in the afternoon?" },
            { qId: "a1-t1-q10", speaker: "Anna", voice: "female_uk", text: "Not early. She has a guitar lesson every Sunday after lunch." },
            { qId: "a1-t1-q11", speaker: "Ben", voice: "male_uk", text: "Oh okay. My feet are hurting and I feel very sleepy after football today." },
            { qId: "a1-t1-q11", speaker: "Anna", voice: "female_uk", text: "Poor you! Let's sit on the sofa and watch a cartoon before bed." },
            { qId: "a1-t1-q12", speaker: "Ben", voice: "male_uk", text: "Yes, please! And on Sunday night, let's all eat soup and bread together at the table." },
            { qId: "a1-t1-q12", speaker: "Anna", voice: "female_uk", text: "That sounds wonderful. A quiet family Sunday is the best!" }
          ],
          questions: [
            {
              id: "a1-t1-q9",
              prompt: "What are Ben and Anna mainly talking about?",
              options: ["Sunday plans with their family", "A birthday party at school", "A new bike shop"],
              answer: 0,
              skill: "main_idea",
              evidence: "What are we doing on Sunday with Mum and Dad?",
              whyWrong: {
                1: "Hai anh em không nhắc tới sinh nhật hay trường học.",
                2: "Không có cửa hàng xe đạp nào xuất hiện trong bài nghe."
              },
              fixTip: "Nghe câu hỏi mở đầu đoạn hội thoại để nắm ngay chủ đề chính của bài.",
              vocabTags: ["Sunday", "tidy", "family"]
            },
            {
              id: "a1-t1-q10",
              prompt: "What does Lucy do on Sunday afternoon?",
              options: ["She cooks lunch", "She learns music", "She plays football"],
              answer: 1,
              skill: "paraphrase",
              evidence: "She has a guitar lesson every Sunday after lunch",
              whyWrong: {
                0: "Từ 'lunch' chỉ để nói thời điểm sau bữa trưa, không phải Lucy nấu ăn.",
                2: "Người chơi bóng đá là Ben, không phải Lucy."
              },
              fixTip: "Liên kết 'guitar lesson' (buổi học đàn ghi-ta) với cách diễn đạt 'learns music'.",
              vocabTags: ["guitar lesson", "after lunch", "Sunday"]
            },
            {
              id: "a1-t1-q11",
              prompt: "How does Ben feel right now?",
              options: ["Angry", "Tired", "Hungry"],
              answer: 1,
              skill: "inference",
              evidence: "My feet are hurting and I feel very sleepy after football today",
              whyWrong: {
                0: "Ben nói chuyện vui vẻ, không hề tức giận.",
                2: "Ben chưa nhắc tới chuyện đói bụng mà muốn nghỉ ngơi."
              },
              fixTip: "Kết hợp hai chi tiết 'feet are hurting' và 'sleepy' để suy ra Ben đang mệt.",
              vocabTags: ["hurting", "sleepy", "sofa"]
            },
            {
              id: "a1-t1-q12",
              prompt: "What do Ben and Anna want most on Sunday?",
              options: ["To go shopping all day", "To invite ten friends", "To have a quiet family meal"],
              answer: 2,
              skill: "main_idea",
              evidence: "A quiet family Sunday is the best",
              whyWrong: {
                0: "Hai anh em không lên kế hoạch đi mua sắm cả ngày.",
                1: "Chỉ có gia đình cùng ăn tối yên tĩnh chứ không mời mười người bạn."
              },
              fixTip: "Đọc kỹ câu chốt cuối cùng vì ý chính thường được lặp lại ở phần kết.",
              vocabTags: ["quiet", "family meal", "together"]
            }
          ]
        }
      ]
    },

    /* =====================================================================
     * TEST 2: Shopping at the Corner Market
     * ===================================================================== */
    {
      id: "a1-t2",
      level: "A1",
      index: 2,
      free: true,
      title: "Shopping at the Corner Market",
      topic: "Food & Shopping",
      durationMin: 8,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: At the Market Stalls",
          instructions: "Nghe 4 đoạn hội thoại ngắn ở chợ và chọn đáp án đúng (A, B hoặc C).",
          script: [
            { qId: "a1-t2-q1", speaker: "Woman", voice: "female_uk", text: "Quick, look at the clock! It is five fifty-five and the market closes in five minutes." },
            { qId: "a1-t2-q1", speaker: "Shopkeeper", voice: "male_uk", text: "Please come to the desk now. I can help you pay." },

            { qId: "a1-t2-q2", speaker: "Man", voice: "male_us", text: "Hello! I usually buy white bread, actually give me two loaves of brown bread today." },
            { qId: "a1-t2-q2", speaker: "Baker", voice: "female_us", text: "Here you go. Nice and warm from the oven!" },

            { qId: "a1-t2-q3", speaker: "Mum", voice: "female_au", text: "Let's see... I need butter and six eggs. I don't need any sugar today because we still have lots at home." },
            { qId: "a1-t2-q3", speaker: "Shopkeeper", voice: "male_uk", text: "Okay, I'll put the butter and eggs in your bag." },

            { qId: "a1-t2-q4", speaker: "Leo", voice: "male_au", text: "Are these strawberries good?" },
            { qId: "a1-t2-q4", speaker: "Baker", voice: "female_us", text: "Oh yes! We picked them from the farm early this morning." }
          ],
          questions: [
            {
              id: "a1-t2-q1",
              prompt: "Why does the woman want to hurry?",
              options: ["She lost her bag", "It is starting to rain", "The market is closing soon"],
              answer: 2,
              skill: "inference",
              evidence: "the market closes in five minutes",
              whyWrong: {
                0: "Không có chi tiết nào nói người phụ nữ bị mất túi.",
                1: "Đoạn hội thoại không nhắc tới thời tiết hay cơn mưa."
              },
              fixTip: "Nghe câu có 'look at the clock' và số phút còn lại để đoán lý do vội vàng.",
              vocabTags: ["clock", "closes", "five minutes"]
            },
            {
              id: "a1-t2-q2",
              prompt: "Which bread does the man buy today?",
              options: ["Brown bread", "White bread", "Sweet bread"],
              answer: 0,
              skill: "distractor",
              evidence: "actually give me two loaves of brown bread today",
              whyWrong: {
                1: "Bánh mì trắng là loại anh ta thường mua, nhưng hôm nay đổi sang bánh mì nâu.",
                2: "Không ai nhắc tới bánh mì ngọt trong cuộc đối thoại."
              },
              fixTip: "Cẩn thận với thói quen cũ sau từ 'usually' và đợi món chốt sau 'actually'.",
              vocabTags: ["white bread", "brown bread", "loaves"]
            },
            {
              id: "a1-t2-q3",
              prompt: "Which item does the mother NOT buy?",
              options: ["Butter", "Sugar", "Eggs"],
              answer: 1,
              skill: "negation",
              evidence: "I don't need any sugar today",
              whyWrong: {
                0: "Bơ có trong danh sách cần mua của người mẹ.",
                2: "Người mẹ có mua sáu quả trứng cho gia đình."
              },
              fixTip: "Chú ý từ in hoa 'NOT' trong câu hỏi và khớp với câu phủ định 'don't need'.",
              vocabTags: ["butter", "eggs", "sugar"]
            },
            {
              id: "a1-t2-q4",
              prompt: "What does the seller say about the strawberries?",
              options: ["They are very fresh", "They are very small", "They are very cheap"],
              answer: 0,
              skill: "paraphrase",
              evidence: "We picked them from the farm early this morning",
              whyWrong: {
                1: "Người bán không hề mô tả kích thước của dâu tây.",
                2: "Giá tiền của dâu tây không được nhắc tới."
              },
              fixTip: "Hái ngay sáng sớm ('picked early this morning') đồng nghĩa với rất tươi ('fresh').",
              vocabTags: ["strawberries", "picked", "early this morning"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Corner Market Announcement",
          instructions: "Nghe thông báo của cửa hàng Corner Market và điền MỘT từ hoặc số vào chỗ trống.",
          formTitle: "Notice: Corner Market Special Day",
          script: [
            { qId: "a1-t2-q5", speaker: "Mr. Grant", voice: "male_au", text: "Welcome to Corner Market! On Saturday, we open our doors at eight fifteen in the morning." },
            { qId: "a1-t2-q6", speaker: "Mr. Grant", voice: "male_au", text: "If you need help finding bread or cakes, please ask for Mr. Grant. That's G-R-A-N-T." },
            { qId: "a1-t2-q7", speaker: "Mr. Grant", voice: "male_au", text: "Spend fifteen pounds today and we give you a green bag without paying." },
            { qId: "a1-t2-q8", speaker: "Mr. Grant", voice: "male_au", text: "Remember, first we planned cheap cheese on Thursday, but now our cheese sale is on Friday! Thank you for shopping with us." }
          ],
          questions: [
            {
              id: "a1-t2-q5",
              prompt: "Saturday opening time: ______ a.m.",
              answer: "8:15",
              accept: ["8:15", "8.15", "eight fifteen", "quarter past eight"],
              hint: "Một mốc giờ buổi sáng (số)",
              skill: "detail_num",
              evidence: "open our doors at eight fifteen in the morning",
              whyWrong: "Dễ nghe nhầm 'eight fifteen' (8:15) thành 'eight fifty' (8:50).",
              fixTip: "Chú ý trọng âm cuối ở 'fif-TEEN' để biết chắc là 15 phút chứ không phải 50.",
              vocabTags: ["open", "eight fifteen", "morning"]
            },
            {
              id: "a1-t2-q6",
              prompt: "Manager to ask for: Mr. ______",
              answer: "Grant",
              accept: ["Grant", "grant"],
              hint: "Họ của người quản lý được đánh vần",
              skill: "detail_num",
              evidence: "please ask for Mr. Grant. That's G-R-A-N-T",
              whyWrong: "Dễ viết nhầm thành 'Grand' vì âm cuối /t/ và /d/ gần giống nhau.",
              fixTip: "Nghe chữ cái cuối cùng khi người nói đánh vần G-R-A-N-T.",
              vocabTags: ["manager", "ask for", "spell"]
            },
            {
              id: "a1-t2-q7",
              prompt: "Free gift with £15 shopping: a green ______",
              answer: "bag",
              accept: ["bag", "a bag", "green bag", "shopping bag"],
              hint: "Vật dùng để đựng đồ đi chợ (1 từ)",
              skill: "paraphrase",
              evidence: "give you a green bag without paying",
              whyWrong: "Đừng điền 'fifteen' hoặc 'pounds' vì câu hỏi đã ghi sẵn mức £15 rồi.",
              fixTip: "Nhớ cụm 'without paying' (không phải trả tiền) đồng nghĩa với 'free gift'.",
              vocabTags: ["free", "without paying", "green bag"]
            },
            {
              id: "a1-t2-q8",
              prompt: "Cheese sale day: ______",
              answer: "Friday",
              accept: ["Friday", "friday"],
              hint: "Một thứ trong tuần",
              skill: "distractor",
              evidence: "but now our cheese sale is on Friday",
              whyWrong: "Thứ Năm (Thursday) là dự định cũ trước khi cửa hàng đổi lịch.",
              fixTip: "Đợi thông tin sau cụm 'but now' để chốt đúng ngày giảm giá.",
              vocabTags: ["cheese", "sale", "Friday"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Shopping with Dad",
          instructions: "Nghe cuộc trò chuyện giữa Mia và bố tại chợ rồi chọn đáp án đúng (A, B hoặc C).",
          script: [
            { qId: "a1-t2-q9", speaker: "Dad", voice: "male_uk", text: "Come on, Mia! We need tomatoes, pasta, and apples for dinner tonight." },
            { qId: "a1-t2-q9", speaker: "Mia", voice: "female_uk", text: "Okay, Dad! I can hold the shopping list for you." },
            { qId: "a1-t2-q10", speaker: "Mia", voice: "female_uk", text: "Look at that big birthday cake by the window! Can we buy it?" },
            { qId: "a1-t2-q10", speaker: "Dad", voice: "male_uk", text: "Sorry, Mia. I didn't bring enough money for that big cake today." },
            { qId: "a1-t2-q11", speaker: "Mia", voice: "female_uk", text: "That's fine. Oh yum, yellow bananas! I ate two before breakfast, and I want one more right now!" },
            { qId: "a1-t2-q11", speaker: "Dad", voice: "male_uk", text: "Haha, alright, let's put a bunch in the basket." },
            { qId: "a1-t2-q12", speaker: "Dad", voice: "male_uk", text: "We have everything on our list now. Let's pay here." },
            { qId: "a1-t2-q12", speaker: "Mia", voice: "female_uk", text: "And then let's walk home quickly and cook dinner together before Mum gets back!" }
          ],
          questions: [
            {
              id: "a1-t2-q9",
              prompt: "Why are Mia and Dad at the market?",
              options: ["To meet Mum", "To buy food for dinner", "To look for a pet"],
              answer: 1,
              skill: "main_idea",
              evidence: "We need tomatoes, pasta, and apples for dinner tonight",
              whyWrong: {
                0: "Mẹ không đi chợ mà đang trên đường về nhà sau.",
                2: "Không có thú cưng nào được nhắc tới trong chợ."
              },
              fixTip: "Lắng nghe câu đầu tiên nêu rõ mục đích đi chợ của hai bố con.",
              vocabTags: ["shopping list", "tomatoes", "dinner"]
            },
            {
              id: "a1-t2-q10",
              prompt: "Why does Dad not buy the big cake?",
              options: ["He dislikes sweet food", "The cake is too old", "He doesn't have enough money"],
              answer: 2,
              skill: "negation",
              evidence: "I didn't bring enough money for that big cake today",
              whyWrong: {
                0: "Bố không nói rằng mình ghét đồ ngọt.",
                1: "Chiếc bánh trông rất ngon chứ không bị cũ."
              },
              fixTip: "Nghe rõ phủ định quá khứ 'didn't bring enough money' để bắt đúng lý do.",
              vocabTags: ["big cake", "enough money", "window"]
            },
            {
              id: "a1-t2-q11",
              prompt: "How does Mia feel about bananas?",
              options: ["She loves them", "She thinks they are sour", "She never eats them"],
              answer: 0,
              skill: "inference",
              evidence: "I ate two before breakfast, and I want one more right now",
              whyWrong: {
                1: "Mia khen ngon ('yum') chứ không chê chuối chua.",
                2: "Mia đã ăn hai quả trước bữa sáng rồi nên không phải chưa từng ăn."
              },
              fixTip: "Cảm thán 'Oh yum!' kèm việc ăn liên tục cho thấy Mia rất thích chuối.",
              vocabTags: ["bananas", "yum", "basket"]
            },
            {
              id: "a1-t2-q12",
              prompt: "What will Mia and Dad do after paying?",
              options: ["Eat at a cafe", "Visit Grandma", "Go home and make dinner"],
              answer: 2,
              skill: "main_idea",
              evidence: "walk home quickly and cook dinner together before Mum gets back",
              whyWrong: {
                0: "Hai bố con không ghé quán cà phê sau khi tính tiền.",
                1: "Bà không xuất hiện trong kế hoạch buổi tối này."
              },
              fixTip: "Tập trung vào câu kết luận cuối hội thoại để nắm bước hành động tiếp theo.",
              vocabTags: ["walk home", "cook dinner", "pay"]
            }
          ]
        }
      ]
    },

    /* =====================================================================
     * TEST 3: My Classroom & School Timetable
     * ===================================================================== */
    {
      id: "a1-t3",
      level: "A1",
      index: 3,
      free: false,
      title: "My Classroom & School Timetable",
      topic: "School & Study",
      durationMin: 9,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: In the Classroom",
          instructions: "Nghe 4 đoạn hội thoại ngắn ở trường học và chọn đáp án đúng (A, B hoặc C).",
          script: [
            { qId: "a1-t3-q1", speaker: "Oliver", voice: "male_uk", text: "Excuse me, Miss Green. Is our English class in Room Four?" },
            { qId: "a1-t3-q1", speaker: "Miss Green", voice: "female_uk", text: "It is usually in Room Four, but today we are moving to Room Seven." },

            { qId: "a1-t3-q2", speaker: "Clara", voice: "female_us", text: "Oliver, do you have everything in your school bag?" },
            { qId: "a1-t3-q2", speaker: "Oliver", voice: "male_uk", text: "Let me look. I have my blue pen and my notebook, but I don't have my ruler." },

            { qId: "a1-t3-q3", speaker: "Hugo", voice: "male_us", text: "Do you like maths this term, Clara?" },
            { qId: "a1-t3-q3", speaker: "Clara", voice: "female_us", text: "Yes! I find maths really easy this year." },

            { qId: "a1-t3-q4", speaker: "Mr. Patel", voice: "male_au", text: "Alright class, please close your books and put on your trainers." },
            { qId: "a1-t3-q4", speaker: "Lily", voice: "female_au", text: "Yay! Are we running outside on the grass field?" }
          ],
          questions: [
            {
              id: "a1-t3-q1",
              prompt: "Which room is the English class in today?",
              options: ["Room 4", "Room 7", "Room 10"],
              answer: 1,
              skill: "distractor",
              evidence: "today we are moving to Room Seven",
              whyWrong: {
                0: "Phòng 4 là phòng học thường lệ, không phải phòng hôm nay.",
                2: "Phòng 10 không được nhắc tới trong đoạn hội thoại."
              },
              fixTip: "Nghe kỹ từ 'usually' (thường lệ) rồi chọn con số mới sau 'but today'.",
              vocabTags: ["English class", "usually", "Room Seven"]
            },
            {
              id: "a1-t3-q2",
              prompt: "What is NOT inside Oliver's bag?",
              options: ["A blue pen", "A notebook", "A ruler"],
              answer: 2,
              skill: "negation",
              evidence: "I don't have my ruler",
              whyWrong: {
                0: "Oliver có cây bút xanh trong cặp.",
                1: "Oliver cũng có sẵn quyển vở ghi chép."
              },
              fixTip: "Nghe kỹ phần liệt kê sau liên từ 'but' và dạng phủ định 'don't have'.",
              vocabTags: ["school bag", "notebook", "ruler"]
            },
            {
              id: "a1-t3-q3",
              prompt: "What does Clara think about maths?",
              options: ["It is simple", "It is boring", "It is very hard"],
              answer: 0,
              skill: "paraphrase",
              evidence: "I find maths really easy this year",
              whyWrong: {
                1: "Clara không nói môn toán nhàm chán.",
                2: "'Hard' mang nghĩa trái ngược hoàn toàn với 'easy'."
              },
              fixTip: "Ghi nhớ cặp từ đồng nghĩa A1: 'easy' và 'simple' (dễ, đơn giản).",
              vocabTags: ["maths", "easy", "simple"]
            },
            {
              id: "a1-t3-q4",
              prompt: "Which lesson is the class starting next?",
              options: ["Art", "Sport", "Music"],
              answer: 1,
              skill: "inference",
              evidence: "put on your trainers",
              whyWrong: {
                0: "Học mỹ thuật không cần đi giày thể thao chạy ra bãi cỏ.",
                2: "Không có dụng cụ âm nhạc hay bài hát nào được nhắc tới."
              },
              fixTip: "Kết nối gợi ý 'trainers' (giày thể thao) và 'running outside' để suy ra tiết thể dục.",
              vocabTags: ["trainers", "grass field", "sport"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Friday Timetable Notes",
          instructions: "Nghe thông báo buổi sáng của cô giáo và điền MỘT từ hoặc số vào chỗ trống.",
          formTitle: "Class 3B: Friday Timetable Notes",
          script: [
            { qId: "a1-t3-q5", speaker: "Miss Green", voice: "female_uk", text: "Good morning, Class 3B! Here are your notes for Friday." },
            { qId: "a1-t3-q5", speaker: "Miss Green", voice: "female_uk", text: "First, our art lesson starts at half past nine, right after reading." },
            { qId: "a1-t3-q6", speaker: "Miss Green", voice: "female_uk", text: "Second, our new music teacher is Miss Clark. I will spell her name: C-L-A-R-K." },
            { qId: "a1-t3-q7", speaker: "Miss Green", voice: "female_uk", text: "For music today, you don't need to bring a pencil. Just bring your singing books!" },
            { qId: "a1-t3-q8", speaker: "Miss Green", voice: "female_uk", text: "Finally, we usually eat lunch in the hall, but the hall floor is wet today, so lunch is in the garden." }
          ],
          questions: [
            {
              id: "a1-t3-q5",
              prompt: "Art lesson starts at: ______",
              answer: "9:30",
              accept: ["9:30", "9.30", "half past nine", "nine thirty"],
              hint: "Một mốc giờ (dạng số)",
              skill: "detail_num",
              evidence: "art lesson starts at half past nine",
              whyWrong: "Dễ nhầm 'half past nine' thành 'nine o'clock' hoặc 'nine fifteen'.",
              fixTip: "Nhớ quy tắc đọc giờ: 'half past + số giờ' luôn là giờ rưỡi (:30).",
              vocabTags: ["art lesson", "half past nine", "timetable"]
            },
            {
              id: "a1-t3-q6",
              prompt: "New music teacher: Miss ______",
              answer: "Clark",
              accept: ["Clark", "clark"],
              hint: "Tên cô giáo được đánh vần",
              skill: "detail_num",
              evidence: "new music teacher is Miss Clark. I will spell her name: C-L-A-R-K",
              whyWrong: "Dễ viết thiếu chữ 'k' hoặc thay bằng chữ 'e' ở cuối tên.",
              fixTip: "Viết theo từng âm chữ cái C-L-A-R-K khi nghe cô giáo đánh vần.",
              vocabTags: ["music teacher", "spell", "Miss Clark"]
            },
            {
              id: "a1-t3-q7",
              prompt: "Do NOT bring to music: a ______",
              answer: "pencil",
              accept: ["pencil", "a pencil"],
              hint: "Một đồ dùng học tập (1 từ)",
              skill: "negation",
              evidence: "you don't need to bring a pencil",
              whyWrong: "Sách hát ('singing books') là thứ CẦN mang, không phải thứ không cần.",
              fixTip: "Phân biệt rõ câu phủ định 'don't need to bring' với câu dặn mang theo.",
              vocabTags: ["don't need", "pencil", "singing books"]
            },
            {
              id: "a1-t3-q8",
              prompt: "Lunch place today: the ______",
              answer: "garden",
              accept: ["garden", "the garden", "school garden"],
              hint: "Một nơi ngoài trời trong trường (1 từ)",
              skill: "distractor",
              evidence: "so lunch is in the garden",
              whyWrong: "Hội trường ('hall') là nơi ăn thường ngày nhưng hôm nay sàn bị ướt.",
              fixTip: "Nghe nguyên nhân sau 'but' và chốt địa điểm mới đứng sau chữ 'so'.",
              vocabTags: ["hall", "wet", "garden"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: After-School Plans",
          instructions: "Nghe cuộc trò chuyện giữa Hugo và Lily sau giờ học rồi chọn đáp án đúng (A, B hoặc C).",
          script: [
            { qId: "a1-t3-q9", speaker: "Hugo", voice: "male_us", text: "Hi Lily! Can we look at our school timetable together? I want to pick a club." },
            { qId: "a1-t3-q9", speaker: "Lily", voice: "female_au", text: "Sure! I love talking about school subjects and afternoon clubs." },
            { qId: "a1-t3-q10", speaker: "Hugo", voice: "male_us", text: "Are you free to join chess club on Tuesday?" },
            { qId: "a1-t3-q10", speaker: "Lily", voice: "female_au", text: "Oh no, I go to the swimming pool every week on the day after Monday." },
            { qId: "a1-t3-q11", speaker: "Hugo", voice: "male_us", text: "Look at the time! It's already five o'clock and I still have three pages of history to write tonight!" },
            { qId: "a1-t3-q11", speaker: "Lily", voice: "female_au", text: "Don't worry, Hugo. You write very fast when you focus." },
            { qId: "a1-t3-q12", speaker: "Lily", voice: "female_au", text: "Hey, I'm free tomorrow after school. Want to study together in the library?" },
            { qId: "a1-t3-q12", speaker: "Hugo", voice: "male_us", text: "Yes, let's meet in the library at four o'clock! That will be a big help." }
          ],
          questions: [
            {
              id: "a1-t3-q9",
              prompt: "What are Hugo and Lily mainly talking about?",
              options: ["School subjects and clubs", "A trip to the beach", "Their favourite food"],
              answer: 0,
              skill: "main_idea",
              evidence: "talking about school subjects and afternoon clubs",
              whyWrong: {
                1: "Không có chuyến đi biển nào được nhắc đến.",
                2: "Hai bạn không nói chuyện về đồ ăn yêu thích."
              },
              fixTip: "Nghe hai câu đầu để bắt gọn nội dung bao trùm toàn đoạn hội thoại.",
              vocabTags: ["timetable", "subjects", "clubs"]
            },
            {
              id: "a1-t3-q10",
              prompt: "When does Lily go swimming?",
              options: ["Monday", "Wednesday", "Tuesday"],
              answer: 2,
              skill: "paraphrase",
              evidence: "on the day after Monday",
              whyWrong: {
                0: "Thứ Hai đứng trước chứ không phải ngày sau thứ Hai.",
                1: "Thứ Tư cách thứ Hai hai ngày."
              },
              fixTip: "Giải mã nhanh cụm diễn đạt 'the day after Monday' chính là thứ Ba (Tuesday).",
              vocabTags: ["swimming pool", "Monday", "Tuesday"]
            },
            {
              id: "a1-t3-q11",
              prompt: "Why is Hugo worried?",
              options: ["He lost his notebook", "He has a lot of homework", "He missed the school bus"],
              answer: 1,
              skill: "inference",
              evidence: "I still have three pages of history to write tonight",
              whyWrong: {
                0: "Hugo không làm mất quyển vở nào.",
                2: "Không ai nhắc tới chuyện lỡ xe buýt trường."
              },
              fixTip: "Câu than 'already five o'clock' cùng ba trang lịch sử cho thấy Hugo lo nhiều bài tập.",
              vocabTags: ["five o'clock", "history", "write tonight"]
            },
            {
              id: "a1-t3-q12",
              prompt: "What do Hugo and Lily decide to do tomorrow?",
              options: ["Study together in the library", "Play tennis in the park", "Go swimming together"],
              answer: 0,
              skill: "main_idea",
              evidence: "Want to study together in the library?",
              whyWrong: {
                1: "Cả hai không rủ nhau chơi quần vợt ở công viên.",
                2: "Chỉ Lily đi bơi vào thứ Ba chứ không rủ Hugo đi chung."
              },
              fixTip: "Nghe lời đồng ý chốt ở hai câu cuối cùng để xác định quyết định chung.",
              vocabTags: ["tomorrow", "study together", "library"]
            }
          ]
        }
      ]
    },

    /* =====================================================================
     * TEST 4: Weekend Weather & Park Activities
     * ===================================================================== */
    {
      id: "a1-t4",
      level: "A1",
      index: 4,
      free: false,
      title: "Weekend Weather & Park Activities",
      topic: "Weather & Free Time",
      durationMin: 9,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Weather & Park Talk",
          instructions: "Nghe 4 đoạn hội thoại ngắn về thời tiết và công viên rồi chọn đáp án đúng (A, B hoặc C).",
          script: [
            { qId: "a1-t4-q1", speaker: "Mum", voice: "female_au", text: "Zoe, put on your sun hat and glasses! The sky is blue and it feels very hot outside." },
            { qId: "a1-t4-q1", speaker: "Zoe", voice: "female_uk", text: "Great! I love weather like this." },

            { qId: "a1-t4-q2", speaker: "Jake", voice: "male_uk", text: "Let's ride our bikes in the park this afternoon." },
            { qId: "a1-t4-q2", speaker: "Max", voice: "male_us", text: "Good idea, actually it is really windy today. Let's fly a kite instead!" },

            { qId: "a1-t4-q3", speaker: "Zoe", voice: "female_uk", text: "Can we swim in the lake after lunch, Mum?" },
            { qId: "a1-t4-q3", speaker: "Mum", voice: "female_au", text: "No, sorry. We can't swim in the lake today because the water is too cold." },

            { qId: "a1-t4-q4", speaker: "Chloe", voice: "female_us", text: "Oh Jake, you forgot your boots and your socks are all wet!" },
            { qId: "a1-t4-q4", speaker: "Jake", voice: "male_uk", text: "I know! Even my big umbrella didn't keep my feet dry." }
          ],
          questions: [
            {
              id: "a1-t4-q1",
              prompt: "What is the weather like today?",
              options: ["Sunny and warm", "Cloudy and cool", "Snowy and icy"],
              answer: 0,
              skill: "paraphrase",
              evidence: "The sky is blue and it feels very hot outside",
              whyWrong: {
                1: "Trời không nhiều mây hay mát lạnh.",
                2: "Không có tuyết hay băng trong cuộc trò chuyện."
              },
              fixTip: "Liên hệ 'sun hat', 'blue sky' và 'very hot' với cách diễn đạt 'sunny and warm'.",
              vocabTags: ["sun hat", "blue sky", "hot"]
            },
            {
              id: "a1-t4-q2",
              prompt: "What will Jake and Max do this afternoon?",
              options: ["Ride bikes", "Play football", "Fly a kite"],
              answer: 2,
              skill: "distractor",
              evidence: "Let's fly a kite instead",
              whyWrong: {
                0: "Đạp xe chỉ là ý định ban đầu của Jake trước khi Max đổi kế hoạch.",
                1: "Bóng đá không hề được nhắc đến."
              },
              fixTip: "Để ý cặp từ chuyển hướng quen thuộc 'actually ... instead'.",
              vocabTags: ["windy", "fly a kite", "instead"]
            },
            {
              id: "a1-t4-q3",
              prompt: "What can Zoe NOT do in the park today?",
              options: ["Have lunch", "Swim in the lake", "Walk near the trees"],
              answer: 1,
              skill: "negation",
              evidence: "We can't swim in the lake today",
              whyWrong: {
                0: "Bữa trưa vẫn diễn ra bình thường trước khi nghĩ tới chuyện bơi.",
                2: "Mẹ không cấm đi dạo gần hàng cây."
              },
              fixTip: "Nghe kỹ âm /t/ trong từ 'can't' để phân biệt điều bị cấm.",
              vocabTags: ["can't", "swim", "cold"]
            },
            {
              id: "a1-t4-q4",
              prompt: "What is the weather like outside?",
              options: ["It is raining", "It is sunny", "It is foggy"],
              answer: 0,
              skill: "inference",
              evidence: "Even my big umbrella didn't keep my feet dry",
              whyWrong: {
                1: "Trời nắng không làm ướt tất và không cần mang ô to.",
                2: "Sương mù không phải nguyên nhân khiến tất ướt sũng."
              },
              fixTip: "Từ khóa 'umbrella' (cây ô) và 'socks are all wet' (tất ướt) chỉ thẳng ra trời đang mưa.",
              vocabTags: ["boots", "umbrella", "wet"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Weekend Park Club Message",
          instructions: "Nghe tin nhắn thoại của câu lạc bộ công viên và điền MỘT từ hoặc số vào chỗ trống.",
          formTitle: "Weekend Park Club Message",
          script: [
            { qId: "a1-t4-q5", speaker: "Coach Sam", voice: "male_au", text: "Hi everyone! This is Coach Sam from the Weekend Park Club." },
            { qId: "a1-t4-q5", speaker: "Coach Sam", voice: "male_au", text: "Our Fun Run is on Saturday, the twelfth of April." },
            { qId: "a1-t4-q6", speaker: "Coach Sam", voice: "male_au", text: "If you come by bus, take bus number forty-two straight to Green Park." },
            { qId: "a1-t4-q7", speaker: "Coach Sam", voice: "male_au", text: "It gets chilly near the trees, so please put on a warm jacket." },
            { qId: "a1-t4-q8", speaker: "Coach Sam", voice: "male_au", text: "Last year we gave out hot tea after the run, but this weekend we are serving hot chocolate instead!" }
          ],
          questions: [
            {
              id: "a1-t4-q5",
              prompt: "Fun Run date: Saturday, ______ April",
              answer: "12",
              accept: ["12", "12th", "twelfth", "twelve"],
              hint: "Ngày trong tháng tư (số)",
              skill: "detail_num",
              evidence: "Saturday, the twelfth of April",
              whyWrong: "Dễ nhầm số thứ tự 'twelfth' (12) với 'twentieth' (20) hoặc 'two' (2).",
              fixTip: "Nhớ âm đầu /tw/ và âm /l/ ở 'twelfth' ứng với ngày 12.",
              vocabTags: ["Fun Run", "twelfth", "April"]
            },
            {
              id: "a1-t4-q6",
              prompt: "Bus number to Green Park: ______",
              answer: "42",
              accept: ["42", "forty-two", "forty two"],
              hint: "Số tuyến xe buýt (2 chữ số)",
              skill: "detail_num",
              evidence: "take bus number forty-two straight to Green Park",
              whyWrong: "Dễ nghe nhầm 'forty-two' (42) thành 'fourteen' (14) hoặc 'twenty-four' (24).",
              fixTip: "Tách rõ hai nhịp: hàng chục 'forty' (40) rồi mới tới hàng đơn vị 'two' (2).",
              vocabTags: ["bus number", "forty-two", "Green Park"]
            },
            {
              id: "a1-t4-q7",
              prompt: "What to wear: a warm ______",
              answer: "jacket",
              accept: ["jacket", "a jacket", "warm jacket"],
              hint: "Một món áo khoác (1 từ)",
              skill: "paraphrase",
              evidence: "please put on a warm jacket",
              whyWrong: "Đừng điền 'chilly' vì từ đó nói về thời tiết se lạnh, không phải quần áo.",
              fixTip: "Ghi nhớ cụm 'put on' (mặc vào) là cách nói khác của động từ 'wear'.",
              vocabTags: ["chilly", "put on", "jacket"]
            },
            {
              id: "a1-t4-q8",
              prompt: "Free hot drink this weekend: hot ______",
              answer: "chocolate",
              accept: ["chocolate", "hot chocolate"],
              hint: "Một đồ uống nóng ngọt (1 từ)",
              skill: "distractor",
              evidence: "this weekend we are serving hot chocolate instead",
              whyWrong: "Trà nóng ('hot tea') là đồ uống của năm ngoái, không phải cuối tuần này.",
              fixTip: "Nghe đối chiếu thời gian 'last year' vs 'this weekend' để điền đúng món mới.",
              vocabTags: ["hot tea", "hot chocolate", "weekend"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Saturday Park Plan",
          instructions: "Nghe cuộc trò chuyện giữa Chloe và Max về ngày thứ Bảy và chọn đáp án đúng (A, B hoặc C).",
          script: [
            { qId: "a1-t4-q9", speaker: "Chloe", voice: "female_us", text: "Hi Max! Are you excited about our fun Saturday in the park?" },
            { qId: "a1-t4-q9", speaker: "Max", voice: "male_us", text: "Yes! Let's plan what time to go and what games to play." },
            { qId: "a1-t4-q10", speaker: "Chloe", voice: "female_us", text: "Should we meet at eight o'clock in the morning?" },
            { qId: "a1-t4-q10", speaker: "Max", voice: "male_us", text: "Let's not go at eight. The park cafe isn't open until nine thirty." },
            { qId: "a1-t4-q11", speaker: "Chloe", voice: "female_us", text: "Okay, nine thirty is better. Are you bringing Bella too?" },
            { qId: "a1-t4-q11", speaker: "Max", voice: "male_us", text: "Yes! Bella jumps up every time I pick up her lead. She always runs so fast on the grass!" },
            { qId: "a1-t4-q12", speaker: "Chloe", voice: "female_us", text: "Oh, what if it rains on Saturday afternoon?" },
            { qId: "a1-t4-q12", speaker: "Max", voice: "male_us", text: "No problem! If it rains, we can watch a funny film at your house." },
            { qId: "a1-t4-q12", speaker: "Chloe", voice: "female_us", text: "Sounds perfect! I'll ask my mum to make popcorn." }
          ],
          questions: [
            {
              id: "a1-t4-q9",
              prompt: "What are Chloe and Max mainly talking about?",
              options: ["Buying new shoes", "Cleaning their garden", "Planning a Saturday in the park"],
              answer: 2,
              skill: "main_idea",
              evidence: "fun Saturday in the park",
              whyWrong: {
                0: "Không ai nhắc tới việc mua giày mới.",
                1: "Hai bạn bàn đi chơi công viên chứ không dọn vườn nhà."
              },
              fixTip: "Nghe câu mở đầu có nêu rõ thời gian và địa điểm của buổi hẹn.",
              vocabTags: ["excited", "Saturday", "park"]
            },
            {
              id: "a1-t4-q10",
              prompt: "Why do they NOT meet at eight o'clock?",
              options: ["The park cafe is closed", "Chloe has a music class", "Max wakes up late"],
              answer: 0,
              skill: "negation",
              evidence: "The park cafe isn't open until nine thirty",
              whyWrong: {
                1: "Chloe không hề có lớp học nhạc vào sáng thứ Bảy.",
                2: "Max không nói mình dậy muộn."
              },
              fixTip: "Hiểu cấu trúc 'isn't open until 9:30' nghĩa là trước giờ đó quán còn đóng cửa.",
              vocabTags: ["cafe", "isn't open", "until"]
            },
            {
              id: "a1-t4-q11",
              prompt: "Who is Bella?",
              options: ["Chloe's little sister", "Max's teacher", "Max's pet dog"],
              answer: 2,
              skill: "inference",
              evidence: "jumps up every time I pick up her lead",
              whyWrong: {
                0: "Không phải em gái Chloe vì người ta không dùng dây dắt ('lead') cho người.",
                1: "Giáo viên không nhảy lên chạy trên bãi cỏ khi thấy dây dắt."
              },
              fixTip: "Dựa vào từ 'lead' (dây dắt chó) và 'runs fast on the grass' để suy ra thú cưng.",
              vocabTags: ["lead", "grass", "jumps up"]
            },
            {
              id: "a1-t4-q12",
              prompt: "What is their plan if it rains?",
              options: ["Stay at the park cafe", "Watch a film at Chloe's house", "Go to the swimming pool"],
              answer: 1,
              skill: "main_idea",
              evidence: "If it rains, we can watch a funny film at your house",
              whyWrong: {
                0: "Hai bạn không chọn ngồi chờ mưa ở quán cà phê.",
                2: "Hồ bơi không được nhắc đến trong kế hoạch dự phòng."
              },
              fixTip: "Lắng nghe câu điều kiện 'If it rains...' ở gần cuối bài để nắm kế hoạch dự phòng.",
              vocabTags: ["if it rains", "funny film", "popcorn"]
            }
          ]
        }
      ]
    },

    /* =====================================================================
     * TEST 5: Bus Stop Directions & Town Places
     * ===================================================================== */
    {
      id: "a1-t5",
      level: "A1",
      index: 5,
      free: false,
      title: "Bus Stop Directions & Town Places",
      topic: "Transport & Town",
      durationMin: 10,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Asking the Way",
          instructions: "Nghe 4 đoạn hội thoại ngắn hỏi đường trong thị trấn và chọn đáp án đúng (A, B hoặc C).",
          script: [
            { qId: "a1-t5-q1", speaker: "Tourist", voice: "female_au", text: "Excuse me, where is the post office?" },
            { qId: "a1-t5-q1", speaker: "Man", voice: "male_au", text: "I thought it was next to the bank... oh no, sorry! It is behind the library." },

            { qId: "a1-t5-q2", speaker: "Woman", voice: "female_us", text: "Is the train station far from this bus stop?" },
            { qId: "a1-t5-q2", speaker: "Driver", voice: "male_us", text: "Not at all! It is very close, just two minutes away." },

            { qId: "a1-t5-q3", speaker: "Dan", voice: "male_uk", text: "Which bus should I take to go to the city museum?" },
            { qId: "a1-t5-q3", speaker: "Eva", voice: "female_uk", text: "Bus number ten doesn't go to the museum anymore. Take bus number sixteen instead." },

            { qId: "a1-t5-q4", speaker: "Tourist", voice: "female_au", text: "Excuse me! I have this heavy suitcase. Where is platform three?" },
            { qId: "a1-t5-q4", speaker: "Man", voice: "male_au", text: "Go straight down those stairs. Hurry, the train leaves in three minutes!" }
          ],
          questions: [
            {
              id: "a1-t5-q1",
              prompt: "Where is the post office?",
              options: ["Next to the bank", "Opposite the park", "Behind the library"],
              answer: 2,
              skill: "distractor",
              evidence: "It is behind the library",
              whyWrong: {
                0: "Người đàn ông ban đầu nhớ nhầm bưu điện nằm cạnh ngân hàng.",
                1: "Công viên không được nhắc tới trong đoạn hội thoại."
              },
              fixTip: "Khi nghe người chỉ đường nói 'oh no, sorry!', hãy bỏ ngay vị trí vừa nghe trước đó.",
              vocabTags: ["post office", "behind", "library"]
            },
            {
              id: "a1-t5-q2",
              prompt: "How far is the train station?",
              options: ["Very far away", "Near here", "A long bus ride"],
              answer: 1,
              skill: "paraphrase",
              evidence: "It is very close, just two minutes away",
              whyWrong: {
                0: "'Far away' hoàn toàn ngược nghĩa với 'not at all' và 'close'.",
                2: "Chỉ mất hai phút nên không cần đi một chặng buýt dài."
              },
              fixTip: "Nắm cặp đồng nghĩa cơ bản: 'very close' = 'near here' (rất gần đây).",
              vocabTags: ["train station", "very close", "two minutes"]
            },
            {
              id: "a1-t5-q3",
              prompt: "Which bus does NOT go to the museum?",
              options: ["Bus 10", "Bus 16", "Bus 60"],
              answer: 0,
              skill: "negation",
              evidence: "Bus number ten doesn't go to the museum anymore",
              whyWrong: {
                1: "Xe buýt số 16 là tuyến mới đi tới bảo tàng.",
                2: "Xe buýt số 60 không xuất hiện trong lời chỉ dẫn."
              },
              fixTip: "Đọc kỹ câu hỏi có chữ 'NOT' và nối với câu phủ định 'doesn't go ... anymore'.",
              vocabTags: ["bus number", "museum", "anymore"]
            },
            {
              id: "a1-t5-q4",
              prompt: "Where are the speakers right now?",
              options: ["At a hospital", "At a food market", "At a train station"],
              answer: 2,
              skill: "inference",
              evidence: "Where is platform three?",
              whyWrong: {
                0: "Bệnh viện không có sân ga số 3.",
                1: "Chợ thực phẩm không có tàu chạy đi sau ba phút."
              },
              fixTip: "Từ khóa 'suitcase' (vali) và 'platform three' (sân ga 3) chỉ rõ họ đang ở ga tàu.",
              vocabTags: ["suitcase", "platform", "train leaves"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Green Town Bus Tour",
          instructions: "Nghe thông báo về chuyến xe buýt tham quan thị trấn và điền MỘT từ hoặc số vào chỗ trống.",
          formTitle: "Green Town Bus Tour Info",
          script: [
            { qId: "a1-t5-q5", speaker: "Driver", voice: "male_us", text: "Hello visitors! Thank you for riding the Green Town Bus Tour." },
            { qId: "a1-t5-q5", speaker: "Driver", voice: "male_us", text: "Our first blue bus leaves every morning at nine forty-five." },
            { qId: "a1-t5-q6", speaker: "Driver", voice: "male_us", text: "Tickets for children cost six pounds, and you can pay by card or cash." },
            { qId: "a1-t5-q7", speaker: "Driver", voice: "male_us", text: "Please note that today the bus does not stop at the hospital because of road work." },
            { qId: "a1-t5-q8", speaker: "Driver", voice: "male_us", text: "Usually our tour starts at the Town Hall, but today we start outside the museum. Enjoy the ride!" }
          ],
          questions: [
            {
              id: "a1-t5-q5",
              prompt: "First bus leaves at: ______",
              answer: "9:45",
              accept: ["9:45", "9.45", "nine forty-five", "nine forty five", "quarter to ten"],
              hint: "Một mốc giờ buổi sáng (dạng số)",
              skill: "detail_num",
              evidence: "leaves every morning at nine forty-five",
              whyWrong: "Dễ nhầm 'nine forty-five' (9:45) thành 'nine fifteen' (9:15) hoặc '10:45'.",
              fixTip: "Nghe rõ số đầu 'nine' (9) và cụm 'forty-five' (45) để viết đúng giờ.",
              vocabTags: ["first bus", "leaves", "nine forty-five"]
            },
            {
              id: "a1-t5-q6",
              prompt: "Child ticket price: £______",
              answer: "6",
              accept: ["6", "£6", "six", "6.00", "£6.00", "six pounds"],
              hint: "Số tiền tính bằng bảng Anh",
              skill: "detail_num",
              evidence: "Tickets for children cost six pounds",
              whyWrong: "Dễ viết nhầm số '6' thành '16' nếu nghe nhanh hoặc thêm chữ 'pounds' thừa vào ô đã có £.",
              fixTip: "Ô trống đã đặt ký hiệu £ sẵn, chỉ cần điền con số ngắn gọn là '6'.",
              vocabTags: ["ticket", "children", "six pounds"]
            },
            {
              id: "a1-t5-q7",
              prompt: "Today the bus does NOT stop at the ______.",
              answer: "hospital",
              accept: ["hospital", "the hospital"],
              hint: "Một tòa nhà công cộng trong thị trấn (1 từ)",
              skill: "negation",
              evidence: "does not stop at the hospital",
              whyWrong: "Tránh nhầm với 'road work' vì sửa đường chỉ là nguyên nhân khiến xe bỏ trạm.",
              fixTip: "Bắt ngay tên địa điểm sau cụm 'does not stop at the...'.",
              vocabTags: ["does not stop", "hospital", "road work"]
            },
            {
              id: "a1-t5-q8",
              prompt: "Starting place today: outside the ______",
              answer: "museum",
              accept: ["museum", "the museum"],
              hint: "Một nơi tham quan trong thị trấn (1 từ)",
              skill: "distractor",
              evidence: "today we start outside the museum",
              whyWrong: "'Town Hall' là điểm xuất phát thường lệ nhưng hôm nay đã đổi chỗ.",
              fixTip: "Phân biệt kỹ 'usually' (bình thường) với thông tin chốt sau 'but today'.",
              vocabTags: ["Town Hall", "outside", "museum"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: At the Bus Stop",
          instructions: "Nghe cuộc trò chuyện giữa du khách Dan và Eva gần trạm xe buýt rồi chọn đáp án đúng (A, B hoặc C).",
          script: [
            { qId: "a1-t5-q9", speaker: "Dan", voice: "male_uk", text: "Excuse me! I am new in town. Can you help me find some places?" },
            { qId: "a1-t5-q9", speaker: "Eva", voice: "female_uk", text: "Of course! I live right here on High Street." },
            { qId: "a1-t5-q10", speaker: "Dan", voice: "male_uk", text: "Where can I buy a map of the town?" },
            { qId: "a1-t5-q10", speaker: "Eva", voice: "female_uk", text: "You can get a free town map at the hotel next to the square." },
            { qId: "a1-t5-q11", speaker: "Dan", voice: "male_uk", text: "Thanks! Oh, look at the big clock. Did the red bus just drive away?" },
            { qId: "a1-t5-q11", speaker: "Eva", voice: "female_uk", text: "Yes, it just left. And the next red bus only comes every half hour." },
            { qId: "a1-t5-q12", speaker: "Dan", voice: "male_uk", text: "Hmm, I don't want to stand here alone. Is there a bookshop close by?" },
            { qId: "a1-t5-q12", speaker: "Eva", voice: "female_uk", text: "Yes, right across the road. I'm going that way too!" },
            { qId: "a1-t5-q12", speaker: "Dan", voice: "male_uk", text: "Wonderful! I will walk to the bookshop and wait for my friend there." }
          ],
          questions: [
            {
              id: "a1-t5-q9",
              prompt: "Why is Dan talking to Eva?",
              options: ["He wants to buy her bus ticket", "He wants directions to town places", "He is looking for a lost dog"],
              answer: 1,
              skill: "main_idea",
              evidence: "Can you help me find some places?",
              whyWrong: {
                0: "Dan không hỏi mua vé xe buýt từ Eva.",
                2: "Không có con chó bị lạc nào trong câu chuyện."
              },
              fixTip: "Chú ý ngay câu hỏi mở lời của Dan để hiểu mục đích cuộc trò chuyện.",
              vocabTags: ["new in town", "find", "places"]
            },
            {
              id: "a1-t5-q10",
              prompt: "Where can Dan get a town map?",
              options: ["At the hotel beside the square", "Inside the red bus", "At the police station"],
              answer: 0,
              skill: "paraphrase",
              evidence: "at the hotel next to the square",
              whyWrong: {
                1: "Tài xế xe buýt đỏ không phát bản đồ.",
                2: "Đồn cảnh sát không hề xuất hiện trong hội thoại."
              },
              fixTip: "Học cặp giới từ đồng nghĩa vị trí: 'next to' = 'beside' (ngay bên cạnh).",
              vocabTags: ["town map", "hotel", "next to"]
            },
            {
              id: "a1-t5-q11",
              prompt: "How long must Dan wait for the next red bus?",
              options: ["Five minutes", "Thirty minutes", "Two hours"],
              answer: 1,
              skill: "inference",
              evidence: "the next red bus only comes every half hour",
              whyWrong: {
                0: "Không có chuyến xe nào đến sau năm phút.",
                2: "Xe chạy nửa giờ một chuyến chứ không phải hai giờ."
              },
              fixTip: "Xe vừa chạy đi xong và 'every half hour' có nghĩa là phải chờ đúng 30 phút.",
              vocabTags: ["drive away", "half hour", "next bus"]
            },
            {
              id: "a1-t5-q12",
              prompt: "What does Dan decide to do at the end?",
              options: ["Run after the red bus", "Go back to his hotel", "Walk to the bookshop and wait for his friend"],
              answer: 2,
              skill: "main_idea",
              evidence: "walk to the bookshop and wait for my friend there",
              whyWrong: {
                0: "Xe buýt đã chạy xa rồi và Dan không đuổi theo.",
                1: "Dan chưa định quay về khách sạn ngay."
              },
              fixTip: "Tập trung vào câu nói cuối cùng có từ 'will' để chốt quyết định sau cùng của Dan.",
              vocabTags: ["across the road", "bookshop", "wait for"]
            }
          ]
        }
      ]
    }
  ];
})();

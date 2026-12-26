/*
 * CEFR Listening A2 — A2 Key (KET) Original Test Bank
 * 5 full tests, 3 parts per test, 12 questions per test (60 questions total).
 * All scripts and questions are 100% original.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.A2 = [
    /* ======================================================================
     * TEST 1 — a2-t1: City Library Membership & Study Rooms (FREE)
     * ==================================================================== */
    {
      id: "a2-t1",
      level: "A2",
      index: 1,
      free: true,
      title: "City Library Membership & Study Rooms",
      topic: "Education & Services",
      durationMin: 10,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Library Conversations",
          instructions: "Listen to four short conversations about the city library. Choose the best answer (A, B or C).",
          script: [
            { qId: "a2-t1-q1", speaker: "Sam", voice: "male_uk", text: "Excuse me, I'm looking for the Spanish dictionaries. Aren't they on the first floor?" },
            { qId: "a2-t1-q1", speaker: "Helen", voice: "female_uk", text: "They used to be there, yes, right next to the travel books. We moved the whole language section up to the third floor on Monday because they're painting downstairs." },
            { qId: "a2-t1-q1", speaker: "Sam", voice: "male_uk", text: "Oh, I see! What about the second floor then?" },
            { qId: "a2-t1-q1", speaker: "Helen", voice: "female_uk", text: "That's just history and maps now. Take the lift at the end of the hall to go up to three." },

            { qId: "a2-t1-q2", speaker: "Ben", voice: "male_us", text: "Hi, I'd like to join the library today. I brought my passport and a small photo of myself." },
            { qId: "a2-t1-q2", speaker: "Nora", voice: "female_us", text: "Lovely, thanks. Your passport proves who you are, and we can take a free photo right here on our webcam. I just need a letter or bill with where you live written on it." },
            { qId: "a2-t1-q2", speaker: "Ben", voice: "male_us", text: "Oh, I have my electricity bill in my backpack! Let me grab it." },

            { qId: "a2-t1-q3", speaker: "Liam", voice: "male_au", text: "Can I take my laptop into the quiet reading room? I need to finish an essay." },
            { qId: "a2-t1-q3", speaker: "Grace", voice: "female_au", text: "Of course, just switch the sound off first. You can borrow our daily newspapers to read in there too." },
            { qId: "a2-t1-q3", speaker: "Liam", voice: "male_au", text: "Great. What if my mum rings me?" },
            { qId: "a2-t1-q3", speaker: "Grace", voice: "female_au", text: "Please step outside into the corridor, because you cannot make or receive phone calls in the reading room." },

            { qId: "a2-t1-q4", speaker: "Maya", voice: "female_uk", text: "Hello, I just sent ten pages to the library printer for my school project." },
            { qId: "a2-t1-q4", speaker: "Owen", voice: "male_uk", text: "Let me check. Four of them are in colour, so that's fifty pence each, which is two pounds. And six black-and-white pages are ten pence each." },
            { qId: "a2-t1-q4", speaker: "Maya", voice: "female_uk", text: "So that's two pounds sixty altogether, right?" },
            { qId: "a2-t1-q4", speaker: "Owen", voice: "male_uk", text: "Spot on. You can tap your bank card on the blue reader." }
          ],
          questions: [
            {
              id: "a2-t1-q1",
              prompt: "Which floor is the language section on now?",
              options: ["The first floor", "The third floor", "The second floor"],
              answer: 1,
              skill: "distractor",
              evidence: "We moved the whole language section up to the third floor on Monday",
              whyWrong: {
                0: "Tầng một là vị trí cũ ('used to be there'), hiện đang được sơn sửa nên sách đã chuyển đi.",
                2: "Tầng hai chỉ còn sách lịch sử và bản đồ ('history and maps'), không phải sách ngoại ngữ."
              },
              fixTip: "Khi nghe 'used to be', hãy gạch bỏ phương án đầu và chờ cụm chỉ vị trí mới sau đó.",
              vocabTags: ["used to be", "move up", "language section"]
            },
            {
              id: "a2-t1-q2",
              prompt: "What extra item does Ben need to show to get his library card?",
              options: ["A passport", "A student photo", "Proof of his home address"],
              answer: 2,
              skill: "paraphrase",
              evidence: "I just need a letter or bill with where you live written on it.",
              whyWrong: {
                0: "Ben đã mang sẵn hộ chiếu ('I brought my passport'), nhân viên không đòi thêm hộ chiếu.",
                1: "Thư viện tự chụp ảnh miễn phí bằng webcam nên không cần ảnh thẻ hay ảnh sinh viên."
              },
              fixTip: "Nhận diện paraphrase: 'a letter or bill with where you live' tương đương 'proof of his home address'.",
              vocabTags: ["join the library", "electricity bill", "address"]
            },
            {
              id: "a2-t1-q3",
              prompt: "What is NOT allowed inside the quiet reading room?",
              options: ["Making or taking phone calls", "Using a silent laptop", "Reading library newspapers"],
              answer: 0,
              skill: "negation",
              evidence: "you cannot make or receive phone calls in the reading room.",
              whyWrong: {
                1: "Được mang laptop vào nếu tắt âm thanh ('switch the sound off first').",
                2: "Nhân viên cho phép mượn báo hằng ngày để đọc trong phòng yên tĩnh."
              },
              fixTip: "Gạch chân từ phủ định 'NOT' trong câu hỏi và lắng nghe cụm 'cannot' trong đoạn hội thoại.",
              vocabTags: ["reading room", "switch off", "corridor"]
            },
            {
              id: "a2-t1-q4",
              prompt: "How much does Maya pay in total for printing?",
              options: ["£2.00", "£2.40", "£2.60"],
              answer: 2,
              skill: "detail_num",
              evidence: "So that's two pounds sixty altogether, right?",
              whyWrong: {
                0: "£2.00 chỉ là tiền in 4 trang màu (4 × 50p), chưa cộng 6 trang đen trắng.",
                1: "£2.40 là phép cộng sai; 6 trang đen trắng × 10p là 60p chứ không phải 40p."
              },
              fixTip: "Luôn cộng từng nhóm giá rồi chờ câu xác nhận 'altogether' để chốt tổng tiền cuối cùng.",
              vocabTags: ["colour pages", "pence", "altogether"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Study Room Booking Notes",
          instructions: "Listen to a recorded message from the city library. Write the missing word, number or time in each gap.",
          formTitle: "Central Library — Study Room Booking Notes",
          script: [
            { qId: "a2-t1-q5", speaker: "Librarian", voice: "female_uk", text: "Hello and thank you for calling the Central Library study room desk." },
            { qId: "a2-t1-q5", speaker: "Librarian", voice: "female_uk", text: "The main building opens at nine o'clock, but our phone line for room bookings starts earlier on weekdays, at 8:30 every morning." },
            { qId: "a2-t1-q6", speaker: "Librarian", voice: "female_uk", text: "Students often ask how long they can keep a room. Last year the limit was two hours, but from this month groups can book a study room for 3 hours at a time." },
            { qId: "a2-t1-q7", speaker: "Librarian", voice: "female_uk", text: "Every room already has desks and power sockets. If you need extra equipment, we also lend you a whiteboard for nothing — just ask at the front desk." },
            { qId: "a2-t1-q8", speaker: "Librarian", voice: "female_uk", text: "Finally, please note our weekly schedule. Most rooms are busy Monday to Wednesday, and there are no study rooms open on Thursday because our staff have training all day." },
            { qId: "a2-t1-q8", speaker: "Librarian", voice: "female_uk", text: "Normal bookings reopen on Friday morning. Thank you for calling." }
          ],
          questions: [
            {
              id: "a2-t1-q5",
              prompt: "Booking phone line opens on weekdays at: ______",
              answer: "8:30",
              accept: ["8:30", "8:30 am", "8:30am", "8.30", "half past eight", "08:30"],
              hint: "Một mốc giờ buổi sáng (ví dụ 8:30)",
              skill: "detail_num",
              evidence: "our phone line for room bookings starts earlier on weekdays, at 8:30 every morning.",
              whyWrong: "Không điền 9:00 vì đó là giờ mở cửa tòa nhà chính, còn đường dây đặt phòng mở sớm hơn vào lúc 8:30.",
              fixTip: "Đọc kỹ nhãn form 'Booking phone line' để không nhầm với giờ mở cửa của cả tòa nhà.",
              vocabTags: ["weekdays", "phone line", "booking"]
            },
            {
              id: "a2-t1-q6",
              prompt: "Maximum time per group booking (hours): ______",
              answer: "3",
              accept: ["3", "three", "3 hours", "three hours"],
              hint: "Một con số (số giờ tối đa)",
              skill: "distractor",
              evidence: "groups can book a study room for 3 hours at a time.",
              whyWrong: "Nhiều bạn nhầm thành 2 giờ vì nghe thấy 'two hours' trước, nhưng đó là quy định cũ của năm ngoái.",
              fixTip: "Nghe kỹ các mốc thời gian đối lập 'Last year... but from this month...' để bắt đúng thông tin hiện tại.",
              vocabTags: ["limit", "at a time", "group booking"]
            },
            {
              id: "a2-t1-q7",
              prompt: "Free equipment you can borrow: ______",
              answer: "whiteboard",
              accept: ["whiteboard", "a whiteboard", "white board"],
              hint: "Một vật dụng dùng trong phòng học nhóm",
              skill: "paraphrase",
              evidence: "we also lend you a whiteboard for nothing",
              whyWrong: "Không điền 'desks' hay 'power sockets' vì đó là đồ có sẵn trong phòng, không phải thiết bị mượn thêm.",
              fixTip: "Ghi nhớ cụm đồng nghĩa: 'lend you ... for nothing' nghĩa là cho mượn miễn phí ('free ... you can borrow').",
              vocabTags: ["equipment", "lend", "for nothing"]
            },
            {
              id: "a2-t1-q8",
              prompt: "Day when all study rooms are closed: ______",
              answer: "Thursday",
              accept: ["Thursday", "thursday", "Thursdays", "Thu"],
              hint: "Một thứ trong tuần (viết hoa chữ cái đầu)",
              skill: "negation",
              evidence: "there are no study rooms open on Thursday because our staff have training all day.",
              whyWrong: "Thứ Hai đến Thứ Tư là ngày đông khách, còn ngày đóng cửa hoàn toàn là Thursday do nhân viên tập huấn.",
              fixTip: "Lắng nghe cấu trúc phủ định 'there are no ... open on ...' để tìm đúng ngày đóng cửa.",
              vocabTags: ["staff training", "reopen", "schedule"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Starting an Evening Book Club",
          instructions: "Listen to Oliver and Priya talking about a new evening book club at the library. Choose the best answer (A, B or C).",
          script: [
            { qId: "a2-t1-q9", speaker: "Oliver", voice: "male_us", text: "Hi Priya, did you see the poster for the new Thursday evening book club at the library?" },
            { qId: "a2-t1-q9", speaker: "Priya", voice: "female_uk", text: "I did! I just moved to this town last month, so I really want to go and meet some friendly people who live nearby." },
            { qId: "a2-t1-q9", speaker: "Oliver", voice: "male_us", text: "That's a great idea. I thought maybe you wanted to read more for your college exams." },
            { qId: "a2-t1-q9", speaker: "Priya", voice: "female_uk", text: "No, I have enough textbooks already! I just want relaxed conversations over a cup of tea." },
            { qId: "a2-t1-q10", speaker: "Priya", voice: "female_uk", text: "Have you looked at the first novel they chose, Harbour Lights? It sounds like a fun mystery story." },
            { qId: "a2-t1-q10", speaker: "Oliver", voice: "male_us", text: "Yeah, it looks interesting, but it's over four hundred pages long. With my part-time job this month, I'm not sure I'll get to the end before the meeting." },
            { qId: "a2-t1-q11", speaker: "Priya", voice: "female_uk", text: "Don't worry, the poster says you only need to read the first five chapters for week one. Should we go together on the first evening?" },
            { qId: "a2-t1-q11", speaker: "Oliver", voice: "male_us", text: "Definitely! Knowing we only need five chapters takes the pressure off. I'll cycle over after work." },
            { qId: "a2-t1-q12", speaker: "Priya", voice: "female_uk", text: "Brilliant. Let's check the email address at the bottom of the leaflet." },
            { qId: "a2-t1-q12", speaker: "Priya", voice: "female_uk", text: "It says there are only twelve seats, so I'm going to write to the club organiser right now to save two spots for us." },
            { qId: "a2-t1-q12", speaker: "Oliver", voice: "male_us", text: "Thanks, Priya! Text me as soon as she replies." }
          ],
          questions: [
            {
              id: "a2-t1-q9",
              prompt: "What is the main reason Priya wants to join the book club?",
              options: ["To meet new people in town", "To prepare for college exams", "To borrow cheap textbooks"],
              answer: 0,
              skill: "main_idea",
              evidence: "I really want to go and meet some friendly people who live nearby.",
              whyWrong: {
                1: "Oliver đoán Priya muốn ôn thi, nhưng cô nói thẳng là đã quá đủ sách giáo khoa rồi ('enough textbooks already').",
                2: "Cô muốn trò chuyện thư giãn về tiểu thuyết chứ không đi mượn sách giáo khoa giá rẻ."
              },
              fixTip: "Nghe kỹ câu trả lời phản hồi lại lời đoán của nhân vật kia để xác định đúng mục đích chính.",
              vocabTags: ["meet people", "nearby", "textbooks"]
            },
            {
              id: "a2-t1-q10",
              prompt: "How does Oliver feel about reading the novel Harbour Lights?",
              options: ["Excited because it is very short", "Bored with mystery stories", "Worried he will not finish it in time"],
              answer: 2,
              skill: "inference",
              evidence: "I'm not sure I'll get to the end before the meeting.",
              whyWrong: {
                0: "Sách dài hơn 400 trang ('over four hundred pages long'), không hề ngắn.",
                1: "Oliver khen truyện có vẻ thú vị ('it looks interesting'), không thấy chán truyện trinh thám."
              },
              fixTip: "Cụm 'I'm not sure I'll get to the end' thể hiện sự lo lắng không kịp đọc xong vì bận làm thêm.",
              vocabTags: ["mystery story", "get to the end", "part-time job"]
            },
            {
              id: "a2-t1-q11",
              prompt: "What is Oliver and Priya's conversation mainly about?",
              options: ["Complaining about noisy library visitors", "Making plans to attend a book club together", "Choosing a birthday gift for their teacher"],
              answer: 1,
              skill: "main_idea",
              evidence: "Should we go together on the first evening?",
              whyWrong: {
                0: "Hai bạn không hề nhắc đến hay phàn nàn về người gây ồn trong thư viện.",
                2: "Họ bàn về cuốn tiểu thuyết cho câu lạc bộ chứ không chọn quà sinh nhật."
              },
              fixTip: "Tóm tắt bức tranh chung từ mở đầu đến cuối bài: rủ nhau đi câu lạc bộ sách và đặt chỗ.",
              vocabTags: ["first evening", "take the pressure off", "chapter"]
            },
            {
              id: "a2-t1-q12",
              prompt: "What will Priya probably do right after the conversation?",
              options: ["Email the organiser to reserve two seats", "Go home to finish all five chapters", "Cycle to the library with Oliver"],
              answer: 0,
              skill: "inference",
              evidence: "I'm going to write to the club organiser right now to save two spots for us.",
              whyWrong: {
                1: "Bài không nói Priya về nhà đọc sách ngay sau cuộc trò chuyện.",
                2: "Oliver mới là người sẽ đạp xe tới thư viện sau giờ làm vào tối hôm câu lạc bộ họp."
              },
              fixTip: "Đáp án suy luận hành động kế tiếp thường gắn với 'right now' hoặc 'I'm going to...' ở cuối bài.",
              vocabTags: ["organiser", "save two spots", "leaflet"]
            }
          ]
        }
      ]
    },

    /* ======================================================================
     * TEST 2 — a2-t2: Booking a Coastal Train Weekend (FREE)
     * ==================================================================== */
    {
      id: "a2-t2",
      level: "A2",
      index: 2,
      free: true,
      title: "Booking a Coastal Train Weekend",
      topic: "Travel & Transport",
      durationMin: 10,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Train & Travel Dialogues",
          instructions: "Listen to four short conversations about travelling by train to the coast. Choose the best answer (A, B or C).",
          script: [
            { qId: "a2-t2-q1", speaker: "Announcer", voice: "female_uk", text: "Attention passengers waiting for the 8:20 coastal service to Brighton. Due to a broken signal near the tunnel, this train will leave about twenty minutes late today." },
            { qId: "a2-t2-q1", speaker: "Announcer", voice: "female_uk", text: "Please stay on platform three. Ticket prices are not affected, and the cafe carriage is open as usual." },

            { qId: "a2-t2-q2", speaker: "Hannah", voice: "female_us", text: "Look, Dan, all the pairs of window seats together are already taken." },
            { qId: "a2-t2-q2", speaker: "Dan", voice: "male_us", text: "What about the two seats right next to the sliding door? No, wait — it gets too cold and noisy there. Let's book the table seats in coach C instead." },
            { qId: "a2-t2-q2", speaker: "Hannah", voice: "female_us", text: "Good call! Then we can put our snacks and cards on the table." },

            { qId: "a2-t2-q3", speaker: "Clerk", voice: "male_uk", text: "Would you like two single tickets or a weekend return to Seabrook?" },
            { qId: "a2-t2-q3", speaker: "Leo", voice: "male_au", text: "Definitely the return. Paying for both journeys on one ticket saves me twelve pounds compared with buying two singles." },
            { qId: "a2-t2-q3", speaker: "Clerk", voice: "male_uk", text: "Smart choice. That'll be thirty-four pounds altogether." },

            { qId: "a2-t2-q4", speaker: "Sofia", voice: "female_au", text: "Does this weekend rail pass cover everything around the coastal town?" },
            { qId: "a2-t2-q4", speaker: "Marcus", voice: "male_uk", text: "Almost everything. Local town buses and the cliff museum are both free with it. Just remember the pass doesn't include the harbour boat trip, so you have to pay separately for that." }
          ],
          questions: [
            {
              id: "a2-t2-q1",
              prompt: "What is the announcer mainly warning passengers about?",
              options: ["A change in ticket prices", "A delay to the morning coastal train", "A closed cafe carriage on board"],
              answer: 1,
              skill: "main_idea",
              evidence: "this train will leave about twenty minutes late today.",
              whyWrong: {
                0: "Thông báo nói rõ giá vé không bị ảnh hưởng ('Ticket prices are not affected').",
                2: "Toa phục vụ đồ uống vẫn mở bình thường ('is open as usual')."
              },
              fixTip: "Nghe câu chủ chốt ngay sau 'Due to...' trong thông báo nhà ga để nắm đúng sự cố chính.",
              vocabTags: ["coastal service", "broken signal", "platform"]
            },
            {
              id: "a2-t2-q2",
              prompt: "Which seats do Hannah and Dan finally decide to book?",
              options: ["Seats by the window", "Seats next to the sliding door", "Table seats in coach C"],
              answer: 2,
              skill: "distractor",
              evidence: "Let's book the table seats in coach C instead.",
              whyWrong: {
                0: "Ghế đôi cạnh cửa sổ đã bị đặt hết ('already taken').",
                1: "Dan loại bỏ ghế cạnh cửa trượt vì vừa lạnh vừa ồn ('too cold and noisy')."
              },
              fixTip: "Hãy nghe trọn câu cho tới từ 'instead' vì phương án cuối cùng mới là quyết định chốt.",
              vocabTags: ["sliding door", "coach", "instead"]
            },
            {
              id: "a2-t2-q3",
              prompt: "Why does Leo buy a weekend return ticket?",
              options: ["The single tickets are sold out", "It costs less than two single tickets", "It lets him travel in first class"],
              answer: 1,
              skill: "paraphrase",
              evidence: "saves me twelve pounds compared with buying two singles.",
              whyWrong: {
                0: "Nhân viên vẫn bán vé một chiều ('Would you like two single tickets...'), không hề hết vé.",
                2: "Đoạn hội thoại không hề nhắc đến khoang hạng nhất ('first class')."
              },
              fixTip: "Cụm 'saves me twelve pounds' là cách diễn đạt đồng nghĩa với 'costs less than'.",
              vocabTags: ["return ticket", "single ticket", "save"]
            },
            {
              id: "a2-t2-q4",
              prompt: "What is NOT included in the weekend rail pass?",
              options: ["The harbour boat trip", "Local town buses", "The cliff museum"],
              answer: 0,
              skill: "negation",
              evidence: "the pass doesn't include the harbour boat trip",
              whyWrong: {
                1: "Xe buýt trong thị trấn được miễn phí khi dùng thẻ ('both free with it').",
                2: "Vé vào bảo tàng vách đá cũng được bao gồm trong thẻ đường sắt cuối tuần."
              },
              fixTip: "Chú ý từ nối 'Just remember' và động từ phủ định 'doesn't include' để chọn đúng mục bị loại trừ.",
              vocabTags: ["rail pass", "harbour", "separately"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Coastal Weekend Booking Form",
          instructions: "Listen to a phone call between a travel agent and a customer. Write the missing date, name, price or food item.",
          formTitle: "Seaview Weekend Trip — Booking Form",
          script: [
            { qId: "a2-t2-q5", speaker: "Agent", voice: "female_uk", text: "Good morning, Seaview Rail Holidays. How can I help you today?" },
            { qId: "a2-t2-q5", speaker: "Arthur", voice: "male_uk", text: "Hi, I'd like to book a weekend train and guesthouse trip. Friday the thirteenth is full, so can we travel on Saturday the 14th of June?" },
            { qId: "a2-t2-q5", speaker: "Agent", voice: "female_uk", text: "Let me check — yes, Saturday the 14th has rooms free." },
            { qId: "a2-t2-q6", speaker: "Agent", voice: "female_uk", text: "Can I take your surname for the tickets, please?" },
            { qId: "a2-t2-q6", speaker: "Arthur", voice: "male_uk", text: "It's Pemberton. That's P-E-M-B-E-R-T-O-N." },
            { qId: "a2-t2-q7", speaker: "Agent", voice: "female_uk", text: "Got it, Mr Pemberton. The usual weekend price is eighty-five pounds per person, but since you have a railcard, it drops to £68 per person." },
            { qId: "a2-t2-q7", speaker: "Arthur", voice: "male_uk", text: "Oh, £68 is a bargain! Thank you." },
            { qId: "a2-t2-q8", speaker: "Agent", voice: "female_uk", text: "And for breakfast at the guesthouse, do you have any food requests?" },
            { qId: "a2-t2-q8", speaker: "Arthur", voice: "male_uk", text: "I eat eggs, fish and cheese with no problem, but I never eat mushrooms, so please leave those off my plate." }
          ],
          questions: [
            {
              id: "a2-t2-q5",
              prompt: "Departure date in June: ______",
              answer: "14th",
              accept: ["14th", "14", "14 June", "June 14", "14th June", "14th of June", "fourteenth"],
              hint: "Ngày khởi hành trong tháng Sáu",
              skill: "detail_num",
              evidence: "can we travel on Saturday the 14th of June?",
              whyWrong: "Không điền ngày 13 vì khách nói rõ thứ Sáu ngày 13 đã kín chỗ ('is full').",
              fixTip: "Khi nghe hai ngày liền nhau, đánh dấu ngày hết chỗ và chỉ ghi ngày được xác nhận còn phòng.",
              vocabTags: ["departure date", "guesthouse", "full"]
            },
            {
              id: "a2-t2-q6",
              prompt: "Customer's surname: ______",
              answer: "Pemberton",
              accept: ["Pemberton", "pemberton"],
              hint: "Họ của khách hàng được đánh vần từng chữ cái",
              skill: "detail_num",
              evidence: "It's Pemberton. That's P-E-M-B-E-R-T-O-N.",
              whyWrong: "Cẩn thận nhầm chữ M/N hoặc B/P khi nghe đánh vần tốc độ nhanh; đúng phải là Pemberton.",
              fixTip: "Chép từng chữ cái in hoa ngay khi người nói đánh vần để kiểm tra lại ở lần nghe thứ hai.",
              vocabTags: ["surname", "spell", "ticket"]
            },
            {
              id: "a2-t2-q7",
              prompt: "Final price per person (with railcard): ______",
              answer: "£68",
              accept: ["£68", "68", "68 pounds", "sixty-eight", "sixty-eight pounds", "GBP 68", "£68.00"],
              hint: "Số tiền sau khi giảm giá (đơn vị £)",
              skill: "distractor",
              evidence: "since you have a railcard, it drops to £68 per person.",
              whyWrong: "£85 là giá gốc chưa áp dụng thẻ giảm giá đường sắt ('usual weekend price').",
              fixTip: "Luôn chờ cụm từ sau 'but since you have...' để bắt mức giá cuối cùng được tính tiền.",
              vocabTags: ["railcard", "drops to", "bargain"]
            },
            {
              id: "a2-t2-q8",
              prompt: "Breakfast item NOT wanted: ______",
              answer: "mushrooms",
              accept: ["mushrooms", "mushroom"],
              hint: "Tên một loại thực phẩm (số nhiều)",
              skill: "negation",
              evidence: "but I never eat mushrooms, so please leave those off my plate.",
              whyWrong: "Khách ăn được trứng, cá và phô mai bình thường; món duy nhất cần bỏ ra là nấm ('mushrooms').",
              fixTip: "Nghe kỹ từ phủ định mạnh 'never' và cụm 'leave those off' để tìm đúng món khách kiêng.",
              vocabTags: ["breakfast", "food request", "mushrooms"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Planning a Saturday by the Sea",
          instructions: "Listen to Nadia and Jake planning their Saturday in the coastal town. Choose the best answer (A, B or C).",
          script: [
            { qId: "a2-t2-q9", speaker: "Nadia", voice: "female_uk", text: "We only have one full day in Seabrook tomorrow, Jake. Should we plan our Saturday so we don't waste time?" },
            { qId: "a2-t2-q9", speaker: "Jake", voice: "male_us", text: "Yes, let's list what we want to do in the morning and afternoon, and where to eat lunch." },
            { qId: "a2-t2-q10", speaker: "Nadia", voice: "female_uk", text: "I'd love to climb the old white lighthouse first. The views across the bay look incredible." },
            { qId: "a2-t2-q10", speaker: "Jake", voice: "male_us", text: "Oh, I'd rather skip the stairs this weekend. I twisted my knee playing football yesterday, and going up a hundred steps would hurt." },
            { qId: "a2-t2-q10", speaker: "Nadia", voice: "female_uk", text: "Fair enough! We can walk along the flat beach path instead and take photos from below." },
            { qId: "a2-t2-q11", speaker: "Jake", voice: "male_us", text: "And for lunch, how about buying fresh fish and chips and sitting on the wooden pier?" },
            { qId: "a2-t2-q11", speaker: "Nadia", voice: "female_uk", text: "That's the best idea you've had all week! I've been dreaming about proper seaside chips since Tuesday." },
            { qId: "a2-t2-q12", speaker: "Jake", voice: "male_us", text: "The weather forecast says sunny all afternoon, around twenty-two degrees. So I'll just wear shorts and a T-shirt." },
            { qId: "a2-t2-q12", speaker: "Nadia", voice: "female_uk", text: "Definitely pack a warm jumper in your bag too. Even in summer it gets quite breezy once the sun goes down near the water." },
            { qId: "a2-t2-q12", speaker: "Jake", voice: "male_us", text: "Good point — I wouldn't want to freeze while waiting for the evening train home." }
          ],
          questions: [
            {
              id: "a2-t2-q9",
              prompt: "What are Nadia and Jake mainly trying to decide?",
              options: ["Which hotel has the best sea view", "How to spend their Saturday at the coast", "Whether to buy a car for the trip"],
              answer: 1,
              skill: "main_idea",
              evidence: "let's list what we want to do in the morning and afternoon",
              whyWrong: {
                0: "Hai bạn đã ở thị trấn biển rồi, không hề bàn chuyện chọn khách sạn.",
                2: "Họ đi về bằng tàu buổi tối ('evening train home'), không bàn chuyện mua ô tô."
              },
              fixTip: "Hai câu mở đầu thường nêu thẳng chủ đề chính của toàn bộ cuộc trò chuyện.",
              vocabTags: ["waste time", "plan", "bay"]
            },
            {
              id: "a2-t2-q10",
              prompt: "Why does Jake NOT want to climb the lighthouse?",
              options: ["He is scared of the sea", "The lighthouse is closed this weekend", "He has a leg injury right now"],
              answer: 2,
              skill: "paraphrase",
              evidence: "I twisted my knee playing football yesterday",
              whyWrong: {
                0: "Jake không hề nói mình sợ biển.",
                1: "Ngọn hải đăng vẫn mở cửa; chỉ có chân Jake đang bị đau."
              },
              fixTip: "Hiểu cách diễn đạt tương đương: 'twisted my knee' được paraphrase thành 'has a leg injury'.",
              vocabTags: ["lighthouse", "twisted my knee", "flat path"]
            },
            {
              id: "a2-t2-q11",
              prompt: "How does Nadia feel about Jake's lunch suggestion?",
              options: ["She is very pleased with the idea", "She thinks it is too expensive", "She prefers eating inside a cafe"],
              answer: 0,
              skill: "inference",
              evidence: "That's the best idea you've had all week!",
              whyWrong: {
                1: "Nadia không nhắc gì tới giá tiền của cá và khoai tây chiên.",
                2: "Cô hoàn toàn đồng tình ăn trên cầu cảng gỗ, không đòi vào quán."
              },
              fixTip: "Các câu cảm thán tích cực mạnh như 'best idea all week' cho thấy người nói rất hào hứng.",
              vocabTags: ["fish and chips", "wooden pier", "seaside"]
            },
            {
              id: "a2-t2-q12",
              prompt: "Why does Nadia advise Jake to pack a warm jumper?",
              options: ["The weather app predicts heavy rain", "The evening wind near the sea feels cold", "The train carriage has no windows"],
              answer: 1,
              skill: "inference",
              evidence: "Even in summer it gets quite breezy once the sun goes down near the water.",
              whyWrong: {
                0: "Dự báo thời tiết nói cả buổi chiều trời nắng 22 độ ('sunny all afternoon').",
                2: "Nadia lo bị lạnh ven biển buổi tối chứ không phàn nàn về cửa sổ toa tàu."
              },
              fixTip: "Kết nối từ 'breezy' (nhiều gió) và 'freeze' ở câu sau để suy ra buổi tối ven biển sẽ lạnh.",
              vocabTags: ["weather forecast", "breezy", "jumper"]
            }
          ]
        }
      ]
    },

    /* ======================================================================
     * TEST 3 — a2-t3: New Sports Centre & Fitness Classes (LOCKED)
     * ==================================================================== */
    {
      id: "a2-t3",
      level: "A2",
      index: 3,
      free: false,
      title: "New Sports Centre & Fitness Classes",
      topic: "Sport & Health",
      durationMin: 11,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Sports Centre Dialogues",
          instructions: "Listen to four short conversations at Harbour Sports Centre. Choose the best answer (A, B or C).",
          script: [
            { qId: "a2-t3-q1", speaker: "Ravi", voice: "male_uk", text: "Hi, I'm planning to swim tomorrow afternoon — that's Sunday. Do you stay open until eight like on weekdays?" },
            { qId: "a2-t3-q1", speaker: "Tessa", voice: "female_uk", text: "Not on weekends, sorry. On Saturdays we close at six o'clock, and on Sundays the pool shuts at five." },
            { qId: "a2-t3-q1", speaker: "Ravi", voice: "male_uk", text: "Oh, good thing I asked! I'll come around three then." },

            { qId: "a2-t3-q2", speaker: "Chloe", voice: "female_au", text: "Is everything ready for my first yoga class tonight?" },
            { qId: "a2-t3-q2", speaker: "Adam", voice: "male_au", text: "Yes, you're booked in. Just don't forget to pack a big mat from home, because we ran out of spare ones this week." },
            { qId: "a2-t3-q2", speaker: "Chloe", voice: "female_au", text: "Sure, I have a blue one rolled up in my cupboard." },

            { qId: "a2-t3-q3", speaker: "Tom", voice: "male_us", text: "Are we still playing tennis at two o'clock?" },
            { qId: "a2-t3-q3", speaker: "Eva", voice: "female_us", text: "I just checked the sports centre app. None of the outdoor courts are open today because the ground is still flooded from last night's storm." },
            { qId: "a2-t3-q3", speaker: "Tom", voice: "male_us", text: "What a shame! Let's play table tennis indoors instead." },

            { qId: "a2-t3-q4", speaker: "Ella", voice: "female_uk", text: "I'd love to try the beginner cycling class, but I don't want to feel tired after an hour." },
            { qId: "a2-t3-q4", speaker: "Coach", voice: "male_uk", text: "Don't worry, our session for new members only lasts 45 minutes, and that includes a gentle five-minute warm-up and stretch." }
          ],
          questions: [
            {
              id: "a2-t3-q1",
              prompt: "What time does the swimming pool close on Sunday?",
              options: ["8:00 pm", "6:00 pm", "5:00 pm"],
              answer: 2,
              skill: "distractor",
              evidence: "on Sundays the pool shuts at five.",
              whyWrong: {
                0: "8 giờ tối là giờ đóng cửa các ngày trong tuần ('on weekdays').",
                1: "6 giờ tối là giờ đóng cửa ngày thứ Bảy ('On Saturdays')."
              },
              fixTip: "Vẽ nháp 3 cột nhanh (Ngày thường / T7 / CN) khi bài nghe liệt kê nhiều mốc giờ đóng cửa.",
              vocabTags: ["weekdays", "shuts", "weekends"]
            },
            {
              id: "a2-t3-q2",
              prompt: "What does Chloe need to take to her yoga class?",
              options: ["Her own mat", "A doctor's note", "Swimming goggles"],
              answer: 0,
              skill: "paraphrase",
              evidence: "don't forget to pack a big mat from home",
              whyWrong: {
                1: "Nhân viên không hề yêu cầu giấy khám sức khỏe.",
                2: "Kính bơi không liên quan gì tới lớp yoga."
              },
              fixTip: "'pack a big mat from home' diễn đạt đồng nghĩa với 'Her own mat' (thảm cá nhân của cô ấy).",
              vocabTags: ["yoga class", "ran out of", "spare"]
            },
            {
              id: "a2-t3-q3",
              prompt: "Why can't Tom and Eva play tennis outside today?",
              options: ["Tom lost his tennis racket", "The outdoor courts are closed after rain", "Eva has hurt her ankle"],
              answer: 1,
              skill: "negation",
              evidence: "None of the outdoor courts are open today",
              whyWrong: {
                0: "Không ai nhắc tới việc Tom làm mất vợt tennis.",
                2: "Eva không bị đau cổ chân; lý do nằm ở sân bị ngập sau cơn bão tối qua."
              },
              fixTip: "Cấu trúc phủ định 'None of ... are open' nghĩa là tất cả các sân đều đóng cửa.",
              vocabTags: ["outdoor courts", "flooded", "storm"]
            },
            {
              id: "a2-t3-q4",
              prompt: "How long is the beginner cycling class?",
              options: ["30 minutes", "40 minutes", "45 minutes"],
              answer: 2,
              skill: "detail_num",
              evidence: "our session for new members only lasts 45 minutes",
              whyWrong: {
                0: "Bài nghe không hề nói con số 30 phút.",
                1: "Đừng trừ nhầm 5 phút khởi động ra khỏi tổng thời lượng; cả buổi học là 45 phút ('includes')."
              },
              fixTip: "Chú ý từ 'includes' để biết tổng thời gian đã bao gồm cả phần khởi động hay chưa.",
              vocabTags: ["beginner", "warm-up", "stretch"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Sports Centre Membership Info",
          instructions: "Listen to a voicemail message from Harbour Sports Centre manager. Write the missing price, street name, class or facility.",
          formTitle: "Harbour Sports Centre — Membership Notes",
          script: [
            { qId: "a2-t3-q5", speaker: "Manager", voice: "male_uk", text: "Hello, this is David from Harbour Sports Centre returning your call about joining us." },
            { qId: "a2-t3-q5", speaker: "Manager", voice: "male_uk", text: "A standard adult pass is thirty-eight pounds a month, while the monthly student fee is £24 with a valid college card." },
            { qId: "a2-t3-q6", speaker: "Manager", voice: "male_uk", text: "If you are driving here this week, please remember our old car park entrance on Park Lane is shut for building work. Use the new gate on Station Road instead." },
            { qId: "a2-t3-q7", speaker: "Manager", voice: "male_uk", text: "We'd love you to test a class too. You won't have to pay a penny for your very first Pilates session, so tell reception if you'd like a place." },
            { qId: "a2-t3-q8", speaker: "Manager", voice: "male_uk", text: "One quick update about our rooms: the gym, changing rooms and main pool are all ready, though the sauna isn't working until next Wednesday. See you soon!" }
          ],
          questions: [
            {
              id: "a2-t3-q5",
              prompt: "Monthly student membership price: ______",
              answer: "£24",
              accept: ["£24", "24", "24 pounds", "twenty-four", "twenty-four pounds", "GBP 24", "£24.00"],
              hint: "Mức phí theo tháng dành cho sinh viên (£)",
              skill: "detail_num",
              evidence: "the monthly student fee is £24 with a valid college card.",
              whyWrong: "£38 là gói người lớn thông thường ('standard adult pass'), không phải phí ưu đãi cho sinh viên.",
              fixTip: "Khi đề có hai mức giá, gắn nhãn nhanh 'adult: 38' và 'student: 24' ngay khi nghe.",
              vocabTags: ["monthly fee", "student", "valid card"]
            },
            {
              id: "a2-t3-q6",
              prompt: "Open car park entrance street: ______",
              answer: "Station Road",
              accept: ["Station Road", "station road", "Station Rd"],
              hint: "Tên con đường mới đi vào bãi đỗ xe",
              skill: "distractor",
              evidence: "Use the new gate on Station Road instead.",
              whyWrong: "Không điền 'Park Lane' vì đó là lối vào cũ đã đóng cửa để sửa chữa công trình.",
              fixTip: "Cẩn thận với bẫy 'old ... is shut. Use ... instead' rất hay xuất hiện trong bài nghe KET.",
              vocabTags: ["car park", "building work", "entrance"]
            },
            {
              id: "a2-t3-q7",
              prompt: "First class you can try for free: ______",
              answer: "Pilates",
              accept: ["Pilates", "pilates"],
              hint: "Tên một bộ môn tập thể dục trong bài",
              skill: "paraphrase",
              evidence: "You won't have to pay a penny for your very first Pilates session",
              whyWrong: "Nếu bỏ lỡ cụm 'won't have to pay a penny', bạn sẽ không nhận ra đây là lớp học thử miễn phí.",
              fixTip: "'won't have to pay a penny' là cách nói tự nhiên mang nghĩa hoàn toàn miễn phí ('for free').",
              vocabTags: ["pay a penny", "session", "reception"]
            },
            {
              id: "a2-t3-q8",
              prompt: "Facility NOT open yet this week: ______",
              answer: "sauna",
              accept: ["sauna", "the sauna"],
              hint: "Tên một phòng/tiện ích trong trung tâm thể thao",
              skill: "negation",
              evidence: "though the sauna isn't working until next Wednesday.",
              whyWrong: "Phòng gym, phòng thay đồ và hồ bơi chính đều đã sẵn sàng ('all ready'); chỉ có phòng xông hơi chưa hoạt động.",
              fixTip: "Chú ý từ tương phản 'though' và phủ định 'isn't working' để tách tiện ích bị hỏng ra.",
              vocabTags: ["changing rooms", "sauna", "update"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Interview with a Swimming Coach",
          instructions: "Listen to a radio host interviewing Mia, a swimming coach at the new centre. Choose the best answer (A, B or C).",
          script: [
            { qId: "a2-t3-q9", speaker: "Host", voice: "female_us", text: "Welcome to Town Radio, Mia! You used to coach school teams, so why move to the new sports centre?" },
            { qId: "a2-t3-q9", speaker: "Mia", voice: "female_uk", text: "Honestly, I love helping nervous adults feel safe in the water. Watching someone float for the first time at age fifty makes my whole week." },
            { qId: "a2-t3-q10", speaker: "Host", voice: "female_us", text: "Do you still remember your very first day as a coach?" },
            { qId: "a2-t3-q10", speaker: "Mia", voice: "female_uk", text: "Oh, I'll never forget it! There were twenty eyes staring at me, and my hands were shaking while I tried to hold my whistle." },
            { qId: "a2-t3-q11", speaker: "Host", voice: "female_us", text: "What's the main advice you give people who join your beginner group?" },
            { qId: "a2-t3-q11", speaker: "Mia", voice: "female_uk", text: "Most beginners try to swim way too fast. I always tell them to slow down and focus on calm breathing before worrying about speed." },
            { qId: "a2-t3-q12", speaker: "Host", voice: "female_us", text: "And what's your favourite part of the new building?" },
            { qId: "a2-t3-q12", speaker: "Mia", voice: "female_uk", text: "Definitely the smaller learners' pool. The water is kept nice and warm, so I think our older swimmers will really enjoy not shivering during lessons." }
          ],
          questions: [
            {
              id: "a2-t3-q9",
              prompt: "What does Mia enjoy most about working at the new sports centre?",
              options: ["Helping nervous adults feel safe in water", "Training fast swimmers for competitions", "Designing new building plans"],
              answer: 0,
              skill: "main_idea",
              evidence: "I love helping nervous adults feel safe in the water.",
              whyWrong: {
                1: "Mia trước kia dạy đội tuyển trường, hiện tại không tập trung vào thi đấu tốc độ.",
                2: "Cô là huấn luyện viên bơi lội, không tham gia thiết kế tòa nhà."
              },
              fixTip: "Chú ý từ mở đầu 'Honestly, I love...' để nhận diện ngay động lực và ý chính câu trả lời.",
              vocabTags: ["nervous adults", "float", "coach"]
            },
            {
              id: "a2-t3-q10",
              prompt: "How did Mia probably feel on her first day as a coach?",
              options: ["Angry with the students", "Very nervous at first", "Too tired to teach"],
              answer: 1,
              skill: "inference",
              evidence: "my hands were shaking while I tried to hold my whistle.",
              whyWrong: {
                0: "Không có dấu hiệu nào cho thấy cô tức giận với học viên.",
                2: "Tay run cầm còi diễn tả sự hồi hộp lo lắng, không phải mệt mỏi."
              },
              fixTip: "Đọc biểu hiện cơ thể ('hands were shaking') để suy luận cảm xúc thay vì chờ tính từ trực tiếp.",
              vocabTags: ["staring", "shaking", "whistle"]
            },
            {
              id: "a2-t3-q11",
              prompt: "What is Mia's main advice for new swimmers?",
              options: ["Practise racing every lesson", "Swim only in the deepest part", "Go slowly and focus on breathing"],
              answer: 2,
              skill: "main_idea",
              evidence: "I always tell them to slow down and focus on calm breathing",
              whyWrong: {
                0: "Cô nói ngược lại: người mới thường bơi quá nhanh và chưa nên lo về tốc độ.",
                1: "Bài không hề khuyên học viên bơi ở khu nước sâu nhất."
              },
              fixTip: "Cụm 'I always tell them to...' báo hiệu thẳng lời khuyên cốt lõi của nhân vật.",
              vocabTags: ["slow down", "breathing", "speed"]
            },
            {
              id: "a2-t3-q12",
              prompt: "Who does Mia think will especially appreciate the warm learners' pool?",
              options: ["Professional divers", "Older swimmers", "Local lifeguards"],
              answer: 1,
              skill: "inference",
              evidence: "I think our older swimmers will really enjoy not shivering during lessons.",
              whyWrong: {
                0: "Bể tập bơi nhỏ và ấm không dành cho vận động viên lặn chuyên nghiệp.",
                2: "Mia không nhắc đến nhân viên cứu hộ địa phương."
              },
              fixTip: "Từ 'not shivering' (không bị run vì lạnh) giúp suy ra nhóm học viên lớn tuổi sẽ rất thích bể ấm.",
              vocabTags: ["learners' pool", "shivering", "older swimmers"]
            }
          ]
        }
      ]
    },

    /* ======================================================================
     * TEST 4 — a2-t4: Cooking Club & Farmers Market Day (LOCKED)
     * ==================================================================== */
    {
      id: "a2-t4",
      level: "A2",
      index: 4,
      free: false,
      title: "Cooking Club & Farmers Market Day",
      topic: "Food & Hobbies",
      durationMin: 11,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Food & Market Dialogues",
          instructions: "Listen to four short conversations about cooking and shopping at the farmers market. Choose the best answer (A, B or C).",
          script: [
            { qId: "a2-t4-q1", speaker: "Seller", voice: "male_uk", text: "Good morning! Would you like to try our extra sharp farmhouse cheese?" },
            { qId: "a2-t4-q1", speaker: "Clara", voice: "female_uk", text: "Mmm, it's nice, but my kids prefer something that isn't too strong. Do you have a gentle cheddar?" },
            { qId: "a2-t4-q1", speaker: "Seller", voice: "male_uk", text: "Yes, right over here — soft, creamy, and perfect for children." },

            { qId: "a2-t4-q2", speaker: "Sam", voice: "male_us", text: "I planned to make tomato pasta for Friday's cooking club dinner, then Ella messaged saying she's bringing pasta." },
            { qId: "a2-t4-q2", speaker: "Maya", voice: "female_us", text: "How about homemade pizza instead?" },
            { qId: "a2-t4-q2", speaker: "Sam", voice: "male_us", text: "Too hard to carry on my bike! I'll cook a big pot of vegetable soup instead." },

            { qId: "a2-t4-q3", speaker: "Amy", voice: "female_au", text: "Dan, could you stop by the egg stall before heading home? We're baking a lemon cake tonight." },
            { qId: "a2-t4-q3", speaker: "Dan", voice: "male_au", text: "Sure! How many do we need?" },
            { qId: "a2-t4-q3", speaker: "Amy", voice: "female_au", text: "The recipe needs six eggs altogether, and we've already got two left in the fridge, so just buy four more." },

            { qId: "a2-t4-q4", speaker: "Marco", voice: "male_uk", text: "I've chopped the garlic and added some black pepper to the tomato sauce. Anything else?" },
            { qId: "a2-t4-q4", speaker: "Anna", voice: "female_uk", text: "Taste it first — the butter I used is quite salty already, so please don't put any extra salt in." }
          ],
          questions: [
            {
              id: "a2-t4-q1",
              prompt: "What kind of cheese does Clara want to buy?",
              options: ["Extra sharp cheese", "A mild cheese", "Spicy goat cheese"],
              answer: 1,
              skill: "paraphrase",
              evidence: "my kids prefer something that isn't too strong.",
              whyWrong: {
                0: "Clara từ chối phô mai vị sắc gắt ('extra sharp') vì quá đậm với bọn trẻ.",
                2: "Không ai nhắc tới phô mai dê vị cay trong đoạn hội thoại."
              },
              fixTip: "Nhận ra cụm paraphrase: 'isn't too strong' và 'gentle' tương đương tính từ 'mild' (nhẹ vị).",
              vocabTags: ["farmhouse cheese", "gentle", "creamy"]
            },
            {
              id: "a2-t4-q2",
              prompt: "What dish will Sam cook for Friday's dinner?",
              options: ["Vegetable soup", "Tomato pasta", "Homemade pizza"],
              answer: 0,
              skill: "distractor",
              evidence: "I'll cook a big pot of vegetable soup instead.",
              whyWrong: {
                1: "Món mì cà chua bị bỏ vì Ella đã nhận làm mì rồi.",
                2: "Sam loại bỏ pizza vì quá khó chở bằng xe đạp."
              },
              fixTip: "Khi có 3 món ăn xuất hiện liên tiếp, gạch X hai món bị từ chối và giữ lại món đi kèm 'instead'.",
              vocabTags: ["homemade", "carry", "vegetable soup"]
            },
            {
              id: "a2-t4-q3",
              prompt: "How many eggs should Dan buy at the market?",
              options: ["Two", "Six", "Four"],
              answer: 2,
              skill: "detail_num",
              evidence: "so just buy four more.",
              whyWrong: {
                0: "2 là số quả trứng đang có sẵn trong tủ lạnh, không phải số cần mua thêm.",
                1: "6 là tổng số trứng công thức cần cho cả chiếc bánh."
              },
              fixTip: "Đọc kỹ động từ trong câu hỏi ('should Dan buy') để không lấy nhầm số tổng hay số đã có sẵn.",
              vocabTags: ["recipe", "altogether", "fridge"]
            },
            {
              id: "a2-t4-q4",
              prompt: "What should Marco NOT add to the sauce?",
              options: ["Garlic", "Salt", "Black pepper"],
              answer: 1,
              skill: "negation",
              evidence: "please don't put any extra salt in.",
              whyWrong: {
                0: "Marco đã băm và cho tỏi vào sốt xong rồi.",
                2: "Tiêu đen cũng đã được nêm sẵn vào nước sốt."
              },
              fixTip: "Nghe câu nhắc phủ định 'don't put any ... in' để loại chính xác nguyên liệu bị cấm thêm.",
              vocabTags: ["chopped", "salty", "extra salt"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Market Trip Notes",
          instructions: "Listen to a cooking club organiser telling a new member about Sunday's farmers market trip. Write the missing number, time, item or drink.",
          formTitle: "Sunday Cooking Club — Market Trip Notes",
          script: [
            { qId: "a2-t4-q5", speaker: "Organiser", voice: "female_uk", text: "Hi Lucas, excited for our market visit on Sunday? You don't need to take a taxi — just catch bus number 42 from the station, and it stops right outside the stalls." },
            { qId: "a2-t4-q6", speaker: "Lucas", voice: "male_uk", text: "Easy! Are we still meeting at nine o'clock in the town square?" },
            { qId: "a2-t4-q6", speaker: "Organiser", voice: "female_uk", text: "We changed it slightly because the bread stall sets up later. So meet everyone by the fountain at 9:15 instead." },
            { qId: "a2-t4-q7", speaker: "Lucas", voice: "male_uk", text: "Great, I'll write down 9:15. Should I bring anything?" },
            { qId: "a2-t4-q7", speaker: "Organiser", voice: "female_uk", text: "Please bring your own cloth bag so we can carry all the vegetables home without using plastic ones." },
            { qId: "a2-t4-q8", speaker: "Lucas", voice: "male_uk", text: "Will we stop for a coffee afterwards? I'd love an iced coffee." },
            { qId: "a2-t4-q8", speaker: "Organiser", voice: "female_uk", text: "The little market cafe does hot tea and fresh apple juice, though they don't sell iced coffee there, I'm afraid." }
          ],
          questions: [
            {
              id: "a2-t4-q5",
              prompt: "Bus number to the market: ______",
              answer: "42",
              accept: ["42", "forty-two", "number 42", "bus 42", "no. 42"],
              hint: "Một con số xe buýt",
              skill: "detail_num",
              evidence: "just catch bus number 42 from the station",
              whyWrong: "Không bị phân tâm bởi 'taxi' — câu hỏi cần đúng số hiệu xe buýt là 42.",
              fixTip: "Nghe chắc đuôi '-ty' (FOR-ty-two) để không nhầm với 14 hay 24.",
              vocabTags: ["catch bus", "station", "stalls"]
            },
            {
              id: "a2-t4-q6",
              prompt: "New meeting time at the fountain: ______",
              answer: "9:15",
              accept: ["9:15", "9:15 am", "9:15am", "9.15", "quarter past nine", "09:15"],
              hint: "Giờ hẹn mới (dạng giờ:phút)",
              skill: "distractor",
              evidence: "meet everyone by the fountain at 9:15 instead.",
              whyWrong: "9:00 là giờ hẹn cũ đã bị đổi vì quầy bánh mì mở muộn hơn.",
              fixTip: "Nghe cụm 'We changed it' và ghi nhận ngay giờ mới sau đó, gạch bỏ 9:00.",
              vocabTags: ["town square", "fountain", "sets up"]
            },
            {
              id: "a2-t4-q7",
              prompt: "Item to carry shopping in: ______",
              answer: "cloth bag",
              accept: ["cloth bag", "a cloth bag", "cotton bag", "bag"],
              hint: "Vật dụng mang theo để đựng rau củ",
              skill: "paraphrase",
              evidence: "Please bring your own cloth bag so we can carry all the vegetables home",
              whyWrong: "Không điền 'plastic ones' vì câu hỏi nói rõ họ tránh dùng túi ni lông.",
              fixTip: "Gắn kết cụm 'bring your own ... to carry' với câu gợi ý 'Item to carry shopping in'.",
              vocabTags: ["cloth bag", "carry", "plastic"]
            },
            {
              id: "a2-t4-q8",
              prompt: "Drink NOT sold at the market cafe: ______",
              answer: "iced coffee",
              accept: ["iced coffee", "cold coffee", "an iced coffee"],
              hint: "Tên một loại đồ uống lạnh",
              skill: "negation",
              evidence: "they don't sell iced coffee there, I'm afraid.",
              whyWrong: "Trà nóng ('hot tea') và nước táo tươi ('fresh apple juice') đều có bán, chỉ không có cà phê đá.",
              fixTip: "Chú ý từ nối 'though' và cụm phủ định 'don't sell' để chọn đúng đồ uống quán không có.",
              vocabTags: ["fresh juice", "iced coffee", "I'm afraid"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: The Market Cooking Competition",
          instructions: "Listen to Tessa calling her friend Ravi about a cooking competition at the farmers market. Choose the best answer (A, B or C).",
          script: [
            { qId: "a2-t4-q9", speaker: "Tessa", voice: "female_au", text: "Hey Ravi! I'm calling to tell you I've entered this Saturday's dessert contest at the market — and I'd love you to come and cheer for me!" },
            { qId: "a2-t4-q9", speaker: "Ravi", voice: "male_us", text: "Wow, Tessa, that's brilliant! Are you baking your famous apple tart again?" },
            { qId: "a2-t4-q10", speaker: "Tessa", voice: "female_au", text: "Yes, that's the plan. I can bake it fine at home, but I'm honestly worried about bringing it across town. Taking a soft tart on a bumpy bus could turn it into a mess!" },
            { qId: "a2-t4-q11", speaker: "Ravi", voice: "male_us", text: "That would be a nightmare. By the way, how does the competition work this year? Same rules?" },
            { qId: "a2-t4-q11", speaker: "Tessa", voice: "female_au", text: "Nearly, except the main rule now is that every baker must use fruit or milk bought directly from our town market stalls — nothing from big supermarkets." },
            { qId: "a2-t4-q12", speaker: "Ravi", voice: "male_us", text: "Nice rule! And stop worrying about the bus, Tessa. I'm borrowing my dad's car on Saturday morning, so I'll pick you up at ten and hold the tart flat myself!" },
            { qId: "a2-t4-q12", speaker: "Tessa", voice: "female_au", text: "Oh, Ravi, you're a lifesaver! I'll definitely save you the biggest slice." }
          ],
          questions: [
            {
              id: "a2-t4-q9",
              prompt: "Why does Tessa call Ravi?",
              options: ["To borrow his big frying pan", "To cancel Saturday's market visit", "To share news about her contest and invite him"],
              answer: 2,
              skill: "main_idea",
              evidence: "I'm calling to tell you I've entered this Saturday's dessert contest at the market — and I'd love you to come",
              whyWrong: {
                0: "Tessa không hề hỏi mượn chảo của Ravi.",
                1: "Cô không hủy buổi đi chợ mà ngược lại đang rủ Ravi tới cổ vũ."
              },
              fixTip: "Câu đầu tiên sau lời chào ('I'm calling to...') thường nói trực tiếp mục đích cuộc gọi.",
              vocabTags: ["dessert contest", "entered", "cheer"]
            },
            {
              id: "a2-t4-q10",
              prompt: "What worries Tessa most about her apple tart?",
              options: ["Transporting it safely on the bus", "Finding apples in the supermarket", "Baking it without an oven"],
              answer: 0,
              skill: "inference",
              evidence: "Taking a soft tart on a bumpy bus could turn it into a mess!",
              whyWrong: {
                1: "Tessa không than khó tìm táo; luật thi còn cấm mua đồ từ siêu thị lớn.",
                2: "Cô nói rõ mình nướng bánh ổn ở nhà ('I can bake it fine at home')."
              },
              fixTip: "Suy ra nỗi lo từ hình ảnh 'bumpy bus could turn it into a mess' (xe xóc làm hỏng bánh).",
              vocabTags: ["bumpy bus", "mess", "apple tart"]
            },
            {
              id: "a2-t4-q11",
              prompt: "What is the main new rule for this year's competition?",
              options: ["Bakers must finish in twenty minutes", "Ingredients must come from the local market", "Everyone must bake a chocolate cake"],
              answer: 1,
              skill: "main_idea",
              evidence: "every baker must use fruit or milk bought directly from our town market stalls",
              whyWrong: {
                0: "Bài không nhắc gì đến giới hạn thời gian 20 phút.",
                2: "Tessa thi làm bánh táo ('apple tart'), không bắt buộc làm bánh sô-cô-la."
              },
              fixTip: "Lắng nghe câu sau cụm tín hiệu 'the main rule now is that...' để chốt đáp án chính xác.",
              vocabTags: ["main rule", "directly", "market stalls"]
            },
            {
              id: "a2-t4-q12",
              prompt: "What does Ravi offer to do on Saturday morning?",
              options: ["Be a judge for the dessert table", "Buy Tessa a new recipe book", "Give Tessa a lift to the market"],
              answer: 2,
              skill: "inference",
              evidence: "I'm borrowing my dad's car on Saturday morning, so I'll pick you up at ten",
              whyWrong: {
                0: "Ravi không làm giám khảo cuộc thi.",
                1: "Anh không nhắc chuyện mua sách công thức nấu ăn."
              },
              fixTip: "'pick you up' bằng xe hơi tương đương với cụm 'give Tessa a lift' (cho đi nhờ xe).",
              vocabTags: ["borrow", "pick up", "lifesaver"]
            }
          ]
        }
      ]
    },

    /* ======================================================================
     * TEST 5 — a2-t5: Part-Time Cafe Job & Cinema Visit (LOCKED)
     * ==================================================================== */
    {
      id: "a2-t5",
      level: "A2",
      index: 5,
      free: false,
      title: "Part-Time Cafe Job & Cinema Visit",
      topic: "Work & Entertainment",
      durationMin: 12,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Work & Cinema Dialogues",
          instructions: "Listen to four short conversations about part-time jobs and going to the cinema. Choose the best answer (A, B or C).",
          script: [
            { qId: "a2-t5-q1", speaker: "Manager", voice: "male_uk", text: "Ruby, could you cover the Tuesday evening shift at the cinema ticket desk? Sara is ill." },
            { qId: "a2-t5-q1", speaker: "Ruby", voice: "female_uk", text: "Sorry, I can't work on Tuesdays at all because I have to pick up my little brother from football practice." },
            { qId: "a2-t5-q1", speaker: "Manager", voice: "male_uk", text: "No problem, I'll ask Liam instead." },

            { qId: "a2-t5-q2", speaker: "Jack", voice: "male_us", text: "What should I wear for my cafe shift tomorrow? Should I put on a smart suit?" },
            { qId: "a2-t5-q2", speaker: "Kira", voice: "female_us", text: "No need for a suit! We give you an apron here, and black trainers are ideal because you'll be standing up all day." },

            { qId: "a2-t5-q3", speaker: "Gina", voice: "female_au", text: "I love the comfy seats and huge screen at the Palace Cinema, honestly I do." },
            { qId: "a2-t5-q3", speaker: "Omar", voice: "male_au", text: "So why do you look unhappy?" },
            { qId: "a2-t5-q3", speaker: "Gina", voice: "female_au", text: "Because charging fifteen pounds for a Friday evening ticket is way too expensive for students!" },

            { qId: "a2-t5-q4", speaker: "Mia", voice: "female_uk", text: "Let's check the board. Late Train, the comedy, is completely sold out." },
            { qId: "a2-t5-q4", speaker: "Ethan", voice: "male_uk", text: "What about Dark Forest? No, horror films keep me awake all night. Let's get tickets for Moon Harbour — I love sci-fi adventures." },
            { qId: "a2-t5-q4", speaker: "Mia", voice: "female_uk", text: "Perfect! Two seats for the 7:15 show, please." }
          ],
          questions: [
            {
              id: "a2-t5-q1",
              prompt: "Why can't Ruby work on Tuesday evening?",
              options: ["She is feeling sick", "She is watching a film", "She has to collect her younger brother"],
              answer: 2,
              skill: "negation",
              evidence: "I can't work on Tuesdays at all because I have to pick up my little brother",
              whyWrong: {
                0: "Người bị ốm là Sara, không phải Ruby.",
                1: "Ruby không đi xem phim vào tối thứ Ba."
              },
              fixTip: "Nghe lý do ngay sau 'can't work... because' và chú ý đúng tên người bị ốm.",
              vocabTags: ["shift", "pick up", "practice"]
            },
            {
              id: "a2-t5-q2",
              prompt: "What does Kira suggest Jack should wear on his feet?",
              options: ["Dark comfortable shoes", "Tall winter boots", "Formal leather shoes"],
              answer: 0,
              skill: "paraphrase",
              evidence: "black trainers are ideal because you'll be standing up all day.",
              whyWrong: {
                1: "Kira không khuyên đi ủng mùa đông.",
                2: "Không cần mặc đồ công sở hay giày da cứng vì phải đứng cả ngày."
              },
              fixTip: "'black trainers' được diễn đạt lại thành 'Dark comfortable shoes' (giày tối màu thoải mái).",
              vocabTags: ["apron", "trainers", "standing up"]
            },
            {
              id: "a2-t5-q3",
              prompt: "What is Gina mainly complaining about?",
              options: ["The uncomfortable cinema seats", "The high price of weekend tickets", "The small screen size"],
              answer: 1,
              skill: "main_idea",
              evidence: "charging fifteen pounds for a Friday evening ticket is way too expensive for students!",
              whyWrong: {
                0: "Gina khen ghế ngồi rất thoải mái ('comfy seats').",
                2: "Cô cũng khen màn hình rất lớn ('huge screen')."
              },
              fixTip: "Phân biệt phần khen mở đầu ('I love...') với lời phàn nàn chính nằm sau từ 'Because'.",
              vocabTags: ["comfy seats", "charging", "expensive"]
            },
            {
              id: "a2-t5-q4",
              prompt: "Which film do Mia and Ethan decide to watch?",
              options: ["Moon Harbour", "Late Train", "Dark Forest"],
              answer: 0,
              skill: "distractor",
              evidence: "Let's get tickets for Moon Harbour — I love sci-fi adventures.",
              whyWrong: {
                1: "Phim hài Late Train đã bán hết vé ('completely sold out').",
                2: "Ethan từ chối phim kinh dị Dark Forest vì sợ mất ngủ."
              },
              fixTip: "Gạch bỏ phim hết vé và phim bị chê để giữ lại đúng tên bộ phim cả hai chốt mua vé.",
              vocabTags: ["sold out", "horror", "sci-fi"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Corner Bean Cafe Trial Shift",
          instructions: "Listen to a cafe manager leaving a message about a new part-time job. Write the missing pay rate, surname, day or task.",
          formTitle: "Corner Bean Cafe — Trial Shift Details",
          script: [
            { qId: "a2-t5-q5", speaker: "Manager", voice: "male_uk", text: "Hello, this is a message from Corner Bean Cafe about your trial shift next week." },
            { qId: "a2-t5-q5", speaker: "Manager", voice: "male_uk", text: "Our starting pay is £10.50 an hour, plus free drinks during your break." },
            { qId: "a2-t5-q6", speaker: "Manager", voice: "male_uk", text: "When you arrive, please ask for me, Mr Galloway. Let me spell my surname for you: G-A-L-L-O-W-A-Y." },
            { qId: "a2-t5-q7", speaker: "Manager", voice: "male_uk", text: "We originally planned your first shift for Thursday, but another assistant is away, so please come in on Wednesday at two o'clock instead." },
            { qId: "a2-t5-q8", speaker: "Manager", voice: "male_uk", text: "During your trial, you'll serve tea and tidy the wooden tables. Don't worry — you won't do any baking on your first day. Look forward to meeting you!" }
          ],
          questions: [
            {
              id: "a2-t5-q5",
              prompt: "Hourly pay rate: ______",
              answer: "£10.50",
              accept: ["£10.50", "10.50", "10 pounds 50", "ten pounds fifty", "£10.50 an hour", "GBP 10.50"],
              hint: "Mức lương mỗi giờ (đơn vị £)",
              skill: "detail_num",
              evidence: "Our starting pay is £10.50 an hour",
              whyWrong: "Không bỏ sót phần xu '.50' sau số 10 — mức lương chính xác là £10.50 một giờ.",
              fixTip: "Nghe kỹ cả phần bảng và phần xu lẻ khi điền giá tiền hoặc tiền lương theo giờ.",
              vocabTags: ["starting pay", "trial shift", "break"]
            },
            {
              id: "a2-t5-q6",
              prompt: "Manager's surname: ______",
              answer: "Galloway",
              accept: ["Galloway", "galloway"],
              hint: "Họ của người quản lý (được đánh vần trong bài)",
              skill: "detail_num",
              evidence: "Let me spell my surname for you: G-A-L-L-O-W-A-Y.",
              whyWrong: "Dễ viết thiếu một chữ L; nghe kỹ từng chữ cái được đọc chậm sẽ thấy có hai chữ L liền nhau.",
              fixTip: "Đếm số chữ cái khi đánh vần (8 chữ cái) và kiểm tra các phụ âm lặp như double L.",
              vocabTags: ["surname", "assistant", "spell"]
            },
            {
              id: "a2-t5-q7",
              prompt: "New day for the first shift: ______",
              answer: "Wednesday",
              accept: ["Wednesday", "wednesday", "Wed"],
              hint: "Một thứ trong tuần (lịch mới)",
              skill: "distractor",
              evidence: "please come in on Wednesday at two o'clock instead.",
              whyWrong: "Thursday là ngày dự kiến ban đầu ('originally planned'), đã bị dời sang Wednesday.",
              fixTip: "Luôn cảnh giác với cặp từ 'originally... but... instead' để lấy đúng ngày làm việc mới.",
              vocabTags: ["originally", "away", "instead"]
            },
            {
              id: "a2-t5-q8",
              prompt: "Task NOT needed on the first day: ______",
              answer: "baking",
              accept: ["baking", "bake", "making cakes"],
              hint: "Một công việc trong quán cà phê",
              skill: "negation",
              evidence: "you won't do any baking on your first day.",
              whyWrong: "Phục vụ trà ('serve tea') và dọn bàn ('tidy the wooden tables') là việc bạn sẽ làm; việc không phải làm là nướng bánh.",
              fixTip: "Nghe cấu trúc phủ định 'won't do any...' để xác định đúng công việc được miễn ngày đầu.",
              vocabTags: ["serve", "tidy", "baking"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Ben's First Day at the Cafe",
          instructions: "Listen to Ben telling his friend Zoe about his first day working at the cafe and their weekend plans. Choose the best answer (A, B or C).",
          script: [
            { qId: "a2-t5-q9", speaker: "Zoe", voice: "female_us", text: "Hey Ben! How was your first shift at the cafe, and are we still meeting at the cinema on Saturday?" },
            { qId: "a2-t5-q9", speaker: "Ben", voice: "male_uk", text: "Both are good news! I wanted to tell you all about my first day and sort out our film plans for Saturday." },
            { qId: "a2-t5-q10", speaker: "Zoe", voice: "female_us", text: "Awesome! What was the hardest part of the job?" },
            { qId: "a2-t5-q10", speaker: "Ben", voice: "male_uk", text: "Definitely not washing cups — I didn't mind that. Actually, keeping track of every customer's different coffee request made my head spin during the morning rush!" },
            { qId: "a2-t5-q11", speaker: "Ben", voice: "male_uk", text: "Oh, guess what? Because our cafe works with the cinema next door, staff get two free film vouchers every month. I brought them for us!" },
            { qId: "a2-t5-q11", speaker: "Zoe", voice: "female_us", text: "You're joking! That sounds amazing! I'll definitely buy the popcorn then." },
            { qId: "a2-t5-q12", speaker: "Zoe", voice: "female_us", text: "Wait, is your manager strict? I'd be terrified of dropping a cup." },
            { qId: "a2-t5-q12", speaker: "Ben", voice: "male_uk", text: "I actually knocked over a whole mug of hot milk! But he just laughed, helped me wipe it up, and told me everyone drops something in week one." }
          ],
          questions: [
            {
              id: "a2-t5-q9",
              prompt: "What are Ben and Zoe mainly talking about?",
              options: ["Ben's new job and their cinema plans", "A bad review of Corner Bean Cafe", "How to find a cheap apartment"],
              answer: 0,
              skill: "main_idea",
              evidence: "I wanted to tell you all about my first day and sort out our film plans for Saturday.",
              whyWrong: {
                1: "Hai bạn không hề đọc hay bàn về bài đánh giá xấu nào của quán.",
                2: "Cuộc trò chuyện hoàn toàn không nhắc tới việc tìm căn hộ thuê."
              },
              fixTip: "Chú ý hai vế chính được nêu rõ ngay ở lượt thoại thứ hai để tóm gọn ý cả bài.",
              vocabTags: ["shift", "sort out", "film plans"]
            },
            {
              id: "a2-t5-q10",
              prompt: "What did Ben find hardest about the cafe job?",
              options: ["Washing dirty coffee cups", "Remembering all the drink orders", "Waking up early on Saturday"],
              answer: 1,
              skill: "paraphrase",
              evidence: "keeping track of every customer's different coffee request made my head spin",
              whyWrong: {
                0: "Ben nói rõ anh không ngại rửa cốc ('Definitely not washing cups').",
                2: "Anh không hề phàn nàn về chuyện dậy sớm ngày thứ Bảy."
              },
              fixTip: "'keeping track of every customer's different coffee request' chính là paraphrase của 'Remembering all the drink orders'.",
              vocabTags: ["keeping track", "morning rush", "head spin"]
            },
            {
              id: "a2-t5-q11",
              prompt: "How does Zoe feel when Ben mentions the cinema vouchers?",
              options: ["Bored and tired", "Worried about the time", "Surprised and happy"],
              answer: 2,
              skill: "inference",
              evidence: "You're joking! That sounds amazing!",
              whyWrong: {
                0: "Phản ứng của Zoe rất hào hứng, không hề chán nản hay mệt mỏi.",
                1: "Cô không hề lo lắng về giờ giấc chiếu phim."
              },
              fixTip: "Câu 'You're joking!' đi kèm 'That sounds amazing!' thể hiện rõ sự bất ngờ và vui mừng.",
              vocabTags: ["vouchers", "staff", "popcorn"]
            },
            {
              id: "a2-t5-q12",
              prompt: "What can we understand about Ben's manager?",
              options: ["He is kind and patient with new staff", "He gets angry when staff make mistakes", "He prefers customers to make their own drinks"],
              answer: 0,
              skill: "inference",
              evidence: "he just laughed, helped me wipe it up, and told me everyone drops something in week one.",
              whyWrong: {
                1: "Ngược lại, quản lý không nổi giận mà cười và phụ Ben lau sữa.",
                2: "Đoạn hội thoại không hề nói khách tự pha đồ uống."
              },
              fixTip: "Dựa vào hành động thực tế (cười, lau giúp, trấn an) để suy ra tính cách của nhân vật.",
              vocabTags: ["knocked over", "wipe up", "week one"]
            }
          ]
        }
      ]
    }
  ];
})();

/*
 * CEFR B1 Preliminary (PET) Listening Tests — 5 original tests, 60 questions.
 * Original dialogues, talks, and radio interviews authored specifically for this suite.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.B1 = [
    // =========================================================================
    // TEST 1: Campus Volunteering & Green Projects
    // =========================================================================
    {
      id: "b1-t1",
      level: "B1",
      index: 1,
      free: true,
      title: "Campus Volunteering & Green Projects",
      topic: "Environment & Community",
      durationMin: 12,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Conversations on Campus",
          instructions: "Listen to four short dialogues about campus green projects. For each question, choose the best answer (A, B or C).",
          script: [
            // q1 — distractor (meeting point changed)
            { qId: "b1-t1-q1", speaker: "Hannah", voice: "female_uk", text: "Hey Owen, are we still gathering outside the main gate for the river clean-up on Saturday?" },
            { qId: "b1-t1-q1", speaker: "Owen", voice: "male_us", text: "Actually, I got an email from the organiser ten minutes ago. They've moved the meeting point because roadworks started near the gate." },
            { qId: "b1-t1-q1", speaker: "Hannah", voice: "female_uk", text: "Oh, good thing you checked! Are we meeting by the campus café instead?" },
            { qId: "b1-t1-q1", speaker: "Owen", voice: "male_us", text: "No, that's only for the coffee break afterwards. We're supposed to meet at the wooden boathouse right next to the footbridge." },
            { qId: "b1-t1-q1", speaker: "Hannah", voice: "female_uk", text: "Got it, the boathouse then. I'll text the others so nobody waits by the gate." },
            // q2 — negation (why Noah can't attend)
            { qId: "b1-t1-q2", speaker: "Maya", voice: "female_au", text: "Noah, I noticed you didn't put your name down for Sunday's tree-planting session. Still resting that twisted ankle?" },
            { qId: "b1-t1-q2", speaker: "Noah", voice: "male_uk", text: "I wish that were the reason, Maya! My ankle's totally fine now—I even cycled to lectures today." },
            { qId: "b1-t1-q2", speaker: "Maya", voice: "female_au", text: "Ah, so you're visiting your grandparents up north this weekend?" },
            { qId: "b1-t1-q2", speaker: "Noah", voice: "male_uk", text: "Not until next month. The problem is my manager at the corner bakery put me on the morning shift, and nobody will swap with me." },
            { qId: "b1-t1-q2", speaker: "Maya", voice: "female_au", text: "Fair enough. Maybe you can come along to the compost workshop next Friday instead." },
            // q3 — paraphrase (old textbooks)
            { qId: "b1-t1-q3", speaker: "Tessa", voice: "female_us", text: "My bookshelf is overflowing with last year's ecology textbooks. Should I just drop them in the paper recycling bin?" },
            { qId: "b1-t1-q3", speaker: "Ben", voice: "male_au", text: "Oh, definitely don't recycle them while they're still in decent condition. You could sell them online, I suppose." },
            { qId: "b1-t1-q3", speaker: "Tessa", voice: "female_us", text: "Honestly, packing and posting them feels like too much hassle right now." },
            { qId: "b1-t1-q3", speaker: "Ben", voice: "male_au", text: "In that case, the eco-society runs a swap table on Tuesday. You can hand them down to incoming freshers who can't afford brand-new copies." },
            { qId: "b1-t1-q3", speaker: "Tessa", voice: "female_us", text: "That's a brilliant idea—much better than letting them gather dust." },
            // q4 — inference (Priya's opinion on bike-share)
            { qId: "b1-t1-q4", speaker: "Liam", voice: "male_uk", text: "You've been using the university bike-share bikes all week, Priya. Worth signing up?" },
            { qId: "b1-t1-q4", speaker: "Priya", voice: "female_uk", text: "Well, the docking station near the science block was full on Tuesday, and one bike I unlocked had a wobbly front basket." },
            { qId: "b1-t1-q4", speaker: "Liam", voice: "male_uk", text: "Oh dear, sounds like more trouble than it's worth." },
            { qId: "b1-t1-q4", speaker: "Priya", voice: "female_uk", text: "No, honestly, I wouldn't go back to waiting in the rain for the shuttle bus. Despite a few teething problems, it's saved me loads of time getting to morning lectures." }
          ],
          questions: [
            {
              id: "b1-t1-q1",
              num: 1,
              prompt: "Where will the volunteers meet at the start of the river clean-up?",
              options: [
                "Outside the main gate",
                "At the wooden boathouse",
                "By the campus café"
              ],
              answer: 1,
              skill: "distractor",
              evidence: "We're supposed to meet at the wooden boathouse right next to the footbridge.",
              whyWrong: {
                0: "Cổng chính là địa điểm cũ trước khi có thi công đường nên đã bị hủy.",
                2: "Quán cà phê trong trường chỉ dùng cho giờ nghỉ uống cà phê sau buổi dọn."
              },
              fixTip: "Khi nghe thấy 'actually' hoặc 'moved the meeting point', bỏ phương án ban đầu và đợi địa điểm chốt cuối cùng.",
              vocabTags: ["meeting point", "roadworks", "boathouse", "footbridge"]
            },
            {
              id: "b1-t1-q2",
              num: 2,
              prompt: "Why is Noah unable to join Sunday's tree-planting session?",
              options: [
                "He has to work a shift at the bakery.",
                "His ankle has not recovered properly yet.",
                "He is travelling to see his grandparents."
              ],
              answer: 0,
              skill: "negation",
              evidence: "The problem is my manager at the corner bakery put me on the morning shift",
              whyWrong: {
                1: "Noah nói rõ mắt cá chân đã khỏi hẳn và cậu ấy còn đạp xe đi học.",
                2: "Chuyến đi thăm ông bà diễn ra vào tháng sau chứ không phải cuối tuần này."
              },
              fixTip: "Chú ý các cụm phủ định 'totally fine now' và 'Not until next month' để loại nhanh hai nguyên nhân gây nhiễu.",
              vocabTags: ["twisted ankle", "morning shift", "swap", "put down"]
            },
            {
              id: "b1-t1-q3",
              num: 3,
              prompt: "What does Ben recommend Tessa do with her old textbooks?",
              options: [
                "Put them straight into the recycling bin",
                "Sell them to buyers on the internet",
                "Give them to new first-year students"
              ],
              answer: 2,
              skill: "paraphrase",
              evidence: "You can hand them down to incoming freshers who can't afford brand-new copies.",
              whyWrong: {
                0: "Ben khuyên không nên tái chế khi sách vẫn còn dùng tốt.",
                1: "Tessa thấy việc đóng gói và gửi bưu điện quá phiền nên không chọn bán online."
              },
              fixTip: "Ghi nhớ cụm đồng nghĩa: 'hand them down to incoming freshers' tương đương 'give them to new first-year students'.",
              vocabTags: ["overflowing", "hand down", "incoming freshers", "hassle"]
            },
            {
              id: "b1-t1-q4",
              num: 4,
              prompt: "How does Priya feel about the campus bike-share scheme?",
              options: [
                "She wishes she had kept taking the shuttle bus.",
                "She is pleased with it despite some small faults.",
                "She believes the docking system is completely unusable."
              ],
              answer: 1,
              skill: "inference",
              evidence: "Despite a few teething problems, it's saved me loads of time getting to morning lectures.",
              whyWrong: {
                0: "Priya khẳng định sẽ không quay lại chờ xe buýt dưới mưa.",
                2: "Cô ấy chỉ kể vài trục trặc nhỏ chứ không hề cho rằng hệ thống vô dụng."
              },
              fixTip: "Đừng đánh giá thái độ chỉ qua lời phàn nàn đầu câu; nghe kỹ mệnh đề sau 'Despite' để nắm cảm nhận tổng thể.",
              vocabTags: ["docking station", "wobbly", "teething problems", "shuttle bus"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Green Campus Week — Volunteer Notes",
          instructions: "Listen to a student organiser giving details about Saturday's volunteering event. Complete the notes with ONE WORD or A NUMBER/TIME.",
          formTitle: "Green Campus Week — Volunteer Notes",
          script: [
            { qId: "b1-t1-q5", speaker: "Claire", voice: "female_uk", text: "Hi everyone, thanks for joining Green Campus Week this Saturday! Team leaders will unlock the shed at 8:15 to set up tables, and our general volunteer briefing starts at 8:45, sharp, before the minibus leaves at 9:15." },
            { qId: "b1-t1-q6", speaker: "Claire", voice: "female_uk", text: "This week we're heading over to the community herb garden inside Harrowfield Park. In case you're writing that into your map app, it's spelled H-A-R-R-O-W-F-I-E-L-D." },
            { qId: "b1-t1-q7", speaker: "Claire", voice: "female_uk", text: "The council is lending us spades, watering cans, and reusable water bottles, so you can travel light. Just make sure you bring your own sturdy gardening gloves, because the soil can get pretty rough around the raised beds." },
            { qId: "b1-t1-q8", speaker: "Claire", voice: "female_uk", text: "Once we finish around midday, there's a free vegetarian lunch for all helpers. We normally eat inside the main canteen, though it's closed for painting this weekend, so food will be served in the greenhouse instead. See you there!" }
          ],
          questions: [
            {
              id: "b1-t1-q5",
              num: 5,
              prompt: "Time volunteer briefing begins: ______",
              answer: "8:45",
              accept: ["8:45", "8.45", "08:45", "eight forty-five", "quarter to nine"],
              hint: "Một mốc giờ (buổi sáng)",
              skill: "detail_num",
              evidence: "our general volunteer briefing starts at 8:45, sharp, before the minibus leaves at 9:15.",
              whyWrong: "Dễ nghe nhầm 8:15 (giờ mở kho cho trưởng nhóm) hoặc 9:15 (giờ xe minibus khởi hành) thay vì giờ họp phổ biến 8:45.",
              fixTip: "Khi nghe nhiều mốc giờ liền nhau, ghi tắt bên cạnh từng số: 8:15 setup, 8:45 briefing, 9:15 bus.",
              vocabTags: ["unlock", "briefing", "sharp", "minibus"]
            },
            {
              id: "b1-t1-q6",
              num: 6,
              prompt: "Name of park for herb planting: ______ Park",
              answer: "Harrowfield",
              accept: ["Harrowfield", "harrowfield"],
              hint: "Tên riêng được đánh vần từng chữ cái",
              skill: "detail_num",
              evidence: "it's spelled H-A-R-R-O-W-F-I-E-L-D.",
              whyWrong: "Tên riêng có hai chữ R liên tiếp (H-A-R-R-O-W) nên rất dễ viết thiếu chữ R hoặc nhầm nguyên âm O/A.",
              fixTip: "Ghi ngay từng chữ cái khi người nói đánh vần, rồi đọc lại một lượt để kiểm tra phụ âm đôi 'rr'.",
              vocabTags: ["herb garden", "spelled", "community", "heading over"]
            },
            {
              id: "b1-t1-q7",
              num: 7,
              prompt: "Item volunteers must bring themselves: gardening ______",
              answer: "gloves",
              accept: ["gloves", "glove", "pair of gloves"],
              hint: "Danh từ số nhiều (đồ bảo hộ tay)",
              skill: "paraphrase",
              evidence: "Just make sure you bring your own sturdy gardening gloves",
              whyWrong: "Dễ điền nhầm 'spades' hoặc 'bottles' vì nghe thấy trước, nhưng những món đó hội đồng đã cho mượn sẵn.",
              fixTip: "Chú ý từ 'lending us' (đã cung cấp) để loại đồ có sẵn, rồi tập trung sau cụm 'bring your own'.",
              vocabTags: ["spades", "travel light", "sturdy", "raised beds"]
            },
            {
              id: "b1-t1-q8",
              num: 8,
              prompt: "Place where free lunch will be served: the ______",
              answer: "greenhouse",
              accept: ["greenhouse", "green house"],
              hint: "Một danh từ chỉ địa điểm (nhà kính)",
              skill: "distractor",
              evidence: "so food will be served in the greenhouse instead.",
              whyWrong: "Bẫy rất hay gặp: nhiều bạn điền 'canteen' vì nghe thấy đầu tiên mà bỏ lỡ thông tin nó đang đóng cửa để sơn lại.",
              fixTip: "Luôn kiểm tra mệnh đề sau 'though' và 'instead' trước khi chốt địa điểm vào chỗ trống.",
              vocabTags: ["canteen", "greenhouse", "vegetarian", "helpers"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Radio Interview — Student Repair Café",
          instructions: "Listen to a campus radio interview with Elena, co-founder of a student repair café. Choose the best answer (A, B or C).",
          script: [
            { qId: "b1-t1-q9", speaker: "Sam", voice: "male_us", text: "Welcome back to Campus Pulse. Today I'm joined by Elena, who helped launch our monthly repair café. Elena, why did you want to come on the show today?" },
            { qId: "b1-t1-q9", speaker: "Elena", voice: "female_au", text: "Thanks, Sam! Mostly because we're expanding our Thursday evening sessions and we really need more student volunteers—whether you're confident fixing zips or simply good at welcoming visitors with tea." },
            { qId: "b1-t1-q10", speaker: "Sam", voice: "male_us", text: "People bring all sorts of broken stuff, don't they? What can volunteers actually repair?" },
            { qId: "b1-t1-q10", speaker: "Elena", voice: "female_au", text: "Desk lamps, torn backpacks, loose toaster plugs—we've saved dozens from landfill. The one thing we haven't been able to take on yet is cracked phone screens, since we don't have the delicate parts or insurance for those." },
            { qId: "b1-t1-q11", speaker: "Sam", voice: "male_us", text: "And you opened just last month. Did anything catch you off guard early on?" },
            { qId: "b1-t1-q11", speaker: "Elena", voice: "female_au", text: "Definitely! I expected plenty of broken kettles, and the room hire was free thanks to the union. What genuinely amazed me was how fast retired locals got in touch offering to mentor our younger fixers." },
            { qId: "b1-t1-q12", speaker: "Sam", voice: "male_us", text: "That's lovely to hear. So what's on the horizon for next semester?" },
            { qId: "b1-t1-q12", speaker: "Elena", voice: "female_au", text: "We're staying open right here on campus through the holidays, and instead of growing into a bigger hall right away, I'd rather focus on short hands-on workshops so total beginners can learn to mend their own clothes and cables." }
          ],
          questions: [
            {
              id: "b1-t1-q9",
              num: 9,
              prompt: "What is Elena's main reason for appearing on the radio show?",
              options: [
                "To recruit more students to help at the café",
                "To raise money for expensive repair equipment",
                "To ask the university for a larger hall"
              ],
              answer: 0,
              skill: "main_idea",
              evidence: "we're expanding our Thursday evening sessions and we really need more student volunteers",
              whyWrong: {
                1: "Elena không kêu gọi quyên góp tiền mua công cụ trong buổi phỏng vấn.",
                2: "Ở cuối bài cô ấy còn nói chưa muốn chuyển sang hội trường lớn hơn ngay."
              },
              fixTip: "Nghe kỹ câu trả lời đầu tiên sau lời giới thiệu — đây thường là mục đích chính của cả buổi phỏng vấn.",
              vocabTags: ["launch", "expanding", "welcoming", "volunteers"]
            },
            {
              id: "b1-t1-q10",
              num: 10,
              prompt: "Which item does the repair café NOT accept for repair yet?",
              options: [
                "Torn backpacks",
                "Broken desk lamps",
                "Cracked phone screens"
              ],
              answer: 2,
              skill: "negation",
              evidence: "The one thing we haven't been able to take on yet is cracked phone screens",
              whyWrong: {
                0: "Ba lô rách nằm trong danh sách các món quán đã sửa được.",
                1: "Đèn bàn hỏng cũng được nhắc tới là loại đồ quán thường cứu khỏi bãi rác."
              },
              fixTip: "Bắt cụm giới hạn phủ định 'The one thing we haven't been able to take on yet' để chọn đúng ngoại lệ.",
              vocabTags: ["landfill", "take on", "delicate", "insurance"]
            },
            {
              id: "b1-t1-q11",
              num: 11,
              prompt: "What surprised Elena most during the café's first month?",
              options: [
                "How much it cost to rent the room",
                "How quickly older local people offered to help",
                "How few broken kettles students brought in"
              ],
              answer: 1,
              skill: "inference",
              evidence: "What genuinely amazed me was how fast retired locals got in touch offering to mentor our younger fixers.",
              whyWrong: {
                0: "Tiền thuê phòng hoàn toàn miễn phí nhờ hội sinh viên.",
                2: "Cô ấy đã dự đoán trước chuyện có nhiều ấm đun nước hỏng nên không hề ngạc nhiên."
              },
              fixTip: "Nối các từ cảm xúc tương đương: 'genuinely amazed' tương ứng 'surprised most' và 'retired locals' tương ứng 'older local people'.",
              vocabTags: ["catch off guard", "genuinely amazed", "retired locals", "mentor"]
            },
            {
              id: "b1-t1-q12",
              num: 12,
              prompt: "What does Elena plan to focus on next semester?",
              options: [
                "Closing the café during university holidays",
                "Moving the café to a building off campus",
                "Teaching practical beginner repair workshops"
              ],
              answer: 2,
              skill: "main_idea",
              evidence: "I'd rather focus on short hands-on workshops so total beginners can learn to mend their own clothes and cables.",
              whyWrong: {
                0: "Elena nói rõ quán vẫn mở cửa xuyên kỳ nghỉ.",
                1: "Cô ấy khẳng định vẫn giữ hoạt động ngay trong khuôn viên trường."
              },
              fixTip: "Lắng nghe cấu trúc ưu tiên 'instead of ... I'd rather focus on ...' để chốt kế hoạch chính trong tương lai.",
              vocabTags: ["on the horizon", "hands-on", "total beginners", "mend"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 2: Smart Travel Apps & Hostel Reviews
    // =========================================================================
    {
      id: "b1-t2",
      level: "B1",
      index: 2,
      free: true,
      title: "Smart Travel Apps & Hostel Reviews",
      topic: "Technology & Travel",
      durationMin: 12,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Conversations on Travel Tech",
          instructions: "Listen to four short dialogues about travel apps and hostels. For each question, choose the best answer (A, B or C).",
          script: [
            // q1 — paraphrase
            { qId: "b1-t2-q1", speaker: "Nina", voice: "female_uk", text: "Did that new offline map app come in handy in Porto, Leo?" },
            { qId: "b1-t2-q1", speaker: "Leo", voice: "male_uk", text: "Honestly, it installed in seconds and barely touched my battery, which was great." },
            { qId: "b1-t2-q1", speaker: "Nina", voice: "female_uk", text: "Sounds ideal then!" },
            { qId: "b1-t2-q1", speaker: "Leo", voice: "male_uk", text: "Except it sent me down two closed alleys. The street layout hadn't been updated since last year, so I kept hitting construction fences." },
            // q2 — distractor
            { qId: "b1-t2-q2", speaker: "Carlos", voice: "male_us", text: "Look, that hostel near the station has a private twin room left on the listing." },
            { qId: "b1-t2-q2", speaker: "Zoe", voice: "female_au", text: "Wait—refresh the page. Oh no, someone just grabbed the twin! What's left?" },
            { qId: "b1-t2-q2", speaker: "Carlos", voice: "male_us", text: "An eight-bed mixed dorm or a four-bed dorm. The eight-bed is four euros cheaper, though the reviews complain about slamming doors all night." },
            { qId: "b1-t2-q2", speaker: "Zoe", voice: "female_au", text: "Let's pay the tiny bit extra for the four-bed dorm. I actually want to get some sleep before our morning train." },
            // q3 — detail_num
            { qId: "b1-t2-q3", speaker: "Jake", voice: "male_au", text: "Wow, staying right by the harbour in Valencia must've cost a fortune. Was it twenty-eight euros a night?" },
            { qId: "b1-t2-q3", speaker: "Mei", voice: "female_us", text: "That was the standard rate shown on the hostel website, yeah. Last month's place in Seville cost me twenty-two." },
            { qId: "b1-t2-q3", speaker: "Jake", voice: "male_au", text: "So you spent twenty-eight again?" },
            { qId: "b1-t2-q3", speaker: "Mei", voice: "female_us", text: "No, I entered a first-booking voucher in the app that knocked nine euros off, so my actual bill worked out to nineteen euros a night!" },
            // q4 — inference
            { qId: "b1-t2-q4", speaker: "Ava", voice: "female_uk", text: "This guesthouse has forty glowing five-star reviews—let's book it right now, Tomas." },
            { qId: "b1-t2-q4", speaker: "Tomas", voice: "male_uk", text: "Hold on a second. Notice how nearly all of them were posted in the exact same week using almost identical phrasing?" },
            { qId: "b1-t2-q4", speaker: "Ava", voice: "female_uk", text: "Oh, I didn't check the dates. Maybe they just had a busy group trip?" },
            { qId: "b1-t2-q4", speaker: "Tomas", voice: "male_uk", text: "Could be, though I'd rather read the middle three-star comments before parting with our deposit. Those usually sound like real guests." }
          ],
          questions: [
            {
              id: "b1-t2-q1",
              num: 1,
              prompt: "What issue did Leo run into with the offline map app?",
              options: [
                "It used up his phone battery very quickly.",
                "Its street information was out of date.",
                "It failed to download before his flight."
              ],
              answer: 1,
              skill: "paraphrase",
              evidence: "The street layout hadn't been updated since last year",
              whyWrong: {
                0: "Leo nói ứng dụng gần như không làm hao pin.",
                2: "Ứng dụng cài đặt xong chỉ trong vài giây."
              },
              fixTip: "Nhận diện cách diễn đạt lại: 'hadn't been updated since last year' đồng nghĩa với 'out of date'.",
              vocabTags: ["come in handy", "barely touched", "street layout", "alleys"]
            },
            {
              id: "b1-t2-q2",
              num: 2,
              prompt: "Which room do Carlos and Zoe decide to book?",
              options: [
                "A four-bed dorm",
                "A private twin room",
                "An eight-bed mixed dorm"
              ],
              answer: 0,
              skill: "distractor",
              evidence: "Let's pay the tiny bit extra for the four-bed dorm.",
              whyWrong: {
                1: "Phòng đôi riêng vừa có người khác đặt mất ngay khi tải lại trang.",
                2: "Phòng 8 giường rẻ hơn nhưng ồn nên hai bạn quyết định bỏ qua."
              },
              fixTip: "Khi nghe thấy cả 3 loại phòng đều được nhắc tên, đánh dấu nhanh từng phòng nào 'grabbed' (hết) hoặc bị chê ồn.",
              vocabTags: ["refresh", "grabbed", "mixed dorm", "slamming doors"]
            },
            {
              id: "b1-t2-q3",
              num: 3,
              prompt: "How much did Mei actually pay per night in Valencia?",
              options: [
                "€22",
                "€28",
                "€19"
              ],
              answer: 2,
              skill: "detail_num",
              evidence: "knocked nine euros off, so my actual bill worked out to nineteen euros a night!",
              whyWrong: {
                0: "22 euro là giá nhà trọ tháng trước ở Seville.",
                1: "28 euro chỉ là giá niêm yết trước khi dùng mã giảm giá."
              },
              fixTip: "Gạch chân con số cuối sau cụm 'actual bill worked out to' để tránh chọn nhầm giá gốc hay giá nơi khác.",
              vocabTags: ["standard rate", "voucher", "knocked off", "worked out to"]
            },
            {
              id: "b1-t2-q4",
              num: 4,
              prompt: "Why is Tomas cautious about booking the guesthouse immediately?",
              options: [
                "He only trusts printed paper guidebooks.",
                "He suspects some top reviews may not be genuine.",
                "He has already stayed there and disliked it."
              ],
              answer: 1,
              skill: "inference",
              evidence: "Notice how nearly all of them were posted in the exact same week using almost identical phrasing?",
              whyWrong: {
                0: "Tomas vẫn đọc đánh giá trên mạng (cụ thể là đánh giá 3 sao), không đòi dùng sách giấy.",
                2: "Cậu ấy chưa từng ở đây mà chỉ nghi ngờ độ tin cậy của loạt bình luận."
              },
              fixTip: "Suy luận từ chi tiết bất thường (đăng cùng tuần, lời văn giống hệt) và câu đối lập 'sound like real guests'.",
              vocabTags: ["glowing reviews", "identical phrasing", "deposit", "genuine"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: WayMate Travel App — User Guide",
          instructions: "Listen to a short audio guide for the WayMate travel app. Complete the notes with ONE WORD, A NUMBER or A CODE.",
          formTitle: "WayMate Travel App — Student Guide",
          script: [
            { qId: "b1-t2-q5", speaker: "Dan", voice: "male_uk", text: "Welcome to WayMate, the smart backpacker companion! Our regular membership is £6.99 a month, though verified university students only pay £3.50 a month, billed flexibly with no annual contract." },
            { qId: "b1-t2-q6", speaker: "Dan", voice: "male_uk", text: "Before you cross a border, download your city pack on Wi-Fi. Offline mode keeps your street maps, bus timetables, and currency converter working smoothly—only the live chat needs a mobile signal to send messages." },
            { qId: "b1-t2-q7", speaker: "Dan", voice: "male_uk", text: "When comparing hostels, don't just rely on the star score. To see whether a locker really fits a large backpack, scroll through the pictures uploaded by recent guests—they're far more honest than official adverts." },
            { qId: "b1-t2-q8", speaker: "Dan", voice: "male_uk", text: "Finally, enter our seasonal promo code at checkout for fifteen percent off partner hostels. That code is BRISK15—B-R-I-S-K, followed by the number fifteen. Safe travels!" }
          ],
          questions: [
            {
              id: "b1-t2-q5",
              num: 5,
              prompt: "Monthly price for students: £______",
              answer: "3.50",
              accept: ["3.50", "3.5", "three fifty", "£3.50"],
              hint: "Một con số tiền tệ (đã có ký hiệu £)",
              skill: "detail_num",
              evidence: "verified university students only pay £3.50 a month",
              whyWrong: "Dễ ghi nhầm mức giá phổ thông £6.99 được đọc trước thay vì giá ưu đãi £3.50 dành cho sinh viên.",
              fixTip: "Khi câu hỏi có giới hạn đối tượng ('for students'), chỉ ghi con số gắn liền với đúng nhóm đó.",
              vocabTags: ["membership", "verified", "annual contract", "flexibly"]
            },
            {
              id: "b1-t2-q6",
              num: 6,
              prompt: "Feature unavailable in offline mode: live ______",
              answer: "chat",
              accept: ["chat", "messaging"],
              hint: "Một danh từ ngắn (đã có từ live phía trước)",
              skill: "negation",
              evidence: "only the live chat needs a mobile signal to send messages.",
              whyWrong: "Bản đồ, lịch xe buýt và công cụ đổi tiền đều hoạt động ngoại tuyến nên không phải đáp án.",
              fixTip: "Nghe cấu trúc loại trừ 'only ... needs a mobile signal' để tóm gọn tính năng duy nhất không dùng offline được.",
              vocabTags: ["city pack", "timetables", "currency converter", "signal"]
            },
            {
              id: "b1-t2-q7",
              num: 7,
              prompt: "Check recent guest ______ to judge locker size.",
              answer: "photos",
              accept: ["photos", "pictures", "images"],
              hint: "Danh từ số nhiều",
              skill: "paraphrase",
              evidence: "scroll through the pictures uploaded by recent guests",
              whyWrong: "Điền nhầm 'star score' hoặc 'adverts' sẽ sai nghĩa vì người nói khuyên đừng chỉ tin vào điểm sao hay ảnh quảng cáo.",
              fixTip: "Chú ý từ 'pictures' và dạng đồng nghĩa 'photos' đều được chấp nhận — kiểm tra danh từ số nhiều khớp ngữ cảnh.",
              vocabTags: ["locker", "scroll through", "uploaded", "official adverts"]
            },
            {
              id: "b1-t2-q8",
              num: 8,
              prompt: "Promo code for 15% hostel discount: ______",
              answer: "BRISK15",
              accept: ["BRISK15", "brisk15", "brisk 15"],
              hint: "Mã gồm 5 chữ cái in hoa và 2 chữ số",
              skill: "detail_num",
              evidence: "That code is BRISK15—B-R-I-S-K, followed by the number fifteen.",
              whyWrong: "Dễ nhầm số 15 với 50 (-teen vs -ty) hoặc viết nhầm chữ B thành P / S thành F.",
              fixTip: "Ghi liền mã gồm chữ và số ngay khi nghe đánh vần, kiểm tra trọng âm fif-TEEN (15) khác FIF-ty (50).",
              vocabTags: ["promo code", "checkout", "partner hostels", "seasonal"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Podcast Interview — Smart Budget Travel",
          instructions: "Listen to a podcast interview with Hannah, a student travel blogger. For each question, choose the best answer (A, B or C).",
          script: [
            { qId: "b1-t2-q9", speaker: "Ollie", voice: "male_us", text: "Today on Carry-On Chat, blogger Hannah Brooks shares how technology shapes budget trips. Hannah, do travel apps make journeys effortlessly smooth?" },
            { qId: "b1-t2-q9", speaker: "Hannah", voice: "female_uk", text: "They're brilliant for splitting bills or spotting delays, sure. Even so, apps work best when you pair them with your own common sense—staring at your screen won't tell you a neighbourhood feels deserted after dark." },
            { qId: "b1-t2-q10", speaker: "Ollie", voice: "male_us", text: "Good point! Speaking of mistakes, you mentioned changing a habit after your trip to Lisbon?" },
            { qId: "b1-t2-q10", speaker: "Hannah", voice: "female_uk", text: "Ha, yes! I still book trains weeks ahead and pack a spare power bank, definitely. What I quit doing was reading only the top five-star reviews—I ended up in a hostel with loud rooftop parties until three a.m. because I'd skipped the critical feedback." },
            { qId: "b1-t2-q11", speaker: "Ollie", voice: "male_us", text: "Ouch! So what hostel extra matters most to you nowadays?" },
            { qId: "b1-t2-q11", speaker: "Hannah", voice: "female_uk", text: "Years ago I'd filter strictly for free breakfast, until I realised supermarket fruit tastes far better. These days, a quiet reading corner where I can edit photos or video-call home is absolute gold." },
            { qId: "b1-t2-q12", speaker: "Ollie", voice: "male_us", text: "Looking back at your very first solo hostel stay, any regrets?" },
            { qId: "b1-t2-q12", speaker: "Hannah", voice: "female_uk", text: "Oh, I was terrified walking through the front door at nineteen, and my bunk was right by the squeaky window. Yet I'm so glad I didn't retreat to a pricey hotel—navigating that week alone gave me real belief in myself." }
          ],
          questions: [
            {
              id: "b1-t2-q9",
              num: 9,
              prompt: "What main opinion does Hannah express about travel apps?",
              options: [
                "Free versions are rarely reliable enough to use abroad.",
                "They are most useful alongside personal judgement.",
                "They completely replace speaking with local residents."
              ],
              answer: 1,
              skill: "main_idea",
              evidence: "apps work best when you pair them with your own common sense",
              whyWrong: {
                0: "Hannah không phàn nàn ứng dụng miễn phí kém tin cậy.",
                2: "Cô ấy không nói ứng dụng thay thế hoàn toàn việc hỏi người dân địa phương."
              },
              fixTip: "Chú ý thông điệp chính nằm ngay sau 'Even so' — từ nối giúp cân bằng khen và khuyên.",
              vocabTags: ["splitting bills", "common sense", "deserted", "pair with"]
            },
            {
              id: "b1-t2-q10",
              num: 10,
              prompt: "Which habit did Hannah give up after visiting Lisbon?",
              options: [
                "Checking only the highest-rated reviews",
                "Reserving train tickets several weeks early",
                "Carrying an extra portable charger"
              ],
              answer: 0,
              skill: "negation",
              evidence: "What I quit doing was reading only the top five-star reviews",
              whyWrong: {
                1: "Cô ấy vẫn tiếp tục đặt tàu sớm trước vài tuần.",
                2: "Cô ấy vẫn mang theo sạc dự phòng như thói quen cố định."
              },
              fixTip: "Nghe kỹ cụm phủ định ẩn 'What I quit doing was...' để phân biệt thói quen đã bỏ với thói quen còn giữ.",
              vocabTags: ["quit", "power bank", "rooftop parties", "critical feedback"]
            },
            {
              id: "b1-t2-q11",
              num: 11,
              prompt: "Which hostel facility does Hannah consider most valuable now?",
              options: [
                "Complimentary morning breakfast",
                "A lively rooftop entertainment area",
                "A peaceful space to read or work"
              ],
              answer: 2,
              skill: "distractor",
              evidence: "These days, a quiet reading corner where I can edit photos or video-call home is absolute gold.",
              whyWrong: {
                0: "Bữa sáng miễn phí là tiêu chí cũ từ nhiều năm trước mà Hannah đã bỏ.",
                1: "Tầng thượng ồn ào là trải nghiệm tệ cô ấy từng gặp ở Lisbon chứ không phải tiện ích yêu thích."
              },
              fixTip: "So sánh dấu thời gian 'Years ago' (tiêu chí cũ) với 'These days' (tiêu chí mới) để không rơi vào bẫy đổi ý.",
              vocabTags: ["filter strictly", "reading corner", "absolute gold", "nowadays"]
            },
            {
              id: "b1-t2-q12",
              num: 12,
              prompt: "How does Hannah seem to feel about her first solo hostel stay?",
              options: [
                "Grateful for how much confidence it helped her build",
                "Disappointed that she didn't book a hotel room instead",
                "Annoyed that the room was near a noisy street"
              ],
              answer: 0,
              skill: "inference",
              evidence: "navigating that week alone gave me real belief in myself.",
              whyWrong: {
                1: "Cô ấy vui vì đã không bỏ cuộc để chuyển sang khách sạn đắt tiền.",
                2: "Cô ấy chỉ nhắc vui chi tiết cửa sổ kêu cót két chứ không tỏ ra bực tức."
              },
              fixTip: "Đọc kỹ thái độ sau 'Yet I'm so glad': 'real belief in myself' đồng nghĩa với 'confidence'.",
              vocabTags: ["terrified", "squeaky", "retreat", "belief in myself"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 3: School Radio Show & Local Music Fest
    // =========================================================================
    {
      id: "b1-t3",
      level: "B1",
      index: 3,
      free: false,
      title: "School Radio Show & Local Music Fest",
      topic: "Media & Culture",
      durationMin: 13,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Conversations on Radio & Music",
          instructions: "Listen to four short dialogues about a school radio show and a music festival. Choose the best answer (A, B or C).",
          script: [
            // q1 — distractor
            { qId: "b1-t3-q1", speaker: "Ruby", voice: "female_us", text: "Wait, our first live radio broadcast is still set for Tuesday morning, right?" },
            { qId: "b1-t3-q1", speaker: "Ethan", voice: "male_uk", text: "Mrs Bell had to shift it because the year-ten mock exams need the quiet corridor on Tuesday." },
            { qId: "b1-t3-q1", speaker: "Ruby", voice: "female_us", text: "Okay, so Wednesday afternoon during clubs?" },
            { qId: "b1-t3-q1", speaker: "Ethan", voice: "male_uk", text: "Sports news booked Wednesday. We've got the Thursday evening slot instead—six till seven." },
            // q2 — paraphrase
            { qId: "b1-t3-q2", speaker: "Leila", voice: "female_uk", text: "We're short-handed for the festival preview episode next week, Ben. Fancy reading questions to the teachers?" },
            { qId: "b1-t3-q2", speaker: "Ben", voice: "male_us", text: "Honestly, my voice sounds awful when I'm nervous on mic, and I haven't a clue how to fix those loose cables." },
            { qId: "b1-t3-q2", speaker: "Leila", voice: "female_uk", text: "No problem, there's plenty of behind-the-scenes work." },
            { qId: "b1-t3-q2", speaker: "Ben", voice: "male_us", text: "What I'd really love is picking the songs between segments—I've already built a playlist of local indie bands." },
            // q3 — negation
            { qId: "b1-t3-q3", speaker: "Chloe", voice: "female_au", text: "I'm shocked the acoustic trio didn't get the opening spot at the music fest! Their singer had an incredible voice." },
            { qId: "b1-t3-q3", speaker: "Josh", voice: "male_au", text: "Yeah, the judges loved her tone, and they were the first band ready on stage for auditions." },
            { qId: "b1-t3-q3", speaker: "Chloe", voice: "female_au", text: "Then why didn't they make the cut?" },
            { qId: "b1-t3-q3", speaker: "Josh", voice: "male_au", text: "The rules required at least three self-written tracks, and they'd only brought covers plus one original tune." },
            // q4 — main_idea
            { qId: "b1-t3-q4", speaker: "Gabe", voice: "male_uk", text: "Should we ask the folk duo from the market to be our very first festival guest on air?" },
            { qId: "b1-t3-q4", speaker: "Freya", voice: "female_uk", text: "They're fun, though the jazz pianist lives two streets from school, so she could drop in even at short notice." },
            { qId: "b1-t3-q4", speaker: "Gabe", voice: "male_uk", text: "True, and a live keyboard track would really wake listeners up." },
            { qId: "b1-t3-q4", speaker: "Freya", voice: "female_uk", text: "All right, let's invite the pianist first and save the folk duo for episode two." }
          ],
          questions: [
            {
              id: "b1-t3-q1",
              num: 1,
              prompt: "When will the students' first live radio broadcast take place?",
              options: [
                "Tuesday morning",
                "Wednesday afternoon",
                "Thursday evening"
              ],
              answer: 2,
              skill: "distractor",
              evidence: "We've got the Thursday evening slot instead—six till seven.",
              whyWrong: {
                0: "Sáng thứ Ba bị hủy vì học sinh lớp 10 thi thử cần giữ yên lặng hành lang.",
                1: "Chiều thứ Tư đã bị nhóm tin thể thao đăng ký mất."
              },
              fixTip: "Khi lịch bị đổi nhiều lần trong đoạn hội thoại, chỉ ghi lại mốc cuối cùng sau từ 'instead'.",
              vocabTags: ["broadcast", "shift", "mock exams", "slot"]
            },
            {
              id: "b1-t3-q2",
              num: 2,
              prompt: "What job does Ben offer to do for the episode?",
              options: [
                "Select the music played between chats",
                "Interview teachers live on microphone",
                "Repair faulty studio microphones"
              ],
              answer: 0,
              skill: "paraphrase",
              evidence: "What I'd really love is picking the songs between segments",
              whyWrong: {
                1: "Ben ngại lên mic phỏng vấn vì giọng dễ run khi lo lắng.",
                2: "Cậu ấy thừa nhận không biết cách sửa dây cáp lỏng."
              },
              fixTip: "Bắt nhanh cặp đồng nghĩa: 'picking the songs between segments' = 'select the music played between chats'.",
              vocabTags: ["short-handed", "behind-the-scenes", "segments", "playlist"]
            },
            {
              id: "b1-t3-q3",
              num: 3,
              prompt: "Why wasn't the acoustic trio picked to open the festival?",
              options: [
                "They turned up late for the audition.",
                "They lacked enough original songs.",
                "The judges disliked their lead singer."
              ],
              answer: 1,
              skill: "negation",
              evidence: "The rules required at least three self-written tracks, and they'd only brought covers plus one original tune.",
              whyWrong: {
                0: "Họ thậm chí còn là nhóm đầu tiên sẵn sàng trên sân khấu thử giọng.",
                2: "Ban giám khảo rất thích chất giọng của ca sĩ chính."
              },
              fixTip: "Lắng nghe từ 'only' trong 'only brought covers plus one original tune' để thấy lý do không đạt yêu cầu 3 bài tự sáng tác.",
              vocabTags: ["make the cut", "auditions", "self-written", "covers"]
            },
            {
              id: "b1-t3-q4",
              num: 4,
              prompt: "What are Gabe and Freya mainly trying to decide?",
              options: [
                "How to advertise episode two online",
                "Where to borrow a keyboard for the studio",
                "Which local musician to invite first"
              ],
              answer: 2,
              skill: "main_idea",
              evidence: "let's invite the pianist first and save the folk duo for episode two.",
              whyWrong: {
                0: "Họ không hề bàn chuyện quảng cáo tập 2 trên mạng.",
                1: "Hai bạn chỉ nhắc tới phần trình diễn keyboard chứ không hỏi mượn đàn."
              },
              fixTip: "Liên kết câu hỏi mở đầu ('very first festival guest') với câu chốt cuối để nắm đúng chủ đề chính.",
              vocabTags: ["folk duo", "on air", "at short notice", "drop in"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Harbour Sound Fest — Crew Briefing",
          instructions: "Listen to the festival manager briefing student helpers. Complete the notes with ONE or TWO WORDS, or A DATE.",
          formTitle: "Harbour Sound Music Fest — Crew Briefing",
          script: [
            { qId: "b1-t3-q5", speaker: "Martin", voice: "male_uk", text: "Morning team, thanks for helping out at Harbour Sound! Just to keep dates straight: our full sound-check rehearsal falls on the 12th of July, and the festival opens to the public on the 14th of July." },
            { qId: "b1-t3-q6", speaker: "Martin", voice: "male_uk", text: "If you're guiding indie bands after lunch, please note a stage change. They were originally listed for the Courtyard, but we've moved every indie set onto the Meadow Stage so crowds have more room." },
            { qId: "b1-t3-q7", speaker: "Martin", voice: "male_uk", text: "Security is pretty strict this year, so remember to keep your blue plastic pass hanging around your neck throughout your shift—never tuck your lanyard away inside your jacket pocket." },
            { qId: "b1-t3-q8", speaker: "Martin", voice: "male_uk", text: "Finally, at the entry bags check, plastic water bottles are completely welcome for free refills, yet visitors must NOT carry glass bottles inside the park for safety reasons. Let's have a fantastic weekend!" }
          ],
          questions: [
            {
              id: "b1-t3-q5",
              num: 5,
              prompt: "Festival opening date: ______",
              answer: "14th July",
              accept: ["14th July", "14 July", "July 14", "July 14th", "14/07", "14/7"],
              hint: "Một ngày trong tháng 7",
              skill: "detail_num",
              evidence: "the festival opens to the public on the 14th of July.",
              whyWrong: "Dễ điền nhầm ngày 12/7 (ngày tổng duyệt âm thanh) thay vì 14/7 (ngày chính thức mở cửa cho khán giả).",
              fixTip: "Khi có 2 ngày gần nhau, nghe rõ động từ đi kèm ('rehearsal' khác 'opens to the public').",
              vocabTags: ["sound-check", "rehearsal", "falls on", "public"]
            },
            {
              id: "b1-t3-q6",
              num: 6,
              prompt: "New stage for indie bands: the ______ Stage",
              answer: "Meadow",
              accept: ["Meadow", "meadow"],
              hint: "Một danh từ tên riêng sân khấu",
              skill: "distractor",
              evidence: "we've moved every indie set onto the Meadow Stage",
              whyWrong: "Courtyard là sân khấu trong lịch cũ trước khi ban tổ chức chuyển để có thêm không gian cho khán giả.",
              fixTip: "Bỏ qua địa điểm sau 'originally listed for' và ghi lấy địa điểm sau 'moved ... onto'.",
              vocabTags: ["stage change", "originally listed", "indie set", "crowds"]
            },
            {
              id: "b1-t3-q7",
              num: 7,
              prompt: "ID pass worn around the neck: ______",
              answer: "lanyard",
              accept: ["lanyard", "a lanyard", "blue lanyard", "staff lanyard"],
              hint: "Một danh từ số ít (dây đeo thẻ)",
              skill: "paraphrase",
              evidence: "never tuck your lanyard away inside your jacket pocket.",
              whyWrong: "Nếu ghi 'pass' hoặc 'jacket' thì chưa đúng vật cụ thể được diễn đạt bằng cụm 'hanging around your neck'.",
              fixTip: "Nghe phần mô tả công dụng ở đầu câu để đoán trước từ chuyên dụng 'lanyard' (dây đeo thẻ) sắp xuất hiện.",
              vocabTags: ["plastic pass", "lanyard", "shift", "tuck away"]
            },
            {
              id: "b1-t3-q8",
              num: 8,
              prompt: "Item banned at bag check: ______ bottles",
              answer: "glass",
              accept: ["glass", "glass bottles"],
              hint: "Một tính từ/danh từ chỉ chất liệu",
              skill: "negation",
              evidence: "visitors must NOT carry glass bottles inside the park for safety reasons.",
              whyWrong: "Chai nước nhựa được mang vào để lấy nước miễn phí; chỉ chai thủy tinh mới bị cấm.",
              fixTip: "Chú ý trọng âm vào từ phủ định mạnh 'NOT' để không điền nhầm 'plastic' vào ô vật bị cấm.",
              vocabTags: ["bag check", "refills", "glass bottles", "safety reasons"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Radio Interview — Youth Music Presenter",
          instructions: "Listen to Maya interviewing DJ Kiran about youth radio and discovering new artists. Choose the best answer (A, B or C).",
          script: [
            { qId: "b1-t3-q9", speaker: "Maya", voice: "female_uk", text: "Joining us is Kiran Patel, host of Friday's youth music hour. Kiran, what originally pushed you to launch a show dedicated to local artists?" },
            { qId: "b1-t3-q9", speaker: "Kiran", voice: "male_us", text: "I wasn't chasing fame or trying to run editing classes, honestly. I just kept watching talented school bands play empty rooms, and I felt they deserved proper airtime where their town could actually hear them." },
            { qId: "b1-t3-q10", speaker: "Maya", voice: "female_uk", text: "Surely streaming apps help new bands get discovered nowadays though?" },
            { qId: "b1-t3-q10", speaker: "Kiran", voice: "male_us", text: "To a point, yes. Yet algorithms tend to push safe, familiar tracks that already match what people played yesterday. Anything slightly unusual easily gets buried under big pop releases." },
            { qId: "b1-t3-q11", speaker: "Maya", voice: "female_uk", text: "Going live takes nerve. Did you have any disasters on your very first broadcast?" },
            { qId: "b1-t3-q11", speaker: "Kiran", voice: "male_us", text: "Oh, loads! I mispronounced the drummer's surname and completely forgot the news jingle. At least I never accidentally talked over the chorus—my mentor drilled that rule into me from day one." },
            { qId: "b1-t3-q12", speaker: "Maya", voice: "female_uk", text: "Ha, solid advice! What tip would you pass on to nervous students dreaming of presenting?" },
            { qId: "b1-t3-q12", speaker: "Kiran", voice: "male_us", text: "Don't script every single joke, because it sounds robotic. Instead, picture chatting across a kitchen table to one close friend—your natural warmth comes straight through the microphone." }
          ],
          questions: [
            {
              id: "b1-t3-q9",
              num: 9,
              prompt: "Why did Kiran originally create his Friday radio programme?",
              options: [
                "To train classmates in sound-editing software",
                "To give unknown local bands a chance to be heard",
                "To build a large personal following quickly"
              ],
              answer: 1,
              skill: "main_idea",
              evidence: "I felt they deserved proper airtime where their town could actually hear them.",
              whyWrong: {
                0: "Kiran khẳng định không làm chương trình để dạy phần mềm chỉnh âm.",
                2: "Anh ấy nói rõ không theo đuổi sự nổi tiếng cá nhân."
              },
              fixTip: "Loại nhanh 2 mục đích bị phủ định bằng 'wasn't chasing ... or trying to ...' để giữ lại lý do thật.",
              vocabTags: ["dedicated", "chasing fame", "empty rooms", "airtime"]
            },
            {
              id: "b1-t3-q10",
              num: 10,
              prompt: "What does Kiran think about music streaming algorithms?",
              options: [
                "They make it harder for unusual music to get noticed.",
                "They choose songs more thoughtfully than radio DJs.",
                "They mostly encourage listeners to try new genres."
              ],
              answer: 0,
              skill: "inference",
              evidence: "Anything slightly unusual easily gets buried under big pop releases.",
              whyWrong: {
                1: "Kiran chê thuật toán chỉ chọn nhạc an toàn, quen tai chứ không khen hơn DJ.",
                2: "Anh ấy cho rằng thuật toán lặp lại thể loại cũ thay vì gợi mở nhạc mới lạ."
              },
              fixTip: "Suy luận qua hình ảnh ẩn dụ 'gets buried under big pop releases' (bị chôn vùi dưới các bản pop lớn).",
              vocabTags: ["algorithms", "familiar tracks", "buried", "releases"]
            },
            {
              id: "b1-t3-q11",
              num: 11,
              prompt: "Which mistake did Kiran avoid during his first live broadcast?",
              options: [
                "Saying a band member's name incorrectly",
                "Forgetting to play the news jingle",
                "Speaking over a song's chorus"
              ],
              answer: 2,
              skill: "negation",
              evidence: "At least I never accidentally talked over the chorus",
              whyWrong: {
                0: "Anh ấy thú nhận đã đọc sai họ của tay trống.",
                1: "Anh ấy cũng quên mất đoạn nhạc hiệu bản tin."
              },
              fixTip: "Gặp câu hỏi 'avoid / did NOT', chú ý các từ phủ định mạnh như 'never accidentally' để tìm lỗi duy nhất không mắc.",
              vocabTags: ["disasters", "mispronounced", "jingle", "drilled into"]
            },
            {
              id: "b1-t3-q12",
              num: 12,
              prompt: "What advice does Kiran offer to nervous beginner presenters?",
              options: [
                "Prepare a word-for-word script for every joke.",
                "Imagine speaking to a single close friend.",
                "Avoid listening back to their own recordings."
              ],
              answer: 1,
              skill: "paraphrase",
              evidence: "picture chatting across a kitchen table to one close friend",
              whyWrong: {
                0: "Kiran khuyên không viết sẵn từng câu đùa vì nghe sẽ cứng như máy.",
                2: "Anh ấy không đề cập việc tránh nghe lại bản ghi âm."
              },
              fixTip: "Nhớ cặp paraphrase thông dụng ở PET: 'picture chatting to' tương đương 'imagine speaking to'.",
              vocabTags: ["robotic", "picture chatting", "natural warmth", "script"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 4: Healthy Sleep Habits & Exam Stress
    // =========================================================================
    {
      id: "b1-t4",
      level: "B1",
      index: 4,
      free: false,
      title: "Healthy Sleep Habits & Exam Stress",
      topic: "Health & Wellbeing",
      durationMin: 13,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Conversations on Sleep & Stress",
          instructions: "Listen to four short dialogues about exam preparation and healthy sleep. Choose the best answer (A, B or C).",
          script: [
            // q1 — negation
            { qId: "b1-t4-q1", speaker: "Daniel", voice: "male_uk", text: "Ever since revision started, I lie awake for hours staring at the ceiling. Should I stop stretching before bed?" },
            { qId: "b1-t4-q1", speaker: "Doctor", voice: "female_au", text: "No, gentle stretching actually helps your muscles unwind, and jotting tomorrow's tasks in a notebook clears your head." },
            { qId: "b1-t4-q1", speaker: "Daniel", voice: "male_uk", text: "I do drink a mug of green tea at ten while checking notes—is that okay?" },
            { qId: "b1-t4-q1", speaker: "Doctor", voice: "female_au", text: "That's likely the culprit. Green tea still contains caffeine, so please don't have it late in the evening." },
            // q2 — distractor
            { qId: "b1-t4-q2", speaker: "Omar", voice: "male_us", text: "You looked super calm walking into the biology exam, Grace. Were you cramming flashcards on the bus again?" },
            { qId: "b1-t4-q2", speaker: "Grace", voice: "female_uk", text: "I tried that last term and nearly panicked when I forgot a single definition! Loud rock music didn't work either—just made my heart race faster." },
            { qId: "b1-t4-q2", speaker: "Omar", voice: "male_us", text: "So what did you do differently this morning?" },
            { qId: "b1-t4-q2", speaker: "Grace", voice: "female_uk", text: "I arrived ten minutes early, put my notes away, and took slow walks around the courtyard focusing on my breathing." },
            // q3 — inference
            { qId: "b1-t4-q3", speaker: "Tara", voice: "female_us", text: "Look at my new revision timetable, Owen—straight study blocks from four p.m. till eleven every single evening!" },
            { qId: "b1-t4-q3", speaker: "Owen", voice: "male_au", text: "Seven hours without a single break or walk outside? Wow, you're ambitious." },
            { qId: "b1-t4-q3", speaker: "Tara", voice: "female_us", text: "Maybe I can follow it right through to Friday." },
            { qId: "b1-t4-q3", speaker: "Owen", voice: "male_au", text: "You might manage Monday, sure, though by Wednesday your brain will be exhausted. Honestly, I'd build in proper pauses before burning out." },
            // q4 — main_idea
            { qId: "b1-t4-q4", speaker: "Nurse", voice: "female_uk", text: "Good morning, Year Eleven. Just a quick announcement before registration: exams won't change rooms this week, and afternoon PE is still running as normal." },
            { qId: "b1-t4-q4", speaker: "Nurse", voice: "female_uk", text: "However, we know revision pressure has been building lately. So this Thursday at 3:30 in the library, we're hosting a free forty-minute workshop on practical ways to manage exam stress—come along and bring a friend if you'd like." }
          ],
          questions: [
            {
              id: "b1-t4-q1",
              num: 1,
              prompt: "What does the doctor advise Daniel NOT to do late in the evening?",
              options: [
                "Drink green tea while studying",
                "Write down tomorrow's tasks",
                "Do gentle stretching exercises"
              ],
              answer: 0,
              skill: "negation",
              evidence: "Green tea still contains caffeine, so please don't have it late in the evening.",
              whyWrong: {
                1: "Bác sĩ khen việc ghi lại việc cần làm ngày mai giúp đầu óc nhẹ nhõm.",
                2: "Bác sĩ nói giãn cơ nhẹ giúp thư giãn chứ không khuyên dừng."
              },
              fixTip: "Nghe chính xác thứ bị gọi là 'the culprit' (thủ phạm) và câu cấm 'please don't have it'.",
              vocabTags: ["unwind", "jotting", "culprit", "caffeine"]
            },
            {
              id: "b1-t4-q2",
              num: 2,
              prompt: "How did Grace calm herself before the biology exam?",
              options: [
                "By listening to upbeat rock music",
                "By checking flashcards on the bus",
                "By walking outside and breathing slowly"
              ],
              answer: 2,
              skill: "distractor",
              evidence: "took slow walks around the courtyard focusing on my breathing.",
              whyWrong: {
                0: "Nhạc rock khiến tim Grace đập nhanh hơn nên cô ấy bỏ cách này.",
                1: "Xem lại flashcard trên xe buýt là cách cũ từ học kỳ trước từng làm cô ấy hoảng."
              },
              fixTip: "Phân biệt rõ những cách 'tried last term / didn't work' với cách cô ấy chọn 'this morning'.",
              vocabTags: ["cramming", "panicked", "heart race", "courtyard"]
            },
            {
              id: "b1-t4-q3",
              num: 3,
              prompt: "What is Owen's attitude toward Tara's revision timetable?",
              options: [
                "He thinks it gives her far too much free time.",
                "He doubts she can keep it up without resting.",
                "He plans to copy the exact same schedule."
              ],
              answer: 1,
              skill: "inference",
              evidence: "You might manage Monday, sure, though by Wednesday your brain will be exhausted.",
              whyWrong: {
                0: "Ngược lại, Owen thấy 7 tiếng học liền không nghỉ là quá căng thẳng.",
                2: "Cậu ấy khuyên chèn thêm giờ nghỉ chứ không muốn bắt chước lịch đó."
              },
              fixTip: "Chú ý giọng mỉa mai nhẹ ('you're ambitious') và cảnh báo 'burning out' để suy ra thái độ hoài nghi.",
              vocabTags: ["timetable", "ambitious", "exhausted", "burning out"]
            },
            {
              id: "b1-t4-q4",
              num: 4,
              prompt: "What is the main purpose of the school nurse's announcement?",
              options: [
                "To invite students to a stress-management workshop",
                "To inform students that afternoon PE is cancelled",
                "To explain changes to exam seating arrangements"
              ],
              answer: 0,
              skill: "main_idea",
              evidence: "we're hosting a free forty-minute workshop on practical ways to manage exam stress",
              whyWrong: {
                1: "Cô y tá nói rõ tiết thể dục buổi chiều vẫn diễn ra bình thường.",
                2: "Phòng thi tuần này không hề thay đổi."
              },
              fixTip: "Bỏ qua phần rào trước sau 'won't change' và tập trung vào hành động chính được đưa ra sau từ 'However'.",
              vocabTags: ["registration", "pressure", "hosting", "practical ways"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Better Sleep for Exams — Podcast Summary",
          instructions: "Listen to a health podcast segment about student sleep. Complete the notes with ONE WORD or A NUMBER.",
          formTitle: "Better Sleep for Exams — Podcast Summary",
          script: [
            { qId: "b1-t4-q5", speaker: "Sophie", voice: "female_us", text: "Welcome to Mind & Body Minute! Adults usually cope with seven to eight hours of sleep, yet teenagers and university students typically perform best on around 9 hours every single night." },
            { qId: "b1-t4-q6", speaker: "Sophie", voice: "female_us", text: "Bright blue light tricks your brain into staying alert. Some blogs suggest switching phones off twenty or thirty minutes before bed, though our clinic recommends putting all screens away 45 minutes beforehand." },
            { qId: "b1-t4-q7", speaker: "Sophie", voice: "female_us", text: "Bedroom comfort counts too. Avoid making the room overly warm or stuffy—aim for an environment that feels slightly fresh and cool, so your body temperature drops naturally." },
            { qId: "b1-t4-q8", speaker: "Sophie", voice: "female_us", text: "And skip sugary hot chocolate late at night. If you fancy a comforting evening mug, warm milk suits some people, though we usually suggest a caffeine-free cup of chamomile tea to help you drift off." }
          ],
          questions: [
            {
              id: "b1-t4-q5",
              num: 5,
              prompt: "Recommended sleep for teens each night: ______ hours",
              answer: "9",
              accept: ["9", "nine"],
              hint: "Một chữ số",
              skill: "detail_num",
              evidence: "teenagers and university students typically perform best on around 9 hours every single night.",
              whyWrong: "Số 7 hoặc 8 là mức ngủ của người lớn; câu hỏi nhắm vào lứa tuổi thiếu niên (teens).",
              fixTip: "Lọc thông tin đúng nhóm tuổi: phân biệt số đi với 'Adults' và số đi với 'teenagers'.",
              vocabTags: ["cope with", "typically", "perform best", "around"]
            },
            {
              id: "b1-t4-q6",
              num: 6,
              prompt: "Time to put screens away before bed: ______ minutes",
              answer: "45",
              accept: ["45", "forty-five", "forty five"],
              hint: "Một con số phút",
              skill: "detail_num",
              evidence: "our clinic recommends putting all screens away 45 minutes beforehand.",
              whyWrong: "20 và 30 phút chỉ là lời khuyên trên một vài blog khác, không phải khuyến nghị của phòng khám.",
              fixTip: "Chú ý từ nối 'though our clinic recommends' để chọn đúng con số chốt cuối.",
              vocabTags: ["blue light", "alert", "clinic", "beforehand"]
            },
            {
              id: "b1-t4-q7",
              num: 7,
              prompt: "Best bedroom temperature: fresh and ______",
              answer: "cool",
              accept: ["cool", "slightly cool"],
              hint: "Một tính từ miêu tả nhiệt độ",
              skill: "paraphrase",
              evidence: "aim for an environment that feels slightly fresh and cool",
              whyWrong: "Từ 'warm' và 'stuffy' nằm trong câu phủ định 'Avoid making the room...' nên ngược nghĩa hoàn toàn.",
              fixTip: "Cẩn thận với mệnh đề phủ định 'Avoid'; đáp án nằm ngay sau 'aim for' (hướng tới).",
              vocabTags: ["overly warm", "stuffy", "slightly", "naturally"]
            },
            {
              id: "b1-t4-q8",
              num: 8,
              prompt: "Suggested caffeine-free evening drink: ______ tea",
              answer: "chamomile",
              accept: ["chamomile", "camomile"],
              hint: "Tên một loại trà thảo mộc",
              skill: "distractor",
              evidence: "we usually suggest a caffeine-free cup of chamomile tea",
              whyWrong: "Sô-cô-la nóng bị khuyên bỏ vì nhiều đường; sữa ấm chỉ nhắc sơ qua chứ không phải loại trà được khuyên dùng.",
              fixTip: "Tập trung từ khóa 'tea' ngay sau chỗ trống để bắt đúng tên 'chamomile' (hoa cúc).",
              vocabTags: ["sugary", "comforting", "chamomile", "drift off"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Radio Discussion — Dr. Nadia Patel on Exam Sleep",
          instructions: "Listen to Claire interviewing sleep researcher Dr. Nadia Patel. Choose the best answer (A, B or C).",
          script: [
            { qId: "b1-t4-q9", speaker: "Claire", voice: "female_uk", text: "Welcome to Health Talk, Dr. Patel. Every May, students ask whether staying up until two a.m. helps them cram extra facts before an exam. What does the evidence say?" },
            { qId: "b1-t4-q9", speaker: "Dr. Patel", voice: "female_au", text: "It's honestly counterproductive. Short afternoon naps aren't automatically bad, and this applies to every subject—not just maths. When you sacrifice deep sleep, your brain can't properly lock in what you revised, so memory recall drops sharply the next day." },
            { qId: "b1-t4-q10", speaker: "Claire", voice: "female_uk", text: "Yet lots of teenagers swear they feel perfectly fine running on just five hours' rest." },
            { qId: "b1-t4-q10", speaker: "Dr. Patel", voice: "female_au", text: "They're usually not lying on purpose, and almost nobody truly thrives on five hours at that age. What happens is the brain adapts to tiredness so gradually that students fail to notice their focus sliding." },
            { qId: "b1-t4-q11", speaker: "Claire", voice: "female_uk", text: "That's eye-opening. Which bedtime habits actually cause the biggest disruption?" },
            { qId: "b1-t4-q11", speaker: "Dr. Patel", voice: "female_au", text: "Scrolling anxious exam group chats at midnight and leaving harsh overhead lights on are major troublemakers. On the other hand, reading a few pages of a printed novel in soft light is actually harmless—even calming." },
            { qId: "b1-t4-q12", speaker: "Claire", voice: "female_uk", text: "And looking at your school trials, did anything change your own assumptions?" },
            { qId: "b1-t4-q12", speaker: "Dr. Patel", voice: "female_au", text: "Absolutely! I originally assumed strict silent study halls would lower anxiety the most. In practice, introducing short ten-minute movement breaks outside made a noticeably bigger difference." }
          ],
          questions: [
            {
              id: "b1-t4-q9",
              num: 9,
              prompt: "What main point does Dr. Patel make about late-night cramming?",
              options: [
                "It mainly works for numerical subjects like maths.",
                "Students must avoid afternoon naps entirely.",
                "Skipping sleep weakens memory the following day."
              ],
              answer: 2,
              skill: "main_idea",
              evidence: "When you sacrifice deep sleep, your brain can't properly lock in what you revised, so memory recall drops sharply the next day.",
              whyWrong: {
                0: "Bác sĩ nói rõ điều này đúng cho mọi môn học chứ không riêng môn toán.",
                1: "Chợp mắt ngắn buổi chiều không tự động gây hại theo lời cô ấy."
              },
              fixTip: "Chú ý từ khóa đánh giá 'counterproductive' và mệnh đề kết quả sau 'so' để chốt ý chính.",
              vocabTags: ["counterproductive", "sacrifice", "lock in", "memory recall"]
            },
            {
              id: "b1-t4-q10",
              num: 10,
              prompt: "What does Dr. Patel imply about teens who claim they feel fine on five hours' sleep?",
              options: [
                "They simply do not realise their focus is getting worse.",
                "They genuinely need less rest than their classmates.",
                "They are deliberately hiding their exhaustion from adults."
              ],
              answer: 0,
              skill: "inference",
              evidence: "students fail to notice their focus sliding.",
              whyWrong: {
                1: "Gần như không học sinh nào thật sự hoạt động tốt ở mức 5 giờ ngủ.",
                2: "Bác sĩ khẳng định các em thường không hề cố tình nói dối."
              },
              fixTip: "Bắt cụm 'fail to notice' tương đương 'do not realise' để hiểu đúng suy luận tinh tế.",
              vocabTags: ["thrives", "adapts", "gradually", "focus sliding"]
            },
            {
              id: "b1-t4-q11",
              num: 11,
              prompt: "Which bedtime habit does Dr. Patel NOT blame for poor sleep?",
              options: [
                "Checking anxious class chats at midnight",
                "Reading a printed novel under soft light",
                "Keeping bright ceiling lights switched on"
              ],
              answer: 1,
              skill: "negation",
              evidence: "reading a few pages of a printed novel in soft light is actually harmless—even calming.",
              whyWrong: {
                0: "Lướt nhóm chat thi cử lúc nửa đêm bị xem là thủ phạm lớn gây mất ngủ.",
                2: "Để đèn trần sáng chói cũng nằm trong nhóm gây gián đoạn giấc ngủ."
              },
              fixTip: "Nghe cụm chuyển ý 'On the other hand' và tính từ 'harmless' để nhận ra thói quen không có hại.",
              vocabTags: ["disruption", "overhead lights", "harmless", "troublemakers"]
            },
            {
              id: "b1-t4-q12",
              num: 12,
              prompt: "What did Dr. Patel originally assume would reduce exam stress best?",
              options: [
                "Shorter morning exams",
                "Removing all weekend homework",
                "Strict silent study halls"
              ],
              answer: 2,
              skill: "distractor",
              evidence: "I originally assumed strict silent study halls would lower anxiety the most.",
              whyWrong: {
                0: "Bài nghe không nhắc tới việc rút ngắn thời lượng bài thi buổi sáng.",
                1: "Không hề có ý đề xuất bỏ toàn bộ bài tập cuối tuần."
              },
              fixTip: "Đọc kỹ câu hỏi có chữ 'originally assume' (dự đoán ban đầu) để không nhầm với kết quả thực tế 'movement breaks'.",
              vocabTags: ["assumptions", "originally", "anxiety", "movement breaks"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 5: Internship Experience & Career Fairs
    // =========================================================================
    {
      id: "b1-t5",
      level: "B1",
      index: 5,
      free: false,
      title: "Internship Experience & Career Fairs",
      topic: "Work & Future Plans",
      durationMin: 14,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Conversations on Internships",
          instructions: "Listen to four short dialogues about internships and career fairs. Choose the best answer (A, B or C).",
          script: [
            // q1 — distractor
            { qId: "b1-t5-q1", speaker: "Sofia", voice: "female_us", text: "I'm heading into the career fair now. I wanted the CV writing clinic first, though the app shows every seat is gone." },
            { qId: "b1-t5-q1", speaker: "David", voice: "male_uk", text: "Oh, tough luck! What about the design portfolio talk in Room 4?" },
            { qId: "b1-t5-q1", speaker: "Sofia", voice: "female_us", text: "That's not until three o'clock. I've just grabbed the last spot at the mock interview practice session starting in ten minutes." },
            { qId: "b1-t5-q1", speaker: "David", voice: "male_uk", text: "Nice move—practising tricky questions early always pays off." },
            // q2 — paraphrase
            { qId: "b1-t5-q2", speaker: "Katy", voice: "female_au", text: "You're grinning! Was your summer placement really worth missing a beach trip, Marcus?" },
            { qId: "b1-t5-q2", speaker: "Marcus", voice: "male_us", text: "Honestly, yes. Sure, the free lunches were a bonus, and I didn't expect to sit in silence working on my own all month." },
            { qId: "b1-t5-q2", speaker: "Katy", voice: "female_au", text: "What stood out most then?" },
            { qId: "b1-t5-q2", speaker: "Marcus", voice: "male_us", text: "Definitely seeing how colleagues pulled together when a deadline got tight—nobody blamed each other, they just solved it as a team." },
            // q3 — detail_num
            { qId: "b1-t5-q3", speaker: "Adam", voice: "male_au", text: "Are you applying for that local marketing placement? Sounds intense if it's five days a week." },
            { qId: "b1-t5-q3", speaker: "Nadia", voice: "female_uk", text: "Normally they do ask for five days, or sometimes four during term holidays." },
            { qId: "b1-t5-q3", speaker: "Adam", voice: "male_au", text: "So you'd have to skip lectures?" },
            { qId: "b1-t5-q3", speaker: "Nadia", voice: "female_uk", text: "Not at all—for students they trimmed it down to three days, Monday to Wednesday, leaving Thursdays and Fridays free for university classes." },
            // q4 — inference
            { qId: "b1-t5-q4", speaker: "Luke", voice: "male_uk", text: "Do I really need to look up these companies on social media before tonight's fair, Rachel?" },
            { qId: "b1-t5-q4", speaker: "Rachel", voice: "female_us", text: "Well, it won't tell you their exact salaries, obviously, and nobody expects you to point out website bugs." },
            { qId: "b1-t5-q4", speaker: "Luke", voice: "male_uk", text: "Then what's the point?" },
            { qId: "b1-t5-q4", speaker: "Rachel", voice: "female_us", text: "Reading their latest posts helps you walk up with thoughtful questions instead of awkward silence. Recruiters remember people who did their homework." }
          ],
          questions: [
            {
              id: "b1-t5-q1",
              num: 1,
              prompt: "Which workshop will Sofia attend first at the career fair?",
              options: [
                "The CV writing clinic",
                "The mock interview practice",
                "The design portfolio talk"
              ],
              answer: 1,
              skill: "distractor",
              evidence: "I've just grabbed the last spot at the mock interview practice session starting in ten minutes.",
              whyWrong: {
                0: "Lớp sửa CV đã kín chỗ trên ứng dụng nên Sofia không đăng ký được.",
                2: "Buổi nói chuyện về portfolio thiết kế tận 3 giờ chiều mới bắt đầu."
              },
              fixTip: "Loại những buổi bị báo 'every seat is gone' hoặc diễn ra muộn hơn để xác định đúng buổi đầu tiên.",
              vocabTags: ["CV clinic", "mock interview", "portfolio", "pays off"]
            },
            {
              id: "b1-t5-q2",
              num: 2,
              prompt: "What did Marcus appreciate most about his summer internship?",
              options: [
                "Receiving free meals in the staff canteen",
                "Working independently with little interruption",
                "Learning how teams solve urgent problems"
              ],
              answer: 2,
              skill: "paraphrase",
              evidence: "seeing how colleagues pulled together when a deadline got tight—nobody blamed each other, they just solved it as a team.",
              whyWrong: {
                0: "Bữa trưa miễn phí chỉ là điểm cộng nhỏ chứ không phải điều ấn tượng nhất.",
                1: "Marcus không hề thích làm việc một mình trong im lặng."
              },
              fixTip: "Ghi nhớ cụm thành ngữ 'pulled together when a deadline got tight' = phối hợp nhóm giải quyết việc gấp.",
              vocabTags: ["placement", "pulled together", "tight deadline", "blamed"]
            },
            {
              id: "b1-t5-q3",
              num: 3,
              prompt: "How many days per week does the student marketing placement run?",
              options: [
                "Three days",
                "Four days",
                "Five days"
              ],
              answer: 0,
              skill: "detail_num",
              evidence: "for students they trimmed it down to three days, Monday to Wednesday",
              whyWrong: {
                1: "Bốn ngày chỉ là lịch có thể áp dụng vào kỳ nghỉ giữa kỳ.",
                2: "Năm ngày là lịch làm việc thông thường trước khi rút gọn cho sinh viên."
              },
              fixTip: "Nghe cụm rút gọn 'trimmed it down to' để bắt chính xác số ngày dành cho đối tượng sinh viên.",
              vocabTags: ["intense", "term holidays", "trimmed down", "skip lectures"]
            },
            {
              id: "b1-t5-q4",
              num: 4,
              prompt: "Why does Rachel suggest checking companies' social media beforehand?",
              options: [
                "To compare exact salaries before speaking",
                "To prepare smart questions that impress recruiters",
                "To report broken links on company pages"
              ],
              answer: 1,
              skill: "inference",
              evidence: "helps you walk up with thoughtful questions instead of awkward silence.",
              whyWrong: {
                0: "Rachel nói rõ mạng xã hội không tiết lộ mức lương cụ thể.",
                2: "Không ai mong sinh viên đến hội chợ để chỉ ra lỗi trang web."
              },
              fixTip: "Suy ra mục đích qua câu chốt 'Recruiters remember people who did their homework' (tìm hiểu trước).",
              vocabTags: ["awkward silence", "thoughtful", "recruiters", "did their homework"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Autumn Careers Fair — Student Checklist",
          instructions: "Listen to the careers advisor giving key details for Thursday's fair. Complete the checklist with ONE WORD or A LETTER.",
          formTitle: "Autumn Careers Fair — Student Checklist",
          script: [
            { qId: "b1-t5-q5", speaker: "Helen", voice: "female_uk", text: "Hello everyone, quick reminder for this Thursday's Autumn Careers Fair. You might remember it usually takes place in Hall A, yet roof repairs mean every stand has moved across the yard into Hall B." },
            { qId: "b1-t5-q6", speaker: "Helen", voice: "female_uk", text: "Digital profiles are handy, of course, still please tuck a few printed copies of your work summary—your CV—inside a neat folder so employers can jot notes on it right after chatting." },
            { qId: "b1-t5-q7", speaker: "Helen", voice: "female_uk", text: "Don't miss the two o'clock keynote talk in the theatre either. Rather than focusing on interview clothes or salaries, the whole session explores networking—how building genuine connections opens doors long before jobs are even advertised." },
            { qId: "b1-t5-q8", speaker: "Helen", voice: "female_uk", text: "Lastly, bring your student ID card for quick entry at the desk. You definitely do NOT need a passport, so leave valuable documents safely at home. Good luck tomorrow!" }
          ],
          questions: [
            {
              id: "b1-t5-q5",
              num: 5,
              prompt: "Venue for this year's fair: Hall ______",
              answer: "B",
              accept: ["B", "b", "Hall B", "hall b"],
              hint: "Một chữ cái in hoa (sau từ Hall)",
              skill: "detail_num",
              evidence: "roof repairs mean every stand has moved across the yard into Hall B.",
              whyWrong: "Dễ nhầm sang Hall A — địa điểm quen thuộc các năm trước nhưng năm nay đang sửa mái.",
              fixTip: "Nghe kỹ cặp âm dễ nhầm và để ý cụm 'has moved across the yard into' trước khi điền chữ cái.",
              vocabTags: ["stand", "roof repairs", "moved across", "venue"]
            },
            {
              id: "b1-t5-q6",
              num: 6,
              prompt: "Printed document to place in a folder: ______",
              answer: "CV",
              accept: ["CV", "cv", "CVs", "resume", "a CV"],
              hint: "Từ viết tắt chỉ hồ sơ xin việc (2 chữ cái)",
              skill: "paraphrase",
              evidence: "printed copies of your work summary—your CV—inside a neat folder",
              whyWrong: "Đừng ghi 'folder' vì câu hỏi đã cho sẵn từ 'in a folder', cũng đừng ghi 'digital profiles'.",
              fixTip: "Chú ý dấu gạch ngang giải thích đồng nghĩa: 'work summary' chính là 'CV'.",
              vocabTags: ["digital profiles", "work summary", "neat folder", "jot notes"]
            },
            {
              id: "b1-t5-q7",
              num: 7,
              prompt: "Main topic of the 2 p.m. keynote talk: ______",
              answer: "networking",
              accept: ["networking", "Networking"],
              hint: "Một danh từ (dạng V-ing)",
              skill: "main_idea",
              evidence: "the whole session explores networking—how building genuine connections opens doors",
              whyWrong: "Trang phục phỏng vấn và mức lương bị loại ngay sau cụm 'Rather than focusing on'.",
              fixTip: "Lắng nghe phần bao quát chủ đề sau 'the whole session explores' để nắm đúng từ khóa chính.",
              vocabTags: ["keynote talk", "networking", "genuine connections", "opens doors"]
            },
            {
              id: "b1-t5-q8",
              num: 8,
              prompt: "Document you do NOT need to carry: ______",
              answer: "passport",
              accept: ["passport", "a passport", "passports"],
              hint: "Một danh từ chỉ giấy tờ tùy thân",
              skill: "negation",
              evidence: "You definitely do NOT need a passport, so leave valuable documents safely at home.",
              whyWrong: "Thẻ sinh viên ('student ID card') vẫn bắt buộc mang để vào cửa, chỉ hộ chiếu mới không cần.",
              fixTip: "Phân biệt rõ thứ 'bring' (cần mang) và thứ đi sau 'definitely do NOT need' (không cần mang).",
              vocabTags: ["quick entry", "passport", "valuable documents", "ID card"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Radio Interview — Lessons from an Internship",
          instructions: "Listen to Liam interviewing graduate Amira about her internship journey and future plans. Choose the best answer (A, B or C).",
          script: [
            { qId: "b1-t5-q9", speaker: "Liam", voice: "male_us", text: "Amira, you switched from studying literature into a tech-and-hospitality internship. Why did you want to share your story with listeners today?" },
            { qId: "b1-t5-q9", speaker: "Amira", voice: "female_uk", text: "Mainly to reassure students who haven't figured out their dream career yet. I'm not here to tell everyone to study coding or promote vacancies at my old firm—I just want people to know uncertainty at twenty is completely normal." },
            { qId: "b1-t5-q10", speaker: "Liam", voice: "male_us", text: "Be honest, how did week one actually feel once you stepped inside the office?" },
            { qId: "b1-t5-q10", speaker: "Amira", voice: "female_uk", text: "Everyone greeted me warmly, and luckily I wasn't stuck photocopying all day. Still, I sat there feeling quite nervous about asking too many questions in case the team thought I wasn't capable." },
            { qId: "b1-t5-q11", speaker: "Liam", voice: "male_us", text: "Looking back at the career fair where you met that manager, what single lesson stands out?" },
            { qId: "b1-t5-q11", speaker: "Amira", voice: "female_uk", text: "People obsess over wearing pricey formal suits or memorising a flawless elevator pitch. What truly stood out—even at smaller firms with brilliant mentors—was that genuine curiosity beats a perfect script every single time." },
            { qId: "b1-t5-q12", speaker: "Liam", voice: "male_us", text: "And what's next for you once graduation wraps up this summer?" },
            { qId: "b1-t5-q12", speaker: "Amira", voice: "female_uk", text: "I briefly pictured taking two years off to travel, though honestly I'm keen to keep building momentum. I'm applying for graduate programmes that blend digital problem-solving with working directly alongside people—maybe in community events or travel tech." }
          ],
          questions: [
            {
              id: "b1-t5-q9",
              num: 9,
              prompt: "Why did Amira agree to share her story on the radio?",
              options: [
                "To comfort students who feel unsure about future careers",
                "To encourage every listener to major in computer science",
                "To advertise open job positions at her previous company"
              ],
              answer: 0,
              skill: "main_idea",
              evidence: "Mainly to reassure students who haven't figured out their dream career yet.",
              whyWrong: {
                1: "Cô ấy phủ nhận việc khuyên tất cả mọi người phải học lập trình.",
                2: "Amira cũng nói rõ không lên sóng để quảng cáo tuyển dụng cho công ty cũ."
              },
              fixTip: "Tập trung từ khóa mục đích ở ngay câu mở đầu ('Mainly to reassure') và nối với ý đồng nghĩa 'comfort'.",
              vocabTags: ["reassure", "figured out", "vacancies", "uncertainty"]
            },
            {
              id: "b1-t5-q10",
              num: 10,
              prompt: "How did Amira feel during her first week at the office?",
              options: [
                "Bored by doing endless photocopying",
                "Upset that colleagues barely spoke to her",
                "Anxious about asking too many questions"
              ],
              answer: 2,
              skill: "inference",
              evidence: "feeling quite nervous about asking too many questions in case the team thought I wasn't capable.",
              whyWrong: {
                0: "May mắn là cô ấy không bị giao ngồi photocopy cả ngày.",
                1: "Mọi người trong văn phòng đều chào đón Amira rất nhiệt tình."
              },
              fixTip: "Bắt cụm 'quite nervous about' tương đương 'anxious about' sau từ nối chuyển ý 'Still'.",
              vocabTags: ["greeted warmly", "stuck photocopying", "nervous", "capable"]
            },
            {
              id: "b1-t5-q11",
              num: 11,
              prompt: "What main lesson did Amira learn from visiting the career fair?",
              options: [
                "Small companies seldom provide strong mentoring.",
                "Real curiosity impresses more than rehearsed speeches.",
                "Expensive formal clothing guarantees a job offer."
              ],
              answer: 1,
              skill: "main_idea",
              evidence: "genuine curiosity beats a perfect script every single time.",
              whyWrong: {
                0: "Amira thậm chí còn khen những công ty nhỏ có người hướng dẫn tuyệt vời.",
                2: "Cô ấy cho rằng mọi người đang quá ám ảnh chuyện mặc vest đắt tiền thay vì thể hiện sự tò mò chân thành."
              },
              fixTip: "Chú ý từ nhấn mạnh 'truly stood out' để chọn thông điệp cốt lõi thay vì chi tiết trang phục hay quy mô công ty.",
              vocabTags: ["obsess over", "elevator pitch", "genuine curiosity", "beats"]
            },
            {
              id: "b1-t5-q12",
              num: 12,
              prompt: "What will Amira most likely do after graduating this summer?",
              options: [
                "Apply for roles combining technology and teamwork",
                "Take a two-year break to travel around the world",
                "Start working full-time in a local bakery"
              ],
              answer: 0,
              skill: "inference",
              evidence: "I'm applying for graduate programmes that blend digital problem-solving with working directly alongside people",
              whyWrong: {
                1: "Chuyện nghỉ hai năm đi du lịch chỉ là ý thoáng qua mà cô ấy đã gác lại.",
                2: "Cô ấy không hề nhắc đến việc làm việc ở tiệm bánh."
              },
              fixTip: "Ghép cụm 'blend digital problem-solving with working directly alongside people' thành phương án nói về công nghệ và làm việc nhóm.",
              vocabTags: ["wraps up", "building momentum", "graduate programmes", "blend"]
            }
          ]
        }
      ]
    }
  ];
})();

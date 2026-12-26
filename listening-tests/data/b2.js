/*
 * CEFR Listening B2 Upper-Intermediate — Cambridge B2 First (FCE) Format
 * 5 original tests, 3 parts per test, 12 questions per test (60 questions total).
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.B2 = [
    // =========================================================================
    // TEST 1 — Remote Work Culture & Team Burnout
    // =========================================================================
    {
      id: "b2-t1",
      level: "B2",
      index: 1,
      free: true,
      title: "Remote Work Culture & Team Burnout",
      topic: "Business & Lifestyle",
      durationMin: 14,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1 — Workplace Extracts",
          instructions: "You will hear people talking in four different workplace situations. For questions 1–4, choose the best answer (A, B, C or D).",
          script: [
            { qId: "b2-t1-q1", speaker: "Hannah", voice: "female_uk", text: "So did management finally sign off on the half-day Fridays we pitched last quarter?" },
            { qId: "b2-t1-q1", speaker: "David", voice: "male_us", text: "Funny you should ask. We were on the verge of piloting that, actually, right up until the client-support team flagged a backlog on Fridays." },
            { qId: "b2-t1-q1", speaker: "Hannah", voice: "female_uk", text: "Right, I did wonder how cover would work. So they shelved the whole flexibility idea then?" },
            { qId: "b2-t1-q1", speaker: "David", voice: "male_us", text: "Not entirely. Instead, they rolled out no-meeting afternoons on Tuesdays and Thursdays and let people shift an hour either side of core time. Honestly, clawing back two uninterrupted blocks each week has made far more difference than knocking off early once." },

            { qId: "b2-t1-q2", speaker: "Priya", voice: "female_au", text: "Have you had a chance to test that chat-analytics plug-in the vendor sent over?" },
            { qId: "b2-t1-q2", speaker: "Marcus", voice: "male_uk", text: "Yes, for a week. Their brochure claimed it would cut response times in half, yet in practice messages just pinged back faster with less thought behind them." },
            { qId: "b2-t1-q2", speaker: "Priya", voice: "female_au", text: "That's what I feared. Plus, my lot would immediately assume we were keeping tabs on every minute they spent online." },
            { qId: "b2-t1-q2", speaker: "Marcus", voice: "male_uk", text: "Exactly—neither of us wants to turn team leads into hall monitors. It didn't actually improve problem-solving speed either, so I told procurement we're passing on it." },

            { qId: "b2-t1-q3", speaker: "Tessa", voice: "female_us", text: "Our new director loves cameras-on stand-ups, even for the eight a.m. sync. How are you finding them?" },
            { qId: "b2-t1-q3", speaker: "Ben", voice: "male_au", text: "Fine at first, though staring at my own face for four hours straight definitely drains me by lunch." },
            { qId: "b2-t1-q3", speaker: "Tessa", voice: "female_us", text: "I wouldn't want to make a fuss during my probation, obviously. It's just—when he remarks that cameras build 'energy', it feels a bit awkward to ask for an audio-only slot, even when I'm barely running on fumes." },
            { qId: "b2-t1-q3", speaker: "Ben", voice: "male_au", text: "I get that. Maybe we could float camera-optional Fridays once the quarterly push eases off." },

            { qId: "b2-t1-q4", speaker: "Simon", voice: "male_uk", text: "How's the new cohort of graduate designers settling in without an office?" },
            { qId: "b2-t1-q4", speaker: "Nadia", voice: "female_uk", text: "Their software skills are spotless, frankly. What's lagging is the softer stuff—knowing when to escalate an issue or push back politely on a vague brief." },
            { qId: "b2-t1-q4", speaker: "Simon", voice: "male_uk", text: "Because there's no one sitting beside them to overhear." },
            { qId: "b2-t1-q4", speaker: "Nadia", voice: "female_uk", text: "Precisely. In an office, juniors pick up those unwritten rules almost by osmosis, whereas remotely you have to spell every expectation out or pair them with a buddy on live calls." }
          ],
          questions: [
            {
              id: "b2-t1-q1",
              skill: "distractor",
              prompt: "What arrangement did management eventually introduce for the team?",
              options: [
                "Half-day Fridays for staff who finished their weekly targets",
                "A full freeze on flexible scheduling until the backlog cleared",
                "Meeting-free afternoons twice a week alongside flexible start times",
                "Mandatory Friday client-support shifts rotated across departments"
              ],
              answer: 2,
              evidence: "Instead, they rolled out no-meeting afternoons on Tuesdays and Thursdays and let people shift an hour either side of core time.",
              whyWrong: {
                0: "Sai: ý nghỉ nửa ngày thứ Sáu chỉ suýt được thử nghiệm ('on the verge of piloting'), sau đó bị chặn vì tồn đọng hỗ trợ khách hàng.",
                1: "Sai: David nói rõ 'Not entirely', nghĩa là công ty không hề gạt bỏ hoàn toàn sự linh hoạt.",
                3: "Sai: đoạn thoại không nhắc đến việc xoay tua ca trực hỗ trợ khách hàng giữa các phòng ban."
              },
              fixTip: "Nghe kỹ cụm chuyển ý 'Instead, they rolled out...' để tách phương án suýt làm khỏi chính sách được chốt cuối cùng.",
              vocabTags: ["on the verge of", "rolled out", "clawing back", "knocking off early"]
            },
            {
              id: "b2-t1-q2",
              skill: "negation",
              prompt: "Why did Marcus decide against buying the chat-analytics plug-in?",
              options: [
                "It failed to speed up real problem-solving despite encouraging quicker replies",
                "The subscription fee exceeded the annual budget set by procurement",
                "Priya's team refused to install tracking extensions on personal laptops",
                "It blocked external messages sent outside regular office hours"
              ],
              answer: 0,
              evidence: "It didn't actually improve problem-solving speed either, so I told procurement we're passing on it.",
              whyWrong: {
                1: "Sai: không có thông tin nào về giá hay vượt ngân sách; lý do là hiệu quả thực tế và cảm giác bị giám sát.",
                2: "Sai: Priya chỉ lo ngại nhân viên sẽ cảm thấy bị theo dõi, không nói họ từ chối cài lên laptop cá nhân.",
                3: "Sai: plug-in không hề chặn tin nhắn ngoài giờ; ngược lại nó khiến tin nhắn trả lời quá nhanh và thiếu suy nghĩ."
              },
              fixTip: "Chú ý phủ định 'didn't actually improve' và phân biệt 'nhắn lại nhanh hơn' với 'giải quyết vấn đề nhanh hơn'.",
              vocabTags: ["keeping tabs on", "passing on", "in practice", "response times"]
            },
            {
              id: "b2-t1-q3",
              skill: "inference",
              prompt: "What does Tessa's comment suggest about her attitude to cameras-on meetings?",
              options: [
                "She strongly believes they are essential for welcoming new hires",
                "She plans to raise a formal complaint with HR before Friday",
                "She is mostly indifferent as long as meetings start after nine",
                "She feels drained by them yet hesitates to challenge her manager openly"
              ],
              answer: 3,
              evidence: "it feels a bit awkward to ask for an audio-only slot, even when I'm barely running on fumes.",
              whyWrong: {
                0: "Sai: nhận định camera tạo 'energy' là lời sếp nói lại, không phải quan điểm của Tessa.",
                1: "Sai: cô ấy nói rõ không muốn 'make a fuss during my probation', nên không hề định khiếu nại lên HR.",
                2: "Sai: Tessa không hề thờ ơ; thành ngữ 'barely running on fumes' cho thấy cô ấy đang rất kiệt sức."
              },
              fixTip: "Nắm bắt sắc thái né tránh ('wouldn't want to make a fuss', 'awkward to ask') và thành ngữ 'running on fumes' để suy ra tâm lý e dè.",
              vocabTags: ["make a fuss", "running on fumes", "probation", "camera-optional"]
            },
            {
              id: "b2-t1-q4",
              skill: "paraphrase",
              prompt: "What does Nadia mean by saying juniors 'pick up those unwritten rules almost by osmosis'?",
              options: [
                "They read lengthy onboarding handbooks before starting work",
                "They absorb informal workplace habits naturally by observing colleagues",
                "They rely on automated tutorials built into design software",
                "They imitate senior clients' communication styles during email threads"
              ],
              answer: 1,
              evidence: "In an office, juniors pick up those unwritten rules almost by osmosis",
              whyWrong: {
                0: "Sai: cách học qua sổ tay là ngược lại với 'osmosis' và gần hơn với việc phải 'spell every expectation out' khi làm từ xa.",
                2: "Sai: kỹ năng phần mềm đã rất tốt ('spotless'), vấn đề là kỹ năng ứng xử nơi công sở.",
                3: "Sai: Nadia nói đến việc học qua nghe đồng nghiệp ngồi cạnh, không phải bắt chước khách hàng qua email."
              },
              fixTip: "Học nghĩa bóng 'by osmosis' (tiếp thu dần một cách tự nhiên nhờ sống/làm việc trong môi trường xung quanh) để chọn paraphrase chuẩn.",
              vocabTags: ["unwritten rules", "by osmosis", "spell out", "push back"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2 — Workplace Wellbeing Briefing",
          instructions: "You will hear workplace psychologist Dr. Claire Whitaker giving a talk about preventing remote-team burnout. For questions 5–8, complete the sentences with a word or short phrase.",
          formTitle: "Preventing Remote Burnout — Research Summary",
          script: [
            { qId: "b2-t1-q5", speaker: "Dr. Claire Whitaker", voice: "female_au", text: "When our lab began studying distributed teams two years ago, we expected to collect around three hundred surveys. In the end, valid diaries came back from four hundred and eighty employees across Europe and North America." },
            { qId: "b2-t1-q6", speaker: "Dr. Claire Whitaker", voice: "female_au", text: "Interestingly, cutting meetings by half didn't fix evening exhaustion on its own. The real drop happened only when teams agreed to a strict digital shutdown lasting twelve hours overnight—usually starting at seven p.m. and lifting at seven the next morning." },
            { qId: "b2-t1-q7", speaker: "Dr. Claire Whitaker", voice: "female_au", text: "To stop people falling behind on updates without adding yet another video grid, the highest-scoring firms swapped routine Monday status calls for short voice memos recorded asynchronously." },
            { qId: "b2-t1-q8", speaker: "Dr. Claire Whitaker", voice: "female_au", text: "Finally, trust erodes almost overnight if leaders equate visibility with effort. Our guidelines advise managers never to monitor keystrokes, because tracking activity destroys ownership far faster than missed deadlines ever do." }
          ],
          questions: [
            {
              id: "b2-t1-q5",
              skill: "detail_num",
              prompt: "Dr. Whitaker's final dataset included completed diaries from ______ remote employees.",
              answer: "480",
              accept: ["480", "four hundred and eighty", "four hundred eighty"],
              hint: "Số lượng nhân viên thực tế hoàn thành nhật ký (không phải con số dự kiến ban đầu).",
              evidence: "In the end, valid diaries came back from four hundred and eighty employees across Europe and North America.",
              whyWrong: "Dễ ghi nhầm '300' là con số dự kiến ban đầu ('expected to collect around three hundred') thay vì kết quả thực tế '480'.",
              fixTip: "Chờ cụm chốt kết quả 'In the end...' sau khi người nói nêu kỳ vọng ban đầu rồi mới ghi con số.",
              vocabTags: ["distributed teams", "valid diaries", "in the end"]
            },
            {
              id: "b2-t1-q6",
              skill: "detail_num",
              prompt: "Evening exhaustion fell sharply once teams committed to an overnight digital shutdown lasting ______.",
              answer: "12 hours",
              accept: ["12 hours", "twelve hours", "12 hrs", "twelve hrs"],
              hint: "Khoảng thời gian ngắt kết nối kỹ thuật số mỗi đêm.",
              evidence: "a strict digital shutdown lasting twelve hours overnight—usually starting at seven p.m. and lifting at seven the next morning.",
              whyWrong: "Dễ điền nhầm mốc giờ 'seven p.m.' hoặc 'half' (từ việc cắt một nửa cuộc họp) thay vì tổng thời lượng '12 hours'.",
              fixTip: "Nhìn kỹ giới từ 'lasting ______' đòi hỏi độ dài thời gian chứ không phải giờ bắt đầu.",
              vocabTags: ["digital shutdown", "lifting at", "evening exhaustion"]
            },
            {
              id: "b2-t1-q7",
              skill: "paraphrase",
              prompt: "Top-performing firms replaced standard Monday progress calls with brief ______.",
              answer: "voice memos",
              accept: ["voice memos", "voice memo"],
              hint: "Hình thức cập nhật âm thanh ngắn không cần gọi video đồng thời.",
              evidence: "the highest-scoring firms swapped routine Monday status calls for short voice memos recorded asynchronously.",
              whyWrong: "Có thể ghi nhầm 'video grid' (chính là thứ họ muốn tránh) hoặc quên số nhiều 'memos' sau 'brief'.",
              fixTip: "Khớp cấu trúc 'swapped X for Y' với 'replaced X with Y' để bắt đúng cụm 'voice memos'.",
              vocabTags: ["status calls", "voice memos", "asynchronously"]
            },
            {
              id: "b2-t1-q8",
              skill: "negation",
              prompt: "The lab explicitly warns managers not to track employees' ______.",
              answer: "keystrokes",
              accept: ["keystrokes", "keystroke", "key strokes"],
              hint: "Hành động gõ phím thường bị các phần mềm giám sát ghi lại.",
              evidence: "Our guidelines advise managers never to monitor keystrokes",
              whyWrong: "Dễ điền nhầm 'deadlines' hoặc 'visibility' vì hai từ đó nằm cùng câu, nhưng đối tượng bị cấm theo dõi trực tiếp là 'keystrokes'.",
              fixTip: "Bắt cặp 'never to monitor' (bài nghe) tương ứng 'warns managers not to track' (đề bài) để nhặt đúng danh từ ngay sau động từ.",
              vocabTags: ["equate with", "keystrokes", "erodes", "ownership"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3 — Extended Interview",
          instructions: "You will hear an interview with occupational researcher Tomas Lindqvist about hybrid schedules and burnout. For questions 9–12, choose the best answer (A, B, C or D).",
          script: [
            { qId: "b2-t1-q9", speaker: "Priya Nair", voice: "female_uk", text: "Tomas, welcome back. Your latest report argues that remote work didn't cause today's burnout wave—it merely exposed something older. Could you unpack that?" },
            { qId: "b2-t1-q9", speaker: "Tomas Lindqvist", voice: "male_us", text: "Certainly. People love blaming laptops on kitchen tables, as if geography itself were the culprit. What our longitudinal study points to is chronic overload and woolly priorities; working from home simply stripped away the commute that used to buffer those demands." },
            { qId: "b2-t1-q9", speaker: "Priya Nair", voice: "female_uk", text: "So relocating everyone back to headquarters wouldn't magically fix morale." },
            { qId: "b2-t1-q9", speaker: "Tomas Lindqvist", voice: "male_us", text: "Not a chance—it would only disguise the same workload behind longer travel hours." },

            { qId: "b2-t1-q10", speaker: "Priya Nair", voice: "female_uk", text: "Still, plenty of respondents admit they log back on well past six. Is that mostly pressure from demanding bosses or clients across time zones?" },
            { qId: "b2-t1-q10", speaker: "Tomas Lindqvist", voice: "male_us", text: "We assumed overseas clients would top the list, and direct manager messages certainly play a part on paper. Yet when we dug into the interviews, the biggest driver turned out to be employees' own guilt about looking idle if their status light went amber for twenty minutes." },
            { qId: "b2-t1-q10", speaker: "Priya Nair", voice: "female_uk", text: "So they're essentially policing themselves." },
            { qId: "b2-t1-q10", speaker: "Tomas Lindqvist", voice: "male_us", text: "Precisely—presenteeism simply moved from the office coat rack to the green dot on a chat app." },

            { qId: "b2-t1-q11", speaker: "Priya Nair", voice: "female_uk", text: "Several governments and firms tested 'right-to-disconnect' charters last year. What separated the pilots that genuinely worked from those that fizzled out?" },
            { qId: "b2-t1-q11", speaker: "Tomas Lindqvist", voice: "male_us", text: "Publishing a glossy charter achieves very little if senior directors keep firing off emails at ten at night. The turning point in successful companies was executive modelling—when department heads publicly scheduled delayed sends and stopped rewarding late-night heroics." },
            { qId: "b2-t1-q11", speaker: "Priya Nair", voice: "female_uk", text: "Actions rather than slogans." },
            { qId: "b2-t1-q11", speaker: "Tomas Lindqvist", voice: "male_us", text: "Exactly that. Policy only sticks once leadership proves it applies to them too." },

            { qId: "b2-t1-q12", speaker: "Priya Nair", voice: "female_uk", text: "Finally, lots of commentators pitch the four-day week as the ultimate cure-all. Do you buy into that?" },
            { qId: "b2-t1-q12", speaker: "Tomas Lindqvist", voice: "male_us", text: "I wouldn't go so far as to call it a silver bullet—compressing five days of chaos into four can actually backfire badly. That said, where teams ruthlessly prune unnecessary meetings first, the early retention numbers are genuinely encouraging. It's promising, provided firms do the groundwork." }
          ],
          questions: [
            {
              id: "b2-t1-q9",
              skill: "main_idea",
              prompt: "What is Tomas's central claim regarding remote work and burnout?",
              options: [
                "Working from kitchen tables directly reduces long-term creativity",
                "Remote arrangements uncovered existing workload flaws rather than creating them",
                "Returning to headquarters quickly boosts team morale and clarity",
                "Long commutes remain the single biggest source of workplace anxiety"
              ],
              answer: 1,
              evidence: "What our longitudinal study points to is chronic overload and woolly priorities; working from home simply stripped away the commute that used to buffer those demands.",
              whyWrong: {
                0: "Sai: không hề nói làm ở bàn bếp làm giảm sự sáng tạo dài hạn; ông chỉ lấy hình ảnh đó để phản bác cách đổ lỗi hời hợt.",
                2: "Sai: Tomas khẳng định 'Not a chance' khi người dẫn hỏi quay về văn phòng có cứu tinh thần nhân viên không.",
                3: "Sai: việc đi lại (commute) trước đây đóng vai trò làm vùng đệm (buffer), chứ không phải nguồn gây lo âu lớn nhất."
              },
              fixTip: "Tập trung vào mệnh đề 'What our longitudinal study points to...' để gom trọn luận điểm chính của cả đoạn.",
              vocabTags: ["stripped away", "buffer", "woolly priorities", "longitudinal study"]
            },
            {
              id: "b2-t1-q10",
              skill: "distractor",
              prompt: "According to the interviews, what most commonly drove staff to log back on after six?",
              options: [
                "Urgent requests from clients located in distant time zones",
                "Strict overtime quotas emailed directly by team supervisors",
                "Fear of losing performance bonuses tied to chat-app logs",
                "Self-imposed anxiety about appearing inactive on messaging tools"
              ],
              answer: 3,
              evidence: "the biggest driver turned out to be employees' own guilt about looking idle if their status light went amber for twenty minutes.",
              whyWrong: {
                0: "Sai: khách hàng nước ngoài chỉ là giả định ban đầu ('We assumed overseas clients would top the list').",
                1: "Sai: tin nhắn quản lý có góp phần nhưng không phải nguyên nhân lớn nhất, và không nhắc đến chỉ tiêu tăng ca.",
                2: "Sai: đoạn thoại không đề cập đến việc trừ thưởng dựa trên nhật ký chat."
              },
              fixTip: "Đề phòng bẫy giả định ban đầu ('We assumed...'); đáp án thật luôn đi sau từ lật ngược 'Yet when we dug into...'.",
              vocabTags: ["presenteeism", "looking idle", "status light", "turned out to be"]
            },
            {
              id: "b2-t1-q11",
              skill: "main_idea",
              prompt: "What mainly determined whether a 'right-to-disconnect' pilot succeeded?",
              options: [
                "Senior leaders consistently following the same after-hours boundaries themselves",
                "Banning work email servers automatically between nine p.m. and seven a.m.",
                "Distributing printed charters to every remote worker during onboarding",
                "Offering extra holiday days to teams that reported zero weekend messages"
              ],
              answer: 0,
              evidence: "The turning point in successful companies was executive modelling—when department heads publicly scheduled delayed sends and stopped rewarding late-night heroics.",
              whyWrong: {
                1: "Sai: không nhắc đến biện pháp khóa cứng máy chủ email tự động.",
                2: "Sai: chính Tomas chê rằng bản hiến chương bóng bẩy ('glossy charter') chẳng giúp ích được mấy nếu sếp vẫn nhắn đêm.",
                3: "Sai: không có chính sách thưởng ngày nghỉ phép trong phần trao đổi này."
              },
              fixTip: "Tìm cụm 'The turning point...' rồi ghép nghĩa với câu tóm tắt 'Actions rather than slogans' ngay sau đó.",
              vocabTags: ["executive modelling", "fizzled out", "delayed sends", "sticks"]
            },
            {
              id: "b2-t1-q12",
              skill: "inference",
              prompt: "How does Tomas feel about adopting a four-day working week?",
              options: [
                "Convinced it should become mandatory across every industry immediately",
                "Dismissive of its benefits after observing widespread burnout in trials",
                "Cautiously optimistic as long as teams streamline workflows first",
                "Reluctant to comment until five-year economic datasets are released"
              ],
              answer: 2,
              evidence: "It's promising, provided firms do the groundwork.",
              whyWrong: {
                0: "Sai: ông bác bỏ cách nhìn cực đoan ('I wouldn't go so far as to call it a silver bullet').",
                1: "Sai: ông đánh giá số liệu giữ chân nhân sự rất tích cực ('genuinely encouraging'), không hề gạt bỏ.",
                3: "Sai: ông vẫn nêu quan điểm rõ ràng chứ không từ chối bình luận."
              },
              fixTip: "Cẩn thận với đáp án quá mạnh (mandatory, dismissive); cấu trúc 'promising, provided...' báo hiệu thái độ lạc quan có điều kiện.",
              vocabTags: ["buy into", "silver bullet", "backfire", "do the groundwork"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 2 — Urban Cycling Lanes & Smart Cities
    // =========================================================================
    {
      id: "b2-t2",
      level: "B2",
      index: 2,
      free: true,
      title: "Urban Cycling Lanes & Smart Cities",
      topic: "Urban Planning",
      durationMin: 14,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1 — City Street Debates",
          instructions: "You will hear people talking in four different urban-planning situations. For questions 1–4, choose the best answer (A, B, C or D).",
          script: [
            { qId: "b2-t2-q1", speaker: "Alistair", voice: "male_uk", text: "You looked pretty worried when the council wiped out six kerbside parking spots outside your bakery last spring." },
            { qId: "b2-t2-q1", speaker: "Lina", voice: "female_us", text: "I was furious, to be honest! I assumed drivers would vanish overnight. Turns out footfall actually picked up once the pavement felt wider and cyclists started popping in for pastries." },
            { qId: "b2-t2-q1", speaker: "Alistair", voice: "male_uk", text: "So relocating the delivery bay round the corner didn't hurt takings?" },
            { qId: "b2-t2-q1", speaker: "Lina", voice: "female_us", text: "Only during the first fortnight while vans adjusted. Now trade's steadier than it was three years ago." },

            { qId: "b2-t2-q2", speaker: "Gavin", voice: "male_au", text: "The press release boasts a forty percent surge in cycle trips along Mill Road since the kerbs went in. Does that figure check out?" },
            { qId: "b2-t2-q2", speaker: "Rachel", voice: "female_uk", text: "Mostly, though that compares peak summer against a rainy January baseline. Strip out seasonality and the real ridership lift is closer to twenty-two percent." },
            { qId: "b2-t2-q2", speaker: "Gavin", voice: "male_au", text: "Still respectable, I suppose. What about minor collisions?" },
            { qId: "b2-t2-q2", speaker: "Rachel", voice: "female_uk", text: "Those fell by twenty-eight percent—far cleaner metric than the headline rush-hour count everyone keeps quoting." },

            { qId: "b2-t2-q3", speaker: "Maya", voice: "female_us", text: "The new dockless e-bike scheme looks sleek in the town square, doesn't it?" },
            { qId: "b2-t2-q3", speaker: "Omar", voice: "male_uk", text: "Sure, if you happen to live within a mile of the station. Out by the ring road where I commute from, you're lucky to spot a single charged bike by seven-thirty." },
            { qId: "b2-t2-q3", speaker: "Maya", voice: "female_us", text: "I noticed the rebalancing vans mostly hover around the retail park." },
            { qId: "b2-t2-q3", speaker: "Omar", voice: "male_uk", text: "Which defeats the point of calling it a city-wide network. Until outer suburbs get reliable coverage, folks there won't ditch their cars." },

            { qId: "b2-t2-q4", speaker: "Freya", voice: "female_au", text: "I read the smart junction sensors were only funded to keep express buses moving on schedule." },
            { qId: "b2-t2-q4", speaker: "Ken", voice: "male_us", text: "That was the original grant pitch, yes—buses were supposed to get priority at every red light. During the autumn trial, though, engineers discovered queues cleared faster when the sensors gave bikes a five-second head start instead." },
            { qId: "b2-t2-q4", speaker: "Freya", voice: "female_au", text: "Really? And drivers didn't kick off?" },
            { qId: "b2-t2-q4", speaker: "Ken", voice: "male_us", text: "Surprisingly little, because clearing the junction upfront stopped bikes weaving across car lanes." }
          ],
          questions: [
            {
              id: "b2-t2-q1",
              skill: "paraphrase",
              prompt: "What happened to Lina's bakery after parking spaces outside were removed?",
              options: [
                "Delivery costs doubled because vans parked several streets away",
                "Customer numbers grew once more pedestrians and cyclists stopped by",
                "Regular shoppers stopped visiting until winter parking returned",
                "The council offered a partial rent discount for lost passing trade"
              ],
              answer: 1,
              evidence: "Turns out footfall actually picked up once the pavement felt wider and cyclists started popping in for pastries.",
              whyWrong: {
                0: "Sai: không hề nói chi phí giao hàng tăng gấp đôi; chỉ hơi bất tiện hai tuần đầu.",
                2: "Sai: khách hàng không bỏ đi; trái lại doanh thu giờ ổn định hơn cả ba năm trước.",
                3: "Sai: không có thông tin nào về việc hội đồng thành phố giảm tiền thuê."
              },
              fixTip: "Nhớ cụm 'footfall picked up' (lượng khách ghé cửa hàng tăng lên) và 'popping in' (ghé nhanh qua mua).",
              vocabTags: ["footfall", "picked up", "popping in", "fortnight"]
            },
            {
              id: "b2-t2-q2",
              skill: "detail_num",
              prompt: "Once seasonal weather differences are excluded, how much did cycling actually increase on Mill Road?",
              options: [
                "Forty percent",
                "Fourteen percent",
                "Twenty-eight percent",
                "Twenty-two percent"
              ],
              answer: 3,
              evidence: "Strip out seasonality and the real ridership lift is closer to twenty-two percent.",
              whyWrong: {
                0: "Sai: 40% là con số so sánh lệch mùa giữa hè cao điểm và tháng Giêng mưa gió.",
                1: "Sai: 14% không xuất hiện trong đoạn hội thoại (bẫy nghe nhầm âm -teen/-ty).",
                2: "Sai: 28% là mức giảm va chạm nhẹ (minor collisions), không phải lượng người đạp xe tăng thêm."
              },
              fixTip: "Ghi nhanh cặp 'số – ý nghĩa' khi nghe nhiều phần trăm liên tiếp: 40% thô, 22% thực tăng, 28% giảm va chạm.",
              vocabTags: ["baseline", "seasonality", "ridership", "check out"]
            },
            {
              id: "b2-t2-q3",
              skill: "main_idea",
              prompt: "What is Omar's primary criticism of the dockless e-bike scheme?",
              options: [
                "It fails to serve outer neighbourhoods reliably enough to replace cars",
                "The hourly rental fee is far higher than regular commuter rail passes",
                "Bikes are frequently parked across narrow pavements near shops",
                "Batteries overheat whenever temperatures exceed thirty degrees"
              ],
              answer: 0,
              evidence: "Until outer suburbs get reliable coverage, folks there won't ditch their cars.",
              whyWrong: {
                1: "Sai: đoạn thoại không bàn đến giá thuê hay so sánh với vé tàu.",
                2: "Sai: không có phàn nàn nào về việc xe chắn lối đi bộ gần cửa hàng.",
                3: "Sai: không có chi tiết về pin quá nhiệt; vấn đề là xe dồn ở trung tâm và khu mua sắm."
              },
              fixTip: "Bám câu chốt của người nói ('Until outer suburbs get reliable coverage...') để xác định phàn nàn cốt lõi.",
              vocabTags: ["rebalancing vans", "defeats the point", "reliable coverage", "ditch"]
            },
            {
              id: "b2-t2-q4",
              skill: "distractor",
              prompt: "How were the smart junction sensors actually configured after the autumn trial?",
              options: [
                "They kept express buses on green lights throughout every commute",
                "They halted all bicycle traffic during peak evening congestion",
                "They gave cyclists a five-second lead before releasing car lanes",
                "They lengthened red lights near schools to calm residential speeds"
              ],
              answer: 2,
              evidence: "engineers discovered queues cleared faster when the sensors gave bikes a five-second head start instead.",
              whyWrong: {
                0: "Sai: ưu tiên xe buýt chỉ là bản đề xuất xin tài trợ ban đầu ('original grant pitch').",
                1: "Sai: ngược hoàn toàn — đèn cảm biến ưu tiên xe đạp đi trước, không hề chặn lại.",
                3: "Sai: không nhắc đến đèn đỏ gần trường học trong đoạn trao đổi."
              },
              fixTip: "Chú ý từ khóa đối chiếu 'original grant pitch... though... instead' để không rơi vào bẫy mục tiêu cũ.",
              vocabTags: ["grant pitch", "head start", "kick off", "weaving across"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2 — Smart Corridor Briefing",
          instructions: "You will hear civil engineer Malcolm Reid briefing local residents on Phase Two of a protected cycling corridor. For questions 5–8, complete the sentences with a word or short phrase.",
          formTitle: "Westgate Cycling Corridor — Phase Two Notes",
          script: [
            { qId: "b2-t2-q5", speaker: "Malcolm Reid", voice: "male_uk", text: "Because riders will travel in both directions alongside cargo bikes, the narrowest sections won't drop below three point two metres—wider than the two-metre strip many cyclists struggled with during Phase One." },
            { qId: "b2-t2-q6", speaker: "Malcolm Reid", voice: "male_uk", text: "Surface choice came up repeatedly at the consultation. Instead of painted concrete, contractors are laying permeable asphalt so rainwater drains rapidly and tyres grip properly in wet weather." },
            { qId: "b2-t2-q7", speaker: "Malcolm Reid", voice: "male_uk", text: "I want to put one rumour to bed straight away: widening the path will not mean felling mature street trees, nor are we removing disabled bays outside the clinic." },
            { qId: "b2-t2-q8", speaker: "Malcolm Reid", voice: "male_uk", text: "People often measure success by how fast commuters zip through. From an engineering standpoint, what matters far more to hesitant newcomers is predictability—knowing every crossing behaves the exact same way." }
          ],
          questions: [
            {
              id: "b2-t2-q5",
              skill: "detail_num",
              prompt: "Even at its narrowest points, the two-way corridor will measure at least ______ wide.",
              answer: "3.2 metres",
              accept: ["3.2 metres", "3.2 meters", "3.2m", "three point two metres", "three point two meters"],
              hint: "Chiều rộng tối thiểu của giai đoạn hai (không phải làn 2 mét của giai đoạn một).",
              evidence: "the narrowest sections won't drop below three point two metres",
              whyWrong: "Dễ điền nhầm '2 metres' của Phase One vốn là bề rộng cũ bị phàn nàn quá hẹp.",
              fixTip: "Nghe chính xác số thập phân 'three point two' và đối chiếu đơn vị 'metres' cho làn mới.",
              vocabTags: ["cargo bikes", "two-way corridor", "drop below"]
            },
            {
              id: "b2-t2-q6",
              skill: "paraphrase",
              prompt: "Contractors will surface the route with ______ to improve drainage and wet-weather grip.",
              answer: "permeable asphalt",
              accept: ["permeable asphalt"],
              hint: "Loại vật liệu mặt đường cho phép nước mưa thấm thoát nhanh.",
              evidence: "contractors are laying permeable asphalt so rainwater drains rapidly and tyres grip properly in wet weather.",
              whyWrong: "Dễ viết 'painted concrete' nhưng đó là phương án cũ bị thay thế sau cụm 'Instead of...'.",
              fixTip: "Bắt cụm 'Instead of painted concrete, contractors are laying...' để lấy đúng vật liệu thay thế.",
              vocabTags: ["permeable asphalt", "drains rapidly", "grip"]
            },
            {
              id: "b2-t2-q7",
              skill: "negation",
              prompt: "The engineer reassures residents that widening the lane will leave existing ______ untouched.",
              answer: "street trees",
              accept: ["street trees", "mature street trees", "disabled bays"],
              hint: "Cảnh quan tự nhiên trên phố được giữ nguyên khi mở rộng làn xe (hoặc chỗ đậu xe cho người khuyết tật).",
              evidence: "widening the path will not mean felling mature street trees, nor are we removing disabled bays outside the clinic.",
              whyWrong: "Cần chú ý động từ 'felling' (đốn hạ cây) và phủ định 'will not mean'; nếu bỏ sót từ 'not' sẽ hiểu ngược nghĩa.",
              fixTip: "Nhớ thành ngữ 'put a rumour to bed' báo hiệu người nói sắp bác bỏ nỗi lo sai của cư dân.",
              vocabTags: ["put a rumour to bed", "felling", "disabled bays"]
            },
            {
              id: "b2-t2-q8",
              skill: "inference",
              prompt: "Malcolm believes new cyclists value ______ at junctions even more than sheer speed.",
              answer: "predictability",
              accept: ["predictability"],
              hint: "Danh từ chỉ tính nhất quán, dễ đoán của cách bố trí các giao lộ.",
              evidence: "what matters far more to hesitant newcomers is predictability—knowing every crossing behaves the exact same way.",
              whyWrong: "Dễ ghi sai thành 'speed' dù đề bài nói 'even more than sheer speed', hoặc sai hậu tố danh từ thành 'predictable'.",
              fixTip: "Cấu trúc 'what matters far more is...' luôn chỉ thẳng từ khóa cần điền ở dạng danh từ.",
              vocabTags: ["hesitant newcomers", "predictability", "standpoint"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3 — Smart Mobility Panel",
          instructions: "You will hear part of a panel discussion between transport historian Naomi Brooks, logistics manager Owen Gallagher and host Darren Cole. For questions 9–12, choose the best answer (A, B, C or D).",
          script: [
            { qId: "b2-t2-q9", speaker: "Darren Cole", voice: "male_uk", text: "Naomi, every time a mid-sized city plans bike infrastructure, politicians fly off to Copenhagen and try to import the blueprint wholesale. Why does that worry you?" },
            { qId: "b2-t2-q9", speaker: "Naomi Brooks", voice: "female_uk", text: "Don't get me wrong—there's heaps to admire there. What older industrial towns shouldn't do is lift surface designs out of context without respecting local hills, narrow terraces and freight history. Copy the principles, sure, never the exact template." },
            { qId: "b2-t2-q9", speaker: "Darren Cole", voice: "male_uk", text: "So topography and habits have to dictate the layout." },
            { qId: "b2-t2-q9", speaker: "Naomi Brooks", voice: "female_uk", text: "Always—otherwise councils spend millions building showcase routes that barely connect real destinations." },

            { qId: "b2-t2-q10", speaker: "Darren Cole", voice: "male_uk", text: "Owen, you run last-mile deliveries downtown. Rumour has it you were fiercely sceptical when electric cargo bikes first pitched for your fleet." },
            { qId: "b2-t2-q10", speaker: "Owen Gallagher", voice: "male_au", text: "Oh, I laughed them out of the depot! I pictured drivers crawling uphill in the drizzle with half a parcel load. What won me over wasn't actually the green PR—it was watching our vans burn forty minutes a day circling for kerb space while cargo riders rolled straight to the doorway." },
            { qId: "b2-t2-q10", speaker: "Darren Cole", voice: "male_uk", text: "So time savings sealed the deal." },
            { qId: "b2-t2-q10", speaker: "Owen Gallagher", voice: "male_au", text: "Completely—and parking fines dropped to near zero inside two months." },

            { qId: "b2-t2-q11", speaker: "Darren Cole", voice: "male_uk", text: "Bringing 'smart city' sensors back into the frame, Naomi—do real-time traffic apps actually move the needle on safety?" },
            { qId: "b2-t2-q11", speaker: "Naomi Brooks", voice: "female_uk", text: "They make neat press photos, Darren, yet an algorithm cannot shield a cyclist from a lorry turning left across an unguarded lane. Physical geometry—tight corner radii, continuous kerbs—does ninety percent of the heavy lifting; software is just icing on the cake." },

            { qId: "b2-t2-q12", speaker: "Darren Cole", voice: "male_uk", text: "Tech vendors promise unified 'mobility dashboards' will unlock zero-congestion streets within five years. What's your honest verdict?" },
            { qId: "b2-t2-q12", speaker: "Naomi Brooks", voice: "female_uk", text: "I admire their optimism, though I've watched three generations of wonder-software fail to conjure extra asphalt out of thin air. Dashboards help planners diagnose bottlenecks, nothing more; claiming they'll erase congestion feels wildly oversold." }
          ],
          questions: [
            {
              id: "b2-t2-q9",
              skill: "negation",
              prompt: "What does Naomi warn older industrial cities NOT to do?",
              options: [
                "Consult international engineers before drafting safety guidelines",
                "Invest municipal taxes in routes linking residential suburbs",
                "Copy another city's physical road design without adapting it locally",
                "Prioritise commercial freight history over pedestrian crossings"
              ],
              answer: 2,
              evidence: "What older industrial towns shouldn't do is lift surface designs out of context without respecting local hills, narrow terraces and freight history.",
              whyWrong: {
                0: "Sai: bà vẫn khen có nhiều điều đáng học hỏi ('heaps to admire there'), chỉ phản đối sao chép máy móc.",
                1: "Sai: ngược lại bà mong tuyến đường kết nối đúng các điểm đến thực tế.",
                3: "Sai: bà bảo cần tôn trọng lịch sử vận tải hàng hóa và địa hình, chứ không bảo gạt bỏ lối qua đường."
              },
              fixTip: "Nghe cấu trúc 'What ... shouldn't do is...' và cụm 'Copy the principles, never the exact template' để chốt đúng ý phủ định.",
              vocabTags: ["wholesale", "out of context", "showcase routes", "topography"]
            },
            {
              id: "b2-t2-q10",
              skill: "distractor",
              prompt: "What finally persuaded Owen to add electric cargo bikes to his delivery fleet?",
              options: [
                "Faster doorstep drops compared with vans stuck hunting for parking",
                "Generous municipal subsidies awarded for low-emission branding",
                "Positive environmental coverage from local newspapers",
                "Ability to carry heavier parcels up steep hills in winter rain"
              ],
              answer: 0,
              evidence: "What won me over wasn't actually the green PR—it was watching our vans burn forty minutes a day circling for kerb space while cargo riders rolled straight to the doorway.",
              whyWrong: {
                1: "Sai: không hề nhắc đến trợ cấp thành phố trong lời Owen.",
                2: "Sai: Owen gạt thẳng lý do hình ảnh xanh ('wasn't actually the green PR').",
                3: "Sai: chở ít hàng và leo dốc dưới mưa là hình dung tiêu cực ban đầu khiến ông cười chê xe đạp hàng."
              },
              fixTip: "Nhận diện cấu trúc chẻ đôi 'What won me over wasn't A—it was B' để bỏ bẫy thông tin nhiễu.",
              vocabTags: ["won me over", "green PR", "kerb space", "sealed the deal"]
            },
            {
              id: "b2-t2-q11",
              skill: "main_idea",
              prompt: "What is Naomi's main point about road geometry versus traffic software?",
              options: [
                "Real-time sensors have completely replaced the need for raised kerbs",
                "Software dashboards now handle ninety percent of urban crash prevention",
                "Tight corner designs slow emergency lorries dangerously at junctions",
                "Physical street layout plays a far larger role in safety than apps do"
              ],
              answer: 3,
              evidence: "Physical geometry—tight corner radii, continuous kerbs—does ninety percent of the heavy lifting; software is just icing on the cake.",
              whyWrong: {
                0: "Sai: ngược lại, bà khẳng định phần mềm không thể bảo vệ người đi xe đạp khỏi xe tải rẽ trái.",
                1: "Sai: con số 90% dành cho thiết kế vật lý ('physical geometry'), không phải phần mềm.",
                2: "Sai: bà khen góc cua hẹp giúp tăng an toàn, không nói nó cản trở xe khẩn cấp."
              },
              fixTip: "Học hai thành ngữ 'do the heavy lifting' (gánh phần việc chính) và 'icing on the cake' (phần thêm cho đẹp) để nắm ý chính.",
              vocabTags: ["move the needle", "heavy lifting", "icing on the cake", "corner radii"]
            },
            {
              id: "b2-t2-q12",
              skill: "inference",
              prompt: "How does Naomi view vendors' claims about 'mobility dashboards'?",
              options: [
                "Enthusiastically confident they will wipe out traffic jams by 2030",
                "Politely sceptical, seeing them as diagnostic tools rather than cures",
                "Hostile toward collecting any digital traffic data on public roads",
                "Surprised that planners still refuse to adopt basic mapping apps"
              ],
              answer: 1,
              evidence: "Dashboards help planners diagnose bottlenecks, nothing more; claiming they'll erase congestion feels wildly oversold.",
              whyWrong: {
                0: "Sai: 'I admire their optimism' là lối nói lịch sự trước khi phản biện bằng 'though', không phải tán đồng.",
                2: "Sai: bà công nhận dashboard hữu ích để chẩn đoán điểm nghẽn, không hề phản đối thu thập dữ liệu.",
                3: "Sai: không đề cập việc chuyên viên quy hoạch từ chối dùng bản đồ."
              },
              fixTip: "Cẩn thận với câu mở đầu lịch sự ('I admire their optimism, though...'); giọng đánh giá thật nằm ở cụm 'wildly oversold'.",
              vocabTags: ["wildly oversold", "out of thin air", "bottlenecks", "honest verdict"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 3 — Streaming Media & Independent Cinema
    // =========================================================================
    {
      id: "b2-t3",
      level: "B2",
      index: 3,
      free: false,
      title: "Streaming Media & Independent Cinema",
      topic: "Arts & Entertainment",
      durationMin: 15,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1 — Film Industry Extracts",
          instructions: "You will hear people talking in four different cinema and media situations. For questions 1–4, choose the best answer (A, B, C or D).",
          script: [
            { qId: "b2-t3-q1", speaker: "Claire", voice: "female_uk", text: "Why bother insisting on an exclusive cinema run when most indie viewers end up streaming the film anyway?" },
            { qId: "b2-t3-q1", speaker: "Martin", voice: "male_au", text: "Because quiet releases vanish into a bottomless catalogue overnight. Even a modest three-week run gives critics something to review and lets audiences discover the title before algorithms bury it ten rows deep." },
            { qId: "b2-t3-q1", speaker: "Claire", voice: "female_uk", text: "So cinemas act more like a launchpad than a final destination." },
            { qId: "b2-t3-q1", speaker: "Martin", voice: "male_au", text: "Exactly—without that spark of theatrical buzz, streaming views barely register." },

            { qId: "b2-t3-q2", speaker: "Zoe", voice: "female_us", text: "Are we still on for the rooftop screening of that mystery thriller on Saturday?" },
            { qId: "b2-t3-q2", speaker: "Liam", voice: "male_uk", text: "Actually, I moved our tickets to the indie basement hall on High Street. The forecast flagged heavy gusts all evening, and last summer's sound kept cutting out whenever the wind caught the banner." },
            { qId: "b2-t3-q2", speaker: "Zoe", voice: "female_us", text: "Good call! Though I thought the basement seats were cramped." },
            { qId: "b2-t3-q2", speaker: "Liam", voice: "male_uk", text: "They renovated row C with extra legroom, and there's zero risk of squinting through rain." },

            { qId: "b2-t3-q3", speaker: "Dev", voice: "male_us", text: "The platform execs hinted you should drop a car chase into the first ninety seconds so viewers don't bounce off." },
            { qId: "b2-t3-q3", speaker: "Elena", voice: "female_uk", text: "Yeah, I heard that note—loud and clear. I told them politely I'm not flattening a quiet character drama into an action trailer just to appease retention graphs." },
            { qId: "b2-t3-q3", speaker: "Dev", voice: "male_us", text: "Bold move. Think they'll pull the score budget?" },
            { qId: "b2-t3-q3", speaker: "Elena", voice: "female_uk", text: "Possibly, yet I'd rather lose half the opening clicks than release something nobody remembers by Tuesday." },

            { qId: "b2-t3-q4", speaker: "Arthur", voice: "male_uk", text: "If we market the new monthly pass as 'unlimited arthouse gems for the price of two coffees', younger members will flood in overnight!" },
            { qId: "b2-t3-q4", speaker: "Sylvia", voice: "female_au", text: "Mmm, lovely tagline, Arthur. I just keep wondering who pays the heating bill when the same six regulars fill half the passes every Thursday." },
            { qId: "b2-t3-q4", speaker: "Arthur", voice: "male_uk", text: "Oh, the café margin makes up for discounted tickets—easy." },
            { qId: "b2-t3-q4", speaker: "Sylvia", voice: "female_au", text: "On spreadsheets, perhaps. Give it a quiet November before we promise investors a turnaround." }
          ],
          questions: [
            {
              id: "b2-t3-q1",
              skill: "main_idea",
              prompt: "What is Martin's main argument for keeping exclusive theatrical runs?",
              options: [
                "Independent cinemas earn higher royalties per ticket than big chains",
                "Critics refuse to review films that premiere exclusively online",
                "Viewers universally prefer giant screens over home televisions",
                "Cinema releases generate visibility that prevents films disappearing online"
              ],
              answer: 3,
              evidence: "Even a modest three-week run gives critics something to review and lets audiences discover the title before algorithms bury it ten rows deep.",
              whyWrong: {
                0: "Sai: không đề cập mức tiền bản quyền giữa rạp độc lập và chuỗi rạp lớn.",
                1: "Sai: không nói giới phê bình từ chối xem phim chiếu trực tuyến; ý chính là rạp giúp phim có cơ hội được chú ý.",
                2: "Sai: không khẳng định mọi khán giả đều thích màn hình lớn hơn TV ở nhà."
              },
              fixTip: "Tổng hợp câu cuối 'without that spark of theatrical buzz...' để thấy mục tiêu cốt lõi là độ nhận diện cho phim.",
              vocabTags: ["bottomless catalogue", "launchpad", "theatrical buzz", "algorithms"]
            },
            {
              id: "b2-t3-q2",
              skill: "distractor",
              prompt: "Where will Zoe and Liam watch the thriller on Saturday?",
              options: [
                "On an open-air rooftop venue overlooking the park",
                "At a renovated independent cinema hall in a basement",
                "On a home projector because of rain warnings",
                "Inside a university auditorium with free legroom seats"
              ],
              answer: 1,
              evidence: "Actually, I moved our tickets to the indie basement hall on High Street.",
              whyWrong: {
                0: "Sai: rạp sân thượng là kế hoạch ban đầu Zoe hỏi lại, nhưng đã bị hủy vì dự báo gió mạnh.",
                2: "Sai: không nhắc đến máy chiếu tại nhà.",
                3: "Sai: không phải hội trường đại học; địa điểm là rạp độc lập dưới tầng hầm trên phố High Street."
              },
              fixTip: "Cảnh giác câu hỏi xác nhận ở đầu ('Are we still on for...') — đáp án đúng luôn đi ngay sau 'Actually, I moved...'.",
              vocabTags: ["heavy gusts", "cutting out", "good call", "legroom"]
            },
            {
              id: "b2-t3-q3",
              skill: "negation",
              prompt: "What does Elena refuse to do for the streaming executives?",
              options: [
                "Cut twenty minutes of dialogue from the final courtroom scene",
                "Invite pop composers to re-record the film's opening theme",
                "Rewrite her quiet opening simply to prevent viewers clicking away",
                "Schedule the film's premiere on a Tuesday morning slot"
              ],
              answer: 2,
              evidence: "I told them politely I'm not flattening a quiet character drama into an action trailer just to appease retention graphs.",
              whyWrong: {
                0: "Sai: không nhắc đến cảnh tòa án hay cắt 20 phút thoại.",
                1: "Sai: không có ý định mời ca sĩ pop viết lại nhạc phim.",
                3: "Sai: 'nobody remembers by Tuesday' là cách nói ví von phim dễ bị quên, không phải lịch chiếu sáng thứ Ba."
              },
              fixTip: "Chú ý phủ định 'I'm not flattening...' và cụm 'retention graphs' (biểu đồ giữ chân người xem ở những giây đầu).",
              vocabTags: ["bounce off", "appease", "retention graphs", "loud and clear"]
            },
            {
              id: "b2-t3-q4",
              skill: "inference",
              prompt: "How does Sylvia react to Arthur's pitch for the monthly cinema pass?",
              options: [
                "Pragmatically doubtful that the numbers will work during slow months",
                "Openly thrilled that cafés will instantly cover utility expenses",
                "Furious that Arthur leaked pricing details before board approval",
                "Confident the pass will attract thousands of first-time film buffs"
              ],
              answer: 0,
              evidence: "Give it a quiet November before we promise investors a turnaround.",
              whyWrong: {
                1: "Sai: câu 'On spreadsheets, perhaps' cho thấy cô ấy nghi ngờ lý thuyết lợi nhuận quán cà phê của Arthur.",
                2: "Sai: không hề có chuyện rò rỉ giá vé hay tức giận.",
                3: "Sai: đó là sự lạc quan của Arthur, trái ngược với thái độ thực tế thận trọng của Sylvia."
              },
              fixTip: "Nắm cách nói mỉa nhẹ ('lovely tagline', 'On spreadsheets, perhaps') để nhận ra thái độ hoài nghi thực tế.",
              vocabTags: ["tagline", "regulars", "spreadsheets", "turnaround"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2 — Film Festival Keynote",
          instructions: "You will hear film critic Owen Mercer speaking at an independent film forum about cinema recovery. For questions 5–8, complete the sentences with a word or short phrase.",
          formTitle: "Independent Cinema Recovery — Key Findings",
          script: [
            { qId: "b2-t3-q5", speaker: "Owen Mercer", voice: "male_uk", text: "Contrary to gloomy forecasts, regional arthouse venues reported real growth in international titles last year. Across our partner network, subtitled releases now account for sixty-four percent of mid-week ticket sales, overtaking English-language comedies at forty-one percent." },
            { qId: "b2-t3-q6", speaker: "Owen Mercer", voice: "male_uk", text: "Distributors are also renegotiating how long films stay exclusive to big screens. Most mid-budget dramas now settle on a forty-five-day theatrical window before appearing on paid home platforms." },
            { qId: "b2-t3-q7", speaker: "Owen Mercer", voice: "male_uk", text: "What keeps subscribers renewing isn't discounted popcorn—it's community. Cinemas thriving right now build loyalty through live Q&As with editors, cast members and local historians right after the credits roll." },
            { qId: "b2-t3-q8", speaker: "Owen Mercer", voice: "male_uk", text: "If I had a pound for every investor assuming big action sequences sell indie tickets, I'd retire early! Survey after survey shows what actually pulls sceptical viewers into seats is genuine word of mouth from friends." }
          ],
          questions: [
            {
              id: "b2-t3-q5",
              skill: "detail_num",
              prompt: "Subtitled films now represent ______ of mid-week ticket sales across partner venues.",
              answer: "64%",
              accept: ["64%", "64 percent", "sixty-four percent", "sixty four percent"],
              hint: "Tỷ lệ phần trăm của phim có phụ đề (không phải hài tiếng Anh).",
              evidence: "subtitled releases now account for sixty-four percent of mid-week ticket sales, overtaking English-language comedies at forty-one percent.",
              whyWrong: "Dễ điền nhầm '41%' vốn là số liệu của dòng phim hài nói tiếng Anh bị vượt mặt.",
              fixTip: "Nghe chính xác cặp 'subtitled releases... sixty-four percent' trước khi câu chuyển sang so sánh với 41%.",
              vocabTags: ["gloomy forecasts", "arthouse venues", "account for"]
            },
            {
              id: "b2-t3-q6",
              skill: "detail_num",
              prompt: "Most mid-budget dramas remain cinema-exclusive for a ______ period before digital release.",
              answer: "45-day",
              accept: ["45-day", "45 day", "forty-five-day", "forty-five day", "45 days", "forty-five days"],
              hint: "Độ dài thời gian chiếu rạp độc quyền trước khi lên nền tảng trả phí.",
              evidence: "Most mid-budget dramas now settle on a forty-five-day theatrical window before appearing on paid home platforms.",
              whyWrong: "Dễ bỏ sót dạng ghép có gạch nối hoặc nhầm lẫn với con số 64 hay 41 ở câu trước.",
              fixTip: "Chú ý từ 'period' ngay sau chỗ trống và viết gọn '45-day' hoặc '45 days' đều được hệ thống chấp nhận.",
              vocabTags: ["renegotiating", "theatrical window", "mid-budget dramas"]
            },
            {
              id: "b2-t3-q7",
              skill: "paraphrase",
              prompt: "Successful venues foster audience loyalty by hosting ______ immediately after screenings.",
              answer: "live Q&As",
              accept: ["live Q&As", "live Q&A", "live Q and As", "Q&As", "live Q&As with editors"],
              hint: "Hoạt động giao lưu hỏi đáp trực tiếp ngay sau phần chạy chữ cuối phim.",
              evidence: "Cinemas thriving right now build loyalty through live Q&As with editors, cast members and local historians right after the credits roll.",
              whyWrong: "Dễ ghi nhầm 'discounted popcorn' vốn là yếu tố bị phủ nhận ('isn't discounted popcorn').",
              fixTip: "Ghép 'right after the credits roll' với 'immediately after screenings' để bắt đúng 'live Q&As'.",
              vocabTags: ["build loyalty", "live Q&As", "credits roll"]
            },
            {
              id: "b2-t3-q8",
              skill: "distractor",
              prompt: "Rather than flashy action scenes, Owen says ______ is what truly persuades hesitant viewers to buy tickets.",
              answer: "word of mouth",
              accept: ["word of mouth", "word-of-mouth", "genuine word of mouth"],
              hint: "Sự giới thiệu truyền miệng từ bạn bè.",
              evidence: "what actually pulls sceptical viewers into seats is genuine word of mouth from friends.",
              whyWrong: "Dễ ghi nhầm 'action sequences' — đó là định kiến sai của các nhà đầu tư bị Owen đùa lại.",
              fixTip: "Cấu trúc 'what actually pulls... is...' luôn dẫn thẳng tới đáp án đúng sau khi bác bỏ giả định sai.",
              vocabTags: ["action sequences", "sceptical viewers", "word of mouth"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3 — Producer Interview",
          instructions: "You will hear an interview with independent film producer Sofia Alvarez hosted by Benji Carter. For questions 9–12, choose the best answer (A, B, C or D).",
          script: [
            { qId: "b2-t3-q9", speaker: "Benji Carter", voice: "male_uk", text: "Sofia, you recently described financing a mid-budget European film as 'walking a tightrope'. What makes that bracket so precarious?" },
            { qId: "b2-t3-q9", speaker: "Sofia Alvarez", voice: "female_us", text: "Well, micro-budget shoots can scrape by on grants and pure goodwill, while tentpole blockbusters effortlessly lure global advertisers. In the middle, though, you're too pricey to survive a quiet weekend yet too modest to buy wall-to-wall billboards—one cautious distributor pulling out sends the entire package tumbling." },

            { qId: "b2-t3-q10", speaker: "Benji Carter", voice: "male_uk", text: "Lots of producers assume international co-productions solve that headache automatically." },
            { qId: "b2-t3-q10", speaker: "Sofia Alvarez", voice: "female_us", text: "They certainly spread risk on paper, Benji, and I've enjoyed wonderful partnerships. Still, splitting funding across three countries does not automatically guarantee creative freedom—every regional board wants a local setting or cameo, and suddenly the story feels stitched together by committee." },

            { qId: "b2-t3-q11", speaker: "Benji Carter", voice: "male_uk", text: "On a brighter note, subtitle aversion among younger audiences seems to be evaporating." },
            { qId: "b2-t3-q11", speaker: "Sofia Alvarez", voice: "female_us", text: "Dramatically! Under-thirties grew up scrolling muted clips with captions on their phones, so reading foreign dialogue feels completely second nature to them. It's actually leveled the playing field for smaller regional filmmakers who previously couldn't afford English remakes." },
            { qId: "b2-t3-q11", speaker: "Benji Carter", voice: "male_uk", text: "A neat silver lining of smartphone habits." },
            { qId: "b2-t3-q11", speaker: "Sofia Alvarez", voice: "female_us", text: "Absolutely—arguably the healthiest shift indie cinema has seen in a decade." },

            { qId: "b2-t3-q12", speaker: "Benji Carter", voice: "male_uk", text: "Before we wrap up, several studios now feed rough cuts into AI tools to test trailer pacing. Are you worried or tempted?" },
            { qId: "b2-t3-q12", speaker: "Sofia Alvarez", voice: "female_us", text: "Mildly amused, if I'm honest—and cautiously intrigued for tedious rough-assembly chores. I wouldn't hand over the final edit in a million years, though; algorithms chase predictability, whereas great trailers hold back just enough surprise to make you curious." }
          ],
          questions: [
            {
              id: "b2-t3-q9",
              skill: "paraphrase",
              prompt: "Why does Sofia compare financing mid-budget films to 'walking a tightrope'?",
              options: [
                "Directors must physically stunt-coordinate dangerous scenes themselves",
                "Local grants completely prohibit working with commercial studios",
                "The funding balance is fragile, leaving projects vulnerable to minor setbacks",
                "Ticket prices have risen beyond what European audiences can afford"
              ],
              answer: 2,
              evidence: "one cautious distributor pulling out sends the entire package tumbling.",
              whyWrong: {
                0: "Sai: nghĩa bóng của 'walking a tightrope' không liên quan đến diễn viên đóng thế hay quay cảnh nguy hiểm.",
                1: "Sai: cô ấy không nói quỹ tài trợ cấm hợp tác với hãng thương mại.",
                3: "Sai: không đề cập giá vé quá cao đối với khán giả châu Âu."
              },
              fixTip: "Liên hệ thành ngữ 'walking a tightrope' (đi trên dây, cực kỳ mong manh) với câu 'sends the entire package tumbling'.",
              vocabTags: ["walking a tightrope", "precarious", "tentpole", "pulling out"]
            },
            {
              id: "b2-t3-q10",
              skill: "negation",
              prompt: "What does Sofia insist international co-productions fail to guarantee?",
              options: [
                "Access to regional government funding schemes",
                "Faster post-production schedules across time zones",
                "Distribution agreements inside North American multiplexes",
                "Full artistic independence from competing funding boards"
              ],
              answer: 3,
              evidence: "splitting funding across three countries does not automatically guarantee creative freedom",
              whyWrong: {
                0: "Sai: trái lại hợp tác quốc tế chính là cách tiếp cận các quỹ tài trợ vùng.",
                1: "Sai: Sofia không bàn đến tốc độ hậu kỳ qua các múi giờ.",
                2: "Sai: không đề cập rạp chiếu cụm tại Bắc Mỹ."
              },
              fixTip: "Nối cụm phủ định 'does not automatically guarantee creative freedom' với từ đồng nghĩa 'artistic independence'.",
              vocabTags: ["co-productions", "spread risk", "stitched together", "by committee"]
            },
            {
              id: "b2-t3-q11",
              skill: "main_idea",
              prompt: "What is the main point of the exchange about younger viewers and subtitles?",
              options: [
                "Younger people now prefer silent indie films without spoken dialogue",
                "Mobile caption habits have helped non-English filmmakers compete more fairly",
                "English remakes have doubled in popularity among university students",
                "Streaming platforms now ban dubbed versions for under-thirty viewers"
              ],
              answer: 1,
              evidence: "It's actually leveled the playing field for smaller regional filmmakers who previously couldn't afford English remakes.",
              whyWrong: {
                0: "Sai: họ chỉ quen đọc phụ đề khi lướt clip không bật tiếng, không phải thích phim câm.",
                2: "Sai: ngược lại, phim địa phương nay đỡ cần bản làm lại tiếng Anh hơn trước.",
                3: "Sai: không hề có lệnh cấm bản lồng tiếng nào được nhắc đến."
              },
              fixTip: "Học thành ngữ 'level the playing field' (tạo sân chơi bình đẳng hơn) để chọn đúng ý chính.",
              vocabTags: ["second nature", "leveled the playing field", "silver lining", "aversion"]
            },
            {
              id: "b2-t3-q12",
              skill: "inference",
              prompt: "What is Sofia's attitude toward AI trailer-editing tools?",
              options: [
                "Open to using them for routine drafts while keeping creative control herself",
                "Convinced they already outperform experienced human editors creatively",
                "Deeply alarmed that they will bankrupt independent cinemas next year",
                "Completely uninterested in experimenting with any digital post-production tech"
              ],
              answer: 0,
              evidence: "cautiously intrigued for tedious rough-assembly chores. I wouldn't hand over the final edit in a million years, though",
              whyWrong: {
                1: "Sai: cô ấy phê bình thuật toán 'chase predictability' (chỉ chạy theo công thức dễ đoán).",
                2: "Sai: không hề bày tỏ lo sợ rạp độc lập phá sản vì công cụ dựng trailer AI.",
                3: "Sai: cô ấy vẫn tò mò thận trọng ('cautiously intrigued') đối với khâu dựng nháp nhàm chán."
              },
              fixTip: "Nghe cả hai vế cân bằng: 'cautiously intrigued for tedious... chores' + 'wouldn't hand over the final edit'.",
              vocabTags: ["cautiously intrigued", "rough-assembly", "hand over", "hold back"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 4 — Sustainable Tourism & Island Conservation
    // =========================================================================
    {
      id: "b2-t4",
      level: "B2",
      index: 4,
      free: false,
      title: "Sustainable Tourism & Island Conservation",
      topic: "Environment & Travel",
      durationMin: 15,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1 — Island Conservation Extracts",
          instructions: "You will hear people talking in four different island-tourism situations. For questions 1–4, choose the best answer (A, B, C or D).",
          script: [
            { qId: "b2-t4-q1", speaker: "Dr. Mei Chen", voice: "female_us", text: "People keep phoning to cancel because a blog claimed the eastern reef is completely closed to divers this season." },
            { qId: "b2-t4-q1", speaker: "Carlos", voice: "male_au", text: "That's wildly inaccurate. Divers aren't barred from the water at all—we simply switched to floating mooring buoys so anchors don't scrape the coral, and asked guests to wear reef-safe mineral lotion." },
            { qId: "b2-t4-q1", speaker: "Dr. Mei Chen", voice: "female_us", text: "A much fairer compromise than shutting down everyone's livelihoods." },
            { qId: "b2-t4-q1", speaker: "Carlos", voice: "male_au", text: "Totally—educated divers actually spot and report damage faster than empty seas." },

            { qId: "b2-t4-q2", speaker: "Harriet", voice: "female_uk", text: "Half the boutique resorts along the bay slapped a green leaf logo on their booking page last month." },
            { qId: "b2-t4-q2", speaker: "Samuel", voice: "male_uk", text: "I know, and it drives me up the wall. Most of them are just paying lip service to sustainability—putting up towel-reuse cards while still flying in bottled water from the mainland every Tuesday." },
            { qId: "b2-t4-q2", speaker: "Harriet", voice: "female_uk", text: "So you'd rather they ditched the stickers until an independent audit clears them?" },
            { qId: "b2-t4-q2", speaker: "Samuel", voice: "male_uk", text: "Definitely—labels lose all credibility the moment anyone can print their own." },

            { qId: "b2-t4-q3", speaker: "Grace", voice: "female_au", text: "Should we book the express catamaran to the outer reserve? It shaves forty minutes off the crossing." },
            { qId: "b2-t4-q3", speaker: "Noah", voice: "male_us", text: "I almost clicked 'confirm' earlier, then realised the local community mail boat leaves half an hour later and runs at low wake near the dolphin channel." },
            { qId: "b2-t4-q3", speaker: "Grace", voice: "female_au", text: "Oh, much nicer! Plus isn't part of the ticket pooled into harbour clean-ups?" },
            { qId: "b2-t4-q3", speaker: "Noah", voice: "male_us", text: "Yep, straight into the village trust. I've swapped our booking onto the mail boat." },

            { qId: "b2-t4-q4", speaker: "Philip", voice: "male_uk", text: "Wait—did the sanctuary cap drop to two hundred and forty visitors a day all year round?" },
            { qId: "b2-t4-q4", speaker: "Ingrid", voice: "female_uk", text: "Not all year, no. During the quiet shoulder months we still allow three hundred and fifty. It's only the peak nesting quarter when daily permits tighten to two hundred and forty, paired with an eighteen-euro conservation levy." },
            { qId: "b2-t4-q4", speaker: "Philip", voice: "male_uk", text: "Thought it was twenty-five euros!" },
            { qId: "b2-t4-q4", speaker: "Ingrid", voice: "female_uk", text: "That's solely for overnight camping passes; day-trippers pay eighteen." }
          ],
          questions: [
            {
              id: "b2-t4-q1",
              skill: "negation",
              prompt: "What does Carlos clarify about diving at the eastern reef this season?",
              options: [
                "Divers are still permitted as long as they follow mooring and sunscreen rules",
                "Local boat operators voted to close the eastern reef until coral recovers",
                "Only licensed marine biologists may photograph the reef during summer",
                "Tourists must pay a surcharge to rent government-issued dive suits"
              ],
              answer: 0,
              evidence: "Divers aren't barred from the water at all—we simply switched to floating mooring buoys so anchors don't scrape the coral, and asked guests to wear reef-safe mineral lotion.",
              whyWrong: {
                1: "Sai: thông tin đóng cửa hoàn toàn là tin đồn sai trên một trang blog ('wildly inaccurate').",
                2: "Sai: không có quy định chỉ cho nhà sinh học biển chụp ảnh rạn san hô.",
                3: "Sai: không đề cập phụ phí thuê đồ lặn của chính quyền."
              },
              fixTip: "Nghe kỹ phủ định 'aren't barred from the water at all' để bác bỏ tin giả ở câu trước.",
              vocabTags: ["barred from", "mooring buoys", "reef-safe", "livelihoods"]
            },
            {
              id: "b2-t4-q2",
              skill: "paraphrase",
              prompt: "What does Samuel mean by accusing resorts of 'paying lip service to sustainability'?",
              options: [
                "Charging inflated nightly fees to pay for coastal clean-ups",
                "Lobbying local councils to drop mandatory water-saving targets",
                "Making superficial eco-friendly claims without changing wasteful habits",
                "Refusing to publish audit results in languages visitors understand"
              ],
              answer: 2,
              evidence: "Most of them are just paying lip service to sustainability—putting up towel-reuse cards while still flying in bottled water from the mainland every Tuesday.",
              whyWrong: {
                0: "Sai: vấn đề không phải thu giá phòng cao cho hoạt động dọn bờ biển.",
                1: "Sai: không nhắc đến vận động hành lang bỏ chỉ tiêu tiết kiệm nước.",
                3: "Sai: không có chi tiết nào về ngôn ngữ dịch báo cáo kiểm toán."
              },
              fixTip: "Thành ngữ 'pay lip service to' luôn mang nghĩa nói suông, ủng hộ ngoài miệng nhưng không hành động thực chất.",
              vocabTags: ["drives me up the wall", "paying lip service", "independent audit", "credibility"]
            },
            {
              id: "b2-t4-q3",
              skill: "distractor",
              prompt: "Which vessel will Grace and Noah take to the outer reserve?",
              options: [
                "The high-speed catamaran that saves forty minutes",
                "The community mail boat that passes quietly near wildlife",
                "A private kayak guided by a local fisherman",
                "The morning harbour shuttle reserved for overnight campers"
              ],
              answer: 1,
              evidence: "I've swapped our booking onto the mail boat.",
              whyWrong: {
                0: "Sai: tàu cao tốc (catamaran) là lựa chọn Noah suýt đặt ('almost clicked confirm') rồi đổi ý.",
                2: "Sai: không nhắc đến xuồng kayak riêng.",
                3: "Sai: không đề cập tàu trung chuyển buổi sáng cho người cắm trại."
              },
              fixTip: "Đừng dừng ở câu 'almost clicked confirm'; bám đến cuối đoạn để bắt hành động 'swapped our booking onto...'.",
              vocabTags: ["shaves off", "low wake", "pooled into", "swapped"]
            },
            {
              id: "b2-t4-q4",
              skill: "detail_num",
              prompt: "What is the daily visitor limit during peak nesting season?",
              options: [
                "Three hundred and fifty day-trippers",
                "Eighteen overnight campers per bay",
                "Two hundred and fifty guided hikers",
                "Two hundred and forty visitors"
              ],
              answer: 3,
              evidence: "It's only the peak nesting quarter when daily permits tighten to two hundred and forty",
              whyWrong: {
                0: "Sai: 350 người là giới hạn vào các tháng thấp/giao mùa ('quiet shoulder months').",
                1: "Sai: 18 là lệ phí euro cho khách đi trong ngày, không phải số người cắm trại.",
                2: "Sai: 250 dễ nhầm từ phí cắm trại qua đêm 25 euro (twenty-five)."
              },
              fixTip: "Tách bạch 4 con số: 350 (mùa vắng), 240 (mùa sinh sản cao điểm), 18€ (vé ngày), 25€ (qua đêm).",
              vocabTags: ["shoulder months", "nesting quarter", "conservation levy", "day-trippers"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2 — Aldwick Island Field Report",
          instructions: "You will hear environmental correspondent Fiona Bell reporting on Aldwick Island's community tourism charter. For questions 5–8, complete the sentences with a word or short phrase.",
          formTitle: "Aldwick Island Tourism Charter — Report Notes",
          script: [
            { qId: "b2-t4-q5", speaker: "Fiona Bell", voice: "female_uk", text: "Under the revised charter signed by every guesthouse, fifteen percent of annual lodging revenue goes straight into habitat restoration—up noticeably from the modest five percent pledged a decade ago." },
            { qId: "b2-t4-q6", speaker: "Fiona Bell", voice: "female_uk", text: "Plastic waste dropped faster than anyone predicted once lodges phased out disposable bottles and installed filtered refill stations near every jetty and courtyard." },
            { qId: "b2-t4-q7", speaker: "Fiona Bell", voice: "female_uk", text: "On twilight coastal walks, volunteer guides remind groups to switch torches to red light and never step off the boardwalk, lest they crush fragile seabird burrows hidden in the turf." },
            { qId: "b2-t4-q8", speaker: "Fiona Bell", voice: "female_uk", text: "Yet when I chatted over tea with island elders, litter wasn't what kept them awake. What quietly alarms them most about sudden international fame is housing shortages pricing young island families off the coast altogether." }
          ],
          questions: [
            {
              id: "b2-t4-q5",
              skill: "detail_num",
              prompt: "Local guesthouses now commit ______ of yearly accommodation income to restoring habitats.",
              answer: "15%",
              accept: ["15%", "15 percent", "fifteen percent"],
              hint: "Tỷ lệ phần trăm hiện tại theo hiến chương mới (không phải mức cũ 10 năm trước).",
              evidence: "fifteen percent of annual lodging revenue goes straight into habitat restoration",
              whyWrong: "Dễ điền nhầm '5%' vốn là mức cam kết khiêm tốn từ một thập kỷ trước ('modest five percent pledged a decade ago').",
              fixTip: "Nghe chữ 'now' trong đề bài đối chiếu 'up noticeably from...' trong băng để chọn đúng số mới 15%.",
              vocabTags: ["lodging revenue", "habitat restoration", "pledged"]
            },
            {
              id: "b2-t4-q6",
              skill: "paraphrase",
              prompt: "To cut disposable plastic, guesthouses introduced filtered ______ around jetties and courtyards.",
              answer: "refill stations",
              accept: ["refill stations", "refill station", "water refill stations"],
              hint: "Trạm lấy nước tái sử dụng thay cho chai nhựa dùng một lần.",
              evidence: "lodges phased out disposable bottles and installed filtered refill stations near every jetty and courtyard.",
              whyWrong: "Dễ viết 'disposable bottles' nhưng đó là thứ bị loại bỏ ('phased out'), không phải thứ được lắp đặt mới.",
              fixTip: "Bắt động từ 'installed' (bài nghe) tương đương 'introduced' (đề bài) kèm tính từ 'filtered'.",
              vocabTags: ["phased out", "disposable bottles", "refill stations"]
            },
            {
              id: "b2-t4-q7",
              skill: "negation",
              prompt: "Guides tell evening walkers to stay on the boardwalk so they do not crush ______.",
              answer: "seabird burrows",
              accept: ["seabird burrows", "fragile seabird burrows"],
              hint: "Tổ hang dưới mặt cỏ của chim biển.",
              evidence: "never step off the boardwalk, lest they crush fragile seabird burrows hidden in the turf.",
              whyWrong: "Cần chú ý liên từ trang trọng 'lest they crush' (= để tránh làm vỡ/dẫm nát) và nhớ số nhiều 'burrows'.",
              fixTip: "Học cấu trúc 'lest + S + V' (e rằng/kẻo mà) thường gặp ở trình độ B2–C1 trong bài nghe cảnh báo.",
              vocabTags: ["boardwalk", "lest", "seabird burrows", "turf"]
            },
            {
              id: "b2-t4-q8",
              skill: "inference",
              prompt: "Island elders worry that rapid global popularity could worsen local ______.",
              answer: "housing shortages",
              accept: ["housing shortages", "housing shortage"],
              hint: "Vấn đề nhà ở khiến các gia đình trẻ phải rời đảo.",
              evidence: "What quietly alarms them most about sudden international fame is housing shortages pricing young island families off the coast altogether.",
              whyWrong: "Dễ ghi sai thành 'litter' (rác thải), nhưng câu trước đã nói rõ 'litter wasn't what kept them awake'.",
              fixTip: "Cấu trúc 'wasn't X... What quietly alarms them most is Y' chỉ thẳng nỗi lo sâu xa nhất cần điền.",
              vocabTags: ["kept them awake", "housing shortages", "pricing off"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3 — Conservation & Economics Panel",
          instructions: "You will hear a panel discussion featuring island ranger Tessa Holloway, economist Raj Patel and host Claire Sutton. For questions 9–12, choose the best answer (A, B, C or D).",
          script: [
            { qId: "b2-t4-q9", speaker: "Claire Sutton", voice: "female_uk", text: "Welcome both. Tessa, Raj—islands often find themselves torn between welcoming vital tourist cash and preserving the exact peace visitors came seeking. Is there genuinely a middle ground?" },
            { qId: "b2-t4-q9", speaker: "Tessa Holloway", voice: "female_au", text: "There is, provided communities refuse to chase volume for volume's sake. When you let visitor numbers triple in five years, everybody ends up poorer once ecosystems buckle." },
            { qId: "b2-t4-q9", speaker: "Raj Patel", voice: "male_us", text: "Agreed—growth without limits cannibalises its own product." },

            { qId: "b2-t4-q10", speaker: "Claire Sutton", voice: "female_uk", text: "Raj, early reports blamed winter storms for the sharp drop in inshore fish stocks near the harbour. Did the field data back that up?" },
            { qId: "b2-t4-q10", speaker: "Raj Patel", voice: "male_us", text: "Honestly, I bought that theory myself before the baseline survey landed. Once marine chemists traced water quality month by month, storms explained barely a fraction; untreated hotel runoff and constant propeller churn turned out to be the real culprits." },

            { qId: "b2-t4-q11", speaker: "Claire Sutton", voice: "female_uk", text: "Tessa, your 'stewardship pass' trial drew fierce backlash at launch. What changed critics' minds?" },
            { qId: "b2-t4-q11", speaker: "Tessa Holloway", voice: "female_au", text: "Transparency, plain and simple. Every ferry rider scans a code showing exactly how much went to dune fencing, ranger wages and school workshops. Once residents saw hard proof that every euro stayed on the island—not buried in a national ministry pot—opposition melted away inside a single season." },

            { qId: "b2-t4-q12", speaker: "Claire Sutton", voice: "female_uk", text: "Finally, Raj—do you back charging cruise liners a steep docking levy?" },
            { qId: "b2-t4-q12", speaker: "Raj Patel", voice: "male_us", text: "On balance, yes, though not as a punitive stunt to scare ships away blindly. If a port ring-fences the fee solely for infrastructure that handles day-trip crowds, operators usually accept predictable costs—and local shops keep steady custom without drowning in unpaid wear and tear." }
          ],
          questions: [
            {
              id: "b2-t4-q9",
              skill: "main_idea",
              prompt: "What core dilemma do the speakers address at the start of the discussion?",
              options: [
                "Choosing between fishing subsidies and offshore wind farms",
                "Replacing ageing ferry fleets with private air taxis",
                "Persuading local youths to study marine biology abroad",
                "Balancing essential tourism income against protecting fragile island environments"
              ],
              answer: 3,
              evidence: "islands often find themselves torn between welcoming vital tourist cash and preserving the exact peace visitors came seeking.",
              whyWrong: {
                0: "Sai: không hề nhắc đến trợ cấp đánh bắt hay điện gió ngoài khơi.",
                1: "Sai: không bàn đến việc thay thế phà bằng taxi hàng không.",
                2: "Sai: không nhắc đến chuyện thanh niên địa phương đi du học sinh học biển."
              },
              fixTip: "Nghe câu đặt vấn đề của host ('torn between X and Y') để nắm ngay trục chính của buổi tọa đàm.",
              vocabTags: ["torn between", "middle ground", "buckle", "cannibalises"]
            },
            {
              id: "b2-t4-q10",
              skill: "distractor",
              prompt: "What did the baseline survey identify as the primary cause of declining fish stocks?",
              options: [
                "Unusually violent winter storms shifting harbour sandbanks",
                "Illegal industrial trawlers operating outside territorial waters",
                "Untreated wastewater runoff combined with frequent boat traffic",
                "Higher sea temperatures triggered by regional heatwaves"
              ],
              answer: 2,
              evidence: "untreated hotel runoff and constant propeller churn turned out to be the real culprits.",
              whyWrong: {
                0: "Sai: bão mùa đông là giả thuyết cũ mà Raj thừa nhận lúc đầu ông từng tin ('I bought that theory myself').",
                1: "Sai: không đề cập tàu đánh cá công nghiệp trái phép.",
                3: "Sai: không nhắc đến đợt nắng nóng hay nhiệt độ nước biển tăng."
              },
              fixTip: "Chú ý cụm lật ý 'storms explained barely a fraction; ... turned out to be the real culprits'.",
              vocabTags: ["bought that theory", "runoff", "propeller churn", "culprits"]
            },
            {
              id: "b2-t4-q11",
              skill: "main_idea",
              prompt: "Why did local opposition to the 'stewardship pass' disappear so quickly?",
              options: [
                "Public proof showed all collected fees funded visible island projects directly",
                "National ministries doubled their annual matching grants for coastal parks",
                "Ferry tickets were discounted by thirty percent for returning families",
                "Critics lost the council vote and dropped their campaign altogether"
              ],
              answer: 0,
              evidence: "Once residents saw hard proof that every euro stayed on the island—not buried in a national ministry pot—opposition melted away inside a single season.",
              whyWrong: {
                1: "Sai: không nói bộ ngành trung ương tăng gấp đôi khoản tài trợ đối ứng.",
                2: "Sai: không có chính sách giảm 30% giá vé phà cho gia đình quay lại.",
                3: "Sai: không có chi tiết thua phiếu ở hội đồng; người dân đổi ý vì thấy minh bạch tài chính."
              },
              fixTip: "Bám từ khóa đầu câu 'Transparency, plain and simple' rồi đối chiếu chi tiết quét mã theo dõi chi tiêu.",
              vocabTags: ["stewardship pass", "backlash", "hard proof", "melted away"]
            },
            {
              id: "b2-t4-q12",
              skill: "inference",
              prompt: "How does Raj feel about imposing a docking levy on cruise ships?",
              options: [
                "Strongly opposed because fees always drive shops into bankruptcy",
                "Conditionally supportive if the revenue strictly offsets local crowding costs",
                "Enthusiastic about banning large liners permanently from island harbours",
                "Indifferent since cruise passengers rarely step ashore to spend money"
              ],
              answer: 1,
              evidence: "On balance, yes, though not as a punitive stunt to scare ships away blindly. If a port ring-fences the fee solely for infrastructure that handles day-trip crowds",
              whyWrong: {
                0: "Sai: ông ủng hộ có điều kiện ('On balance, yes'), không hề phản đối vì sợ phá sản.",
                2: "Sai: ông nói rõ không muốn hù dọa tàu rời đi mù quáng ('not as a punitive stunt').",
                3: "Sai: ngược lại ông nhắc đến việc cửa hàng vẫn giữ được lượng khách ổn định ('steady custom')."
              },
              fixTip: "Phân biệt rõ 'supportive on balance / if ring-fenced' với quan điểm cực đoan 'ban permanently' hoặc 'strongly opposed'.",
              vocabTags: ["on balance", "punitive stunt", "ring-fences", "wear and tear"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 5 — Consumer Psychology & Digital Ads
    // =========================================================================
    {
      id: "b2-t5",
      level: "B2",
      index: 5,
      free: false,
      title: "Consumer Psychology & Digital Ads",
      topic: "Society & Media",
      durationMin: 16,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1 — Marketing & Consumer Extracts",
          instructions: "You will hear people talking in four different media and shopping situations. For questions 1–4, choose the best answer (A, B, C or D).",
          script: [
            { qId: "b2-t5-q1", speaker: "Toby", voice: "male_us", text: "We added a flashing 'Only two left — offer expires in nine minutes!' banner right above checkout and basket clicks shot up overnight." },
            { qId: "b2-t5-q1", speaker: "Meghan", voice: "female_uk", text: "Oh, bravo—nothing says trustworthy brand like panicking shoppers into clicking before they double-check their size. Remind me how returns looked the week after?" },
            { qId: "b2-t5-q1", speaker: "Toby", voice: "male_us", text: "Fair point, return tickets did creep up a bit." },
            { qId: "b2-t5-q1", speaker: "Meghan", voice: "female_uk", text: "I'm shocked. Honestly, if we have to trick people into buying, the product copy isn't doing its job." },

            { qId: "b2-t5-q2", speaker: "Callum", voice: "male_au", text: "So you caved and bought those trail shoes after all! Was it that athlete's glossy reel that finally hooked you?" },
            { qId: "b2-t5-q2", speaker: "Aisha", voice: "female_uk", text: "Honestly, I watched it twice and still hesitated—those sponsored clips all blur together. What tipped the scales was spotting a ninety-day wear-test return policy buried on the product page." },
            { qId: "b2-t5-q2", speaker: "Callum", voice: "male_au", text: "Wait, even if you've jogged in mud?" },
            { qId: "b2-t5-q2", speaker: "Aisha", voice: "female_uk", text: "Apparently so! Taking the risk off my shoulders sealed it far faster than fancy editing." },

            { qId: "b2-t5-q3", speaker: "Nora", voice: "female_us", text: "Brands keep paying top dollar for pop-up video banners on news sites, yet our survey shows readers barely recall seeing them." },
            { qId: "b2-t5-q3", speaker: "Julian", voice: "male_uk", text: "Unsurprising, really. Once you've dodged ten flashing boxes before paragraph two, your brain learns to tune them out completely—it's defensive habit, not carelessness." },
            { qId: "b2-t5-q3", speaker: "Nora", voice: "female_us", text: "So piling on louder animations just deepens the blind spot." },
            { qId: "b2-t5-q3", speaker: "Julian", voice: "male_uk", text: "Precisely—the harder an ad shouts, the faster thumbs scroll straight past." },

            { qId: "b2-t5-q4", speaker: "Victor", voice: "male_au", text: "At least that editing app warned me clearly about the annual charge after the seven-day free trial." },
            { qId: "b2-t5-q4", speaker: "Denise", voice: "female_us", text: "Did it? Most apps we audited bury auto-renewal inside clause twelve and send zero reminder email before billing your card." },
            { qId: "b2-t5-q4", speaker: "Victor", voice: "male_au", text: "Actually, now you mention it, I only found out because my bank flagged a ninety-pound payment on Sunday." },
            { qId: "b2-t5-q4", speaker: "Denise", voice: "female_us", text: "Classic trap—they bank on inertia keeping people quiet." }
          ],
          questions: [
            {
              id: "b2-t5-q1",
              skill: "inference",
              prompt: "What is Meghan's tone toward the flashing countdown banner?",
              options: [
                "Relieved that checkout rates improved ahead of quarterly reviews",
                "Curious to test similar urgency timers on email newsletters",
                "Sarcastically critical of pressuring shoppers with deceptive cues",
                "Unsure whether returns rose because of sizing charts or postage fees"
              ],
              answer: 2,
              evidence: "Oh, bravo—nothing says trustworthy brand like panicking shoppers into clicking before they double-check their size.",
              whyWrong: {
                0: "Sai: câu 'Oh, bravo' là lời mỉa mai ngược nghĩa hoàn toàn, không phải thở phào vui mừng.",
                1: "Sai: cô ấy không hề muốn nhân rộng kiểu đồng hồ đếm ngược đó.",
                3: "Sai: cô ấy biết rõ việc giục khách bấm vội khiến lượng hoàn trả tăng lên ('I'm shocked' cũng là châm biếm)."
              },
              fixTip: "Nhận diện câu mỉa mai ('Oh, bravo—nothing says trustworthy like panicking...') để không đọc hiểu theo nghĩa đen.",
              vocabTags: ["countdown banner", "double-check", "creep up", "product copy"]
            },
            {
              id: "b2-t5-q2",
              skill: "distractor",
              prompt: "What actually convinced Aisha to buy the trail shoes?",
              options: [
                "A generous ninety-day trial policy allowing used returns",
                "An athlete's cinematic video clip shared on social media",
                "A twenty-percent discount code sent by Callum last week",
                "Strong mud-grip ratings posted by fellow runners"
              ],
              answer: 0,
              evidence: "What tipped the scales was spotting a ninety-day wear-test return policy buried on the product page.",
              whyWrong: {
                1: "Sai: video của vận động viên là thứ Callum đoán và Aisha nói nó không đủ thuyết phục cô ('still hesitated').",
                2: "Sai: không đề cập mã giảm giá 20% từ Callum.",
                3: "Sai: không nhắc đến bài đánh giá độ bám bùn của những người chạy khác."
              },
              fixTip: "Học thành ngữ 'tip the scales' (làm nghiêng cán cân, yếu tố quyết định cuối cùng) để chốt đúng nguyên nhân.",
              vocabTags: ["caved", "blur together", "tipped the scales", "sealed it"]
            },
            {
              id: "b2-t5-q3",
              skill: "paraphrase",
              prompt: "What does Julian say happens when readers 'learn to tune [pop-up ads] out completely'?",
              options: [
                "They install paid software that deletes advertising servers",
                "They file complaints demanding cleaner journalism sites",
                "They click ads accidentally while trying to close news tabs",
                "They mentally stop noticing them altogether as a defence habit"
              ],
              answer: 3,
              evidence: "your brain learns to tune them out completely—it's defensive habit, not carelessness.",
              whyWrong: {
                0: "Sai: không nhắc đến phần mềm chặn quảng cáo trả phí.",
                1: "Sai: không nói độc giả gửi đơn phàn nàn tòa soạn.",
                2: "Sai: hoàn toàn trái nghĩa với việc ngó lơ tự động trong tâm trí."
              },
              fixTip: "Cụm động từ 'tune out' nghĩa là lờ đi, ngừng chú ý đến (hình ảnh/âm thanh gây nhiễu xung quanh).",
              vocabTags: ["top dollar", "tune out", "blind spot", "scroll straight past"]
            },
            {
              id: "b2-t5-q4",
              skill: "negation",
              prompt: "What problem does Denise highlight about most free-trial apps?",
              options: [
                "They delete saved user projects if subscriptions lapse overnight",
                "They fail to send advance reminders before charging annual auto-renewals",
                "They charge a double fee for cancelling inside seven days",
                "They block banks from flagging unexpected weekend transactions"
              ],
              answer: 1,
              evidence: "Most apps we audited bury auto-renewal inside clause twelve and send zero reminder email before billing your card.",
              whyWrong: {
                0: "Sai: không đề cập việc xóa dự án đã lưu.",
                2: "Sai: không có phí phạt gấp đôi khi hủy trong 7 ngày.",
                3: "Sai: thực tế ngân hàng của Victor vẫn gửi cảnh báo giao dịch 90 bảng vào Chủ nhật."
              },
              fixTip: "Lắng nghe cụm phủ định 'zero reminder email' để đối chiếu với 'fail to send advance reminders'.",
              vocabTags: ["auto-renewal", "flagged", "bank on", "inertia"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2 — Consumer Psychology Lecture",
          instructions: "You will hear behavioural psychologist Dr. Nolan Pierce lecturing students on how digital ads influence purchasing habits. For questions 5–8, complete the sentences with a word or short phrase.",
          formTitle: "Digital Persuasion & Memory — Lecture Notes",
          script: [
            { qId: "b2-t5-q5", speaker: "Dr. Nolan Pierce", voice: "male_uk", text: "Marketers often repeat the old myth that people notice every banner for five seconds. Eye-tracking trials in our lab show shoppers actually drop focus away from sidebar ads after barely zero point seven seconds—barely a blink." },
            { qId: "b2-t5-q6", speaker: "Dr. Nolan Pierce", voice: "male_uk", text: "To measure whether repeated prompts truly change habits, we followed nine hundred participants across a full month—far larger than the sixty-person student polls usually cited in agency decks." },
            { qId: "b2-t5-q7", speaker: "Dr. Nolan Pierce", voice: "male_uk", text: "When a button warns that stock is dwindling, buyers stop weighing actual utility. Psychologists label this shortcut scarcity bias: items suddenly feel twice as valuable simply because access looks limited." },
            { qId: "b2-t5-q8", speaker: "Dr. Nolan Pierce", voice: "male_uk", text: "Even informed adults rush past consent pop-ups. In post-session interviews, fewer than one in ten respondents could recall altering their privacy settings before tapping 'Accept All'." }
          ],
          questions: [
            {
              id: "b2-t5-q5",
              skill: "detail_num",
              prompt: "Lab eye-tracking shows shoppers shift attention off sidebar ads after only ______.",
              answer: "0.7 seconds",
              accept: ["0.7 seconds", "0.7 sec", "zero point seven seconds", "0.7 s"],
              hint: "Khoảng thời gian ngắn dưới 1 giây trong kết quả đo mắt (không phải lầm tưởng 5 giây).",
              evidence: "shoppers actually drop focus away from sidebar ads after barely zero point seven seconds",
              whyWrong: "Dễ ghi nhầm '5 seconds' là câu chuyện truyền miệng cũ ('old myth') bị bác bỏ ở ngay câu trước.",
              fixTip: "Nghe chuẩn số thập phân 'zero point seven' ngay sau từ 'actually' để tránh bẫy 'five seconds'.",
              vocabTags: ["eye-tracking", "sidebar ads", "barely a blink"]
            },
            {
              id: "b2-t5-q6",
              skill: "detail_num",
              prompt: "Dr. Pierce's habit study tracked ______ over an entire month.",
              answer: "900 participants",
              accept: ["900 participants", "nine hundred participants", "900 people", "900"],
              hint: "Cỡ mẫu lớn thực tế của nghiên cứu (không phải khảo sát nhỏ 60 sinh viên).",
              evidence: "we followed nine hundred participants across a full month",
              whyWrong: "Dễ ghi nhầm 'sixty' hoặc '60' — đó chỉ là các thăm dò nhỏ ở slide của công ty quảng cáo.",
              fixTip: "Khớp động từ 'followed' với 'tracked' và điền cả số lượng lẫn danh từ '900 participants'.",
              vocabTags: ["repeated prompts", "agency decks", "cited"]
            },
            {
              id: "b2-t5-q7",
              skill: "paraphrase",
              prompt: "The mental shortcut that makes limited products seem more desirable is called ______.",
              answer: "scarcity bias",
              accept: ["scarcity bias"],
              hint: "Thuật ngữ tâm lý học mô tả hiệu ứng thấy hàng khan hiếm là muốn mua ngay.",
              evidence: "Psychologists label this shortcut scarcity bias: items suddenly feel twice as valuable simply because access looks limited.",
              whyWrong: "Dễ viết thừa 'dwindling stock' hoặc sai chính tả từ khó 'scarcity'.",
              fixTip: "Bắt cụm định nghĩa 'Psychologists label this shortcut...' và luyện chính tả từ 'scarcity' (s-c-a-r-c-i-t-y).",
              vocabTags: ["dwindling", "utility", "scarcity bias"]
            },
            {
              id: "b2-t5-q8",
              skill: "negation",
              prompt: "Most respondents admitted they rarely adjusted their ______ before clicking 'Accept All'.",
              answer: "privacy settings",
              accept: ["privacy settings", "privacy setting"],
              hint: "Mục tùy chỉnh bảo mật cá nhân thường bị bỏ qua trên cửa sổ đồng ý.",
              evidence: "fewer than one in ten respondents could recall altering their privacy settings before tapping 'Accept All'.",
              whyWrong: "Dễ nhầm sang 'consent pop-ups' ở câu trước, trong khi danh từ theo sau động từ 'altering' là 'privacy settings'.",
              fixTip: "Phủ định ẩn 'fewer than one in ten' khớp nghĩa với 'most... rarely adjusted' để bắt đúng danh từ cần điền.",
              vocabTags: ["consent pop-ups", "recall altering", "privacy settings"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3 — Retail Psychologist Interview",
          instructions: "You will hear an interview with retail psychologist Dr. Mei-Ling Zhou hosted by Gareth Bell. For questions 9–12, choose the best answer (A, B, C or D).",
          script: [
            { qId: "b2-t5-q9", speaker: "Gareth Bell", voice: "male_uk", text: "Mei-Ling, shoppers constantly insist they want endless choice—yet your data keeps showing the opposite. What's really going on?" },
            { qId: "b2-t5-q9", speaker: "Dr. Mei-Ling Zhou", voice: "female_au", text: "It's the classic paradox of choice overload. In theory, forty flavours of jam or thirty headphones sound empowering. In practice, comparing dozens of tiny specs drains mental energy and breeds fear of picking a dud, so far more browsers close the tab empty-handed." },

            { qId: "b2-t5-q10", speaker: "Gareth Bell", voice: "male_uk", text: "When your team tested tweaks on a skincare checkout page, did bigger flash discounts finally boost sales?" },
            { qId: "b2-t5-q10", speaker: "Dr. Mei-Ling Zhou", voice: "female_au", text: "Not really—extra markdowns actually triggered suspicion about quality, and pulsing banners irritated returning customers. What lifted completed orders almost straight away was stripping the shelf back to three clearly contrasted bundles: starter, everyday and refill." },

            { qId: "b2-t5-q11", speaker: "Gareth Bell", voice: "male_uk", text: "Meanwhile, marketing budgets are shifting rapidly from household celebrities toward tiny niche creators. Why are micro-influencers punching above their weight?" },
            { qId: "b2-t5-q11", speaker: "Dr. Mei-Ling Zhou", voice: "female_au", text: "Relatability beats reach every single time these days. People immediately brace for a sales pitch when a mega-star holds up a blender they'd never use, whereas a keen baker with eight thousand followers replying personally to oven questions feels far more like a trusted neighbour." },

            { qId: "b2-t5-q12", speaker: "Gareth Bell", voice: "male_uk", text: "Lawmakers are drafting tougher rules on hidden sponsorships and fake urgency timers. Do you expect those laws to overhaul online shopping habits quickly?" },
            { qId: "b2-t5-q12", speaker: "Dr. Mei-Ling Zhou", voice: "female_au", text: "I wouldn't hold my breath for an overnight transformation. Legislation trims the worst tricks around the edges, which is welcome, yet marketers evolve twice as fast as statutes—lasting protection still hinges on shoppers recognising nudges the moment they crop up." }
          ],
          questions: [
            {
              id: "b2-t5-q9",
              skill: "main_idea",
              prompt: "What is Dr. Zhou's central explanation of 'choice overload'?",
              options: [
                "Shoppers intentionally boycott sites that display fewer than thirty items",
                "Too many options exhaust buyers and increase the chance they abandon purchases",
                "Comparing specs carefully guarantees consumers never buy defective goods",
                "Online stores invented choice overload solely to justify premium shipping"
              ],
              answer: 1,
              evidence: "comparing dozens of tiny specs drains mental energy and breeds fear of picking a dud, so far more browsers close the tab empty-handed.",
              whyWrong: {
                0: "Sai: ngược lại, quá nhiều lựa chọn mới làm khách rời đi, chứ không phải ít lựa chọn.",
                2: "Sai: so sánh quá nhiều chi tiết gây mệt mỏi và sợ chọn sai ('picking a dud'), không bảo đảm mua đúng hàng tốt.",
                3: "Sai: không liên quan đến lý do biện minh phí giao hàng cao."
              },
              fixTip: "Chú ý chuỗi nhân–quả 'drains mental energy... breeds fear... close the tab empty-handed' để nắm ý chính.",
              vocabTags: ["choice overload", "picking a dud", "empty-handed", "empowering"]
            },
            {
              id: "b2-t5-q10",
              skill: "distractor",
              prompt: "Which change actually increased completed orders in the skincare checkout test?",
              options: [
                "Simplifying choices down to three clearly distinct product bundles",
                "Launching deeper flash discounts across every product line",
                "Adding animated urgency banners above returning customers' carts",
                "Hiding ingredient lists behind expandable summary tabs"
              ],
              answer: 0,
              evidence: "What lifted completed orders almost straight away was stripping the shelf back to three clearly contrasted bundles: starter, everyday and refill.",
              whyWrong: {
                1: "Sai: giảm giá mạnh hơn thậm chí gây nghi ngờ về chất lượng ('triggered suspicion about quality').",
                2: "Sai: banner nhấp nháy gây khó chịu cho khách cũ ('irritated returning customers').",
                3: "Sai: không nhắc đến việc ẩn bảng thành phần trong thẻ mở rộng."
              },
              fixTip: "Dùng cấu trúc 'What lifted completed orders... was...' để chốt đúng biện pháp thực sự hiệu quả.",
              vocabTags: ["markdowns", "triggered suspicion", "stripping back", "bundles"]
            },
            {
              id: "b2-t5-q11",
              skill: "main_idea",
              prompt: "According to Dr. Zhou, why do micro-influencers often outperform mega-celebrities?",
              options: [
                "They charge lower legal fees for international television broadcasts",
                "They publish scripted reviews verified by consumer-protection boards",
                "Their genuine, niche interactions feel more trustworthy to audiences",
                "Their followers rarely read comment threads before ordering products"
              ],
              answer: 2,
              evidence: "a keen baker with eight thousand followers replying personally to oven questions feels far more like a trusted neighbour.",
              whyWrong: {
                0: "Sai: không nhắc đến chi phí pháp lý hay phát sóng truyền hình quốc tế.",
                1: "Sai: trái ngược với việc đáng tin nhờ tự nhiên, không hề nói kịch bản được cơ quan bảo vệ người tiêu dùng duyệt.",
                3: "Sai: chính việc tương tác và trả lời bình luận trực tiếp mới tạo nên độ tin cậy."
              },
              fixTip: "Bắt câu mở đầu ngắn gọn 'Relatability beats reach every single time' để gom trọn ý chính của cả lượt lời.",
              vocabTags: ["punching above their weight", "relatability", "brace for", "sales pitch"]
            },
            {
              id: "b2-t5-q12",
              skill: "inference",
              prompt: "What is Dr. Zhou's view on the proposed advertising regulations?",
              options: [
                "Dismissive, insisting laws will actually make deceptive ads worse",
                "Confident that fake urgency timers will vanish within six months",
                "Critical of lawmakers for neglecting offline newspaper flyers",
                "Realistically cautious, expecting modest gains unless consumers stay alert"
              ],
              answer: 3,
              evidence: "Legislation trims the worst tricks around the edges, which is welcome, yet marketers evolve twice as fast as statutes—lasting protection still hinges on shoppers recognising nudges",
              whyWrong: {
                0: "Sai: bà vẫn đánh giá luật là đáng hoan nghênh ('which is welcome'), không hề gạt bỏ.",
                1: "Sai: cụm 'wouldn't hold my breath' cho thấy bà không tin thay đổi sẽ diễn ra tức thời.",
                2: "Sai: không đề cập tờ rơi báo giấy ngoại tuyến."
              },
              fixTip: "Học thành ngữ 'wouldn't hold my breath' (đừng quá mong chờ nhanh) và 'around the edges' (một phần nhỏ bên rìa) để suy thái độ chuẩn.",
              vocabTags: ["hold my breath", "around the edges", "hinges on", "crop up"]
            }
          ]
        }
      ]
    }
  ];
})();

/*
 * CEFR Listening C2 Proficiency (CPE) — 5 Original Cambridge-Format Tests (60 Questions)
 * 100% original academic dialogues, lectures, and scholarly roundtables.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.C2 = [
    // =========================================================================
    // TEST 1: Epistemic Humility in Scientific Consensus
    // =========================================================================
    {
      id: "c2-t1",
      level: "C2",
      index: 1,
      free: true,
      title: "Epistemic Humility in Scientific Consensus",
      topic: "Philosophy of Science",
      durationMin: 16,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Extracts",
          instructions: "You will hear four short extracts on scientific consensus and evidence. For questions 1–4, choose the answer (A, B, C or D) which fits best according to what you hear.",
          script: [
            {
              qId: "c2-t1-q1",
              speaker: "Dr. Eleanor Finch",
              voice: "female_uk",
              text: "Everyone loves blaming rogue authors for breathlessly overconfident abstracts, as though the odd reckless lab were corrupting an otherwise spotless ledger. Yet when I sat on three editorial boards, the manuscripts that breezed past triage were invariably the ones pruned of inconvenient caveats."
            },
            {
              qId: "c2-t1-q1",
              speaker: "Prof. David Kowalski",
              voice: "male_us",
              text: "So the fault lines are structural rather than moral? Reviewers don't set out to reward bravado, they simply confuse tidy prose with watertight proof."
            },
            {
              qId: "c2-t1-q1",
              speaker: "Dr. Eleanor Finch",
              voice: "female_uk",
              text: "Precisely. Nobody drafts a memo ordering researchers to exaggerate; we merely maintain an unspoken appetite for tidy narratives, and ambitious postdocs are hardly slow to oblige."
            },
            {
              qId: "c2-t1-q2",
              speaker: "Hannah O'Shea",
              voice: "female_au",
              text: "When your team narrowed the attribution range in Tuesday's bulletin, half the morning papers still trumpeted a ninety-per-cent certainty. Do you put that down to basic innumeracy in the wider public?"
            },
            {
              qId: "c2-t1-q2",
              speaker: "Dr. Tariq Al-Mansoor",
              voice: "male_uk",
              text: "I used to harbour that rather patronising theory myself—until I read the university press office's draft release side by side with our technical annex. Our own table gave seventy-two per cent with a broad uncertainty floor, yet the summary paragraph boiled it away into a crisp slogan. Lay readers can tolerate nuance surprisingly well if nobody strips it out before breakfast."
            },
            {
              qId: "c2-t1-q2",
              speaker: "Hannah O'Shea",
              voice: "female_au",
              text: "So the distortion began remarkably close to home."
            },
            {
              qId: "c2-t1-q3",
              speaker: "Claire Beauregard",
              voice: "female_us",
              text: "I worried that displaying nineteenth-century instruments tied to discarded theories might come across as smug—modern science patting itself on the back for outgrowing its ancestors."
            },
            {
              qId: "c2-t1-q3",
              speaker: "Dr. Alistair Penn",
              voice: "male_uk",
              text: "If anything, visitors leave rather less reassured than they arrived. Nothing punctures the textbook myth of smooth, unbroken progress quite like brass apparatus built with consummate precision to measure something that turned out not to exist."
            },
            {
              qId: "c2-t1-q3",
              speaker: "Claire Beauregard",
              voice: "female_us",
              text: "Which makes it all the odder that critics accused us of eroding public trust by leaving the dead ends in plain sight."
            },
            {
              qId: "c2-t1-q4",
              speaker: "Liam Pritchard",
              voice: "male_au",
              text: "Let's untangle the headline numbers from your reproducibility audit, because several commentators conflated them. You began with one hundred and forty high-citation papers, didn't you?"
            },
            {
              qId: "c2-t1-q4",
              speaker: "Dr. Naomi Takahashi",
              voice: "female_us",
              text: "Correct—one hundred and forty were nominated initially. Of those, one hundred and twelve cleared our documentation check, though budget limits meant only sixty-four entered full blind replication. In the end, thirty-eight reproduced the direction and magnitude inside the original confidence band."
            },
            {
              qId: "c2-t1-q4",
              speaker: "Liam Pritchard",
              voice: "male_au",
              text: "Wait—so thirty-eight out of sixty-four actually tested, not out of the full one hundred and forty. That's a rather more sober proportion than the viral graphic implied."
            }
          ],
          questions: [
            {
              id: "c2-t1-q1",
              prompt: "What does Dr. Finch imply about the prevalence of overstated abstracts in academic journals?",
              options: [
                "It stems chiefly from deliberate misconduct among early-career scientists.",
                "It persists because editorial guidelines explicitly forbid lengthy methodological caveats.",
                "It is quietly sustained by a collective institutional preference for clean storylines.",
                "It has worsened since senior academics stopped sitting on editorial boards."
              ],
              answer: 2,
              evidence: "we merely maintain an unspoken appetite for tidy narratives, and ambitious postdocs are hardly slow to oblige.",
              skill: "inference",
              whyWrong: {
                "0": "Dr. Finch bác bỏ cách đổ lỗi cho 'rogue authors' cố tình gian lận; bà cho rằng lỗi mang tính hệ thống chứ không phải đạo đức cá nhân.",
                "1": "Bà khẳng định 'nobody drafts a memo' bắt phóng đại; không hề có quy định chính thức nào cấm nêu giới hạn nghiên cứu.",
                "3": "Không có chi tiết nào nói việc thiếu học giả kỳ cựu khiến tình trạng tệ hơn; chính bà từng ngồi ba hội đồng biên tập."
              },
              fixTip: "Ở C2, nghe kỹ cấu trúc phủ nhận nhẹ ('Nobody drafts a memo... we merely maintain...') và hàm ý mỉa mai ('hardly slow to oblige') để bắt đúng thái độ phê phán cơ chế.",
              vocabTags: ["unspoken appetite", "tidy narratives", "structural fault lines", "caveats"]
            },
            {
              id: "c2-t1-q2",
              prompt: "To what does Dr. Al-Mansoor ultimately attribute the distorted media coverage of his team's report?",
              options: [
                "Internal simplification of findings before the draft reached journalists.",
                "The public's inability to grasp probabilistic uncertainty bands.",
                "A deliberate refusal by papers to publish technical annexes.",
                "An arithmetic error introduced into the Tuesday bulletin."
              ],
              answer: 0,
              evidence: "the university press office's draft release side by side with our technical annex. Our own table gave seventy-two per cent with a broad uncertainty floor, yet the summary paragraph boiled it away into a crisp slogan.",
              skill: "distractor",
              whyWrong: {
                "1": "Ông từng giữ giả thuyết này ('I used to harbour that rather patronising theory') nhưng đã từ bỏ và khẳng định độc giả phổ thông chịu được sắc thái.",
                "2": "Bài nói không đề cập báo chí cố tình từ chối đọc phụ lục; sự đơn giản hóa xảy ra từ thông cáo của trường.",
                "3": "Bảng số liệu kỹ thuật vẫn ghi rõ 72% kèm biên độ; lỗi không nằm ở phép tính sai trong bảng."
              },
              fixTip: "Khi người nói dùng 'I used to... until...', phương án đầu tiên chỉ là bẫy đổi ý. Hãy chờ vế sau 'until' để chốt nguyên nhân thật.",
              vocabTags: ["patronising theory", "uncertainty floor", "boiled it away", "nuance"]
            },
            {
              id: "c2-t1-q3",
              prompt: "What does Dr. Penn say about the actual effect of the exhibition on visitors?",
              options: [
                "It confirms that current science relies on wholly infallible methods.",
                "It leaves audiences indifferent to historical measurement techniques.",
                "It persuades critics that failed apparatus belongs outside museums.",
                "It erodes belief that scientific knowledge advances strictly linearly."
              ],
              answer: 3,
              evidence: "Nothing punctures the textbook myth of smooth, unbroken progress quite like brass apparatus built with consummate precision to measure something that turned out not to exist.",
              skill: "negation",
              whyWrong: {
                "0": "Ngược nghĩa hoàn toàn: khách tham quan rời đi với cảm giác ít yên tâm hơn ('rather less reassured'), không phải tin vào sự bất khả sai.",
                "1": "Bài nghe không nói khách thờ ơ; ngược lại họ bị tác động mạnh bởi các dụng cụ tinh xảo đo thứ không tồn tại.",
                "2": "Chính Claire nói thật kỳ lạ khi giới phê bình cáo buộc họ làm suy giảm niềm tin; không phải triển lãm thuyết phục giới phê bình."
              },
              fixTip: "Chú ý phủ định ẩn như 'rather less reassured' và 'Nothing punctures... quite like...'—chúng diễn đạt sự bác bỏ sắc bén hơn từ 'not' trực tiếp.",
              vocabTags: ["punctures the myth", "unbroken progress", "consummate precision", "less reassured"]
            },
            {
              id: "c2-t1-q4",
              prompt: "Which figure represents the number of studies that successfully replicated the original result within the expected margin?",
              options: [
                "One hundred and twelve",
                "Thirty-eight",
                "Sixty-four",
                "One hundred and forty"
              ],
              answer: 1,
              evidence: "In the end, thirty-eight reproduced the direction and magnitude inside the original confidence band.",
              skill: "detail_num",
              whyWrong: {
                "0": "112 là số nghiên cứu vượt qua bước kiểm tra tài liệu (documentation check), chưa phải số tái lập thành công.",
                "2": "64 là số nghiên cứu thực sự bước vào quá trình tái lập mù do giới hạn ngân sách, không phải số thành công.",
                "3": "140 là tổng số bài báo trích dẫn cao được đề cử ban đầu."
              },
              fixTip: "Với bài liệt kê phễu số liệu (140 → 112 → 64 → 38), ghi nhanh từng mốc cùng động từ đi kèm (nominated / cleared / entered / reproduced).",
              vocabTags: ["reproducibility", "blind replication", "confidence band", "magnitude"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Lecture Sentence Completion",
          instructions: "You will hear a lecture by Professor Margaret Halstead on epistemic humility in scientific practice. For questions 5–8, complete the sentences with a word or short phrase from the recording.",
          formTitle: "The Architecture of Provisional Knowledge — Lecture Notes",
          script: [
            {
              qId: "c2-t1-q5",
              speaker: "Prof. Margaret Halstead",
              voice: "female_uk",
              text: "Good evening. If you remember only one phrase from this lecture, let it be calibrated scepticism—not blanket distrust of empirical work, nor wide-eyed deference to the loudest authority on the panel, but a disciplined matching of our confidence to the weight of the evidence."
            },
            {
              qId: "c2-t1-q6",
              speaker: "Prof. Margaret Halstead",
              voice: "female_uk",
              text: "When historians audited three centuries of Royal Society correspondence, they expected the decisive shift toward formal uncertainty reporting to coincide with the nineteenth century. In reality, after wading through drafts from 1951 and 1966, they traced the first systematic standard to 1974, when editors finally required error bars beside every headline estimate."
            },
            {
              qId: "c2-t1-q7",
              speaker: "Prof. Margaret Halstead",
              voice: "female_uk",
              text: "Of course, publishing standards mean little if the incentive structure quietly punishes candour. Too many prestigious journals still treat carefully executed null findings as editorial deadweight, relegating them to obscure repositories where doctoral students rarely look."
            },
            {
              qId: "c2-t1-q8",
              speaker: "Prof. Margaret Halstead",
              voice: "female_uk",
              text: "Let me close with a necessary boundary, because humility is routinely hijacked by bad-faith commentators. Admitting that our models are provisional must never degenerate into lazy relativism, as though every half-baked conjecture deserves equal billing alongside hard-won consensus."
            }
          ],
          questions: [
            {
              id: "c2-t1-q5",
              prompt: "Prof. Halstead proposes replacing both blind deference and sweeping distrust with a mindset called ______.",
              answer: "calibrated scepticism",
              accept: ["calibrated scepticism", "calibrated skepticism"],
              hint: "2 words — an adjective + noun expressing balanced doubt",
              evidence: "If you remember only one phrase from this lecture, let it be calibrated scepticism",
              skill: "main_idea",
              whyWrong: "Dễ điền sai thành 'blanket distrust' hoặc 'empirical work' nếu không bám cấu trúc nhấn mạnh luận điểm chính 'If you remember only one phrase...'.",
              fixTip: "Khi giảng viên mở đầu bằng 'If you remember only one phrase...', chắc chắn đó là thuật ngữ trung tâm của cả bài giảng.",
              vocabTags: ["calibrated scepticism", "blanket distrust", "deference", "provisional"]
            },
            {
              id: "c2-t1-q6",
              prompt: "Archive research placed the first systematic editorial requirement for error bars in the year ______.",
              answer: "1974",
              accept: ["1974", "nineteen seventy-four"],
              hint: "A four-digit year",
              evidence: "they traced the first systematic standard to 1974, when editors finally required error bars beside every headline estimate.",
              skill: "detail_num",
              whyWrong: "Rất dễ ghi nhầm hai năm nhiễu đứng ngay trước đó là 1951 hoặc 1966 vì cùng nằm trong một câu dài.",
              fixTip: "Ghi toàn bộ năm nghe được ra nháp và khoanh vào năm gắn trực tiếp với mệnh đề 'first systematic standard'.",
              vocabTags: ["correspondence", "uncertainty reporting", "error bars", "audit"]
            },
            {
              id: "c2-t1-q7",
              prompt: "According to Prof. Halstead, leading publications often dismiss rigorous negative results as ______.",
              answer: "editorial deadweight",
              accept: ["editorial deadweight", "editorial dead weight"],
              hint: "2 words — a metaphor for burdensome, unwanted content",
              evidence: "Too many prestigious journals still treat carefully executed null findings as editorial deadweight",
              skill: "paraphrase",
              whyWrong: "Đề đã paraphrase 'rigorous negative results' thành 'carefully executed null findings'; nếu không nhận ra cặp đồng nghĩa sẽ bỏ lỡ cụm đứng sau 'as'.",
              fixTip: "Chuyển hóa trước cụm trong đề ('leading publications' = 'prestigious journals', 'negative results' = 'null findings') để đón đúng đáp án.",
              vocabTags: ["null findings", "editorial deadweight", "relegating", "candour"]
            },
            {
              id: "c2-t1-q8",
              prompt: "She warns that acknowledging science's provisional nature should never slide into ______.",
              answer: "lazy relativism",
              accept: ["lazy relativism"],
              hint: "2 words — an attitude treating all claims as equally valid",
              evidence: "Admitting that our models are provisional must never degenerate into lazy relativism",
              skill: "negation",
              whyWrong: "Cẩn thận nhầm sang cụm 'half-baked conjecture' hoặc quên giới hạn phủ định 'must never degenerate into' nên ghi nhầm ý ngược.",
              fixTip: "Bắt các động từ mang nghĩa trượt dốc tiêu cực kèm phủ định ('must never degenerate into' ≈ 'should never slide into').",
              vocabTags: ["degenerate into", "lazy relativism", "equal billing", "half-baked"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Scholarly Roundtable",
          instructions: "You will hear a roundtable discussion between Dr. Beatrice Thorne, Professor Arthur Lindholm and Dr. Priya Subramanian on scientific consensus and public policy. For questions 9–12, choose the answer (A, B, C or D) which fits best according to what you hear.",
          script: [
            {
              qId: "c2-t1-q9",
              speaker: "Dr. Beatrice Thorne",
              voice: "female_uk",
              text: "Arthur, your recent essay stirred up considerable indignation by arguing that consensus panels occasionally flatten the very disagreement that keeps inquiry honest. What drove that critique?"
            },
            {
              qId: "c2-t1-q9",
              speaker: "Prof. Arthur Lindholm",
              voice: "male_us",
              text: "Let me be clear: I'm not campaigning to dismantle expert assessments, far from it. My concern is simply that when panels smooth over legitimate methodological disputes to project a single voice, they hand ammunition to sceptics the moment a revision becomes unavoidable. Consensus ought to describe an evolving convergence of evidence, not a truce imposed to spare committees embarrassment."
            },
            {
              qId: "c2-t1-q10",
              speaker: "Dr. Beatrice Thorne",
              voice: "female_uk",
              text: "Priya, you've advised health ministries across two continents. Do ministers actually want scientists to display those fault lines?"
            },
            {
              qId: "c2-t1-q10",
              speaker: "Dr. Priya Subramanian",
              voice: "female_au",
              text: "In private briefings, yes—desperately so, because a policy resting on fragile assumptions needs contingency triggers. Out on the podium, though, voters are routinely sold a caricature of science as an oracle that issues timeless decrees, so any mid-course update gets branded as a humiliating U-turn."
            },
            {
              qId: "c2-t1-q11",
              speaker: "Prof. Arthur Lindholm",
              voice: "male_us",
              text: "That's exactly what happened with last year's advisory report. Initially we drafted a minority-dissent annex precisely to document two competing forecasts. Everyone blamed the legal advisers for killing it—and frankly they did raise tedious wording objections—but what actually sank the annex was the chair's dread that hostile commentators would clip a single dissenting paragraph out of context."
            },
            {
              qId: "c2-t1-q11",
              speaker: "Dr. Priya Subramanian",
              voice: "female_au",
              text: "A textbook case of self-censorship disguised as prudence."
            },
            {
              qId: "c2-t1-q12",
              speaker: "Dr. Beatrice Thorne",
              voice: "female_uk",
              text: "Still, isn't there a risk that candour simply feeds delay? Some politicians treat any margin of error as an engraved invitation to kick the can down the road."
            },
            {
              qId: "c2-t1-q12",
              speaker: "Prof. Arthur Lindholm",
              voice: "male_us",
              text: "Oh, they'll seize on ambiguity whenever it suits them—or invent some if none exists. Yet pretending certainty is higher than it is merely swaps one cynicism for another."
            },
            {
              qId: "c2-t1-q12",
              speaker: "Dr. Priya Subramanian",
              voice: "female_au",
              text: "Agreed. Inaction masquerading as scientific caution is a political choice, and dressing our reports up in artificial certainty won't stop opportunists from making it."
            }
          ],
          questions: [
            {
              id: "c2-t1-q9",
              prompt: "What is Prof. Lindholm's central contention about scientific consensus panels?",
              options: [
                "They should be replaced by independent citizen juries for impartiality.",
                "They lose credibility by suppressing genuine debate for unity's sake.",
                "They rarely reach consensus because competing methods are incompatible.",
                "They ought to suspend assessments until every last caveat is resolved."
              ],
              answer: 1,
              evidence: "when panels smooth over legitimate methodological disputes to project a single voice, they hand ammunition to sceptics the moment a revision becomes unavoidable.",
              skill: "main_idea",
              whyWrong: {
                "0": "Ông không đề xuất bỏ hội đồng chuyên gia hay thay bằng bồi thẩm đoàn công dân; ông mở đầu bằng 'far from it'.",
                "2": "Ông định nghĩa đồng thuận là sự hội tụ đang tiến triển của bằng chứng, không bảo phương pháp luận không thể dung hòa.",
                "3": "Ông phản đối việc đóng băng báo cáo để chờ hoàn hảo tuyệt đối."
              },
              fixTip: "Tách phần rào trước ('I'm not campaigning to...') khỏi luận điểm cốt lõi ở câu chốt có cấu trúc 'ought to... not...'.",
              vocabTags: ["flatten disagreement", "single voice", "evolving convergence", "truce"]
            },
            {
              id: "c2-t1-q10",
              prompt: "How does Dr. Subramanian describe the way science is commonly portrayed to voters?",
              options: [
                "As an opaque lobby serving pharmaceutical and ministerial interests.",
                "As an overly cautious field reluctant to take decisive policy steps.",
                "As a fragile set of assumptions reliant on public approval.",
                "As an infallible oracle issuing timeless, unrevised decrees."
              ],
              answer: 3,
              evidence: "voters are routinely sold a caricature of science as an oracle that issues timeless decrees, so any mid-course update gets branded as a humiliating U-turn.",
              skill: "paraphrase",
              whyWrong: {
                "0": "Bà không miêu tả khoa học như nhóm vận động hành lang bí mật.",
                "1": "Nhận định này ngược với hình ảnh 'nhà tiên tri đưa phán quyết vĩnh cửu'.",
                "2": "'Fragile assumptions' là điều bộ trưởng muốn thấy trong họp kín, không phải hình ảnh bán cho cử tri ngoài bục phát biểu."
              },
              fixTip: "Giải mã ẩn dụ: 'oracle that issues timeless decrees' tương đương 'infallible source of permanent truths'.",
              vocabTags: ["oracle", "timeless decrees", "caricature", "U-turn"]
            },
            {
              id: "c2-t1-q11",
              prompt: "What ultimately caused the committee to abandon the minority-dissent annex?",
              options: [
                "Persistent objections from legal advisers over imprecise drafting.",
                "A failure by authors to reconcile two competing forecasts.",
                "The chair's fear that hostile critics would quote dissent out of context.",
                "Quiet pressure from ministries to trim the report's overall length."
              ],
              answer: 2,
              evidence: "what actually sank the annex was the chair's dread that hostile commentators would clip a single dissenting paragraph out of context.",
              skill: "distractor",
              whyWrong: {
                "0": "Cố vấn pháp lý có phản đối câu chữ ('tedious wording objections'), nhưng đó chỉ là cái cớ mọi người đổ lỗi chứ không phải lý do quyết định.",
                "1": "Phụ lục vốn sinh ra để ghi nhận hai dự báo cạnh tranh; bất đồng không phải nguyên nhân khiến nó bị hủy.",
                "3": "Không có chi tiết nào nói bộ y tế ép rút ngắn báo cáo."
              },
              fixTip: "Nghe cấu trúc chẻ 'what actually sank... was...' để tách nguyên nhân thật khỏi lời đổ lỗi phụ ngay trước đó.",
              vocabTags: ["minority-dissent annex", "out of context", "self-censorship", "prudence"]
            },
            {
              id: "c2-t1-q12",
              prompt: "What shared view do Prof. Lindholm and Dr. Subramanian express regarding politicians who delay action?",
              options: [
                "Artificial certainty cannot deter politically motivated delay by opportunists.",
                "Scientists bear sole responsibility for handing ministers excuses to stall.",
                "Publishing error bars encourages opportunists toward good-faith debate.",
                "Public patience rewards governments that wait for absolute certainty."
              ],
              answer: 0,
              evidence: "Inaction masquerading as scientific caution is a political choice, and dressing our reports up in artificial certainty won't stop opportunists from making it.",
              skill: "inference",
              whyWrong: {
                "1": "Cả hai đều cho rằng kẻ cơ hội tự lợi dụng hoặc bịa ra sự mơ hồ; không đổ toàn bộ lỗi cho giới khoa học.",
                "2": "Cụm 'good-faith debate' ngược hẳn sắc thái mỉa mai về 'opportunists' và 'seize on ambiguity'.",
                "3": "Cả hai hoàn toàn không ca ngợi chiến thuật chờ độ bất định bằng không."
              },
              fixTip: "Tìm điểm giao nhau của hai người nói: một người nói 'merely swaps one cynicism for another', người kia nói 'won't stop opportunists'.",
              vocabTags: ["masquerading as", "artificial certainty", "opportunists", "kick the can"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 2: Linguistic Relativity & Endangered Dialects
    // =========================================================================
    {
      id: "c2-t2",
      level: "C2",
      index: 2,
      free: true,
      title: "Linguistic Relativity & Endangered Dialects",
      topic: "Linguistics & Culture",
      durationMin: 17,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Extracts",
          instructions: "You will hear four short extracts on language loss and linguistic relativity. For questions 1–4, choose the answer (A, B, C or D) which fits best according to what you hear.",
          script: [
            {
              qId: "c2-t2-q1",
              speaker: "Dr. Owen Pritchard",
              voice: "male_uk",
              text: "When we subtitled the shepherd's monologue, translating his uphill and downhill pronouns as simple 'left' and 'right' felt neat—until you realised those terms anchor every memory to the slope of the mountain itself."
            },
            {
              qId: "c2-t2-q1",
              speaker: "Maya Lin",
              voice: "female_us",
              text: "So a tidier subtitle actually erases the very geography embedded in the speaker's syntax?"
            },
            {
              qId: "c2-t2-q1",
              speaker: "Dr. Owen Pritchard",
              voice: "male_uk",
              text: "Exactly. Domesticating the phrasing makes the scene smoother for outsiders, yet flattens the spatial compass the dialect has quietly encoded for centuries."
            },
            {
              qId: "c2-t2-q2",
              speaker: "Prof. Fiona McAllister",
              voice: "female_au",
              text: "Local councillors love pointing to the revival of liturgical hymns as proof that the parish dialect is bouncing back."
            },
            {
              qId: "c2-t2-q2",
              speaker: "Dr. Kenji Watanabe",
              voice: "male_us",
              text: "Ceremonial recital isn't nothing, I suppose, but it's scarcely what anyone would call living fluency. A language survives when teenagers bicker in it over bus fares, not when it's dusted off twice a year for choir practice."
            },
            {
              qId: "c2-t2-q2",
              speaker: "Prof. Fiona McAllister",
              voice: "female_au",
              text: "Precisely—treating reverence as vitality is a comforting illusion."
            },
            {
              qId: "c2-t2-q3",
              speaker: "Dr. Helena Novak",
              voice: "female_uk",
              text: "Your start-up's pitch promised 'lossless preservation' of dying idioms by training a large model on our field transcripts."
            },
            {
              qId: "c2-t2-q3",
              speaker: "Samir Patel",
              voice: "male_au",
              text: "Well, think of it as an interactive museum—anyone anywhere can generate new dialogues in the dialect within seconds."
            },
            {
              qId: "c2-t2-q3",
              speaker: "Dr. Helena Novak",
              voice: "female_uk",
              text: "How thrilling—we'll have an impeccably fluent machine swapping jokes with nobody left to catch the unspoken shrug behind them."
            },
            {
              qId: "c2-t2-q4",
              speaker: "Dr. Tessa Brooks",
              voice: "female_us",
              text: "The funding announcement keeps trumpeting three hundred hours of coastal Scots tape recovered from the loft, though half of it has to be treated before playback."
            },
            {
              qId: "c2-t2-q4",
              speaker: "Gareth Davies",
              voice: "male_uk",
              text: "Even grimmer than that: of the three hundred hours originally catalogued, two hundred and ten remain unspoolable without baking, ninety are physically intact, and only fifty-four have passed our clarity threshold for linguistic transcription."
            },
            {
              qId: "c2-t2-q4",
              speaker: "Dr. Tessa Brooks",
              voice: "female_us",
              text: "And how many speakers are still alive to help verify those murky stretches? Nine, down from twenty-two a decade ago."
            }
          ],
          questions: [
            {
              id: "c2-t2-q1",
              prompt: "What does Dr. Pritchard say happens when the shepherd's directional terms are replaced with everyday English equivalents?",
              options: [
                "The grammar's embedded landscape-based spatial compass is erased.",
                "Outsiders find streamlined subtitles more confusing than literal glosses.",
                "The shepherd's emotional tone becomes overstated in translation.",
                "The final phrasing mirrors centuries of local mountain memory."
              ],
              answer: 0,
              evidence: "flattens the spatial compass the dialect has quietly encoded for centuries.",
              skill: "paraphrase",
              whyWrong: {
                "1": "Ngược lại: bản dịch thuần hóa làm cảnh phim mượt hơn ('smoother for outsiders') chứ không gây rối.",
                "2": "Đoạn hội thoại không bàn về cảm xúc bị phóng đại.",
                "3": "Ngược nghĩa: việc thay từ làm mất hệ quy chiếu địa lý gắn với trí nhớ chứ không phản ánh chính xác."
              },
              fixTip: "Nhận diện cặp đồng nghĩa: 'spatial compass... encoded' tương đương 'landscape-based framework built into... grammar'.",
              vocabTags: ["domesticating", "spatial compass", "encoded", "flattens"]
            },
            {
              id: "c2-t2-q2",
              prompt: "What does Dr. Watanabe argue about the revival of hymns in the parish dialect?",
              options: [
                "It speeds up the disappearance of informal teenage slang.",
                "It shows church choirs sustain dialects better than schools.",
                "It falls short of proving genuine, living daily fluency.",
                "It holds zero cultural significance for older parish rituals."
              ],
              answer: 2,
              evidence: "Ceremonial recital isn't nothing, I suppose, but it's scarcely what anyone would call living fluency.",
              skill: "negation",
              whyWrong: {
                "0": "Ông không nói việc hát thánh ca làm mất tiếng lóng nhanh hơn.",
                "1": "Không hề có sự so sánh giữa ca đoàn và trường học.",
                "3": "Quá cực đoan: ông nhượng bộ rằng việc hát nghi lễ 'isn't nothing' (không phải vô giá trị hoàn toàn)."
              },
              fixTip: "Từ 'scarcely' mang nghĩa phủ định mềm (gần như không). Đừng nhầm nhượng bộ nhẹ 'isn't nothing' thành 'zero value'.",
              vocabTags: ["ceremonial recital", "scarcely", "living fluency", "reverence"]
            },
            {
              id: "c2-t2-q3",
              prompt: "What is Dr. Novak's attitude toward Samir's proposal to preserve dialects using generative models?",
              options: [
                "Cautiously optimistic that AI will widen international readership.",
                "Wryly dismissive of equating synthetic fluency with lived meaning.",
                "Anxious chiefly about copyright on her field transcripts.",
                "Reluctantly persuaded that interactive museums beat printed archives."
              ],
              answer: 1,
              evidence: "How thrilling—we'll have an impeccably fluent machine swapping jokes with nobody left to catch the unspoken shrug behind them.",
              skill: "inference",
              whyWrong: {
                "0": "'How thrilling' là giọng mỉa mai sắc lạnh đặc trưng kiểu Anh, hoàn toàn không phải lạc quan.",
                "2": "Bà không hề nhắc tới bản quyền hay thù lao kho dữ liệu.",
                "3": "Bà chưa hề bị thuyết phục bởi phép ẩn dụ 'interactive museum'."
              },
              fixTip: "Chữ cảm thán quá tích cực ('How thrilling') đi liền vế trống rỗng ('with nobody left...') luôn là tín hiệu châm biếm trong bài CPE.",
              vocabTags: ["lossless preservation", "impeccably fluent", "unspoken shrug", "sardonic"]
            },
            {
              id: "c2-t2-q4",
              prompt: "How many hours of the archived tape are currently clear enough for linguistic transcription?",
              options: [
                "Two hundred and ten",
                "Ninety",
                "Three hundred",
                "Fifty-four"
              ],
              answer: 3,
              evidence: "only fifty-four have passed our clarity threshold for linguistic transcription.",
              skill: "detail_num",
              whyWrong: {
                "0": "210 giờ là số băng chưa thể mở nếu không qua xử lý nhiệt ('baking').",
                "1": "90 giờ còn nguyên vẹn vật lý, nhưng chưa phải tất cả đều đủ độ rõ để chép lời.",
                "2": "300 giờ là tổng thời lượng được lập danh mục ban đầu."
              },
              fixTip: "Đề hay đổi mẫu số ngay câu chốt bằng 'only...'. Gắn chặt từng con số với trạng thái (unspoolable / intact / passed clarity threshold).",
              vocabTags: ["unspoolable", "clarity threshold", "catalogued", "murky stretches"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Lecture Sentence Completion",
          instructions: "You will hear a seminar lecture by Professor Julian Whitaker on linguistic relativity and endangered speech communities. For questions 5–8, complete the sentences with a word or short phrase from the recording.",
          formTitle: "Grammar, Perception, and the Vanishing Lexicon — Seminar Notes",
          script: [
            {
              qId: "c2-t2-q5",
              speaker: "Prof. Julian Whitaker",
              voice: "male_uk",
              text: "Mid-century textbooks routinely caricatured the Sapir–Whorf hypothesis as crude conceptual determinism—the claim that if your tongue lacks a word, you literally cannot conceive of the thing. Modern psycholinguistics discarded that caricature long ago, preferring to investigate habitual framing: what a grammar routinely forces speakers to notice."
            },
            {
              qId: "c2-t2-q6",
              speaker: "Prof. Julian Whitaker",
              voice: "male_uk",
              text: "Take the river-basin orientation tests conducted across three generations. Roughly 86 per cent of monolingual elders maintained absolute cardinal bearings indoors, compared with 41 per cent of middle-aged commuters and just 19 per cent of secondary-school pupils immersed in national television."
            },
            {
              qId: "c2-t2-q7",
              speaker: "Prof. Julian Whitaker",
              voice: "male_uk",
              text: "That slide in generational fluency illustrates why alarmists miss half the tragedy when they reduce extinction to losing synonyms. Every vanished dialect dismantles an irreplaceable cognitive taxonomy—a home-grown map of seasons, kinship obligations, and ecological cues."
            },
            {
              qId: "c2-t2-q8",
              speaker: "Prof. Julian Whitaker",
              voice: "male_uk",
              text: "Yet documentation must never become extraction. Before allowing visiting linguists to annotate sacred verse, the village council insisted on custodial rights—meaning they retain final say over which recordings enter open digital repositories."
            }
          ],
          questions: [
            {
              id: "c2-t2-q5",
              prompt: "Unlike earlier caricatures, contemporary researchers focus less on rigid determinism and more on ______.",
              answer: "habitual framing",
              accept: ["habitual framing"],
              hint: "2 words — what grammar regularly prompts you to attend to",
              evidence: "Modern psycholinguistics discarded that caricature long ago, preferring to investigate habitual framing",
              skill: "distractor",
              whyWrong: "Rất dễ điền nhầm cụm nhiễu 'conceptual determinism' đứng trước 'discarded', thay vì phương án mới đứng sau 'preferring'.",
              fixTip: "Chú ý cặp đối lập 'discarded X, preferring Y' — đáp án luôn nằm ở Y.",
              vocabTags: ["conceptual determinism", "habitual framing", "caricatured", "psycholinguistics"]
            },
            {
              id: "c2-t2-q6",
              prompt: "In the orientation experiment, only ______ of secondary-school pupils relied on absolute cardinal directions indoors.",
              answer: "19 per cent",
              accept: ["19 per cent", "19%", "nineteen percent", "nineteen per cent", "19 percent"],
              hint: "A percentage figure",
              evidence: "and just 19 per cent of secondary-school pupils immersed in national television.",
              skill: "detail_num",
              whyWrong: "Dễ nhầm giữa 86% (người lớn tuổi), 41% (người trung niên đi làm) và 19% (học sinh trung học).",
              fixTip: "Đề hỏi nhóm 'secondary-school pupils' đứng cuối chuỗi ba nhóm tuổi; chú ý từ nhấn 'just'.",
              vocabTags: ["cardinal bearings", "generational fluency", "monolingual", "immersed"]
            },
            {
              id: "c2-t2-q7",
              prompt: "Prof. Whitaker argues that losing a dialect erases far more than vocabulary; it destroys a unique ______.",
              answer: "cognitive taxonomy",
              accept: ["cognitive taxonomy"],
              hint: "2 words — a scholarly phrase for a mental classification system",
              evidence: "Every vanished dialect dismantles an irreplaceable cognitive taxonomy",
              skill: "main_idea",
              whyWrong: "Tránh điền cụm liệt kê ví dụ phụ như 'ecological cues' khi đề hỏi khái niệm bao quát cả bản đồ mùa vụ và họ hàng.",
              fixTip: "Nhận ra dấu gạch ngang '—' thường giải nghĩa cho thuật ngữ khái quát ngay trước nó.",
              vocabTags: ["cognitive taxonomy", "irreplaceable", "kinship obligations", "dismantles"]
            },
            {
              id: "c2-t2-q8",
              prompt: "Before scholars could tag ceremonial texts, community leaders demanded ______ over public online access.",
              answer: "custodial rights",
              accept: ["custodial rights"],
              hint: "2 words — legal/ethical stewardship control",
              evidence: "Before allowing visiting linguists to annotate sacred verse, the village council insisted on custodial rights",
              skill: "paraphrase",
              whyWrong: "Cẩn thận bị lừa bởi 'final say' (phần diễn giải sau dấu gạch ngang) hoặc bỏ sót dạng số nhiều 'rights'.",
              fixTip: "Đề paraphrase 'village council' = 'community leaders', 'annotate sacred verse' = 'tag ceremonial texts' — điền đúng cụm danh từ gốc.",
              vocabTags: ["custodial rights", "sacred verse", "extraction", "annotate"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Scholarly Roundtable",
          instructions: "You will hear a discussion hosted by Nadia Khoury with Professor Catherine Bellamy and Dr. Tomás Herrera on bilingualism, policy and language preservation. For questions 9–12, choose the answer (A, B, C or D) which fits best according to what you hear.",
          script: [
            {
              qId: "c2-t2-q9",
              speaker: "Nadia Khoury",
              voice: "female_au",
              text: "Catherine, neo-Whorfian colour and time studies grab breathless headlines every few months, yet your review article poured quite a bucket of cold water on them."
            },
            {
              qId: "c2-t2-q9",
              speaker: "Prof. Catherine Bellamy",
              voice: "female_uk",
              text: "Cold water, perhaps, though I'd rather call it lukewarm realism. Tiny millisecond differences in laboratory sorting tasks are genuinely fascinating—they prove language nudges attention under pressure. What they emphatically do not prove is that two speakers inhabit sealed, mutually incomprehensible universes."
            },
            {
              qId: "c2-t2-q10",
              speaker: "Nadia Khoury",
              voice: "female_au",
              text: "Tomás, parents still fret that bilingual children who jump mid-sentence between tongues are slipping behind."
            },
            {
              qId: "c2-t2-q10",
              speaker: "Dr. Tomás Herrera",
              voice: "male_us",
              text: "That anxiety refuses to die despite forty years of counter-evidence. Far from signalling grammatical confusion, nimble code-switching demands heightened pragmatic control—children calibrate register, audience and nuance effortlessly. Calling it sloppy speech says far more about monolingual prejudice than about the child's competence."
            },
            {
              qId: "c2-t2-q11",
              speaker: "Dr. Tomás Herrera",
              voice: "male_us",
              text: "Take the municipal immersion school in our district. Everyone assumed the pilot stalled over grant delays, and the budget row certainly grabbed local press. Actually, the philanthropist stepped in before autumn; what nearly torpedoed opening day was finding six accredited teachers fluent enough in both the heritage dialect and modern science terminology."
            },
            {
              qId: "c2-t2-q12",
              speaker: "Prof. Catherine Bellamy",
              voice: "female_uk",
              text: "Which raises an awkward question we academics tend to dodge: when young speakers enthusiastically choose a global language for wider horizons, how entitled are we to grieve their choice from tenured offices?"
            },
            {
              qId: "c2-t2-q12",
              speaker: "Nadia Khoury",
              voice: "female_au",
              text: "Quite. Romanticising linguistic purity is remarkably easy when you already enjoy fluent access to the very prestige language you're urging everyone else to keep at arm's length."
            }
          ],
          questions: [
            {
              id: "c2-t2-q9",
              prompt: "How does Prof. Bellamy sum up the significance of neo-Whorfian laboratory experiments?",
              options: [
                "They confirm grammars trap speakers in wholly separate realities.",
                "They suffer fatal flaws and deserve no further public funding.",
                "They show bilinguals struggle to translate basic time terms.",
                "They reveal subtle attentional nudges rather than sweeping claims."
              ],
              answer: 3,
              evidence: "they prove language nudges attention under pressure. What they emphatically do not prove is that two speakers inhabit sealed, mutually incomprehensible universes.",
              skill: "main_idea",
              whyWrong: {
                "0": "Bà bác bỏ mạnh mẽ ý tưởng 'sealed, mutually incomprehensible universes'.",
                "1": "Bà gọi kết quả là 'genuinely fascinating', không nói chúng vô giá trị hay phải cắt tài trợ.",
                "2": "Đoạn nói không hề đề cập đến việc mất khả năng dịch khái niệm thời gian."
              },
              fixTip: "Tìm ranh giới giữa điều thí nghiệm *chứng minh được* ('nudges attention') và điều nó *không chứng minh* ('emphatically do not prove').",
              vocabTags: ["lukewarm realism", "mutually incomprehensible", "nudges attention", "emphatically"]
            },
            {
              id: "c2-t2-q10",
              prompt: "What view of bilingual children's code-switching does Dr. Herrera dismiss?",
              options: [
                "That mixing tongues mid-sentence betrays grammatical inadequacy.",
                "That pragmatic awareness helps children calibrate register quickly.",
                "That young speakers track audience expectations very well.",
                "That forty years of evidence favour multilingual classrooms."
              ],
              answer: 0,
              evidence: "Far from signalling grammatical confusion, nimble code-switching demands heightened pragmatic control",
              skill: "negation",
              whyWrong: {
                "1": "Đây là điều ông khẳng định, không phải điều ông bác bỏ.",
                "2": "Ông ca ngợi trẻ điều chỉnh sắc thái theo người nghe ('calibrate register, audience').",
                "3": "Ông viện dẫn 40 năm bằng chứng phản bác nỗi lo của phụ huynh."
              },
              fixTip: "Đọc kỹ động từ câu hỏi ('dismiss') và cấu trúc 'Far from signalling X' để chọn đúng ý bị bác bỏ.",
              vocabTags: ["code-switching", "pragmatic control", "calibrate register", "monolingual prejudice"]
            },
            {
              id: "c2-t2-q11",
              prompt: "What proved to be the decisive obstacle to opening the municipal immersion school?",
              options: [
                "A municipal funding dispute that cancelled the pilot grant.",
                "A shortage of accredited teachers fluent in both dialect and science.",
                "Hostile local press coverage opposing bilingual schooling.",
                "Insufficient enrolment from families speaking the heritage dialect."
              ],
              answer: 1,
              evidence: "what nearly torpedoed opening day was finding six accredited teachers fluent enough in both the heritage dialect and modern science terminology.",
              skill: "distractor",
              whyWrong: {
                "0": "Tiền tài trợ đã được nhà hảo tâm giải quyết trước mùa thu ('stepped in before autumn').",
                "2": "Báo chí chỉ đưa tin ồn ào về ngân sách chứ không phản đối mô hình song ngữ.",
                "3": "Bài nghe không hề nói thiếu học sinh đăng ký."
              },
              fixTip: "Động từ mạnh 'nearly torpedoed' đánh dấu nguyên nhân thật sau khi loại bỏ giả thuyết ngân sách.",
              vocabTags: ["torpedoed", "accredited", "heritage dialect", "terminology"]
            },
            {
              id: "c2-t2-q12",
              prompt: "What does Nadia's closing remark imply about scholars who urge others to shun global languages?",
              options: [
                "Their fieldwork scarcely leaves urban university centres.",
                "They underestimate how fast prestige languages change.",
                "Their own fluency insulates them from real trade-offs.",
                "They rightly protect pure dialects at any economic cost."
              ],
              answer: 2,
              evidence: "Romanticising linguistic purity is remarkably easy when you already enjoy fluent access to the very prestige language you're urging everyone else to keep at arm's length.",
              skill: "inference",
              whyWrong: {
                "0": "Nadia không nói về địa điểm điền dã của học giả.",
                "1": "Đoạn cuối không bàn về tốc độ thay đổi ngôn ngữ thống trị.",
                "3": "Ngược lại, bà chỉ trích việc lãng mạn hóa sự thuần khiết ngôn ngữ."
              },
              fixTip: "Cụm 'remarkably easy when you already enjoy...' là kiểu châm biếm phơi bày mâu thuẫn đạo đức nhẹ (tiêu chuẩn kép/đặc quyền).",
              vocabTags: ["romanticising", "prestige language", "at arm's length", "trade-offs"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 3: Fiscal Sovereignty & Algorithmic Finance
    // =========================================================================
    {
      id: "c2-t3",
      level: "C2",
      index: 3,
      free: false,
      title: "Fiscal Sovereignty & Algorithmic Finance",
      topic: "Global Economics",
      durationMin: 18,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Extracts",
          instructions: "You will hear four short extracts on sovereign debt, bond markets and automated trading. For questions 1–4, choose the answer (A, B, C or D) which fits best according to what you hear.",
          script: [
            {
              qId: "c2-t3-q1",
              speaker: "Elena Rossi",
              voice: "female_us",
              text: "Ministers keep insisting they retain full fiscal autonomy—yet the moment a budget leaks, automated funds reprice ten-year yields before the chancellor reaches the lectern."
            },
            {
              qId: "c2-t3-q1",
              speaker: "Sir Malcolm Reid",
              voice: "male_uk",
              text: "Quite, and calling that a routine check on thrift misses the deeper shift. Democracies are still free to vote for whatever programme they like, provided they don't mind paying punitive refinancing bills by mid-afternoon. Sovereignty hasn't vanished formally; it has merely been hemmed in by high-speed market discipline."
            },
            {
              qId: "c2-t3-q2",
              speaker: "Rachel Cho",
              voice: "female_au",
              text: "Our post-mortem initially pinned the sovereign yield spike on raw fibre-optic latency between Frankfurt and London."
            },
            {
              qId: "c2-t3-q2",
              speaker: "Dr. Marcus Vance",
              voice: "male_us",
              text: "Convenient culprit, isn't it? Yet even after we equalised message speeds in the replay, yields blew out identically. What broke the circuit-breaker was half a dozen risk-parity models all reading the same volatility gauge and unloading identical maturities in lockstep."
            },
            {
              qId: "c2-t3-q3",
              speaker: "Imogen Grant",
              voice: "female_uk",
              text: "Hansard quoted a sixty-two-basis-point surge during the auction, didn't it?"
            },
            {
              qId: "c2-t3-q3",
              speaker: "Dr. Ravi Menon",
              voice: "male_au",
              text: "That was the peak intraday wobble before primary dealers stepped back in. From Tuesday's close to Thursday's settled auction price, the actual repricing was twenty-nine basis points—still painful beside the seventeen-point swing forecast by Treasury models, mind you, though hardly the sixty-two echoed on television."
            },
            {
              qId: "c2-t3-q4",
              speaker: "Oliver Shaw",
              voice: "male_uk",
              text: "Surely collective-action clauses closed the door on holdout funds squeezing smaller treasuries?"
            },
            {
              qId: "c2-t3-q4",
              speaker: "Prof. Ingrid Solberg",
              voice: "female_us",
              text: "They narrowed the side window at best. Neither the revised euro-area wording nor the latest template prevents an aggressive fund from accumulating a blocking minority in a single obscure bond series—nor does it stop automated CDS pricing from turning a routine restructuring talk into a full-blown crisis."
            }
          ],
          questions: [
            {
              id: "c2-t3-q1",
              prompt: "What is Sir Malcolm's main observation about fiscal sovereignty today?",
              options: [
                "Parliaments have handed statutory budget powers to central banks.",
                "Governments stay formally free yet face swift bond-market constraints.",
                "Automated trading has made borrowing cheaper for democracies.",
                "Politicians should drop fiscal discipline whenever markets wobble."
              ],
              answer: 1,
              evidence: "Sovereignty hasn't vanished formally; it has merely been hemmed in by high-speed market discipline.",
              skill: "main_idea",
              whyWrong: {
                "0": "Ông nói rõ chủ quyền chưa biến mất về mặt hình thức ('hasn't vanished formally').",
                "2": "Ngược nghĩa: các nước phải chịu chi phí tái cấp vốn trừng phạt ('punitive refinancing bills').",
                "3": "Ông không khuyên chính trị gia bỏ kỷ luật tài khóa mà mô tả cơ chế bị bó hẹp."
              },
              fixTip: "Nghe cấu trúc khái quát chốt đoạn ('hasn't vanished formally; it has merely been hemmed in...') để nắm trọn ý chính.",
              vocabTags: ["fiscal autonomy", "hemmed in", "punitive refinancing", "reprice"]
            },
            {
              id: "c2-t3-q2",
              prompt: "What does Dr. Vance identify as the real cause of the circuit-breaker's failure?",
              options: [
                "Slow fibre-optic cables linking Frankfurt and London.",
                "A refusal by senior dealers to run replay simulations.",
                "A software defect that corrupted volatility gauges.",
                "Several funds reacting identically to one volatility gauge."
              ],
              answer: 3,
              evidence: "What broke the circuit-breaker was half a dozen risk-parity models all reading the same volatility gauge and unloading identical maturities in lockstep.",
              skill: "distractor",
              whyWrong: {
                "0": "Tốc độ cáp quang chỉ là nghi phạm ban đầu ('Convenient culprit') và đã bị loại khi tái lập mô phỏng.",
                "1": "Chính nhóm nghiên cứu đã chạy lại replay bình thường; không có ai từ chối kích hoạt.",
                "2": "Lỗi không phải phần mềm tính sai chỉ số mà do các mô hình đồng loạt bán tháo giống hệt nhau."
              },
              fixTip: "Nhận ra câu hỏi tu từ mỉa mai 'Convenient culprit, isn't it?' báo hiệu nguyên nhân đầu sắp bị bác bỏ.",
              vocabTags: ["latency", "risk-parity", "in lockstep", "circuit-breaker"]
            },
            {
              id: "c2-t3-q3",
              prompt: "What was the actual settled rise in yields between Tuesday's close and Thursday's auction?",
              options: [
                "Twenty-nine basis points",
                "Sixty-two basis points",
                "Seventeen basis points",
                "Forty-three basis points"
              ],
              answer: 0,
              evidence: "From Tuesday's close to Thursday's settled auction price, the actual repricing was twenty-nine basis points",
              skill: "detail_num",
              whyWrong: {
                "1": "62 điểm cơ bản chỉ là mức dao động đỉnh trong phiên (peak intraday wobble) được trích trên truyền hình.",
                "2": "17 điểm cơ bản là mức biến động dự báo trước đó của mô hình Bộ Tài chính.",
                "3": "43 không hề được nhắc tới trong đoạn hội thoại."
              },
              fixTip: "Tách rõ ba mốc: dự báo (17), dao động đỉnh trong phiên (62), và giá chốt thực tế (29).",
              vocabTags: ["basis points", "intraday wobble", "primary dealers", "settled auction"]
            },
            {
              id: "c2-t3-q4",
              prompt: "Why does Prof. Solberg remain sceptical of collective-action clauses?",
              options: [
                "They forbid euro-area states from negotiating restructuring deals.",
                "They have never been updated since their original introduction.",
                "They still let holdout funds block restructuring discussions.",
                "They grant small treasuries immunity from CDS pricing shocks."
              ],
              answer: 2,
              evidence: "Neither the revised euro-area wording nor the latest template prevents an aggressive fund from accumulating a blocking minority in a single obscure bond series",
              skill: "negation",
              whyWrong: {
                "0": "Các điều khoản không hề cấm đàm phán tái cơ cấu.",
                "1": "Bà có nhắc tới bản sửa đổi ('revised euro-area wording') và mẫu mới nhất ('latest template').",
                "3": "Ngược lại: chúng không thể ngăn định giá CDS tự động biến thảo luận thành khủng hoảng."
              },
              fixTip: "Theo dõi cặp phủ định kép 'Neither... nor... prevents...' — cấu trúc C2 rất chuộng khi nêu hạn chế của văn bản pháp lý.",
              vocabTags: ["collective-action clauses", "blocking minority", "holdout funds", "restructuring"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Lecture Sentence Completion",
          instructions: "You will hear a keynote lecture by Dr. Alistair Hargrave on algorithmic finance and state capacity. For questions 5–8, complete the sentences with a word or short phrase from the recording.",
          formTitle: "Latency, Liquidity, and the State — Keynote Summary",
          script: [
            {
              qId: "c2-t3-q5",
              speaker: "Dr. Alistair Hargrave",
              voice: "male_uk",
              text: "Advocates of high-frequency bond trading congratulate themselves on delivering algorithmic neutrality—the soothing fiction that machines evaluate national budgets without ideology or panic. Yet every formula inherits the prejudices, time horizons and blind spots of whoever coded its exit threshold."
            },
            {
              qId: "c2-t3-q6",
              speaker: "Dr. Alistair Hargrave",
              voice: "male_uk",
              text: "And when liquidity vanishes inside a fraction of a second, central banks discover an uncomfortable truth: they cannot credibly promise an orderly unwind to every leveraged fund simultaneously without subsidising the very recklessness they claim to deter."
            },
            {
              qId: "c2-t3-q7",
              speaker: "Dr. Alistair Hargrave",
              voice: "male_uk",
              text: "Consider the Bank for International Settlements' flash-crash reconstruction. Analysts expected human desks to react within seconds; instead, the decisive bid-depth collapse unfolded across just 140 milliseconds—less than half a blink, leaving no minister or regulator with time to pick up a telephone."
            },
            {
              qId: "c2-t3-q8",
              speaker: "Dr. Alistair Hargrave",
              voice: "male_uk",
              text: "Which explains why a colleague of mine recently dubbed the sovereign bond curve a 'silent parliament'. Unlike an elected chamber, it never debates equity or long-term resilience; it casts a continuous referendum through automated repricing, rewarding predictability above democratic experimentation."
            }
          ],
          questions: [
            {
              id: "c2-t3-q5",
              prompt: "Dr. Hargrave describes the notion of purely objective, bias-free trading software as the myth of ______.",
              answer: "algorithmic neutrality",
              accept: ["algorithmic neutrality"],
              hint: "2 words — an adjective + noun referring to supposedly unbiased machines",
              evidence: "delivering algorithmic neutrality—the soothing fiction that machines evaluate national budgets without ideology or panic.",
              skill: "paraphrase",
              whyWrong: "Tránh điền 'soothing fiction' (cụm miêu tả thái độ mỉa mai) khi câu hỏi đã paraphrase 'without ideology or panic' thành 'objective, bias-free'.",
              fixTip: "Khi câu hỏi tóm tắt định nghĩa đứng sau dấu gạch ngang, đáp án là thuật ngữ đứng ngay trước dấu gạch ngang đó.",
              vocabTags: ["algorithmic neutrality", "soothing fiction", "exit threshold", "ideology"]
            },
            {
              id: "c2-t3-q6",
              prompt: "During instantaneous liquidity freezes, central banks cannot realistically guarantee an ______ for all leveraged players at once.",
              answer: "orderly unwind",
              accept: ["orderly unwind", "orderly unwinding"],
              hint: "2 words — controlled exit from crowded positions",
              evidence: "they cannot credibly promise an orderly unwind to every leveraged fund simultaneously",
              skill: "negation",
              whyWrong: "Nhớ kiểm tra mạo từ 'an' ngay trước chỗ trống — nó xác nhận danh từ/cụm bắt đầu bằng nguyên âm ('orderly').",
              fixTip: "Chú ý manh mối ngữ pháp ('an' trước chỗ trống) kết hợp với phủ định 'cannot credibly promise'.",
              vocabTags: ["orderly unwind", "leveraged fund", "liquidity freezes", "subsidising"]
            },
            {
              id: "c2-t3-q7",
              prompt: "In the BIS reconstruction, market depth collapsed in a mere ______.",
              answer: "140 milliseconds",
              accept: ["140 milliseconds", "140 ms", "one hundred and forty milliseconds", "140ms"],
              hint: "A number plus unit of time",
              evidence: "the decisive bid-depth collapse unfolded across just 140 milliseconds",
              skill: "detail_num",
              whyWrong: "Cẩn thận nghe nhầm 140 thành 114 hoặc thiếu đơn vị 'milliseconds' (phải ghi đủ đơn vị thời gian).",
              fixTip: "Luyện nghe âm cuối '-ty' vs '-teen' và luôn rà lại danh từ đơn vị sau con số.",
              vocabTags: ["bid-depth collapse", "flash-crash", "milliseconds", "reconstruction"]
            },
            {
              id: "c2-t3-q8",
              prompt: "Rather than debating social fairness, the 'silent parliament' votes continually by means of ______.",
              answer: "automated repricing",
              accept: ["automated repricing"],
              hint: "2 words — how algorithmic markets register their verdict",
              evidence: "it casts a continuous referendum through automated repricing",
              skill: "inference",
              whyWrong: "Đừng nhầm sang 'democratic experimentation' (thứ bị hạ thấp) hay 'continuous referendum' (ẩn dụ đi trước 'through').",
              fixTip: "Giới từ 'by means of' khớp trực tiếp với 'through' trong bài nghe — lấy cụm ngay sau đó.",
              vocabTags: ["silent parliament", "continuous referendum", "automated repricing", "resilience"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Scholarly Roundtable",
          instructions: "You will hear a discussion chaired by Simon Barker with Professor Miriam Adeyemi and Dr. Jonathan Pike on regulating high-speed sovereign markets. For questions 9–12, choose the answer (A, B, C or D) which fits best according to what you hear.",
          script: [
            {
              qId: "c2-t3-q9",
              speaker: "Simon Barker",
              voice: "male_au",
              text: "Miriam, proponents claim a tiny financial-transaction tax would throw sand in the gears without harming genuine investors. Persuaded?"
            },
            {
              qId: "c2-t3-q9",
              speaker: "Prof. Miriam Adeyemi",
              voice: "female_uk",
              text: "Hardly bowled over, though I do admire the slogan's tidiness. In practice, a levy levied in one capital merely migrates the fastest churn down the road to the nearest offshore venue—leaving you with thinner domestic order books and roughly the same systemic tremor when news breaks."
            },
            {
              qId: "c2-t3-q10",
              speaker: "Simon Barker",
              voice: "male_au",
              text: "Jonathan, you argue that standardised risk software is actually the bigger blind spot."
            },
            {
              qId: "c2-t3-q10",
              speaker: "Dr. Jonathan Pike",
              voice: "male_us",
              text: "Unquestionably. When regulators nudge every desk toward the same value-at-risk template, they inadvertently trade idiosyncratic errors for monoculture fragility. Individual institutions look reassuringly tidy in isolation, right up until an unforeseen shock flips every balance sheet in the exact same direction."
            },
            {
              qId: "c2-t3-q11",
              speaker: "Prof. Miriam Adeyemi",
              voice: "female_uk",
              text: "Look at how the regional clearing house handled its bilateral netting draft. Lobbyists swore it collapsed over compliance costs, and admittedly the IT quote was eye-watering. What actually persuaded the board to walk away was a stress test revealing that a single mid-tier bank defaulting would cascade across four sovereign desks overnight."
            },
            {
              qId: "c2-t3-q12",
              speaker: "Simon Barker",
              voice: "male_au",
              text: "So where does that leave democratic accountability if neither taxes nor standardised rules do the trick?"
            },
            {
              qId: "c2-t3-q12",
              speaker: "Prof. Miriam Adeyemi",
              voice: "female_uk",
              text: "With transparency first: force clearing entities to publish scenario exposures before crises hit, not post-mortems a year later."
            },
            {
              qId: "c2-t3-q12",
              speaker: "Dr. Jonathan Pike",
              voice: "male_us",
              text: "Agreed. Electorates can't meaningfully consent to risks they're only allowed to read about once the bailout bill lands."
            }
          ],
          questions: [
            {
              id: "c2-t3-q9",
              prompt: "What does Prof. Adeyemi imply about the proposed financial-transaction tax?",
              options: [
                "It would eliminate systemic shocks across rival offshore venues.",
                "It has already thickened domestic sovereign bond liquidity.",
                "It deserves full backing because its slogan is admirable.",
                "It sounds tidy yet mainly pushes fast churn offshore."
              ],
              answer: 3,
              evidence: "a levy levied in one capital merely migrates the fastest churn down the road to the nearest offshore venue",
              skill: "inference",
              whyWrong: {
                "0": "Ngược lại: bà khẳng định chấn động hệ thống vẫn gần như y nguyên ('roughly the same systemic tremor').",
                "1": "Thanh khoản trong nước trở nên mỏng hơn ('thinner domestic order books'), không dày hơn.",
                "2": "Cụm 'admire the slogan's tidiness' là khen đểu kiểu Anh, mở đầu bằng 'Hardly bowled over'."
              },
              fixTip: "Nhận diện lối nói giảm nói tránh kiểu Anh: 'Hardly bowled over' = hoàn toàn chưa bị thuyết phục.",
              vocabTags: ["hardly bowled over", "migrates the churn", "order books", "systemic tremor"]
            },
            {
              id: "c2-t3-q10",
              prompt: "What consequence of uniform risk templates does Dr. Pike highlight?",
              options: [
                "They cut regulatory compliance overheads for smaller desks.",
                "They prevent balance sheets from absorbing domestic bulletins.",
                "They trade isolated errors for sector-wide contagion fragility.",
                "They push managers toward wildly diverging crisis responses."
              ],
              answer: 2,
              evidence: "they inadvertently trade idiosyncratic errors for monoculture fragility. Individual institutions look reassuringly tidy in isolation, right up until an unforeseen shock flips every balance sheet in the exact same direction.",
              skill: "paraphrase",
              whyWrong: {
                "0": "Ông không đề cập đến chi phí tuân thủ.",
                "1": "Ông nói về cú sốc bất ngờ ('unforeseen shock'), không phải tin tức nội địa thường nhật.",
                "3": "Ngược nghĩa: các mô hình khiến mọi bảng cân đối đi cùng một hướng, không phân hóa."
              },
              fixTip: "Giải mã cặp đối lập học thuật: 'idiosyncratic errors' = lỗi đơn lẻ, 'monoculture fragility' = sự mong manh đồng loạt cả ngành.",
              vocabTags: ["idiosyncratic errors", "monoculture fragility", "value-at-risk", "in isolation"]
            },
            {
              id: "c2-t3-q11",
              prompt: "Why did the regional clearing house ultimately reject the bilateral netting proposal?",
              options: [
                "Tests flagged contagion risks from a single mid-tier default.",
                "The technology quotation issued by external vendors exceeded annual budgets.",
                "Industry lobbyists refused to hand internal trading logs to supervisors.",
                "Four sovereign treasuries announced immediate withdrawal from the consortium."
              ],
              answer: 0,
              evidence: "what actually persuaded the board to walk away was a stress test revealing that a single mid-tier bank defaulting would cascade across four sovereign desks overnight.",
              skill: "distractor",
              whyWrong: {
                "1": "Chi phí CNTT đúng là cao ('eye-watering'), nhưng chỉ là lý do mọi người tưởng; hội đồng dừng lại vì bài stress test.",
                "2": "Đoạn không nói nhà vận động hành lang từ chối chia sẻ dữ liệu.",
                "3": "Bốn quầy trái phiếu chính phủ chịu rủi ro lây lan trong kịch bản mô phỏng, không phải rút khỏi trung tâm thanh toán."
              },
              fixTip: "Mỗi khi thấy 'admittedly X... what actually persuaded...', gạch bỏ X ngay để chốt Y.",
              vocabTags: ["bilateral netting", "stress test", "cascade", "defaulting"]
            },
            {
              id: "c2-t3-q12",
              prompt: "On what priority do Prof. Adeyemi and Dr. Pike explicitly agree?",
              options: [
                "Deferring public bailout disclosures until sovereign bond markets settle fully.",
                "Publishing scenario risk exposures before crises strike.",
                "Prohibiting clearing houses from publishing any post-crisis audit evaluations.",
                "Replacing competitive sovereign bond auctions with fixed parliamentary levies."
              ],
              answer: 1,
              evidence: "force clearing entities to publish scenario exposures before crises hit, not post-mortems a year later.",
              skill: "main_idea",
              whyWrong: {
                "0": "Ngược lại: cả hai phản đối việc đợi tới sau khủng hoảng mới công bố.",
                "2": "Không cấm báo cáo hậu khủng hoảng, mà đòi phải có công khai rủi ro trước khi xảy ra.",
                "3": "Không hề đề xuất bỏ đấu giá trái phiếu chính phủ."
              },
              fixTip: "Tổng hợp phần đồng thuận cuối bàn tròn: 'transparency first' + 'consent to risks' = công khai kịch bản rủi ro trước khủng hoảng.",
              vocabTags: ["scenario exposures", "post-mortems", "democratic accountability", "bailout"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 4: Aesthetic Ambiguity in Contemporary Theatre
    // =========================================================================
    {
      id: "c2-t4",
      level: "C2",
      index: 4,
      free: false,
      title: "Aesthetic Ambiguity in Contemporary Theatre",
      topic: "Literature & Performing Arts",
      durationMin: 18,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Extracts",
          instructions: "You will hear four short extracts on staging, dramaturgy and ambiguity in modern theatre. For questions 1–4, choose the answer (A, B, C or D) which fits best according to what you hear.",
          script: [
            {
              qId: "c2-t4-q1",
              speaker: "Arthur Pendelton",
              voice: "male_uk",
              text: "Stripping the stage back to a single fluorescent tube and two folding chairs sounded like austerity for its own sake when I read the press notes."
            },
            {
              qId: "c2-t4-q1",
              speaker: "Sofia Lind",
              voice: "female_us",
              text: "And yet you ended up defending it. Why?"
            },
            {
              qId: "c2-t4-q1",
              speaker: "Arthur Pendelton",
              voice: "male_uk",
              text: "Because it's anything but ascetic laziness. Without velvet drapes telling you which character holds rank, every silence suddenly feels dangerously unanchored, forcing the audience to adjudicate guilt rather than soak up period glamour."
            },
            {
              qId: "c2-t4-q2",
              speaker: "Gemma Hartley",
              voice: "female_au",
              text: "After Tuesday's premiere, the director spent forty minutes explaining every symbol in the final act during the Q&A."
            },
            {
              qId: "c2-t4-q2",
              speaker: "Dr. Nicholas Ward",
              voice: "male_uk",
              text: "Marvellous—nothing rescues a richly ambiguous ending quite like pasting a brisk user manual across the foyer door on the way out."
            },
            {
              qId: "c2-t4-q2",
              speaker: "Gemma Hartley",
              voice: "female_au",
              text: "You could practically hear the play shrink by half with every tidy bullet point."
            },
            {
              qId: "c2-t4-q3",
              speaker: "Chloe Beaumont",
              voice: "female_us",
              text: "Three producers urged me to tack on a closing confession so viewers wouldn't leave murmuring about what happened in the harbour scene."
            },
            {
              qId: "c2-t4-q3",
              speaker: "Daniel Okafor",
              voice: "male_au",
              text: "And you cut the final line mid-clause instead. Bold move—or stubbornness?"
            },
            {
              qId: "c2-t4-q3",
              speaker: "Chloe Beaumont",
              voice: "female_us",
              text: "Neither, really: resolving it would have flattered the audience's itch for closure while betraying a character who spends three hours unable to confront herself. The abrupt break hands the unfinished arithmetic straight to the stalls."
            },
            {
              qId: "c2-t4-q4",
              speaker: "Dr. Philippa Marsh",
              voice: "female_uk",
              text: "Wait—before we print the programme note, let's check how many lines were actually trimmed across the four touring drafts."
            },
            {
              qId: "c2-t4-q4",
              speaker: "Benny Nguyen",
              voice: "male_us",
              text: "Right: the 1998 workshop script ran 1,840 lines, the 2007 revision dropped 120, and the 2016 touring version trimmed another 65. Last year's revival actually restored 40 lines from the harbour act, putting us at 1,695 lines—not the 1,655 listed in the older catalogue."
            }
          ],
          questions: [
            {
              id: "c2-t4-q1",
              prompt: "Why did Arthur revise his initial scepticism about the minimalist set?",
              options: [
                "It echoed the lavish prosperity of Jacobean courtly interiors.",
                "It freed actors from lengthy period-costume changes between acts.",
                "It stripped status cues so viewers judged guilt directly.",
                "It trimmed staging costs to hold ticket prices unusually low."
              ],
              answer: 2,
              evidence: "Without velvet drapes telling you which character holds rank, every silence suddenly feels dangerously unanchored, forcing the audience to adjudicate guilt rather than soak up period glamour.",
              skill: "negation",
              whyWrong: {
                "0": "Ngược nghĩa: sân khấu bỏ rèm nhung và vẻ hào nhoáng cổ điển ('period glamour').",
                "1": "Đoạn không hề đề cập đến việc thay trang phục.",
                "3": "Không bàn tới giá vé hay chi phí sản xuất."
              },
              fixTip: "Chú ý cụm phủ định mạnh 'anything but ascetic laziness' chuyển từ hoài nghi ban đầu sang đánh giá cao ý đồ đạo diễn.",
              vocabTags: ["ascetic laziness", "unanchored", "adjudicate guilt", "period glamour"]
            },
            {
              id: "c2-t4-q2",
              prompt: "What is Dr. Ward implying about the director's extended post-show Q&A?",
              options: [
                "It inadvertently flattened the very mystery that gave the ending its power.",
                "It provided practical foyer instructions appreciated by first-time theatregoers.",
                "It proved the audience could not interpret complex stage metaphors unassisted.",
                "It saved an otherwise muddled final act through crisp academic analysis."
              ],
              answer: 0,
              evidence: "nothing rescues a richly ambiguous ending quite like pasting a brisk user manual across the foyer door on the way out.",
              skill: "inference",
              whyWrong: {
                "1": "'user manual' là ẩn dụ châm biếm việc giải thích quá mức chứ không phải hướng dẫn thật.",
                "2": "Ông không chê khán giả kém hiểu; ông chê đạo diễn tự thu hẹp tác phẩm.",
                "3": "Trái nghĩa hoàn toàn với lời mỉa mai 'Marvellous—nothing rescues...'."
              },
              fixTip: "Cấu trúc 'Marvellous—nothing X quite like Y' trong đối thoại học thuật luôn hàm ý Y phá hỏng X.",
              vocabTags: ["richly ambiguous", "user manual", "shrink by half", "foyer"]
            },
            {
              id: "c2-t4-q3",
              prompt: "What reason does Chloe give for ending her play mid-sentence?",
              options: [
                "To provoke commercial producers who pushed for a harbour scene.",
                "To disguise a flaw she lacked rehearsal time to resolve.",
                "To show indifference over whether audiences grasped the plot.",
                "To mirror the protagonist's unresolved self-deception."
              ],
              answer: 3,
              evidence: "resolving it would have flattered the audience's itch for closure while betraying a character who spends three hours unable to confront herself.",
              skill: "paraphrase",
              whyWrong: {
                "0": "Bà không cắt câu nhằm chọc tức nhà sản xuất; bà phủ nhận tính bướng bỉnh ('Neither, really').",
                "1": "Đây là lựa chọn nghệ thuật có chủ đích chứ không phải lỗi kịch bản thiếu thời gian.",
                "2": "Ngược lại: bà trao phần suy ngẫm trực tiếp cho khán giả ('hands the unfinished arithmetic straight to the stalls')."
              },
              fixTip: "Khớp đồng nghĩa: 'unable to confront herself' ≈ 'unresolved self-deception', 'itch for closure' = khát khao cái kết trọn vẹn.",
              vocabTags: ["itch for closure", "unfinished arithmetic", "stalls", "mid-clause"]
            },
            {
              id: "c2-t4-q4",
              prompt: "How many lines appear in the latest revival script according to Benny?",
              options: [
                "1,655",
                "1,695",
                "1,720",
                "1,840"
              ],
              answer: 1,
              evidence: "Last year's revival actually restored 40 lines from the harbour act, putting us at 1,695 lines—not the 1,655 listed in the older catalogue.",
              skill: "detail_num",
              whyWrong: {
                "0": "1,655 là số ghi trong danh mục cũ chưa tính 40 dòng được khôi phục.",
                "2": "1,720 là bản 2007 sau khi cắt 120 dòng từ bản gốc 1,840.",
                "3": "1,840 là số dòng của kịch bản workshop năm 1998."
              },
              fixTip: "Nghe chuỗi cộng trừ dài, tập trung bắt con số chốt sau cụm 'putting us at...' và loại số sau 'not the...'.",
              vocabTags: ["workshop script", "restored", "revival", "catalogue"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Lecture Sentence Completion",
          instructions: "You will hear a colloquium lecture by Professor Rosalind Mercer on ambiguity in contemporary stagecraft. For questions 5–8, complete the sentences with a word or short phrase from the recording.",
          formTitle: "The Unresolved Stage — Drama Colloquium Notes",
          script: [
            {
              qId: "c2-t4-q5",
              speaker: "Prof. Rosalind Mercer",
              voice: "female_uk",
              text: "Commercial producers routinely assume paying audiences crave tidy catharsis before the house lights come up. Yet box-office evidence across Europe tells a subtler story: spectators keep returning to plays that offer productive discomfort—the lingering friction that turns a silent train ride home into an argument with friends."
            },
            {
              qId: "c2-t4-q6",
              speaker: "Prof. Rosalind Mercer",
              voice: "female_uk",
              text: "Of course, yesterday's innovation hardens briskly into today's mannerism. A decade ago, critics hailed onstage handheld cameras projecting towering close-ups onto bare concrete as electrifyingly radical; now they mostly function as theatrical wallpaper whenever a director loses nerve in a dialogue scene."
            },
            {
              qId: "c2-t4-q7",
              speaker: "Prof. Rosalind Mercer",
              voice: "female_uk",
              text: "Small wonder traditional reviewers still bristle at Pinteresque pauses. Accustomed to brisk exposition, they mistake tactical silence for narrative lag, missing the quiet power struggles detonating beneath an ordinary request for sugar."
            },
            {
              qId: "c2-t4-q8",
              speaker: "Prof. Rosalind Mercer",
              voice: "female_uk",
              text: "Remember the National Studio's celebrated 2019 staging of The Harbour? Originally rehearsed with forty minutes of choreographed stillness, trimmed back to twelve in preview, it settled for opening night on an astonishing 27 minutes without a single spoken syllable—and sold out its entire winter run."
            }
          ],
          questions: [
            {
              id: "c2-t4-q5",
              prompt: "Prof. Mercer suggests that contemporary theatregoers often welcome ______ over easy emotional resolution.",
              answer: "productive discomfort",
              accept: ["productive discomfort"],
              hint: "2 words — an unsettling yet rewarding aesthetic feeling",
              evidence: "spectators keep returning to plays that offer productive discomfort",
              skill: "main_idea",
              whyWrong: "Tránh điền cụm 'tidy catharsis' (thứ bị đặt đối lập) hoặc 'lingering friction' (ví dụ diễn giải đi sau dấu gạch ngang).",
              fixTip: "Tìm đối lập trung tâm: 'crave tidy catharsis... Yet... offer [đáp án]'.",
              vocabTags: ["tidy catharsis", "productive discomfort", "lingering friction", "box-office"]
            },
            {
              id: "c2-t4-q6",
              prompt: "Once praised as boldly experimental, ______ have since degenerated into an overused directorial cliché.",
              answer: "handheld cameras",
              accept: ["handheld cameras", "onstage handheld cameras", "hand-held cameras"],
              hint: "2 words — a piece of filming equipment brought onto stage",
              evidence: "A decade ago, critics hailed onstage handheld cameras projecting towering close-ups onto bare concrete as electrifyingly radical; now they mostly function as theatrical wallpaper",
              skill: "distractor",
              whyWrong: "Dễ điền nhầm 'bare concrete' hoặc 'theatrical wallpaper' (phép ẩn dụ chỉ sự sáo mòn chứ không phải thiết bị ban đầu).",
              fixTip: "Đọc kỹ cấu trúc động từ số nhiều 'have since degenerated' để khớp đúng danh từ số nhiều 'handheld cameras'.",
              vocabTags: ["mannerism", "handheld cameras", "theatrical wallpaper", "loses nerve"]
            },
            {
              id: "c2-t4-q7",
              prompt: "Reviewers weaned on conventional pacing frequently misinterpret dramatic pauses as ______.",
              answer: "narrative lag",
              accept: ["narrative lag"],
              hint: "2 words — a slowdown in storytelling momentum",
              evidence: "they mistake tactical silence for narrative lag",
              skill: "paraphrase",
              whyWrong: "Đừng nhầm sang 'brisk exposition' (thói quen cũ) hay 'tactical silence' (cái bị hiểu sai, tương đương 'dramatic pauses').",
              fixTip: "Bắt mẫu 'mistake X for Y' khớp với 'misinterpret X as Y' — X đã có sẵn trên đề, điền Y.",
              vocabTags: ["Pinteresque", "tactical silence", "narrative lag", "exposition"]
            },
            {
              id: "c2-t4-q8",
              prompt: "On opening night in 2019, The Harbour sustained ______ of complete vocal silence.",
              answer: "27 minutes",
              accept: ["27 minutes", "twenty-seven minutes", "27 mins"],
              hint: "A duration in minutes",
              evidence: "it settled for opening night on an astonishing 27 minutes without a single spoken syllable",
              skill: "detail_num",
              whyWrong: "Rất dễ điền nhầm '40 minutes' (bản tập thử) hoặc '12 minutes' (bản chiếu trước preview).",
              fixTip: "Phân tách ba mốc của vở diễn: tập thử (40) → preview (12) → đêm công diễn chính thức (27).",
              vocabTags: ["choreographed stillness", "preview", "opening night", "syllable"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Scholarly Roundtable",
          instructions: "You will hear a discussion hosted by Dr. Evelyn Cho with actor-director Hugh MacLeod and critic Amara Osei on staging, performance and audience reception. For questions 9–12, choose the answer (A, B, C or D) which fits best according to what you hear.",
          script: [
            {
              qId: "c2-t4-q9",
              speaker: "Dr. Evelyn Cho",
              voice: "female_us",
              text: "Hugh, you famously swore you'd never direct in the round, yet the Edinburgh transfer stayed circular. What swayed you?"
            },
            {
              qId: "c2-t4-q9",
              speaker: "Hugh MacLeod",
              voice: "male_uk",
              text: "People keep crediting the acoustic warmth of the venue, and honestly the sound team loved it. What actually flipped me was noticing during a run-through that spectators watching one another across the stage mirror every unspoken hesitation—nobody gets to hide comfortably inside a dark velvet box."
            },
            {
              qId: "c2-t4-q10",
              speaker: "Dr. Evelyn Cho",
              voice: "female_us",
              text: "Amara, why do you bristle whenever marketing teams advertise classical revivals as 'boldly relatable'?"
            },
            {
              qId: "c2-t4-q10",
              speaker: "Amara Osei",
              voice: "female_au",
              text: "Because 'relatable' has become polite shorthand for sanding off anything stubbornly alien about the past. If a sixteenth-century play stops startling us with unfamiliar ethics and obsessions, we've merely dressed contemporary anxiety in borrowed doublets—entertaining enough, perhaps, yet strangely parochial."
            },
            {
              qId: "c2-t4-q11",
              speaker: "Hugh MacLeod",
              voice: "male_uk",
              text: "That echoes what I beg drama students never to do with elusive speeches. Play the contradiction openly; don't telegraph a hidden secret to the back row with meaningful eyebrows. The moment an actor tries to clarify the riddle for us, the line loses half its voltage."
            },
            {
              qId: "c2-t4-q12",
              speaker: "Dr. Evelyn Cho",
              voice: "female_us",
              text: "Speaking of riddles, our box-office survey came back hilariously split: forty-eight per cent called the final scene devastating, forty-five per cent called it infuriating, and barely seven per cent ticked 'satisfactory'."
            },
            {
              qId: "c2-t4-q12",
              speaker: "Amara Osei",
              voice: "female_au",
              text: "A critic's dream."
            },
            {
              qId: "c2-t4-q12",
              speaker: "Dr. Evelyn Cho",
              voice: "female_us",
              text: "Quite. When almost nobody settles for lukewarm approval, the play has clearly struck a nerve worth arguing about."
            }
          ],
          questions: [
            {
              id: "c2-t4-q9",
              prompt: "What ultimately persuaded Hugh to retain the in-the-round staging in Edinburgh?",
              options: [
                "Glowing reports from sound engineers praising the hall's natural acoustics.",
                "Visible crowd reactions heightening shared psychological tension.",
                "A contractual stipulation requiring the Edinburgh transfer to mirror previews.",
                "Substantial savings compared with renting a conventional proscenium theatre."
              ],
              answer: 1,
              evidence: "What actually flipped me was noticing during a run-through that spectators watching one another across the stage mirror every unspoken hesitation",
              skill: "distractor",
              whyWrong: {
                "0": "Âm học tốt chỉ là điều mọi người hay gán ghép ('People keep crediting...'), không phải lý do ông đổi ý.",
                "2": "Đoạn không đề cập hợp đồng chuyển vở.",
                "3": "Không nói gì đến chi phí thuê sân khấu hộp."
              },
              fixTip: "Nghe cấu trúc 'What actually flipped me was...' để loại bỏ bẫy 'acoustic warmth' ngay phía trước.",
              vocabTags: ["in the round", "run-through", "mirror hesitation", "proscenium"]
            },
            {
              id: "c2-t4-q10",
              prompt: "What is Amara's principal objection to promoting classical plays as 'relatable'?",
              options: [
                "It flattens the historical strangeness of older canonical plays.",
                "It deters younger viewers seeking contemporary themes.",
                "It stops designers from trying modern dress.",
                "It makes historical verse taxing for touring casts."
              ],
              answer: 0,
              evidence: "'relatable' has become polite shorthand for sanding off anything stubbornly alien about the past.",
              skill: "main_idea",
              whyWrong: {
                "1": "Bà không nói điều đó làm khán giả trẻ bỏ đi.",
                "2": "Chuyện 'borrowed doublets' chỉ là ẩn dụ ngược về việc khoác áo cổ lên nỗi lo hiện đại.",
                "3": "Không nhắc đến khó khăn học thoại của diễn viên lưu diễn."
              },
              fixTip: "Nắm ẩn dụ 'sanding off anything stubbornly alien' (= mài phẳng mọi yếu tố xa lạ của quá khứ) để thấy ý bao quát.",
              vocabTags: ["sanding off", "stubbornly alien", "parochial", "doublets"]
            },
            {
              id: "c2-t4-q11",
              prompt: "What advice does Hugh give young actors approaching ambiguous dialogue?",
              options: [
                "Ask the playwright to revise unclear passages before rehearsal.",
                "Slow delivery until every clue reaches the back row.",
                "Highlight facial cues so viewers catch the subtext.",
                "Avoid signalling one fixed answer to conflicting lines."
              ],
              answer: 3,
              evidence: "don't telegraph a hidden secret to the back row with meaningful eyebrows. The moment an actor tries to clarify the riddle for us, the line loses half its voltage.",
              skill: "negation",
              whyWrong: {
                "0": "Ông không khuyên đòi biên kịch viết lại thoại.",
                "1": "Ngược lại: không nên kéo dài hay nhấn cho hàng ghế cuối thấy 'bí mật ẩn'.",
                "2": "Đây chính là lỗi 'meaningful eyebrows' mà ông bảo diễn viên *đừng* làm."
              },
              fixTip: "Câu hỏi hỏi điều khuyên nên tránh — nghe động từ cấm 'don't telegraph' và hệ quả 'loses half its voltage'.",
              vocabTags: ["elusive", "telegraph", "riddle", "voltage"]
            },
            {
              id: "c2-t4-q12",
              prompt: "What does Dr. Cho infer from the sharply divided post-show survey?",
              options: [
                "Nearly half the audience misunderstood the final scene entirely.",
                "Most ticket holders favour a gentler rewrite ahead of the next tour.",
                "Sharp polarisation reflects genuine dramatic impact.",
                "Post-show audience surveys lose validity whenever viewers feel provoked."
              ],
              answer: 2,
              evidence: "When almost nobody settles for lukewarm approval, the play has clearly struck a nerve worth arguing about.",
              skill: "inference",
              whyWrong: {
                "0": "Tức giận hay choáng váng không đồng nghĩa hiểu sai nội dung.",
                "1": "Không hề có đề xuất viết lại nhẹ nhàng hơn.",
                "3": "Ngược lại, bà coi số liệu 7% trung lập là bằng chứng rất có ý nghĩa."
              },
              fixTip: "Giải nghĩa thành ngữ 'struck a nerve worth arguing about' đối lập với 'lukewarm approval' (sự khen nhạt nhẽo).",
              vocabTags: ["lukewarm approval", "struck a nerve", "polarisation", "infuriating"]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // TEST 5: Bioethics of Cognitive Enhancement
    // =========================================================================
    {
      id: "c2-t5",
      level: "C2",
      index: 5,
      free: false,
      title: "Bioethics of Cognitive Enhancement",
      topic: "Ethics & Biotechnology",
      durationMin: 20,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1: Short Extracts",
          instructions: "You will hear four short extracts on cognitive enhancement, research ethics and academic fairness. For questions 1–4, choose the answer (A, B, C or D) which fits best according to what you hear.",
          script: [
            {
              qId: "c2-t5-q1",
              speaker: "Dr. Frances Holloway",
              voice: "female_uk",
              text: "The campus rumour mill assumed the ethics committee halted our working-memory trial over heart-rate spikes, or maybe a sudden funding shortfall."
            },
            {
              qId: "c2-t5-q1",
              speaker: "Dr. Eric Morales",
              voice: "male_us",
              text: "Neither held water once the minutes leaked. Our clinical telemetry stayed spotless and the grant was fully escrowed. What tripped the alarm was discovering that half the undergraduate volunteers had signed up because lab instructors hinted participation boosted seminar marks—hardly textbook free consent."
            },
            {
              qId: "c2-t5-q2",
              speaker: "Tamsin Reid",
              voice: "female_au",
              text: "Investors boasted the compound lifts delayed recall by thirty per cent. Is that accurate?"
            },
            {
              qId: "c2-t5-q2",
              speaker: "Dr. Sanjay Kapoor",
              voice: "male_uk",
              text: "Only if you cherry-pick the steepest relative jump in sleep-deprived volunteers. On well-rested adults, raw recall moved from sixty-eight per cent on placebo to seventy-three per cent on active dosing—a modest five percentage-point edge, whereas investors blurred it beside the twenty-two-per-cent jump seen in fatigued night-shift interns."
            },
            {
              qId: "c2-t5-q3",
              speaker: "Prof. Nathan Silver",
              voice: "male_us",
              text: "Universities keep drafting elaborate urine-test bans for off-label stimulants, patting themselves on the back for safeguarding meritocracy."
            },
            {
              qId: "c2-t5-q3",
              speaker: "Dr. Louise Fletcher",
              voice: "female_au",
              text: "Meanwhile the same institutions pack three high-stakes closed-book exams into a single week and reward sheer endurance over reflection. Policing the capsules while preserving the pressure cooker strikes me as curing a fever by smashing the thermometer."
            },
            {
              qId: "c2-t5-q4",
              speaker: "Victor Lindqvist",
              voice: "male_us",
              text: "Our headband gently nudges cortical rhythm during revision, cutting idle pauses so students stay locked on task all evening."
            },
            {
              qId: "c2-t5-q4",
              speaker: "Dr. Harriet Cole",
              voice: "female_uk",
              text: "How wonderfully efficient. I'd almost forgotten that daydreaming and quiet boredom were just annoying bugs waiting for a subscription model to patch them out."
            }
          ],
          questions: [
            {
              id: "c2-t5-q1",
              prompt: "Why did the ethics committee pause the working-memory study?",
              options: [
                "Unexpected cardiovascular spikes turned up among healthy student participants.",
                "External grant funding dried up unexpectedly midway through recruitment.",
                "Internal data leaks exposed the identities of undergraduate volunteers.",
                "Indirect grading pressure undermined voluntary student consent."
              ],
              answer: 3,
              evidence: "half the undergraduate volunteers had signed up because lab instructors hinted participation boosted seminar marks—hardly textbook free consent.",
              skill: "distractor",
              whyWrong: {
                "0": "Các chỉ số lâm sàng hoàn toàn sạch ('clinical telemetry stayed spotless').",
                "1": "Kinh phí vẫn được giữ an toàn trong tài khoản ký quỹ ('fully escrowed').",
                "2": "Chỉ biên bản cuộc họp bị rò rỉ ('minutes leaked'), không phải danh tính sinh viên."
              },
              fixTip: "Nghe nhanh 'Neither held water' để gạch cùng lúc hai giả thuyết nhiễu về tim mạch và tài trợ.",
              vocabTags: ["neither held water", "escrowed", "telemetry", "free consent"]
            },
            {
              id: "c2-t5-q2",
              prompt: "What placebo-adjusted gain did the compound deliver in well-rested adults?",
              options: [
                "Thirty per cent",
                "Twenty-two per cent",
                "Five percentage points",
                "Seventy-three per cent"
              ],
              answer: 2,
              evidence: "raw recall moved from sixty-eight per cent on placebo to seventy-three per cent on active dosing—a modest five percentage-point edge",
              skill: "detail_num",
              whyWrong: {
                "0": "30% là con số quảng cáo của nhà đầu tư dựa trên mức nhảy tương đối bị chọn lọc.",
                "1": "22% là mức tăng ở nhóm thực tập sinh ca đêm thiếu ngủ.",
                "3": "73% là điểm tuyệt đối khi dùng thuốc, chưa trừ nền giả dược 68%."
              },
              fixTip: "Phân biệt tuyệt đối ('73%'), mức tăng tương đối quảng cáo ('30%'), và phần chênh lệch điểm phần trăm sau khi trừ giả dược ('73 - 68 = 5').",
              vocabTags: ["cherry-pick", "placebo", "percentage-point edge", "fatigued"]
            },
            {
              id: "c2-t5-q3",
              prompt: "What is Dr. Fletcher's main criticism of university exam-integrity policies?",
              options: [
                "They police symptoms while ignoring deeper exam pressures.",
                "They stop short of punishing stimulant users harshly.",
                "They rely on unreliable kits rather than invigilators.",
                "They overrate how much endurance helps in closed-book exams."
              ],
              answer: 0,
              evidence: "Policing the capsules while preserving the pressure cooker strikes me as curing a fever by smashing the thermometer.",
              skill: "main_idea",
              whyWrong: {
                "1": "Bà không kêu gọi trừng phạt gắt gao hơn; bà chỉ ra nghịch lý trong thiết kế thi cử.",
                "2": "Hình ảnh 'nhiệt kế' là ẩn dụ chứ không nói máy xét nghiệm nước tiểu sai số.",
                "3": "Ngược lại: hệ thống thi hiện tại đang thưởng rất hậu cho sức bền ('reward sheer endurance')."
              },
              fixTip: "Giải mã ẩn dụ 'curing a fever by smashing the thermometer' = xử lý phần ngọn/triệu chứng mà giữ nguyên gốc bệnh hệ thống.",
              vocabTags: ["pressure cooker", "safeguarding meritocracy", "endurance", "thermometer"]
            },
            {
              id: "c2-t5-q4",
              prompt: "What does Dr. Cole's final remark reveal about her view of the headband?",
              options: [
                "She hopes the subscription drops enough for poorer students.",
                "She wryly rejects treating mental rest as a flaw to fix.",
                "She doubts the wearable tracks cortical rhythm reliably.",
                "She wishes a focus tool existed in her own student days."
              ],
              answer: 1,
              evidence: "I'd almost forgotten that daydreaming and quiet boredom were just annoying bugs waiting for a subscription model to patch them out.",
              skill: "inference",
              whyWrong: {
                "0": "Bà nhắc 'subscription model' để châm biếm thương mại hóa chứ không bàn về trợ giá.",
                "2": "Đoạn không nghi ngờ độ chính xác kỹ thuật của thiết bị.",
                "3": "Câu 'I'd almost forgotten...' là mỉa mai sắc sảo, không phải nuối tiếc cá nhân."
              },
              fixTip: "Nhận diện nghệ thuật mỉa mai bằng ngôn ngữ công nghệ ('annoying bugs... patch them out') áp lên đời sống tinh thần con người.",
              vocabTags: ["cortical rhythm", "patch them out", "wryly", "subscription model"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2: Lecture Sentence Completion",
          instructions: "You will hear a public lecture by Professor Desmond O'Brien on the ethics and governance of cognitive enhancement. For questions 5–8, complete the sentences with a word or short phrase from the recording.",
          formTitle: "Fairness, Agency, and the Augmented Mind — Public Lecture",
          script: [
            {
              qId: "c2-t5-q5",
              speaker: "Prof. Desmond O'Brien",
              voice: "male_uk",
              text: "Every bioethics textbook starts by reassuring readers that medicine merely treats illness while enhancement chases advantage. Neat on paper, perhaps—yet the therapy-enhancement distinction simply refuses to yield a clean moral boundary once borderline conditions like age-related fatigue enter the clinic."
            },
            {
              qId: "c2-t5-q6",
              speaker: "Prof. Desmond O'Brien",
              voice: "male_uk",
              text: "More troubling still is how 'voluntary' upgrades spread through competitive workplaces. No executive orders a pill into your briefcase; instead, what I term silent coercion kicks in—the creeping reality that declining an optional boost gradually looks indistinguishable from lacking commitment."
            },
            {
              qId: "c2-t5-q7",
              speaker: "Prof. Desmond O'Brien",
              voice: "male_uk",
              text: "You can glimpse that dynamic in our longitudinal survey across European law firms. Whereas only 900 trainees responded in the 2012 pilot, our expanded 2019 wave captured 3,400 associates—and nearly a third admitted feeling pressured to keep pace with medicated peers."
            },
            {
              qId: "c2-t5-q8",
              speaker: "Prof. Desmond O'Brien",
              voice: "male_uk",
              text: "That is why any mature regulatory framework must protect more than physical safety or fair exam scoring. Above all, we need to enshrine cognitive liberty—the durable right both to enhance one's own mind safely and, just as vitally, to refuse enhancement without social penalty."
            }
          ],
          questions: [
            {
              id: "c2-t5-q5",
              prompt: "Prof. O'Brien argues that separating therapy from enhancement cannot produce a clear ______.",
              answer: "moral boundary",
              accept: ["moral boundary"],
              hint: "2 words — an ethical dividing line",
              evidence: "the therapy-enhancement distinction simply refuses to yield a clean moral boundary",
              skill: "negation",
              whyWrong: "Tránh điền 'borderline conditions' (ví dụ làm mờ ranh giới) hoặc bỏ sót từ 'boundary' sau 'moral'.",
              fixTip: "Chú ý cụm phủ định nhân hóa 'refuses to yield' tương đương 'cannot produce'.",
              vocabTags: ["therapy-enhancement distinction", "refuses to yield", "moral boundary", "borderline"]
            },
            {
              id: "c2-t5-q6",
              prompt: "When opting out of performance drugs starts seeming like disloyalty, workers experience what he calls ______.",
              answer: "silent coercion",
              accept: ["silent coercion"],
              hint: "2 words — unspoken pressure to conform",
              evidence: "what I term silent coercion kicks in",
              skill: "paraphrase",
              whyWrong: "Cẩn thận nhầm sang 'voluntary upgrades' (cách gọi ban đầu) hoặc 'lacking commitment' (diễn giải đi sau dấu gạch ngang).",
              fixTip: "Đề bài diễn giải lại mệnh đề sau dấu gạch ngang ('opting out... seems like disloyalty' ≈ 'declining... indistinguishable from lacking commitment') để trỏ ngược về cụm 'what I term...'.",
              vocabTags: ["silent coercion", "creeping reality", "indistinguishable", "opt out"]
            },
            {
              id: "c2-t5-q7",
              prompt: "The larger 2019 follow-up study surveyed ______ legal associates across Europe.",
              answer: "3,400",
              accept: ["3,400", "3400", "three thousand four hundred", "three thousand, four hundred"],
              hint: "A four-digit number",
              evidence: "our expanded 2019 wave captured 3,400 associates",
              skill: "detail_num",
              whyWrong: "Dễ điền nhầm con số thí điểm '900' của đợt 2012 thay vì đợt mở rộng 2019.",
              fixTip: "Khoanh cặp năm–số khi nghe khảo sát nhiều đợt: 2012 → 900 trainees; 2019 → 3,400 associates.",
              vocabTags: ["longitudinal survey", "pilot", "associates", "keep pace"]
            },
            {
              id: "c2-t5-q8",
              prompt: "Beyond safety and fairness, Prof. O'Brien insists the law must safeguard ______, including the right to say no.",
              answer: "cognitive liberty",
              accept: ["cognitive liberty"],
              hint: "2 words — freedom over one's own mental state",
              evidence: "Above all, we need to enshrine cognitive liberty—the durable right both to enhance one's own mind safely and, just as vitally, to refuse enhancement without social penalty.",
              skill: "main_idea",
              whyWrong: "Tránh điền cụm phụ 'physical safety' hoặc 'social penalty' (ngược vai trò bảo vệ).",
              fixTip: "Tín hiệu chốt luận điểm 'Above all, we need to enshrine...' luôn dẫn thẳng tới khái niệm lõi của bài.",
              vocabTags: ["enshrine", "cognitive liberty", "social penalty", "durable right"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3: Scholarly Roundtable",
          instructions: "You will hear a discussion moderated by Dr. Kavita Rao with Professor Bernard Ashford and Dr. Mei-Ling Zhou on the ethics of cognitive enhancement. For questions 9–12, choose the answer (A, B, C or D) which fits best according to what you hear.",
          script: [
            {
              qId: "c2-t5-q9",
              speaker: "Dr. Kavita Rao",
              voice: "female_au",
              text: "Bernard, critics insist a chemically boosted degree feels like unearned achievement. Doesn't that instinct deserve respect?"
            },
            {
              qId: "c2-t5-q9",
              speaker: "Prof. Bernard Ashford",
              voice: "male_uk",
              text: "Respect, yes—uncritical canonisation, no. We rarely interrogate whether a quiet library, private tutoring or eight hours of uninterrupted sleep makes an essay 'unearned'. What discomforts people isn't assistance as such, it's assistance that looks suspiciously abrupt rather than comfortably familiar."
            },
            {
              qId: "c2-t5-q10",
              speaker: "Dr. Kavita Rao",
              voice: "female_au",
              text: "Mei-Ling, some campuses advocate a blanket ban coupled with random screening across all faculties."
            },
            {
              qId: "c2-t5-q10",
              speaker: "Dr. Mei-Ling Zhou",
              voice: "female_us",
              text: "I'm deeply wary of that remedy. It doesn't stamp out demand; it merely shoves experimentation underground, replacing supervised pharmacology with unverified tablets bought off encrypted forums—the exact opposite of harm reduction."
            },
            {
              qId: "c2-t5-q11",
              speaker: "Prof. Bernard Ashford",
              voice: "male_uk",
              text: "Mind you, I'm not pretending every new compound is just an extra double espresso. Caffeine is trivial precisely because we already know its ceiling and tolerance curve; novel modulators don't come with centuries of folk data attached. That's why transparency—and not romantic slogans about 'pure effort'—has to guide policy."
            },
            {
              qId: "c2-t5-q12",
              speaker: "Dr. Kavita Rao",
              voice: "female_au",
              text: "Before we wrap up, why did your hospital ethics panel reject offering non-invasive stimulation to healthy doctors on night shifts?"
            },
            {
              qId: "c2-t5-q12",
              speaker: "Dr. Mei-Ling Zhou",
              voice: "female_us",
              text: "Everyone predicted a clash over equipment liability, and insurance brokers certainly dragged their feet. In the end, senior nurses killed the proposal by pointing out that giving fatigued clinicians a headset to push through twelve-hour rosters legitimises dangerous scheduling instead of fixing staffing ratios."
            }
          ],
          questions: [
            {
              id: "c2-t5-q9",
              prompt: "How does Prof. Ashford reframe the objection that enhancement produces 'unearned' success?",
              options: [
                "He thinks private tutoring is worse than medication.",
                "He claims sleep loss neutralises any boost from pills.",
                "He thinks people resent unfamiliar aid, not aid itself.",
                "He urges degrees to stop grading individual effort."
              ],
              answer: 2,
              evidence: "What discomforts people isn't assistance as such, it's assistance that looks suspiciously abrupt rather than comfortably familiar.",
              skill: "paraphrase",
              whyWrong: {
                "0": "Ông chỉ liệt kê gia sư, thư viện yên tĩnh, giấc ngủ như những hỗ trợ quen thuộc không bị chất vấn, không kết tội gia sư tệ hơn thuốc.",
                "1": "Ông không bàn về việc thiếu ngủ triệt tiêu tác dụng thuốc.",
                "3": "Ông không đề nghị bỏ đánh giá nỗ lực cá nhân trong bằng cấp."
              },
              fixTip: "Nghe cấu trúc lật góc nhìn 'isn't assistance as such, it's assistance that...' — đây là khuôn mẫu C2 kinh điển để diễn đạt lại luận điểm.",
              vocabTags: ["canonisation", "interrogate", "unearned", "abrupt"]
            },
            {
              id: "c2-t5-q10",
              prompt: "Why does Dr. Zhou oppose a blanket ban with random screening on campuses?",
              options: [
                "It contravenes international privacy treaties signed by research universities.",
                "It pushes use underground and weakens safety rather than cutting demand.",
                "It overlooks students relying on prescriptions for diagnosed conditions.",
                "It cannot detect encrypted purchases completed entirely outside campus."
              ],
              answer: 1,
              evidence: "It doesn't stamp out demand; it merely shoves experimentation underground, replacing supervised pharmacology with unverified tablets bought off encrypted forums",
              skill: "negation",
              whyWrong: {
                "0": "Bà không nhắc đến điều ước quyền riêng tư quốc tế.",
                "2": "Đoạn hội thoại không đề cập nhóm bệnh nhân có đơn thuốc điều trị.",
                "3": "Diễn đàn mã hóa là nơi mua thuốc không kiểm chứng, không phải vấn đề thiết bị xét nghiệm phát hiện không nổi."
              },
              fixTip: "Theo cặp 'doesn't X; it merely Y' để thấy rõ lý do giải pháp bị gọi là phản tác dụng ('exact opposite of harm reduction').",
              vocabTags: ["blanket ban", "stamp out", "encrypted forums", "harm reduction"]
            },
            {
              id: "c2-t5-q11",
              prompt: "What does Prof. Ashford's comparison with caffeine reveal about his overall stance?",
              options: [
                "He backs evidence-led scrutiny over naive analogies or slogans.",
                "He thinks new neuro-modulators are no riskier than coffee.",
                "He regrets cafes selling espresso during exam periods.",
                "He opposes disclosing tolerance curves for new compounds."
              ],
              answer: 0,
              evidence: "I'm not pretending every new compound is just an extra double espresso. Caffeine is trivial precisely because we already know its ceiling and tolerance curve; novel modulators don't come with centuries of folk data attached. That's why transparency—and not romantic slogans about 'pure effort'—has to guide policy.",
              skill: "inference",
              whyWrong: {
                "1": "Ngược lại: ông phủ định thẳng việc đánh đồng hợp chất mới với cà phê ('I'm not pretending...').",
                "2": "Ông không hề phản đối việc bán espresso mùa thi.",
                "3": "Ông nhấn mạnh sự minh bạch dữ liệu dài hạn, không chống công bố."
              },
              fixTip: "Nhìn hai biên bị ông tự loại bỏ: vừa không ngây thơ coi thuốc như cà phê, vừa không chạy theo khẩu hiệu đạo đức 'pure effort'.",
              vocabTags: ["tolerance curve", "folk data", "pragmatic", "transparency"]
            },
            {
              id: "c2-t5-q12",
              prompt: "What ultimately decided the hospital ethics panel against introducing stimulation headsets for night-shift doctors?",
              options: [
                "Brokers refused to underwrite device malfunction claims.",
                "Studies showed headsets raised errors after midnight.",
                "Junior doctors threatened to boycott the pilot.",
                "Nurses warned it would excuse unsafe twelve-hour shifts."
              ],
              answer: 3,
              evidence: "senior nurses killed the proposal by pointing out that giving fatigued clinicians a headset to push through twelve-hour rosters legitimises dangerous scheduling instead of fixing staffing ratios.",
              skill: "distractor",
              whyWrong: {
                "0": "Các nhà môi giới bảo hiểm đúng là chần chừ ('dragged their feet'), nhưng không phải lý do chốt hạ bác đề xuất.",
                "1": "Không có bằng chứng phòng thí nghiệm nào về sai sót lâm sàng sau nửa đêm được nêu.",
                "2": "Đoạn không đề cập bác sĩ dọa tẩy chay."
              },
              fixTip: "Chú ý động từ dứt khoát 'killed the proposal' tách biệt yếu tố gây nhiễu (bảo hiểm) với nguyên nhân quyết định (lập luận của điều dưỡng trưởng).",
              vocabTags: ["dragged their feet", "killed the proposal", "legitimises", "staffing ratios"]
            }
          ]
        }
      ]
    }
  ];
})();

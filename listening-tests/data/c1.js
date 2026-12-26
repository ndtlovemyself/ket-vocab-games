/*
 * CEFR C1 Advanced (CAE) — Original Listening Test Suite
 * 5 tests, 3 parts per test, 12 questions per test (60 questions total).
 * All scripts, prompts, distractors and explanations are 100% original.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.C1 = [
    /* =========================================================================
     * TEST 1 — Algorithmic Journalism & Newsroom Ethics (Media & Technology)
     * ========================================================================= */
    {
      id: "c1-t1",
      level: "C1",
      index: 1,
      free: true,
      title: "Algorithmic Journalism & Newsroom Ethics",
      topic: "Media & Technology",
      durationMin: 15,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1 — Short Extracts: Newsroom Decisions",
          instructions: "Nghe 4 đoạn trao đổi ngắn trong tòa soạn và chọn đáp án đúng nhất (A, B, C hoặc D).",
          script: [
            {
              qId: "c1-t1-q1",
              speaker: "Nadia",
              voice: "female_uk",
              text: "I have to admit, letting the automated desk file overnight earnings briefs freed up two senior reporters for the housing investigation, so on paper it looks like a triumph."
            },
            {
              qId: "c1-t1-q1",
              speaker: "Tomas",
              voice: "male_us",
              text: "On paper, certainly. What unsettles me isn't the odd clumsy phrase—we can copy-edit those out. It's that junior writers stop learning how to sift a messy balance sheet for the buried footnote, which is precisely where the real story hides."
            },
            {
              qId: "c1-t1-q1",
              speaker: "Nadia",
              voice: "female_uk",
              text: "Fair point. If we treat efficiency as an end in itself, we quietly hollow out our own editorial instincts within five years."
            },
            {
              qId: "c1-t1-q2",
              speaker: "Ben",
              voice: "male_au",
              text: "Are we still running that headline-ranking algorithm across the politics vertical? The click-through jump last quarter was hard to argue with."
            },
            {
              qId: "c1-t1-q2",
              speaker: "Priya",
              voice: "female_us",
              text: "We pulled it from politics in April after readers complained the tone bordered on sensationalism. For a fortnight we tested lowering its weight to forty percent, thinking that might soften the edge, yet the headlines still flattened nuance."
            },
            {
              qId: "c1-t1-q2",
              speaker: "Ben",
              voice: "male_au",
              text: "So you scrapped the software altogether?"
            },
            {
              qId: "c1-t1-q2",
              speaker: "Priya",
              voice: "female_us",
              text: "Not quite—it now stays exclusively on live sports and market round-ups, and even there we swapped the click-through goal for average reading time."
            },
            {
              qId: "c1-t1-q3",
              speaker: "Simon",
              voice: "male_uk",
              text: "Look, the documentary team wants to recreate a twenty-second quote from the 1978 parliamentary transcript using synthetic voice cloning, purely because the original tape has decayed."
            },
            {
              qId: "c1-t1-q3",
              speaker: "Helena",
              voice: "female_au",
              text: "From a strictly statutory perspective, you'd probably scrape past copyright and defamation, since it's public record. That said, legal clearance is hardly the bar we answer to."
            },
            {
              qId: "c1-t1-q3",
              speaker: "Simon",
              voice: "male_uk",
              text: "Even if we preface it with a spoken disclaimer explaining it's reconstructed?"
            },
            {
              qId: "c1-t1-q3",
              speaker: "Helena",
              voice: "female_au",
              text: "Listeners rarely retain caveats once the audio starts sounding authentic. I can't endorse publishing a simulated voice when a plain human reader preserves the transcript without blurring reality."
            },
            {
              qId: "c1-t1-q4",
              speaker: "David",
              voice: "male_us",
              text: "When we floated personalised morning newsletters, half the desk accused us of building miniature echo chambers tailored to readers' existing prejudices."
            },
            {
              qId: "c1-t1-q4",
              speaker: "Mei",
              voice: "female_uk",
              text: "Which would have been valid if the model only chased past clicks. Instead, the whole redesign hinges on routing residents to neighbourhood council votes, school budgets, and planning notices tied to their postcode."
            },
            {
              qId: "c1-t1-q4",
              speaker: "David",
              voice: "male_us",
              text: "So the aim isn't necessarily to maximise time spent on the app, but to reconnect scattered subscribers with civic decisions they'd otherwise miss?"
            },
            {
              qId: "c1-t1-q4",
              speaker: "Mei",
              voice: "female_uk",
              text: "Exactly—hyper-local accountability rather than algorithmic comfort food."
            }
          ],
          questions: [
            {
              id: "c1-t1-q1",
              prompt: "What is Tomas's underlying concern about automating routine financial briefs?",
              options: [
                "It will immediately cause factual errors in published earnings reports.",
                "It risks eroding essential investigative skills among less experienced journalists.",
                "It has failed to save enough senior staff time to justify its licensing cost.",
                "It produces prose that copy editors find too time-consuming to revise."
              ],
              answer: 1,
              skill: "inference",
              evidence: "junior writers stop learning how to sift a messy balance sheet for the buried footnote",
              whyWrong: {
                0: "Tomas không hề nhắc đến lỗi sai sự kiện xuất hiện ngay trong bài báo tài chính.",
                2: "Ngược lại, Nadia xác nhận công cụ đã giải phóng được hai phóng viên kỳ cựu cho loạt điều tra nhà ở.",
                3: "Tomas nói rõ những câu vụng về không phải điều làm anh lo ngại vì biên tập viên có thể sửa được."
              },
              fixTip: "Khi câu hỏi dùng 'underlying concern', hãy nghe phần đối lập sau cấu trúc 'What unsettles me isn't X... It's Y' để bắt đúng mối lo sâu xa.",
              vocabTags: ["hollow out", "editorial instincts", "sift a balance sheet"]
            },
            {
              id: "c1-t1-q2",
              prompt: "How is the headline-ranking algorithm currently being used in the newsroom?",
              options: [
                "It has been suspended across every section pending a full ethical audit.",
                "It operates on politics stories but with its influence capped at forty percent.",
                "It is restricted to sports and markets, optimising for reading duration instead of clicks.",
                "It selects breaking politics headlines while leaving tone checks to junior editors."
              ],
              answer: 2,
              skill: "distractor",
              evidence: "it now stays exclusively on live sports and market round-ups, and even there we swapped the click-through goal for average reading time",
              whyWrong: {
                0: "Phương án này sai vì Priya phủ định việc gỡ bỏ hoàn toàn phần mềm ('Not quite').",
                1: "Mức 40% chỉ là thử nghiệm kéo dài hai tuần trước đó và đã thất bại trong việc giữ sắc thái.",
                3: "Công cụ đã bị rút khỏi mục chính trị từ tháng Tư do phản ứng về giọng điệu giật gân."
              },
              fixTip: "Ghi nhanh các mốc thời gian quá khứ (last quarter, for a fortnight) và hiện tại (now stays exclusively) để tránh chọn nhầm phương án thử nghiệm cũ.",
              vocabTags: ["click-through", "flatten nuance", "exclusively"]
            },
            {
              id: "c1-t1-q3",
              prompt: "Why does Helena refuse to approve the synthetic recreation of the 1978 quote?",
              options: [
                "It clearly violates current defamation statutes governing parliamentary records.",
                "The original transcript lacks sufficient verification to be quoted publicly.",
                "Adding a spoken disclaimer is impractical within a twenty-second audio segment.",
                "Even with warnings, cloned audio can deceive listeners about what is genuine."
              ],
              answer: 3,
              skill: "negation",
              evidence: "Listeners rarely retain caveats once the audio starts sounding authentic",
              whyWrong: {
                0: "Helena nói góc độ pháp lý có thể vượt qua ('probably scrape past copyright and defamation'), không hề vi phạm rõ ràng.",
                1: "Nội dung là biên bản quốc hội công khai ('public record'), không có nghi vấn về tính xác thực của văn bản gốc.",
                2: "Không có ý nào nói lời rào đón khó lồng vào thời lượng hai mươi giây; vấn đề là khán giả ít khi nhớ lời cảnh báo đó."
              },
              fixTip: "Chú ý từ phủ định ẩn như 'rarely retain caveats' và 'hardly the bar' — chúng cho biết điều luật hợp lệ vẫn chưa đạt chuẩn đạo đức tòa soạn.",
              vocabTags: ["statutory perspective", "caveat", "blurring reality"]
            },
            {
              id: "c1-t1-q4",
              prompt: "What is the primary purpose of the redesigned personalised newsletter?",
              options: [
                "To steer local readers toward concrete civic issues relevant to where they live.",
                "To boost daily app engagement by surfacing topics aligned with past clicks.",
                "To replace municipal council reporting with automated neighbourhood alerts.",
                "To eliminate editorial involvement from selecting regional opinion columns."
              ],
              answer: 0,
              skill: "main_idea",
              evidence: "the whole redesign hinges on routing residents to neighbourhood council votes, school budgets, and planning notices tied to their postcode",
              whyWrong: {
                1: "Mei bác bỏ cách làm chạy theo lượt nhấp cũ và nhấn mạnh mục tiêu không phải tối đa hóa thời gian dùng app.",
                2: "Bản tin dẫn người đọc tới các cuộc bỏ phiếu và ngân sách địa phương chứ không thay thế phóng sự hội đồng thành phố.",
                3: "Đoạn hội thoại không hề nhắc đến việc loại bỏ biên tập viên khỏi chuyên mục bình luận."
              },
              fixTip: "Bám vào cụm từ khóa chốt ý 'the whole redesign hinges on...' và câu tóm lược cuối 'hyper-local accountability' để nắm mục đích chính.",
              vocabTags: ["echo chamber", "civic accountability", "hinges on"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2 — Keynote Extract: Transparency Audits",
          instructions: "Nghe trích đoạn bài thuyết trình về kiểm toán minh bạch trong tòa soạn tự động và điền từ/cụm từ chính xác (tối đa 3 từ hoặc số).",
          formTitle: "Automated Newsroom Governance — Audit Summary",
          script: [
            {
              qId: "c1-t1-q5",
              speaker: "Dr. Hannah Osei",
              voice: "female_uk",
              text: "When we began auditing regional news cooperatives across Northern Europe last year, many executives estimated automation touched barely nineteen percent of output, whereas independent logs revealed that 38% of regional bulletins were being drafted without initial human prose—leaving sixty-two percent entirely staff-written."
            },
            {
              qId: "c1-t1-q6",
              speaker: "Dr. Hannah Osei",
              voice: "female_uk",
              text: "Having mapped that hidden volume, our next priority was accountability. Simply stamping a story with 'assisted by AI' proved too vague to help fact-checkers, so editors now mandate a machine-readable audit trail showing every source dataset, prompt version, and confidence threshold tied to the generated draft."
            },
            {
              qId: "c1-t1-q7",
              speaker: "Dr. Hannah Osei",
              voice: "female_uk",
              text: "Early pilots stumbled because managers obsessed over turnaround speed—shaving four minutes off wire copy while missing subtle attribution errors. Six months into the review, we deliberately pivoted our core performance benchmark to the correction rate, treating any drop in post-publication retractions as the true sign of maturity."
            },
            {
              qId: "c1-t1-q8",
              speaker: "Dr. Hannah Osei",
              voice: "female_uk",
              text: "Finally, contentious stories involving public funds cannot be cleared instantaneously. Even after automated drafting and sub-editing, high-risk pieces enter a mandatory 72 hours holding archive—unless a legal threat demands immediate takedown—before the underlying training snapshots are purged."
            }
          ],
          questions: [
            {
              id: "c1-t1-q5",
              prompt: "Independent logs showed that ______ of regional bulletins were initially drafted automatically.",
              answer: "38%",
              accept: ["38%", "38 percent", "thirty-eight percent", "thirty eight percent"],
              hint: "tỷ lệ phần trăm (số hoặc chữ)",
              skill: "detail_num",
              evidence: "independent logs revealed that 38% of regional bulletins were being drafted without initial human prose",
              whyWrong: "Thí sinh rất dễ ghi nhầm 19% (con số ước tính chủ quan của lãnh đạo) hoặc 62% (tỷ lệ bài vẫn do nhân sự viết toàn bộ).",
              fixTip: "Trước khi ghi phần trăm, hãy xác định chủ ngữ đang gắn với số liệu nào: 'estimated' (19%), 'automated' (38%), hay 'staff-written' (62%).",
              vocabTags: ["independent logs", "regional bulletins", "human prose"]
            },
            {
              id: "c1-t1-q6",
              prompt: "Instead of vague labels, editors now require a detailed ______ documenting datasets and prompt versions.",
              answer: "audit trail",
              accept: ["audit trail", "machine-readable audit trail"],
              hint: "cụm danh từ (2–3 từ)",
              skill: "paraphrase",
              evidence: "editors now mandate a machine-readable audit trail showing every source dataset, prompt version, and confidence threshold",
              whyWrong: "Cụm 'assisted by AI' là nhãn gắn chung chung đã bị chứng minh là quá mơ hồ, không phải thứ biên tập viên bắt buộc hiện nay.",
              fixTip: "Tìm cách diễn đạt đồng nghĩa của 'require' ('mandate') và 'documenting' ('showing') để khoanh vùng đúng cụm danh từ đi sau.",
              vocabTags: ["audit trail", "mandate", "confidence threshold"]
            },
            {
              id: "c1-t1-q7",
              prompt: "After six months, the newsroom shifted its primary evaluation metric to the ______.",
              answer: "correction rate",
              accept: ["correction rate"],
              hint: "cụm danh từ (2 từ)",
              skill: "distractor",
              evidence: "we deliberately pivoted our core performance benchmark to the correction rate",
              whyWrong: "Phương án nhiễu là 'turnaround speed' — chỉ số cũ từng bị các quản lý ám ảnh trong giai đoạn thử nghiệm đầu tiên.",
              fixTip: "Chú ý động từ chuyển hướng 'pivoted... to' vì nó thay thế trực tiếp cho mục tiêu cũ ('obsessed over turnaround speed').",
              vocabTags: ["turnaround speed", "correction rate", "retractions"]
            },
            {
              id: "c1-t1-q8",
              prompt: "High-risk public-finance articles must remain inside a holding archive for ______ before snapshots are deleted.",
              answer: "72 hours",
              accept: ["72 hours", "seventy-two hours", "seventy two hours"],
              hint: "khoảng thời gian (số giờ)",
              skill: "detail_num",
              evidence: "high-risk pieces enter a mandatory 72 hours holding archive",
              whyWrong: "Dễ nhầm số phút tiết kiệm ở ý trước ('four minutes') hoặc khoảng thời gian sáu tháng ('Six months') của đợt đánh giá.",
              fixTip: "Đọc kỹ đơn vị thời gian được yêu cầu phía sau chỗ trống và gắn mốc 'mandatory... holding archive' trực tiếp với '72 hours'.",
              vocabTags: ["holding archive", "mandatory", "purged"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3 — Radio Seminar: Machine Curation & Democracy",
          instructions: "Nghe buổi tọa đàm chuyên sâu giữa người dẫn chương trình và hai khách mời, sau đó chọn đáp án đúng nhất (A, B, C hoặc D).",
          script: [
            {
              qId: "c1-t1-q9",
              speaker: "Marcus Bell",
              voice: "male_us",
              text: "Welcome back to Media Inquiry. Critics often claim algorithmic curation simply mirrors public appetite without editorial interference. Professor Kowalski, why do you push back so sharply against that framing?"
            },
            {
              qId: "c1-t1-q9",
              speaker: "Prof. Nadia Kowalski",
              voice: "female_uk",
              text: "Because calling a ranking system neutral confuses mathematical automation with objectivity. Every time engineers choose which signal to reward—say, rapid replies over sustained reading—they encode a value judgement about what counts as worthy journalism. It isn't bias vanishing; it's editorial discretion migrating out of sight."
            },
            {
              qId: "c1-t1-q10",
              speaker: "Daniel Cho",
              voice: "male_au",
              text: "I'd extend Nadia's point to how citizens experience the feed itself. Platforms pride themselves on frictionless consumption—serving the next headline before you've finished questioning the last. Yet democratic deliberation actually depends on mild discomfort, on pausing over evidence that complicates your preferred narrative."
            },
            {
              qId: "c1-t1-q10",
              speaker: "Marcus Bell",
              voice: "male_us",
              text: "Surely audiences would migrate elsewhere if a news app deliberately slowed them down?"
            },
            {
              qId: "c1-t1-q10",
              speaker: "Daniel Cho",
              voice: "male_au",
              text: "Perhaps a slice of casual browsers would, though subscribers paying for depth already resent being treated like distracted shoppers."
            },
            {
              qId: "c1-t1-q11",
              speaker: "Marcus Bell",
              voice: "male_us",
              text: "Then what about open-source transparency? Several European coalitions insist publishing algorithmic weights resolves the legitimacy deficit."
            },
            {
              qId: "c1-t1-q11",
              speaker: "Prof. Nadia Kowalski",
              voice: "female_uk",
              text: "Don't get me wrong, releasing code helps specialist watchdogs spot glaring skews. However, transparency is nowhere near sufficient on its own to guarantee fairness, partly because adaptive systems shift continuously with live user behaviour and partly because raw weights reveal virtually nothing about the commercial incentives steering the wider platform."
            },
            {
              qId: "c1-t1-q12",
              speaker: "Daniel Cho",
              voice: "male_au",
              text: "Which brings us to the awkward truth about self-regulation boards. Publishers keep appointing eminent advisory panels, complete with glossy annual charters, yet those panels rarely hold veto power over revenue-linked recommendation experiments."
            },
            {
              qId: "c1-t1-q12",
              speaker: "Marcus Bell",
              voice: "male_us",
              text: "So as long as ad auctions reward outrage, even the best-intentioned newsroom charter risks functioning more as reputational insulation than an actual brake on behaviour?"
            },
            {
              qId: "c1-t1-q12",
              speaker: "Prof. Nadia Kowalski",
              voice: "female_uk",
              text: "To put it charitably, yes—voluntary principles seldom outlast a bruising quarterly forecast."
            }
          ],
          questions: [
            {
              id: "c1-t1-q9",
              prompt: "What does Professor Kowalski argue is fundamentally flawed about viewing algorithmic curation as neutral?",
              options: [
                "Engineers deliberately programme political slants to polarise audiences.",
                "Public appetite changes too rapidly for any automated model to reflect fairly.",
                "Algorithmic rankings remain incapable of measuring sustained reading time accurately.",
                "Mathematical automation merely obscures subjective value judgements behind hidden criteria."
              ],
              answer: 3,
              skill: "main_idea",
              evidence: "It isn't bias vanishing; it's editorial discretion migrating out of sight",
              whyWrong: {
                0: "Bà không cáo buộc kỹ sư cố tình cài đặt thiên kiến chính trị để gây chia rẽ mà nói về việc mã hóa các đánh giá giá trị.",
                1: "Bà không bàn về tốc độ thay đổi thị hiếu công chúng như nguyên nhân làm hỏng tính trung lập.",
                2: "Ngược lại, bà nêu tốc độ phản hồi so với thời gian đọc sâu như những tín hiệu mà kỹ sư hoàn toàn có thể lựa chọn."
              },
              fixTip: "Khi nghe khái niệm trừu tượng, hãy nối câu giải thích đầu ('encode a value judgement') với hình ảnh chốt ý cuối ('migrating out of sight').",
              vocabTags: ["editorial discretion", "value judgement", "objectivity"]
            },
            {
              id: "c1-t1-q10",
              prompt: "What consequence of 'frictionless consumption' does Daniel Cho highlight?",
              options: [
                "Readers lose opportunities to confront information that challenges their assumptions.",
                "Subscribers cancel digital memberships because news feeds feel overly sluggish.",
                "Journalists are pressured to publish unverified breaking news without pausing.",
                "News platforms prioritise long-form investigations over casual headline scanning."
              ],
              answer: 0,
              skill: "paraphrase",
              evidence: "democratic deliberation actually depends on mild discomfort, on pausing over evidence that complicates your preferred narrative",
              whyWrong: {
                1: "Cho cho rằng người trả phí mua chiều sâu thực tế khó chịu khi bị đối xử như khách lướt vội, không phải bỏ đi vì web chậm.",
                2: "Câu nói tập trung vào trải nghiệm tiếp nhận của công dân ('how citizens experience the feed'), không phải áp lực lên phóng viên.",
                3: "Ngược lại, luồng tin trơn tru đẩy tiêu đề mới trước khi người đọc kịp đặt câu hỏi, trái hẳn với đọc sâu."
              },
              fixTip: "Nhận diện cặp diễn đạt đồng nghĩa: 'evidence that complicates your preferred narrative' tương ứng 'information that challenges their assumptions'.",
              vocabTags: ["frictionless consumption", "deliberation", "preferred narrative"]
            },
            {
              id: "c1-t1-q11",
              prompt: "Why is Professor Kowalski sceptical that open-source algorithms alone can ensure fairness?",
              options: [
                "Independent watchdogs lack the technical expertise to audit published source code.",
                "Publishing weights inadvertently enables malicious actors to manipulate news rankings.",
                "Static code releases cannot capture live adaptation or underlying business pressures.",
                "European coalitions have rejected any mandate requiring platforms to disclose data."
              ],
              answer: 2,
              skill: "negation",
              evidence: "transparency is nowhere near sufficient on its own to guarantee fairness, partly because adaptive systems shift continuously with live user behaviour",
              whyWrong: {
                0: "Bà công nhận công bố mã giúp cơ quan giám sát chuyên môn phát hiện lệch lạc rõ rệt ('helps specialist watchdogs spot glaring skews').",
                1: "Rủi ro bị kẻ xấu thao túng thứ hạng không hề được nhắc đến trong phần tranh luận này.",
                3: "Ngược lại, các liên minh châu Âu đang thúc đẩy việc công bố trọng số thuật toán."
              },
              fixTip: "Cẩn trọng với cụm nhượng bộ 'Don't get me wrong' — câu phủ định trọng tâm thực sự nằm sau 'However, transparency is nowhere near sufficient...'.",
              vocabTags: ["nowhere near sufficient", "glaring skews", "adaptive systems"]
            },
            {
              id: "c1-t1-q12",
              prompt: "What do the speakers imply about the news industry's voluntary advisory panels?",
              options: [
                "They have successfully halted several high-risk ad auction experiments this year.",
                "They primarily protect corporate reputations when financial targets conflict with ethics.",
                "They require statutory backing only during severe economic downturns.",
                "They outperform independent regulators because publishers appoint seasoned editors."
              ],
              answer: 1,
              skill: "inference",
              evidence: "voluntary principles seldom outlast a bruising quarterly forecast",
              whyWrong: {
                0: "Cho nhấn mạnh các hội đồng này hiếm khi có quyền phủ quyết đối với thử nghiệm đề xuất gắn liền doanh thu.",
                2: "Không có ý nào nói chúng chỉ cần luật định hỗ trợ trong suy thoái kinh tế nghiêm trọng.",
                3: "Thái độ của cả ba diễn giả đều hoài nghi, không hề đánh giá hội đồng tự quản vượt trội hơn cơ quan quản lý độc lập."
              },
              fixTip: "Nắm bắt giọng điệu châm biếm nhẹ nhàng ('To put it charitably', 'reputational insulation') để suy ra sự thiếu hiệu lực thực tế.",
              vocabTags: ["reputational insulation", "veto power", "bruising forecast"]
            }
          ]
        }
      ]
    },

    /* =========================================================================
     * TEST 2 — Behavioral Economics & Public Nudges (Economics & Policy)
     * ========================================================================= */
    {
      id: "c1-t2",
      level: "C1",
      index: 2,
      free: true,
      title: "Behavioral Economics & Public Nudges",
      topic: "Economics & Policy",
      durationMin: 16,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1 — Short Extracts: Policy & Choice Architecture",
          instructions: "Nghe 4 đoạn trao đổi về chính sách công theo kinh tế học hành vi và chọn đáp án đúng nhất (A, B, C hoặc D).",
          script: [
            {
              qId: "c1-t2-q1",
              speaker: "Rachel",
              voice: "female_uk",
              text: "Switching the municipal pension scheme to automatic enrolment raised participation overnight, though the opposition keeps labelling it soft coercion."
            },
            {
              qId: "c1-t2-q1",
              speaker: "Samir",
              voice: "male_us",
              text: "I'd push back on that term. Nobody is barred from leaving with two clicks. What defaults actually do is harness human inertia so that procrastination stops penalising people who always intended to save anyway."
            },
            {
              qId: "c1-t2-q1",
              speaker: "Rachel",
              voice: "female_uk",
              text: "True, though whether someone remains opted in out of intention or sheer fatigue is harder to disentangle."
            },
            {
              qId: "c1-t2-q2",
              speaker: "Oliver",
              voice: "male_au",
              text: "Did those real-time SMS alerts reminding drivers of peak congestion fees actually shift commuters onto the tram?"
            },
            {
              qId: "c1-t2-q2",
              speaker: "Aisha",
              voice: "female_uk",
              text: "Hardly moved the needle on solo peak trips, to be blunt. The texts weren't framed as penalties—just neutral travel-time comparisons—and off-peak traffic didn't dip noticeably either. People without viable bus links can't nudge their way around a missing rail line."
            },
            {
              qId: "c1-t2-q2",
              speaker: "Oliver",
              voice: "male_au",
              text: "So information alone collapses when the infrastructure leaves drivers trapped?"
            },
            {
              qId: "c1-t2-q2",
              speaker: "Aisha",
              voice: "female_uk",
              text: "Pretty much—it highlights frustration without offering an exit."
            },
            {
              qId: "c1-t2-q3",
              speaker: "Gemma",
              voice: "female_au",
              text: "Every café chain in the district now prints calorie totals beside sandwiches, yet our footfall survey shows pastry sales haven't budged."
            },
            {
              qId: "c1-t2-q3",
              speaker: "Leo",
              voice: "male_uk",
              text: "I can't say I'm stunned. If you've got four minutes before catching a train, numerical clarity rarely overrides habit, exhaustion, or a roaring sweet tooth."
            },
            {
              qId: "c1-t2-q3",
              speaker: "Gemma",
              voice: "female_au",
              text: "And yet ministries still treat menu labelling as a flagship public-health win."
            },
            {
              qId: "c1-t2-q3",
              speaker: "Leo",
              voice: "male_uk",
              text: "Because publishing numbers is cheap and photographs nicely at press briefings."
            },
            {
              qId: "c1-t2-q4",
              speaker: "Karen",
              voice: "female_us",
              text: "Refresh my memory on the hospital antibiotic trial—was it the quarterly training workshops that trimmed unnecessary prescriptions?"
            },
            {
              qId: "c1-t2-q4",
              speaker: "Mateo",
              voice: "male_au",
              text: "No, those workshops barely shifted baseline prescribing, and we scrapped the waiting-room pledge poster halfway through because clinicians felt patronised by it."
            },
            {
              qId: "c1-t2-q4",
              speaker: "Karen",
              voice: "female_us",
              text: "Then what actually delivered the drop?"
            },
            {
              qId: "c1-t2-q4",
              speaker: "Mateo",
              voice: "male_au",
              text: "Quiet monthly emails comparing each doctor's prescribing rate against the top-performing tenth of their peers—no public shaming, just a concrete social benchmark."
            }
          ],
          questions: [
            {
              id: "c1-t2-q1",
              prompt: "How does Samir defend automatic pension enrolment against accusations of coercion?",
              options: [
                "Employees are free to withdraw easily while defaults turn procrastination to their advantage.",
                "Workers who decline participation receive compensating tax allowances instead.",
                "Participation drops quickly once citizens realise the savings rate is voluntary.",
                "Most municipal employees were unaware the scheme previously required paperwork."
              ],
              answer: 0,
              skill: "paraphrase",
              evidence: "harness human inertia so that procrastination stops penalising people who always intended to save anyway",
              whyWrong: {
                1: "Đoạn hội thoại không hề nhắc đến ưu đãi thuế bù đắp cho người từ chối tham gia.",
                2: "Ngược lại, tỷ lệ tham gia tăng vọt ngay lập tức và Rachel băn khoăn người ta ở lại do mệt mỏi chứ không nói rút lui nhanh.",
                3: "Samir tập trung vào sức ì và sự trì hoãn, không nói nhân viên thiếu thông tin về thủ tục giấy tờ cũ."
              },
              fixTip: "Đối chiếu cụm học thuật 'harness human inertia' với cách diễn đạt lại 'turn procrastination to their advantage'.",
              vocabTags: ["soft coercion", "inertia", "default option"]
            },
            {
              id: "c1-t2-q2",
              prompt: "What does Aisha conclude about the congestion-fee SMS alert pilot?",
              options: [
                "It drove sharp reductions in off-peak journeys despite unchanged rush-hour queues.",
                "It angered motorists mainly because the wording threatened steep daily fines.",
                "It failed to alter commuting choices meaningfully because practical alternatives were absent.",
                "It succeeded in shifting solo drivers onto buses along newly expanded corridors."
              ],
              answer: 2,
              skill: "negation",
              evidence: "People without viable bus links can't nudge their way around a missing rail line",
              whyWrong: {
                0: "Aisha phủ định rõ: lưu lượng ngoài giờ cao điểm cũng không hề giảm đáng kể ('didn't dip noticeably either').",
                1: "Tin nhắn được diễn đạt trung tính về so sánh thời gian đi lại chứ không đe dọa phạt tiền ('weren't framed as penalties').",
                3: "Phương án này trái ngược hoàn toàn với nhận định 'Hardly moved the needle on solo peak trips'."
              },
              fixTip: "Để ý chuỗi phủ định liên tiếp: 'Hardly moved', 'weren't framed', 'didn't dip', 'can't nudge' — tất cả đều chứng minh thử nghiệm thất bại.",
              vocabTags: ["hardly moved the needle", "viable links", "neutral framing"]
            },
            {
              id: "c1-t2-q3",
              prompt: "What does Leo imply about government enthusiasm for café calorie labelling?",
              options: [
                "Officials remain convinced the labels will lower pastry consumption within months.",
                "Ministers favour the measure primarily because it is inexpensive and visually appealing to promote.",
                "Politicians misunderstand how train commuters read nutritional tables under stress.",
                "Health agencies have hidden survey data proving labels backfire in busy cafés."
              ],
              answer: 1,
              skill: "inference",
              evidence: "publishing numbers is cheap and photographs nicely at press briefings",
              whyWrong: {
                0: "Không có bằng chứng nào nói quan chức chắc chắn doanh số bánh ngọt sẽ giảm trong vài tháng tới.",
                2: "Leo nêu bối cảnh vội vã của người đi tàu để giải thích hành vi khách hàng, không bàn việc chính trị gia đọc sai bảng dinh dưỡng.",
                3: "Đoạn hội thoại không hề nhắc đến việc che giấu dữ liệu khảo sát phản tác dụng."
              },
              fixTip: "Khi người nói buông câu nhận xét châm biếm về truyền thông ('photographs nicely at press briefings'), họ ngụ ý động cơ đánh bóng chính sách giá rẻ.",
              vocabTags: ["footfall survey", "overrides habit", "press briefings"]
            },
            {
              id: "c1-t2-q4",
              prompt: "Which intervention actually reduced unnecessary antibiotic prescriptions?",
              options: [
                "Mandatory quarterly training workshops led by hospital pharmacists.",
                "Waiting-room pledge posters signed publicly by senior clinicians.",
                "Confidential peer-comparison emails benchmarking doctors against top performers.",
                "Publicly published league tables naming clinics with high prescription totals."
              ],
              answer: 2,
              skill: "distractor",
              evidence: "Quiet monthly emails comparing each doctor's prescribing rate against the top-performing tenth of their peers",
              whyWrong: {
                0: "Hội thảo hằng quý hầu như không tạo khác biệt so với mức nền ('barely shifted baseline prescribing').",
                1: "Áp phích cam kết bị hủy giữa chừng vì bác sĩ thấy bị xem thường ('felt patronised').",
                3: "Mateo khẳng định rõ không hề bêu tên công khai ('no public shaming')."
              },
              fixTip: "Khi câu hỏi liệt kê nhiều biện pháp thử nghiệm, gạch bỏ ngay các ý đi kèm 'barely shifted', 'scrapped' và 'no...' để chốt đáp án đúng.",
              vocabTags: ["baseline prescribing", "patronised", "social benchmark"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2 — Podcast Monologue: When Choice Architecture Backfires",
          instructions: "Nghe chuyên gia kinh tế hành vi phân tích những thất bại của 'kiến trúc lựa chọn' và điền từ/cụm từ chính xác.",
          formTitle: "Limits of Public Nudges — Research Notes",
          script: [
            {
              qId: "c1-t2-q5",
              speaker: "Prof. Owen Gallagher",
              voice: "male_uk",
              text: "Consultants often promise twenty-three percent savings from behavioural campaigns, starting from a meagre four percent baseline gain. In our flagship municipal recycling pilot across twelve wards, however, sorting accuracy actually plateaued at 11.5% above the pre-trial average—respectable, yet less than half the headline pitch."
            },
            {
              qId: "c1-t2-q6",
              speaker: "Prof. Owen Gallagher",
              voice: "male_uk",
              text: "Stranger still, total household waste crept upward among early adopters. We initially assumed resident apathy was eroding compliance, and a junior team blamed label confusion, before qualitative interviews uncovered a classic rebound effect known as moral licensing: feeling virtuous about recycling blue bins led households to relax their restraint on disposable packaging."
            },
            {
              qId: "c1-t2-q7",
              speaker: "Prof. Owen Gallagher",
              voice: "male_uk",
              text: "Durability is an equally awkward blind spot. Governments routinely trumpet six-week bursts while ignoring long-horizon data covering two years of drift. Once our modest voucher incentives ceased, we tracked the very same streets for nine months and watched nearly all excess compliance dissolve back to baseline."
            },
            {
              qId: "c1-t2-q8",
              speaker: "Prof. Owen Gallagher",
              voice: "male_uk",
              text: "If behavioural science wants to preserve credibility inside treasury departments, teams must stop cherry-picking triumphant anecdotes. Every publicly funded trial should legally commit to releasing its null results—studies detecting no statistically meaningful effect—alongside every celebrated success."
            }
          ],
          questions: [
            {
              id: "c1-t2-q5",
              prompt: "In the twelve-ward recycling pilot, sorting accuracy rose by ______ over the pre-trial average.",
              answer: "11.5%",
              accept: ["11.5%", "11.5 percent", "eleven point five percent"],
              hint: "số thập phân kèm phần trăm",
              skill: "detail_num",
              evidence: "sorting accuracy actually plateaued at 11.5% above the pre-trial average",
              whyWrong: "Hai con số gây nhiễu là 23% (mức tiết kiệm do bên tư vấn hứa hẹn) và 4% (mức tăng nền nhỏ ban đầu).",
              fixTip: "Nghe kỹ số thập phân 'eleven point five' và từ chuyển ý 'however... actually plateaued at' để lọc bỏ con số quảng cáo.",
              vocabTags: ["plateaued", "headline pitch", "pre-trial average"]
            },
            {
              id: "c1-t2-q6",
              prompt: "Interviews revealed that household waste rebounded due to a psychological effect called ______.",
              answer: "moral licensing",
              accept: ["moral licensing"],
              hint: "cụm danh từ (2 từ)",
              skill: "distractor",
              evidence: "uncovered a classic rebound effect known as moral licensing",
              whyWrong: "Giả thuyết ban đầu bị loại bỏ là 'apathy' (sự thờ ơ) và 'label confusion' (nhầm lẫn nhãn phân loại).",
              fixTip: "Gặp cấu trúc 'initially assumed X... junior team blamed Y, before... uncovered Z', đáp án luôn là Z.",
              vocabTags: ["moral licensing", "rebound effect", "virtuous"]
            },
            {
              id: "c1-t2-q7",
              prompt: "After voucher incentives ended, researchers monitored residents for ______ before compliance faded away.",
              answer: "nine months",
              accept: ["nine months", "9 months"],
              hint: "khoảng thời gian (số tháng)",
              skill: "detail_num",
              evidence: "Once our modest voucher incentives ceased, we tracked the very same streets for nine months",
              whyWrong: "Dễ chọn nhầm 'six weeks' (giai đoạn bùng nổ ngắn hạn chính phủ hay khoe) hoặc 'two years' (khoảng dữ liệu dài hạn bị bỏ qua).",
              fixTip: "Nối trực tiếp mốc thời gian sau khi ưu đãi kết thúc ('Once... ceased, we tracked... for...') để lấy đúng đơn vị tháng.",
              vocabTags: ["voucher incentives", "drift", "excess compliance"]
            },
            {
              id: "c1-t2-q8",
              prompt: "Publicly funded trials should be legally required to publish ______ showing no measurable impact.",
              answer: "null results",
              accept: ["null results"],
              hint: "cụm danh từ (2 từ)",
              skill: "paraphrase",
              evidence: "Every publicly funded trial should legally commit to releasing its null results",
              whyWrong: "Cụm 'triumphant anecdotes' là các câu chuyện thành công bị chọn lọc thiên lệch, ngược nghĩa với thứ cần công bố bổ sung.",
              fixTip: "Ánh xạ 'no statistically meaningful effect' trong bài nói với 'showing no measurable impact' ở đề bài để rút đúng thuật ngữ 'null results'.",
              vocabTags: ["null results", "cherry-picking", "credibility"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3 — In-Depth Interview: Nudges, Paternalism & Consent",
          instructions: "Nghe cuộc phỏng vấn giữa Claire Bennett và hai học giả về đạo đức của chính sách 'cú hích', chọn đáp án đúng nhất (A, B, C hoặc D).",
          script: [
            {
              qId: "c1-t2-q9",
              speaker: "Claire Bennett",
              voice: "female_au",
              text: "Our guests today represent two distinct traditions in policy design. Dr Patel, you've championed 'libertarian paternalism', whereas Dr MacLeod argues it papers over real power imbalances. Where exactly do you part ways?"
            },
            {
              qId: "c1-t2-q9",
              speaker: "Dr. Samir Patel",
              voice: "male_us",
              text: "Simply put, some default always exists—whether chosen by civil servants or left to corporate designers. Steering citizens gently toward long-term health or savings doesn't strip away liberty; it merely refuses to leave architecture purely to profit-maximising retailers."
            },
            {
              qId: "c1-t2-q9",
              speaker: "Dr. Fiona MacLeod",
              voice: "female_uk",
              text: "I concede defaults are unavoidable, Samir. My objection is who gets to define 'citizens' long-term interest' behind closed doors. A regulator's benevolent nudge can easily sideline democratic contestation that taxes or laws are forced to survive in parliament."
            },
            {
              qId: "c1-t2-q10",
              speaker: "Claire Bennett",
              voice: "female_au",
              text: "Isn't there also a practical trade-off when cabinets fall in love with cheap behavioural fixes?"
            },
            {
              qId: "c1-t2-q10",
              speaker: "Dr. Fiona MacLeod",
              voice: "female_uk",
              text: "That's the quiet hazard we seldom confront. Telling households to turn down thermostats by one degree via cheerful smiley-face bills creates the comforting illusion of climate leadership, conveniently deferring politically thorny structural reforms like carbon levies or housing insulation mandates."
            },
            {
              qId: "c1-t2-q11",
              speaker: "Claire Bennett",
              voice: "female_au",
              text: "Dr Patel, critics also contend that once governments print disclaimers saying 'this form uses a nudge', citizens resist it and the whole mechanism collapses. Do your lab results bear that out?"
            },
            {
              qId: "c1-t2-q11",
              speaker: "Dr. Samir Patel",
              voice: "male_us",
              text: "Contrary to the textbook panic, transparency rarely neutralises a genuinely helpful nudge. When people learn an opt-out form aims to boost retirement security, most leave it untouched—not out of deception, mind you, because they actively endorse the goal. Disclaimers only backfire when the nudge serves the agency's self-interest rather than the user's."
            },
            {
              qId: "c1-t2-q12",
              speaker: "Claire Bennett",
              voice: "female_au",
              text: "So, Fiona, would you banish behavioural units from Whitehall and Canberra altogether?"
            },
            {
              qId: "c1-t2-q12",
              speaker: "Dr. Fiona MacLeod",
              voice: "female_uk",
              text: "Hardly—clarity on tax forms and accessible clinic bookings save everyone grief. The lesson isn't to abandon behavioural insight, but to demote it from centre stage to a supporting tool deployed transparently inside policies that citizens have legitimately debated and authorised."
            }
          ],
          questions: [
            {
              id: "c1-t2-q9",
              prompt: "What is the core disagreement between Dr Patel and Dr MacLeod regarding defaults?",
              options: [
                "Whether neutral choice architectures can be designed without corporate involvement.",
                "Whether officials should decide citizens' best interests outside open democratic scrutiny.",
                "Whether behavioural economics performs better in healthcare than in pension reform.",
                "Whether retail stores should be fined for deploying profit-driven layouts."
              ],
              answer: 1,
              skill: "main_idea",
              evidence: "My objection is who gets to define 'citizens' long-term interest' behind closed doors",
              whyWrong: {
                0: "MacLeod đồng ý rằng thiết kế mặc định là điều không thể tránh khỏi ('I concede defaults are unavoidable').",
                2: "Không có sự so sánh hiệu quả giữa y tế và hưu trí trong màn đối đáp này.",
                3: "Cả hai không hề bàn đến chuyện phạt tiền các nhà bán lẻ."
              },
              fixTip: "Khi hai học giả tranh luận, tập trung vào câu nhượng bộ ('I concede...') rồi nghe ngay ý bắt đầu bằng 'My objection is...'.",
              vocabTags: ["libertarian paternalism", "democratic contestation", "behind closed doors"]
            },
            {
              id: "c1-t2-q10",
              prompt: "What does Dr MacLeod suggest about governments promoting low-cost behavioural fixes for climate issues?",
              options: [
                "They empower households to cut energy bills more effectively than insulation schemes.",
                "They generate strong voter backing for stricter carbon taxation within a single term.",
                "They cause widespread public cynicism that immediately increases household heating use.",
                "They give politicians an excuse to postpone tougher, more systemic policy measures."
              ],
              answer: 3,
              skill: "inference",
              evidence: "conveniently deferring politically thorny structural reforms like carbon levies or housing insulation mandates",
              whyWrong: {
                0: "Bà gọi đó là ảo giác dễ chịu ('comforting illusion'), không cho rằng hiệu quả vượt trội hơn cách nhiệt nhà ở.",
                1: "Ý kiến nói ngược lại: chính sách giá rẻ khiến chính phủ trì hoãn thuế carbon khó khăn về mặt chính trị.",
                2: "Đoạn nói không hề nêu việc người dân tăng dùng sưởi do phẫn nộ."
              },
              fixTip: "Các từ mang sắc thái hàm ý như 'comforting illusion' và 'conveniently deferring' thường báo hiệu thái độ phê phán hành động né tránh.",
              vocabTags: ["comforting illusion", "deferring", "thorny reforms"]
            },
            {
              id: "c1-t2-q11",
              prompt: "According to Dr Patel, when do transparency disclaimers cause a nudge to stop working?",
              options: [
                "Whenever citizens discover their initial decision was steered by an opt-out default.",
                "Whenever pension forms mention government agencies instead of independent funds.",
                "Whenever disclaimers explain the underlying psychological bias in technical language.",
                "Whenever the goal behind the nudge benefits the institution rather than the citizen."
              ],
              answer: 3,
              skill: "negation",
              evidence: "Disclaimers only backfire when the nudge serves the agency's self-interest rather than the user's",
              whyWrong: {
                0: "Ông bác bỏ định kiến này: khi người dân hiểu mục tiêu hữu ích, đa phần vẫn giữ nguyên lựa chọn mặc định.",
                1: "Đoạn này không đề cập đến tên gọi của cơ quan chính phủ so với quỹ độc lập.",
                2: "Ngôn ngữ kỹ thuật trong thông báo không được nhắc đến như nguyên nhân phản tác dụng."
              },
              fixTip: "Chú ý cặp câu phủ định–giới hạn: 'rarely neutralises...' đi liền với 'only backfire when...'.",
              vocabTags: ["neutralises", "endorse", "self-interest"]
            },
            {
              id: "c1-t2-q12",
              prompt: "What overarching conclusion does Dr MacLeod reach about behavioural policy units?",
              options: [
                "They should serve as secondary support inside policies validated through public debate.",
                "They should be dissolved because democratic states cannot justify psychological intervention.",
                "They should take full authority over municipal health scheduling and tax administration.",
                "They should operate purely inside academic laboratories rather than government ministries."
              ],
              answer: 0,
              skill: "main_idea",
              evidence: "demote it from centre stage to a supporting tool deployed transparently inside policies that citizens have legitimately debated",
              whyWrong: {
                1: "Bà bác bỏ hoàn toàn ý định giải thể bằng từ 'Hardly' và khen lợi ích đơn giản như đặt lịch phòng khám.",
                2: "Trái ngược với việc trao toàn quyền, bà muốn hạ cấp nó xuống thành công cụ hỗ trợ.",
                3: "Không có đề xuất đẩy các nhóm hành vi rút hẳn về phòng thí nghiệm học thuật."
              },
              fixTip: "Trong câu kết buổi phỏng vấn, cụm tương phản 'isn't to abandon X, but to demote it to Y' luôn chốt lại quan điểm trung dung cuối cùng.",
              vocabTags: ["supporting tool", "demote", "legitimately debated"]
            }
          ]
        }
      ]
    },

    /* =========================================================================
     * TEST 3 — Rewilding Ecosystems & Biodiversity (Science & Ecology)
     * ========================================================================= */
    {
      id: "c1-t3",
      level: "C1",
      index: 3,
      free: false,
      title: "Rewilding Ecosystems & Biodiversity",
      topic: "Science & Ecology",
      durationMin: 16,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1 — Short Extracts: Fieldwork & Restoration",
          instructions: "Nghe 4 đoạn trao đổi về phục hồi sinh thái tự nhiên và chọn đáp án đúng nhất (A, B, C hoặc D).",
          script: [
            {
              qId: "c1-t3-q1",
              speaker: "Fiona",
              voice: "female_uk",
              text: "Three winters ago you threatened to take the wildlife trust to court if a single beaver touched the upper creek. What brought you round?"
            },
            {
              qId: "c1-t3-q1",
              speaker: "Callum",
              voice: "male_au",
              text: "Watching two consecutive February storms wash straight over my neighbours' barns while our valley held the surge behind three leaky wooden dams. I still lose a sliver of wet grazing meadow, mind you, yet saving the main silage barn every winter tips the balance decisively."
            },
            {
              qId: "c1-t3-q1",
              speaker: "Fiona",
              voice: "female_uk",
              text: "So self-preservation achieved what glossy biodiversity brochures couldn't?"
            },
            {
              qId: "c1-t3-q1",
              speaker: "Callum",
              voice: "male_au",
              text: "Put bluntly, flood protection pays the mortgage."
            },
            {
              qId: "c1-t3-q2",
              speaker: "Sora",
              voice: "female_us",
              text: "Our kelp-seeding trial has barely reached twenty-four months and the foundation panel is already hinting we haven't met the canopy targets."
            },
            {
              qId: "c1-t3-q2",
              speaker: "Gareth",
              voice: "male_uk",
              text: "That's the absurdity of transplanting corporate quarterly logic onto cold-water ecology. You don't rebuild a thirty-year marine forest inside a two-year funding envelope, especially when urchin spikes wipe out a whole bay in one warm summer."
            },
            {
              qId: "c1-t3-q2",
              speaker: "Sora",
              voice: "female_us",
              text: "Wait—do we apply for an interim extension or publish early baselines?"
            },
            {
              qId: "c1-t3-q2",
              speaker: "Gareth",
              voice: "male_uk",
              text: "Do both, though I doubt the committee will magically discover patience overnight."
            },
            {
              qId: "c1-t3-q3",
              speaker: "Amira",
              voice: "female_au",
              text: "Did the habitat corridor mapping settle on the old railway embankment between the two reserves?"
            },
            {
              qId: "c1-t3-q3",
              speaker: "Jonas",
              voice: "male_us",
              text: "We favoured that embankment in the draft report, and briefly floated widening the coastal headland strip before acoustic surveys ruled both out—train vibrations and salt spray kept predators away."
            },
            {
              qId: "c1-t3-q3",
              speaker: "Amira",
              voice: "female_au",
              text: "So which linkage made the final cut?"
            },
            {
              qId: "c1-t3-q3",
              speaker: "Jonas",
              voice: "male_us",
              text: "The disused forestry track up along the western ridge. It needs denser hedgerows, sure, yet deer and lynx are already crossing it at dusk."
            },
            {
              qId: "c1-t3-q4",
              speaker: "Chloe",
              voice: "female_uk",
              text: "Half the residents on Cedar Crescent petitioned the council to mow our pocket meadow after complaining it resembled an abandoned plot."
            },
            {
              qId: "c1-t3-q4",
              speaker: "Tariq",
              voice: "male_uk",
              text: "Wait—that's the aesthetic tidiness trap we always hit with urban rewilding. People equate neatly clipped turf with civic care, so spontaneous clover and wild carrot read as neglect unless you frame the border cleanly."
            },
            {
              qId: "c1-t3-q4",
              speaker: "Chloe",
              voice: "female_uk",
              text: "You mean mowing a crisp metre-wide strip around the edge plus adding a wooden plaque explaining the pollinators?"
            },
            {
              qId: "c1-t3-q4",
              speaker: "Tariq",
              voice: "male_uk",
              text: "Precisely—visual cues reassure passers-by that the wildness is deliberate."
            }
          ],
          questions: [
            {
              id: "c1-t3-q1",
              prompt: "What is the main reason Callum now tolerates beavers on his upland farm?",
              options: [
                "Wildlife-trust compensation payments completely offset his lost grazing land.",
                "The council made beaver habitat protection a condition for renewing his tenancy.",
                "Eco-tourism visitors drawn to the creek boosted his seasonal farm income.",
                "Their dams buffered storm surges that would otherwise have flooded his farm buildings."
              ],
              answer: 3,
              skill: "main_idea",
              evidence: "our valley held the surge behind three leaky wooden dams",
              whyWrong: {
                0: "Anh vẫn thừa nhận mất một phần đồng cỏ ẩm ướt ('still lose a sliver of wet grazing meadow'), không có nhắc tới tiền đền bù.",
                1: "Anh đổi ý do lợi ích chống lũ thực tế, không phải áp lực hợp đồng thuê đất.",
                2: "Du lịch sinh thái hoàn toàn không xuất hiện trong lời kể của Callum."
              },
              fixTip: "Chú ý hình ảnh so sánh trực quan giữa nhà kho hàng xóm bị ngập và 'saving the main silage barn' — đó là lý do thực tế nhất.",
              vocabTags: ["tips the balance", "buffer a surge", "grazing meadow"]
            },
            {
              id: "c1-t3-q2",
              prompt: "What attitude does Gareth express toward the foundation panel's review process?",
              options: [
                "Mild relief that the committee is open to reading early baseline data.",
                "Quiet confidence that kelp recovery will accelerate once urchin numbers drop.",
                "Exasperation at short funding horizons applied to slow ecological recovery.",
                "Self-doubt over whether the team chose the wrong coastal bay for seeding."
              ],
              answer: 2,
              skill: "inference",
              evidence: "That's the absurdity of transplanting corporate quarterly logic onto cold-water ecology",
              whyWrong: {
                0: "Gareth nói rất hoài nghi về sự kiên nhẫn của hội đồng ('doubt the committee will magically discover patience overnight').",
                1: "Anh không tỏ ra lạc quan; ngược lại cảnh báo nhím biển có thể quét sạch cả vịnh trong một mùa hè nóng.",
                3: "Anh trách móc logic tài trợ ngắn hạn chứ không nghi ngờ vị trí gieo tảo."
              },
              fixTip: "Các từ đánh giá gay gắt như 'absurdity' và sự đối chiếu 'thirty-year marine forest' vs 'two-year funding envelope' thể hiện rõ sự bức xúc.",
              vocabTags: ["funding envelope", "urchin spikes", "absurdity"]
            },
            {
              id: "c1-t3-q3",
              prompt: "Which route was finally approved as the wildlife corridor between the reserves?",
              options: [
                "The former railway embankment running along the valley floor.",
                "The coastal headland strip broadened by salt-tolerant planting.",
                "The western ridge's abandoned forestry track reinforced with hedgerows.",
                "A newly constructed underground culvert bypassing active train lines."
              ],
              answer: 2,
              skill: "distractor",
              evidence: "The disused forestry track up along the western ridge",
              whyWrong: {
                0: "Đê đường sắt cũ chỉ nằm trong báo cáo nháp và bị loại vì độ rung của tàu hỏa.",
                1: "Dải mũi đất ven biển cũng bị loại vì bụi muối làm thú săn mồi né tránh.",
                3: "Không hề có đề xuất đào đường hầm ngầm qua tuyến tàu."
              },
              fixTip: "Trong câu hỏi lộ trình, đánh dấu nhanh chữ X vào tuyến bị 'ruled both out' và khoanh tròn tuyến cuối cùng trả lời cho 'final cut'.",
              vocabTags: ["wildlife corridor", "ruled out", "disused track"]
            },
            {
              id: "c1-t3-q4",
              prompt: "According to Tariq, why do city residents often mistake pocket meadows for neglect?",
              options: [
                "Wildflowers attract pests whenever councils fail to install wooden fencing.",
                "Residents associate manicured lawns with proper care and order.",
                "Passers-by prefer paved public plazas over seasonal grassy spaces.",
                "Local newspapers routinely criticise unmanaged green verges as fire hazards."
              ],
              answer: 1,
              skill: "paraphrase",
              evidence: "People equate neatly clipped turf with civic care",
              whyWrong: {
                0: "Tariq gợi ý gắn bảng gỗ giới thiệu côn trùng thụ phấn chứ không hề nói cỏ hoang thu hút sâu bệnh.",
                2: "Không có ý nào nói cư dân thích quảng trường lát gạch hơn mảng xanh.",
                3: "Báo chí địa phương và nguy cơ cháy cỏ không xuất hiện trong đoạn trích."
              },
              fixTip: "Đối chiếu cụm 'neatly clipped turf' với 'manicured lawns' để nhận ra phép paraphrase kinh điển của đề C1.",
              vocabTags: ["aesthetic tidiness", "civic care", "visual cues"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2 — Lecture: Trophic Cascades & Peatland Recovery",
          instructions: "Nghe bài giảng về phục hồi đất than bùn và chuỗi thức ăn, điền từ/cụm từ chính xác vào mỗi chỗ trống.",
          formTitle: "Upland Rewilding — Baseline & Carbon Metrics",
          script: [
            {
              qId: "c1-t3-q5",
              speaker: "Dr. Tessa Lindholm",
              voice: "female_au",
              text: "Across the wider river catchment of 9,500 hectares, Phase One successfully rewetted 1,800 hectares of drained bog. For Phase Two, launching next autumn, the partnership has committed to restoring an additional 4,200 hectares of degraded upland peatland."
            },
            {
              qId: "c1-t3-q6",
              speaker: "Dr. Tessa Lindholm",
              voice: "female_au",
              text: "A persistent myth in popular documentaries is that simply withdrawing fences and walking away triggers miracle recovery. Yet a century of compacted drainage ditches means ecosystems will not reverse severe drying through passive neglect; active re-wetting and ditch-blocking remain indispensable at the outset."
            },
            {
              qId: "c1-t3-q7",
              speaker: "Dr. Tessa Lindholm",
              voice: "female_au",
              text: "Expectations around climate accounting also need discipline. Vegetation rebounds visibly within four years, and full structural maturity stretches past thirty years, yet soil sensors confirm it takes roughly fourteen years before a rewetted bog flips decisively from a net carbon emitter into a reliable carbon sink."
            },
            {
              qId: "c1-t3-q8",
              speaker: "Dr. Tessa Lindholm",
              voice: "female_au",
              text: "That shift forced tough budget trade-offs. Our earliest funding draft earmarked thirty percent for timber visitor walkways to boost public support, yet once methane fluctuations emerged, the board reallocated that capital entirely toward continuous hydrological monitoring stations."
            }
          ],
          questions: [
            {
              id: "c1-t3-q5",
              prompt: "Phase Two aims to restore ______ of degraded upland peatland beginning next autumn.",
              answer: "4,200 hectares",
              accept: ["4,200 hectares", "4200 hectares", "4,200", "4200", "four thousand two hundred hectares"],
              hint: "diện tích (kèm đơn vị ha)",
              skill: "detail_num",
              evidence: "the partnership has committed to restoring an additional 4,200 hectares of degraded upland peatland",
              whyWrong: "9,500 ha là tổng lưu vực sông, còn 1,800 ha là diện tích đã hoàn thành ở Giai đoạn Một.",
              fixTip: "Ghi nhanh bảng 3 cột nháp khi nghe: Tổng (9,500) / Phase 1 (1,800) / Phase 2 (4,200) để không điền nhầm giai đoạn.",
              vocabTags: ["catchment", "rewetted", "upland peatland"]
            },
            {
              id: "c1-t3-q6",
              prompt: "Dr Lindholm warns that heavily drained bogs cannot recover from severe drying through ______ alone.",
              answer: "passive neglect",
              accept: ["passive neglect"],
              hint: "cụm danh từ (2 từ)",
              skill: "negation",
              evidence: "ecosystems will not reverse severe drying through passive neglect",
              whyWrong: "Nhiều thí sinh nhầm sang giải pháp đúng ('active re-wetting') thay vì cụm đi sau giới từ phủ định 'will not reverse... through'.",
              fixTip: "Khi câu hỏi có cấu trúc phủ định 'cannot recover... through', hãy tìm chính xác cụm đi sau 'will not...' hoặc 'fail to...'.",
              vocabTags: ["passive neglect", "ditch-blocking", "indispensable"]
            },
            {
              id: "c1-t3-q7",
              prompt: "Soil sensors indicate rewetted bogs require around ______ to shift from emitting carbon to acting as a net sink.",
              answer: "fourteen years",
              accept: ["fourteen years", "14 years"],
              hint: "khoảng thời gian (số năm)",
              skill: "detail_num",
              evidence: "it takes roughly fourteen years before a rewetted bog flips decisively from a net carbon emitter into a reliable carbon sink",
              whyWrong: "Dễ nhầm 'four years' (cây cối mọc lại nhìn bằng mắt) hoặc 'thirty years' (độ trưởng thành cấu trúc hoàn toàn).",
              fixTip: "Phân biệt rõ 'four' (4) và 'fourteen' (14) dựa vào trọng âm cuối '-TEEN' và ngữ cảnh thiết bị đo carbon đất.",
              vocabTags: ["net carbon emitter", "carbon sink", "flips decisively"]
            },
            {
              id: "c1-t3-q8",
              prompt: "Money originally budgeted for timber walkways was redirected to ______.",
              answer: "hydrological monitoring",
              accept: ["hydrological monitoring", "hydrological monitoring stations", "continuous hydrological monitoring stations"],
              hint: "cụm danh từ kỹ thuật (2–3 từ)",
              skill: "distractor",
              evidence: "the board reallocated that capital entirely toward continuous hydrological monitoring stations",
              whyWrong: "Cụm 'timber visitor walkways' là hạng mục dự kiến ban đầu đã bị cắt bỏ chứ không phải nơi tiền được chuyển tới.",
              fixTip: "Động từ 'reallocated... toward' tương đương trực tiếp với 'redirected to' trong đề bài.",
              vocabTags: ["earmarked", "reallocated", "hydrological monitoring"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3 — Panel Seminar: Rewilding in Working Landscapes",
          instructions: "Nghe hội thảo về việc cân bằng phục hồi hoang dã với sản xuất nông nghiệp và chọn đáp án đúng nhất (A, B, C hoặc D).",
          script: [
            {
              qId: "c1-t3-q9",
              speaker: "Elena Price",
              voice: "female_uk",
              text: "Rewilding advocates frequently invoke pre-industrial wilderness as the gold standard. Dr Nair, why does that metaphor make many ecologists uneasy?"
            },
            {
              qId: "c1-t3-q9",
              speaker: "Dr. Priya Nair",
              voice: "female_us",
              text: "Because treating wilderness as an untouched museum piece freezes ecology in an imagined past. Almost every landscape across temperate zones has been shaped by millennia of grazing, fire management, and human migration. Restoring dynamic ecological processes matters far more than recreating a postcard snapshot from 1400."
            },
            {
              qId: "c1-t3-q10",
              speaker: "Martin Hughes",
              voice: "male_au",
              text: "And overlooking people brings real political blowback. Let's be candid: I simply reject blanket percentage targets ordering thirty percent of fertile lowland farmland back into scrub. If we offshore food production to regions clearing rainforests to feed our cities, calling our own valley 'rewilded' is little more than ecological accounting sleight of hand."
            },
            {
              qId: "c1-t3-q11",
              speaker: "Elena Price",
              voice: "female_uk",
              text: "That does echo complaints from rural councils that conservation campaigns are drafted largely inside urban lecture halls—where nobody loses a livelihood when winter access roads wash out or crop margins shrink."
            },
            {
              qId: "c1-t3-q11",
              speaker: "Dr. Priya Nair",
              voice: "female_us",
              text: "I wouldn't lump every urban group together, yet it's fair to say ecological zeal without social consent rarely outlives the next regional election."
            },
            {
              qId: "c1-t3-q12",
              speaker: "Elena Price",
              voice: "female_uk",
              text: "Given those tensions, how should restoration trusts actually judge whether a project is working?"
            },
            {
              qId: "c1-t3-q12",
              speaker: "Martin Hughes",
              voice: "male_au",
              text: "Stop counting just headline predator sightings. Track soil water retention, pollinator diversity, and whether younger farm households can still afford to stay in the parish."
            },
            {
              qId: "c1-t3-q12",
              speaker: "Dr. Priya Nair",
              voice: "female_us",
              text: "I'd sign up to that wholeheartedly. Ecological resilience and viable rural communities aren't competing scorecards—in a crowded continent, they're two sides of the exact same durability metric."
            }
          ],
          questions: [
            {
              id: "c1-t3-q9",
              prompt: "Why does Dr Nair criticise the idea of recreating 'pre-industrial wilderness'?",
              options: [
                "It wrongly portrays nature as a static historic scene unaffected by human activity.",
                "It relies on inaccurate botanical archives dating back to the fifteenth century.",
                "It ignores how rapidly invasive predators overwhelm temperate grasslands.",
                "It makes international tourism boards reluctant to fund long-term conservation."
              ],
              answer: 0,
              skill: "paraphrase",
              evidence: "treating wilderness as an untouched museum piece freezes ecology in an imagined past",
              whyWrong: {
                1: "Bà không hề phê phán độ chính xác của kho lưu trữ thực vật thế kỷ 15.",
                2: "Không có ý nào nói tới loài săn mồi xâm lấn làm quá tải đồng cỏ ôn đới.",
                3: "Ngành du lịch không xuất hiện trong lời lập luận của Dr Nair."
              },
              fixTip: "Liên kết phép ẩn dụ 'untouched museum piece' và 'postcard snapshot' với cụm paraphrase 'static historic scene'.",
              vocabTags: ["museum piece", "dynamic processes", "postcard snapshot"]
            },
            {
              id: "c1-t3-q10",
              prompt: "Why does Martin Hughes oppose fixed percentage rewilding quotas on fertile lowlands?",
              options: [
                "Lowland scrub struggles to regenerate naturally without intensive herbicide control.",
                "Urban consumers refuse to purchase locally sourced cereal crops during winters.",
                "EU subsidies already prevent councils from retiring productive agricultural fields.",
                "Displacing food production abroad simply shifts environmental damage elsewhere."
              ],
              answer: 3,
              skill: "negation",
              evidence: "If we offshore food production to regions clearing rainforests to feed our cities, calling our own valley 'rewilded' is little more than ecological accounting sleight of hand",
              whyWrong: {
                0: "Không có đề cập đến thuốc diệt cỏ hay khó khăn tái sinh cây bụi ở đất thấp.",
                1: "Thói quen mua ngũ cốc mùa đông của cư dân đô thị không xuất hiện trong đoạn nói.",
                2: "Chính sách trợ cấp EU không được Martin viện dẫn làm lý do phản đối."
              },
              fixTip: "Nghe động từ phủ định mạnh 'I simply reject blanket percentage targets' và câu điều kiện 'If we offshore...' giải thích hậu quả.",
              vocabTags: ["blanket targets", "offshore", "sleight of hand"]
            },
            {
              id: "c1-t3-q11",
              prompt: "What does Elena Price imply about many urban-led conservation initiatives?",
              options: [
                "They underestimate the day-to-day financial risks faced by rural residents.",
                "They deliberately exclude university ecologists from regional planning meetings.",
                "They exaggerate how frequently rural winter access roads suffer storm damage.",
                "They win strong rural backing whenever city charities fund local road repairs."
              ],
              answer: 0,
              skill: "inference",
              evidence: "drafted largely inside urban lecture halls—where nobody loses a livelihood when winter access roads wash out",
              whyWrong: {
                1: "Ngược lại, bà ngụ ý các chiến dịch hay được thảo trong giảng đường chứ không loại trừ nhà sinh thái học.",
                2: "Đoạn nói không cáo buộc ai phóng đại thiệt hại đường sá mùa đông.",
                3: "Chưa từng có lời cam kết tài trợ sửa đường hay bằng chứng người dân ủng hộ mạnh."
              },
              fixTip: "Khi người nói nhấn mạnh sự tương phản không gian ('urban lecture halls' vs 'loses a livelihood'), họ ngụ ý điểm mù thực tế của bên hoạch định.",
              vocabTags: ["lecture halls", "livelihood", "ecological zeal"]
            },
            {
              id: "c1-t3-q12",
              prompt: "What measure of success do both guests ultimately agree rewilding projects should adopt?",
              options: [
                "Prioritising iconic predator numbers above agricultural or hydrological metrics.",
                "Tracking both ecological health and the long-term economic viability of rural parishes.",
                "Replacing local conservation trusts with centrally managed national park agencies.",
                "Evaluating land solely on how quickly forest canopy offsets urban carbon output."
              ],
              answer: 1,
              skill: "main_idea",
              evidence: "Ecological resilience and viable rural communities aren't competing scorecards—in a crowded continent, they're two sides of the exact same durability metric",
              whyWrong: {
                0: "Martin khuyên ngưng đếm chỉ mỗi số lần nhìn thấy thú săn mồi nổi bật ('Stop counting just headline predator sightings').",
                2: "Không có đề xuất thay thế quỹ bảo tồn bằng cơ quan công viên quốc gia trung ương.",
                3: "Hai diễn giả đề cao cả độ giữ nước của đất, loài thụ phấn và sinh kế nông hộ chứ không chỉ tán rừng hấp thụ carbon."
              },
              fixTip: "Câu đồng thuận chốt cuối 'I'd sign up to that wholeheartedly' nối thẳng với cụm 'two sides of the exact same durability metric'.",
              vocabTags: ["durability metric", "water retention", "resilience"]
            }
          ]
        }
      ]
    },

    /* =========================================================================
     * TEST 4 — Cognitive Bias in Eyewitness Memory (Psychology & Law)
     * ========================================================================= */
    {
      id: "c1-t4",
      level: "C1",
      index: 4,
      free: false,
      title: "Cognitive Bias in Eyewitness Memory",
      topic: "Psychology & Law",
      durationMin: 17,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1 — Short Extracts: Courtroom & Forensic Psychology",
          instructions: "Nghe 4 đoạn trao đổi liên quan đến tâm lý học lời khai nhân chứng và chọn đáp án đúng nhất (A, B, C hoặc D).",
          script: [
            {
              qId: "c1-t4-q1",
              speaker: "Hannah",
              voice: "female_uk",
              text: "Officers still defend simultaneous police line-ups on the grounds that they wrap up faster and we always caution witnesses that the suspect might not be present."
            },
            {
              qId: "c1-t4-q1",
              speaker: "Dr. Ravi Nair",
              voice: "male_us",
              text: "In practice, that caution rarely inoculates against relative judgement. Put six photographs side by side and witnesses instinctively pick whoever looks most like their fading memory, rather than comparing each face independently against the original event."
            },
            {
              qId: "c1-t4-q1",
              speaker: "Hannah",
              voice: "female_uk",
              text: "Which explains why sequential viewing cuts false identifications so sharply."
            },
            {
              qId: "c1-t4-q2",
              speaker: "Liam",
              voice: "male_au",
              text: "Before switching to cognitive interviewing, how did our detectives usually open a witness debrief?"
            },
            {
              qId: "c1-t4-q2",
              speaker: "Claire",
              voice: "female_us",
              text: "Rapid-fire checklists—height, jacket colour, licence digits—which choked off spontaneous detail. Now we ask witnesses to mentally step back into the lighting, ambient noise, and mood of that evening before uttering a single accusation."
            },
            {
              qId: "c1-t4-q2",
              speaker: "Liam",
              voice: "male_au",
              text: "Does context reinstatement genuinely pull back sharper details?"
            },
            {
              qId: "c1-t4-q2",
              speaker: "Claire",
              voice: "female_us",
              text: "Consistently—provided we stay silent while they pause instead of filling gaps with hints."
            },
            {
              qId: "c1-t4-q3",
              speaker: "Judge Parker",
              voice: "male_uk",
              text: "Frankly, the recurring flaw inside jury rooms isn't bad faith; it's an over-reliance on theatrical courtroom certainty. A witness who speaks briskly and maintains eye contact looks rock-solid, even when the street was pitch-dark and the encounter lasted four seconds."
            },
            {
              qId: "c1-t4-q3",
              speaker: "Dr. Sofia Morales",
              voice: "female_au",
              text: "Precisely why appellate courts now treat encoding conditions—distance, glare, and stress—as infinitely more telling than a polished testimony months after the arrest."
            },
            {
              qId: "c1-t4-q3",
              speaker: "Judge Parker",
              voice: "male_uk",
              text: "Getting ordinary citizens to unlearn that link between confidence and truth remains our toughest judicial task."
            },
            {
              qId: "c1-t4-q4",
              speaker: "Peter",
              voice: "male_us",
              text: "Going back through those 1990s wrongful-conviction transcripts, I half expected to uncover deliberate coercion or planted clues."
            },
            {
              qId: "c1-t4-q4",
              speaker: "Nora",
              voice: "female_uk",
              text: "Instead, it's far more unsettling—ordinary, well-meaning verbs like 'smashed' instead of 'bumped', or an encouraging nod when a witness hesitates over Photo Four. By trial, neither officer nor witness can tell where memory ended and suggestion began."
            },
            {
              qId: "c1-t4-q4",
              speaker: "Peter",
              voice: "male_us",
              text: "Meaning subtle contamination leaves barely a fingerprint in the typed summary."
            }
          ],
          questions: [
            {
              id: "c1-t4-q1",
              prompt: "Why does Dr Nair criticise simultaneous police line-ups?",
              options: [
                "Warnings that the culprit may be absent usually fail to stop comparative guessing.",
                "Simultaneous displays require far longer processing time than sequential viewing.",
                "Witnesses routinely confuse suspects when shown fewer than six side-by-side photos.",
                "Defence lawyers are prevented from observing how officers read out pre-line-up cautions."
              ],
              answer: 0,
              skill: "negation",
              evidence: "that caution rarely inoculates against relative judgement",
              whyWrong: {
                1: "Chính cảnh sát bảo vệ cách xem cùng lúc vì nó nhanh hơn ('wrap up faster'), không phải chậm hơn.",
                2: "Không có ý nào nói số lượng ảnh ít hơn sáu gây nhầm lẫn.",
                3: "Quyền giám sát của luật sư bào chữa không được nhắc đến trong trích đoạn."
              },
              fixTip: "Nhận diện động từ học thuật 'rarely inoculates against' (hiếm khi miễn nhiễm với) để nắm đúng giới hạn của lời cảnh báo cảnh sát.",
              vocabTags: ["inoculate against", "relative judgement", "sequential viewing"]
            },
            {
              id: "c1-t4-q2",
              prompt: "What characterises the revised cognitive interviewing technique described by Claire?",
              options: [
                "Detectives ask rapid yes-or-no questions to prevent witnesses from fabricating stories.",
                "Witnesses recreate the sensory environment of the event before giving direct answers.",
                "Officers prompt hesitant witnesses with tentative clothing hints to jog recall.",
                "Statements are delayed until witnesses compare recollections with other bystanders."
              ],
              answer: 1,
              skill: "paraphrase",
              evidence: "mentally step back into the lighting, ambient noise, and mood of that evening",
              whyWrong: {
                0: "Câu hỏi dồn dập ('rapid-fire checklists') là phương pháp cũ đã bóp nghẹt chi tiết tự phát.",
                2: "Claire cảnh báo điều tra viên phải im lặng khi nhân chứng ngập ngừng, không lấp khoảng trống bằng gợi ý.",
                3: "Việc đối chiếu với người chứng kiến khác không hề xuất hiện trong đoạn hội thoại."
              },
              fixTip: "Nối cụm diễn đạt cụ thể 'lighting, ambient noise, and mood' với khái niệm tổng quát 'sensory environment'.",
              vocabTags: ["context reinstatement", "ambient noise", "spontaneous detail"]
            },
            {
              id: "c1-t4-q3",
              prompt: "What main problem do Judge Parker and Dr Morales identify in how juries evaluate witnesses?",
              options: [
                "Jurors routinely distrust eyewitnesses who pause during cross-examination.",
                "Defence teams refuse to disclose street-lighting reports until trials conclude.",
                "Appellate judges disregard environmental factors whenever testimonies sound polished.",
                "Jurors equate persuasive courtroom confidence with accuracy over objective viewing conditions."
              ],
              answer: 3,
              skill: "main_idea",
              evidence: "the recurring flaw inside jury rooms isn't bad faith; it's an over-reliance on theatrical courtroom certainty",
              whyWrong: {
                0: "Đoạn nói không bàn về sự ngập ngừng trong thẩm vấn chéo bị mất lòng tin.",
                1: "Không có nhắc tới việc bên bào chữa giấu báo cáo ánh sáng đường phố.",
                2: "Ngược lại, tòa phúc thẩm lại coi điều kiện quan sát thực tế ('encoding conditions') quan trọng hơn nhiều."
              },
              fixTip: "Nghe câu chốt của thẩm phán ('unlearn that link between confidence and truth') để tóm trọn ý chính.",
              vocabTags: ["theatrical certainty", "encoding conditions", "appellate courts"]
            },
            {
              id: "c1-t4-q4",
              prompt: "What unsettles Nora most when reviewing the 1990s wrongful-conviction transcripts?",
              options: [
                "Evidence that senior officers intentionally forged photo-identification records.",
                "The realization that minor unintentional cues can permanently reshape witness memory.",
                "Proof that typed courtroom summaries were routinely shredded after appeals failed.",
                "Witnesses' refusal to admit when they had been uncertain about Photo Four."
              ],
              answer: 1,
              skill: "inference",
              evidence: "ordinary, well-meaning verbs like 'smashed' instead of 'bumped', or an encouraging nod when a witness hesitates",
              whyWrong: {
                0: "Peter cứ tưởng sẽ thấy ép cung cố ý, nhưng Nora phủ định và gọi đó là hành vi vô tình có thiện chí ('well-meaning').",
                2: "Peter chỉ nói sự lây nhiễm tinh vi khó để lại dấu vết trên bản đánh máy, không nói bị hủy tài liệu.",
                3: "Cả cảnh sát lẫn nhân chứng đều không thể tự phân biệt đâu là trí nhớ gốc, đâu là gợi ý về sau."
              },
              fixTip: "Sự đối lập giữa kỳ vọng ('deliberate coercion') và thực tế ('well-meaning verbs... encouraging nod') làm lộ rõ điểm gây bất an sâu sắc nhất.",
              vocabTags: ["contamination", "wrongful conviction", "well-meaning"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2 — Keynote Address: Reconstructive Memory in Courtrooms",
          instructions: "Nghe bài phát biểu về sai lệch trí nhớ trong xét xử và điền từ/cụm từ chính xác vào chỗ trống.",
          formTitle: "Forensic Memory Research — Policy Takeaways",
          script: [
            {
              qId: "c1-t4-q5",
              speaker: "Dr. Julian Mercer",
              voice: "male_us",
              text: "When legal clinics analysed DNA-exonerated convictions across the last three decades, lab mishandling accounted for thirty-four percent of cases, while witnesses expressed an average confidence score of eighty-two percent. Strikingly, mistaken eyewitness identification featured in 69% of those overturned verdicts."
            },
            {
              qId: "c1-t4-q6",
              speaker: "Dr. Julian Mercer",
              voice: "male_us",
              text: "For years, prosecutors assumed dim street lighting or brief duration of gaze explained nearly every error. Yet controlled replication studies reveal both are eclipsed by post-event feedback—casual remarks such as 'good, you picked our main suspect' that retroactively inflate certainty."
            },
            {
              qId: "c1-t4-q7",
              speaker: "Dr. Julian Mercer",
              voice: "male_us",
              text: "Speed of capture matters too. Though procedural codes permit up to forty-eight hours and weekend backlogs frequently push interviews past seventy-two hours, forensic memory guidelines urge investigators to record an uncontaminated initial statement within 24 hours of the incident."
            },
            {
              qId: "c1-t4-q8",
              speaker: "Dr. Julian Mercer",
              voice: "male_us",
              text: "Above all, benches must update standard jury directions. Decades of data confirm judges should stop instructing jurors to treat witness confidence as a dependable proxy for factual accuracy once months of preparation have intervened."
            }
          ],
          questions: [
            {
              id: "c1-t4-q5",
              prompt: "Mistaken eyewitness identification played a role in ______ of the overturned DNA-exoneration convictions studied.",
              answer: "69%",
              accept: ["69%", "69 percent", "sixty-nine percent", "sixty nine percent"],
              hint: "tỷ lệ phần trăm",
              skill: "detail_num",
              evidence: "mistaken eyewitness identification featured in 69% of those overturned verdicts",
              whyWrong: "Tránh điền nhầm 34% (lỗi xử lý phòng thí nghiệm) hoặc 82% (điểm tự tin trung bình của nhân chứng).",
              fixTip: "Đừng vội chép phần trăm nghe thấy đầu tiên; đợi đúng cụm 'mistaken eyewitness identification featured in...'.",
              vocabTags: ["exonerated", "overturned verdicts", "mishandling"]
            },
            {
              id: "c1-t4-q6",
              prompt: "Controlled studies show lighting and gaze duration are less decisive than ______ in distorting certainty.",
              answer: "post-event feedback",
              accept: ["post-event feedback", "post event feedback"],
              hint: "cụm danh từ (2–3 từ)",
              skill: "distractor",
              evidence: "both are eclipsed by post-event feedback",
              whyWrong: "Các yếu tố cũ bị lu mờ là 'dim street lighting' và 'brief duration of gaze' — không phải nguyên nhân mạnh nhất.",
              fixTip: "Động từ 'eclipsed by' nghĩa là 'bị vượt mặt/lu mờ bởi', nên đáp án chính là danh từ ngay phía sau.",
              vocabTags: ["eclipsed by", "post-event feedback", "retroactively"]
            },
            {
              id: "c1-t4-q7",
              prompt: "Memory guidelines recommend securing an initial uncontaminated witness statement within ______.",
              answer: "24 hours",
              accept: ["24 hours", "twenty-four hours", "twenty four hours"],
              hint: "khoảng thời gian (số giờ)",
              skill: "detail_num",
              evidence: "record an uncontaminated initial statement within 24 hours of the incident",
              whyWrong: "48 giờ là trần quy định hành chính, còn 72 giờ là độ trễ thực tế do tồn đọng cuối tuần.",
              fixTip: "Phân biệt 'permit' (48h), 'backlogs push past' (72h), và 'guidelines urge... within' (24h).",
              vocabTags: ["uncontaminated", "backlogs", "procedural codes"]
            },
            {
              id: "c1-t4-q8",
              prompt: "Judges are advised not to present ______ as a reliable proxy for factual accuracy at trial.",
              answer: "witness confidence",
              accept: ["witness confidence"],
              hint: "cụm danh từ (2 từ)",
              skill: "negation",
              evidence: "judges should stop instructing jurors to treat witness confidence as a dependable proxy for factual accuracy",
              whyWrong: "Đừng nhầm sang 'factual accuracy' (chính xác thực tế) — từ đó vốn đã có sẵn trong đề bài.",
              fixTip: "Tìm đối tượng ngay sau cấu trúc phủ định 'should stop instructing jurors to treat... as a dependable proxy'.",
              vocabTags: ["witness confidence", "dependable proxy", "jury directions"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3 — Radio Symposium: Reforming Evidentiary Standards",
          instructions: "Nghe buổi tọa đàm về cải cách tiêu chuẩn bằng chứng trí nhớ trước tòa, chọn đáp án đúng nhất (A, B, C hoặc D).",
          script: [
            {
              qId: "c1-t4-q9",
              speaker: "Rachel Foster",
              voice: "female_au",
              text: "Professor Bellamy, a few years back you argued courts should simply bar eyewitness identifications taken more than a month after a crime. Have you shifted ground?"
            },
            {
              qId: "c1-t4-q9",
              speaker: "Prof. Arthur Bellamy",
              voice: "male_uk",
              text: "Significantly, yes. An outright ban proved unworkable in slow-moving fraud and cold cases, and distributing printed juror booklets barely shifted verdict patterns. Where I've landed instead is mandatory double-blind video recording of the very first identification—meaning neither the officer holding the photos nor the witness knows who the suspect is."
            },
            {
              qId: "c1-t4-q10",
              speaker: "Rachel Foster",
              voice: "female_au",
              text: "Dr Zhou, police departments claim ubiquitous body-worn camera footage resolves these disputes once and for all. Does video truly replace human memory?"
            },
            {
              qId: "c1-t4-q10",
              speaker: "Dr. Mei-Ling Zhou",
              voice: "female_us",
              text: "If only it were that tidy. Wide-angle chest lenses flatten depth, miss everything outside the frame, and look deceptively objective in slow motion. Juries treat a pixel stream as unmediated reality, overlooking how camera perspective subtly nudges blame onto whoever stands closest to the lens."
            },
            {
              qId: "c1-t4-q11",
              speaker: "Prof. Arthur Bellamy",
              voice: "male_uk",
              text: "And meanwhile, the classic pre-trial routine actively degrades the very evidence courts want preserved. Every rehearsal—with detectives, then prosecutors, then victim liaison officers—polishes hesitation away. Psychologists call it memory inflation: repeated storytelling makes the account sound tighter and more vivid even as original details erode."
            },
            {
              qId: "c1-t4-q12",
              speaker: "Rachel Foster",
              voice: "female_au",
              text: "Pulling these threads together, it sounds like courts face an awkward balancing act: adopting slower, costlier double-blind procedures and judicial caution warnings on one hand, versus public frustration over backlogged dockets on the other."
            },
            {
              qId: "c1-t4-q12",
              speaker: "Dr. Mei-Ling Zhou",
              voice: "female_us",
              text: "Precisely—the real friction lies between administrative speed and epistemic fairness. Moving cases briskly through overburdened courts feels efficient until a decade later you discover an innocent citizen paid the price for a shortcut."
            }
          ],
          questions: [
            {
              id: "c1-t4-q9",
              prompt: "What reform does Professor Bellamy currently advocate to improve eyewitness reliability?",
              options: [
                "Excluding all eyewitness identifications gathered more than thirty days after an incident.",
                "Distributing comprehensive printed booklets instructing jurors on memory distortion.",
                "Requiring video-recorded double-blind protocols for the initial identification attempt.",
                "Holding closed pre-trial hearings to cross-examine detectives about suspect photos."
              ],
              answer: 2,
              skill: "distractor",
              evidence: "Where I've landed instead is mandatory double-blind video recording of the very first identification",
              whyWrong: {
                0: "Lệnh cấm tuyệt đối sau một tháng là quan điểm cũ trước đây nhưng đã tỏ ra bất khả thi ('proved unworkable').",
                1: "Phát sổ tay hướng dẫn cho bồi thẩm đoàn hầu như không làm thay đổi phán quyết ('barely shifted verdict patterns').",
                3: "Phương án tổ chức phiên điều trần kín không xuất hiện trong lời phát biểu."
              },
              fixTip: "Khi câu hỏi kiểm tra sự thay đổi lập trường ('Have you shifted ground?'), nghe kỹ cụm chốt 'Where I've landed instead is...'.",
              vocabTags: ["double-blind", "unworkable", "shifted ground"]
            },
            {
              id: "c1-t4-q10",
              prompt: "What reservation does Dr Zhou express about relying on body-worn camera footage?",
              options: [
                "Officers frequently disable lenses deliberately before heated street encounters.",
                "Audio distortion prevents courts from checking whether officers asked leading questions.",
                "Jurors dismiss low-resolution chest footage whenever witnesses contradict the video.",
                "Slow-motion playback disguises how narrow framing can distort viewers' sense of fault."
              ],
              answer: 3,
              skill: "inference",
              evidence: "Juries treat a pixel stream as unmediated reality, overlooking how camera perspective subtly nudges blame onto whoever stands closest to the lens",
              whyWrong: {
                0: "Không có lời buộc tội nào nói cảnh sát cố ý tắt máy quay.",
                1: "Chất lượng âm thanh bị méo không phải điểm phản biện của Tiến sĩ Zhou.",
                2: "Ngược lại, bồi thẩm đoàn quá tin tưởng video như thực tại thuần khiết ('unmediated reality')."
              },
              fixTip: "Từ mở đầu hoài nghi 'If only it were that tidy' báo hiệu video mang tính khách quan giả tạo ('deceptively objective').",
              vocabTags: ["deceptively objective", "unmediated reality", "camera perspective"]
            },
            {
              id: "c1-t4-q11",
              prompt: "How does Professor Bellamy explain the phenomenon of 'memory inflation'?",
              options: [
                "Multiple pre-trial rehearsals smooth out doubts while gradually weakening authentic recall.",
                "Eyewitnesses intentionally exaggerate vivid details to attract media attention.",
                "Prosecutors withhold early transcripts so witnesses feel pressured to improvise.",
                "Lengthy court delays automatically erase every emotional impression of a crime."
              ],
              answer: 0,
              skill: "paraphrase",
              evidence: "repeated storytelling makes the account sound tighter and more vivid even as original details erode",
              whyWrong: {
                1: "Quá trình này là hệ quả tâm lý của việc lặp lại câu chuyện qua nhiều khâu chứ không do nhân chứng cố ý phóng đại vì truyền thông.",
                2: "Đoạn nói không đề cập việc công tố viên giấu biên bản ban đầu.",
                3: "Ngược lại, lời kể trở nên sắc nét và trơn tru hơn bề ngoài trong khi chi tiết gốc mai một dần."
              },
              fixTip: "Nhận diện sự tương phản song hành 'sounds tighter and more vivid' (như thật hơn) đi cùng 'original details erode' (gốc bị mòn).",
              vocabTags: ["memory inflation", "rehearsal", "erode"]
            },
            {
              id: "c1-t4-q12",
              prompt: "What central dilemma does the final exchange of the symposium highlight?",
              options: [
                "Whether video archives violate the privacy rights of bystanders recorded in public.",
                "Whether courts can afford to replace trained detectives with independent psychologists.",
                "The tension between processing overburdened court dockets quickly and ensuring fair truth-finding.",
                "The reluctance of innocent defendants to appeal verdicts relying solely on eye testimony."
              ],
              answer: 2,
              skill: "main_idea",
              evidence: "the real friction lies between administrative speed and epistemic fairness",
              whyWrong: {
                0: "Quyền riêng tư của người qua đường không hề xuất hiện trong buổi tọa đàm.",
                1: "Không có đề xuất thay thế hoàn toàn điều tra viên bằng nhà tâm lý học.",
                3: "Nội dung tập trung vào gánh nặng xét xử và rủi ro sai lầm do đi đường tắt chứ không bàn sự do dự kháng cáo."
              },
              fixTip: "Cụm kết luận cô đọng 'friction lies between administrative speed and epistemic fairness' tóm gọn trục xung đột toàn bài.",
              vocabTags: ["epistemic fairness", "overburdened dockets", "balancing act"]
            }
          ]
        }
      ]
    },

    /* =========================================================================
     * TEST 5 — Architectural Heritage vs High-Density Growth (Architecture & Society)
     * ========================================================================= */
    {
      id: "c1-t5",
      level: "C1",
      index: 5,
      free: false,
      title: "Architectural Heritage vs High-Density Growth",
      topic: "Architecture & Society",
      durationMin: 18,
      parts: [
        {
          num: 1,
          type: "mcq",
          title: "Part 1 — Short Extracts: Planning & Conservation",
          instructions: "Nghe 4 đoạn trao đổi về bảo tồn di sản và mật độ đô thị cao, chọn đáp án đúng nhất (A, B, C hoặc D).",
          script: [
            {
              qId: "c1-t5-q1",
              speaker: "Owen",
              voice: "male_uk",
              text: "Are the developers still insisting on excavating two basement levels beneath the Victorian flax mill?"
            },
            {
              qId: "c1-t5-q1",
              speaker: "Sabine",
              voice: "female_us",
              text: "They finally abandoned the underground parking after structural engineers warned about settlement cracks. We also threw out the glass courtyard infill, so the current compromise is a recessed timber rooftop pavilion stepped well back from the brickwork parapet."
            },
            {
              qId: "c1-t5-q1",
              speaker: "Owen",
              voice: "male_uk",
              text: "Invisible from street level, then?"
            },
            {
              qId: "c1-t5-q1",
              speaker: "Sabine",
              voice: "female_us",
              text: "Unless you stand three blocks down on the hillside bridge."
            },
            {
              qId: "c1-t5-q2",
              speaker: "Maya",
              voice: "female_au",
              text: "Everyone frames the housing debate as a stark duel between untouched cottages and forty-storey glass monoliths."
            },
            {
              qId: "c1-t5-q2",
              speaker: "Victor",
              voice: "male_us",
              text: "That's a false dichotomy designed to paralyse planning committees. Six-storey masonry apartment blocks slotted along tram corridors deliver far steadier supply and curb displacement pressure much better than dropping two showcase towers beside a landmark station."
            },
            {
              qId: "c1-t5-q2",
              speaker: "Maya",
              voice: "female_au",
              text: "Yet gentle density rarely wins glowing architectural magazine covers."
            },
            {
              qId: "c1-t5-q2",
              speaker: "Victor",
              voice: "male_us",
              text: "Good cities aren't curated for magazine covers; they're built so teachers and nurses can live near work."
            },
            {
              qId: "c1-t5-q3",
              speaker: "Arthur",
              voice: "male_uk",
              text: "The contractor wants to repoint the eighteenth-century limestone gable with modern OPC cement so the waterproofing warranty ticks the insurer's box."
            },
            {
              qId: "c1-t5-q3",
              speaker: "Ingrid",
              voice: "female_uk",
              text: "Marvelous—seal a breathable stone wall in an impermeable shell, trap winter moisture inside, and watch the sandstone spall into dust two years after their ten-year warranty neatly expires."
            },
            {
              qId: "c1-t5-q3",
              speaker: "Arthur",
              voice: "male_uk",
              text: "Whereas soft lime mortar lets the masonry breathe naturally?"
            },
            {
              qId: "c1-t5-q3",
              speaker: "Ingrid",
              voice: "female_uk",
              text: "Yes, it sacrifices itself slowly instead of destroying the historic blockwork behind it."
            },
            {
              qId: "c1-t5-q4",
              speaker: "Grace",
              voice: "female_au",
              text: "Only ninety-four residents logged comments on the council's digital portal regarding the depot tower, so the surveyor concluded the neighbourhood feels broadly relaxed about it."
            },
            {
              qId: "c1-t5-q4",
              speaker: "Kofi",
              voice: "male_uk",
              text: "Interpreting sparse turnout as silent consent is convenient wishful thinking. People didn't abstain out of apathy—they walked away because every major massing and height parameter was locked behind a pre-application deal months before the portal even went live."
            },
            {
              qId: "c1-t5-q4",
              speaker: "Grace",
              voice: "female_au",
              text: "So residents felt consulted purely on brick colour rather than scale?"
            },
            {
              qId: "c1-t5-q4",
              speaker: "Kofi",
              voice: "male_uk",
              text: "Barely even that."
            }
          ],
          questions: [
            {
              id: "c1-t5-q1",
              prompt: "Which modification to the Victorian flax mill is currently proposed as the compromise?",
              options: [
                "A two-level underground car park built beneath reinforced brick foundations.",
                "A glass atrium enclosing the historic interior courtyard completely.",
                "A timber rooftop pavilion set back behind the original brickwork parapet.",
                "Demolition of the eastern brick wall to widen pedestrian sightlines."
              ],
              answer: 2,
              skill: "distractor",
              evidence: "the current compromise is a recessed timber rooftop pavilion stepped well back from the brickwork parapet",
              whyWrong: {
                0: "Bãi đỗ xe ngầm hai tầng đã bị từ bỏ sau cảnh báo nứt lún của kỹ sư kết cấu.",
                1: "Phần mái kính lấp sân trong cũng bị loại bỏ ('threw out the glass courtyard infill').",
                3: "Không có phương án nào nhắc đến việc phá dỡ bức tường gạch phía đông."
              },
              fixTip: "Ghi nhớ các động từ loại bỏ ('abandoned', 'threw out') để tránh bẫy chi tiết trước khi nghe 'current compromise'.",
              vocabTags: ["recessed pavilion", "parapet", "settlement cracks"]
            },
            {
              id: "c1-t5-q2",
              prompt: "What is Victor's central argument regarding urban housing density?",
              options: [
                "Mid-rise blocks along transit routes provide steadier affordability than isolated skyscrapers.",
                "High-rise towers beside landmark stations offer the fastest cure for urban displacement.",
                "Historic cottages should remain preserved untouched inside outer transit rings.",
                "Architectural magazines hold disproportionate veto power over municipal zoning laws."
              ],
              answer: 0,
              skill: "main_idea",
              evidence: "Six-storey masonry apartment blocks slotted along tram corridors deliver far steadier supply and curb displacement pressure much better",
              whyWrong: {
                1: "Victor phản đối cách nhìn chỉ có tháp cao ốc hào nhoáng và khẳng định chung cư sáu tầng hiệu quả hơn.",
                2: "Anh gọi việc đặt đối lập nhà tranh cổ và tháp bốn mươi tầng là sự lưỡng phân giả tạo ('false dichotomy').",
                3: "Tạp chí kiến trúc chỉ được nhắc như ví dụ vui về thị hiếu hình thức, không có quyền phủ quyết quy hoạch."
              },
              fixTip: "Nắm ngay câu bác bỏ 'false dichotomy' rồi bám vào giải pháp dung hòa 'gentle density / six-storey blocks' để chọn đúng ý chính.",
              vocabTags: ["false dichotomy", "gentle density", "displacement pressure"]
            },
            {
              id: "c1-t5-q3",
              prompt: "What attitude does Ingrid display toward the contractor's waterproofing warranty?",
              options: [
                "Reluctant respect for insurance safeguards that reduce long-term repair liabilities.",
                "Optimism that impermeable sealants will perform reliably in mild coastal climates.",
                "Confusion over why insurers favour modern OPC cement instead of traditional lime.",
                "Biting irony regarding short-term compliance that causes severe structural decay later."
              ],
              answer: 3,
              skill: "inference",
              evidence: "watch the sandstone spall into dust two years after their ten-year warranty neatly expires",
              whyWrong: {
                0: "Ingrid hoàn toàn không tôn trọng giải pháp đó; từ 'Marvelous' đầu câu mang sắc thái mỉa mai cay độc.",
                1: "Bà cảnh báo lớp bịt kín sẽ giữ hơi ẩm mùa đông làm đá vụn thành bụi, không hề lạc quan.",
                2: "Bà hiểu rất rõ cơ chế giữ ẩm phá hủy đá chứ không hề bối rối."
              },
              fixTip: "Chú ý từ khen ngược nghĩa 'Marvelous' kết hợp giọng điệu châm biếm ('neatly expires') để nhận diện chính xác thái độ mỉa mai.",
              vocabTags: ["impermeable shell", "spall", "lime mortar"]
            },
            {
              id: "c1-t5-q4",
              prompt: "Why does Kofi reject the council surveyor's reading of the low online turnout?",
              options: [
                "Technical outages prevented most nearby households from accessing the digital portal.",
                "Residents stayed silent because they doubted core building decisions were still open to change.",
                "Printed postal notices were never delivered to tenants living east of the old depot.",
                "Ninety-four written submissions actually exceeded previous municipal consultation records."
              ],
              answer: 1,
              skill: "negation",
              evidence: "People didn't abstain out of apathy—they walked away because every major massing and height parameter was locked behind a pre-application deal",
              whyWrong: {
                0: "Không có nhắc tới lỗi kỹ thuật khiến người dân không truy cập được cổng thông tin.",
                2: "Vấn đề gửi thư giấy bưu điện không xuất hiện trong lời phản biện của Kofi.",
                3: "Ông gọi số lượt tham gia đó là ít ỏi ('sparse turnout'), không phải phá kỷ lục."
              },
              fixTip: "Nghe cấu trúc phủ định–giải thích 'didn't abstain out of X—they walked away because Y' để chốt nguyên nhân thực sự.",
              vocabTags: ["wishful thinking", "silent consent", "massing parameter"]
            }
          ]
        },
        {
          num: 2,
          type: "gap",
          title: "Part 2 — Lecture: Adaptive Reuse & Embodied Carbon",
          instructions: "Nghe bài giảng của Giáo sư Beatrice Holt về tái thích ứng công trình di sản và điền từ/cụm từ chính xác.",
          formTitle: "Adaptive Reuse — Carbon & Capacity Figures",
          script: [
            {
              qId: "c1-t5-q5",
              speaker: "Prof. Beatrice Holt",
              voice: "female_uk",
              text: "Cities routinely highlight that buildings drive roughly forty percent of total urban emissions, while operational heating accounts for twenty-two percent of a typical tower's footprint. Yet lifecycle audits of demolition-and-rebuild projects show that 58% of upfront emissions are locked straight into structural concrete and steel."
            },
            {
              qId: "c1-t5-q6",
              speaker: "Prof. Beatrice Holt",
              voice: "female_uk",
              text: "That stark reality renews respect for older warehouses built with generous ceiling heights and adaptable floor plates. Architects call this principle loose-fit design—interiors resilient enough to pivot from textile workshops to studios, apartments, or civic libraries across successive generations."
            },
            {
              qId: "c1-t5-q7",
              speaker: "Prof. Beatrice Holt",
              voice: "female_uk",
              text: "Preservation needn't freeze supply either. Even within a local height cap of forty-five metres—and despite a fifteen percent retrofit cost premium—engineers can bolt two lightweight cross-laminated timber storeys atop sound masonry frames, yielding an extra 27% in usable floor area."
            },
            {
              qId: "c1-t5-q8",
              speaker: "Prof. Beatrice Holt",
              voice: "female_uk",
              text: "So why do demolition permits still glide through planning committees? Primarily because statutory review checklists grade architectural rarity and street views faithfully, yet fail to count embodied carbon as a decisive metric alongside heritage aesthetics."
            }
          ],
          questions: [
            {
              id: "c1-t5-q5",
              prompt: "In demolition-and-rebuild schemes, ______ of upfront emissions stem from structural concrete and steel.",
              answer: "58%",
              accept: ["58%", "58 percent", "fifty-eight percent", "fifty eight percent"],
              hint: "tỷ lệ phần trăm",
              skill: "detail_num",
              evidence: "58% of upfront emissions are locked straight into structural concrete and steel",
              whyWrong: "Tránh nhầm với 40% (tổng phát thải đô thị từ tòa nhà) hoặc 22% (phát thải sưởi ấm vận hành).",
              fixTip: "Ghi rõ nhãn từng số phần trăm nghe được: 40% total, 22% heating, 58% upfront concrete/steel.",
              vocabTags: ["lifecycle audits", "upfront emissions", "structural concrete"]
            },
            {
              id: "c1-t5-q6",
              prompt: "Buildings with flexible floor plates capable of changing use across decades illustrate ______.",
              answer: "loose-fit design",
              accept: ["loose-fit design", "loose fit design"],
              hint: "cụm danh từ (2–3 từ)",
              skill: "paraphrase",
              evidence: "Architects call this principle loose-fit design",
              whyWrong: "Đừng điền 'adaptable floor plates' hay 'ceiling heights' — đó là đặc điểm mô tả chứ không phải tên nguyên lý được hỏi.",
              fixTip: "Cụm từ khóa định nghĩa 'Architects call this principle...' luôn chỉ thẳng vào thuật ngữ cần điền.",
              vocabTags: ["loose-fit design", "floor plates", "resilient"]
            },
            {
              id: "c1-t5-q7",
              prompt: "Adding two lightweight timber storeys onto sturdy masonry frames boosts usable floor area by ______.",
              answer: "27%",
              accept: ["27%", "27 percent", "twenty-seven percent", "twenty seven percent"],
              hint: "tỷ lệ phần trăm",
              skill: "detail_num",
              evidence: "yielding an extra 27% in usable floor area",
              whyWrong: "Các con số gây nhiễu phía trước gồm 45m (trần chiều cao) và 15% (chi phí cải tạo chênh lệch thêm).",
              fixTip: "Đợi động từ kết quả 'yielding an extra...' khớp nghĩa với 'boosts... by' để chốt đúng con số cuối.",
              vocabTags: ["cross-laminated timber", "retrofit", "masonry frames"]
            },
            {
              id: "c1-t5-q8",
              prompt: "When approving demolition permits, planning checklists still neglect to account for ______.",
              answer: "embodied carbon",
              accept: ["embodied carbon"],
              hint: "cụm danh từ (2 từ)",
              skill: "negation",
              evidence: "yet fail to count embodied carbon as a decisive metric",
              whyWrong: "Hai yếu tố 'architectural rarity' và 'street views' là những tiêu chí ĐÃ được đánh giá kỹ, không phải thứ bị bỏ quên.",
              fixTip: "Động từ phủ định 'fail to count' tương đương trực tiếp với 'neglect to account for' trong đề bài.",
              vocabTags: ["embodied carbon", "demolition permits", "statutory checklist"]
            }
          ]
        },
        {
          num: 3,
          type: "mcq",
          title: "Part 3 — Debate Programme: Living Cities or Frozen Postcards?",
          instructions: "Nghe cuộc tranh luận giữa Gareth Thomas và hai khách mời về tương lai các đô thị lịch sử, chọn đáp án đúng nhất (A, B, C hoặc D).",
          script: [
            {
              qId: "c1-t5-q9",
              speaker: "Gareth Thomas",
              voice: "male_uk",
              text: "We hear both camps claim victory when historic shells survive redevelopment. Dr Mansour, why do you bristle at the trend known as façadism?"
            },
            {
              qId: "c1-t5-q9",
              speaker: "Dr. Nadia Mansour",
              voice: "female_au",
              text: "Because gutting an entire civic hall behind steel braces while propping up its carved frontage reduces collective memory to hollow stage scenery. Once the internal sequence of rooms, staircases, and daylight disappears, you haven't conserved a building—you've wallpapered a glass corporate lobby with nostalgia."
            },
            {
              qId: "c1-t5-q10",
              speaker: "Paulina Nowak",
              voice: "female_us",
              text: "I share Nadia's distaste for theatrical shells, yet outright listing freezes punish growing cities. We initially experimented with progressive height taxes to curb speculative towers, then scrapped them once developers simply pushed costs onto renters. What genuinely unlocks preservation without starving supply is transferable development rights—letting owners of modest listed blocks sell unused vertical airspace to designated transit corridors."
            },
            {
              qId: "c1-t5-q11",
              speaker: "Gareth Thomas",
              voice: "male_uk",
              text: "So pulling both perspectives onto one ledger, the sharpest tension facing historic capitals isn't between beauty and ugliness—it's reconciling cultural continuity with the sheer obligation to house incoming generations fairly."
            },
            {
              qId: "c1-t5-q11",
              speaker: "Dr. Nadia Mansour",
              voice: "female_au",
              text: "Exactly—a city preserved solely for wealth ceases to function as a living society."
            },
            {
              qId: "c1-t5-q12",
              speaker: "Paulina Nowak",
              voice: "female_us",
              text: "Which makes it deeply awkward when homeowners in leafier heritage districts suddenly discover passionate affection for Victorian brickwork precisely the week affordable flats are proposed down the lane."
            },
            {
              qId: "c1-t5-q12",
              speaker: "Gareth Thomas",
              voice: "male_uk",
              text: "Suggesting preservation statutes sometimes double as a polite shield against new neighbours?"
            },
            {
              qId: "c1-t5-q12",
              speaker: "Paulina Nowak",
              voice: "female_us",
              text: "I wouldn't accuse every resident of bad faith, yet selective nostalgia certainly flourishes where property equity runs highest."
            }
          ],
          questions: [
            {
              id: "c1-t5-q9",
              prompt: "Why does Dr Mansour object to the architectural practice of 'façadism'?",
              options: [
                "It strips away authentic interior spaces, turning heritage into superficial decoration.",
                "It increases exterior maintenance expenses above the cost of new stone construction.",
                "It prevents steel bracing engineers from achieving modern seismic resilience.",
                "It encourages municipal councils to sell public halls to overseas hotel chains."
              ],
              answer: 0,
              skill: "paraphrase",
              evidence: "reduces collective memory to hollow stage scenery",
              whyWrong: {
                1: "Bà không hề so sánh chi phí bảo trì mặt ngoài với xây đá mới.",
                2: "Không có lời nào bàn về khả năng chống động đất của giằng thép.",
                3: "Việc bán hội trường cho chuỗi khách sạn nước ngoài không xuất hiện trong tranh luận."
              },
              fixTip: "Nối hai phép ẩn dụ sắc nét 'hollow stage scenery' và 'wallpapered... with nostalgia' với cụm 'superficial decoration'.",
              vocabTags: ["façadism", "stage scenery", "collective memory"]
            },
            {
              id: "c1-t5-q10",
              prompt: "Which mechanism does Paulina Nowak now support to balance heritage protection and housing supply?",
              options: [
                "Progressive height taxes penalising speculative high-rise proposals citywide.",
                "Blanket listing freezes protecting entire central neighbourhoods from alteration.",
                "Transferable development rights allowing unused airspace to shift toward transit corridors.",
                "Rent caps applied exclusively to apartments inside restored Victorian warehouses."
              ],
              answer: 2,
              skill: "distractor",
              evidence: "transferable development rights—letting owners of modest listed blocks sell unused vertical airspace to designated transit corridors",
              whyWrong: {
                0: "Thuế chiều cao lũy tiến đã bị bãi bỏ ('scrapped them') vì chủ đầu tư đẩy gánh nặng sang người thuê nhà.",
                1: "Bà chỉ trích việc đóng băng di sản toàn diện ('outright listing freezes') làm khổ các thành phố đang phát triển.",
                3: "Trần giá thuê cho nhà kho Victoria không hề được đề xuất."
              },
              fixTip: "Bắt nhanh cụm chuyển tiếp 'What genuinely unlocks preservation... is...' để bỏ qua chính sách thử nghiệm thất bại trước đó.",
              vocabTags: ["transferable development rights", "airspace", "speculative towers"]
            },
            {
              id: "c1-t5-q11",
              prompt: "How does Gareth Thomas summarise the core challenge facing fast-growing historic capitals?",
              options: [
                "Choosing decisively between classical stone craftsmanship and contemporary glass towers.",
                "Convincing international architects to respect municipal magazine design guidelines.",
                "Securing sufficient private tourism income to subsidise structural repairs on old halls.",
                "Balancing the preservation of cultural identity against meeting future residents' housing needs."
              ],
              answer: 3,
              skill: "main_idea",
              evidence: "reconciling cultural continuity with the sheer obligation to house incoming generations fairly",
              whyWrong: {
                0: "Ông bác bỏ cách nhìn đơn giản giữa đẹp và xấu hoặc vật liệu đá với kính.",
                1: "Hướng dẫn thiết kế tạp chí hoàn toàn không có mặt trong phần tranh luận này.",
                2: "Nguồn thu du lịch không xuất hiện trong lời tổng kết của người điều phối."
              },
              fixTip: "Trong câu hỏi tổng kết ý chính, ưu tiên lời người điều phối ('pulling both perspectives onto one ledger') chốt trục xung đột lớn nhất.",
              vocabTags: ["cultural continuity", "incoming generations", "reconciling"]
            },
            {
              id: "c1-t5-q12",
              prompt: "What does Paulina Nowak imply about some affluent residents who invoke heritage protections?",
              options: [
                "They sincerely prioritise Victorian masonry techniques regardless of nearby development.",
                "They occasionally exploit conservation rules to block affordable housing and protect home values.",
                "They fund private architectural surveys to prove new flats endanger underground sewers.",
                "They generally welcome transit-corridor density as long as brickwork colours match."
              ],
              answer: 1,
              skill: "inference",
              evidence: "selective nostalgia certainly flourishes where property equity runs highest",
              whyWrong: {
                0: "Lời nói châm biếm rằng họ 'bỗng nhiên phát hiện tình yêu với gạch Victoria đúng tuần có đề xuất nhà ở xã hội' bác bỏ sự vô tư này.",
                2: "Khảo sát cống ngầm tư nhân không hề được nhắc tới trong trích đoạn.",
                3: "Ngược lại, họ dùng di sản như tấm khiên lịch sự chống lại hàng xóm mới."
              },
              fixTip: "Cụm rào đón mềm 'I wouldn't accuse every resident of bad faith, yet...' mở ra ngụ ý phê phán sắc bén ngay phía sau.",
              vocabTags: ["selective nostalgia", "property equity", "polite shield"]
            }
          ]
        }
      ]
    }
  ];
})();

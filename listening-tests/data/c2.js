/*
 * CEFR Listening C2 — Authentic Exam Format (4 parts, 30 questions/test, 40 min).
 * 5 full original tests (150 questions total). Zero copyrighted text copied.
 */
(function () {
  "use strict";

  window.LTData = window.LTData || {};

  window.LTData.C2 = [
  {
    "id": "c2-t1",
    "level": "C2",
    "index": 1,
    "free": true,
    "durationMin": 40,
    "title": "Epistemic Humility in Scientific Consensus",
    "topic": "Philosophy of Science",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Paired Extracts on Scientific Uncertainty",
        "instructions": "You will hear three different extracts. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "qId": "c2-t1-q1",
            "extractGroup": "e1",
            "speaker": "Dr Alistair Finch",
            "voice": "male_uk",
            "text": "Nobody seriously disputes that preregistration curbed the grosser forms of p-hacking after the replication crisis. What troubles me is its quiet tendency to penalise serendipitous observation. When young researchers are compelled to lock down every analytical branch before touching a dataset, we risk mistaking bureaucratic rigidity for intellectual rigour. Exploratory work is not malpractice; pretending an exploratory finding is confirmatory is."
          },
          {
            "qId": "c2-t1-q1",
            "extractGroup": "e1",
            "speaker": "Prof Helena Mercer",
            "voice": "female_uk",
            "text": "I take that point, yet the push for preregistration didn't emerge in a vacuum. For decades, laboratories routinely presented post-hoc hunches as decisive tests because journals only cared about tidy, affirmative narratives."
          },
          {
            "qId": "c2-t1-q2",
            "extractGroup": "e1",
            "speaker": "Dr Alistair Finch",
            "voice": "male_uk",
            "text": "Fair enough, though journals haven't genuinely relinquished that appetite. They now reward registered reports provided the headline still promises a neat paradigm nudge. Null results remain surprisingly hard to place unless the original claim was already fashionable enough to overturn."
          },
          {
            "qId": "c2-t1-q2",
            "extractGroup": "e1",
            "speaker": "Prof Helena Mercer",
            "voice": "female_uk",
            "text": "Quite. Commissioning editors are far quicker to indemnify themselves against embarrassment than to back an ambiguous replication that might bore their readership."
          },
          {
            "qId": "c2-t1-q3",
            "extractGroup": "e2",
            "speaker": "Maya Chen",
            "voice": "female_au",
            "text": "When your latest ensemble run narrows the projected sea-level band by nearly a third, surely the public is entitled to assume the underlying science has become correspondingly more certain?"
          },
          {
            "qId": "c2-t1-q3",
            "extractGroup": "e2",
            "speaker": "Dr Nathan Brooks",
            "voice": "male_us",
            "text": "That is precisely the leap I spend half my briefings trying to dismantle. A tighter spread across models does not imply that nature itself has grown any less volatile, nor does it mean we have eliminated structural blind spots shared by every coding team in the consortium."
          },
          {
            "qId": "c2-t1-q4",
            "extractGroup": "e2",
            "speaker": "Maya Chen",
            "voice": "female_au",
            "text": "Still, treasury officials preparing coastal adaptation budgets consistently push back whenever you hand them probability distributions instead of a single baseline figure."
          },
          {
            "qId": "c2-t1-q4",
            "extractGroup": "e2",
            "speaker": "Dr Nathan Brooks",
            "voice": "male_us",
            "text": "Understandably, perhaps, because ranges complicate political defensibility. Yet pressing modellers for a crisp point estimate invites us to fabricate precision simply to spare decision-makers the discomfort of defending a hedged investment."
          },
          {
            "qId": "c2-t1-q5",
            "extractGroup": "e3",
            "speaker": "Dr Rachel Ortiz",
            "voice": "female_us",
            "text": "During fast-moving public health debates, committees often equate candour about shifting evidence with recklessness, fearing hesitation will bleed compliance. In practice, the opposite erosion happens: when guidance is delivered with theatrical finality and later quietly revised, citizens infer either incompetence or manipulation."
          },
          {
            "qId": "c2-t1-q5",
            "extractGroup": "e3",
            "speaker": "Prof Simon Gallagher",
            "voice": "male_au",
            "text": "That aligns remarkably closely with our multi-country tracking panel, doesn't it? Respondents weren't alienated by updates per se; they objected to discovering belatedly that earlier certainties rested on thin observational data."
          },
          {
            "qId": "c2-t1-q6",
            "extractGroup": "e3",
            "speaker": "Dr Rachel Ortiz",
            "voice": "female_us",
            "text": "Exactly—and how stark were those polling margins when you tested explicitly provisional wording against definitive statements?"
          },
          {
            "qId": "c2-t1-q6",
            "extractGroup": "e3",
            "speaker": "Prof Simon Gallagher",
            "voice": "male_au",
            "text": "Roughly sixty-eight per cent of participants rated the advisory body as more credible when it openly specified the limits of current evidence, compared with barely forty-one per cent for the unqualified directive, even though both groups ultimately reported similar short-term adherence."
          }
        ],
        "questions": [
          {
            "id": "c2-t1-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — Two historians of science debating preregistration",
            "skill": "distractor",
            "prompt": "What is Dr Finch's central reservation regarding mandatory preregistration?",
            "options": [
              "It has failed to curb questionable statistical manipulation in published studies.",
              "It inadvertently discourages open-ended discovery by enforcing overly rigid protocols.",
              "It allows exploratory analyses to be routinely disguised as confirmatory trials."
            ],
            "answer": 1,
            "evidence": "its quiet tendency to penalise serendipitous observation",
            "whyWrong": {
              "0": "Ông Finch thừa nhận ngay đầu câu rằng preregistration đã hạn chế được hành vi p-hacking nghiêm trọng ('curbed the grosser forms of p-hacking').",
              "2": "Ông nói rõ việc giả vờ nghiên cứu khám phá là xác nhận mới là sai phạm, chứ không nói preregistration tạo điều kiện cho hành vi đó."
            },
            "fixTip": "Tách phần nhượng bộ ở câu mở đầu ('Nobody seriously disputes...') khỏi mối lo cốt lõi sau 'What troubles me is...'.",
            "vocabTags": [
              "preregistration",
              "serendipitous observation",
              "intellectual rigour"
            ]
          },
          {
            "id": "c2-t1-q2",
            "num": 2,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What do both speakers imply about the current priorities of scientific journal editors?",
            "options": [
              "They are gradually embracing unspectacular null findings across all sub-disciplines.",
              "They reject registered reports whenever the original hypothesis lacks mainstream support.",
              "They remain primarily motivated by reputational caution and marketable narratives."
            ],
            "answer": 2,
            "evidence": "far quicker to indemnify themselves against embarrassment than to back an ambiguous replication",
            "whyWrong": {
              "0": "Cả hai đều nhấn mạnh kết quả vô hiệu (null results) vẫn rất khó đăng trừ khi nhằm lật đổ một giả thuyết đang thịnh hành.",
              "1": "Đoạn hội thoại không nói biên tập viên bác bỏ mọi báo cáo đăng ký trước; họ vẫn thích những bài hứa hẹn điều chỉnh mô hình gọn gàng."
            },
            "fixTip": "Chú ý từ ẩn dụ 'indemnify themselves against embarrassment' để suy ra tâm lý tránh rủi ro uy tín và giữ sức hút với độc giả.",
            "vocabTags": [
              "null results",
              "indemnify",
              "ambiguous replication"
            ]
          },
          {
            "id": "c2-t1-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — A broadcaster interviewing a climate modeller",
            "skill": "negation",
            "prompt": "Dr Brooks emphasises that a narrower band across ensemble projections does NOT indicate that",
            "options": [
              "shared methodological weaknesses among modelling groups have been eradicated.",
              "climate variability has become easier for consortium analysts to communicate.",
              "previous ensemble runs systematically exaggerated the pace of sea-level rise."
            ],
            "answer": 0,
            "evidence": "nor does it mean we have eliminated structural blind spots shared by every coding team",
            "whyWrong": {
              "1": "Ông không đề cập đến việc dễ truyền đạt hơn hay không mà phủ định chuyện loại bỏ được điểm mù hệ thống.",
              "2": "Ông hoàn toàn không nói các mô hình trước đây phóng đại tốc độ nước biển dâng."
            },
            "fixTip": "Bắt cấu trúc phủ định kép 'does not imply... nor does it mean...' để khóa đúng điều người nói bác bỏ.",
            "vocabTags": [
              "ensemble projections",
              "structural blind spots",
              "volatility"
            ]
          },
          {
            "id": "c2-t1-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "According to Dr Brooks, why do officials insist on single-point forecasts?",
            "options": [
              "They lack the technical staff required to interpret probability distributions.",
              "They worry ranges will delay parliamentary approval of emergency legislation.",
              "They prefer an illusion of precision that shields policy choices from public scrutiny."
            ],
            "answer": 2,
            "evidence": "fabricate precision simply to spare decision-makers the discomfort of defending a hedged investment",
            "whyWrong": {
              "0": "Ông không cho rằng quan chức thiếu năng lực kỹ thuật; lý do chính là tính dễ bảo vệ về mặt chính trị.",
              "1": "Không có chi tiết nào về việc trì hoãn phê duyệt luật khẩn cấp tại quốc hội."
            },
            "fixTip": "Liên kết 'political defensibility' và 'spare decision-makers the discomfort of defending a hedged investment' với ý 'shields policy choices from scrutiny'.",
            "vocabTags": [
              "point estimate",
              "fabricate precision",
              "hedged investment"
            ]
          },
          {
            "id": "c2-t1-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — Two bioethicists examining provisional guidance",
            "skill": "main_idea",
            "prompt": "What central argument does Dr Ortiz advance about authoritative public messaging?",
            "options": [
              "Maintaining consistent rhetoric prevents erosion of compliance during emergencies.",
              "Projecting unwarranted certainty ultimately damages credibility more than acknowledging doubt.",
              "Frequent updates should be withheld until observational datasets reach full maturity."
            ],
            "answer": 1,
            "evidence": "when guidance is delivered with theatrical finality and later quietly revised, citizens infer either incompetence or manipulation",
            "whyWrong": {
              "0": "Đó chính là nỗi lo sai lầm của các ủy ban ('often equate candour... with recklessness') mà bà Ortiz bác bỏ.",
              "2": "Bà phản đối việc che giấu tính tạm thời của bằng chứng, chứ không kêu gọi trì hoãn cập nhật."
            },
            "fixTip": "Tìm câu chuyển ý 'In practice, the opposite erosion happens:' vì nó nêu trực tiếp luận điểm trung tâm của diễn giả.",
            "vocabTags": [
              "theatrical finality",
              "provisional wording",
              "public compliance"
            ]
          },
          {
            "id": "c2-t1-q6",
            "num": 6,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "Which survey finding does Prof Gallagher report regarding explicitly provisional guidance?",
            "options": [
              "Approximately 68% perceived the agency as more trustworthy when it stated evidential limits.",
              "About 41% abandoned short-term advice after hearing uncertain language.",
              "Nearly 68% demanded firmer directives before altering daily behaviour."
            ],
            "answer": 0,
            "evidence": "Roughly sixty-eight per cent of participants rated the advisory body as more credible",
            "whyWrong": {
              "1": "Con số 41% là tỷ lệ đánh giá thông điệp mang tính khẳng định tuyệt đối là đáng tin hơn, không phải tỷ lệ bỏ tuân thủ.",
              "2": "Bài nói khẳng định cả hai nhóm đều có mức độ tuân thủ ngắn hạn tương tự nhau."
            },
            "fixTip": "Phân biệt rõ hai số liệu đối lập 68% (provisional wording) và 41% (unqualified directive) cùng đối tượng đo lường là độ tin cậy.",
            "vocabTags": [
              "credibility",
              "unqualified directive",
              "short-term adherence"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion: Institutionalising Epistemic Modesty",
        "instructions": "You will hear Professor Evelyn Shaw giving a keynote lecture on epistemic humility inside government advisory panels. For questions 7–15, complete the sentences with a word or short phrase.",
        "formTitle": "Reforming Scientific Advisory Panels",
        "multiExtract": false,
        "script": [
          {
            "qId": "c2-t1-q7",
            "speaker": "Prof Evelyn Shaw",
            "voice": "female_uk",
            "text": "Good evening, everyone. Two years ago I was invited to audit how three national advisory committees handled contested evidence over a period of fourteen months, tracking every draft briefing from internal workshop through ministerial sign-off."
          },
          {
            "qId": "c2-t1-q8",
            "speaker": "Prof Evelyn Shaw",
            "voice": "female_uk",
            "text": "What surprised me was not overt political interference—we saw surprisingly little of that—but a quieter pathology I have come to call cognitive lock-in, whereby an early working hypothesis hardens into unspoken orthodoxy simply because revising it feels administratively costly."
          },
          {
            "qId": "c2-t1-q9",
            "speaker": "Prof Evelyn Shaw",
            "voice": "female_uk",
            "text": "To counteract that drift, our first proposal was a formal dissent register attached to every major synthesis report. Critics panicked, assuming we were handing minority voices binding vetoes, whereas in reality the register exists solely to preserve reasoned disagreement for future review."
          },
          {
            "qId": "c2-t1-q10",
            "speaker": "Prof Evelyn Shaw",
            "voice": "female_uk",
            "text": "Tracing where miscalculations actually originated also upended conventional wisdom. Journalists typically blamed rushed modelling software, yet across our sample the primary culprit was legacy datasets whose original sampling exclusions had quietly gone undocumented for decades."
          },
          {
            "qId": "c2-t1-q11",
            "speaker": "Prof Evelyn Shaw",
            "voice": "female_uk",
            "text": "Quantitatively, the scale of unrecorded caveats was sobering. When independent reviewers examined archived executive summaries, roughly thirty-eight per cent omitted the sensitivity assumptions that had shaped the panel's core recommendation."
          },
          {
            "qId": "c2-t1-q12",
            "speaker": "Prof Evelyn Shaw",
            "voice": "female_uk",
            "text": "Language matters just as much as procedure. Rather than presenting early forecasts as finished monuments of fact, senior chairs should frame them as provisional scaffolding—sturdy enough to support immediate action, yet explicitly built to be adjusted or dismantled."
          },
          {
            "qId": "c2-t1-q13",
            "speaker": "Prof Evelyn Shaw",
            "voice": "female_uk",
            "text": "Annual peer workshops rarely expose blind spots because participants already share disciplinary instincts. We therefore substituted routine courtesy reviews with structured adversarial audits, pairing panel members against economists and historians instructed to stress-test every tacit premise."
          },
          {
            "qId": "c2-t1-q14",
            "speaker": "Prof Evelyn Shaw",
            "voice": "female_uk",
            "text": "Accountability also requires institutional memory long after headlines fade. Our governance charter stipulates that raw deliberation transcripts and minority memos remain publicly retrievable for at least seven years, rather than being purged once an emergency concludes."
          },
          {
            "qId": "c2-t1-q15",
            "speaker": "Prof Evelyn Shaw",
            "voice": "female_uk",
            "text": "Ultimately, epistemic humility is not an invitation to cynicism or endless paralysis. Its true objective is calibrated trust: enabling societies to rely on expert judgement precisely in proportion to the strength of the evidence behind it."
          }
        ],
        "questions": [
          {
            "id": "c2-t1-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Prof Shaw monitored the internal drafting process of three advisory panels for ______.",
            "hint": "Khoảng thời gian (số + danh từ)",
            "answer": "fourteen months",
            "accept": [
              "fourteen months",
              "14 months"
            ],
            "evidence": "over a period of fourteen months",
            "whyWrong": "Đừng nhầm với cụm 'Two years ago' ở đầu câu; đó là mốc bắt đầu cuộc kiểm toán, không phải thời lượng theo dõi.",
            "fixTip": "Nghe sát giới từ chỉ thời lượng 'over a period of...' thay vì mốc thời gian quá khứ 'ago'.",
            "vocabTags": [
              "advisory committee",
              "contested evidence",
              "ministerial sign-off"
            ]
          },
          {
            "id": "c2-t1-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Prof Shaw uses the term ______ to describe early assumptions that silently become fixed orthodoxy.",
            "hint": "Cụm từ chuyên môn (2–3 từ)",
            "answer": "cognitive lock-in",
            "accept": [
              "cognitive lock-in",
              "cognitive lock in"
            ],
            "evidence": "a quieter pathology I have come to call cognitive lock-in",
            "whyWrong": "Cụm 'overt political interference' là yếu tố bà phủ nhận vì hiếm gặp; thuật ngữ đúng đứng sau 'I have come to call'.",
            "fixTip": "Chú ý tín hiệu định nghĩa 'I have come to call...' để ghi chính xác thuật ngữ gốc của diễn giả.",
            "vocabTags": [
              "cognitive lock-in",
              "unspoken orthodoxy",
              "working hypothesis"
            ]
          },
          {
            "id": "c2-t1-q9",
            "num": 9,
            "type": "gap",
            "skill": "negation",
            "prompt": "Opponents mistakenly feared that formal dissent registers would give minority scientists ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "binding vetoes",
            "accept": [
              "binding vetoes",
              "binding veto"
            ],
            "evidence": "assuming we were handing minority voices binding vetoes",
            "whyWrong": "Từ 'reasoned disagreement' là mục đích thật sự của sổ lưu bất đồng, không phải quyền lực mà người chỉ trích lo sợ.",
            "fixTip": "Tách rõ vế giả định sai ('assuming we were handing...') với mục đích thực ('whereas in reality...').",
            "vocabTags": [
              "dissent register",
              "binding vetoes",
              "reasoned disagreement"
            ]
          },
          {
            "id": "c2-t1-q10",
            "num": 10,
            "type": "gap",
            "skill": "distractor",
            "prompt": "According to Prof Shaw's sample, errors stemmed primarily from undocumented exclusions in ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "legacy datasets",
            "accept": [
              "legacy datasets",
              "legacy data sets"
            ],
            "evidence": "the primary culprit was legacy datasets whose original sampling exclusions",
            "whyWrong": "Báo chí thường đổ lỗi cho 'rushed modelling software', nhưng diễn giả đưa ra để bác bỏ trước khi nêu nguyên nhân chính.",
            "fixTip": "Bắt cấu trúc tương phản 'typically blamed..., yet... the primary culprit was...' để tránh bẫy nghe nhầm.",
            "vocabTags": [
              "legacy datasets",
              "sampling exclusions",
              "conventional wisdom"
            ]
          },
          {
            "id": "c2-t1-q11",
            "num": 11,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Independent reviewers found that roughly ______ of archived summaries left out key sensitivity assumptions.",
            "hint": "Tỷ lệ phần trăm",
            "answer": "thirty-eight per cent",
            "accept": [
              "thirty-eight per cent",
              "38%",
              "38 percent",
              "thirty-eight percent"
            ],
            "evidence": "roughly thirty-eight per cent omitted the sensitivity assumptions",
            "whyWrong": "Cẩn thận nhầm chữ số hàng chục và hàng đơn vị (như 83% hay 30%); câu chỉ nêu duy nhất một tỷ lệ.",
            "fixTip": "Chú ý phụ âm cuối của 'thirty-eight' và giữ đúng đơn vị phần trăm khi điền đáp án.",
            "vocabTags": [
              "archived summaries",
              "sensitivity assumptions",
              "unrecorded caveats"
            ]
          },
          {
            "id": "c2-t1-q12",
            "num": 12,
            "type": "gap",
            "skill": "inference",
            "prompt": "Chairs are urged to present preliminary projections as ______, acknowledging they may later be replaced.",
            "hint": "Cụm danh từ ẩn dụ (2 từ)",
            "answer": "provisional scaffolding",
            "accept": [
              "provisional scaffolding"
            ],
            "evidence": "should frame them as provisional scaffolding",
            "whyWrong": "'Finished monuments of fact' là cách diễn đạt bà khuyên nên tránh ('Rather than presenting...').",
            "fixTip": "Theo dõi cấu trúc 'Rather than X, ... should frame them as Y' để chọn đúng ẩn dụ được khuyến nghị.",
            "vocabTags": [
              "provisional scaffolding",
              "preliminary projections",
              "dismantled"
            ]
          },
          {
            "id": "c2-t1-q13",
            "num": 13,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Routine courtesy checks were replaced by structured ______ involving experts from outside disciplines.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "adversarial audits",
            "accept": [
              "adversarial audits",
              "adversarial audit"
            ],
            "evidence": "substituted routine courtesy reviews with structured adversarial audits",
            "whyWrong": "'Annual peer workshops' và 'courtesy reviews' đều là quy trình cũ bị thay thế, không phải giải pháp mới.",
            "fixTip": "Tìm cụm danh từ đứng ngay sau 'substituted X with structured...' và kiểm tra số nhiều.",
            "vocabTags": [
              "adversarial audits",
              "disciplinary instincts",
              "tacit premise"
            ]
          },
          {
            "id": "c2-t1-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Under the new charter, raw transcripts and dissenting notes must stay accessible for at least ______.",
            "hint": "Khoảng thời gian (số + năm)",
            "answer": "seven years",
            "accept": [
              "seven years",
              "7 years"
            ],
            "evidence": "remain publicly retrievable for at least seven years",
            "whyWrong": "Không có con số nào khác trong câu này nhưng cần điền cả đơn vị 'years' để câu hoàn chỉnh ngữ pháp.",
            "fixTip": "Luôn đọc lại câu sau khi điền để bảo đảm khớp giới từ 'for at least ______'.",
            "vocabTags": [
              "governance charter",
              "deliberation transcripts",
              "institutional memory"
            ]
          },
          {
            "id": "c2-t1-q15",
            "num": 15,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Prof Shaw concludes that the real goal of epistemic humility is building ______ among the public.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "calibrated trust",
            "accept": [
              "calibrated trust"
            ],
            "evidence": "Its true objective is calibrated trust",
            "whyWrong": "'Cynicism' và 'endless paralysis' là những hiểu lầm mà bà phủ định ở câu trước đó.",
            "fixTip": "Nghe rõ tín hiệu tổng kết 'Its true objective is...' ở cuối bài để chép chính xác tính từ đi kèm 'trust'.",
            "vocabTags": [
              "calibrated trust",
              "epistemic humility",
              "expert judgement"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Panel Discussion: Falsification, Authority and Doubt",
        "instructions": "You will hear a panel discussion in which a philosopher of science, Dr Beatrice Hale, and a research statistician, Professor David Kwon, talk about scientific consensus. For questions 16–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "c2-t1-q16",
            "speaker": "Marcus Bellamy",
            "voice": "male_uk",
            "text": "Welcome to Philosophy in Practice. Dr Hale, undergraduates still learn Karl Popper's rule that one decisive refutation collapses a theory. Why do practising philosophers find that account so unsatisfying?"
          },
          {
            "qId": "c2-t1-q16",
            "speaker": "Dr Beatrice Hale",
            "voice": "female_uk",
            "text": "Popper gave us a marvellous antidote to dogma, of course, and nobody wants to scrap empirical testing. My objection is purely to turning falsification into a mechanical laboratory checklist. In real fieldwork, an anomalous reading never arrives with a neat label saying 'theory broken'; it arrives entangled with instrument calibration, auxiliary hypotheses, and contested boundary conditions. Treating a single glitch as a verdict simply confuses experimental noise with conceptual refutation."
          },
          {
            "qId": "c2-t1-q17",
            "speaker": "Marcus Bellamy",
            "voice": "male_uk",
            "text": "Professor Kwon, critics often raise a parallel complaint about Bayesian methods in clinical trials—that letting researchers assign prior probabilities injects subjective bias directly into evidence."
          },
          {
            "qId": "c2-t1-q17",
            "speaker": "Prof David Kwon",
            "voice": "male_us",
            "text": "I hear that weekly, and I always answer that subjectivity didn't suddenly sneak in through the Bayes door. Choosing a significance cut-off or deciding which patient subgroups count as comparable already encodes judgement. What Bayesian priors definitely do not grant is a free pass to rig outcomes indefinitely; once enough high-quality trial data accumulate, wildly divergent starting priors still converge strikingly fast."
          },
          {
            "qId": "c2-t1-q18",
            "speaker": "Marcus Bellamy",
            "voice": "male_uk",
            "text": "Yet even when methods are transparent, Dr Hale, institutions face what you've called the paradox of scientific authority. What drives it?"
          },
          {
            "qId": "c2-t1-q18",
            "speaker": "Dr Beatrice Hale",
            "voice": "female_uk",
            "text": "Think of it this way: the very mechanisms that make science self-correcting—public rebuttal, revised models, sharp methodological disputes—look from the outside like disarray. Yet the moment a scientific academy suppresses visible debate to project unified strength, it quietly destroys the exact credential that justified trusting it in the first place."
          },
          {
            "qId": "c2-t1-q19",
            "speaker": "Marcus Bellamy",
            "voice": "male_uk",
            "text": "Is the bottleneck really communication, David, or are funding incentives stacked against self-correction?"
          },
          {
            "qId": "c2-t1-q19",
            "speaker": "Prof David Kwon",
            "voice": "male_us",
            "text": "Follow the grant renewals. If a consortium spends three million pounds verifying an established finding and quietly confirming a small effect size, it struggles to justify phase two. Meanwhile, announcing a speculative mechanism with catchy acronyms practically writes the next press release for the funder. We shouldn't act shocked when rational labs behave accordingly."
          },
          {
            "qId": "c2-t1-q20",
            "speaker": "Marcus Bellamy",
            "voice": "male_uk",
            "text": "So briefly, before we close, what would genuinely improve how lay audiences interpret consensus?"
          },
          {
            "qId": "c2-t1-q20",
            "speaker": "Dr Beatrice Hale",
            "voice": "female_uk",
            "text": "Stop teaching science solely as an encyclopaedia of settled answers. Citizens who watch how claims survive hostile scrutiny are far less shaken when details evolve."
          },
          {
            "qId": "c2-t1-q20",
            "speaker": "Prof David Kwon",
            "voice": "male_us",
            "text": "Couldn't agree more. Demystifying the revision process matters far more than dumping extra charts onto a briefing slide; people respect conclusions more once they see how relentlessly those conclusions were stress-tested."
          }
        ],
        "questions": [
          {
            "id": "c2-t1-q16",
            "num": 16,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Why does Dr Hale reject treating falsification as a straightforward laboratory checklist?",
            "options": [
              "Empirical testing has largely been superseded by theoretical modelling.",
              "Modern undergraduates misunderstand Popper's opposition to dogmatic thinking.",
              "Anomalous observations cannot easily be separated from background assumptions and technical error.",
              "Most scientific anomalies arise exclusively from deliberate mishandling of instruments."
            ],
            "answer": 2,
            "evidence": "it arrives entangled with instrument calibration, auxiliary hypotheses, and contested boundary conditions",
            "whyWrong": {
              "0": "Bà khẳng định không ai muốn loại bỏ kiểm nghiệm thực nghiệm ('nobody wants to scrap empirical testing').",
              "1": "Bà không chê trách việc sinh viên hiểu sai Popper về chống giáo điều mà phê phán cách áp dụng máy móc.",
              "3": "Bà nói lỗi thiết bị và giả thuyết phụ đan xen với dữ liệu bất thường, không nói phần lớn do thao tác cố ý sai."
            },
            "fixTip": "Nghe kỹ từ 'entangled with...' để nắm đúng bản chất phức hợp của quan sát bất thường trong thực tế.",
            "vocabTags": [
              "falsification",
              "auxiliary hypotheses",
              "boundary conditions"
            ]
          },
          {
            "id": "c2-t1-q17",
            "num": 17,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Prof Kwon explicitly deny about Bayesian prior probabilities in clinical trials?",
            "options": [
              "That researchers exercise judgement when defining statistical thresholds.",
              "That they allow investigators to manipulate final conclusions indefinitely.",
              "That critics frequently accuse the framework of introducing subjectivity.",
              "That large volumes of rigorous trial data can override initial assumptions."
            ],
            "answer": 1,
            "evidence": "What Bayesian priors definitely do not grant is a free pass to rig outcomes indefinitely",
            "whyWrong": {
              "0": "Ngược lại, ông thừa nhận việc chọn ngưỡng ý nghĩa hay phân nhóm bệnh nhân vốn đã mang yếu tố phán đoán.",
              "2": "Ông xác nhận ông nghe lời chỉ trích đó hằng tuần, không hề phủ nhận việc giới phê bình phàn nàn.",
              "3": "Ông khẳng định dữ liệu chất lượng cao tích lũy đủ lớn sẽ làm các giả định ban đầu hội tụ lại rất nhanh."
            },
            "fixTip": "Tập trung vào mệnh đề chẻ phủ định 'What... definitely do not grant is...' để loại bỏ các ý ngược nghĩa.",
            "vocabTags": [
              "Bayesian priors",
              "significance cut-off",
              "rig outcomes"
            ]
          },
          {
            "id": "c2-t1-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What paradox of scientific authority does Dr Hale identify?",
            "options": [
              "Public respect rises whenever academies present a strictly unified front.",
              "Laypeople understand technical disputes better than researchers anticipate.",
              "Internal self-correction makes scientific conclusions slower to apply in emergencies.",
              "Concealing open disagreement undermines the very trustworthiness it aims to safeguard."
            ],
            "answer": 3,
            "evidence": "suppresses visible debate to project unified strength, it quietly destroys the exact credential that justified trusting it",
            "whyWrong": {
              "0": "Bà lập luận ngược lại: che giấu tranh luận để tỏ ra đồng nhất sẽ phá hủy uy tín khoa học.",
              "1": "Bà nhận xét từ bên ngoài, tranh luận nội bộ trông giống như sự hỗn loạn ('look from the outside like disarray').",
              "2": "Đoạn trả lời không nhắc tới tốc độ ứng dụng trong tình huống khẩn cấp."
            },
            "fixTip": "Diễn giải lại cặp đối lập giữa 'project unified strength' và 'destroys the exact credential' để bắt đúng nghịch lý.",
            "vocabTags": [
              "self-correcting",
              "public rebuttal",
              "unified strength"
            ]
          },
          {
            "id": "c2-t1-q19",
            "num": 19,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Prof Kwon imply about grant-funding bodies' current incentives?",
            "options": [
              "They favour eye-catching novelty over painstaking verification of existing claims.",
              "They refuse to allocate budgets above three million pounds to empirical consortia.",
              "They actively discourage press coverage of early-stage mechanistic theories.",
              "They unfairly blame laboratories for publishing modest, statistically reliable effects."
            ],
            "answer": 0,
            "evidence": "announcing a speculative mechanism with catchy acronyms practically writes the next press release for the funder",
            "whyWrong": {
              "1": "Con số ba triệu bảng chỉ là ví dụ minh họa cho một nghiên cứu xác minh khó xin tài trợ giai đoạn hai.",
              "2": "Ngược lại, các lý thuyết suy đoán dễ được đánh bóng truyền thông cho nhà tài trợ.",
              "3": "Ông nói các phòng thí nghiệm chỉ đang phản ứng hợp lý trước cơ chế thưởng, không nói nhà tài trợ đổ lỗi."
            },
            "fixTip": "Đọc hàm ý châm biếm qua từ 'catchy acronyms' và câu kết 'We shouldn't act shocked when rational labs behave accordingly'.",
            "vocabTags": [
              "grant renewals",
              "speculative mechanism",
              "effect size"
            ]
          },
          {
            "id": "c2-t1-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "On what point do Dr Hale and Prof Kwon clearly converge regarding public audiences?",
            "options": [
              "Visual data charts should replace narrative explanations in government briefings.",
              "School curricula should remove contested theories until consensus solidifies.",
              "Showing how claims endure rigorous questioning builds stronger public understanding.",
              "Experts must simplify methodology so laypeople never encounter uncertainty."
            ],
            "answer": 2,
            "evidence": "people respect conclusions more once they see how relentlessly those conclusions were stress-tested",
            "whyWrong": {
              "0": "Prof Kwon nói rõ việc làm sáng tỏ quy trình chỉnh sửa quan trọng hơn nhiều so với nhồi thêm biểu đồ ('dumping extra charts').",
              "1": "Dr Hale phản đối dạy khoa học như bách khoa toàn thư gồm các đáp án cố định.",
              "3": "Cả hai đều kêu gọi cho công chúng thấy cách luận điểm vượt qua phản biện, không che giấu sự không chắc chắn."
            },
            "fixTip": "So khớp hai câu kết nối nhau: 'survive hostile scrutiny' (Hale) và 'relentlessly... stress-tested' (Kwon).",
            "vocabTags": [
              "hostile scrutiny",
              "demystifying",
              "stress-tested"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Dual Matching: Five Scholars on Paradigm Shifts",
        "instructions": "You will hear five short extracts in which scholars talk about revising their views on scientific consensus. While you listen, you must complete both tasks. For questions 21–25, choose from the list (A–H) what first prompted each speaker to rethink an accepted view. For questions 26–30, choose from the list (A–H) the institutional vulnerability each speaker identifies as most urgent.",
        "multiExtract": true,
        "taskOneTitle": "Task One — What prompted each speaker to rethink an accepted view?",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "An archival translation that contradicted textbook citations"
          },
          {
            "key": "B",
            "text": "A public lecture delivered by an industry outsider"
          },
          {
            "key": "C",
            "text": "Unexpected resistance when replicating a benchmark study"
          },
          {
            "key": "D",
            "text": "A cross-disciplinary critique during an ethics review"
          },
          {
            "key": "E",
            "text": "Direct observation of clinical practice contradicting policy models"
          },
          {
            "key": "F",
            "text": "An unexplained discrepancy between two satellite instruments"
          },
          {
            "key": "G",
            "text": "Access to previously embargoed raw laboratory notebooks"
          },
          {
            "key": "H",
            "text": "A sudden policy reversal demanded by parliamentary counsel"
          }
        ],
        "taskTwoTitle": "Task Two — Which institutional vulnerability does each speaker highlight?",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "Over-reliance on closed proprietary software architectures"
          },
          {
            "key": "B",
            "text": "Weak incentives to retract widely cited foundational papers"
          },
          {
            "key": "C",
            "text": "Shortage of specialist science journalists in regional media"
          },
          {
            "key": "D",
            "text": "Fragmentation of ethics oversight across national borders"
          },
          {
            "key": "E",
            "text": "Chronic underfunding of long-term archival curation"
          },
          {
            "key": "F",
            "text": "Excessive deference toward senior committee chairs"
          },
          {
            "key": "G",
            "text": "Rapid turnover of statistical advisers in civil ministries"
          },
          {
            "key": "H",
            "text": "Commercial pressure to keep negative findings confidential"
          }
        ],
        "script": [
          {
            "qId": "c2-t1-q21",
            "qIds": [
              "c2-t1-q21",
              "c2-t1-q26"
            ],
            "extractGroup": "s1",
            "speaker": "Speaker 1",
            "voice": "female_uk",
            "text": "Early in my doctorate I treated the textbook consensus on attention fatigue as practically airtight. That complacency fractured when my team tried to recreate the flagship protocol word for word across three universities and couldn't nudge the effect size anywhere near the published baseline. What still alarms me today isn't occasional honest error, though; it's that repositories holding forty years of baseline recordings receive barely two per cent of the grant budget allocated to flashy new trials. Once those archives decay, nobody can even verify what yesterday's consensus rested on."
          },
          {
            "qId": "c2-t1-q22",
            "qIds": [
              "c2-t1-q22",
              "c2-t1-q27"
            ],
            "extractGroup": "s2",
            "speaker": "Speaker 2",
            "voice": "male_us",
            "text": "People assume I changed my stance after listening to a provocative keynote at a policy summit, though frankly I found that talk glib. What genuinely upended my assumptions was gaining clearance to inspect decades-old bench logs that had sat under embargo since the nineties; the selective omissions jumped off the page. Yet our broader system still fails to reckon with how reluctantly journals prune discredited classics. Nobody wants the reputational headache of retiring a landmark paper that anchors three thousand subsequent citations."
          },
          {
            "qId": "c2-t1-q23",
            "qIds": [
              "c2-t1-q23",
              "c2-t1-q28"
            ],
            "extractGroup": "s3",
            "speaker": "Speaker 3",
            "voice": "female_au",
            "text": "For years I cited the twentieth-century metabolic hypothesis verbatim, trusting the secondary reviews that summarised it. Only after stumbling across an unedited German monograph translated freshly by a colleague did I realise the original author had actually hedged the claim beyond recognition. Looking ahead, the far riskier bottleneck lies in privately sponsored trials: contracts routinely bury inconclusive or unfavourable curves inside non-disclosure clauses, leaving public synthesis panels reviewing only the flattering half of the record."
          },
          {
            "qId": "c2-t1-q24",
            "qIds": [
              "c2-t1-q24",
              "c2-t1-q29"
            ],
            "extractGroup": "s4",
            "speaker": "Speaker 4",
            "voice": "male_uk",
            "text": "It wasn't a heated courtroom cross-examination or an ethics board rebuke that forced my recalibration, contrary to what colleagues sometimes recall. It happened quietly when two orbiting sensors calibrated by separate agencies kept diverging over the exact same coastal plume, refusing to reconcile under our neat consensus equation. Today, my deepest worry is that entire atmospheric suites run behind opaque vendor licences; independent researchers simply cannot audit the code governing the numbers everyone treats as gospel."
          },
          {
            "qId": "c2-t1-q25",
            "qIds": [
              "c2-t1-q25",
              "c2-t1-q30"
            ],
            "extractGroup": "s5",
            "speaker": "Speaker 5",
            "voice": "female_us",
            "text": "I arrived on our hospital oversight committee utterly persuaded that our risk-stratification score captured patient vulnerability cleanly. It took a sociologist sitting beside the clinicians to ask why our intake metrics implicitly penalized rural transport gaps—a question none of the biostatisticians had thought to raise. The deeper cultural flaw that still lingers, though, has nothing to do with statistical literacy: junior fellows simply hesitate to contradict emeritus chairs whose endorsement dictates their future appointments."
          }
        ],
        "questions": [
          {
            "id": "c2-t1-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 — Task 1: Catalyst for rethinking consensus",
            "answer": "C",
            "evidence": "tried to recreate the flagship protocol word for word across three universities and couldn't nudge the effect size",
            "whyWrong": "Diễn giả đề cập luận án và tài liệu nền nhưng cú hích thực sự là thất bại khi tái lập giao thức chuẩn.",
            "fixTip": "Nghe đồng thời cả hai nhiệm vụ: nửa đầu mỗi đoạn thường trả lời Task 1 về bước ngoặt nhận thức.",
            "vocabTags": [
              "flagship protocol",
              "baseline",
              "complacency"
            ]
          },
          {
            "id": "c2-t1-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "distractor",
            "prompt": "Speaker 2 — Task 1: Catalyst for rethinking consensus",
            "answer": "G",
            "evidence": "gaining clearance to inspect decades-old bench logs that had sat under embargo",
            "whyWrong": "Đừng chọn B (public lecture) vì người nói bác bỏ bài diễn thuyết đó là hời hợt ('found that talk glib').",
            "fixTip": "Loại ngay lựa chọn được nhắc kèm thái độ mỉa mai; 'bench logs... under embargo' khớp trực tiếp với phương án G.",
            "vocabTags": [
              "bench logs",
              "embargo",
              "selective omissions"
            ]
          },
          {
            "id": "c2-t1-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "paraphrase",
            "prompt": "Speaker 3 — Task 1: Catalyst for rethinking consensus",
            "answer": "A",
            "evidence": "stumbling across an unedited German monograph translated freshly by a colleague",
            "whyWrong": "Secondary reviews chỉ là nguồn khiến cô tin nhầm lúc đầu, không phải nguyên nhân buộc cô thay đổi góc nhìn.",
            "fixTip": "Ánh xạ 'unedited German monograph translated freshly' sang 'archival translation' ở phương án A.",
            "vocabTags": [
              "monograph",
              "secondary reviews",
              "hedged"
            ]
          },
          {
            "id": "c2-t1-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "negation",
            "prompt": "Speaker 4 — Task 1: Catalyst for rethinking consensus",
            "answer": "F",
            "evidence": "two orbiting sensors calibrated by separate agencies kept diverging over the exact same coastal plume",
            "whyWrong": "Ông phủ nhận thẳng cả phiên tòa lẫn lời khiển trách của hội đồng đạo đức ('It wasn't... an ethics board rebuke'), tránh bẫy chọn D.",
            "fixTip": "Nghe cấu trúc phủ định mở đầu 'It wasn't...' rồi bám vào hình ảnh 'two orbiting sensors... diverging' (F).",
            "vocabTags": [
              "orbiting sensors",
              "calibrated",
              "diverging"
            ]
          },
          {
            "id": "c2-t1-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 1: Catalyst for rethinking consensus",
            "answer": "D",
            "evidence": "a sociologist sitting beside the clinicians to ask why our intake metrics implicitly penalized rural transport gaps",
            "whyWrong": "Không có quan sát lâm sàng mâu thuẫn mô hình (E); chính câu hỏi liên ngành từ nhà xã hội học trong ủy ban đạo đức mới là cú hích.",
            "fixTip": "Kết hợp bối cảnh 'oversight committee' với góc nhìn từ ngành xã hội học để suy ra đáp án D.",
            "vocabTags": [
              "risk-stratification",
              "intake metrics",
              "oversight committee"
            ]
          },
          {
            "id": "c2-t1-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "detail_num",
            "prompt": "Speaker 1 — Task 2: Urgent institutional vulnerability",
            "answer": "E",
            "evidence": "repositories holding forty years of baseline recordings receive barely two per cent of the grant budget",
            "whyWrong": "Speaker 1 không nhắc đến phần mềm độc quyền hay áp lực thương mại; trọng tâm là tỷ lệ ngân sách quá thấp (2%) cho lưu trữ.",
            "fixTip": "Chú ý con số 'barely two per cent' đi liền 'repositories' để nối thẳng với 'underfunding of long-term archival curation'.",
            "vocabTags": [
              "repositories",
              "archival curation",
              "baseline recordings"
            ]
          },
          {
            "id": "c2-t1-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "negation",
            "prompt": "Speaker 2 — Task 2: Urgent institutional vulnerability",
            "answer": "B",
            "evidence": "how reluctantly journals prune discredited classics",
            "whyWrong": "Cụm 'Nobody wants the reputational headache' nhấn mạnh sự né tránh thu hồi bài báo kinh điển sai sót, không phải lỗi luân chuyển nhân sự.",
            "fixTip": "Bám động từ hình tượng 'prune discredited classics' và 'retiring a landmark paper' để khớp với 'retract... papers' (B).",
            "vocabTags": [
              "discredited classics",
              "reputational headache",
              "landmark paper"
            ]
          },
          {
            "id": "c2-t1-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "inference",
            "prompt": "Speaker 3 — Task 2: Urgent institutional vulnerability",
            "answer": "H",
            "evidence": "contracts routinely bury inconclusive or unfavourable curves inside non-disclosure clauses",
            "whyWrong": "Cô không phê bình quy trình biên tập báo chí hay thiếu kinh phí lưu trữ, mà cảnh báo điều khoản bảo mật che giấu kết quả bất lợi.",
            "fixTip": "Liên hệ 'non-disclosure clauses' và 'privately sponsored trials' sang áp lực thương mại giấu kết quả âm tính (H).",
            "vocabTags": [
              "non-disclosure clauses",
              "unfavourable curves",
              "synthesis panels"
            ]
          },
          {
            "id": "c2-t1-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 — Task 2: Urgent institutional vulnerability",
            "answer": "A",
            "evidence": "entire atmospheric suites run behind opaque vendor licences",
            "whyWrong": "Nỗi lo cốt lõi của ông nằm ở mã nguồn đóng không thể kiểm toán chứ không phải sự phụ thuộc vào chủ tịch ủy ban.",
            "fixTip": "Chuyển đổi 'opaque vendor licences' và 'cannot audit the code' thành 'closed proprietary software' (A).",
            "vocabTags": [
              "opaque vendor licences",
              "audit the code",
              "proprietary"
            ]
          },
          {
            "id": "c2-t1-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 — Task 2: Urgent institutional vulnerability",
            "answer": "F",
            "evidence": "junior fellows simply hesitate to contradict emeritus chairs whose endorsement dictates their future appointments",
            "whyWrong": "Speaker 5 bác bỏ giả thuyết về 'statistical literacy', nên không phải vấn đề cố vấn thống kê (G) mà là tâm lý nể nang người đứng đầu.",
            "fixTip": "Nhận diện bẫy 'has nothing to do with statistical literacy' để khoanh đúng sự phục tùng thái quá trước chủ tịch cấp cao (F).",
            "vocabTags": [
              "emeritus chairs",
              "deference",
              "appointments"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "c2-t2",
    "level": "C2",
    "index": 2,
    "free": true,
    "durationMin": 40,
    "title": "Linguistic Relativity & Endangered Dialects",
    "topic": "Linguistics & Culture",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Paired Extracts on Language & Thought",
        "instructions": "You will hear three different extracts. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "qId": "c2-t2-q1",
            "extractGroup": "e1",
            "speaker": "Dr Claire Henderson",
            "voice": "female_au",
            "text": "When regional councils fund dialect dictionaries, they genuinely believe they have safeguarded a heritage tongue. Yet pinning fluid oral cadence onto printed pages alone achieves little more than taxidermy. Without active conversational niches where jokes, idioms, and intonation evolve naturally, spelling standardisation freezes a living idiom into a museum exhibit."
          },
          {
            "qId": "c2-t2-q2",
            "extractGroup": "e1",
            "speaker": "Prof Owen Pritchard",
            "voice": "male_uk",
            "text": "Still, many elders I interview hesitate before letting visiting academics record household banter, don't they? Even well-meaning researchers sometimes leave communities feeling simultaneously prized as curiosities and patronised as remnants of a vanishing past."
          },
          {
            "qId": "c2-t2-q2",
            "extractGroup": "e1",
            "speaker": "Dr Claire Henderson",
            "voice": "female_au",
            "text": "Indeed, ownership rights over recordings remain deeply contentious, particularly when younger speakers discover grandparents' phrasing packaged inside university repositories they can barely access."
          },
          {
            "qId": "c2-t2-q2",
            "extractGroup": "e1",
            "speaker": "Prof Owen Pritchard",
            "voice": "male_uk",
            "text": "Exactly—that uneasy pride paired with suspicion explains why so many revival pledges stall quietly once external grant cycles expire."
          },
          {
            "qId": "c2-t2-q3",
            "extractGroup": "e2",
            "speaker": "Dr Samuel Grant",
            "voice": "male_us",
            "text": "Your colour-sorting reaction times clearly show participants categorising turquoise chips faster when their native lexicon splits light and dark blue. Surely that settles the classic Whorfian argument?"
          },
          {
            "qId": "c2-t2-q3",
            "extractGroup": "e2",
            "speaker": "Dr Nadia Patel",
            "voice": "female_uk",
            "text": "Hardly. Our results show a subtle attentional nudge under split-second interference, not that vocabulary erects impassable walls around visual perception. Remove the verbal task load and those millisecond advantages evaporate almost entirely, proving people still distinguish identical hues regardless of labels."
          },
          {
            "qId": "c2-t2-q4",
            "extractGroup": "e2",
            "speaker": "Dr Samuel Grant",
            "voice": "male_us",
            "text": "That restraint is refreshing, because laboratory claims about linguistic determinism travel far faster on popular podcasts than the sober caveats appended to our methods sections."
          },
          {
            "qId": "c2-t2-q4",
            "extractGroup": "e2",
            "speaker": "Dr Nadia Patel",
            "voice": "female_uk",
            "text": "And once an exaggerated headline takes root, even replicating a modest priming effect feels strangely anticlimactic to journal referees."
          },
          {
            "qId": "c2-t2-q5",
            "extractGroup": "e3",
            "speaker": "Dr Miriam Novak",
            "voice": "female_us",
            "text": "Automated speech models trained on Indo-European broadcast archives perform miserably once you feed them contour-tone village speech. Worse, their smooth transcription interfaces disguise systematic errors: by ironing out glottal stops and pitch glides, the software quietly normalises unfamiliar grammar into standard prose before archivists notice anything missing."
          },
          {
            "qId": "c2-t2-q5",
            "extractGroup": "e3",
            "speaker": "Liam Foster",
            "voice": "male_au",
            "text": "And once those cleaned transcripts enter digital catalogues, future students take the corrupted text at face value rather than auditioning the original audio."
          },
          {
            "qId": "c2-t2-q6",
            "extractGroup": "e3",
            "speaker": "Dr Miriam Novak",
            "voice": "female_us",
            "text": "Precisely—the distortion becomes invisible infrastructure. Did your documentary team run a benchmark test on that Pacific pilot corpus?"
          },
          {
            "qId": "c2-t2-q6",
            "extractGroup": "e3",
            "speaker": "Liam Foster",
            "voice": "male_au",
            "text": "We did, and out of eighty-four distinct tonal minimal pairs verified by native elders, the model collapsed twenty-nine of them into indistinguishable homophones—though the vendor brochure still boasted ninety-six per cent headline accuracy."
          }
        ],
        "questions": [
          {
            "id": "c2-t2-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — A field linguist and an anthropologist on dialect revival",
            "skill": "distractor",
            "prompt": "What is Dr Henderson's primary objection to relying on printed dialect dictionaries?",
            "options": [
              "Regional councils rarely allocate sufficient funding to complete comprehensive volumes.",
              "Modern speakers prefer digital translation tools over conventional reference books.",
              "Written standardisation alone strips a spoken dialect of its living adaptability."
            ],
            "answer": 2,
            "evidence": "spelling standardisation freezes a living idiom into a museum exhibit",
            "whyWrong": {
              "0": "Cô không chê hội đồng thiếu tiền mà nói việc chỉ tài trợ từ điển in không đạt được mục tiêu bảo tồn sống.",
              "1": "Đoạn trích không hề đề cập đến công cụ dịch thuật kỹ thuật số."
            },
            "fixTip": "Nghe ẩn dụ mạnh 'achieves little more than taxidermy' và 'museum exhibit' để nắm thái độ phản đối.",
            "vocabTags": [
              "taxidermy",
              "conversational niches",
              "orthographic preservation"
            ]
          },
          {
            "id": "c2-t2-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How does Prof Pritchard characterise older speakers' feelings toward outsider linguists?",
            "options": [
              "They experience a conflicted mix of pride and wary resentment.",
              "They welcome documentation unconditionally to boost local tourism.",
              "They worry visiting scholars will ridicule the dialect's grammar publicly."
            ],
            "answer": 0,
            "evidence": "simultaneously prized as curiosities and patronised as remnants of a vanishing past",
            "whyWrong": {
              "1": "Ông nêu rõ nhiều trưởng lão ngần ngại cho phép ghi âm sinh hoạt gia đình.",
              "2": "Cảm giác khó chịu đến từ việc bị xem như hiện vật hiếm hay tàn dư quá khứ, không phải sợ bị chế giễu ngữ pháp."
            },
            "fixTip": "Cặp từ đối chiếu 'simultaneously prized... and patronised' cùng 'uneasy pride paired with suspicion' diễn tả thái độ mâu thuẫn.",
            "vocabTags": [
              "patronised",
              "curiosities",
              "uneasy pride"
            ]
          },
          {
            "id": "c2-t2-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — Two neurolinguists debating Whorfian experiments",
            "skill": "negation",
            "prompt": "Dr Patel stresses that her colour-sorting evidence does NOT prove that",
            "options": [
              "linguistic labels can slightly speed up categorisation during verbal tasks.",
              "vocabulary permanently restricts speakers' underlying ability to perceive colour.",
              "reaction-time advantages diminish once verbal interference is stripped away."
            ],
            "answer": 1,
            "evidence": "not that vocabulary erects impassable walls around visual perception",
            "whyWrong": {
              "0": "Bà chấp nhận có tác động nhẹ lên sự chú ý ('subtle attentional nudge') khi chịu tác vụ ngôn ngữ.",
              "2": "Đây là điều thí nghiệm thực sự chứng minh, không phải điều bà phủ nhận."
            },
            "fixTip": "Bắt cấu trúc phủ định trực tiếp 'not that...' và ẩn dụ 'impassable walls around visual perception'.",
            "vocabTags": [
              "Whorfian argument",
              "attentional nudge",
              "visual perception"
            ]
          },
          {
            "id": "c2-t2-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Dr Grant imply about the public reception of linguistic relativity research?",
            "options": [
              "Podcasts have become the most reliable avenue for sharing methodological caveats.",
              "Journal referees routinely exaggerate minor priming effects during peer review.",
              "Sensationalised versions overshadow the cautious findings reported in academic papers."
            ],
            "answer": 2,
            "evidence": "claims about linguistic determinism travel far faster on popular podcasts than the sober caveats",
            "whyWrong": {
              "0": "Ngược lại, podcast lan truyền tuyên bố mạnh hơn nhiều so với các lưu ý thận trọng trong bài báo.",
              "1": "Dr Patel chỉ nói kết quả khiêm tốn khiến biên tập viên thấy kém kịch tính, không nói họ phóng đại nó."
            },
            "fixTip": "Suy luận từ cụm 'travel far faster... than the sober caveats' để thấy sự lệch pha giữa truyền thông và học thuật.",
            "vocabTags": [
              "linguistic determinism",
              "sober caveats",
              "priming effect"
            ]
          },
          {
            "id": "c2-t2-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — An archivist and a broadcaster discussing AI transcription",
            "skill": "main_idea",
            "prompt": "What fundamental risk does Dr Novak associate with polished AI transcription tools?",
            "options": [
              "They silently erase crucial phonetic features and lend erroneous texts false authority.",
              "They refuse to process audio recorded outside major broadcasting studios.",
              "They are prohibitively expensive for small community archives to license."
            ],
            "answer": 0,
            "evidence": "their smooth transcription interfaces disguise systematic errors: by ironing out glottal stops and pitch glides",
            "whyWrong": {
              "1": "Công cụ vẫn chạy trên dữ liệu thôn làng nhưng cho kết quả sai lệch tinh vi.",
              "2": "Đoạn hội thoại không hề bàn về chi phí bản quyền phần mềm."
            },
            "fixTip": "Chú ý câu nhấn 'Worse, their smooth transcription interfaces disguise systematic errors' chỉ thẳng nguy cơ cốt lõi.",
            "vocabTags": [
              "contour-tone",
              "glottal stops",
              "invisible infrastructure"
            ]
          },
          {
            "id": "c2-t2-q6",
            "num": 6,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "What happened during the benchmark test on the Pacific pilot corpus?",
            "options": [
              "Roughly 96% of tonal contrasts were faithfully preserved by the software.",
              "Out of 84 verified tonal pairs, 29 were wrongly merged into identical forms.",
              "Native elders corrected 84% of the vendor's standard prose transcripts."
            ],
            "answer": 1,
            "evidence": "out of eighty-four distinct tonal minimal pairs verified by native elders, the model collapsed twenty-nine",
            "whyWrong": {
              "0": "Con số 96% chỉ là khẩu hiệu quảng cáo trên brochure của nhà cung cấp, đối lập với lỗi thực tế.",
              "2": "84 là tổng số cặp tối thiểu về thanh điệu được kiểm chứng, không phải tỷ lệ phần trăm sửa lỗi."
            },
            "fixTip": "Đừng bị hút vào con số 'ninety-six per cent' ở cuối câu; hãy đối chiếu chủ ngữ của nó là 'vendor brochure'.",
            "vocabTags": [
              "minimal pairs",
              "homophones",
              "benchmark test"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion: Maritime Micro-Dialects",
        "instructions": "You will hear Professor Kenneth Fraser delivering a lecture on documenting endangered coastal dialects. For questions 7–15, complete the sentences with a word or short phrase.",
        "formTitle": "The Coastal Dialect Documentation Project",
        "multiExtract": false,
        "script": [
          {
            "qId": "c2-t2-q7",
            "speaker": "Prof Kenneth Fraser",
            "voice": "male_uk",
            "text": "Good afternoon. Although our initial grant covered a brisk three-year pilot, the Coastal Dialect Survey actually ran across eighteen years of seasonal fieldwork, spanning storm-bound fishing ports from the northern isles to the eastern estuaries."
          },
          {
            "qId": "c2-t2-q8",
            "speaker": "Prof Kenneth Fraser",
            "voice": "male_uk",
            "text": "Before we began, local press reports warned of imminent language death. What our acoustic maps revealed instead was classic dialect levelling—distinctive local vowels smoothing gradually toward a regional urban norm without disappearing overnight."
          },
          {
            "qId": "c2-t2-q9",
            "speaker": "Prof Kenneth Fraser",
            "voice": "male_uk",
            "text": "We also pushed back against purist anxieties over loanwords. Adopting maritime terms from neighbouring fleets does not inherently signal cultural erasure; in port economies, borrowing often reflects inventive trade contact and practical resilience."
          },
          {
            "qId": "c2-t2-q10",
            "speaker": "Prof Kenneth Fraser",
            "voice": "male_uk",
            "text": "If you ask where our richest historical clues turned up, colleagues usually guess parish registers or Victorian ballads. In truth, the breakthrough source proved to be nineteenth-century harbour ledgers, where clerks spelled tide winds and hull repairs phonetically."
          },
          {
            "qId": "c2-t2-q11",
            "speaker": "Prof Kenneth Fraser",
            "voice": "male_uk",
            "text": "Demographically, the generational cliff was unmistakable. Among residents under thirty, barely twenty-two per cent consistently retained traditional directional markers distinguishing seaward from landward motion in casual conversation."
          },
          {
            "qId": "c2-t2-q12",
            "speaker": "Prof Kenneth Fraser",
            "voice": "male_uk",
            "text": "What makes those directional words irreplaceable isn't mere nostalgia. Together they form what we call embodied cartography: a spoken mental map tying wind shifts, tidal drag, and headland visibility directly into ordinary grammar."
          },
          {
            "qId": "c2-t2-q13",
            "speaker": "Prof Kenneth Fraser",
            "voice": "male_uk",
            "text": "Traditional one-on-one interviews tended to produce stiff, self-conscious speech. Consequently, we shifted our recordings into intergenerational salons hosted in village halls, allowing grandparents and teenagers to interrupt, tease, and negotiate meaning naturally."
          },
          {
            "qId": "c2-t2-q14",
            "speaker": "Prof Kenneth Fraser",
            "voice": "male_uk",
            "text": "That conversational approach paid off unexpectedly. By comparing cadence rather than isolated vocabulary lists, our analysts distinguished eleven coherent sub-varieties along a coastline where textbooks previously listed only two."
          },
          {
            "qId": "c2-t2-q15",
            "speaker": "Prof Kenneth Fraser",
            "voice": "male_uk",
            "text": "Living archives cannot freeze speech as it sounded in 1950, nor should they try. Their worth lies in fostering adaptive vitality, equipping communities to carry distinctive ways of noticing the world into modern life."
          }
        ],
        "questions": [
          {
            "id": "c2-t2-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "In total, fieldwork for the Coastal Dialect Survey spanned ______.",
            "hint": "Khoảng thời gian (số + năm)",
            "answer": "eighteen years",
            "accept": [
              "eighteen years",
              "18 years"
            ],
            "evidence": "actually ran across eighteen years of seasonal fieldwork",
            "whyWrong": "Đừng điền 'three years' — đó chỉ là thời lượng khoản tài trợ thí điểm ban đầu ('initial grant').",
            "fixTip": "Nghe cấu trúc đối lập 'Although our initial grant..., ... actually ran across...' để chọn số liệu tổng thực tế.",
            "vocabTags": [
              "seasonal fieldwork",
              "estuaries",
              "pilot grant"
            ]
          },
          {
            "id": "c2-t2-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Acoustic analysis showed ______ occurring, as coastal vowel sounds converged toward city norms.",
            "hint": "Thuật ngữ ngôn ngữ học (2 từ)",
            "answer": "dialect levelling",
            "accept": [
              "dialect levelling",
              "dialect leveling"
            ],
            "evidence": "revealed instead was classic dialect levelling",
            "whyWrong": "'Language death' là cách đưa tin phóng đại của báo chí địa phương mà diễn giả đã bác bỏ.",
            "fixTip": "Bám cụm 'What our acoustic maps revealed instead was...' để ghi đúng thuật ngữ chuyên ngành.",
            "vocabTags": [
              "dialect levelling",
              "acoustic maps",
              "urban norm"
            ]
          },
          {
            "id": "c2-t2-q9",
            "num": 9,
            "type": "gap",
            "skill": "negation",
            "prompt": "Prof Fraser argues that borrowing maritime vocabulary does not automatically equate to ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "cultural erasure",
            "accept": [
              "cultural erasure"
            ],
            "evidence": "does not inherently signal cultural erasure",
            "whyWrong": "'Practical resilience' là ý nghĩa tích cực thực sự của việc vay mượn, không phải điều phủ định.",
            "fixTip": "Nghe động từ phủ định 'does not inherently signal' rồi chép nguyên cụm danh từ đứng sau.",
            "vocabTags": [
              "loanwords",
              "cultural erasure",
              "practical resilience"
            ]
          },
          {
            "id": "c2-t2-q10",
            "num": 10,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Phonetic spellings of local weather terms were unexpectedly discovered inside nineteenth-century ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "harbour ledgers",
            "accept": [
              "harbour ledgers",
              "harbor ledgers"
            ],
            "evidence": "breakthrough source proved to be nineteenth-century harbour ledgers",
            "whyWrong": "Bẫy nằm ở 'parish registers' và 'Victorian ballads' — đó là thứ đồng nghiệp thường đoán sai.",
            "fixTip": "Lọc bỏ đáp án đoán phổ thông sau 'colleagues usually guess', đón cụm đứng sau 'In truth... proved to be'.",
            "vocabTags": [
              "harbour ledgers",
              "phonetically",
              "parish registers"
            ]
          },
          {
            "id": "c2-t2-q11",
            "num": 11,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Only ______ of speakers under thirty routinely kept traditional seaward and landward markers.",
            "hint": "Tỷ lệ phần trăm",
            "answer": "twenty-two per cent",
            "accept": [
              "twenty-two per cent",
              "22%",
              "22 percent",
              "twenty-two percent"
            ],
            "evidence": "barely twenty-two per cent consistently retained traditional directional markers",
            "whyWrong": "Đừng nhầm 'thirty' (nhóm tuổi) thành tỷ lệ phần trăm của câu trả lời.",
            "fixTip": "Tách rõ 'under thirty' (tuổi) khỏi con số đi liền 'per cent' (22%).",
            "vocabTags": [
              "directional markers",
              "generational cliff",
              "retained"
            ]
          },
          {
            "id": "c2-t2-q12",
            "num": 12,
            "type": "gap",
            "skill": "inference",
            "prompt": "Prof Fraser refers to the woven mental geography embedded in grammar as ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "embodied cartography",
            "accept": [
              "embodied cartography"
            ],
            "evidence": "Together they form what we call embodied cartography",
            "whyWrong": "'Mere nostalgia' là cách nhìn bị diễn giả bác bỏ ở câu ngay trước đó.",
            "fixTip": "Nhận diện tín hiệu đặt thuật ngữ 'what we call...' và kiểm tra chính tả từ 'cartography'.",
            "vocabTags": [
              "embodied cartography",
              "tidal drag",
              "headland"
            ]
          },
          {
            "id": "c2-t2-q13",
            "num": 13,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "To elicit natural speech, researchers replaced solo interviews with ______ in village halls.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "intergenerational salons",
            "accept": [
              "intergenerational salons",
              "intergenerational salon"
            ],
            "evidence": "shifted our recordings into intergenerational salons hosted in village halls",
            "whyWrong": "'One-on-one interviews' là hình thức cũ bị thay thế vì tạo lời nói cứng nhắc.",
            "fixTip": "Theo dõi cụm 'shifted our recordings into...' để chép chính xác hình thức họp mới.",
            "vocabTags": [
              "intergenerational salons",
              "self-conscious speech",
              "cadence"
            ]
          },
          {
            "id": "c2-t2-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "By analysing speech cadence, the team identified ______ distinct sub-varieties along the coast.",
            "hint": "Số lượng",
            "answer": "eleven",
            "accept": [
              "eleven",
              "11"
            ],
            "evidence": "our analysts distinguished eleven coherent sub-varieties",
            "whyWrong": "Đừng điền 'two' — đó là số lượng ít ỏi mà sách giáo khoa cũ liệt kê trước đây.",
            "fixTip": "Phân biệt số lượng mới phát hiện ('distinguished eleven') với con số cũ ('previously listed only two').",
            "vocabTags": [
              "sub-varieties",
              "coherent",
              "isolated vocabulary"
            ]
          },
          {
            "id": "c2-t2-q15",
            "num": 15,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "The lecture concludes that archives should nurture ______ rather than trying to freeze old speech.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "adaptive vitality",
            "accept": [
              "adaptive vitality"
            ],
            "evidence": "Their worth lies in fostering adaptive vitality",
            "whyWrong": "Tránh chép nhầm 'noticing the world' hay 'freeze speech', câu hỏi cần tân ngữ danh từ cho động từ 'nurture'.",
            "fixTip": "Chú ý từ đồng nghĩa 'fostering' ↔ 'nurture' để điền đúng cụm danh từ ở mệnh đề kết.",
            "vocabTags": [
              "adaptive vitality",
              "living archives",
              "distinctive"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Roundtable: Language Policy, Courts and Platforms",
        "instructions": "You will hear a radio roundtable featuring sociolinguist Professor Gareth Byrne and legal scholar Professor Simone Laurent discussing minority dialects. For questions 16–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "c2-t2-q16",
            "speaker": "Tessa Morgan",
            "voice": "female_uk",
            "text": "Welcome back to Tongue and Territory. Professor Byrne, several European regions now enforce broadcast quotas requiring minority dialects on prime-time television. Why do you remain lukewarm about the measure?"
          },
          {
            "qId": "c2-t2-q16",
            "speaker": "Prof Gareth Byrne",
            "voice": "male_au",
            "text": "On paper, visibility sounds indisputably virtuous, and I'm certainly not campaigning to drop regional programming altogether. My hesitation stems from tokenistic scheduling: dumping a dialect drama into a late-night slot after the advertisers log off simply reinforces the hierarchy it claims to repair. Worse, statutory quotas tend to reward polished studio hybrids rather than the vernacular teenagers actually speak on buses."
          },
          {
            "qId": "c2-t2-q17",
            "speaker": "Tessa Morgan",
            "voice": "female_uk",
            "text": "Professor Laurent, constitutional recognition has long been hailed as the gold standard for safeguarding linguistic minorities. Does legal status deliver on that promise?"
          },
          {
            "qId": "c2-t2-q17",
            "speaker": "Prof Simone Laurent",
            "voice": "female_us",
            "text": "Symbolic recognition certainly helps schools secure modest textbook budgets, so I wouldn't dismiss constitutional clauses outright. What formal status cannot manufacture on its own, however, is intergenerational prestige inside workplaces or peer groups. You can enshrine a dialect in bronze on a courthouse facade and still watch parents switch to the dominant language at the dinner table because they fear narrower career prospects."
          },
          {
            "qId": "c2-t2-q18",
            "speaker": "Tessa Morgan",
            "voice": "female_uk",
            "text": "That touches directly on what you call linguistic asymmetry, Gareth. How does that play out for bilingual adolescents?"
          },
          {
            "qId": "c2-t2-q18",
            "speaker": "Prof Gareth Byrne",
            "voice": "male_au",
            "text": "It creates an exhausting double audit. Standard speakers treat any regional inflection as an intellectual shortcoming during job interviews, yet back home the same teenagers get ribbed for sounding pretentious whenever they import classroom phrasing. Caught between those policing eyes, many simply abandon the heritage variety quietly to minimise friction."
          },
          {
            "qId": "c2-t2-q19",
            "speaker": "Tessa Morgan",
            "voice": "female_uk",
            "text": "And in criminal courtrooms, Simone, where tone and phrasing carry life-altering weight?"
          },
          {
            "qId": "c2-t2-q19",
            "speaker": "Prof Simone Laurent",
            "voice": "female_us",
            "text": "Court stenographers routinely tidy up dialect grammar without recording a footnote, smoothing hesitation markers or double negatives into something abrupt or evasive-sounding on the transcript. Once a juror or appellate judge reads that flattened page months later, the witness's credibility has already been subtly eroded—and rarely does counsel even realise an interpretive shift occurred."
          },
          {
            "qId": "c2-t2-q20",
            "speaker": "Tessa Morgan",
            "voice": "female_uk",
            "text": "Finally, looking at short-form video apps and community podcasts, do digital platforms genuinely shift the balance?"
          },
          {
            "qId": "c2-t2-q20",
            "speaker": "Prof Gareth Byrne",
            "voice": "male_au",
            "text": "Surprisingly often, yes—though not through grand heritage campaigns. When young comedians crack unscripted jokes in regional slang and attract millions of shares, prestige flips overnight in a way no ministry directive could script."
          },
          {
            "qId": "c2-t2-q20",
            "speaker": "Prof Simone Laurent",
            "voice": "female_us",
            "text": "I'd second that cautiously. Algorithmic feeds can vanish just as fast as they lift a voice, yet for the moment peer-led humour grants minority varieties an organic cultural cachet that legislation simply cannot decree."
          }
        ],
        "questions": [
          {
            "id": "c2-t2-q16",
            "num": 16,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Why is Prof Byrne unenthusiastic about legislated minority-dialect broadcast quotas?",
            "options": [
              "He believes regional television drains funding from classroom language immersion.",
              "They often result in marginalised time slots and artificial studio versions of the dialect.",
              "Advertisers have threatened to boycott broadcasters that air non-standard accents.",
              "Viewers outside the region refuse to watch dramas without formal subtitles."
            ],
            "answer": 1,
            "evidence": "tokenistic scheduling: dumping a dialect drama into a late-night slot",
            "whyWrong": {
              "0": "Ông không hề nói truyền hình địa phương lấy mất ngân sách giáo dục.",
              "2": "Ông chỉ nói khung giờ muộn sau khi nhà quảng cáo rời đi, không nói họ đe dọa tẩy chay.",
              "3": "Không có chi tiết nào về việc khán giả từ chối xem phim không có phụ đề."
            },
            "fixTip": "Gom cả hai vế phê bình: khung giờ mang tính hình thức ('tokenistic scheduling') và phương ngữ lai nhân tạo ('polished studio hybrids').",
            "vocabTags": [
              "tokenistic scheduling",
              "studio hybrids",
              "vernacular"
            ]
          },
          {
            "id": "c2-t2-q17",
            "num": 17,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Prof Laurent say constitutional recognition fails to achieve by itself?",
            "options": [
              "Helping primary schools lobby for modest dialect textbook funding.",
              "Offering symbolic visibility to historically neglected minority communities.",
              "Raising public awareness of regional history in civic spaces.",
              "Generating genuine everyday status that persuades families to keep speaking the dialect."
            ],
            "answer": 3,
            "evidence": "What formal status cannot manufacture on its own, however, is intergenerational prestige inside workplaces or peer groups",
            "whyWrong": {
              "0": "Bà thừa nhận điều khoản hiến pháp giúp trường học có được ngân sách sách giáo khoa khiêm tốn.",
              "1": "Bà xác nhận công nhận biểu tượng vẫn mang lại giá trị hiển thị nhất định.",
              "2": "Cụm khắc tên lên mặt tiền tòa án là ẩn dụ cho tính biểu tượng, không phải kết quả bà phủ nhận."
            },
            "fixTip": "Nghe cấu trúc phủ định 'What formal status cannot manufacture on its own... is...' để bắt đúng khoảng trống chính sách.",
            "vocabTags": [
              "intergenerational prestige",
              "symbolic recognition",
              "dominant language"
            ]
          },
          {
            "id": "c2-t2-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How does Prof Byrne describe the dilemma facing bilingual teenagers?",
            "options": [
              "They incur social criticism from both standard-language gatekeepers and their own communities.",
              "They struggle academically because school grammars omit regional idioms entirely.",
              "They deliberately exaggerate dialect accents during interviews to assert identity.",
              "They face harsher teasing at school than in formal employment settings."
            ],
            "answer": 0,
            "evidence": "Standard speakers treat any regional inflection as an intellectual shortcoming during job interviews, yet back home the same teenagers get ribbed",
            "whyWrong": {
              "1": "Ông không bàn về điểm số hay việc chương trình bỏ sót thành ngữ.",
              "2": "Thực tế họ chọn từ bỏ dần phương ngữ gốc để giảm va chạm, không phải cố tình cường điệu giọng.",
              "3": "Ông nêu sức ép từ cả hai phía ngang nhau ('exhausting double audit'), không xếp bên nào nặng hơn."
            },
            "fixTip": "Ánh xạ cụm 'double audit' và 'Caught between those policing eyes' sang ý bị xét nét từ cả hai phía (A).",
            "vocabTags": [
              "double audit",
              "inflection",
              "policing eyes"
            ]
          },
          {
            "id": "c2-t2-q19",
            "num": 19,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Prof Laurent imply about courtroom transcription practices for dialect speakers?",
            "options": [
              "Appellate judges routinely commission linguistic experts to audit raw audio.",
              "Stenographers intentionally distort witness testimony to assist prosecutors.",
              "Unflagged edits to dialect phrasing can silently weaken a witness's perceived reliability.",
              "Defence counsel habitually waive translation rights to expedite trials."
            ],
            "answer": 2,
            "evidence": "the witness's credibility has already been subtly eroded—and rarely does counsel even realise an interpretive shift occurred",
            "whyWrong": {
              "0": "Ngược lại, thẩm phán phúc thẩm chỉ đọc trang biên bản đã bị làm phẳng mà hiếm khi hay biết.",
              "1": "Bà không cáo buộc thư ký cố tình giúp bên công tố; đây là thói quen biên tập vô thức không ghi chú.",
              "3": "Không có chi tiết nào về việc luật sư bào chữa từ bỏ quyền phiên dịch."
            },
            "fixTip": "Bắt cụm 'without recording a footnote' và 'subtly eroded' để suy ra tác động ngầm làm giảm độ tin cậy lời khai.",
            "vocabTags": [
              "stenographers",
              "double negatives",
              "credibility eroded"
            ]
          },
          {
            "id": "c2-t2-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "On what point do both speakers agree concerning modern digital platforms?",
            "options": [
              "Long-term algorithmic stability guarantees enduring protection for rare dialects.",
              "Informal youth humour can confer cultural appeal that official mandates cannot produce.",
              "Government cultural ministries should subsidise viral comedy accounts directly.",
              "Online video clips have made constitutional language safeguards completely obsolete."
            ],
            "answer": 1,
            "evidence": "peer-led humour grants minority varieties an organic cultural cachet that legislation simply cannot decree",
            "whyWrong": {
              "0": "Prof Laurent cảnh báo thuật toán có thể biến mất nhanh y như khi nó nâng đỡ một giọng nói.",
              "2": "Cả hai đều nhấn mạnh sự tự nhiên, không kêu gọi bộ văn hóa tài trợ trực tiếp.",
              "3": "Không ai nói quy định hiến pháp đã trở nên hoàn toàn vô dụng."
            },
            "fixTip": "Đối chiếu hai ý đồng thuận cuối bài: 'prestige flips overnight' (Byrne) và 'organic cultural cachet' (Laurent).",
            "vocabTags": [
              "cultural cachet",
              "ministry directive",
              "algorithmic feeds"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Dual Matching: Fieldwork Dilemmas & Unexpected Insights",
        "instructions": "You will hear five short extracts in which linguists talk about documenting endangered dialects. While you listen, complete both tasks. For questions 21–25, choose from the list (A–H) the primary ethical dilemma each speaker faced. For questions 26–30, choose from the list (A–H) the unexpected insight each speaker gained from community members.",
        "multiExtract": true,
        "taskOneTitle": "Task One — What ethical dilemma did each speaker face?",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "Balancing rapid publication against incomplete verification"
          },
          {
            "key": "B",
            "text": "Withholding sacred songs that outsiders wanted archived openly"
          },
          {
            "key": "C",
            "text": "Translating political disputes among local village factions"
          },
          {
            "key": "D",
            "text": "Deciding whether to pay speakers differently by fluency level"
          },
          {
            "key": "E",
            "text": "Protecting informants who feared ridicule on social media"
          },
          {
            "key": "F",
            "text": "Reconciling conflicting orthographies proposed by two schools"
          },
          {
            "key": "G",
            "text": "Returning inherited recordings whose owners had passed away"
          },
          {
            "key": "H",
            "text": "Respecting parents who preferred dominant-language schooling"
          }
        ],
        "taskTwoTitle": "Task Two — What unexpected insight did each speaker gain?",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "Children invented slang hybrids faster than elders realised"
          },
          {
            "key": "B",
            "text": "Humour preserved subtle grammar better than formal proverbs"
          },
          {
            "key": "C",
            "text": "Borrowed trade terms masked older native metaphors underneath"
          },
          {
            "key": "D",
            "text": "Elders viewed silence as an active conversational marker"
          },
          {
            "key": "E",
            "text": "Urban returnees championed revival more strongly than locals"
          },
          {
            "key": "F",
            "text": "Spatial directions shifted with seasonal river currents"
          },
          {
            "key": "G",
            "text": "Older women acted as primary arbiters of disputed phrasing"
          },
          {
            "key": "H",
            "text": "Music recordings revived forgotten accents more than stories"
          }
        ],
        "script": [
          {
            "qId": "c2-t2-q21",
            "qIds": [
              "c2-t2-q21",
              "c2-t2-q26"
            ],
            "extractGroup": "s1",
            "speaker": "Speaker 1",
            "voice": "male_uk",
            "text": "Our university archive pressed hard for open-access release of every recording we collected up in the highlands, arguing publicly funded science belongs to everyone. Yet the elders explained three ceremonial chants were never meant to be heard outside seasonal gatherings, so we ended up locking those files behind strict clan permissions. What completely overturned my training, though, happened during transcription: I kept flagging five-second pauses as awkward hesitation until a grandfather showed me how specific silences signal disagreement or deference far more sharply than explicit adjectives."
          },
          {
            "qId": "c2-t2-q22",
            "qIds": [
              "c2-t2-q22",
              "c2-t2-q27"
            ],
            "extractGroup": "s2",
            "speaker": "Speaker 2",
            "voice": "female_us",
            "text": "I never had to broker local politics or settle spelling wars—the real tension was far more personal. Younger interviewees were thrilled to record casual banter for my corpus, until clips from a rival project got mocked online; suddenly I was wrestling with how to anonymise voices without erasing their identity entirely. Along the way, my stereotype about authority crumbled too. Though male chiefs fronted every welcome speech, whenever two phrasing variants clashed, the whole room quietly deferred to elderly women seated near the hearth."
          },
          {
            "qId": "c2-t2-q23",
            "qIds": [
              "c2-t2-q23",
              "c2-t2-q28"
            ],
            "extractGroup": "s3",
            "speaker": "Speaker 3",
            "voice": "male_au",
            "text": "As an activist scholar, my instinct was to lobby enthusiastically for bilingual primary classrooms. It felt genuinely jarring when families told me politely that their children's economic mobility mattered more, forcing me to step back rather than prescribe cultural pride at their expense. Yet their everyday vocabulary held a remarkable twist: what initially sounded like mundane colonial loanwords for commerce turned out, on closer etymology, to encode layered native metaphors about reciprocity and tidal debt that survived right underneath."
          },
          {
            "qId": "c2-t2-q24",
            "qIds": [
              "c2-t2-q24",
              "c2-t2-q29"
            ],
            "extractGroup": "s4",
            "speaker": "Speaker 4",
            "voice": "female_uk",
            "text": "We weren't grappling with sacred restrictions or school curricula; our bind was an unforgiving funder deadline. I had only six weeks left before the grant closed, meaning I faced either releasing a glossy dictionary riddled with unchecked glosses or delaying publication and jeopardising future salaries. In the rush, one discovery steadied me completely. Everyone assumed our coastal compass terms referred to fixed north and south—until boatbuilders clarified that 'upriver' and 'across' literally rotated twice a year whenever monsoons reversed the estuary flow."
          },
          {
            "qId": "c2-t2-q25",
            "qIds": [
              "c2-t2-q25",
              "c2-t2-q30"
            ],
            "extractGroup": "s5",
            "speaker": "Speaker 5",
            "voice": "male_us",
            "text": "The thorniest moment came years after recording, when I digitised reel-to-reel tapes collected by a late colleague in the seventies. Every original speaker had passed away, and tracing distant descendants to decide whether those voices should return privately to relatives or enter a national museum took months of agonising correspondence. Fortunately, listening back taught me something textbooks miss entirely: grand moral proverbs often flattened archaic verb endings, whereas sharp teasing and comic anecdotes kept the trickiest irregular inflections effortlessly alive."
          }
        ],
        "questions": [
          {
            "id": "c2-t2-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 — Task 1: Primary ethical dilemma",
            "answer": "B",
            "evidence": "three ceremonial chants were never meant to be heard outside seasonal gatherings",
            "whyWrong": "Dù có áp lực mở dữ liệu từ trường đại học, mâu thuẫn đạo đức chính là giữ bí mật các bài hát nghi lễ linh thiêng.",
            "fixTip": "Ánh xạ 'ceremonial chants... locking those files behind strict clan permissions' sang phương án B.",
            "vocabTags": [
              "ceremonial chants",
              "open-access",
              "clan permissions"
            ]
          },
          {
            "id": "c2-t2-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "distractor",
            "prompt": "Speaker 2 — Task 1: Primary ethical dilemma",
            "answer": "E",
            "evidence": "clips from a rival project got mocked online; suddenly I was wrestling with how to anonymise voices",
            "whyWrong": "Bẫy C và F bị loại ngay ở câu đầu ('never had to broker local politics or settle spelling wars').",
            "fixTip": "Loại nhanh phương án bị phủ định đầu đoạn rồi bám ý 'mocked online... anonymise voices' (E).",
            "vocabTags": [
              "anonymise",
              "mocked online",
              "banter"
            ]
          },
          {
            "id": "c2-t2-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "paraphrase",
            "prompt": "Speaker 3 — Task 1: Primary ethical dilemma",
            "answer": "H",
            "evidence": "families told me politely that their children's economic mobility mattered more",
            "whyWrong": "Anh không trả thù lao chênh lệch (D) hay giữ bí mật bài hát (B); khó xử nằm ở mong muốn giáo dục của phụ huynh.",
            "fixTip": "Hiểu ngầm 'bilingual primary classrooms' đối lập với lựa chọn ngôn ngữ phổ thông vì tương lai kinh tế (H).",
            "vocabTags": [
              "economic mobility",
              "bilingual classrooms",
              "cultural pride"
            ]
          },
          {
            "id": "c2-t2-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "negation",
            "prompt": "Speaker 4 — Task 1: Primary ethical dilemma",
            "answer": "A",
            "evidence": "either releasing a glossy dictionary riddled with unchecked glosses or delaying publication",
            "whyWrong": "Mở đầu cô loại thẳng cả hạn chế thiêng liêng (B) và chương trình học (H), nên chọn A là duy nhất chính xác.",
            "fixTip": "Chú ý cụm phủ định 'We weren't grappling with...' để tập trung vào tiến thoái lưỡng nan giữa xuất bản vội và kiểm chứng.",
            "vocabTags": [
              "unchecked glosses",
              "funder deadline",
              "jeopardising"
            ]
          },
          {
            "id": "c2-t2-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 1: Primary ethical dilemma",
            "answer": "G",
            "evidence": "Every original speaker had passed away, and tracing distant descendants to decide whether those voices should return privately",
            "whyWrong": "Đoạn không nói về trả tiền khác nhau (D) mà về hoàn trả bản ghi âm di sản sau khi người nói đã qua đời.",
            "fixTip": "Nối 'reel-to-reel tapes collected by a late colleague' và 'tracing distant descendants' với phương án G.",
            "vocabTags": [
              "reel-to-reel tapes",
              "descendants",
              "digitised"
            ]
          },
          {
            "id": "c2-t2-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "detail_num",
            "prompt": "Speaker 1 — Task 2: Unexpected insight",
            "answer": "D",
            "evidence": "flagging five-second pauses as awkward hesitation until a grandfather showed me how specific silences signal disagreement",
            "whyWrong": "Đừng bị phân tâm bởi con số 'three ceremonial chants' ở Task 1; phát hiện bất ngờ là ý nghĩa chủ động của khoảng lặng 5 giây.",
            "fixTip": "Nghe 'five-second pauses' và 'silences signal disagreement or deference' để chọn đúng D.",
            "vocabTags": [
              "five-second pauses",
              "deference",
              "conversational marker"
            ]
          },
          {
            "id": "c2-t2-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "negation",
            "prompt": "Speaker 2 — Task 2: Unexpected insight",
            "answer": "G",
            "evidence": "the whole room quietly deferred to elderly women seated near the hearth",
            "whyWrong": "Mặc dù các tù trưởng nam đứng ra phát biểu chào mừng, người thật sự quyết định cách dùng từ tranh chấp lại là các bà lớn tuổi.",
            "fixTip": "Nhận diện câu tương phản 'Though male chiefs fronted..., ... deferred to elderly women' (G).",
            "vocabTags": [
              "arbiters",
              "phrasing variants",
              "hearth"
            ]
          },
          {
            "id": "c2-t2-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "inference",
            "prompt": "Speaker 3 — Task 2: Unexpected insight",
            "answer": "C",
            "evidence": "encode layered native metaphors about reciprocity and tidal debt that survived right underneath",
            "whyWrong": "Ông không phát hiện trẻ con sáng tạo từ mới (A) hay người thành thị quay về ủng hộ (E), mà thấy ẩn dụ bản địa dưới từ mượn.",
            "fixTip": "Ánh xạ 'mundane colonial loanwords for commerce' ẩn chứa 'layered native metaphors' sang phương án C.",
            "vocabTags": [
              "etymology",
              "reciprocity",
              "colonial loanwords"
            ]
          },
          {
            "id": "c2-t2-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 — Task 2: Unexpected insight",
            "answer": "F",
            "evidence": "upriver' and 'across' literally rotated twice a year whenever monsoons reversed the estuary flow",
            "whyWrong": "Điều khiến cô bất ngờ không liên quan đến ca nhạc hay tục ngữ, mà là hướng không gian đổi theo dòng nước theo mùa.",
            "fixTip": "Bám chi tiết 'monsoons reversed the estuary flow' để nối ngay với 'seasonal river currents' (F).",
            "vocabTags": [
              "estuary flow",
              "monsoons",
              "spatial directions"
            ]
          },
          {
            "id": "c2-t2-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 — Task 2: Unexpected insight",
            "answer": "B",
            "evidence": "sharp teasing and comic anecdotes kept the trickiest irregular inflections effortlessly alive",
            "whyWrong": "Cẩn thận bẫy tục ngữ: 'grand moral proverbs' thực chất làm phẳng đuôi động từ cổ, không phải phương tiện giữ ngữ pháp tinh tế.",
            "fixTip": "Đối chiếu 'comic anecdotes' ↔ 'humour' và loại 'formal proverbs' vì nó được nêu làm đối trọng phủ định.",
            "vocabTags": [
              "comic anecdotes",
              "archaic verb endings",
              "irregular inflections"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "c2-t3",
    "level": "C2",
    "index": 3,
    "free": false,
    "durationMin": 40,
    "title": "Fiscal Sovereignty & Algorithmic Finance",
    "topic": "Global Economics",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1 — Paired Extracts on Automated Markets & Sovereignty",
        "instructions": "You will hear three different extracts. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "qId": "c2-t3-q1",
            "extractGroup": "e1",
            "speaker": "Dr Harriet Lowe",
            "voice": "female_uk",
            "text": "Electronic auctions undoubtedly shave basis points off routine sovereign borrowing costs during calm quarters—I wouldn't pretend paper order books were nostalgically superior. What unsettles treasury desks is how swiftly automated bidding compresses the window for human judgement when a fiscal announcement lands awkwardly; milliseconds after a headline drops, spreads reprice before finance ministers have finished fielding their first parliamentary question."
          },
          {
            "qId": "c2-t3-q1",
            "extractGroup": "e1",
            "speaker": "Prof Arthur Vance",
            "voice": "male_us",
            "text": "We've been here before in slower motion, Harriet. Look back at late nineteenth-century clearinghouse panics: telegraph wires turned regional bank runs into continental contagions before governors even saw a verified balance sheet."
          },
          {
            "qId": "c2-t3-q2",
            "extractGroup": "e1",
            "speaker": "Dr Harriet Lowe",
            "voice": "female_uk",
            "text": "Though surely today's capital buffers and instant central bank swaps offer sturdier insulation than nineteenth-century gold reserves ever did?"
          },
          {
            "qId": "c2-t3-q2",
            "extractGroup": "e1",
            "speaker": "Prof Arthur Vance",
            "voice": "male_us",
            "text": "On paper, yes—yet speed itself alters governance. What links both eras isn't the specific hardware, it's the chronic mismatch between near-instantaneous capital repricing and deliberately sluggish democratic accountability."
          },
          {
            "qId": "c2-t3-q3",
            "extractGroup": "e2",
            "speaker": "Dr Lachlan Reid",
            "voice": "male_au",
            "text": "Public consultation papers sometimes sell offline central bank digital tokens as a cure-all for financial exclusion. To be blunt, enabling peer-to-peer chips without mobile coverage does not remove counterparty fraud risks if stolen hardware can be cloned, nor does it solve merchant reluctance where tax auditing scares informal traders away."
          },
          {
            "qId": "c2-t3-q3",
            "extractGroup": "e2",
            "speaker": "Maya Delgado",
            "voice": "female_us",
            "text": "And once programmable spending rules enter the architecture—even benign ones like expiry dates on disaster vouchers—legislatures discover they're delegating deeply political trade-offs to central bank software committees."
          },
          {
            "qId": "c2-t3-q4",
            "extractGroup": "e2",
            "speaker": "Dr Lachlan Reid",
            "voice": "male_au",
            "text": "Are elected committees genuinely unprepared to audit those rules before launch?"
          },
          {
            "qId": "c2-t3-q4",
            "extractGroup": "e2",
            "speaker": "Maya Delgado",
            "voice": "female_us",
            "text": "Let's just say when statutes describe ledger permissions in breezy paragraphs while engineers codify them in fifty thousand lines of edge-case logic, parliamentary scrutiny arrives far too late to matter."
          },
          {
            "qId": "c2-t3-q5",
            "extractGroup": "e3",
            "speaker": "Prof Edward Okafor",
            "voice": "male_uk",
            "text": "When emerging-market treasuries complain about sovereign credit algorithms, critics accuse them of resenting transparency. Yet our critique targets false comparability: composite risk indices penalise small commodity exporters identically for fiscal slippage whether it stems from reckless pre-election giveaways or a climate shock that obliterated export harvests."
          },
          {
            "qId": "c2-t3-q5",
            "extractGroup": "e3",
            "speaker": "Dr Phoebe Lin",
            "voice": "female_au",
            "text": "And because index-tracking funds automatically trim allocations the moment a threshold flips, a mechanical downgrade becomes self-fulfilling—forcing borrowing costs up precisely when concessional liquidity is most urgent."
          },
          {
            "qId": "c2-t3-q6",
            "extractGroup": "e3",
            "speaker": "Prof Edward Okafor",
            "voice": "male_uk",
            "text": "Did your reassessment team quantify how starkly that automated cliff distorts financing terms?"
          },
          {
            "qId": "c2-t3-q6",
            "extractGroup": "e3",
            "speaker": "Dr Phoebe Lin",
            "voice": "female_au",
            "text": "Across twelve downgraded issuers, algorithmic rebalancing added roughly a hundred and forty basis points to secondary-market yields within seventy-two hours, roughly double the seventy-point drift recorded prior to passive index mandates."
          }
        ],
        "questions": [
          {
            "id": "c2-t3-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — A debt strategist and a monetary historian on bond auctions",
            "skill": "distractor",
            "prompt": "What is Dr Lowe's principal objection to automated sovereign bond auctions?",
            "options": [
              "They leave governments virtually no breathing space to respond calmly to market volatility.",
              "They consistently raise routine issuance costs compared with manual paper auctions.",
              "They prevent finance ministers from publishing fiscal updates during parliamentary sessions."
            ],
            "answer": 0,
            "evidence": "compresses the window for human judgement when a fiscal announcement lands awkwardly",
            "whyWrong": {
              "1": "Bà khẳng định đấu giá điện tử thực tế giúp giảm chi phí vay thông thường trong các quý yên ả ('shave basis points off').",
              "2": "Bà không nói đấu giá cấm công bố chính sách, mà lợi suất định giá lại nhanh đến mức bộ trưởng chưa kịp trả lời câu hỏi đầu tiên."
            },
            "fixTip": "Tách rõ phần công nhận hiệu quả trong lúc thị trường yên ả khỏi nỗi lo về tốc độ ép mất khoảng đệm phản ứng.",
            "vocabTags": [
              "basis points",
              "order books",
              "reprice"
            ]
          },
          {
            "id": "c2-t3-q2",
            "num": 2,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What parallel does Prof Vance draw between modern algorithms and nineteenth-century telegraphs?",
            "options": [
              "Both eras relied on gold-backed reserves that lacked institutional flexibility.",
              "Both technologies initially functioned solely inside domestic clearinghouses.",
              "Both exposed a structural lag between rapid financial repricing and democratic oversight."
            ],
            "answer": 2,
            "evidence": "chronic mismatch between near-instantaneous capital repricing and deliberately sluggish democratic accountability",
            "whyWrong": {
              "0": "Dr Lowe mới là người nhắc tới dự trữ vàng như một điểm khác biệt thời xưa, không phải điểm chung.",
              "1": "Điện báo biến khủng hoảng địa phương thành lây lan xuyên lục địa chứ không bó hẹp trong nước."
            },
            "fixTip": "Chú ý cụm chốt 'What links both eras isn't the specific hardware, it's...' để chọn đúng bản chất so sánh.",
            "vocabTags": [
              "clearinghouse panics",
              "contagions",
              "democratic accountability"
            ]
          },
          {
            "id": "c2-t3-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — A central bank adviser and a regulator on digital currencies",
            "skill": "negation",
            "prompt": "Dr Reid makes clear that offline digital currency chips would NOT eliminate",
            "options": [
              "every barrier faced by rural households lacking mobile network access.",
              "the need for central banks to issue public consultation documents.",
              "fraud threats from cloned devices or informal traders' reluctance to accept them."
            ],
            "answer": 2,
            "evidence": "does not remove counterparty fraud risks if stolen hardware can be cloned, nor does it solve merchant reluctance",
            "whyWrong": {
              "0": "Thiết kế ngoại tuyến chính nhằm giảm bớt rào cản sóng di động, không phải điều ông phủ nhận hoàn toàn.",
              "1": "Ông không đề cập việc loại bỏ tài liệu tham vấn công chúng."
            },
            "fixTip": "Theo dõi cặp phủ định 'does not remove... nor does it solve...' để gom đủ hai vấn đề chưa được giải quyết.",
            "vocabTags": [
              "counterparty fraud",
              "offline tokens",
              "informal traders"
            ]
          },
          {
            "id": "c2-t3-q4",
            "num": 4,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Maya Delgado imply about legislative scrutiny of programmable digital currency rules?",
            "options": [
              "Lawmakers deliberately conceal controversial voucher rules behind legal jargon.",
              "High-level statutes fail to keep pace with technical decisions buried in complex software code.",
              "Central bank engineers actively refuse to submit ledger specifications to parliament."
            ],
            "answer": 1,
            "evidence": "statutes describe ledger permissions in breezy paragraphs while engineers codify them in fifty thousand lines",
            "whyWrong": {
              "0": "Sự lệch pha đến từ độ khái quát của luật so với logic kỹ thuật chi tiết, không phải mưu đồ che giấu của nghị sĩ.",
              "2": "Đoạn hội thoại không cáo buộc kỹ sư cố ý từ chối trình hồ sơ."
            },
            "fixTip": "Đối chiếu 'breezy paragraphs' với 'fifty thousand lines of edge-case logic' để nắm hàm ý giám sát bị bỏ lại phía sau.",
            "vocabTags": [
              "programmable spending",
              "ledger permissions",
              "edge-case logic"
            ]
          },
          {
            "id": "c2-t3-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — Two economists debating sovereign credit algorithms",
            "skill": "main_idea",
            "prompt": "What fundamental flaw does Prof Okafor attribute to composite sovereign risk indices?",
            "options": [
              "They intentionally suppress emerging-market data to defend legacy lenders.",
              "They rely on out-of-date election calendars instead of current export receipts.",
              "They treat distinct causes of fiscal strain identically, distorting credit judgements."
            ],
            "answer": 2,
            "evidence": "penalise small commodity exporters identically for fiscal slippage whether it stems from reckless pre-election giveaways or a climate shock",
            "whyWrong": {
              "0": "Ông chỉ trích lỗi 'false comparability' chứ không cáo buộc âm mưu bảo vệ chủ nợ cũ.",
              "1": "Đoạn nói không hề chê chỉ số dùng lịch bầu cử lỗi thời."
            },
            "fixTip": "Nhấn mạnh cụm từ khóa 'false comparability' cùng cặp nguyên nhân tương phản 'reckless giveaways vs climate shock'.",
            "vocabTags": [
              "false comparability",
              "fiscal slippage",
              "composite risk indices"
            ]
          },
          {
            "id": "c2-t3-q6",
            "num": 6,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "Which finding does Dr Lin cite from the reassessment of twelve downgraded issuers?",
            "options": [
              "Automated rebalancing pushed secondary yields up by about 140 basis points inside three days.",
              "Passive funds reduced sovereign bond spreads by roughly 70 basis points during crises.",
              "Borrowing costs rose by 72 basis points before index-tracking mandates took effect."
            ],
            "answer": 0,
            "evidence": "added roughly a hundred and forty basis points to secondary-market yields within seventy-two hours",
            "whyWrong": {
              "1": "70 điểm cơ bản là mức tăng trước đây (không phải mức giảm) trước thời kỳ quỹ thụ động.",
              "2": "72 là số giờ ('seventy-two hours'), không phải điểm cơ bản ('basis points')."
            },
            "fixTip": "Gắn đúng đơn vị cho từng số: 140 basis points, 72 hours (= 3 days), và 70 points (giai đoạn cũ).",
            "vocabTags": [
              "rebalancing",
              "secondary-market yields",
              "passive index mandates"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2 — Sentence Completion: Algorithmic Liquidity & Fiscal Discretion",
        "instructions": "You will hear Professor Julian Mercer giving a keynote speech on algorithmic trading in government bond markets. For questions 7–15, complete the sentences with a word or short phrase.",
        "formTitle": "Systemic Risks in Algorithmic Sovereign Markets",
        "multiExtract": false,
        "script": [
          {
            "qId": "c2-t3-q7",
            "speaker": "Prof Julian Mercer",
            "voice": "male_us",
            "text": "Good morning. Last autumn's gilt sell-off looked like a full-day rout in the headlines, yet tick-level records show the decisive liquidity vacuum unfolded inside just eleven minutes, outpacing every manual treasury briefing on file."
          },
          {
            "qId": "c2-t3-q8",
            "speaker": "Prof Julian Mercer",
            "voice": "male_us",
            "text": "Regulators still describe such episodes as rare freak glitches. Economists studying automated execution prefer the phrase procyclical amplification: selling triggers volatility limits, limits trip risk models, and risk models dump further holdings in unison."
          },
          {
            "qId": "c2-t3-q9",
            "speaker": "Prof Julian Mercer",
            "voice": "male_us",
            "text": "Exchange circuit breakers have certainly calmed brief panic loops during routine trading hours. Be realistic, though—pausing quotes for a few seconds does not eliminate underlying insolvency risk when a leveraged desk cannot meet margin calls once trading resumes."
          },
          {
            "qId": "c2-t3-q10",
            "speaker": "Prof Julian Mercer",
            "voice": "male_us",
            "text": "Many commentators assume herding stems purely from traders watching identical social-media feeds. Our audit uncovered a quieter driver behind correlated exits: shared vendor models licensed separately by competing pension funds that quietly generate identical stop-loss signals."
          },
          {
            "qId": "c2-t3-q11",
            "speaker": "Prof Julian Mercer",
            "voice": "male_us",
            "text": "Nor are these fringe venues. Across benchmark ten-year government notes, non-bank automated liquidity providers accounted for nearly sixty-four per cent of intraday trading volume during the first half of the year."
          },
          {
            "qId": "c2-t3-q12",
            "speaker": "Prof Julian Mercer",
            "voice": "male_us",
            "text": "That dominance creates an illusion practitioners increasingly label phantom depth: screens display abundant quotes during serene afternoons, yet bids vanish instantaneously the second cross-asset volatility spikes."
          },
          {
            "qId": "c2-t3-q13",
            "speaker": "Prof Julian Mercer",
            "voice": "male_us",
            "text": "Private market-makers have no statutory obligation to absorb cascading losses during panic exits. When clearing systems jam, stabilising yields ultimately falls back on a credible sovereign backstop, funded explicitly or implicitly by taxpayers."
          },
          {
            "qId": "c2-t3-q14",
            "speaker": "Prof Julian Mercer",
            "voice": "male_us",
            "text": "Unfortunately, contingency drills often lag technological shifts. Our commission urges central banks to run synchronised, cross-border algorithmic stress tests at least twice annually rather than waiting for post-crisis enquiries."
          },
          {
            "qId": "c2-t3-q15",
            "speaker": "Prof Julian Mercer",
            "voice": "male_us",
            "text": "Above all, market efficiency must never eclipse democratic mandate. Sound architecture exists to preserve countercyclical autonomy—ensuring elected governments retain space to spend and stabilise economies without being dictated to by millisecond risk engines."
          }
        ],
        "questions": [
          {
            "id": "c2-t3-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Tick-level data revealed that the core liquidity vacuum happened over only ______.",
            "hint": "Khoảng thời gian (số + phút)",
            "answer": "eleven minutes",
            "accept": [
              "eleven minutes",
              "11 minutes"
            ],
            "evidence": "the decisive liquidity vacuum unfolded inside just eleven minutes",
            "whyWrong": "Đừng nhầm 'full-day rout' trên tiêu đề báo với khoảng thời gian thực tế chỉ 11 phút trong dữ liệu tick-level.",
            "fixTip": "Bắt cụm tương phản 'looked like a full-day rout..., yet... inside just...' để lấy con số chính xác.",
            "vocabTags": [
              "liquidity vacuum",
              "tick-level records",
              "gilt sell-off"
            ]
          },
          {
            "id": "c2-t3-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Specialists describe self-reinforcing waves of automated selling as ______.",
            "hint": "Thuật ngữ kinh tế (2 từ)",
            "answer": "procyclical amplification",
            "accept": [
              "procyclical amplification"
            ],
            "evidence": "prefer the phrase procyclical amplification",
            "whyWrong": "'Rare freak glitches' là cách gọi xem nhẹ của cơ quan quản lý, không phải thuật ngữ giới kinh tế học dùng.",
            "fixTip": "Theo dõi tín hiệu 'prefer the phrase...' và kiểm tra chính tả tiền tố 'procyclical'.",
            "vocabTags": [
              "procyclical amplification",
              "volatility limits",
              "in unison"
            ]
          },
          {
            "id": "c2-t3-q9",
            "num": 9,
            "type": "gap",
            "skill": "negation",
            "prompt": "While circuit breakers briefly pause trading loops, they cannot remove ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "insolvency risk",
            "accept": [
              "insolvency risk",
              "underlying insolvency risk"
            ],
            "evidence": "does not eliminate underlying insolvency risk",
            "whyWrong": "'Margin calls' chỉ là hệ quả kỹ thuật khi mở giao dịch lại; rủi ro bị phủ nhận giải quyết là mất khả năng thanh toán.",
            "fixTip": "Bắt động từ 'does not eliminate' và chép gọn cụm danh từ cốt lõi đứng ngay sau.",
            "vocabTags": [
              "circuit breakers",
              "insolvency risk",
              "margin calls"
            ]
          },
          {
            "id": "c2-t3-q10",
            "num": 10,
            "type": "gap",
            "skill": "distractor",
            "prompt": "An audit revealed that simultaneous exits across rival pension funds were driven by ______.",
            "hint": "Cụm danh từ (3 từ)",
            "answer": "shared vendor models",
            "accept": [
              "shared vendor models"
            ],
            "evidence": "quieter driver behind correlated exits: shared vendor models",
            "whyWrong": "Đừng ghi 'social-media feeds' — đó là giả định sai phổ biến của giới bình luận mà giáo sư bác bỏ.",
            "fixTip": "Đọc kỹ cấu trúc dấu hai chấm sau 'quieter driver behind correlated exits:' để lấy đúng nguyên nhân ẩn.",
            "vocabTags": [
              "correlated exits",
              "shared vendor models",
              "stop-loss signals"
            ]
          },
          {
            "id": "c2-t3-q11",
            "num": 11,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Automated non-bank firms generated roughly ______ of intraday trading in ten-year benchmark notes.",
            "hint": "Tỷ lệ phần trăm",
            "answer": "sixty-four per cent",
            "accept": [
              "sixty-four per cent",
              "64%",
              "64 percent",
              "sixty-four percent"
            ],
            "evidence": "accounted for nearly sixty-four per cent of intraday trading volume",
            "whyWrong": "Cẩn thận không điền 'ten' từ 'ten-year government notes' (kỳ hạn trái phiếu) vào ô tỷ lệ.",
            "fixTip": "Phân biệt rõ kỳ hạn 'ten-year' với tỷ trọng khối lượng đứng sau 'accounted for nearly'.",
            "vocabTags": [
              "intraday trading",
              "benchmark notes",
              "liquidity providers"
            ]
          },
          {
            "id": "c2-t3-q12",
            "num": 12,
            "type": "gap",
            "skill": "inference",
            "prompt": "Market participants use the term ______ for quotes that evaporate when volatility jumps.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "phantom depth",
            "accept": [
              "phantom depth"
            ],
            "evidence": "illusion practitioners increasingly label phantom depth",
            "whyWrong": "'Abundant quotes' chỉ là biểu hiện bề ngoài vào buổi chiều yên ả, không phải tên hiện tượng.",
            "fixTip": "Nghe động từ gọi tên 'increasingly label...' để bắt đúng cụm ẩn dụ ngắn gọn 2 từ.",
            "vocabTags": [
              "phantom depth",
              "cross-asset volatility",
              "bids vanish"
            ]
          },
          {
            "id": "c2-t3-q13",
            "num": 13,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "During severe disruptions, restoring market order ultimately depends on a ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "sovereign backstop",
            "accept": [
              "sovereign backstop"
            ],
            "evidence": "ultimately falls back on a credible sovereign backstop",
            "whyWrong": "'Private market-makers' không có nghĩa vụ hấp thụ lỗ hệ thống; điểm tựa cuối cùng là cơ chế bảo chứng quốc gia.",
            "fixTip": "Chú ý từ đồng nghĩa 'falls back on' ↔ 'depends on' để điền đúng cụm danh từ đi kèm 'credible'.",
            "vocabTags": [
              "sovereign backstop",
              "cascading losses",
              "market-makers"
            ]
          },
          {
            "id": "c2-t3-q14",
            "num": 14,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The commission advises running coordinated algorithmic stress tests at least ______.",
            "hint": "Tần suất (2 từ)",
            "answer": "twice annually",
            "accept": [
              "twice annually",
              "twice a year",
              "two times a year"
            ],
            "evidence": "cross-border algorithmic stress tests at least twice annually",
            "whyWrong": "Không có số khác nhưng cần tránh ghi thiếu tần suất (chỉ ghi 'annually' sẽ làm sai nghĩa gấp đôi).",
            "fixTip": "Khớp cụm từ chỉ tần suất ngay sau 'at least' ở cuối mệnh đề khuyến nghị.",
            "vocabTags": [
              "contingency drills",
              "stress tests",
              "twice annually"
            ]
          },
          {
            "id": "c2-t3-q15",
            "num": 15,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Mercer concludes that financial rules must safeguard governments' ______ against rapid trading pressures.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "countercyclical autonomy",
            "accept": [
              "countercyclical autonomy"
            ],
            "evidence": "exists to preserve countercyclical autonomy",
            "whyWrong": "'Democratic mandate' xuất hiện ở câu trước làm nguyên tắc dẫn nhập; mục tiêu kiến trúc cụ thể là tự chủ ngược chu kỳ.",
            "fixTip": "Bắt cụm đứng sau 'preserve' trong câu chốt và chú ý chính tả 'countercyclical'.",
            "vocabTags": [
              "countercyclical autonomy",
              "democratic mandate",
              "risk engines"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3 — Symposium Interview: Arbitrage, Disclosure & Jurisdiction",
        "instructions": "You will hear an interview with macroeconomist Professor Tobias Wright and financial lawyer Dr Fiona MacLeod on regulating algorithmic global finance. For questions 16–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "c2-t3-q16",
            "speaker": "Hannah Kerr",
            "voice": "female_au",
            "text": "Welcome to Capital & Law. Professor Wright, defenders of high-frequency arbitrage still insist it narrows bid-ask spreads and keeps prices aligned across exchanges. Why aren't you convinced?"
          },
          {
            "qId": "c2-t3-q16",
            "speaker": "Prof Tobias Wright",
            "voice": "male_uk",
            "text": "In tranquil trading conditions, fine—they trim fractional transaction costs on liquid stocks. My scepticism kicks in when speed becomes an asymmetric tax on slower institutional savers. Pension funds executing big orders across fragmented venues end up subsidising latency races that add virtually no capital to productive enterprise, while amplifying fragility the instant correlations shift."
          },
          {
            "qId": "c2-t3-q17",
            "speaker": "Hannah Kerr",
            "voice": "female_au",
            "text": "Dr MacLeod, policymakers regularly tout harmonised algorithmic disclosure rules as the clean regulatory fix. Does mandatory transparency solve the enforcement gap?"
          },
          {
            "qId": "c2-t3-q17",
            "speaker": "Dr Fiona MacLeod",
            "voice": "female_uk",
            "text": "I support common reporting templates so auditors speak a shared language. What harmonised disclosures cannot conjure into being, however, is comparable legal accountability when a model shifts parameters dynamically every hour. Dumping terabytes of static documentation onto understaffed supervisors doesn't detect systemic collusion—it simply buries red flags beneath compliance theatre."
          },
          {
            "qId": "c2-t3-q18",
            "speaker": "Hannah Kerr",
            "voice": "female_au",
            "text": "How does that speed squeeze smaller economies managing floating currencies, Tobias?"
          },
          {
            "qId": "c2-t3-q18",
            "speaker": "Prof Tobias Wright",
            "voice": "male_uk",
            "text": "Floating exchange rates were supposed to cushion domestic shocks gracefully. Instead, algorithmic carry trades convert tiny interest-rate whispers into relentless waves of hot capital, turning theoretical policy independence into a tightrope walk where central banks raise rates defensively just to deter speculative stampedes."
          },
          {
            "qId": "c2-t3-q19",
            "speaker": "Hannah Kerr",
            "voice": "female_au",
            "text": "And when derivatives clear across borders, Fiona, what prevents one national watchdog from tightening margins unilaterally?"
          },
          {
            "qId": "c2-t3-q19",
            "speaker": "Dr Fiona MacLeod",
            "voice": "female_uk",
            "text": "Follow the liquidity migration. The moment one clearinghouse raises collateral standards conservatively, mobile dealers reroute matching contracts to a softer offshore hub—quietly exporting risk back onto the home banking sector through affiliated balance sheets. No country wants to be the virtuous first mover if rivals monetise its caution."
          },
          {
            "qId": "c2-t3-q20",
            "speaker": "Hannah Kerr",
            "voice": "female_au",
            "text": "Briefly then, what overarching principle should anchor the next wave of global market reform?"
          },
          {
            "qId": "c2-t3-q20",
            "speaker": "Prof Tobias Wright",
            "voice": "male_uk",
            "text": "Accept that friction isn't automatically evil. Carefully calibrated speed bumps protect real investment from self-inflicted volatility far better than blind reverence for nanosecond execution."
          },
          {
            "qId": "c2-t3-q20",
            "speaker": "Dr Fiona MacLeod",
            "voice": "female_uk",
            "text": "Wholeheartedly agreed. Building deliberate pauses and enforceable joint standards matters infinitely more than chasing illusory frictionless markets that offload crises onto taxpayers."
          }
        ],
        "questions": [
          {
            "id": "c2-t3-q16",
            "num": 16,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Why does Prof Wright question claims that high-frequency arbitrage benefits markets overall?",
            "options": [
              "It drives bid-ask spreads wider even during periods of calm liquidity.",
              "It prevents retail investors from purchasing shares in liquid companies.",
              "It stops exchanges from publishing real-time transaction fees transparently.",
              "It siphons returns from long-term savers into unproductive speed contests."
            ],
            "answer": 3,
            "evidence": "subsidising latency races that add virtually no capital to productive enterprise",
            "whyWrong": {
              "0": "Ông thừa nhận trong điều kiện êm ả, nó vẫn giúp giảm chi phí giao dịch nhỏ lẻ ('trim fractional transaction costs').",
              "1": "Đoạn trả lời nói về quỹ hưu trí và nhà đầu tư tổ chức chậm hơn, không đề cập cấm nhà đầu tư nhỏ lẻ.",
              "2": "Không có chi tiết nào về việc che giấu phí giao dịch theo thời gian thực."
            },
            "fixTip": "Tìm cụm hình tượng 'asymmetric tax on slower institutional savers' và 'latency races' để loại nhiễu.",
            "vocabTags": [
              "latency races",
              "asymmetric tax",
              "fragmented venues"
            ]
          },
          {
            "id": "c2-t3-q17",
            "num": 17,
            "type": "mcq",
            "skill": "negation",
            "prompt": "What does Dr MacLeod insist harmonised disclosure rules cannot deliver?",
            "options": [
              "Real accountability when self-updating algorithms outpace understaffed regulators.",
              "A shared reporting format helping auditors compare filings across desks.",
              "Substantial volumes of static technical records filed by regulated firms.",
              "Political consensus favouring the adoption of common templates globally."
            ],
            "answer": 0,
            "evidence": "What harmonised disclosures cannot conjure into being, however, is comparable legal accountability",
            "whyWrong": {
              "1": "Bà ủng hộ mẫu báo cáo chung để kiểm toán viên có cùng ngôn ngữ ('I support common reporting templates').",
              "2": "Việc tạo ra hàng terabyte tài liệu tĩnh là thực tế đang diễn ra và gây ngập lụt cho giám sát viên.",
              "3": "Bà không nêu trở ngại nằm ở đồng thuận chính trị mà ở giới hạn thực thi đối với mô hình biến đổi liên tục."
            },
            "fixTip": "Bắt cấu trúc phủ định 'cannot conjure into being' và từ phê phán 'compliance theatre' ở cuối đoạn.",
            "vocabTags": [
              "compliance theatre",
              "static documentation",
              "harmonised disclosures"
            ]
          },
          {
            "id": "c2-t3-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "How does Prof Wright describe the impact of algorithmic carry trades on smaller economies?",
            "options": [
              "They insulate floating currencies effectively from unexpected domestic shocks.",
              "They eliminate any need for central banks to adjust interest rates proactively.",
              "They force authorities into defensive rate hikes that erode genuine policy autonomy.",
              "They slow down speculative capital inflows until quarterly announcements settle."
            ],
            "answer": 2,
            "evidence": "central banks raise rates defensively just to deter speculative stampedes",
            "whyWrong": {
              "0": "Đó là giả thuyết cũ về tỷ giá thả nổi ('were supposed to cushion...'), không còn đúng trước dòng vốn nóng.",
              "1": "Ngược lại, ngân hàng trung ương phải hành động tăng lãi suất thường xuyên hơn để tự vệ.",
              "3": "Dòng vốn thuật toán di chuyển ào ạt ngay lập tức từ những tín hiệu nhỏ ('tiny interest-rate whispers')."
            },
            "fixTip": "Ánh xạ 'tightrope walk' và 'deter speculative stampedes' sang ý xói mòn quyền tự chủ chính sách (C).",
            "vocabTags": [
              "carry trades",
              "speculative stampedes",
              "tightrope walk"
            ]
          },
          {
            "id": "c2-t3-q19",
            "num": 19,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Dr MacLeod imply happens when a single jurisdiction tightens clearinghouse margins?",
            "options": [
              "Foreign regulators rapidly copy the higher standards to preserve reputation.",
              "Deals migrate offshore while risk loops back to domestic banks indirectly.",
              "Derivatives volume contracts permanently without harming home lenders.",
              "Dealers willingly sacrifice profits to avoid regulatory friction abroad."
            ],
            "answer": 1,
            "evidence": "reroute matching contracts to a softer offshore hub—quietly exporting risk back onto the home banking sector",
            "whyWrong": {
              "0": "Bà nhấn mạnh các đối thủ còn trục lợi từ sự thận trọng đó ('monetise its caution').",
              "2": "Khối lượng không co lại mà dịch chuyển sang trung tâm lỏng lẻo hơn, đẩy rủi ro quay ngược về nước.",
              "3": "Nhà môi giới luôn chạy theo thanh khoản và biên ký quỹ mềm hơn."
            },
            "fixTip": "Suy luận từ hình ảnh 'offshore hub' và 'affiliated balance sheets' để thấy bẫy cạnh tranh hạ chuẩn.",
            "vocabTags": [
              "collateral standards",
              "offshore hub",
              "virtuous first mover"
            ]
          },
          {
            "id": "c2-t3-q20",
            "num": 20,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What overarching reform principle do both Prof Wright and Dr MacLeod endorse?",
            "options": [
              "Eliminating cross-border regulation to maximise nanosecond settlement speed.",
              "Banning institutional savers from executing orders on automated exchanges.",
              "Shifting taxpayer funds into sovereign clearinghouses during calm quarters.",
              "Introducing deliberate trading frictions alongside binding multilateral standards."
            ],
            "answer": 3,
            "evidence": "Building deliberate pauses and enforceable joint standards matters infinitely more than chasing illusory frictionless markets",
            "whyWrong": {
              "0": "Cả hai đều phản đối việc sùng bái tốc độ nanosecond và thị trường không ma sát ảo tưởng.",
              "1": "Không ai đề xuất cấm nhà đầu tư tổ chức giao dịch điện tử.",
              "2": "Mục tiêu của họ là ngăn khủng hoảng đổ gánh nặng lên người nộp thuế, không phải dồn tiền thuế vào thanh toán bù trừ."
            },
            "fixTip": "Ghép câu kết của hai diễn giả: 'calibrated speed bumps' (Wright) và 'deliberate pauses and enforceable joint standards' (MacLeod).",
            "vocabTags": [
              "speed bumps",
              "frictionless markets",
              "enforceable joint standards"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4 — Dual Matching: Central Bankers on Market Infrastructure",
        "instructions": "You will hear five short extracts in which treasury officials and central bankers discuss modernising payment and bond infrastructure. While you listen, complete both tasks. For questions 21–25, choose from the list (A–H) the main operational pressure driving each speaker's reform. For questions 26–30, choose from the list (A–H) the unintended consequence each speaker warns against.",
        "multiExtract": true,
        "taskOneTitle": "Task One — What operational pressure drove each speaker's reform?",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "Surging cyber-ransom demands targeting provincial banks"
          },
          {
            "key": "B",
            "text": "Frequent settlement bottlenecks across overlapping time zones"
          },
          {
            "key": "C",
            "text": "Rising retail migration away from physical banknotes"
          },
          {
            "key": "D",
            "text": "Direct parliamentary pressure to cap household borrowing rates"
          },
          {
            "key": "E",
            "text": "Unpredictable collateral calls triggered by commodity spikes"
          },
          {
            "key": "F",
            "text": "Heavy reliance on a single foreign messaging network"
          },
          {
            "key": "G",
            "text": "Declining appetite among local brokers for ten-year auctions"
          },
          {
            "key": "H",
            "text": "Unchecked intraday volatility inside secondary debt markets"
          }
        ],
        "taskTwoTitle": "Task Two — Which unintended consequence does each speaker warn against?",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "Higher compliance overheads squeezing out smaller regional lenders"
          },
          {
            "key": "B",
            "text": "Public distrust sparked by perceived surveillance of purchases"
          },
          {
            "key": "C",
            "text": "Rapid deposit flight from commercial banks during rumours"
          },
          {
            "key": "D",
            "text": "Fragmentation of liquidity pools across incompatible ledgers"
          },
          {
            "key": "E",
            "text": "Over-dependence on private cloud providers outside domestic law"
          },
          {
            "key": "F",
            "text": "Artificial distortion of short-term benchmark interest rates"
          },
          {
            "key": "G",
            "text": "Loss of skilled operations engineers to hedge funds"
          },
          {
            "key": "H",
            "text": "Delayed recognition of credit losses inside hidden accounts"
          }
        ],
        "script": [
          {
            "qId": "c2-t3-q21",
            "qIds": [
              "c2-t3-q21",
              "c2-t3-q26"
            ],
            "extractGroup": "s1",
            "speaker": "Speaker 1",
            "voice": "female_uk",
            "text": "What forced our hand wasn't cash vanishing or foreign sanctions; it was watching benchmark bond yields whipsaw forty points before lunch with no fundamental news on the wire. Installing real-time circuit limits helped cool those intraday swings almost immediately. Yet I keep warning our board about the hidden side effect: mandatory reporting feeds have tripled IT audit budgets, quietly pushing modest cooperative lenders toward mergers they never wanted."
          },
          {
            "qId": "c2-t3-q22",
            "qIds": [
              "c2-t3-q22",
              "c2-t3-q27"
            ],
            "extractGroup": "s2",
            "speaker": "Speaker 2",
            "voice": "male_uk",
            "text": "Politicians loved framing our digital settlement pilot as a bold strike against cyber-extortion, though frankly existing bank firewalls handled those incidents well enough. In reality, cash usage plummeted below nine per cent in urban corridors, leaving public money virtually absent from daily checkout lanes. One unforeseen snag still keeps me awake: subsidising free overnight liquidity windows for participating banks skewed the short-term interbank benchmark below its natural clearing level."
          },
          {
            "qId": "c2-t3-q23",
            "qIds": [
              "c2-t3-q23",
              "c2-t3-q28"
            ],
            "extractGroup": "s3",
            "speaker": "Speaker 3",
            "voice": "female_au",
            "text": "Our push for sovereign payment rails grew out of raw strategic exposure. When ninety per cent of cross-border exporter invoices travelled across one overseas routing utility, a single diplomatic dispute threatened to paralyse trade overnight. Constructing an alternative hub solved that choke point, yet it introduced a subtler inefficiency: separate regional registries fail to net offsetting balances automatically, slicing once-deep pools of liquidity into thinner, costlier silos."
          },
          {
            "qId": "c2-t3-q24",
            "qIds": [
              "c2-t3-q24",
              "c2-t3-q29"
            ],
            "extractGroup": "s4",
            "speaker": "Speaker 4",
            "voice": "male_us",
            "text": "It wasn't declining demand at treasury auctions that prompted us to shorten settlement cycles to same-day clearing—our dealers still bid solidly enough. The headache was perpetual funding delays when Asian, European, and American cut-offs missed each other by ninety minutes, tying up billions in dead collateral. Still, accelerating netting carries its own blind spot: compressing reconciliation windows gives risk committees less time to surface brewing impairments tucked inside structured vehicles."
          },
          {
            "qId": "c2-t3-q25",
            "qIds": [
              "c2-t3-q25",
              "c2-t3-q30"
            ],
            "extractGroup": "s5",
            "speaker": "Speaker 5",
            "voice": "female_us",
            "text": "Every treasury desk remembers the spring gas spike when intraday margin notices jumped fivefold overnight, nearly exhausting regional utilities' cash reserves—that shock alone catalysed our instant reserve facility. What worries me most going forward has little to do with privacy fears about retail wallets. Once households can sweep balances straight into risk-free central bank accounts with a single phone tap, even baseless weekend rumours could trigger lightning runs on commercial deposits."
          }
        ],
        "questions": [
          {
            "id": "c2-t3-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 — Task 1: Operational pressure",
            "answer": "H",
            "evidence": "benchmark bond yields whipsaw forty points before lunch with no fundamental news",
            "whyWrong": "Bà phủ nhận trực tiếp nguyên nhân tiền mặt biến mất (C) hay trừng phạt nước ngoài (F); áp lực chính là biến động nội ngày dữ dội.",
            "fixTip": "Ánh xạ 'whipsaw forty points before lunch' sang biến động nội ngày không kiểm soát (H).",
            "vocabTags": [
              "whipsaw",
              "intraday swings",
              "circuit limits"
            ]
          },
          {
            "id": "c2-t3-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "distractor",
            "prompt": "Speaker 2 — Task 1: Operational pressure",
            "answer": "C",
            "evidence": "cash usage plummeted below nine per cent in urban corridors",
            "whyWrong": "Cẩn thận bẫy A (cyber-ransom): ông nói rõ đó chỉ là cách chính trị gia đóng khung chứ tường lửa cũ vẫn đủ sức xử lý.",
            "fixTip": "Bắt cụm 'In reality...' sau lời phản bác chính trị gia để khoanh đúng sự sụt giảm tiền mặt (C).",
            "vocabTags": [
              "plummeted",
              "cyber-extortion",
              "checkout lanes"
            ]
          },
          {
            "id": "c2-t3-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "paraphrase",
            "prompt": "Speaker 3 — Task 1: Operational pressure",
            "answer": "F",
            "evidence": "ninety per cent of cross-border exporter invoices travelled across one overseas routing utility",
            "whyWrong": "Bà không gặp tắc nghẽn múi giờ (B) hay sụt giảm sức mua trái phiếu (G); điểm yếu là lệ thuộc một mạng lưới nước ngoài.",
            "fixTip": "Đổi cụm 'one overseas routing utility' thành 'single foreign messaging network' (F).",
            "vocabTags": [
              "routing utility",
              "choke point",
              "strategic exposure"
            ]
          },
          {
            "id": "c2-t3-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "negation",
            "prompt": "Speaker 4 — Task 1: Operational pressure",
            "answer": "B",
            "evidence": "Asian, European, and American cut-offs missed each other by ninety minutes",
            "whyWrong": "Ông bác bỏ ngay giả thuyết G ('wasn't declining demand at treasury auctions'); nút thắt nằm ở chênh lệch khung giờ thanh toán.",
            "fixTip": "Nhận diện câu phủ định mở đầu rồi bám chi tiết ba múi giờ lệch nhau 90 phút để chọn B.",
            "vocabTags": [
              "same-day clearing",
              "dead collateral",
              "cut-offs"
            ]
          },
          {
            "id": "c2-t3-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 1: Operational pressure",
            "answer": "E",
            "evidence": "spring gas spike when intraday margin notices jumped fivefold overnight",
            "whyWrong": "Cú sốc khí đốt mùa xuân gây lệnh ký quỹ tăng gấp 5 lần là nguyên nhân trực tiếp, không liên quan đến lãi suất hộ gia đình (D).",
            "fixTip": "Nối 'gas spike' + 'margin notices jumped fivefold' với 'commodity spikes' và 'collateral calls' (E).",
            "vocabTags": [
              "margin notices",
              "gas spike",
              "reserve facility"
            ]
          },
          {
            "id": "c2-t3-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "detail_num",
            "prompt": "Speaker 1 — Task 2: Unintended consequence",
            "answer": "A",
            "evidence": "mandatory reporting feeds have tripled IT audit budgets, quietly pushing modest cooperative lenders toward mergers",
            "whyWrong": "Không có chi tiết về mất kỹ sư (G) hay rút tiền gửi (C); hậu quả chính là chi phí tuân thủ tăng gấp ba chèn ép tổ chức nhỏ.",
            "fixTip": "Nghe con số 'tripled IT audit budgets' gắn với 'modest cooperative lenders' để chọn A.",
            "vocabTags": [
              "IT audit budgets",
              "cooperative lenders",
              "mergers"
            ]
          },
          {
            "id": "c2-t3-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "negation",
            "prompt": "Speaker 2 — Task 2: Unintended consequence",
            "answer": "F",
            "evidence": "skewed the short-term interbank benchmark below its natural clearing level",
            "whyWrong": "Ông không cảnh báo mất lòng tin quyền riêng tư (B); tác dụng phụ là lãi suất tham chiếu liên ngân hàng bị lệch khỏi mức tự nhiên.",
            "fixTip": "Ánh xạ 'skewed the short-term interbank benchmark' sang 'Artificial distortion of short-term... rates' (F).",
            "vocabTags": [
              "interbank benchmark",
              "clearing level",
              "skewed"
            ]
          },
          {
            "id": "c2-t3-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "inference",
            "prompt": "Speaker 3 — Task 2: Unintended consequence",
            "answer": "D",
            "evidence": "slicing once-deep pools of liquidity into thinner, costlier silos",
            "whyWrong": "Sổ cái khu vực không bù trừ tự động cho nhau gây phân mảnh thanh khoản, không phải phụ thuộc đám mây tư nhân (E).",
            "fixTip": "Hiểu ẩn dụ 'thinner, costlier silos' là hậu quả phân mảnh thanh khoản trên các sổ cái rời rạc (D).",
            "vocabTags": [
              "netting",
              "liquidity pools",
              "silos"
            ]
          },
          {
            "id": "c2-t3-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 — Task 2: Unintended consequence",
            "answer": "H",
            "evidence": "less time to surface brewing impairments tucked inside structured vehicles",
            "whyWrong": "Trọng tâm cảnh báo không phải sự bóp méo lãi suất (F) mà là khó phát hiện sớm khoản lỗ ẩn trong sản phẩm cấu trúc.",
            "fixTip": "Bám cụm 'brewing impairments tucked inside structured vehicles' để nối với 'credit losses inside hidden accounts' (H).",
            "vocabTags": [
              "reconciliation windows",
              "impairments",
              "structured vehicles"
            ]
          },
          {
            "id": "c2-t3-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "distractor",
            "prompt": "Speaker 5 — Task 2: Unintended consequence",
            "answer": "C",
            "evidence": "baseless weekend rumours could trigger lightning runs on commercial deposits",
            "whyWrong": "Đừng chọn B (privacy distrust) vì cô bác bỏ rõ 'has little to do with privacy fears'.",
            "fixTip": "Bỏ qua yếu tố bị phủ định và nối 'lightning runs on commercial deposits' thẳng sang 'Rapid deposit flight' (C).",
            "vocabTags": [
              "lightning runs",
              "commercial deposits",
              "single phone tap"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "c2-t4",
    "level": "C2",
    "index": 4,
    "free": false,
    "durationMin": 40,
    "title": "Aesthetic Ambiguity in Contemporary Theatre",
    "topic": "Literature & Performing Arts",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Three Paired Extracts",
        "instructions": "You will hear three different extracts concerning ambiguity and interpretation in contemporary theatre. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "qId": "c2-t4-q1",
            "extractGroup": "e1",
            "speaker": "Miranda Colquhoun",
            "voice": "female_uk",
            "text": "When we dropped the final reconciliation speech in previews, the literary office panicked that patrons would feel short-changed, as though someone had torn the last page from a detective novel. Yet by Saturday matinee, people were lingering in the foyer arguing passionately about whether the sisters had ever forgiven each other. That sort of unsettled murmur tells me far more than dutiful applause ever could."
          },
          {
            "qId": "c2-t4-q1",
            "extractGroup": "e1",
            "speaker": "Owen Bradbury",
            "voice": "male_uk",
            "text": "Still, isn't there a razor-thin line between leaving a chord unresolved and simply chickening out of a dramatic decision? Half the time I suspect directors hide indecisiveness behind the dignified banner of poetic openness."
          },
          {
            "qId": "c2-t4-q2",
            "extractGroup": "e1",
            "speaker": "Miranda Colquhoun",
            "voice": "female_uk",
            "text": "Oh, I've certainly watched productions that mistook vagueness for profundity—usually when a text hadn't earned its silence. Our cut wasn't designed to baffle ticket-holders or flatter a clique of reviewers, and we never imagined removing the speech would somehow make the play appear more avant-garde. What mattered was refusing to hand the audience a tidy verdict on grief when the preceding two hours had insisted grief refuses symmetry."
          },
          {
            "qId": "c2-t4-q2",
            "extractGroup": "e1",
            "speaker": "Owen Bradbury",
            "voice": "male_uk",
            "text": "So the restraint belongs strictly to the thematic logic, rather than to any fashion for withholding answers."
          },
          {
            "qId": "c2-t4-q3",
            "extractGroup": "e2",
            "speaker": "Darius Mensah-Bonsu",
            "voice": "male_us",
            "text": "What struck me most in the Helsinki staging of The Salt Archive was how ruthlessly the designer rationed illumination. In the programme note, the company logged forty-two preset lighting states for the whole evening, though twelve were held in reserve purely for touring venues with shallower rigs. Of the thirty states spectators actually witnessed, barely six climbed above half-intensity."
          },
          {
            "qId": "c2-t4-q3",
            "extractGroup": "e2",
            "speaker": "Phoebe Gallagher",
            "voice": "female_au",
            "text": "Right, so you spent nearly the whole second act squinting across pools of slate blue trying to read a face from half a profile. I confess it drove the critics in row four to distraction."
          },
          {
            "qId": "c2-t4-q4",
            "extractGroup": "e2",
            "speaker": "Darius Mensah-Bonsu",
            "voice": "male_us",
            "text": "Predictably so—they treated the dimness as a technical mishap rather than the very grammar of the piece. By denying us crisp sightlines, the stage kept reminding us how much we fabricate whenever evidence thins out; in a sense, the dusk co-authored the dialogue alongside the actors."
          },
          {
            "qId": "c2-t4-q4",
            "extractGroup": "e2",
            "speaker": "Phoebe Gallagher",
            "voice": "female_au",
            "text": "That's a generous reading, though my optician might still file a dissenting review. I did admire the audacity, even when my neighbours kept checking their programmes to verify whether the dimmer board had tripped."
          },
          {
            "qId": "c2-t4-q5",
            "extractGroup": "e3",
            "speaker": "Tomasz Kowalczyk",
            "voice": "male_uk",
            "text": "During our run of Bystander Protocol, spectators had the option of raising a yellow card to interrupt the interrogation scene. Early on, the producers worried unruly students would sabotage the pacing, while the press predicted triumphant civic solidarity. What actually happened was eerily hushed: night after night, most people sat on their hands, staring intensely at the floorboards until one lone voice finally wavered up from the balcony."
          },
          {
            "qId": "c2-t4-q5",
            "extractGroup": "e3",
            "speaker": "Claire Harbottle",
            "voice": "female_us",
            "text": "Which suggests the theatrical frame itself remained stubbornly intact, despite all the talk of collapsing the fourth wall."
          },
          {
            "qId": "c2-t4-q6",
            "extractGroup": "e3",
            "speaker": "Tomasz Kowalczyk",
            "voice": "male_uk",
            "text": "Even better—it caught the theatre in the act of testing our habits outside the auditorium. If spectators feel virtuous simply because they paid for a brave play, art has merely sold them an indulgence. The whole point of staging discomfort without a clear rescue cue is to expose how readily decent people wait for somebody else to blink first."
          },
          {
            "qId": "c2-t4-q6",
            "extractGroup": "e3",
            "speaker": "Claire Harbottle",
            "voice": "female_us",
            "text": "No wonder people walked out looking slightly bruised rather than exhilarated."
          }
        ],
        "questions": [
          {
            "id": "c2-t4-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — A dramaturg and a director debating unresolved endings",
            "skill": "inference",
            "prompt": "What does Miranda imply about the foyer reaction after the final speech was removed?",
            "options": [
              "It confirmed that the literary office had correctly predicted a dispute over ticket refunds.",
              "It showed that conventional applause had previously masked spectators' lack of real interest.",
              "It gave her stronger evidence of genuine engagement than polite end-of-show approval."
            ],
            "answer": 2,
            "evidence": "That sort of unsettled murmur tells me far more than dutiful applause ever could.",
            "whyWrong": {
              "0": "Phòng văn học lo khán giả thấy hụt hẫng ('short-changed'), nhưng không hề có tranh cãi đòi hoàn tiền vé.",
              "1": "Miranda không nói tiếng vỗ tay trước đó che giấu sự thờ ơ tuyệt đối; bà chỉ so sánh mức độ gắn kết thật sự sâu sắc hơn qua cuộc tranh luận."
            },
            "fixTip": "Nghe sắc thái đối lập giữa 'unsettled murmur' và 'dutiful applause' để suy ra đánh giá ngầm của nhân vật về mức độ tác động nghệ thuật.",
            "vocabTags": [
              "short-changed",
              "unsettled murmur",
              "dutiful applause"
            ]
          },
          {
            "id": "c2-t4-q2",
            "num": 2,
            "type": "mcq",
            "skill": "negation",
            "prompt": "According to Miranda, why was the reconciliation speech NOT cut from the performance?",
            "options": [
              "To signal allegiance to experimental trends and earn praise from specialist critics.",
              "To honour the emotional dishonesty established across the preceding two acts.",
              "To mirror the play's earlier insistence that sorrow resists neat resolution."
            ],
            "answer": 0,
            "evidence": "we never imagined removing the speech would somehow make the play appear more avant-garde.",
            "whyWrong": {
              "1": "Ngược lại, việc cắt bỏ nhằm giữ sự trung thực với bản chất của nỗi đau buồn chứ không tôn vinh sự giả dối cảm xúc.",
              "2": "Đây chính là lý do THẬT SỰ được đưa ra ('What mattered was refusing to hand the audience a tidy verdict on grief'), không phải lý do bị phủ định."
            },
            "fixTip": "Đọc kỹ chữ 'NOT' trong câu hỏi phủ định; đáp án đúng là ý Miranda bác bỏ rõ ràng bằng 'wasn't designed to...' và 'never imagined...'.",
            "vocabTags": [
              "avant-garde",
              "tidy verdict",
              "clique of reviewers"
            ]
          },
          {
            "id": "c2-t4-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — Two critics discussing post-dramatic lighting and silence",
            "skill": "detail_num",
            "prompt": "How many lighting states actually used in the Helsinki performance remained at or below fifty per cent brightness?",
            "options": [
              "Twelve, since the remaining states were reserved solely for smaller touring rigs.",
              "Twenty-four, given that only six of the thirty states exceeded half-intensity.",
              "Thirty-six, because six high-intensity states were cut during the second act."
            ],
            "answer": 1,
            "evidence": "Of the thirty states spectators actually witnessed, barely six climbed above half-intensity.",
            "whyWrong": {
              "0": "Con số 12 là các preset dự phòng cho những rạp lưu diễn có giàn đèn nông hơn ('shallower rigs'), không phải số trạng thái đèn tối đã dùng.",
              "2": "Đáp án 36 mắc lỗi lấy tổng 42 trừ đi 6 mà quên bỏ qua 12 preset dự phòng chỉ dùng khi lưu diễn."
            },
            "fixTip": "Ôn kỹ câu hỏi tính ngược ở C2: 42 tổng − 12 dự phòng = 30 sử dụng; 'barely six climbed above' nghĩa là khoảng 24 trạng thái ở mức từ 50% trở xuống.",
            "vocabTags": [
              "preset lighting states",
              "half-intensity",
              "shallow rigs"
            ]
          },
          {
            "id": "c2-t4-q4",
            "num": 4,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Darius mean when he says 'the dusk co-authored the dialogue alongside the actors'?",
            "options": [
              "The lighting designer wrote improvised stage directions during technical rehearsals.",
              "The audience's struggle to see clearly caused them to miss crucial plot exposition.",
              "Insufficient visibility actively shaped meaning by prompting spectators to fill in what was obscured."
            ],
            "answer": 2,
            "evidence": "By denying us crisp sightlines, the stage kept reminding us how much we fabricate whenever evidence thins out",
            "whyWrong": {
              "0": "Từ 'co-authored' là ẩn dụ mỹ học, không có nghĩa thiết kế ánh sáng thật sự viết thêm chỉ dẫn sân khấu.",
              "1": "Mục đích của ánh sáng mờ không phải làm mất thông tin cốt truyện do lỗi kỹ thuật, mà khiến khán giả tự tưởng tượng và suy diễn."
            },
            "fixTip": "Với cụm ẩn dụ C2 như 'co-authored', hãy bám sát mệnh đề giải thích ngay trước đó ('reminding us how much we fabricate') để tìm cách diễn đạt lại chính xác.",
            "vocabTags": [
              "crisp sightlines",
              "co-authored",
              "dissenting review"
            ]
          },
          {
            "id": "c2-t4-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — An actor and a playwright on audience complicity",
            "skill": "distractor",
            "prompt": "How did audiences actually respond to the yellow-card interruption device during Bystander Protocol?",
            "options": [
              "Most spectators stayed silently reluctant to intervene, leaving rare individuals to break the tension.",
              "Large groups of students repeatedly halted the interrogation scene to undermine the actors' rhythm.",
              "Audiences united swiftly in vocal solidarity to challenge the stage interrogator."
            ],
            "answer": 0,
            "evidence": "night after night, most people sat on their hands, staring intensely at the floorboards until one lone voice finally wavered up from the balcony.",
            "whyWrong": {
              "1": "Đây chỉ là nỗi lo ban đầu của nhà sản xuất ('producers worried unruly students would sabotage'), thực tế không diễn ra như vậy.",
              "2": "Đây là dự đoán lạc quan sai lầm của báo chí ('the press predicted triumphant civic solidarity')."
            },
            "fixTip": "Tách bạch giữa nỗi lo/dự đoán trước giờ diễn và câu mở bằng 'What actually happened was...' để né bẫy phương án nhiễu.",
            "vocabTags": [
              "sat on their hands",
              "sabotage the pacing",
              "civic solidarity"
            ]
          },
          {
            "id": "c2-t4-q6",
            "num": 6,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What central purpose does Tomasz assign to staging unresolved moral discomfort?",
            "options": [
              "To reward politically conscientious theatregoers for funding challenging new writing.",
              "To strip away comforting self-congratulation and reveal how habitual passivity takes hold.",
              "To prove that conventional theatre buildings inhibit genuine democratic debate."
            ],
            "answer": 1,
            "evidence": "The whole point of staging discomfort without a clear rescue cue is to expose how readily decent people wait for somebody else to blink first.",
            "whyWrong": {
              "0": "Tomasz phê phán thẳng cảm giác tự mãn khi mua vé xem kịch gai góc ('sold them an indulgence').",
              "2": "Ông không nhằm chứng minh kiến trúc nhà hát cản trở dân chủ; vấn đề nằm ở phản xạ tâm lý chờ người khác hành động trước."
            },
            "fixTip": "Chú ý cụm chốt luận điểm 'The whole point of...' vì đây thường là nơi diễn giả gói gọn thông điệp chính của cả trích đoạn.",
            "vocabTags": [
              "sold them an indulgence",
              "rescue cue",
              "blink first"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Sentence Completion",
        "instructions": "You will hear a lecture by Professor Graham Whitaker on ambiguity in twenty-first-century stagecraft. For questions 7–15, complete the sentences with a word or short phrase.",
        "formTitle": "The Architecture of Uncertainty: Ambiguity in Twenty-First-Century Stagecraft",
        "multiExtract": false,
        "script": [
          {
            "qId": "c2-t4-q7",
            "speaker": "Prof. Graham Whitaker",
            "voice": "male_uk",
            "text": "Good evening, everyone. Historians routinely trace Britain's boldest shifts in stage candour back to 1956 and the kitchen-sink upheaval at the Royal Court, though censorship itself lingered on for another twelve years. It was only in 1968, when the Lord Chamberlain's licensing authority was finally abolished, that playwrights gained legal room to leave political and moral conclusions conspicuously open."
          },
          {
            "qId": "c2-t4-q8",
            "speaker": "Prof. Graham Whitaker",
            "voice": "male_uk",
            "text": "Yet freedom from the censor's blue pencil did not automatically yield supple dramaturgy. Many well-meaning ensembles replaced state orthodoxy with a slightly softer sermon of their own. What distinguishes the finest recent work is neither sheer obscurity nor neat transparency, but what I like to call productive friction between what is spoken and what remains stubbornly unsaid."
          },
          {
            "qId": "c2-t4-q9",
            "speaker": "Prof. Graham Whitaker",
            "voice": "male_uk",
            "text": "You can hear that delicate calibration taking shape long before opening night. People assume ambiguity is baked in solely during late dress rehearsals or commercial matinee previews, yet my fieldwork across six European houses suggests actors discover the sharpest silences during an open rehearsal, where candid murmurs from a modest circle of local observers disrupt overly tidy blocking."
          },
          {
            "qId": "c2-t4-q10",
            "speaker": "Prof. Graham Whitaker",
            "voice": "male_uk",
            "text": "Notice what this demands of a writer's nerve. Far from instructing spectators which character deserves redemption and which deserves exile, contemporary dramaturgy refuses to supply a moral verdict in the closing scene. The curtain—if indeed there still is a curtain—drops on competing accounts of the same transgression."
          },
          {
            "qId": "c2-t4-q11",
            "speaker": "Prof. Graham Whitaker",
            "voice": "male_uk",
            "text": "Stagecraft mirrors that refusal down to the finest technical measure. Consider one recent seven-minute silent coda I documented in Bristol: the lighting plot originally drafted twenty-two cues, and a simplified touring version later pared it back to nine, yet the premiering company executed precisely fourteen distinct lighting cues within those seven wordless minutes so the room's temperature shifted imperceptibly."
          },
          {
            "qId": "c2-t4-q12",
            "speaker": "Prof. Graham Whitaker",
            "voice": "male_uk",
            "text": "Why put audiences through such exacting attention? Because the underlying wager of ambiguous theatre is redistribution: it shifts a substantial share of interpretive labour across the footlights, trusting ordinary listeners to weigh contradictory tone, gesture, and omission rather than spoon-feeding them pre-digested themes."
          },
          {
            "qId": "c2-t4-q13",
            "speaker": "Prof. Graham Whitaker",
            "voice": "male_uk",
            "text": "Interestingly, scenographers often express this ethic with astonishingly frugal emblems. You might expect an elaborate mirrored labyrinth or a flickering projection wall, whereas one celebrated Dublin revival stripped the stage bare save for a solitary ghost light left glowing centre-stage long after the cast retreated into the wings—an object reminding spectators that unanswered histories keep watch overnight."
          },
          {
            "qId": "c2-t4-q14",
            "speaker": "Prof. Graham Whitaker",
            "voice": "male_uk",
            "text": "Of course, not every viewer relishes walking out onto the pavement without closure. Still, longitudinal interviews suggest the uneasiness matures in surprising ways: what begins as irritation in the bar frequently settles into quiet complicity, leading people to notice their own small evasions in domestic and civic conversations weeks after returning their ticket stubs to a coat pocket."
          },
          {
            "qId": "c2-t4-q15",
            "speaker": "Prof. Graham Whitaker",
            "voice": "male_uk",
            "text": "Commercial viability, remarkably, has not collapsed under this restraint. While cavernous fourteen-hundred-seat West End auditoria still favour briskly legible plots and intimate studio black boxes rarely exceed two hundred and fifty chairs, mid-scale regional repertory venues seating roughly 800 patrons have proved surprisingly receptive—packing out weeknight runs whenever programming pairs elusive new texts with generous post-show dialogue."
          }
        ],
        "questions": [
          {
            "id": "c2-t4-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Legal freedom to craft open-ended drama in Britain expanded sharply following the abolition of theatrical censorship in ______.",
            "hint": "Năm (4 chữ số)",
            "answer": "1968",
            "accept": [
              "1968",
              "nineteen sixty-eight"
            ],
            "evidence": "It was only in 1968, when the Lord Chamberlain's licensing authority was finally abolished",
            "whyWrong": "Dễ nhầm với năm 1956 (mốc phong trào kịch Royal Court) hoặc cộng sai 12 năm; đáp án đúng là năm bãi bỏ kiểm duyệt 1968.",
            "fixTip": "Nghe kỹ cấu trúc 'It was only in...' để tách biệt mốc mở đầu trào lưu (1956) và mốc pháp lý chính thức (1968).",
            "vocabTags": [
              "licensing authority",
              "abolished",
              "stage candour"
            ]
          },
          {
            "id": "c2-t4-q8",
            "num": 8,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "Professor Whitaker uses the phrase ______ to capture the creative tension between spoken lines and deliberate omissions.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "productive friction",
            "accept": [
              "productive friction"
            ],
            "evidence": "what I like to call productive friction between what is spoken and what remains stubbornly unsaid.",
            "whyWrong": "Không chọn 'sheer obscurity' hay 'neat transparency' vì hai khái niệm này bị diễn giả bác bỏ ngay trước khi nêu cụm 'productive friction'.",
            "fixTip": "Bám theo tín hiệu định nghĩa 'what I like to call...' trong bài giảng học thuật để ghi đúng nguyên cụm 2 từ.",
            "vocabTags": [
              "productive friction",
              "supple dramaturgy",
              "state orthodoxy"
            ]
          },
          {
            "id": "c2-t4-q9",
            "num": 9,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Fieldwork across six European theatres showed that crucial pauses often emerged during an ______ attended by local guests.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "open rehearsal",
            "accept": [
              "open rehearsal",
              "open rehearsals"
            ],
            "evidence": "actors discover the sharpest silences during an open rehearsal, where candid murmurs from a modest circle of local observers disrupt overly tidy blocking.",
            "whyWrong": "Các cụm 'dress rehearsals' và 'matinee previews' chỉ là giả định sai của người ngoài được nhắc trước từ tương phản 'yet'.",
            "fixTip": "Khi nghe 'People assume X, yet... during an Y', ghi nhận Y làm đáp án và giữ đúng mạo từ/số ít theo ngữ cảnh ô trống.",
            "vocabTags": [
              "open rehearsal",
              "blocking",
              "dress rehearsals"
            ]
          },
          {
            "id": "c2-t4-q10",
            "num": 10,
            "type": "gap",
            "skill": "negation",
            "prompt": "Contemporary playwrights intentionally withhold a clear ______ at the close of a play, leaving rival perspectives intact.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "moral verdict",
            "accept": [
              "moral verdict"
            ],
            "evidence": "contemporary dramaturgy refuses to supply a moral verdict in the closing scene.",
            "whyWrong": "Không điền 'redemption' hay 'exile' vì đó là các phán quyết minh họa trong mệnh đề phụ; cụm chính bị từ chối là 'moral verdict'.",
            "fixTip": "Nghe động từ phủ định/từ chối như 'refuses to supply a...' vì nó trực tiếp đồng nghĩa với 'intentionally withhold a...'.",
            "vocabTags": [
              "moral verdict",
              "redemption",
              "transgression"
            ]
          },
          {
            "id": "c2-t4-q11",
            "num": 11,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "The Bristol premiere executed ______ separate lighting cues inside a silent seven-minute ending.",
            "hint": "Số lượng (chữ hoặc số)",
            "answer": "fourteen",
            "accept": [
              "fourteen",
              "14"
            ],
            "evidence": "the premiering company executed precisely fourteen distinct lighting cues within those seven wordless minutes",
            "whyWrong": "Tránh nhầm với 22 (bản thiết kế nháp ban đầu) hoặc 9 (bản rút gọn khi đi lưu diễn) đều được nhắc ngay trước đó.",
            "fixTip": "Ghi nhanh cả ba con số kèm nhãn ('draft: 22', 'tour: 9', 'premiere: 14') rồi chọn đúng số gắn với 'premiering company'.",
            "vocabTags": [
              "lighting cues",
              "silent coda",
              "pared it back"
            ]
          },
          {
            "id": "c2-t4-q12",
            "num": 12,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "A core principle of ambiguous stagecraft is transferring a large share of ______ directly onto the audience.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "interpretive labour",
            "accept": [
              "interpretive labour",
              "interpretive labor",
              "interpretative labour",
              "interpretative labor"
            ],
            "evidence": "it shifts a substantial share of interpretive labour across the footlights",
            "whyWrong": "Cụm 'pre-digested themes' mang nghĩa ngược lại (bài học sẵn), còn công việc được chuyển giao qua ánh đèn sân khấu là 'interpretive labour'.",
            "fixTip": "Chú ý ẩn dụ 'across the footlights' (= sang phía khán giả) và ghi đúng chính tả Anh hoặc Mỹ cho từ 'labour'.",
            "vocabTags": [
              "interpretive labour",
              "footlights",
              "pre-digested themes"
            ]
          },
          {
            "id": "c2-t4-q13",
            "num": 13,
            "type": "gap",
            "skill": "distractor",
            "prompt": "In a minimalist Dublin revival, an isolated ______ remained lit after the actors departed, symbolising unresolved history.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "ghost light",
            "accept": [
              "ghost light",
              "ghost-light"
            ],
            "evidence": "one celebrated Dublin revival stripped the stage bare save for a solitary ghost light left glowing centre-stage",
            "whyWrong": "Mê cung gương ('mirrored labyrinth') và màn chiếu ('projection wall') là những thứ người nghe kỳ vọng nhưng thực tế vở diễn đã lược bỏ.",
            "fixTip": "Cụm 'save for a solitary...' dẫn thẳng tới đạo cụ duy nhất còn giữ lại trên sân khấu trống.",
            "vocabTags": [
              "ghost light",
              "scenographers",
              "frugal emblems"
            ]
          },
          {
            "id": "c2-t4-q14",
            "num": 14,
            "type": "gap",
            "skill": "inference",
            "prompt": "Long-term interviews indicate that initial irritation often evolves into ______, prompting spectators to notice their own evasions.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "quiet complicity",
            "accept": [
              "quiet complicity"
            ],
            "evidence": "what begins as irritation in the bar frequently settles into quiet complicity",
            "whyWrong": "Không điền 'irritation' vì đó là trạng thái ban đầu trước khi chuyển hóa sang cảm giác ngầm sâu hơn là 'quiet complicity'.",
            "fixTip": "Cặp chuyển trạng thái 'what begins as X frequently settles into Y' giúp xác định chính xác kết quả lâu dài Y.",
            "vocabTags": [
              "quiet complicity",
              "longitudinal interviews",
              "evasions"
            ]
          },
          {
            "id": "c2-t4-q15",
            "num": 15,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Regional repertory theatres accommodating about ______ viewers have consistently supported ambiguous new dramas.",
            "hint": "Số lượng khán giả",
            "answer": "800",
            "accept": [
              "800",
              "eight hundred"
            ],
            "evidence": "mid-scale regional repertory venues seating roughly 800 patrons have proved surprisingly receptive",
            "whyWrong": "Số 1.400 là quy mô nhà hát West End lớn còn 250 là phòng kịch đen nhỏ; câu hỏi hỏi nhà hát kịch mục địa phương cỡ vừa.",
            "fixTip": "So sánh ba cấp quy mô khán phòng (1,400 / 250 / 800) để ghép đúng con số với tính từ 'regional repertory'.",
            "vocabTags": [
              "repertory venues",
              "studio black boxes",
              "elusive new texts"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Roundtable Discussion",
        "instructions": "You will hear a discussion in which Imogen Hargreaves talks with theatre scholar Dr. Mateusz Zielinski and artistic director Sian Llewellyn about staging ambiguity for modern audiences. For questions 16–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "c2-t4-q16",
            "speaker": "Imogen Hargreaves",
            "voice": "female_uk",
            "text": "Welcome back to Stage Notes. Mateusz, you argued in your latest monograph that twenty-first-century audiences are less impatient with complexity than marketing departments suppose—that in fact they actively recoil from plays wrapped up too neatly. What drives that resistance?"
          },
          {
            "qId": "c2-t4-q16",
            "speaker": "Dr. Mateusz Zielinski",
            "voice": "male_us",
            "text": "I think it's partly exhaustion with algorithmic certainty everywhere else. People spend all day inside feeds engineered to flatter their existing verdicts, so when a playwright marches them through two hours of moral signposting towards an uplift montage, they smell the condescension immediately. What keeps a contemporary audience leaning forward isn't bewilderment for its own sake—it's the rare dignity of being treated as adults who can hold two incompatible truths in one room without demanding a referee."
          },
          {
            "qId": "c2-t4-q17",
            "speaker": "Imogen Hargreaves",
            "voice": "female_uk",
            "text": "Sian, you've spent five seasons stripping naturalistic furniture off the main stage. Critics keep praising bare timber as inherently radical, yet you looked distinctly unconvinced earlier."
          },
          {
            "qId": "c2-t4-q17",
            "speaker": "Sian Llewellyn",
            "voice": "female_au",
            "text": "Honestly, minimalism has become its own polite uniform. Clearing away sofas and wallpaper doesn't automatically liberate an actor's imagination, nor does it guarantee a sharper critique of class or power. Sometimes a bare stage just hands the lighting department a blank cheque while starving the performers of tactile resistance—a doorframe you can actually hesitate inside reveals far more ambivalence than five minutes of staring at concrete."
          },
          {
            "qId": "c2-t4-q18",
            "speaker": "Imogen Hargreaves",
            "voice": "female_uk",
            "text": "Speaking of over-explaining, Mateusz, you raised eyebrows last month by calling detailed programme glossaries and pre-show explanatory surtitles 'pre-emptive anaesthetics'. Surely some audiences appreciate context before an opaque foreign text?"
          },
          {
            "qId": "c2-t4-q18",
            "speaker": "Dr. Mateusz Zielinski",
            "voice": "male_us",
            "text": "Historical notes or accurate translations of dialect? Absolutely—give people a footing in the period. My target wasn't accessibility; it was those anxious curatorial essays that spell out the central metaphor before the house lights even dim. Once a programme tells you the locked clock stands for colonial inertia, you stop noticing how eerily it behaves on stage. You've numbed the spectator's curiosity in advance simply to insure the box office against a baffled tweet."
          },
          {
            "qId": "c2-t4-q19",
            "speaker": "Imogen Hargreaves",
            "voice": "female_uk",
            "text": "Sian, you programme for a city with a fiercely loyal subscription base. When you slot a fiercely ambiguous premiere into an autumn season, does the inbox still fill up with cancellations?"
          },
          {
            "qId": "c2-t4-q19",
            "speaker": "Sian Llewellyn",
            "voice": "female_au",
            "text": "There's always a sharp intake of breath when the brochure drops, and yes, the occasional furious postcard. Yet what fascinated me last winter was who quietly renewed early for spring: not just the twenty-somethings everyone assumes crave edge, but retired engineers and nurses who'd been politely bored by three decades of glossy revivals. They didn't necessarily endorse every scene, mind you—what won them back was feeling that the theatre had finally stopped speaking down to them."
          },
          {
            "qId": "c2-t4-q20",
            "speaker": "Imogen Hargreaves",
            "voice": "female_uk",
            "text": "So if heavy-handed synopses kill curiosity, yet abandoning context alienates newcomers, where does a sensible artistic director strike the balance?"
          },
          {
            "qId": "c2-t4-q20",
            "speaker": "Dr. Mateusz Zielinski",
            "voice": "male_us",
            "text": "I'd say move the commentary after the curtain rather than ahead of it. Ditch mandatory pre-show lectures and spoiler-laden plot summaries, and keep post-show rooms genuinely open to disagreement instead of letting a moderator defend the director's vision."
          },
          {
            "qId": "c2-t4-q20",
            "speaker": "Sian Llewellyn",
            "voice": "female_au",
            "text": "Couldn't agree more. In our building, cancelling formal Q&As altogether backfired—audiences felt locked out. What genuinely works is shifting the brief conversation to twenty minutes after the exit doors open, with a facilitator trained strictly to gather conflicting impressions rather than crown a correct interpretation."
          }
        ],
        "questions": [
          {
            "id": "c2-t4-q16",
            "num": 16,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What main reason does Dr. Zielinski give for audiences resisting overly tidy, didactic plays?",
            "options": [
              "Ticket prices have risen enough that spectators expect lavish technical spectacle instead of moral essays.",
              "Saturated with simplistic online certainty, viewers value art that respects their capacity to hold competing truths.",
              "Contemporary theatregoers have lost the patience needed to follow traditional three-act plot structures.",
              "Younger audiences now dismiss any moral conflict unless it mirrors current social media debates."
            ],
            "answer": 1,
            "evidence": "it's the rare dignity of being treated as adults who can hold two incompatible truths in one room without demanding a referee.",
            "whyWrong": {
              "0": "Dr. Zielinski không nhắc tới giá vé hay đòi hỏi kỹ xảo hoành tráng.",
              "2": "Ông không cho rằng khán giả mất kiên nhẫn với cấu trúc kịch truyền thống; trái lại, họ chán sự sắp đặt đạo đức quá lộ liễu.",
              "3": "Ông chỉ trích các bảng tin thuật toán củng cố định kiến, không nói khán giả đòi hỏi mô phỏng tranh luận mạng xã hội."
            },
            "fixTip": "Đoạn trả lời có cấu trúc đối lập 'not bewilderment for its own sake—it's the rare dignity...' nhằm làm rõ luận điểm trung tâm.",
            "vocabTags": [
              "algorithmic certainty",
              "moral signposting",
              "condescension"
            ]
          },
          {
            "id": "c2-t4-q17",
            "num": 17,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which claim about stripping naturalistic scenery off the stage does Sian explicitly reject?",
            "options": [
              "That minimal staging can give lighting designers excessive visual dominance.",
              "That ordinary architectural details such as doorframes help actors convey hesitation.",
              "That minimalism has evolved into a predictable convention across mainstream houses.",
              "That removing realistic objects automatically unlocks performers' creativity or sharpens social critique."
            ],
            "answer": 3,
            "evidence": "Clearing away sofas and wallpaper doesn't automatically liberate an actor's imagination, nor does it guarantee a sharper critique of class or power.",
            "whyWrong": {
              "0": "Sian thực sự đồng ý rằng sân khấu trống đôi khi trao 'blank cheque' cho bộ phận ánh sáng.",
              "1": "Chính bà khẳng định khung cửa thực tế giúp diễn viên bộc lộ sự lưỡng lự tốt hơn mặt bê tông trống.",
              "2": "Bà trực tiếp gọi chủ nghĩa tối giản là 'its own polite uniform', tức là một quy ước quen thuộc."
            },
            "fixTip": "Chú ý cặp phủ định 'doesn't automatically..., nor does it guarantee...' để nhận diện nhanh điều Sian bác bỏ.",
            "vocabTags": [
              "polite uniform",
              "blank cheque",
              "tactile resistance"
            ]
          },
          {
            "id": "c2-t4-q18",
            "num": 18,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "Why does Dr. Zielinski describe certain programme notes and surtitles as 'pre-emptive anaesthetics'?",
            "options": [
              "They dull spectators' own curiosity by decoding key symbols before the performance even begins.",
              "They exclude audiences unfamiliar with foreign theatrical idioms by supplying dense footnotes.",
              "They distract viewers from accurate dialect translations during fast-moving comic scenes.",
              "They rely on overly technical lighting jargon that discourages newcomers from reading programmes."
            ],
            "answer": 0,
            "evidence": "You've numbed the spectator's curiosity in advance simply to insure the box office against a baffled tweet.",
            "whyWrong": {
              "1": "Ông ủng hộ việc cung cấp bối cảnh lịch sử và bản dịch phương ngữ chính xác cho tính tiếp cận ('My target wasn't accessibility').",
              "2": "Vấn đề không phải gây xao nhãng khỏi phụ đề phương ngữ trong cảnh hài mà là giải mã trước ẩn dụ trung tâm.",
              "3": "Ông không đề cập đến thuật ngữ kỹ thuật ánh sáng trong tập chương trình."
            },
            "fixTip": "Giải mã ẩn dụ 'pre-emptive anaesthetics' bằng chính cụm đồng nghĩa mà diễn giả nói ngay sau đó: 'numbed the spectator's curiosity in advance'.",
            "vocabTags": [
              "pre-emptive anaesthetics",
              "curatorial essays",
              "colonial inertia"
            ]
          },
          {
            "id": "c2-t4-q19",
            "num": 19,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Sian imply about older long-term subscribers' unexpected renewals?",
            "options": [
              "They renewed reluctantly because few alternative cultural venues remained open during winter.",
              "They cared less about praising every creative choice than about no longer being patronised.",
              "They mostly wished to copy the viewing habits of younger twenty-something theatregoers.",
              "They enjoyed the ambiguous premieres strictly because glossy revivals had become too expensive."
            ],
            "answer": 1,
            "evidence": "They didn't necessarily endorse every scene, mind you—what won them back was feeling that the theatre had finally stopped speaking down to them.",
            "whyWrong": {
              "0": "Không hề có thông tin về việc thiếu lựa chọn văn hóa khác trong mùa đông.",
              "2": "Sian nêu nhóm 20 tuổi như một giả định sai phổ biến của ngành chứ không nói người lớn tuổi bắt chước họ.",
              "3": "Họ chán vì bị 'politely bored' bởi các vở phục dựng bóng bẩy, không phải vì giá vé đắt."
            },
            "fixTip": "Cụm 'stopped speaking down to them' diễn đạt sắc thái tôn trọng trí tuệ người xem—mấu chốt của câu suy luận C2.",
            "vocabTags": [
              "subscription base",
              "glossy revivals",
              "speaking down to"
            ]
          },
          {
            "id": "c2-t4-q20",
            "num": 20,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which practical measure do both guests agree offers the soundest compromise for contextualising ambiguous work?",
            "options": [
              "Distributing concise plot summaries inside the lobby ten minutes before curtain up.",
              "Hosting post-show discussions dedicated to collecting varied readings without imposing a definitive meaning.",
              "Suspending formal Q&A sessions altogether so audiences reflect purely in private.",
              "Scheduling mandatory pre-show lectures led by the director to unpack the central metaphor."
            ],
            "answer": 1,
            "evidence": "shifting the brief conversation to twenty minutes after the exit doors open, with a facilitator trained strictly to gather conflicting impressions rather than crown a correct interpretation.",
            "whyWrong": {
              "0": "Tóm tắt cốt truyện tiết lộ nội dung ('spoiler-laden plot summaries') trước giờ diễn bị Dr. Zielinski đề nghị loại bỏ.",
              "2": "Sian khẳng định việc hủy hoàn toàn các buổi hỏi đáp chính thức đã phản tác dụng ('backfired').",
              "3": "Cả hai đều bác bỏ bài giảng bắt buộc trước giờ diễn lẫn việc người điều phối đứng ra bênh vực góc nhìn đạo diễn."
            },
            "fixTip": "Phân biệt kỹ thời điểm (sau buổi diễn vs trước buổi diễn) và vai trò người điều phối (thu thập nhiều cách hiểu vs chốt một đáp án duy nhất).",
            "vocabTags": [
              "spoiler-laden",
              "backfired",
              "facilitator"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4: Multiple Matching",
        "instructions": "You will hear five short extracts in which theatre practitioners talk about staging ambiguous works. You must complete both tasks. For questions 21–25, choose from the list (A–H) the primary catalyst that led each speaker to embrace ambiguity in a recent production. For questions 26–30, choose from the list (A–H) the unexpected consequence each speaker observed during the run.",
        "multiExtract": true,
        "taskOneTitle": "Task One: Primary catalyst for embracing ambiguity in their recent production",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "An abrupt curtailment of scheduled workshop time forced creative omissions."
          },
          {
            "key": "B",
            "text": "A generous co-production grant required experimental casting choices."
          },
          {
            "key": "C",
            "text": "A glaring discrepancy emerged between archival witness testimonies."
          },
          {
            "key": "D",
            "text": "A persistent mistrust of polished melodramatic clichés in television drama."
          },
          {
            "key": "E",
            "text": "An explicit directive from a festival curator to avoid political commentary."
          },
          {
            "key": "F",
            "text": "An accidental acoustic flaw during rehearsal reshaped how lines were perceived."
          },
          {
            "key": "G",
            "text": "A firm refusal by the surviving family to authorise a neat biographical portrait."
          },
          {
            "key": "H",
            "text": "An early cast mutiny over a heavy-handed closing monologue."
          }
        ],
        "taskTwoTitle": "Task Two: Unexpected consequence observed during the run",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "Front-of-house staff began noting spontaneous debates continuing well after lights-out."
          },
          {
            "key": "B",
            "text": "Overseas translators requested substantial alterations to the published playtext."
          },
          {
            "key": "C",
            "text": "A local university incorporated the production into an undergraduate ethics syllabus."
          },
          {
            "key": "D",
            "text": "Major national newspapers issued contradictory interpretations on consecutive days."
          },
          {
            "key": "E",
            "text": "Former critics who had panned the opening returned quietly to revise their views."
          },
          {
            "key": "F",
            "text": "Ensemble actors began subtly shifting pauses nightly to test audience thresholds."
          },
          {
            "key": "G",
            "text": "School groups unexpectedly proved far more comfortable with uncertainty than adults."
          },
          {
            "key": "H",
            "text": "Patron complaints declined sharply once promotional blurbs dropped explanatory slogans."
          }
        ],
        "script": [
          {
            "extractGroup": "s1",
            "qId": "c2-t4-q21",
            "qIds": [
              "c2-t4-q21",
              "c2-t4-q26"
            ],
            "speaker": "Rebecca Aldridge",
            "voice": "female_uk",
            "text": "When I began adapting the 1947 harbour strike transcripts, I assumed I'd stitch together one crisp indictment of municipal negligence. Yet the moment we laid the dockers' diaries beside the magistrate's ledgers, the dates and motives refused to square—two earnest eyewitnesses genuinely remembered opposite sequences. Rather than airbrushing that contradiction out, we built the entire play around it. I expected hardened trade-union veterans in the stalls to erupt and A-level students to drift off politely. In truth, the veterans were curiously hushed, whereas the teenagers bombarded us with nuanced questions for forty minutes, far more at ease with unfinished truth than their teachers predicted."
          },
          {
            "extractGroup": "s2",
            "qId": "c2-t4-q22",
            "qIds": [
              "c2-t4-q22",
              "c2-t4-q27"
            ],
            "speaker": "Callum Mercer",
            "voice": "male_au",
            "text": "Look, everyone assumed I cut the heroine's redemption speech to appease a trendy festival panel, or because I secretly fancied a surrealist aesthetic. Neither could be further from the truth. What actually halted our conventional script was the estate's firm refusal to sign off on any dramatisation pretending to diagnose her final decade; they wouldn't endorse a tidy biopic, so we had no choice but to frame her life through half-remembered fragments. Funny enough, the fallout wasn't the box-office wobble we braced for. Within a fortnight, two veteran reviewers who had initially dismissed opening night as pretentious opacity quietly bought balcony tickets under their own names and issued sheepish second notices conceding the piece had lingered in their heads."
          },
          {
            "extractGroup": "s3",
            "qId": "c2-t4-q23",
            "qIds": [
              "c2-t4-q23",
              "c2-t4-q28"
            ],
            "speaker": "Nadia Okafor",
            "voice": "female_us",
            "text": "Originally we were promised a leisurely six-month residency to polish every transitional scene, with nineteen drafts scheduled before technical week. Then an insurance delay slashed our studio access down to a brutal three-week workshop, forcing us to excise four expository scenes overnight and trust the gaps between gestures. Everyone predicted frantic patching during previews. Instead, the austerity gave the evening a taut electricity—so much so that our ushers began keeping an informal notebook of strangers loitering on the marble steps arguing long past midnight, refusing to vacate the lobby even after the house lights had dimmed for lock-up."
          },
          {
            "extractGroup": "s4",
            "qId": "c2-t4-q24",
            "qIds": [
              "c2-t4-q24",
              "c2-t4-q29"
            ],
            "speaker": "Julian Ashworth",
            "voice": "male_uk",
            "text": "Our embrace of ambiguity stumbled in quite literally through the rafters. During week two of rehearsals, a buckled baffle panel trapped a dull echo whenever our lead whispered across the upstage corner, warping tender assurances into something faintly menacing. We meant to summon the engineers immediately, yet the playwright asked us to leave it alone because the warped resonance captured the character's double-dealing better than any speech. As for what took me aback later: we saw zero surge in angry emails, and none of the predicted school walkouts materialised. What really startled me was noticing our performers stop chasing fixed beats—they stopped treating the text as settled property and began varying the micro-pauses from evening to evening just to measure how far each audience would lean into silence."
          },
          {
            "extractGroup": "s5",
            "qId": "c2-t4-q25",
            "qIds": [
              "c2-t4-q25",
              "c2-t4-q30"
            ],
            "speaker": "Tessa Drummond",
            "voice": "female_au",
            "text": "I suppose after ten years directing brisk courtroom serials for streaming platforms—where every twitch of an eyebrow arrives with a musical sting telling you who lied—I simply grew allergic to feeding people certainty on a silver tray. My latest stage piece never announces who leaked the ledger. Honestly, I feared the silence in print reviews would sting most. Instead, Tuesday's broadsheet hailed the drama as a blistering attack on corporate greed, while Wednesday's rival edition praised its unexpectedly tender defence of a beleaguered whistleblower. Reading two diametrically opposed verdicts side by side, I realised the play had somehow held a mirror up to whoever bought a programme."
          }
        ],
        "questions": [
          {
            "id": "c2-t4-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "main_idea",
            "prompt": "Speaker 1 — Task 1: Catalyst for embracing ambiguity (harbour strike transcripts)",
            "answer": "C",
            "evidence": "the dates and motives refused to square—two earnest eyewitnesses genuinely remembered opposite sequences.",
            "whyWrong": "Dễ nhầm với G (gia đình từ chối cho phép), nhưng đây là hồ sơ đình công lịch sử 1947 có hai lời khai nhân chứng mâu thuẫn nhau.",
            "fixTip": "Tìm nguyên nhân cốt lõi khiến tác giả bỏ kế hoạch kể tuyến tính và giữ lại sự đối chọi dữ liệu trong hồ sơ.",
            "vocabTags": [
              "transcripts",
              "airbrushing",
              "indictment"
            ]
          },
          {
            "id": "c2-t4-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "negation",
            "prompt": "Speaker 2 — Task 1: Catalyst for embracing ambiguity (biographical estate)",
            "answer": "G",
            "evidence": "the estate's firm refusal to sign off on any dramatisation pretending to diagnose her final decade",
            "whyWrong": "Phương án E (chỉ thị từ ban tổ chức liên hoan) là bẫy bị Callum bác bỏ bằng 'Neither could be further from the truth'.",
            "fixTip": "Lọc bỏ những giả định bị phủ định ngay đầu bài nói để bám đúng nguyên nhân pháp lý từ gia đình người quá cố.",
            "vocabTags": [
              "tidy biopic",
              "sign off on",
              "neither could be further"
            ]
          },
          {
            "id": "c2-t4-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "detail_num",
            "prompt": "Speaker 3 — Task 1: Catalyst for embracing ambiguity (shortened workshop)",
            "answer": "A",
            "evidence": "an insurance delay slashed our studio access down to a brutal three-week workshop, forcing us to excise four expository scenes overnight",
            "whyWrong": "Đừng nhầm với B (tài trợ hào phóng): ban đầu hứa 6 tháng/19 bản nháp nhưng thực tế bị cắt còn 3 tuần nên buộc phải lược 4 cảnh.",
            "fixTip": "So sánh con số dự kiến (6 tháng) với con số thực tế bị rút ngắn (3 tuần) để chọn đúng phương án A.",
            "vocabTags": [
              "expository scenes",
              "excise",
              "slashed"
            ]
          },
          {
            "id": "c2-t4-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "paraphrase",
            "prompt": "Speaker 4 — Task 1: Catalyst for embracing ambiguity (rehearsal acoustics)",
            "answer": "F",
            "evidence": "a buckled baffle panel trapped a dull echo whenever our lead whispered across the upstage corner, warping tender assurances into something faintly menacing.",
            "whyWrong": "Không phải H (diễn viên phản đối kịch bản); sự mơ hồ đến tình cờ từ lỗi âm học ở tấm cách âm bị cong.",
            "fixTip": "Liên hệ cụm 'warped resonance' và 'buckled baffle panel' với cách diễn đạt lại 'accidental acoustic flaw' ở phương án F.",
            "vocabTags": [
              "baffle panel",
              "upstage corner",
              "double-dealing"
            ]
          },
          {
            "id": "c2-t4-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 1: Catalyst for embracing ambiguity (television background)",
            "answer": "D",
            "evidence": "I simply grew allergic to feeding people certainty on a silver tray.",
            "whyWrong": "Không phải E (yêu cầu liên hoan); Tessa tự rời xa khuôn mẫu phim truyền hình xử án đầy dấu hiệu dẫn dắt.",
            "fixTip": "Cụm ẩn dụ 'grew allergic to feeding people certainty' hàm ý sự ngán ngẩm các sáo mòn dễ đoán trên truyền hình.",
            "vocabTags": [
              "musical sting",
              "silver tray",
              "courtroom serials"
            ]
          },
          {
            "id": "c2-t4-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "distractor",
            "prompt": "Speaker 1 — Task 2: Unexpected consequence (teenage audience response)",
            "answer": "G",
            "evidence": "the teenagers bombarded us with nuanced questions for forty minutes, far more at ease with unfinished truth than their teachers predicted.",
            "whyWrong": "Phương án A dễ gây nhiễu vì nhắc đến phản ứng sau buổi diễn, nhưng điểm bất ngờ chính của Rebecca là học sinh lại thoải mái hơn dự đoán.",
            "fixTip": "Đối chiếu kỳ vọng sai ('A-level students to drift off') với kết quả ngược lại để chọn đúng G.",
            "vocabTags": [
              "nuanced questions",
              "unfinished truth",
              "drift off"
            ]
          },
          {
            "id": "c2-t4-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "paraphrase",
            "prompt": "Speaker 2 — Task 2: Unexpected consequence (returning critics)",
            "answer": "E",
            "evidence": "two veteran reviewers who had initially dismissed opening night as pretentious opacity quietly bought balcony tickets under their own names and issued sheepish second notices",
            "whyWrong": "Tránh nhầm với D (báo chí đưa nhận định trái ngược cùng lúc); ở đây là hai nhà phê bình cũ quay lại sửa ý kiến ban đầu.",
            "fixTip": "Nhận diện cách diễn đạt lại giữa 'issued sheepish second notices' và 'returned quietly to revise their views'.",
            "vocabTags": [
              "pretentious opacity",
              "second notices",
              "box-office wobble"
            ]
          },
          {
            "id": "c2-t4-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "main_idea",
            "prompt": "Speaker 3 — Task 2: Unexpected consequence (lobby debates)",
            "answer": "A",
            "evidence": "our ushers began keeping an informal notebook of strangers loitering on the marble steps arguing long past midnight, refusing to vacate the lobby even after the house lights had dimmed for lock-up.",
            "whyWrong": "Khác với G (nhóm học sinh), Nadia nhấn mạnh việc nhân viên soát vé ghi lại cảnh khán giả tranh luận sau giờ tắt đèn.",
            "fixTip": "Từ khóa 'ushers' = 'front-of-house staff' và 'house lights had dimmed for lock-up' = 'lights-out' khớp trực tiếp với A.",
            "vocabTags": [
              "ushers",
              "taut electricity",
              "lock-up"
            ]
          },
          {
            "id": "c2-t4-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "negation",
            "prompt": "Speaker 4 — Task 2: Unexpected consequence (performers' pacing)",
            "answer": "F",
            "evidence": "they stopped treating the text as settled property and began varying the micro-pauses from evening to evening just to measure how far each audience would lean into silence.",
            "whyWrong": "Không chọn H vì diễn giả chỉ nói không có làn sóng phàn nàn hay học sinh bỏ về ('zero surge in angry emails'); biến chuyển thật nằm ở cách diễn viên đổi nhịp lặng.",
            "fixTip": "Theo dõi phần sau cụm 'stopped treating... and began...' vì đó là hành vi mới xuất hiện trong quá trình công diễn.",
            "vocabTags": [
              "micro-pauses",
              "fixed beats",
              "settled property"
            ]
          },
          {
            "id": "c2-t4-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 2: Unexpected consequence (conflicting reviews)",
            "answer": "D",
            "evidence": "Tuesday's broadsheet hailed the drama as a blistering attack on corporate greed, while Wednesday's rival edition praised its unexpectedly tender defence of a beleaguered whistleblower.",
            "whyWrong": "Tránh nhầm với E (nhà phê bình quay lại sửa bài); ở đây là hai tờ báo khác nhau đăng hai cách hiểu trái ngược vào hai ngày liên tiếp.",
            "fixTip": "Tách biệt 'two consecutive broadsheets holding opposite verdicts' (D) với việc một người tự đính chính bài viết (E).",
            "vocabTags": [
              "broadsheet",
              "diametrically opposed",
              "whistleblower"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "c2-t5",
    "level": "C2",
    "index": 5,
    "free": false,
    "durationMin": 40,
    "title": "Bioethics of Cognitive Enhancement",
    "topic": "Ethics & Biotechnology",
    "parts": [
      {
        "num": 1,
        "type": "mcq",
        "title": "Part 1: Three Paired Extracts",
        "instructions": "You will hear three different extracts concerning the ethics of cognitive enhancement. For questions 1–6, choose the answer (A, B or C) which fits best according to what you hear. There are two questions for each extract.",
        "multiExtract": true,
        "script": [
          {
            "qId": "c2-t5-q1",
            "extractGroup": "e1",
            "speaker": "Dr. Beatrice Halstead-Kerr",
            "voice": "female_uk",
            "text": "When critics denounce memory-dampening beta-blockers as a shortcut to moral amnesia, they picture villains erasing guilt overnight. Yet in emergency wards, clinicians aren't erasing facts—they're blunting the physiological terror spike that locks trauma survivors inside intrusive flashbacks. That distinction matters enormously if we want sensible clinical ethics rather than lurid science-fiction panic."
          },
          {
            "qId": "c2-t5-q1",
            "extractGroup": "e1",
            "speaker": "Prof. Alistair McLeod",
            "voice": "male_uk",
            "text": "I accept you aren't deleting the factual archive. What troubles me is subtler: emotional sting often anchors personal reckoning, and trimming the distress off an unpleasant choice may quietly erode the courage it takes to change one's conduct."
          },
          {
            "qId": "c2-t5-q2",
            "extractGroup": "e1",
            "speaker": "Dr. Beatrice Halstead-Kerr",
            "voice": "female_uk",
            "text": "You're right to worry about recreational misuse among healthy executives chasing serenity before boardroom skirmishes. Still, the hospital trial I chaired enrolled acute collision victims—not ambitious bankers—and our ethics board deliberately excluded judicial witnesses so courtroom testimony would never be distorted by flattened affect."
          },
          {
            "qId": "c2-t5-q2",
            "extractGroup": "e1",
            "speaker": "Prof. Alistair McLeod",
            "voice": "male_uk",
            "text": "Excluding witnesses handles the legal symptom; it doesn't solve what happens once outpatient clinics start advertising the compound privately."
          },
          {
            "qId": "c2-t5-q3",
            "extractGroup": "e2",
            "speaker": "Hannah Lindqvist",
            "voice": "female_us",
            "text": "Let's be honest about aviation and trauma surgery: regulators love repeating that cognitive enhancers are strictly banned from routine duty rosters. Yet none of those statutes actually sprang from principled outrage against artificial focus; the aviation directive stopped short of outright moral condemnation and focused narrowly on unpredictable rebound fatigue once the dose wears off over long-haul corridors."
          },
          {
            "qId": "c2-t5-q3",
            "extractGroup": "e2",
            "speaker": "Dr. Simon Osei",
            "voice": "male_au",
            "text": "Which explains why policy language reads like risk engineering rather than philosophy—though that pragmatic tone leaves a gaping blind spot when shift lengths keep stretching."
          },
          {
            "qId": "c2-t5-q4",
            "extractGroup": "e2",
            "speaker": "Hannah Lindqvist",
            "voice": "female_us",
            "text": "Look at the European hospital survey published last autumn. Across eleven teaching trusts, four hundred and eighty clinicians answered the anonymous questionnaire, though ninety-two incomplete returns were discarded before weighting. Of the remaining three hundred and eighty-eight completed entries, one quarter admitted having used unprescribed stimulants during overnight rotations."
          },
          {
            "qId": "c2-t5-q4",
            "extractGroup": "e2",
            "speaker": "Dr. Simon Osei",
            "voice": "male_au",
            "text": "Ninety-seven doctors out of nearly four hundred—that's scarcely a fringe curiosity, yet hospital boards still pretend private willpower is keeping the wards safe."
          },
          {
            "qId": "c2-t5-q5",
            "extractGroup": "e3",
            "speaker": "Dr. Priya Natarajan",
            "voice": "female_uk",
            "text": "Everyone frets over pharmacological cheating in university examinations, as though buying a smart pill introduced unfairness into a pristine meritocracy. When I chair scholarship interviews, I already face applicants whose parents purchased four years of private tutoring, bespoke sleep coaching, and nutritionists. Singling out a sixty-pound bottle of capsules while politely nodding at forty-thousand-pound prep academies feels remarkably convenient."
          },
          {
            "qId": "c2-t5-q5",
            "extractGroup": "e3",
            "speaker": "Martin Kowal",
            "voice": "male_us",
            "text": "Are you defending unregulated pharmacology, or simply pointing out that our outrage arrives terribly late in the day?"
          },
          {
            "qId": "c2-t5-q6",
            "extractGroup": "e3",
            "speaker": "Dr. Priya Natarajan",
            "voice": "female_uk",
            "text": "Hardly defending it—I'm arguing that framing the pill as an alien contaminant lets affluent institutions wash their hands of the arms race they already subsidise. Unless admissions panels stop rewarding brute endurance under contrived time pressure, students will keep reaching for whatever chemical crutch closes the gap."
          },
          {
            "qId": "c2-t5-q6",
            "speaker": "Martin Kowal",
            "extractGroup": "e3",
            "voice": "male_us",
            "text": "So the capsule is as much a symptom of the assessment format as a threat to it."
          }
        ],
        "questions": [
          {
            "id": "c2-t5-q1",
            "num": 1,
            "type": "mcq",
            "extractTitle": "Extract One — A neuroethicist and a surgeon on voluntary memory dampening",
            "skill": "main_idea",
            "prompt": "What central distinction does Dr. Halstead-Kerr urge critics to respect regarding memory-dampening drugs?",
            "options": [
              "They remain affordable only for major trauma centres rather than suburban emergency clinics.",
              "They soften overwhelming bodily distress without erasing factual recollection of an event.",
              "They abolish intrusive flashbacks permanently so long as patients waive clinical ethics review."
            ],
            "answer": 1,
            "evidence": "clinicians aren't erasing facts—they're blunting the physiological terror spike that locks trauma survivors inside intrusive flashbacks.",
            "whyWrong": {
              "0": "Chi phí và loại bệnh viện ngoại ô không hề được bà đề cập.",
              "2": "Bà khẳng định không có chuyện xóa sạch hoàn toàn hay miễn trừ thẩm định đạo đức lâm sàng."
            },
            "fixTip": "Cặp đối lập 'aren't erasing facts—they're blunting...' gói gọn luận điểm phân biệt cốt lõi của bác sĩ.",
            "vocabTags": [
              "memory-dampening",
              "moral amnesia",
              "intrusive flashbacks"
            ]
          },
          {
            "id": "c2-t5-q2",
            "num": 2,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which group was deliberately barred from participating in the hospital trial Dr. Halstead-Kerr chaired?",
            "options": [
              "Senior clinicians working rotating night shifts inside the casualty department.",
              "Members of the public injured in severe road-traffic collisions.",
              "Witnesses connected to court cases whose emotional responses could affect legal evidence."
            ],
            "answer": 2,
            "evidence": "our ethics board deliberately excluded judicial witnesses so courtroom testimony would never be distorted by flattened affect.",
            "whyWrong": {
              "0": "Nhân viên y tế ca đêm không xuất hiện trong đoạn trích này (nội dung ca đêm nằm ở Đoạn 2).",
              "1": "Nạn nhân tai nạn cấp tính chính là nhóm ĐƯỢC tuyển vào thử nghiệm ('enrolled acute collision victims')."
            },
            "fixTip": "Tách rõ giữa 'enrolled' (nhóm được tuyển) và 'deliberately excluded' (nhóm bị loại) để tránh chọn ngược đáp án.",
            "vocabTags": [
              "judicial witnesses",
              "flattened affect",
              "acute collision"
            ]
          },
          {
            "id": "c2-t5-q3",
            "num": 3,
            "type": "mcq",
            "extractTitle": "Extract Two — Two policy advisers weighing workplace rules on nootropics",
            "skill": "negation",
            "prompt": "According to Hannah, what was NOT the primary motivation behind aviation restrictions on cognitive enhancers?",
            "options": [
              "Ethical disapproval of artificially heightened concentration.",
              "Concern over unpredictable exhaustion emerging after the medication wears off.",
              "Practical operational risk management during extended long-haul flights."
            ],
            "answer": 0,
            "evidence": "none of those statutes actually sprang from principled outrage against artificial focus",
            "whyWrong": {
              "1": "Lo ngại mệt mỏi dội ngược ('rebound fatigue') chính là lý do thực tế được luật nhắm tới.",
              "2": "Quản trị rủi ro vận hành đường dài là trọng tâm thật của chỉ thị hàng không, không phải điều bị phủ định."
            },
            "fixTip": "Gạch chân cụm 'none of those statutes actually sprang from...' để bắt đúng động cơ bị phủ nhận.",
            "vocabTags": [
              "rebound fatigue",
              "long-haul corridors",
              "principled outrage"
            ]
          },
          {
            "id": "c2-t5-q4",
            "num": 4,
            "type": "mcq",
            "skill": "detail_num",
            "prompt": "How many completed questionnaires formed the final basis for the one-quarter stimulant figure?",
            "options": [
              "Four hundred and eighty, since all hospital clinicians replied anonymously.",
              "Three hundred and eighty-eight, after ninety-two incomplete submissions were set aside.",
              "Ninety-seven, representing every respondent across all eleven teaching hospitals."
            ],
            "answer": 1,
            "evidence": "Of the remaining three hundred and eighty-eight completed entries, one quarter admitted having used unprescribed stimulants during overnight rotations.",
            "whyWrong": {
              "0": "480 là tổng số phiếu trả về ban đầu trước khi loại bỏ 92 phiếu chưa điền xong.",
              "2": "97 là số bác sĩ thừa nhận có dùng chất kích thích (1/4 của 388), không phải mẫu khảo sát đầy đủ."
            },
            "fixTip": "Theo dõi chặt các con số nối tiếp: tổng (480) − loại (92) = mẫu hợp lệ (388) → 25% (= 97 bác sĩ).",
            "vocabTags": [
              "unprescribed stimulants",
              "weighting",
              "overnight rotations"
            ]
          },
          {
            "id": "c2-t5-q5",
            "num": 5,
            "type": "mcq",
            "extractTitle": "Extract Three — An admissions tutor and an ethicist on academic equity",
            "skill": "inference",
            "prompt": "What does Dr. Natarajan imply about the condemnation of inexpensive focus pills in university admissions?",
            "options": [
              "It reveals a selective indignation that overlooks far costlier forms of academic advantage.",
              "It proves that traditional scholarship interviews have eliminated socioeconomic bias.",
              "It accurately protects lower-income applicants from being priced out of private coaching."
            ],
            "answer": 0,
            "evidence": "Singling out a sixty-pound bottle of capsules while politely nodding at forty-thousand-pound prep academies feels remarkably convenient.",
            "whyWrong": {
              "1": "Bà hoàn toàn mỉa mai quan niệm tuyển sinh là một 'pristine meritocracy' bình đẳng.",
              "2": "Thực tế thí sinh giàu vẫn tiếp cận học thêm 40.000 bảng; câu nói không mang nghĩa bảo vệ thí sinh thu nhập thấp."
            },
            "fixTip": "So sánh độ vênh giá tiền (60 bảng vs 40.000 bảng) và giọng mỉa mai 'feels remarkably convenient' để suy ra thái độ phê phán tiêu chuẩn kép.",
            "vocabTags": [
              "pristine meritocracy",
              "bespoke",
              "convenient"
            ]
          },
          {
            "id": "c2-t5-q6",
            "num": 6,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Dr. Natarajan mean by saying institutions 'wash their hands of the arms race they already subsidise'?",
            "options": [
              "Universities refuse to inspect medical prescriptions submitted by wealthy students.",
              "Admissions offices financially sponsor student research into safer cognitive drugs.",
              "Elite institutions evade responsibility for competitive pressures they actively sustain."
            ],
            "answer": 2,
            "evidence": "framing the pill as an alien contaminant lets affluent institutions wash their hands of the arms race they already subsidise.",
            "whyWrong": {
              "0": "Thành ngữ 'wash their hands of' mang nghĩa rũ bỏ trách nhiệm đạo đức chứ không nói chuyện kiểm tra đơn thuốc.",
              "1": "Từ 'subsidise' dùng theo nghĩa ẩn dụ duy trì cuộc đua áp lực thành tích, không phải tài trợ nghiên cứu dược phẩm."
            },
            "fixTip": "Kết hợp thành ngữ 'wash their hands of' (phủi tay/rũ bỏ trách nhiệm) và 'arms race' (cuộc chạy đua thành tích) để tìm cách diễn đạt tương đương.",
            "vocabTags": [
              "wash their hands of",
              "arms race",
              "chemical crutch"
            ]
          }
        ]
      },
      {
        "num": 2,
        "type": "gap",
        "title": "Part 2: Sentence Completion",
        "instructions": "You will hear a policy lecture by Dr. Henrik Solberg on regulating cognitive enhancement technologies. For questions 7–15, complete the sentences with a word or short phrase.",
        "formTitle": "Governing the Enhanced Mind: Regulatory Dilemmas in Neuro-intervention",
        "multiExtract": false,
        "script": [
          {
            "qId": "c2-t5-q7",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "Good afternoon. Discussions about regulating neural enhancement often cite an exploratory consultation drafted in 2016 or the European white paper circulated in 2023. Yet the real watershed occurred in 2019, when the Joint Clinical Oversight Commission enacted a temporary moratorium barring commercial clinics from marketing invasive implants to healthy volunteers."
          },
          {
            "qId": "c2-t5-q8",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "That moratorium leaned on a distinction ethicists have wrestled with for decades. Regulators remain broadly sympathetic toward therapeutic repair—restoring lost recall after a stroke, say, or dampening debilitating tremor—yet refuse to extend the same expedited approval to elective optimisation sought purely to edge ahead of rested peers."
          },
          {
            "qId": "c2-t5-q9",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "Even within pharmaceuticals, the grey zone proves remarkably porous. Media headlines obsess over clandestine online vendors pushing black-market synthesis from dubious overseas labs, yet hospital audits reveal that the dominant route for cognitive enhancers among professionals remains an off-label prescription written for an unrelated sleep or attention condition."
          },
          {
            "qId": "c2-t5-q10",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "And peer culture amplifies supply quietly. In a cross-border survey of surgical residents published this spring, sixty-two per cent insisted individual choice should govern enhancement, and nineteen per cent feared outright disciplinary penalties. More tellingly, fully 38 per cent reported feeling unspoken pressure from senior rotas to keep pace with pharmacologically boosted colleagues."
          },
          {
            "qId": "c2-t5-q11",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "Economists watching high-stakes professions recognise a classic structural distortion here. When hospitals or trading desks tacitly rely on wakefulness agents to absorb fourteen-hour shifts, they create a textbook moral hazard—the organisation harvests short-term productivity while offloading long-term neurological and sleep-debt risks onto individual staff."
          },
          {
            "qId": "c2-t5-q12",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "Scale that logic beyond hospital corridors and the central question turns political. While early bioethicists worried primarily about bodily purity, modern policy panels increasingly frame unequal access to neural tools as a matter of distributive justice, asking whether societies should subsidise baseline aids or restrict elective leaps that compound hereditary advantage."
          },
          {
            "qId": "c2-t5-q13",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "Crucially, coercion rarely arrives wearing a uniform. Nobody signs an employment contract mandating stimulant use on Monday morning. Instead, employers rely on what legal scholars call tacit coercion: once a critical fraction of applicants or junior analysts adopts an enhancer, abstaining looks indistinguishable from insufficient commitment."
          },
          {
            "qId": "c2-t5-q14",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "How, then, should consent procedures evolve for irreversible hardware or potent neuro-compounds? Retrospective audits catch harm too late, and opt-out registers assume balanced bargaining power that juniors seldom possess. My committee therefore urges a mandatory cooling-off period, during which prospective users meet an independent adviser unaffiliated with either their clinic or employer."
          },
          {
            "qId": "c2-t5-q15",
            "speaker": "Dr. Henrik Solberg",
            "voice": "male_uk",
            "text": "How long should that pause last? Some advocacy groups lobbied for a brief twenty-four-hour check-in, whereas cautious neurologists pressed for a full fourteen days. The draft statute now awaiting parliamentary reading settles on 72 hours between initial clinical briefing and final written consent for elective neuro-implant procedures."
          }
        ],
        "questions": [
          {
            "id": "c2-t5-q7",
            "num": 7,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "A landmark commission imposed a temporary moratorium on marketing invasive cognitive implants to healthy users in ______.",
            "hint": "Năm (4 chữ số)",
            "answer": "2019",
            "accept": [
              "2019",
              "twenty nineteen"
            ],
            "evidence": "Yet the real watershed occurred in 2019, when the Joint Clinical Oversight Commission enacted a temporary moratorium",
            "whyWrong": "Năm 2016 là bản tham vấn sơ bộ, còn 2023 là sách trắng châu Âu; mốc lệnh tạm dừng thực sự là năm 2019.",
            "fixTip": "Nghe cụm chuyển ý 'Yet the real watershed occurred in...' để xác định chính xác năm ban hành lệnh cấm tạm.",
            "vocabTags": [
              "moratorium",
              "invasive implants",
              "watershed"
            ]
          },
          {
            "id": "c2-t5-q8",
            "num": 8,
            "type": "gap",
            "skill": "negation",
            "prompt": "Unlike elective enhancement, ______ retains broad regulatory support because it aims to restore impaired functions.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "therapeutic repair",
            "accept": [
              "therapeutic repair"
            ],
            "evidence": "Regulators remain broadly sympathetic toward therapeutic repair—restoring lost recall after a stroke",
            "whyWrong": "Không chọn 'elective optimisation' vì đó là thứ bị cơ quan quản lý từ chối cấp phép nhanh.",
            "fixTip": "Phân biệt rõ 'broadly sympathetic toward...' (ủng hộ) với 'refuse to extend...' (từ chối).",
            "vocabTags": [
              "therapeutic repair",
              "expedited approval",
              "debilitating tremor"
            ]
          },
          {
            "id": "c2-t5-q9",
            "num": 9,
            "type": "gap",
            "skill": "distractor",
            "prompt": "Hospital audits indicate that professionals most frequently obtain cognitive enhancers via an ______ intended for another condition.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "off-label prescription",
            "accept": [
              "off-label prescription",
              "off label prescription"
            ],
            "evidence": "the dominant route for cognitive enhancers among professionals remains an off-label prescription written for an unrelated sleep or attention condition.",
            "whyWrong": "Cụm 'black-market synthesis' chỉ là trọng tâm giật gân của báo chí, không phải con đường phổ biến nhất trong báo cáo kiểm toán.",
            "fixTip": "Bám vào cấu trúc đối lập giữa truyền thông thổi phồng ('headlines obsess over...') và số liệu thực tế ('audits reveal...').",
            "vocabTags": [
              "off-label prescription",
              "black-market synthesis",
              "porous"
            ]
          },
          {
            "id": "c2-t5-q10",
            "num": 10,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Exactly ______ per cent of surveyed surgical residents reported feeling silent pressure to match enhanced peers.",
            "hint": "Số phần trăm (chỉ ghi số)",
            "answer": "38",
            "accept": [
              "38",
              "thirty-eight",
              "thirty eight"
            ],
            "evidence": "fully 38 per cent reported feeling unspoken pressure from senior rotas to keep pace with pharmacologically boosted colleagues.",
            "whyWrong": "62% là người ủng hộ quyền tự chọn cá nhân còn 19% lo bị kỷ luật; chỉ 38% chịu áp lực ngầm từ ca trực.",
            "fixTip": "Ghi nhanh ba tỉ lệ theo đúng ý nghĩa: 62% lựa chọn cá nhân, 19% sợ kỷ luật, 38% áp lực ngầm.",
            "vocabTags": [
              "unspoken pressure",
              "senior rotas",
              "keep pace"
            ]
          },
          {
            "id": "c2-t5-q11",
            "num": 11,
            "type": "gap",
            "skill": "paraphrase",
            "prompt": "When institutions profit from enhanced stamina while shifting health burdens onto staff, economists label this a ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "moral hazard",
            "accept": [
              "moral hazard"
            ],
            "evidence": "they create a textbook moral hazard—the organisation harvests short-term productivity while offloading long-term neurological and sleep-debt risks onto individual staff.",
            "whyWrong": "Cụm 'sleep-debt risks' chỉ là loại rủi ro bị đẩy sang nhân viên; thuật ngữ kinh tế mô tả hiện tượng đó là 'moral hazard'.",
            "fixTip": "Nghe dấu giải thích ngay sau 'a textbook...' vì diễn giả thường dùng mệnh đề dài phía sau để định nghĩa thuật ngữ.",
            "vocabTags": [
              "moral hazard",
              "wakefulness agents",
              "offloading"
            ]
          },
          {
            "id": "c2-t5-q12",
            "num": 12,
            "type": "gap",
            "skill": "main_idea",
            "prompt": "Contemporary policy panels increasingly treat unequal access to neuro-enhancers as a question of ______.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "distributive justice",
            "accept": [
              "distributive justice"
            ],
            "evidence": "modern policy panels increasingly frame unequal access to neural tools as a matter of distributive justice",
            "whyWrong": "Không ghi 'bodily purity' vì đó là mối bận tâm cũ của đạo đức sinh học giai đoạn đầu.",
            "fixTip": "Tìm cặp đối lập thời gian 'early bioethicists worried about X, modern policy panels frame... as Y' để lấy đúng Y.",
            "vocabTags": [
              "distributive justice",
              "hereditary advantage",
              "bodily purity"
            ]
          },
          {
            "id": "c2-t5-q13",
            "num": 13,
            "type": "gap",
            "skill": "inference",
            "prompt": "Legal scholars warn about ______, whereby declining an optional enhancer comes to look like lack of dedication.",
            "hint": "Cụm danh từ (2 từ)",
            "answer": "tacit coercion",
            "accept": [
              "tacit coercion"
            ],
            "evidence": "Instead, employers rely on what legal scholars call tacit coercion: once a critical fraction of applicants or junior analysts adopts an enhancer, abstaining looks indistinguishable from insufficient commitment.",
            "whyWrong": "Không ghi 'employment contract' vì diễn giả phủ định rằng chẳng ai ký hợp đồng ép buộc dùng thuốc kích thích.",
            "fixTip": "Nghe dấu hiệu trích dẫn học thuật 'what legal scholars call...' để chép chính xác thuật ngữ 2 từ.",
            "vocabTags": [
              "tacit coercion",
              "abstaining",
              "insufficient commitment"
            ]
          },
          {
            "id": "c2-t5-q14",
            "num": 14,
            "type": "gap",
            "skill": "distractor",
            "prompt": "To protect junior staff from pressure, the committee recommends an obligatory ______ involving an independent adviser.",
            "hint": "Cụm danh từ (3 từ)",
            "answer": "cooling-off period",
            "accept": [
              "cooling-off period",
              "cooling off period"
            ],
            "evidence": "My committee therefore urges a mandatory cooling-off period, during which prospective users meet an independent adviser",
            "whyWrong": "Các đề xuất 'retrospective audits' và 'opt-out registers' bị diễn giả gạt bỏ vì phản ứng muộn hoặc thiếu cân bằng quyền lực.",
            "fixTip": "Từ 'therefore urges' dẫn trực tiếp tới giải pháp chính thức của ủy ban sau khi loại trừ hai phương án yếu hơn.",
            "vocabTags": [
              "cooling-off period",
              "retrospective audits",
              "bargaining power"
            ]
          },
          {
            "id": "c2-t5-q15",
            "num": 15,
            "type": "gap",
            "skill": "detail_num",
            "prompt": "Pending legislation proposes a waiting gap of ______ hours between briefing and formal consent for elective implants.",
            "hint": "Số giờ (chỉ ghi số)",
            "answer": "72",
            "accept": [
              "72",
              "seventy-two",
              "seventy two"
            ],
            "evidence": "The draft statute now awaiting parliamentary reading settles on 72 hours between initial clinical briefing and final written consent",
            "whyWrong": "24 giờ là đề xuất quá ngắn của nhóm vận động còn 14 ngày là mức dài do các bác sĩ thần kinh thận trọng kiến nghị.",
            "fixTip": "Cẩn thận đổi đơn vị khi nghe 'fourteen days' vs '72 hours' và bám đúng cụm 'settles on...'.",
            "vocabTags": [
              "draft statute",
              "written consent",
              "parliamentary reading"
            ]
          }
        ]
      },
      {
        "num": 3,
        "type": "mcq",
        "title": "Part 3: Roundtable Discussion",
        "instructions": "You will hear a discussion hosted by Dr. Freya Lindstrom with bioethicist Prof. Kwame Mensah and clinical neuroscientist Dr. Rosalind Kemp on long-term consequences of cognitive enhancement. For questions 16–20, choose the answer (A, B, C or D) which fits best according to what you hear.",
        "multiExtract": false,
        "script": [
          {
            "qId": "c2-t5-q16",
            "speaker": "Dr. Freya Lindstrom",
            "voice": "female_us",
            "text": "Kwame, in your recent essay you warned that cognitive pharmacology risks 'shifting the baseline of ordinary imperfection'. Some listeners might wonder why we should defend tiredness or wandering attention if technology can smooth them away."
          },
          {
            "qId": "c2-t5-q16",
            "speaker": "Prof. Kwame Mensah",
            "voice": "male_uk",
            "text": "It isn't nostalgia for suffering or romanticising insomnia. The danger is diagnostic creep: once steady, pharmaceutical sharpness becomes the unspoken benchmark for competence, normal human variation—daydreaming, grief, slow deliberation—starts getting reclassified as a deficit requiring chemical correction. We quietly shrink the bandwidth of acceptable minds simply to serve faster quarterly cycles."
          },
          {
            "qId": "c2-t5-q17",
            "speaker": "Dr. Freya Lindstrom",
            "voice": "female_us",
            "text": "Rosalind, proponents insist that wakefulness agents have cleared safety tests for decades. Does longitudinal evidence genuinely give healthy users the all-clear?"
          },
          {
            "qId": "c2-t5-q17",
            "speaker": "Dr. Rosalind Kemp",
            "voice": "female_au",
            "text": "That claim drives me up the wall. Yes, we know a great deal about short-horizon dosing in narcolepsy patients under specialist monitoring. What we emphatically do NOT possess is reliable multi-decade data tracking healthy twenty-two-year-olds stacking stimulants against chronic sleep restriction. Treating acute clinical safety as blanket endorsement for lifelong career use is scientifically sloppy."
          },
          {
            "qId": "c2-t5-q18",
            "speaker": "Dr. Freya Lindstrom",
            "voice": "female_us",
            "text": "Kwame, a striking section of your paper traces how enhancement technologies born inside defence research migrate silently into corporate life. Are civilian workers really facing a similar dynamic?"
          },
          {
            "qId": "c2-t5-q18",
            "speaker": "Prof. Kwame Mensah",
            "voice": "male_uk",
            "text": "Think about how jet-lag fatigue protocols evolved. An emergency intervention meant to keep exhausted pilots airborne across hostile corridors seldom remains fenced inside emergencies. Once venture investors repackage the hardware or compound for consulting firms and logistics hubs, managers start benchmarking normal productivity against chemically stretched performance—without offering civilian staff the rigorous recovery leave militaries at least theoretically mandate."
          },
          {
            "qId": "c2-t5-q19",
            "speaker": "Dr. Freya Lindstrom",
            "voice": "female_us",
            "text": "Where do you two diverge most sharply? Both seem uneasy with corporate overuse, yet you clashed over personal autonomy before we went on air."
          },
          {
            "qId": "c2-t5-q19",
            "speaker": "Prof. Kwame Mensah",
            "voice": "male_uk",
            "text": "Because Rosalind trusts informed adults to weigh trade-offs once risk disclosures are candid. I remain far more sceptical: autonomy isn't exercised in a vacuum, and when rent, tuition, and precarious contracts lean over your shoulder, a 'free choice' to enhance can resemble a polite surcharge on staying employable."
          },
          {
            "qId": "c2-t5-q19",
            "speaker": "Dr. Rosalind Kemp",
            "voice": "female_au",
            "text": "And my counter-argument is that paternalistic bans infantilise citizens while merely pushing consumption underground into unregulated garages. I want frank evidence and protective labour caps, not legislators policing what adults swallow behind closed doors."
          },
          {
            "qId": "c2-t5-q20",
            "speaker": "Dr. Freya Lindstrom",
            "voice": "female_us",
            "text": "Let's finish on campus policy. Rosalind, vice-chancellors keep floating random urine testing or automatic expulsion for unprescribed focus drugs, while student unions demand open-book exams. Where do you actually land?"
          },
          {
            "qId": "c2-t5-q20",
            "speaker": "Dr. Rosalind Kemp",
            "voice": "female_au",
            "text": "Random screening degrades trust and catches poor sleepers alongside cheats, while sweeping expulsion destroys young careers over systemic stress. I'd steer universities towards redesigning timed high-stakes exams into iterative coursework and anonymous advisory clinics—removing the reward for forty-eight-hour cramming sprints rather than turning invigilators into toxicology officers."
          }
        ],
        "questions": [
          {
            "id": "c2-t5-q16",
            "num": 16,
            "type": "mcq",
            "skill": "paraphrase",
            "prompt": "What does Prof. Mensah mean by warning against 'shifting the baseline of ordinary imperfection'?",
            "options": [
              "Patients with severe insomnia will lose access to specialist sleep clinics.",
              "Doctors will start misdiagnosing pharmaceutical side effects as hereditary mood disorders.",
              "Everyday human fluctuations risk being treated as flaws needing medical correction.",
              "Quarterly corporate reviews will stop measuring intellectual endurance altogether."
            ],
            "answer": 2,
            "evidence": "normal human variation—daydreaming, grief, slow deliberation—starts getting reclassified as a deficit requiring chemical correction.",
            "whyWrong": {
              "0": "Ông không dự đoán bệnh nhân mất ngủ sẽ bị cắt quyền tiếp cận phòng khám.",
              "1": "Vấn đề không phải chẩn đoán nhầm tác dụng phụ thuốc thành rối loạn di truyền.",
              "3": "Ngược lại, ông lo tốc độ đánh giá hàng quý sẽ càng bóp nghẹt sự đa dạng tâm trí tự nhiên."
            },
            "fixTip": "Nghe chuỗi liệt kê ví dụ ('daydreaming, grief, slow deliberation') gắn với 'reclassified as a deficit' để hiểu đúng khái niệm 'diagnostic creep'.",
            "vocabTags": [
              "diagnostic creep",
              "deliberation",
              "bandwidth"
            ]
          },
          {
            "id": "c2-t5-q17",
            "num": 17,
            "type": "mcq",
            "skill": "negation",
            "prompt": "Which conclusion about long-term cognitive enhancer safety does Dr. Kemp flatly reject?",
            "options": [
              "That existing short-term patient trials guarantee safety for decades of healthy career use.",
              "That narcolepsy medication has been studied responsibly under clinical supervision.",
              "That combining stimulants with chronic sleep deprivation poses unquantified risks.",
              "That young graduates sometimes experiment with focus drugs during intense schedules."
            ],
            "answer": 0,
            "evidence": "What we emphatically do NOT possess is reliable multi-decade data tracking healthy twenty-two-year-olds stacking stimulants against chronic sleep restriction.",
            "whyWrong": {
              "1": "Bà thừa nhận y học hiểu rõ việc dùng ngắn hạn dưới sự giám sát cho bệnh nhân chứng ngủ rũ.",
              "2": "Chính việc thiếu dữ liệu về rủi ro kết hợp thiếu ngủ kéo dài là mối lo thật sự của bà.",
              "3": "Đây là thực trạng nền mà bà đưa ra để phản biện, không phải kết luận bà bác bỏ."
            },
            "fixTip": "Chú ý nhấn mạnh ngữ điệu 'emphatically do NOT possess' và tính từ 'scientifically sloppy' để bắt đúng nhận định bị phản bác.",
            "vocabTags": [
              "narcolepsy",
              "sleep restriction",
              "scientifically sloppy"
            ]
          },
          {
            "id": "c2-t5-q18",
            "num": 18,
            "type": "mcq",
            "skill": "inference",
            "prompt": "What does Prof. Mensah imply about civilian companies adopting military-style enhancement tools?",
            "options": [
              "They routinely compensate staff with longer sabbaticals than defence ministries provide.",
              "They restrict cognitive interventions strictly to sudden logistics crises.",
              "They cooperate directly with air-force ethicists before approving new consulting contracts.",
              "They borrow the performance benefits while omitting the structured recovery safeguards once expected."
            ],
            "answer": 3,
            "evidence": "without offering civilian staff the rigorous recovery leave militaries at least theoretically mandate.",
            "whyWrong": {
              "0": "Thực tế ngược lại: doanh nghiệp dân sự KHÔNG cung cấp chế độ nghỉ phục hồi tương xứng.",
              "1": "Ông chỉ rõ các biện pháp khẩn cấp hiếm khi dừng lại ở phạm vi tình huống khẩn cấp ('seldom remains fenced inside emergencies').",
              "2": "Không hề có sự hợp tác trực tiếp với chuyên gia đạo đức không quân trong hợp đồng tư vấn."
            },
            "fixTip": "Nghe vế giới từ 'without offering...' ở cuối câu vì đó thường là điểm châm biếm ngầm chứa đáp án suy luận.",
            "vocabTags": [
              "hostile corridors",
              "repackage",
              "recovery leave"
            ]
          },
          {
            "id": "c2-t5-q19",
            "num": 19,
            "type": "mcq",
            "skill": "main_idea",
            "prompt": "What lies at the heart of the disagreement between Prof. Mensah and Dr. Kemp regarding personal autonomy?",
            "options": [
              "Whether cognitive drugs should be patented by public universities or private corporations.",
              "Whether economic pressures undermine genuinely free consent enough to justify stronger restrictions.",
              "Whether doctors ought to keep patient prescription histories confidential from hospital boards.",
              "Whether younger researchers understand scientific journals well enough to decode safety warnings."
            ],
            "answer": 1,
            "evidence": "autonomy isn't exercised in a vacuum, and when rent, tuition, and precarious contracts lean over your shoulder, a 'free choice' to enhance can resemble a polite surcharge on staying employable.",
            "whyWrong": {
              "0": "Chuyện bằng sáng chế trường đại học không được đưa ra tranh luận ở đoạn này.",
              "2": "Họ tranh luận về quyền tự quyết dưới áp lực mưu sinh vs lệnh cấm mang tính gia trưởng, không phải hồ sơ mật bệnh viện.",
              "3": "Mức độ đọc hiểu tạp chí khoa học không phải trọng tâm bất đồng giữa hai khách mời."
            },
            "fixTip": "Tổng hợp cả hai lượt lời: Mensah lo áp lực kinh tế bóp méo 'free choice', còn Kemp lo lệnh cấm gia trưởng đẩy người dùng xuống thị trường ngầm.",
            "vocabTags": [
              "precarious contracts",
              "surcharge",
              "paternalistic bans"
            ]
          },
          {
            "id": "c2-t5-q20",
            "num": 20,
            "type": "mcq",
            "skill": "distractor",
            "prompt": "Which university response to unprescribed focus drugs does Dr. Kemp actually favour?",
            "options": [
              "Conducting unannounced urine screening prior to final-year examination weeks.",
              "Imposing automatic expulsion on any student caught buying unprescribed tablets.",
              "Replacing marathon timed exams with staged coursework alongside confidential advice clinics.",
              "Empowering examination invigilators to administer rapid roadside-style toxicology checks."
            ],
            "answer": 2,
            "evidence": "I'd steer universities towards redesigning timed high-stakes exams into iterative coursework and anonymous advisory clinics",
            "whyWrong": {
              "0": "Bà bác bỏ xét nghiệm ngẫu nhiên vì nó phá hỏng niềm tin và bắt nhầm người thiếu ngủ ('degrades trust').",
              "1": "Đuổi học tự động bị bà phê phán là hủy hoại sự nghiệp trẻ giữa áp lực mang tính hệ thống.",
              "3": "Bà mỉa mai ý tưởng biến giám thị phòng thi thành 'toxicology officers'."
            },
            "fixTip": "Phân biệt hai đề xuất của phó hiệu trưởng bị bác bỏ với câu đề xuất của chính Rosalind sau 'I'd steer universities towards...'.",
            "vocabTags": [
              "iterative coursework",
              "toxicology officers",
              "cramming sprints"
            ]
          }
        ]
      },
      {
        "num": 4,
        "type": "matching_dual",
        "title": "Part 4: Multiple Matching",
        "instructions": "You will hear five short extracts in which professionals discuss the bioethics of cognitive enhancement. You must complete both tasks. For questions 21–25, choose from the list (A–H) the main reservation each speaker holds about cognitive enhancement. For questions 26–30, choose from the list (A–H) the governance measure each speaker advocates.",
        "multiExtract": true,
        "taskOneTitle": "Task One: Main reservation each speaker holds about cognitive enhancement",
        "taskOneOptions": [
          {
            "key": "A",
            "text": "It masks exhausting institutional workloads instead of remedying their root causes."
          },
          {
            "key": "B",
            "text": "It obscures individual responsibility when enhanced performance results in errors."
          },
          {
            "key": "C",
            "text": "It risks triggering unpredictable personality shifts during adolescent development."
          },
          {
            "key": "D",
            "text": "It subtly narrows what employers tolerate as acceptable cognitive diversity."
          },
          {
            "key": "E",
            "text": "It accelerates brain-drain as talented researchers relocate to permissive jurisdictions."
          },
          {
            "key": "F",
            "text": "It hands private insurers an excuse to downgrade cover for non-enhanced clients."
          },
          {
            "key": "G",
            "text": "It diverts scarce public research grants away from degenerative illnesses."
          },
          {
            "key": "H",
            "text": "It relies on grossly inadequate follow-up tracking after initial market approval."
          }
        ],
        "taskTwoTitle": "Task Two: Governance measure each speaker advocates",
        "taskTwoOptions": [
          {
            "key": "A",
            "text": "Establishing a mandatory long-term post-market registry funded independently of manufacturers."
          },
          {
            "key": "B",
            "text": "Introducing progressive taxation on commercial enhancement clinics to subsidise mental-health care."
          },
          {
            "key": "C",
            "text": "Enforcing strict statutory caps on continuous duty hours across critical professions."
          },
          {
            "key": "D",
            "text": "Updating professional liability frameworks to account for unprescribed cognitive interventions."
          },
          {
            "key": "E",
            "text": "Outlawing workplace disclosure demands so employees retain medical privacy."
          },
          {
            "key": "F",
            "text": "Mandating ethics apprenticeships inside undergraduate biotechnology degree programmes."
          },
          {
            "key": "G",
            "text": "Rewriting recruitment criteria to evaluate collaborative judgment rather than raw speed."
          },
          {
            "key": "H",
            "text": "Harmonising cross-border customs inspections against unverified mail-order compounds."
          }
        ],
        "script": [
          {
            "extractGroup": "s1",
            "qId": "c2-t5-q21",
            "qIds": [
              "c2-t5-q21",
              "c2-t5-q26"
            ],
            "speaker": "Dr. Evelyn Marsh",
            "voice": "female_uk",
            "text": "People assume I fret chiefly about laboratory accidents or crooked online pharmacies. Honestly, those dangers are legible enough to police. What genuinely unsettles me isn't physical toxicity—it's cultural erasure. Every time a sleek neuro-ad praises 'frictionless output', offices subtly stop accommodating thoughtful slow readers or divergent lateral thinkers. Instead of banning pills outright, which rarely holds water, I want firms to overhaul how they hire—rewriting selection rubrics so committees prize sound collective judgement and reflective questioning over sheer processing velocity."
          },
          {
            "extractGroup": "s2",
            "qId": "c2-t5-q22",
            "qIds": [
              "c2-t5-q22",
              "c2-t5-q27"
            ],
            "speaker": "Dr. Rafael Dominguez",
            "voice": "male_us",
            "text": "As an occupational physician covering air-traffic hubs and trauma teams, I keep watching management celebrate pharmacological resilience while quietly deferring overdue staffing hires. That is the core hazard for me: smart drugs serve as sticky tape slapped across broken rotas, hiding chronic fatigue rather than curing it. Some colleagues call for taxing enhancement clinics to fund wellness apps. Rubbish—you don't offset sleep debt with mindfulness vouchers. The one reform worth defending is rigid, enforceable legislation capping consecutive duty hours in safety-critical roles so exhaustion stops looking inevitable."
          },
          {
            "extractGroup": "s3",
            "qId": "c2-t5-q23",
            "qIds": [
              "c2-t5-q23",
              "c2-t5-q28"
            ],
            "speaker": "Karen Gallagher",
            "voice": "female_au",
            "text": "When I advise actuarial teams, everyone assumes my clients fear fraudulent exam scores. The far nastier ledger issue sits in underwriting corridors: once commercial memory aids gain prestige, I can easily picture underwriters treating unenhanced policyholders as avoidable liability risks and quietly nudging their premiums upwards. At the same time, forcing applicants to declare private medication history would be disastrous—I strongly oppose any workplace or insurer checklist probing employees' brain chemistry. Legislation must expressly bar disclosure demands so citizens can refuse enhancement without inviting scrutiny."
          },
          {
            "extractGroup": "s4",
            "qId": "c2-t5-q24",
            "qIds": [
              "c2-t5-q24",
              "c2-t5-q29"
            ],
            "speaker": "Prof. Gareth O'Neill",
            "voice": "male_uk",
            "text": "My objection is embarrassingly mundane compared to philosophical angst over human nature. Under current fast-track schemes, firms run an eighteen-month pilot and claim triumph, even though neural trade-offs rarely surface before year four or five. Calling that sufficient post-approval surveillance is reckless. I'm less exercised about twenty-year patent extensions than about missing longitudinal evidence—which is why I keep lobbying parliament for a compulsory five-year post-market registry overseen by an independent body receiving zero cash from device makers."
          },
          {
            "extractGroup": "s5",
            "qId": "c2-t5-q25",
            "qIds": [
              "c2-t5-q25",
              "c2-t5-q30"
            ],
            "speaker": "Dr. Amara Patel",
            "voice": "female_us",
            "text": "In malpractice litigation, we're walking straight into a fog nobody drafted rules for. Suppose an enhanced surgeon suffers unexpected tremor rebound mid-operation, or a junior analyst relying on an unapproved compound misreads a merger covenant. Who carries the legal can—the exhausted individual, the prescriber, or the partner who winked at the practice? Before blaming frontline workers, bar associations and regulators need to redraft civil liability codes explicitly addressing off-script cognitive aids so accountability can't slip between blurred desks."
          }
        ],
        "questions": [
          {
            "id": "c2-t5-q21",
            "num": 21,
            "type": "matching",
            "task": 1,
            "speakerIdx": 1,
            "skill": "negation",
            "prompt": "Speaker 1 — Task 1: Main reservation (diversity in the workplace)",
            "answer": "D",
            "evidence": "What genuinely unsettles me isn't physical toxicity—it's cultural erasure. Every time a sleek neuro-ad praises 'frictionless output', offices subtly stop accommodating thoughtful slow readers or divergent lateral thinkers.",
            "whyWrong": "Đừng chọn C hoặc G: Evelyn bác bỏ lo lắng độc tính hay tai nạn phòng lab để tập trung vào việc thu hẹp đa dạng tư duy ở công sở.",
            "fixTip": "Nghe cấu trúc 'isn't X—it's Y' để định vị đúng điều bà thật sự bận tâm (D).",
            "vocabTags": [
              "cultural erasure",
              "frictionless output",
              "lateral thinkers"
            ]
          },
          {
            "id": "c2-t5-q22",
            "num": 22,
            "type": "matching",
            "task": 1,
            "speakerIdx": 2,
            "skill": "main_idea",
            "prompt": "Speaker 2 — Task 1: Main reservation (broken staffing rotas)",
            "answer": "A",
            "evidence": "smart drugs serve as sticky tape slapped across broken rotas, hiding chronic fatigue rather than curing it.",
            "whyWrong": "Phương án B (trách nhiệm pháp lý) thuộc về người nói 5; Rafael nhấn mạnh thuốc che lấp lịch làm việc kiệt sức thay vì tuyển thêm nhân lực.",
            "fixTip": "Ẩn dụ 'sticky tape slapped across broken rotas' tương ứng chính xác với ý che giấu tải công việc kiệt quệ trong A.",
            "vocabTags": [
              "sticky tape",
              "broken rotas",
              "chronic fatigue"
            ]
          },
          {
            "id": "c2-t5-q23",
            "num": 23,
            "type": "matching",
            "task": 1,
            "speakerIdx": 3,
            "skill": "inference",
            "prompt": "Speaker 3 — Task 1: Main reservation (insurance premiums)",
            "answer": "F",
            "evidence": "I can easily picture underwriters treating unenhanced policyholders as avoidable liability risks and quietly nudging their premiums upwards.",
            "whyWrong": "Tránh bẫy 'exam scores'; mối lo thực tế của Karen nằm ở ngành bảo hiểm tính phí cao hơn hoặc hạ quyền lợi cho người không dùng công cụ tăng cường.",
            "fixTip": "Nhận diện từ chuyên ngành bảo hiểm ('underwriters', 'policyholders', 'premiums') để khớp ngay với phương án F.",
            "vocabTags": [
              "underwriters",
              "policyholders",
              "liability risks"
            ]
          },
          {
            "id": "c2-t5-q24",
            "num": 24,
            "type": "matching",
            "task": 1,
            "speakerIdx": 4,
            "skill": "detail_num",
            "prompt": "Speaker 4 — Task 1: Main reservation (short clinical pilots)",
            "answer": "H",
            "evidence": "firms run an eighteen-month pilot and claim triumph, even though neural trade-offs rarely surface before year four or five. Calling that sufficient post-approval surveillance is reckless.",
            "whyWrong": "Không nhầm với G (phân bổ vốn nghiên cứu); Gareth chỉ trích việc theo dõi sau cấp phép quá ngắn (18 tháng so với mốc 4–5 năm).",
            "fixTip": "Chú ý khoảng vênh con số 'eighteen-month pilot' vs 'year four or five' để xác nhận đáp án H.",
            "vocabTags": [
              "post-approval surveillance",
              "neural trade-offs",
              "pilot"
            ]
          },
          {
            "id": "c2-t5-q25",
            "num": 25,
            "type": "matching",
            "task": 1,
            "speakerIdx": 5,
            "skill": "paraphrase",
            "prompt": "Speaker 5 — Task 1: Main reservation (blurred malpractice accountability)",
            "answer": "B",
            "evidence": "Who carries the legal can—the exhausted individual, the prescriber, or the partner who winked at the practice?",
            "whyWrong": "Phương án F (bảo hiểm) không phải trọng tâm ở đây; Amara nêu vụ sai sót phẫu thuật/sáp nhập để chất vấn trách nhiệm khi có lỗi.",
            "fixTip": "Thành ngữ 'carries the legal can' diễn đạt lại chính xác ý 'individual responsibility when enhanced performance results in errors' (B).",
            "vocabTags": [
              "carries the legal can",
              "tremor rebound",
              "malpractice"
            ]
          },
          {
            "id": "c2-t5-q26",
            "num": 26,
            "type": "matching",
            "task": 2,
            "speakerIdx": 1,
            "skill": "paraphrase",
            "prompt": "Speaker 1 — Task 2: Governance measure (selection rubrics)",
            "answer": "G",
            "evidence": "rewriting selection rubrics so committees prize sound collective judgement and reflective questioning over sheer processing velocity.",
            "whyWrong": "Không chọn E (quyền riêng tư y tế) hay F (đào tạo đạo đức đại học); Evelyn muốn đổi tiêu chí tuyển dụng doanh nghiệp.",
            "fixTip": "Ghép cụm đồng nghĩa 'selection rubrics' = 'recruitment criteria' và 'sheer processing velocity' = 'raw speed'.",
            "vocabTags": [
              "selection rubrics",
              "processing velocity",
              "collective judgement"
            ]
          },
          {
            "id": "c2-t5-q27",
            "num": 27,
            "type": "matching",
            "task": 2,
            "speakerIdx": 2,
            "skill": "distractor",
            "prompt": "Speaker 2 — Task 2: Governance measure (duty-hour legislation)",
            "answer": "C",
            "evidence": "The one reform worth defending is rigid, enforceable legislation capping consecutive duty hours in safety-critical roles",
            "whyWrong": "Phương án B (đánh thuế phòng khám tăng cường) bị Rafael bác bỏ thẳng thừng bằng chữ 'Rubbish'.",
            "fixTip": "Bám theo câu chốt 'The one reform worth defending is...' để né bẫy ý kiến của đồng nghiệp được nêu ngay trước đó.",
            "vocabTags": [
              "consecutive duty hours",
              "safety-critical",
              "wellness vouchers"
            ]
          },
          {
            "id": "c2-t5-q28",
            "num": 28,
            "type": "matching",
            "task": 2,
            "speakerIdx": 3,
            "skill": "negation",
            "prompt": "Speaker 3 — Task 2: Governance measure (medical privacy protections)",
            "answer": "E",
            "evidence": "Legislation must expressly bar disclosure demands so citizens can refuse enhancement without inviting scrutiny.",
            "whyWrong": "Tránh nhầm với D (trách nhiệm dân sự); Karen kiên quyết phản đối checklist công sở hỏi tiền sử thuốc và đòi luật cấm yêu cầu tiết lộ.",
            "fixTip": "Cụm 'expressly bar disclosure demands' khớp trực tiếp với phương án E về bảo vệ quyền riêng tư y tế.",
            "vocabTags": [
              "disclosure demands",
              "scrutiny",
              "brain chemistry"
            ]
          },
          {
            "id": "c2-t5-q29",
            "num": 29,
            "type": "matching",
            "task": 2,
            "speakerIdx": 4,
            "skill": "main_idea",
            "prompt": "Speaker 4 — Task 2: Governance measure (independent post-market registry)",
            "answer": "A",
            "evidence": "a compulsory five-year post-market registry overseen by an independent body receiving zero cash from device makers.",
            "whyWrong": "Đừng chọn H (kiểm soát hải quan); ông vận động xây dựng sổ đăng ký theo dõi hậu thị trường bắt buộc 5 năm do cơ quan độc lập quản lý.",
            "fixTip": "Cụm 'zero cash from device makers' diễn đạt lại chính xác cụm 'funded independently of manufacturers' trong A.",
            "vocabTags": [
              "post-market registry",
              "independent body",
              "device makers"
            ]
          },
          {
            "id": "c2-t5-q30",
            "num": 30,
            "type": "matching",
            "task": 2,
            "speakerIdx": 5,
            "skill": "inference",
            "prompt": "Speaker 5 — Task 2: Governance measure (civil liability codes)",
            "answer": "D",
            "evidence": "bar associations and regulators need to redraft civil liability codes explicitly addressing off-script cognitive aids so accountability can't slip between blurred desks.",
            "whyWrong": "Không nhầm với C (giới hạn giờ làm) hay A (sổ đăng ký thuốc); giải pháp của luật sư Amara là sửa đổi khung trách nhiệm pháp lý dân sự.",
            "fixTip": "Bám cụm 'redraft civil liability codes' để khớp ngay với 'updating professional liability frameworks' ở D.",
            "vocabTags": [
              "civil liability codes",
              "off-script",
              "blurred desks"
            ]
          }
        ]
      }
    ]
  }
];
})();

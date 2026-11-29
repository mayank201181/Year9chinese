// Audited MCQ bank for Year 9 Mandarin Chinese — School Subjects & Facilities (学校科目与设施)
// 6 papers × 20 MCQs = 120 MCQs. Simplified Chinese with tone-marked Pinyin throughout.
import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "school-subjects-facilities-m1",
    title: "MCQ Paper 1 — Subjects, Measure Words & Timetables",
    questions: [
      {
        id: "school-subjects-facilities-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-subjects-opinions",
        question: "Which measure word correctly completes **九年级我们学习十___科目** (In Year 9 we study ten subjects)?",
        options: ["门 (mén)", "节 (jié)", "只 (zhī)", "条 (tiáo)"],
        answerIndex: 0,
        hints: [
          "Are we counting whole subjects across the curriculum, or single periods on a daily timetable?",
          "Whole subjects/courses take the 'doorway' classifier.",
        ],
        explanation:
          "Whole school subjects and courses take **门 (mén)**: **十门科目** (*ten subjects*). **节 (jié)** is for individual timetable periods (**六节课**), while **只** is used for many animals and **条** for long, thin things.",
      },
      {
        id: "school-subjects-facilities-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-subjects-opinions",
        question: "What are the three Science subjects **生物 (shēngwù)**, **化学 (huàxué)**, and **物理 (wùlǐ)** in that exact order?",
        options: [
          "Physics, Biology, Chemistry",
          "Chemistry, Physics, Biology",
          "Biology, Chemistry, Physics",
          "Geography, Chemistry, Biology",
        ],
        answerIndex: 2,
        hints: [
          "生 (shēng) means life/living — which science studies living things?",
          "化 (huà) means chemical change/transformation; 物理 studies physical laws.",
        ],
        explanation:
          "**生物 (shēngwù)** = **Biology**, **化学 (huàxué)** = **Chemistry**, and **物理 (wùlǐ)** = **Physics**.",
      },
      {
        id: "school-subjects-facilities-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-subjects-opinions",
        question: "Which Pinyin reading of **音乐** (Music) is completely accurate?",
        options: ["yīnlè", "yīnyuè", "yīnyào", "yíngyuè"],
        answerIndex: 1,
        hints: [
          "Watch the polyphone 乐: it is pronounced lè in 快乐 (happy), NOT in Music!",
          "In Music, 乐 is read with a y- initial and 4th tone.",
        ],
        explanation:
          "In **音乐 (Music)**, the character **乐** is read **yuè** (4th tone), giving **yīnyuè**. Saying *yīnlè* is a classic pronunciation error.",
      },
      {
        id: "school-subjects-facilities-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-subjects-opinions",
        question: "What school subject is **戏剧 (xìjù)**?",
        options: ["Geography", "Art & Design", "History", "Drama"],
        answerIndex: 3,
        hints: [
          "Students perform plays (表演话剧) in this subject.",
          "Geography is 地理, History is 历史, and Art is 艺术.",
        ],
        explanation:
          "**戏剧 (xìjù)** means **Drama / Theatre**. Geography is **地理**, Art is **艺术**, and History is **历史**.",
      },
      {
        id: "school-subjects-facilities-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-timetable",
        question: "Which measure word correctly completes **我们每天有六___课** (We have six lessons every day)?",
        options: ["节 (jié)", "门 (mén)", "个 (gè)", "张 (zhāng)"],
        answerIndex: 0,
        hints: [
          "Here we are counting individual lesson slots on a daily timetable.",
          "Think of a bamboo joint slicing the day into periods.",
        ],
        explanation:
          "Individual timetable periods take **节 (jié)**: **每天有六节课** (*six lessons every day*). **门** is used for whole subjects (**十门科目**).",
      },
      {
        id: "school-subjects-facilities-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Which sentence follows accurate Mandarin word order for *\"We have classes from 8:00 a.m. to 3:30 p.m.\"*?",
        options: [
          "我们上课从上午八点到下午三点半。",
          "我们上午八点上课到下午三点半从。",
          "我们从上午八点到下午三点半上课。",
          "从我们上午八点到下午三点半上课。",
        ],
        answerIndex: 2,
        hints: [
          "Treat 从……到…… as a Time phrase in STPVO word order.",
          "Place the entire 从上午八点到下午三点半 block BEFORE 上课.",
        ],
        explanation:
          "In Mandarin STPVO, **从上午八点到下午三点半** (Time) stands before the verb **上课**: **我们从上午八点到下午三点半上课**.",
      },
      {
        id: "school-subjects-facilities-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "What does **午饭时间从十二点半到一点半** tell us?",
        options: [
          "School finishes from 12:30 to 1:30 every day.",
          "Morning break runs from 10:15 to 10:45 daily.",
          "Homework takes from 12:30 to 1:30 each afternoon.",
          "Lunchtime runs from 12:30 to 1:30.",
        ],
        answerIndex: 3,
        hints: [
          "午饭时间 (wǔfàn shíjiān) literally means 'lunch time'.",
          "十二点半 = 12:30; 一点半 = 1:30.",
        ],
        explanation:
          "**午饭时间** = lunchtime, **从十二点半到一点半** = from 12:30 to 1:30 — so **午饭时间从十二点半到一点半** means *Lunchtime runs from 12:30 to 1:30*.",
      },
      {
        id: "school-subjects-facilities-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "How do you say *\"two afternoon lessons\"* accurately in Simplified Mandarin?",
        options: [
          "下午二节课 (xiàwǔ èr jié kè)",
          "下午两节课 (xiàwǔ liǎng jié kè)",
          "下午两门课 (xiàwǔ liǎng mén kè)",
          "下午二门课 (xiàwǔ èr mén kè)",
        ],
        answerIndex: 1,
        hints: [
          "Check BOTH rules: 2 before a measure word must be 两, and timetable lessons take 节.",
          "Eliminate anything using 二 or 门.",
        ],
        explanation:
          "Standalone 2 before a measure word is **两**, and single timetable lessons take **节**: **下午两节课 (xiàwǔ liǎng jié kè)**.",
      },
      {
        id: "school-subjects-facilities-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Which verb correctly completes **下午三点半___以后，我去参加课外活动** (After school finishes at 3:30 p.m., I join CCAs)?",
        options: ["放学 (fàngxué)", "上学 (shàngxué)", "上课 (shàngkè)", "选修 (xuǎnxiū)"],
        answerIndex: 0,
        hints: [
          "We need the verb for finishing the whole school day (at 3:30 p.m.).",
          "上学 means going to school; 上课 means starting a lesson.",
        ],
        explanation:
          "**放学 (fàngxué)** means *to finish school for the day*, so **下午三点半放学以后** means *after school finishes at 3:30 p.m.*",
      },
      {
        id: "school-subjects-facilities-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-subjects-opinions",
        question: "Which sentence accurately translates *\"I think Geography is very interesting, and Computing is very useful\"*?",
        options: [
          "我觉得历史很有趣，电脑很无聊。",
          "我觉得地理是很趣，电脑是有用。",
          "我觉得物理很容易，音乐很有用。",
          "我觉得地理很有趣，电脑很有用。",
        ],
        answerIndex: 3,
        hints: [
          "Check the subject nouns: Geography = 地理 (dìlǐ), Computing = 电脑 (diànnǎo).",
          "Check adjectives: interesting = 有趣 (yǒuqù), useful = 有用 (yǒuyòng), and NO 是 before adjectives!",
        ],
        explanation:
          "**我觉得地理很有趣，电脑很有用** accurately pairs **地理** (Geography) with **很有趣** and **电脑** (Computing) with **很有用**, without inserting **是**.",
      },
      {
        id: "school-subjects-facilities-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "What is the key difference between **食堂 (shítáng)** and **礼堂 (lǐtáng)**?",
        options: [
          "食堂 is the science lab; 礼堂 is the computer room.",
          "食堂 is the library; 礼堂 is the sports hall.",
          "食堂 is the canteen; 礼堂 is the assembly hall.",
          "食堂 is the art studio; 礼堂 is the music room.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the first character of each word: 食 (shí) relates to food; 礼 (lǐ) relates to ceremony.",
          "You eat lunch in 食堂 and attend Monday assembly in 礼堂.",
        ],
        explanation:
          "**食堂 (shítáng)** (with **食** = food) is the **canteen / dining hall**, whereas **礼堂 (lǐtáng)** (with **礼** = ceremony) is the **assembly hall / auditorium**.",
      },
      {
        id: "school-subjects-facilities-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Which sentence puts the campus facility in the right **STPVO** position for *\"We do experiments in the science lab\"*?",
        options: [
          "我们做实验在科学实验室。",
          "我们在科学实验室做实验。",
          "在科学实验室做实验我们。",
          "我们科学实验室在做实验。",
        ],
        answerIndex: 1,
        hints: [
          "STPVO requires 在 + Facility to sit directly BEFORE the verb (做实验).",
          "Subject (我们) → Place (在科学实验室) → Verb+Object (做实验).",
        ],
        explanation:
          "Following STPVO, **在科学实验室** stands right before **做实验**: **我们在科学实验室做实验**.",
      },
      {
        id: "school-subjects-facilities-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Which sentence correctly uses **比 (bǐ)** without the forbidden **很** trap?",
        options: [
          "我觉得数学比历史难一点儿。",
          "我觉得数学比历史很难一点儿。",
          "我觉得数学比历史非常难。",
          "我觉得数学很比历史难。",
        ],
        answerIndex: 0,
        hints: [
          "NEVER place 很 or 非常 before the adjective in a 比 sentence!",
          "To soften the comparison ('a little harder'), place 一点儿 AFTER the adjective.",
        ],
        explanation:
          "**我觉得数学比历史难一点儿** follows **A 比 B + Adj + 一点儿** cleanly with zero **很** or **非常**.",
      },
      {
        id: "school-subjects-facilities-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "Choose the sentence that uses the right **de** particle for *\"Our Chinese teacher teaches very well\"*:",
        options: [
          "我们的中文老师教的很好。",
          "我们的中文老师教地很好。",
          "我们的中文老师教得很好。",
          "我们的中文老师很好得教。",
        ],
        answerIndex: 2,
        hints: [
          "Which particle sits directly AFTER a verb (教) to evaluate HOW the action is performed?",
          "的 links nouns, 地 precedes verbs, and 得 follows verbs!",
        ],
        explanation:
          "Evaluating a verb requires the degree complement **得 (de)** directly after **教**: **我们的中文老师教得很好 (jiāo de hěn hǎo)**.",
      },
      {
        id: "school-subjects-facilities-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "Compare the tone of **教** in **教室 (classroom)** vs **教中文 (teach Chinese)**. Which Pinyin pair is accurate?",
        options: [
          "jiāoshì (1st) · jiào Zhōngwén (4th)",
          "jiāoshì (1st) · jiāo Zhōngwén (1st)",
          "jiàoshì (4th) · jiào Zhōngwén (4th)",
          "jiàoshì (4th) · jiāo Zhōngwén (1st)",
        ],
        answerIndex: 3,
        hints: [
          "教 is a famous polyphone: as a standalone action verb ('to teach'), it is 1st tone.",
          "Inside compounds like 教室 (classroom) and 教育 (education), it is 4th tone.",
        ],
        explanation:
          "**教室 (classroom)** is read 4th tone **jiàoshì**, whereas the verb **教 (to teach)** in **教中文** is read 1st tone **jiāo Zhōngwén**.",
      },
      {
        id: "school-subjects-facilities-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-subjects-opinions",
        question: "Which question accurately asks a classmate *\"Which subject do you like best?\"* using the dedicated subject measure word?",
        options: [
          "你最喜欢哪节课？ (Nǐ zuì xǐhuan nǎ jié kè?)",
          "你最喜欢哪门课？ (Nǐ zuì xǐhuan nǎ mén kè?)",
          "你最喜欢哪个科目课？ (Nǐ zuì xǐhuan nǎ ge kēmù kè?)",
          "你最喜欢什么节科目？ (Nǐ zuì xǐhuan shénme jié kēmù?)",
        ],
        answerIndex: 1,
        hints: [
          "Are we asking about one period on today's schedule, or a whole school subject?",
          "Pair 哪 (which) directly with the whole-subject classifier 门 (mén).",
        ],
        explanation:
          "**你最喜欢哪门课？ (Nǐ zuì xǐhuan nǎ mén kè?)** pairs **哪** with the subject classifier **门 (mén)**. A common student trap is using **哪节课**, which asks about a specific timetable slot (such as Period 3) rather than a whole discipline.",
      },
      {
        id: "school-subjects-facilities-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "How do you say *\"2:00 p.m.\"* accurately in Simplified Mandarin?",
        options: [
          "下午两点 (xiàwǔ liǎng diǎn)",
          "下午二点 (xiàwǔ èr diǎn)",
          "下午两小时 (xiàwǔ liǎng xiǎoshí)",
          "下午二刻 (xiàwǔ èr kè)",
        ],
        answerIndex: 0,
        hints: [
          "Check the number 2 directly before the o'clock word 点 (diǎn).",
          "Does 点 take 二 or 两 for 2 o'clock?",
        ],
        explanation:
          "2 o'clock is always **两点 (liǎng diǎn)**, giving **下午两点 (xiàwǔ liǎng diǎn)**. Saying **下午二点** is a classic English-learner error because standalone 2 before **点** always uses **两**, while **两小时** expresses a duration of two hours rather than clock time.",
      },
      {
        id: "school-subjects-facilities-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Period 2 ends at 10:15 a.m., and students leave the room for morning break before Period 3 begins. Which verb describes finishing this single lesson?",
        options: [
          "放学 (fàngxué)",
          "上学 (shàngxué)",
          "上课 (shàngkè)",
          "下课 (xiàkè)",
        ],
        answerIndex: 3,
        hints: [
          "Is the whole school day finished at 10:15 a.m., or only one individual class period?",
          "Match 课 (lesson) with 下 (finish/dismiss).",
        ],
        explanation:
          "**下课 (xiàkè)** means *to finish an individual class period*. Many students mistakenly pick **放学 (fàngxué)**, which only applies when the entire school day ends (e.g. at 3:30 p.m.).",
      },
      {
        id: "school-subjects-facilities-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-subjects-opinions",
        question: "Which sentence accurately translates *\"I think Design is very practical, and French is also very important\"* without the English *is* trap?",
        options: [
          "我觉得设计是很实用，法文也是很重要。",
          "我觉得设计很实用，法文也很重要。",
          "我觉得艺术很实用，西班牙文也很重要。",
          "我觉得设计实用很，法文重要也很。",
        ],
        answerIndex: 1,
        hints: [
          "Check the subject nouns: Design = 设计 (shèjì), French = 法文 (Fǎwén).",
          "Remember that Mandarin NEVER puts 是 before an adjective like 实用 or 重要!",
        ],
        explanation:
          "**我觉得设计很实用，法文也很重要** matches **设计** (Design) and **法文** (French) with **很实用** and **很重要**. The classic student trap is translating English *is* literally with **是** (*设计是很实用*), which is ungrammatical before adjectives.",
      },
      {
        id: "school-subjects-facilities-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-timetable",
        question: "What clock time does **差一刻四点 (chà yí kè sì diǎn)** refer to?",
        options: [
          "4:15 (a quarter past four)",
          "3:15 (a quarter past three)",
          "3:45 (a quarter to four)",
          "4:45 (a quarter to five)",
        ],
        answerIndex: 2,
        hints: [
          "差 (chà) means 'short of / lacking', and 一刻 (yí kè) is 15 minutes (one quarter).",
          "Count 15 minutes BEFORE 4:00 (四点).",
        ],
        explanation:
          "**差一刻四点** literally means *short of one quarter (15 minutes) to four o'clock*, which is **3:45 (a quarter to four)**. Students often misread **四点** as **4:15** (**四点一刻**), overlooking that **差** subtracts 15 minutes from 4:00.",
      },
    ],
  },
  {
    id: "school-subjects-facilities-m2",
    title: "MCQ Paper 2 — Campus Tour, Facilities & Teacher Opinions",
    questions: [
      {
        id: "school-subjects-facilities-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-facilities",
        question: "Where on campus would you go to **借书 (borrow books)** and **复习 (revise)** quietly?",
        options: ["体育馆 (tǐyùguǎn)", "图书馆 (túshūguǎn)", "游泳池 (yóuyǒngchí)", "食堂 (shítáng)"],
        answerIndex: 1,
        hints: [
          "Look for the building containing 书 (shū — book)!",
          "体育馆 is sports hall, 游泳池 is pool, and 食堂 is canteen.",
        ],
        explanation:
          "**图书馆 (túshūguǎn)** means **library** (containing **书** = book), where students **借书** (borrow books) and revise quietly.",
      },
      {
        id: "school-subjects-facilities-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-facilities",
        question: "What does **游泳池在体育馆的对面** tell a visitor on a campus tour?",
        options: [
          "The swimming pool is upstairs from the sports hall.",
          "The swimming pool is inside the sports hall.",
          "The swimming pool is behind the canteen.",
          "The swimming pool is opposite the sports hall.",
        ],
        answerIndex: 3,
        hints: [
          "Decode 对面 (duìmiàn): 对 = facing, 面 = side/face.",
          "体育馆 = sports hall; 游泳池 = swimming pool.",
        ],
        explanation:
          "**对面 (duìmiàn)** means **opposite / across from**, so **游泳池在体育馆的对面** means *The swimming pool is opposite the sports hall*.",
      },
      {
        id: "school-subjects-facilities-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-facilities",
        question: "Which campus facility would students use for indoor basketball (**打篮球**) when it rains in Singapore?",
        options: ["体育馆 (tǐyùguǎn)", "音乐室 (yīnyuèshì)", "科学实验室 (kēxué shíyànshì)", "电脑室 (diànnǎoshì)"],
        answerIndex: 0,
        hints: [
          "Look for 体育 (PE/sport) + 馆 (large indoor hall).",
          "Music room, science lab, and computer room are not for basketball.",
        ],
        explanation:
          "**体育馆 (tǐyùguǎn)** is the **indoor sports hall / gymnasium**, ideal for playing basketball (**打篮球**) in rainy weather.",
      },
      {
        id: "school-subjects-facilities-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-subjects-teachers",
        question: "What personality trait does **耐心 (nàixīn)** describe in **王老师对学生很有耐心**?",
        options: ["very strict", "very funny", "very patient", "very busy"],
        answerIndex: 2,
        hints: [
          "耐 (nài) = endure; 心 (xīn) = heart — someone who calmly helps you understand.",
          "Strict is 严格 and funny/humorous is 幽默.",
        ],
        explanation:
          "**耐心 (nàixīn)** means **patient / patience**, so **王老师对学生很有耐心** means *Teacher Wang is very patient with students*.",
      },
      {
        id: "school-subjects-facilities-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Which adjective describes a teacher who tells clever jokes and makes the whole class laugh?",
        options: ["严格 (yángé)", "幽默 (yōumò)", "无聊 (wúliáo)", "宽敞 (kuānchang)"],
        answerIndex: 1,
        hints: [
          "It is a phonetic loanword from English 'humour / humorous'!",
          "Listen to the Pinyin: yōumò.",
        ],
        explanation:
          "**幽默 (yōumò)** means **humorous / witty**. **严格** is strict, **无聊** is boring, and **宽敞** means spacious.",
      },
      {
        id: "school-subjects-facilities-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "A student describes a new classroom as **又宽敞又明亮 (yòu kuānchang yòu míngliàng)**. What does this mean?",
        options: [
          "both quiet and small",
          "both noisy and crowded",
          "both old and dark",
          "both spacious and bright",
        ],
        answerIndex: 3,
        hints: [
          "宽 (kuān) = wide/broad → 宽敞 = spacious.",
          "明 (míng) = bright (sun 日 + moon 月) → 明亮 = bright/well-lit.",
        ],
        explanation:
          "**宽敞 (kuānchang)** = spacious and **明亮 (míngliàng)** = bright/well-lit, so **又宽敞又明亮** means *both spacious and bright*.",
      },
      {
        id: "school-subjects-facilities-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Read: **星期二上午第一节课是中文，第二节课是化学，十点一刻是课间休息。** What happens at 10:15 a.m. on Tuesday?",
        options: [
          "morning break / recess",
          "Chemistry in the lab",
          "Chinese Period 1",
          "lunch in the canteen",
        ],
        answerIndex: 0,
        hints: [
          "十点一刻 (shí diǎn yí kè) = 10:15.",
          "课间休息 (kèjiān xiūxi) means break/recess between classes.",
        ],
        explanation:
          "**十点一刻** is 10:15, and **课间休息 (kèjiān xiūxi)** means **morning break / recess**.",
      },
      {
        id: "school-subjects-facilities-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Which room should a student visit if they get a headache during Period 3 (**如果上课时头疼**)?",
        options: ["戏剧室 (xìjùshì)", "音乐室 (yīnyuèshì)", "保健室 (bǎojiànshì)", "电脑室 (diànnǎoshì)"],
        answerIndex: 2,
        hints: [
          "Look for 健 (jiàn — health, as in 健康).",
          "保 (protect) + 健 (health) + 室 (room) = medical room / school clinic.",
        ],
        explanation:
          "**保健室 (bǎojiànshì)** is the **medical room / school clinic** (**保健** = healthcare). The others are drama studio, music room, and computer room.",
      },
      {
        id: "school-subjects-facilities-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "How do you express *\"Art is not as difficult as Physics\"* using Mandarin's negative comparison pattern?",
        options: [
          "艺术不比物理很困难。",
          "艺术没有物理那么难。",
          "艺术比物理没有难。",
          "艺术最没有物理难。",
        ],
        answerIndex: 1,
        hints: [
          "Negating A 比 B + Adj uses A 没有 B (那么) + Adj.",
          "Art = 艺术 (yìshù); Physics = 物理 (wùlǐ); difficult = 难 (nán).",
        ],
        explanation:
          "The standard *not as … as* pattern is **A 没有 B (那么) + Adj**: **艺术没有物理那么难** (*Art is not as difficult as Physics*).",
      },
      {
        id: "school-subjects-facilities-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-subjects-opinions",
        question: "Read: **我比较擅长中文和地理，不太擅长物理。** What does **擅长 (shàncháng)** express?",
        options: [
          "to be good at a subject or skill",
          "to dislike a strict school teacher",
          "to forget homework at home",
          "to revise before an autumn exam",
        ],
        answerIndex: 0,
        hints: [
          "Notice the contrast: 比较擅长 (fairly ___) vs 不太擅长 (not very ___).",
          "擅长 + subject/skill is a high-band IGCSE verb.",
        ],
        explanation:
          "**擅长 (shàncháng)** means **to be good at**, so the speaker is fairly good at Chinese and Geography, and not very good at Physics.",
      },
      {
        id: "school-subjects-facilities-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Which verb naturally pairs with **课外活动 (extracurricular activities / CCAs)**?",
        options: ["借 (jiè)", "喂 (wèi)", "穿 (chuān)", "参加 (cānjiā)"],
        answerIndex: 3,
        hints: [
          "We need the verb meaning 'to join / take part in' an activity or club.",
          "借 = borrow, 喂 = feed, 穿 = wear.",
        ],
        explanation:
          "**参加 (cānjiā)** means *to take part in / join*: **放学后我参加课外活动** (*After school I join CCAs*).",
      },
      {
        id: "school-subjects-facilities-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Read: **电脑室在科学实验室的楼上，里面有三十台很先进的电脑。** Which statement is true?",
        options: [
          "The computer room is opposite the swimming pool.",
          "There are thirteen old computers in the science lab.",
          "The computer room is upstairs from the science lab with 30 advanced computers.",
          "The science lab is upstairs from the computer room with 30 desks.",
        ],
        answerIndex: 2,
        hints: [
          "Check A 在 B 的楼上: A (电脑室) is UPSTAIRS from B (科学实验室).",
          "三十台很先进的电脑 = thirty very advanced computers.",
        ],
        explanation:
          "**电脑室在科学实验室的楼上** places the computer room **upstairs from the science lab**, and **三十台很先进的电脑** tells us there are **30 very advanced computers** inside.",
      },
      {
        id: "school-subjects-facilities-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "Which sentence uses **虽然……，但是……** and **教得很好** cleanly about a strict Maths teacher?",
        options: [
          "因为数学老师有点儿严格，但是他教的很好。",
          "虽然数学老师有点儿严格，但是他教得很好。",
          "虽然数学老师严格有点儿，所以他教得很好。",
          "数学老师有点儿严格虽然，但是他很好教得。",
        ],
        answerIndex: 1,
        hints: [
          "Check three grammar points at once: 虽然↔但是 pairing, 有点儿 BEFORE 严格, and 教得很好 with 得!",
          "Eliminate any choice using 因为…但是, 虽然…所以, or 教的很好.",
        ],
        explanation:
          "**虽然数学老师有点儿严格，但是他教得很好** gets all three rules right: **虽然……但是……**, **有点儿严格**, and **教得很好** (with **得**).",
      },
      {
        id: "school-subjects-facilities-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-timetable",
        question: "Read: **我每天早上七点十五分坐校车去上学，下午四点半参加完羽毛球课外活动才回家。** When does the writer go home?",
        options: [
          "at 4:30 p.m., after finishing badminton CCA",
          "at 7:15 a.m., before taking the school bus",
          "at 3:30 p.m., straight after Period 6 ends",
          "at 12:30 p.m., right after canteen lunch",
        ],
        answerIndex: 0,
        hints: [
          "Look at the second clause: 下午四点半参加完羽毛球课外活动才回家.",
          "羽毛球 = badminton; 参加完 = after finishing participating in; 才回家 = only then goes home.",
        ],
        explanation:
          "**下午四点半参加完羽毛球课外活动才回家** specifies that the student goes home at **4:30 p.m., after finishing badminton CCA**.",
      },
      {
        id: "school-subjects-facilities-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-subjects-opinions",
        question: "Read: **明年十年级我打算选修中文、地理和计算机，因为这三门课既有趣又实用。** What does **选修 (xuǎnxiū)** mean here?",
        options: [
          "to drop a difficult subject before exams",
          "to borrow three textbooks from the library",
          "to choose elective subjects for Year 10",
          "to teach younger students after school",
        ],
        answerIndex: 2,
        hints: [
          "选 (xuǎn) = choose/select; 修 (xiū) = study a course.",
          "The student is planning ahead for 明年十年级 (next year in Year 10).",
        ],
        explanation:
          "**选修 (xuǎnxiū)** means **to choose as an elective / IGCSE option**, and **这三门课** uses **门** to refer to the three chosen subjects.",
      },
      {
        id: "school-subjects-facilities-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "What do the campus names **教室**, **电脑室**, **艺术室**, and **音乐室** have in common because of their final character **室 (shì)**?",
        options: [
          "They are all outdoor fields used for athletics and football.",
          "They are all large communal halls for assemblies and lunch.",
          "They are all swimming and water-sport venues on campus.",
          "They are all indoor rooms, each used for a particular purpose.",
        ],
        answerIndex: 3,
        hints: [
          "Think of the five campus building suffixes: 室, 馆, 堂, 场, 池.",
          "教室 (classroom), 电脑室 (ICT suite), and 音乐室 (music room) are all rooms inside a building.",
        ],
        explanation:
          "The suffix **室 (shì)** signals an **indoor room** used for a particular purpose (**教室**, **电脑室**, **艺术室**, **音乐室**). Confusing **室** with **场** (open outdoor field) or **堂** (big communal hall like **食堂** and **礼堂**) causes learners to misdecode unseen facility names.",
      },
      {
        id: "school-subjects-facilities-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "On Monday morning the headteacher (**校长**) addresses the entire year group. Which campus hall is used for weekly assembly (**开周会**)?",
        options: [
          "礼堂 (lǐtáng)",
          "食堂 (shítáng)",
          "保健室 (bǎojiànshì)",
          "电脑室 (diànnǎoshì)",
        ],
        answerIndex: 0,
        hints: [
          "Look at the two communal halls ending in 堂 (táng) — one starts with 食 (food) and the other with 礼 (ceremony).",
          "Weekly assemblies are formal whole-school gatherings.",
        ],
        explanation:
          "**礼堂 (lǐtáng)** (starting with **礼** = ceremony) is the **assembly hall / auditorium** where schools **开周会** (*hold weekly assembly*). A frequent exam trap is picking **食堂 (shítáng)**, which starts with **食** (food) and means the canteen.",
      },
      {
        id: "school-subjects-facilities-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "What quality does **认真 (rènzhēn)** describe in **李老师工作非常认真，同学们上课也认真听讲**?",
        options: [
          "humorous and lighthearted",
          "strict and intimidating",
          "conscientious and attentive",
          "modern and well-equipped",
        ],
        answerIndex: 2,
        hints: [
          "Notice it describes both how Teacher Li works (工作非常___) and how students listen in class (___听讲).",
          "Humorous is 幽默, strict is 严格, and modern is 现代.",
        ],
        explanation:
          "**认真 (rènzhēn)** means **conscientious / earnest / attentive**, describing both diligent teaching and focused listening (**认真听讲**). Students sometimes confuse **认真** with **严格 (strict)**, even though **认真** praises care and dedication rather than sternness.",
      },
      {
        id: "school-subjects-facilities-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-facilities",
        question: "Which sentence accurately translates *\"In the middle of the campus there is a very big swimming pool\"* using Mandarin's existence structure?",
        options: [
          "一个很大的游泳池有在校园中间。",
          "校园中间是一个很大的游泳池在。",
          "游泳池在校园中间有很大的一个。",
          "校园中间有一个很大的游泳池。",
        ],
        answerIndex: 3,
        hints: [
          "To state that something exists in a place, use Place + 有 + Thing.",
          "Start directly with 校园中间 (the middle of the campus), then add 有.",
        ],
        explanation:
          "**校园中间有一个很大的游泳池** follows Mandarin's existence formula **Place + 有 + Facility** cleanly. Translating English *there is* by placing the pool first or combining **有在** (*游泳池有在校园中间*) is a classic word-order trap.",
      },
      {
        id: "school-subjects-facilities-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "Which sequence of **de** particles accurately completes all three blanks in **我们___中文老师耐心___帮我们复习，而且教___很好。**?",
        options: [
          "得 · 的 · 地",
          "的 · 地 · 得",
          "的 · 得 · 地",
          "地 · 的 · 得",
        ],
        answerIndex: 1,
        hints: [
          "Blank 1 precedes a noun (中文老师); Blank 2 turns an adjective (耐心) into an adverb before a verb (帮); Blank 3 follows a verb (教) to evaluate degree.",
          "Match: noun → 的, before verb → 地, after verb → 得!",
        ],
        explanation:
          "**的 · 地 · 得** matches all three slots: **的** links possessive **我们** to the noun **中文老师**, **地** marks manner before the verb **帮** (**耐心地帮**), and **得** sits right after **教** (**教得很好**). Swapping **的** into **教的很好** or putting **得** before a verb are the top spelling slips in Year 9 writing.",
      },
    ],
  },
  {
    id: "school-subjects-facilities-m3",
    title: "MCQ Paper 3 — Reading Comprehension & IGCSE School Life",
    questions: [
      {
        id: "school-subjects-facilities-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Read: **星期四上午我们有四节课：英文、数学、物理和中文；下午有两节体育课。** How many lessons does the student have on Thursday in total?",
        options: ["four lessons", "five lessons", "six lessons", "seven lessons"],
        answerIndex: 2,
        hints: [
          "Add morning lessons (上午有四节课) and afternoon lessons (下午有两节体育课).",
          "4 + 2 = ?",
        ],
        explanation:
          "Four morning lessons (**四节课**) plus two afternoon PE lessons (**两节体育课**) equals **six lessons** (**六节课**) on Thursday.",
      },
      {
        id: "school-subjects-facilities-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Read: **我们学校虽然没有足球场那么大的操场，但是有一个五十米长的游泳池和一个非常现代的图书馆。** What two facilities does the school definitely have?",
        options: [
          "a 50-metre swimming pool and a very modern library",
          "a huge football stadium and an old dining hall",
          "two indoor sports halls and a horse riding field",
          "a brand-new medical clinic and thirty music rooms",
        ],
        answerIndex: 0,
        hints: [
          "Look after 但是有 (but it has…): 五十米长的游泳池 and 非常现代的图书馆.",
          "游泳池 = swimming pool; 图书馆 = library.",
        ],
        explanation:
          "After **但是有**, the text explicitly names **一个五十米长的游泳池** (a 50-metre swimming pool) and **一个非常现代的图书馆** (a very modern library).",
      },
      {
        id: "school-subjects-facilities-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Read: **我觉得中文比西班牙文难一点儿，但是学中文在新加坡比学西班牙文更有用。** Which statement matches the speaker's view?",
        options: [
          "Spanish is harder and much more useful in Singapore.",
          "Chinese is easier than Spanish and less useful locally.",
          "Both Chinese and Spanish are completely boring to study.",
          "Chinese is a bit harder than Spanish, yet more useful in Singapore.",
        ],
        answerIndex: 3,
        hints: [
          "First clause: 中文比西班牙文难一点儿 (Chinese is a little harder than Spanish).",
          "Second clause: 在新加坡比学西班牙文更有用 (more useful in Singapore).",
        ],
        explanation:
          "The speaker thinks Chinese is **难一点儿** (*a little harder*) than Spanish, yet (**但是**) **更有用** (*even more useful*) in Singapore.",
      },
      {
        id: "school-subjects-facilities-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Read: **虽然每天晚上要做差不多一个小时的作业，但是只要按时完成，考试前压力就不大。** How does the writer avoid exam stress?",
        options: [
          "by skipping extracurricular clubs every afternoon",
          "by finishing homework on time each day",
          "by choosing fewer than five school subjects",
          "by studying only on Sunday afternoons",
        ],
        answerIndex: 1,
        hints: [
          "Focus on 只要按时完成，考试前压力就不大.",
          "按时完成 = complete on time; 压力不大 = not much pressure/stress.",
        ],
        explanation:
          "**只要按时完成，考试前压力就不大** means *as long as you finish homework on time, there isn't much stress before exams*.",
      },
      {
        id: "school-subjects-facilities-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Which sentence correctly uses **有** (existence) vs **在** (location) on a campus map?",
        options: [
          "图书馆在三百本中文书。",
          "三百本中文书在图书馆有。",
          "图书馆里有很多中文书，我的同学正在图书馆里看书。",
          "很多中文书有在图书馆里，同学看书在图书馆里。",
        ],
        answerIndex: 2,
        hints: [
          "Existence pattern: Place + 有 + Thing (图书馆里有很多中文书).",
          "Ongoing action in a place: Subject + 正在 + Place + Verb (同学正在图书馆里看书 — 正在 already contains 在).",
        ],
        explanation:
          "**图书馆里有很多中文书** uses **Place + 有 + Thing** for existence, and **我的同学正在图书馆里看书** places **在图书馆里** before **看书**.",
      },
      {
        id: "school-subjects-facilities-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-subjects-opinions",
        question: "Which sentence uses BOTH **门** and **节** accurately in the same sentence?",
        options: [
          "我学习九门科目，每天上六节课。",
          "我学习九节科目，每天上六门课。",
          "我学习九门科目，每天上六门课。",
          "我学习九个科目，每天上六个课。",
        ],
        answerIndex: 0,
        hints: [
          "Whole subjects (科目) → 门; daily timetable periods (课) → 节.",
          "Match 九___科目 with 门, and 六___课 with 节!",
        ],
        explanation:
          "**我学习九门科目，每天上六节课** separates **九门科目** (nine whole subjects) from **六节课** (six daily lessons) with total accuracy.",
      },
      {
        id: "school-subjects-facilities-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Read: **历史老师虽然布置的作业不少，但是他讲故事特别生动，大家都很喜欢上他的课。** Why do students enjoy the History teacher's classes?",
        options: [
          "He never sets any written homework at all.",
          "He tells historical stories in a very vivid way.",
          "He cancels lessons whenever it rains outside.",
          "He lets everyone play games in the ICT suite.",
        ],
        answerIndex: 1,
        hints: [
          "Note 作业不少 (not a small amount of homework = quite a lot!), then look after 但是.",
          "讲故事特别生动 = tells stories especially vividly.",
        ],
        explanation:
          "Although he sets quite a lot of homework (**作业不少**), **他讲故事特别生动** (*he tells stories especially vividly*), so everyone loves his lessons.",
      },
      {
        id: "school-subjects-facilities-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-timetable",
        question: "A Tanglin student writes: *\"Every Friday morning from 8:15 to 9:15 I have Biology in the science lab.\"* Which Mandarin sentence has flawless STPVO order?",
        options: [
          "我上生物课在科学实验室每个星期五从八点一刻到九点一刻。",
          "每个星期五我上生物课从八点一刻到九点一刻在科学实验室。",
          "我在科学实验室上生物课每个星期五上午从八点一刻到九点一刻。",
          "每个星期五上午，我从八点一刻到九点一刻在科学实验室上生物课。",
        ],
        answerIndex: 3,
        hints: [
          "Big-to-small Time first: 每个星期五上午 + 从八点一刻到九点一刻.",
          "Place (在科学实验室) comes AFTER Time and BEFORE the verb (上生物课).",
        ],
        explanation:
          "**每个星期五上午，我从八点一刻到九点一刻在科学实验室上生物课** keeps **Time → Place → Verb+Object** in textbook STPVO order.",
      },
      {
        id: "school-subjects-facilities-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "Which sentence accurately says *\"My Chinese grades improved much faster this term than last term\"*?",
        options: [
          "这个学期我的中文成绩比上个学期很提高。",
          "这个学期我的中文成绩提高比上个学期非常快。",
          "这个学期我的中文成绩比上个学期提高得快得多。",
          "这个学期我的中文成绩没有上个学期提高很慢。",
        ],
        answerIndex: 2,
        hints: [
          "Combine two Band-A rules: A 比 B (NO 很!) + Verb + 得 + Adj + 得多.",
          "提高 (tígāo) = improve; 快得多 = much faster.",
        ],
        explanation:
          "**这个学期我的中文成绩比上个学期提高得快得多** combines **比** (without **很**) and the degree complement **提高得快得多** (*improved much faster*).",
      },
      {
        id: "school-subjects-facilities-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-facilities",
        question: "Read: **礼堂就在食堂的后面，音乐室在礼堂的左边，艺术室在礼堂的右边。** Which building stands directly in the middle between the music room and the art room?",
        options: ["the canteen (食堂)", "the assembly hall (礼堂)", "the library (图书馆)", "the sports hall (体育馆)"],
        answerIndex: 1,
        hints: [
          "Sketch it: 音乐室 is to the LEFT of 礼堂, and 艺术室 is to the RIGHT of 礼堂.",
          "So which hall sits right between 音乐室 and 艺术室?",
        ],
        explanation:
          "Since **音乐室** is to the left of **礼堂** and **艺术室** is to the right of **礼堂**, the **assembly hall (礼堂)** stands right in the middle.",
      },
      {
        id: "school-subjects-facilities-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-subjects-opinions",
        question: "Which sentence uses **除了……以外，还……** accurately for *\"Besides Chinese, I also study Spanish\"*?",
        options: [
          "除了中文以外，我还学习西班牙文。",
          "除了中文以外，我但是学习西班牙文。",
          "除了中文，所以我也学习西班牙文。",
          "以外除了中文，我还学习西班牙文。",
        ],
        answerIndex: 0,
        hints: [
          "Frame: 除了 + X + 以外，Subject + 还 / 也 + Verb + Y.",
          "Check that 除了 comes first and 以外 closes the phrase, followed by 还.",
        ],
        explanation:
          "**除了中文以外，我还学习西班牙文** correctly uses **除了……以外，……还……** to express *in addition to Chinese, I also study Spanish*.",
      },
      {
        id: "school-subjects-facilities-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "Read: **在唐林读书虽然作业不少，但是因为设施很先进、老师又友善又耐心，所以我非常喜欢我的学校生活。** Which statement does NOT match the passage?",
        options: [
          "The campus facilities are very advanced.",
          "The teachers are both friendly and patient.",
          "The writer has quite a lot of homework.",
          "There is zero homework given on any weekday.",
        ],
        answerIndex: 3,
        hints: [
          "Check 作业不少 carefully — does 不少 mean 'none' or 'quite a lot'?",
          "不少 literally means 'not few' (= quite a lot)!",
        ],
        explanation:
          "**作业不少** means there is *quite a lot of homework*, so saying **there is zero homework given on any weekday** directly contradicts the text.",
      },
      {
        id: "school-subjects-facilities-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-timetable",
        question: "What time span is **从差一刻九点到十点一刻**, and how long is it?",
        options: [
          "8:15 to 10:15 — two hours",
          "9:15 to 10:45 — one and a half hours",
          "8:45 to 10:15 — one and a half hours",
          "8:45 to 10:45 — two hours",
        ],
        answerIndex: 2,
        hints: [
          "差一刻九点 = a quarter to nine (8:45).",
          "十点一刻 = a quarter past ten (10:15). Find the duration between 8:45 and 10:15!",
        ],
        explanation:
          "**差一刻九点** is **8:45** and **十点一刻** is **10:15**, giving a span of **one and a half hours** (**一个半小时**).",
      },
      {
        id: "school-subjects-facilities-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-facilities",
        question: "Which sentence accurately says *\"Our campus is not only big and clean, but also has a 50-metre swimming pool\"*?",
        options: [
          "我们的校园不但大干净，但是有五十米游泳池。",
          "我们的校园虽然又大又干净，而且有一个五十米长的游泳池。",
          "我们的校园因为又大又干净，所以有五十米长的游泳池。",
          "我们的校园不但又大又干净，而且有一个五十米长的游泳池。",
        ],
        answerIndex: 3,
        hints: [
          "'Not only … but also …' requires 不但……，而且…… (never 虽然…而且 or 不但…但是).",
          "Combine 又大又干净 with 而且有一个五十米长的游泳池.",
        ],
        explanation:
          "**我们的校园不但又大又干净，而且有一个五十米长的游泳池** cleanly pairs **不但……而且……** with **又大又干净**.",
      },
      {
        id: "school-subjects-facilities-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "Which closing sentence best adds a future time frame to a Year 9 essay about school subjects?",
        options: [
          "昨天午饭时间，我在学校食堂和朋友一起吃了一盘好吃的鸡饭。",
          "明年十年级我打算选修中文和物理，希望将来能考出好成绩。",
          "我们每天从上午八点到下午三点半上课，每天一共有六节课。",
          "我们学校的新图书馆在体育馆的旁边，里面有很多中文书。",
        ],
        answerIndex: 1,
        hints: [
          "Look for future markers: 明年 (next year), 打算 (plan to), 希望将来 (hope in the future).",
          "昨天 is past, and 每天 / 在……旁边 are present.",
        ],
        explanation:
          "**明年十年级我打算选修中文和物理，希望将来能考出好成绩** adds a crisp future time frame (**明年**, **打算选修**, **将来**) — essential for Band A IGCSE writing.",
      },
      {
        id: "school-subjects-facilities-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-subjects-opinions",
        question: "Read: **虽然法文和西班牙文我都挺喜欢，但是因为明年我想选修物理和计算机，所以我只打算继续学中文这一门外语。** How many foreign languages does the student plan to keep studying next year?",
        options: [
          "one foreign language (Chinese)",
          "two foreign languages (Chinese and French)",
          "three foreign languages (Chinese, French, Spanish)",
          "zero foreign languages after Year 9 ends",
        ],
        answerIndex: 0,
        hints: [
          "Don't stop at the first clause! Look closely after 所以 (therefore).",
          "只打算继续学中文这一门外语 = only plan to continue studying this one foreign language, Chinese.",
        ],
        explanation:
          "**只打算继续学中文这一门外语** states that the student plans to keep **one foreign language (Chinese)**, using **门** accurately for a whole language subject. Students who skim only the opening **法文和西班牙文** fall into the trap of counting languages the speaker likes rather than plans to continue.",
      },
      {
        id: "school-subjects-facilities-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Read: **我每天晚上从七点半到八点半做作业，然后复习二十分钟中文生词，九点以前一定完成。** How long does the student spend doing homework before starting vocabulary revision?",
        options: [
          "twenty minutes (from 8:30 to 8:50)",
          "ninety minutes (from 7:30 to 9:00)",
          "half an hour (from 7:30 to 8:00)",
          "one hour (from 7:30 to 8:30)",
        ],
        answerIndex: 3,
        hints: [
          "Locate the time span attached directly to 做作业 (do homework).",
          "七点半 = 7:30; 八点半 = 8:30; 二十分钟 belongs to 复习中文生词 (revising vocab).",
        ],
        explanation:
          "**从七点半到八点半做作业** runs from 7:30 to 8:30, which is **one hour**. A tempting distractor is **twenty minutes** (**二十分钟**), which is the separate time spent revising Chinese vocabulary afterwards, or **ninety minutes** counting up to the 9:00 deadline (**九点以前**).",
      },
      {
        id: "school-subjects-facilities-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-facilities",
        question: "Compare **体育馆里有很多学生** and **学生们都在体育馆里**. Why does the first sentence use **有** while the second uses **在**?",
        options: [
          "有 is limited to indoor sports halls, whereas 在 is limited to outdoor fields.",
          "有 describes completed past actions, whereas 在 describes future timetables.",
          "有 introduces what exists in a place, whereas 在 locates a specific group.",
          "有 links two classrooms together, whereas 在 compares two school subjects.",
        ],
        answerIndex: 2,
        hints: [
          "Check what stands at the start of each sentence: Place (体育馆里) vs Specific Subject (学生们).",
          "Place + 有 + Noun = 'There is/are…'; Subject + 在 + Place = 'X is/are at…'.",
        ],
        explanation:
          "**体育馆里有很多学生** uses **Place + 有 + Noun** to state existence (*There are many students in the sports hall*), while **学生们都在体育馆里** uses **Subject + 在 + Place** to locate a specific known group (*The students are all in the sports hall*). Confusing existence **有** with location **在** is a frequent campus-description trap.",
      },
      {
        id: "school-subjects-facilities-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "Read: **地理没有数学那么难，可是我觉得数学比地理实用得多。** What does this sentence imply about Maths (**数学**)?",
        options: [
          "Maths is genuinely difficult, yet much more practical than Geography.",
          "Maths is much easier than Geography, yet less practical for daily life.",
          "Geography is harder than Maths, yet Maths is equally impractical.",
          "Both Geography and Maths are effortless and completely boring.",
        ],
        answerIndex: 0,
        hints: [
          "In A 没有 B 那么 + Adj (地理没有数学那么难), which subject is treated as genuinely hard?",
          "Then read 数学比地理实用得多: 实用 = practical; 得多 = much more.",
        ],
        explanation:
          "**地理没有数学那么难** (*Geography is not as hard as Maths*) presupposes that **Maths is genuinely difficult**, and **数学比地理实用得多** adds that Maths is **much more practical**. Reversing the direction of **没有** leads students into thinking Maths is the easier subject.",
      },
      {
        id: "school-subjects-facilities-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "According to the Tanglin 80–100 character school-life essay blueprint, which set of four ingredients covers ALL four recommended stages?",
        options: [
          "List every school uniform item, bus route, weather word, and weekend snack.",
          "Timetable with 从…到…, subject comparison + teacher, facility + CCA, and Year 10 选修 plan.",
          "Family members' jobs, house furniture layout, favourite pet breeds, and holiday dates.",
          "Only ten subject names, five building suffixes, and three clock shortcuts with no opinions.",
        ],
        answerIndex: 1,
        hints: [
          "Recall the 4-part blueprint: Intro+Timetable → Subjects+Comparison+Teacher → Campus+CCA → Verdict+Future.",
          "Band A IGCSE essays always combine present routine, justified opinions, and a future Year 10 plan.",
        ],
        explanation:
          "The Tanglin blueprint builds a complete Band A essay from **timetable with 从……到……**, **subject comparison + teacher**, **facility + CCA**, and a **Year 10 选修 future plan**. Listing raw vocabulary without opinions or omitting a future time frame caps marks below Band A.",
      },
    ],
  },
  {
    id: "school-subjects-facilities-m4",
    title: "MCQ Paper 4 — Subjects, Opinions & Daily Schedules",
    questions: [
      {
        id: "school-subjects-facilities-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-subjects-opinions",
        question: "Which Mandarin subject belongs to the **人文 (Humanities)** cluster?",
        options: [
          "化学 (huàxué — Chemistry)",
          "体育 (tǐyù — PE)",
          "地理 (dìlǐ — Geography)",
          "音乐 (yīnyuè — Music)",
        ],
        answerIndex: 2,
        hints: [
          "The Humanities cluster (人文) contains Geography and History.",
          "化学 is STEM, while 体育 and 音乐 belong to Arts & Sport (艺体).",
        ],
        explanation:
          "**地理 (dìlǐ — Geography)** and **历史 (lìshǐ — History)** form the **人文 (Humanities)** cluster. **化学** belongs to STEM (**数理化与电脑**), whereas **体育** and **音乐** belong to Arts & Sport (**艺体**).",
      },
      {
        id: "school-subjects-facilities-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-subjects-opinions",
        question: "What does the school subject **设计 (shèjì)** mean in English?",
        options: [
          "Design (Design & Technology)",
          "Computer Science",
          "Drama & Theatre",
          "Physical Education",
        ],
        answerIndex: 0,
        hints: [
          "In 设计课, students plan and build models (做模型).",
          "Computer Science is 计算机, Drama is 戏剧, and PE is 体育.",
        ],
        explanation:
          "**设计 (shèjì)** means **Design (Design & Technology)**. A common vocabulary mix-up is confusing **设计** with **计算机 (Computer Science)** because both share the character **计 (jì — plan/calculate)**.",
      },
      {
        id: "school-subjects-facilities-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-subjects-opinions",
        question: "What is the English meaning of **容易 (róngyì)**, the direct opposite of **难 (nán)**?",
        options: [
          "useful",
          "strict",
          "boring",
          "easy",
        ],
        answerIndex: 3,
        hints: [
          "难 (nán) means difficult / hard.",
          "Think of the antonym pair: 难 ↔ 容易.",
        ],
        explanation:
          "**容易 (róngyì)** means **easy**, pairing as the antonym of **难 (nán — difficult)**. Students sometimes confuse **容易** with **有用 (useful)** or **无聊 (boring)** when scanning opinion adjectives quickly.",
      },
      {
        id: "school-subjects-facilities-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-timetable",
        question: "What does **课程表 (kèchéngbiǎo)** refer to in school life?",
        options: [
          "a school uniform",
          "a class timetable / schedule",
          "a school bus route",
          "a term exam grade sheet",
        ],
        answerIndex: 1,
        hints: [
          "Break down the characters: 课程 (courses/lessons) + 表 (chart/table).",
          "Uniform is 校服, school bus is 校车, and grades are 成绩.",
        ],
        explanation:
          "**课程表 (kèchéngbiǎo)** literally means *course chart* — a **class timetable / schedule** (also shortened to **课表**). Learners sometimes mistake **表** for a wrist watch or a report card (**成绩单**), overlooking **课程** (*curriculum/courses*).",
      },
      {
        id: "school-subjects-facilities-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-timetable",
        question: "Which verb phrase means *\"to go to school / attend school\"* for the whole school day?",
        options: [
          "上学 (shàngxué)",
          "下课 (xiàkè)",
          "放学 (fàngxué)",
          "复习 (fùxí)",
        ],
        answerIndex: 0,
        hints: [
          "Look for the opposite of 放学 (finish the school day).",
          "学 (school) pairs with 上 (go to / attend).",
        ],
        explanation:
          "**上学 (shàngxué)** means *to go to / attend school* (e.g. **坐校车去上学**). Students frequently mix up **上学** with **上课 (attend a single class)** or **放学 (finish the school day)**.",
      },
      {
        id: "school-subjects-facilities-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-subjects-opinions",
        question: "Which Mandarin subject pair translates **Computer Science (formal)** and **PE** in that exact order?",
        options: [
          "生物 (shēngwù) and 艺术 (yìshù)",
          "数学 (shùxué) and 戏剧 (xìjù)",
          "计算机 (jìsuànjī) and 体育 (tǐyù)",
          "科学 (kēxué) and 音乐 (yīnyuè)",
        ],
        answerIndex: 2,
        hints: [
          "The formal word for Computer Science literally means 'calculating machine'.",
          "PE combines 体 (body) + 育 (education/training).",
        ],
        explanation:
          "**计算机 (jìsuànjī)** is the formal term for **Computer Science** (alongside **电脑** for Computing/ICT), and **体育 (tǐyù)** is **PE**. **数学** is Maths and **科学** is general Science — both common distractors in STEM vocabulary questions.",
      },
      {
        id: "school-subjects-facilities-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-subjects-opinions",
        question: "Which sentence accurately translates *\"I study French and Art, and I think both of these subjects are very interesting\"*?",
        options: [
          "我学习法文和艺术，我觉得这两节课都是很有意思。",
          "我学习法文和艺术，我觉得这两门课都很有意思。",
          "我学习法文和艺术，我觉得这二门课都是有意思。",
          "我学习西班牙文和戏剧，我觉得这两门课都很无聊。",
        ],
        answerIndex: 1,
        hints: [
          "Check three grammar traps: two subjects take 两门 (NOT 二门 or 两节), and NEVER insert 是 before 有意思!",
          "French = 法文 (Fǎwén); Art = 艺术 (yìshù); interesting = 有意思 (yǒuyìsi).",
        ],
        explanation:
          "**我学习法文和艺术，我觉得这两门课都很有意思** gets all three rules right: **两门课** (not **二门** or **两节**) and **很有意思** with no **是**. Putting **都是很有意思** or using **节** for whole subjects are classic Year 9 accuracy errors.",
      },
      {
        id: "school-subjects-facilities-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Following Mandarin's big-to-small time funnel, which phrase accurately expresses *\"Wednesday morning at 10:15\"*?",
        options: [
          "十点一刻上午星期三",
          "上午星期三十点一刻",
          "星期三十点一刻上午",
          "星期三上午十点一刻",
        ],
        answerIndex: 3,
        hints: [
          "Order time strictly from largest unit to smallest unit: weekday → part of day → clock time.",
          "Weekday = 星期三; morning = 上午; 10:15 = 十点一刻.",
        ],
        explanation:
          "**星期三上午十点一刻** sequences time strictly from largest to smallest (**weekday → morning → 10:15**). Translating English order (*10:15 a.m. on Wednesday* → **十点一刻上午星期三**) breaks Mandarin's big-to-small time rule.",
      },
      {
        id: "school-subjects-facilities-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Which sentence accurately translates *\"Period 1 on Wednesday is Chinese\"*?",
        options: [
          "星期三第一门课是中文。",
          "第一节课中文在星期三。",
          "星期三第一节课是中文。",
          "星期三一节课是中文的。",
        ],
        answerIndex: 2,
        hints: [
          "Ordinal periods use 第 (dì) + number + lesson classifier 节 (jié) + 课.",
          "Follow the formula: Weekday + 第 + Number + 节课 + 是 + Subject.",
        ],
        explanation:
          "**星期三第一节课是中文** follows **Weekday + 第 + Number + 节课 + 是 + Subject** cleanly. Using **第一门课** confuses whole-subject classifier **门** with timetable period classifier **节**, while dropping **第** turns *Period 1* into *one lesson*.",
      },
      {
        id: "school-subjects-facilities-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Which sentence correctly uses **花 (spend time)** and **做作业** for *\"Every evening I spend one hour doing homework\"*?",
        options: [
          "我每天晚上花一个小时做作业。",
          "我每天晚上做一个小时花作业。",
          "我每天晚上花一点钟做作业。",
          "我每天晚上花做作业一个小时。",
        ],
        answerIndex: 0,
        hints: [
          "Pattern: Subject + Time + 花 + Duration + Verb+Object.",
          "Duration 'one hour' is 一个小时 (NOT 一点钟, which means 1 o'clock!).",
        ],
        explanation:
          "**我每天晚上花一个小时做作业** follows **Subject + Time + 花 + Duration + 做作业**. Two classic traps are confusing duration **一个小时** (*one hour*) with clock time **一点钟** (*1 o'clock*), or splitting **花** from its duration (*花做作业一个小时*).",
      },
      {
        id: "school-subjects-facilities-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-subjects-opinions",
        question: "Why does the character **乐** sound completely different in **音乐 (Music)** compared with **快乐 (happy)**?",
        options: [
          "乐 is read 2nd-tone lú in 音乐 and 1st-tone lē in 快乐.",
          "Both words pronounce 乐 as lè, only shifting from 4th to 2nd tone.",
          "乐 is silent in 音乐 and read 4th-tone yào in 快乐.",
          "乐 is a polyphone: 4th-tone yuè in 音乐, but 4th-tone lè in 快乐.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the pronunciation watch from the guide: 音乐 = yīnyuè.",
          "In 快乐 (kuàilè — happy), 乐 has its other reading.",
        ],
        explanation:
          "**乐** is a polyphone: it is read **yuè** (4th tone) in **音乐 (yīnyuè — Music)** and **lè** (4th tone) in **快乐 (kuàilè — happy)**. Pronouncing **音乐** as *yīnlè* is one of the most common speaking-exam mistakes.",
      },
      {
        id: "school-subjects-facilities-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Read: **星期一上午我们有英文、数学、生物和地理四节课，下午还有两节电脑课。** What subject does the student study on Monday afternoon?",
        options: [
          "Biology (four lessons)",
          "Computing (two lessons)",
          "Geography (two lessons)",
          "English (four lessons)",
        ],
        answerIndex: 1,
        hints: [
          "Split the sentence into 上午 (morning) and 下午 (afternoon).",
          "Look at 下午还有两节电脑课: 电脑 = Computing; 两节 = two lessons.",
        ],
        explanation:
          "**下午还有两节电脑课** tells us the student has **two Computing lessons** on Monday afternoon. English, Maths, Biology, and Geography (**英文、数学、生物和地理**) are the four morning lessons (**上午……四节课**).",
      },
      {
        id: "school-subjects-facilities-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "What is the key difference between **一点半 (yì diǎn bàn)** and **一个半小时 (yí ge bàn xiǎoshí)**?",
        options: [
          "一点半 means a duration of 1.5 hours; 一个半小时 means 1:30 p.m.",
          "Both mean 1:30 on a clock and can replace each other freely.",
          "一点半 means 1:15 on a clock; 一个半小时 means 1:45 on a clock.",
          "一点半 is the clock time 1:30; 一个半小时 is a duration of 1.5 hours.",
        ],
        answerIndex: 3,
        hints: [
          "点 (diǎn) marks o'clock time on a clock face (no 个 needed).",
          "小时 (xiǎoshí) measures elapsed hours of duration (takes measure word 个).",
        ],
        explanation:
          "**一点半 (yì diǎn bàn)** names the clock time **1:30** (using **点** without **个**), whereas **一个半小时 (yí ge bàn xiǎoshí)** measures a **duration of one and a half hours** (using **个 + 小时**). Swapping clock time and duration is a classic timetable-writing error.",
      },
      {
        id: "school-subjects-facilities-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-subjects-opinions",
        question: "A student says: **我觉得英文和数学都很重要，可是生物课对我来说特别有趣。** Which subject does the student find especially interesting?",
        options: [
          "Biology (生物)",
          "English (英文)",
          "Maths (数学)",
          "Physics (物理)",
        ],
        answerIndex: 0,
        hints: [
          "First clause calls 英文 and 数学 很重要 (very important).",
          "Check which subject is paired with 特别有趣 (especially interesting) after 可是.",
        ],
        explanation:
          "The student describes **英文和数学** as **很重要** (*very important*), then singles out **生物课** (**Biology**) as **特别有趣** (*especially interesting*). Students who confuse **生物 (Biology)** with **物理 (Physics)** miss the science branch.",
      },
      {
        id: "school-subjects-facilities-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-timetable",
        question: "Read: **在新加坡天气很热，所以唐林的校服很凉快。** What does **校服 (xiàofú)** mean here?",
        options: [
          "school bus",
          "school canteen",
          "school uniform",
          "school library",
        ],
        answerIndex: 2,
        hints: [
          "校 (xiào) = school; 服 (fú) = clothing (as in 衣服 yīfu).",
          "Why does hot Singapore weather (天气很热) make it 凉快 (cool/light)?",
        ],
        explanation:
          "**校服 (xiàofú)** combines **校** (*school*) and **服** (*clothing*) to mean **school uniform**. Learners often mix up **校服 (school uniform)** with **校车 (school bus)** because both begin with **校**.",
      },
      {
        id: "school-subjects-facilities-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-timetable",
        question: "Which sentence accurately translates *\"After finishing class at 10:15, we have a fifteen-minute morning break\"*?",
        options: [
          "十点一刻放学以后，我们有十五分钟课间休息。",
          "十点一刻下课以后，我们有十五分钟课间休息。",
          "十点三刻下课以后，我们有十五分钟课间休息。",
          "下课以后十点一刻，我们有十五点课间休息。",
        ],
        answerIndex: 1,
        hints: [
          "10:15 = 十点一刻 (NOT 十点三刻, which is 10:45!).",
          "Finishing one lesson before break is 下课 (NOT 放学!), and 15 minutes duration is 十五分钟.",
        ],
        explanation:
          "**十点一刻下课以后，我们有十五分钟课间休息** gets **十点一刻** (10:15), **下课** (end of a single lesson), and **十五分钟** (15-minute duration) all right. Picking **放学** implies the whole school day ends at 10:15, and **十点三刻** means 10:45.",
      },
      {
        id: "school-subjects-facilities-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-subjects-opinions",
        question: "Read: **科学包括生物、化学和物理三门课。我最擅长生物，化学还可以，就是物理有点儿难。** Which ranking from strongest to hardest matches the speaker?",
        options: [
          "Biology (strongest) → Chemistry (okay) → Physics (a bit hard)",
          "Physics (strongest) → Biology (okay) → Chemistry (a bit hard)",
          "Chemistry (strongest) → Physics (okay) → Biology (a bit hard)",
          "Biology (strongest) → Physics (okay) → Chemistry (a bit hard)",
        ],
        answerIndex: 0,
        hints: [
          "Match the three science branches: 生物 = Biology, 化学 = Chemistry, 物理 = Physics.",
          "最擅长 = best at; 还可以 = okay; 有点儿难 = a bit hard.",
        ],
        explanation:
          "The speaker is **最擅长生物** (*best at Biology*), finds **化学还可以** (*Chemistry okay*), and says **物理有点儿难** (*Physics is a bit hard*). Mixing up **化学 (Chemistry)** and **物理 (Physics)** is the main trap in three-branch Science reading items.",
      },
      {
        id: "school-subjects-facilities-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-timetable",
        question: "A student writes: *上午八点我们开始去放学，下午三点半我们才下课回家。* Which edit fixes BOTH verb errors so it means *\"At 8:00 a.m. we start lessons, and at 3:30 p.m. we finish school to go home\"*?",
        options: [
          "Replace 去放学 with 下课, and replace 下课 with 上学.",
          "Replace 去放学 with 上学, and keep 下课 unchanged.",
          "Keep 去放学 unchanged, and replace 下课 with 上课.",
          "Replace 去放学 with 上课, and replace 下课 with 放学.",
        ],
        answerIndex: 3,
        hints: [
          "Starting lessons at 8:00 a.m. is 开始上课 (NOT 去放学, which means finish school!).",
          "Finishing the entire school day to go home at 3:30 p.m. is 放学回家 (NOT 下课!).",
        ],
        explanation:
          "Replacing **去放学** with **上课** (*start lessons*) and **下课** with **放学** (*finish school for the day*) gives **上午八点我们开始上课，下午三点半我们才放学回家**. Confusing the **上课/下课** lesson pair with the **上学/放学** school-day pair is a major Year 9 error.",
      },
      {
        id: "school-subjects-facilities-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-timetable",
        question: "Read: **每个星期二下午，我从两点一刻到三点半上两节设计课，放学后从三点四十五分到四点四十五分参加辩论课外活动。** How long does the student spend in Design lessons and debating CCA combined on Tuesday afternoon?",
        options: [
          "1 hour 45 minutes (45 min Design + 1 hour debating)",
          "2 hours 15 minutes (1 hr 15 min Design + 1 hour debating)",
          "2 hours 30 minutes (1 hr 30 min Design + 1 hour debating)",
          "3 hours 00 minutes (2 hours Design + 1 hour debating)",
        ],
        answerIndex: 1,
        hints: [
          "Span 1: 两点一刻 (2:15) to 三点半 (3:30) = 1 hour 15 minutes.",
          "Span 2: 三点四十五分 (3:45) to 四点四十五分 (4:45) = 1 hour. Add both spans!",
        ],
        explanation:
          "Design runs from **两点一刻 (2:15)** to **三点半 (3:30)** (**1 hour 15 minutes**), and debating CCA (**辩论课外活动**) runs from **3:45** to **4:45** (**1 hour**), totalling **2 hours 15 minutes**. Counting the 15-minute gap between 3:30 and 3:45 mistakenly leads to **2 hours 30 minutes**.",
      },
      {
        id: "school-subjects-facilities-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-subjects-opinions",
        question: "Which sentence accurately combines **虽然……但是……**, **门**, and **实用** for *\"Although Computer Science is a bit difficult, this subject is very practical\"*?",
        options: [
          "虽然计算机有点儿难，所以这节课非常实用。",
          "因为计算机有点儿难，但是这门课是很实用。",
          "虽然计算机有点儿难，但是这门课非常实用。",
          "虽然计算机难一点儿，但是这节课非常实用。",
        ],
        answerIndex: 2,
        hints: [
          "Check three rules: 虽然 pairs with 但是 (never 所以!), a whole subject takes 这门课 (not 这节课), and NEVER add 是 before 实用!",
          "Also place 有点儿 BEFORE the adjective 难.",
        ],
        explanation:
          "**虽然计算机有点儿难，但是这门课非常实用** unites **虽然……但是……**, **有点儿难**, **这门课** (whole subject), and **非常实用** (no **是**). Mixing connectors (**虽然……所以……** or **因为……但是……**) and using **这节课** for an entire discipline are high-frequency exam traps.",
      },
    ],
  },
  {
    id: "school-subjects-facilities-m5",
    title: "MCQ Paper 5 — Campus Facilities, Suffixes & STPVO",
    questions: [
      {
        id: "school-subjects-facilities-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-facilities",
        question: "Which campus facility is **艺术室 (yìshùshì)**?",
        options: [
          "music room",
          "art room / art studio",
          "medical room / clinic",
          "drama studio",
        ],
        answerIndex: 1,
        hints: [
          "Break down the compound: 艺术 (yìshù — Art) + 室 (shì — specialist room).",
          "Music room is 音乐室, medical room is 保健室, and drama studio is 戏剧室.",
        ],
        explanation:
          "**艺术室 (yìshùshì)** combines **艺术** (*Art*) with the room suffix **室** to mean **art room / art studio**. Students sometimes mix up **艺术室** with **音乐室 (music room)** or **戏剧室 (drama studio)** because all three belong to the creative arts cluster.",
      },
      {
        id: "school-subjects-facilities-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-facilities",
        question: "Which building suffix signals a large indoor public hall or pavilion like **图书馆** and **体育馆**?",
        options: [
          "池 (chí)",
          "场 (chǎng)",
          "堂 (táng)",
          "馆 (guǎn)",
        ],
        answerIndex: 3,
        hints: [
          "Look at the final character shared by 图书馆 (library) and 体育馆 (sports hall).",
          "池 is for pools, 场 is for open fields, and 堂 is for canteen/assembly hall.",
        ],
        explanation:
          "**馆 (guǎn)** marks a large indoor hall or cultural/sports pavilion (**图书馆** library, **体育馆** sports hall). Mixing up **馆** with **场** (open outdoor field, **运动场**) blurs the difference between indoor and outdoor venues.",
      },
      {
        id: "school-subjects-facilities-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-facilities",
        question: "Where on campus would you go after class to ask a teacher a question (**下课以后去问老师问题**)?",
        options: [
          "办公室 (bàngōngshì — staff office)",
          "游泳池 (yóuyǒngchí — swimming pool)",
          "运动场 (yùndòngchǎng — sports field)",
          "食堂 (shítáng — school canteen)",
        ],
        answerIndex: 0,
        hints: [
          "Look for the specialist room ending in 室 (shì) where teachers work between classes.",
          "办公 (bàngōng) means 'to do office work'.",
        ],
        explanation:
          "**办公室 (bàngōngshì)** means **office / staff room** (**老师办公室**), where students ask teachers questions after class. Picking **食堂 (canteen)** or **运动场 (sports field)** ignores the specialist-room suffix **室**.",
      },
      {
        id: "school-subjects-facilities-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-facilities",
        question: "Which Mandarin word means **playground / outdoor sports pitch** (ending with the open-ground suffix **场**)?",
        options: [
          "体育馆 (tǐyùguǎn)",
          "礼堂 (lǐtáng)",
          "操场 (cāochǎng)",
          "教室 (jiàoshì)",
        ],
        answerIndex: 2,
        hints: [
          "Scan for the open-field suffix 场 (chǎng).",
          "体育馆 is the INDOOR sports hall, whereas 运动场 and 操场 are outdoor grounds.",
        ],
        explanation:
          "**操场 (cāochǎng)** (alongside **运动场**) ends in **场 (chǎng)** and means **playground / outdoor sports pitch**. Choosing **体育馆 (tǐyùguǎn)** is the main trap because **体育馆** is strictly an *indoor* gymnasium.",
      },
      {
        id: "school-subjects-facilities-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "school-facilities",
        question: "What does **先进 (xiānjìn)** mean when describing school facilities (**设备非常先进**)?",
        options: [
          "crowded and narrow",
          "ancient and historic",
          "quiet and dimly lit",
          "advanced and state-of-the-art",
        ],
        answerIndex: 3,
        hints: [
          "先 (xiān) = ahead/first; 进 (jìn) = progress/advance.",
          "It is one of the top-band praise adjectives alongside 现代, 宽敞, and 明亮.",
        ],
        explanation:
          "**先进 (xiānjìn)** literally means *ahead in progress* — **advanced / state-of-the-art**, ideal for praising labs and ICT suites (**电脑室的设备非常先进**). Learners sometimes guess *first-floor* from **先**, missing the figurative meaning.",
      },
      {
        id: "school-subjects-facilities-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "In an unseen IGCSE reading text you see **舞蹈室 (wǔdǎoshì)**, knowing **舞蹈** means dance. What does the suffix **室** tell you?",
        options: [
          "It is an outdoor athletics track used for running.",
          "It is a specialist indoor room used as a dance studio.",
          "It is a large dining hall serving school lunches.",
          "It is an Olympic-size swimming pool beside the gym.",
        ],
        answerIndex: 1,
        hints: [
          "Use the compound decoding rule: Function (舞蹈 = dance) + Building Suffix (室).",
          "Compare with 音乐室 (music room), 艺术室 (art studio), and 戏剧室 (drama studio).",
        ],
        explanation:
          "Because Mandarin builds campus rooms as **Function + Suffix**, **舞蹈 (dance) + 室 (specialist room)** decodes immediately as a **dance studio (specialist indoor room)**. Confusing **室** with **场** (outdoor track) or **堂** (dining hall) breaks the suffix system.",
      },
      {
        id: "school-subjects-facilities-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Which sentence accurately translates *\"The music room is next to the assembly hall\"*?",
        options: [
          "音乐室在食堂的对面。",
          "礼堂在音乐室的楼上。",
          "音乐室在礼堂的旁边。",
          "音乐室旁边在礼堂的。",
        ],
        answerIndex: 2,
        hints: [
          "Use the campus location formula: A 在 B 的 + Position.",
          "Assembly hall = 礼堂 (NOT 食堂!); next to = 旁边 (pángbiān).",
        ],
        explanation:
          "**音乐室在礼堂的旁边** applies **A 在 B 的旁边** with **礼堂 (assembly hall)**. Tempting distractors swap **礼堂** for **食堂 (canteen)** or scramble **在** and **旁边** (*音乐室旁边在礼堂的*).",
      },
      {
        id: "school-subjects-facilities-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Which sentence has flawless **STPVO** word order for *\"I often borrow books and revise in the library\"*?",
        options: [
          "我常常在图书馆借书和复习。",
          "我常常借书和复习在图书馆。",
          "我在借书和复习常常图书馆。",
          "常常借书和复习我在图书馆。",
        ],
        answerIndex: 0,
        hints: [
          "In Mandarin STPVO, 在 + Facility MUST sit directly BEFORE the actions (借书和复习).",
          "Keep frequency adverb 常常 right after the subject 我, before 在图书馆.",
        ],
        explanation:
          "**我常常在图书馆借书和复习** places **在图书馆** cleanly before **借书和复习**. Putting **在图书馆** at the end (*我常常借书和复习在图书馆*) copies English word order and is one of the most frequent Year 9 grammar traps.",
      },
      {
        id: "school-subjects-facilities-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Read: **下个月我们将在戏剧室表演话剧。** What will the students do in the drama studio next month?",
        options: [
          "hold weekly assembly for the whole school",
          "perform a play on stage together",
          "borrow Chinese novels for revision",
          "carry out a Chemistry experiment",
        ],
        answerIndex: 1,
        hints: [
          "戏剧室 = drama studio; 下个月 = next month; 将 = will.",
          "Decode 表演话剧 (biǎoyǎn huàjù): 表演 = perform; 话剧 = stage play.",
        ],
        explanation:
          "**表演话剧 (biǎoyǎn huàjù)** means **to perform a stage play**, matching **戏剧室 (drama studio)**. Weekly assembly (**开周会**) happens in **礼堂**, borrowing books (**借书**) in **图书馆**, and experiments (**做实验**) in **实验室**.",
      },
      {
        id: "school-subjects-facilities-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Which sentence puts **下雨的时候** and **在体育馆** in natural Mandarin order for *\"When it rains we play basketball in the sports hall\"*?",
        options: [
          "我们打篮球在体育馆下雨的时候。",
          "我们在打篮球下雨的时候体育馆。",
          "在体育馆下雨的时候打篮球我们。",
          "下雨的时候，我们在体育馆打篮球。",
        ],
        answerIndex: 3,
        hints: [
          "Time clause (下雨的时候) goes at the start, followed by Subject (我们), Place (在体育馆), and Action (打篮球).",
          "Never trail 在体育馆 or 下雨的时候 after 打篮球!",
        ],
        explanation:
          "**下雨的时候，我们在体育馆打篮球** places Time (**下雨的时候**) first and Place (**在体育馆**) directly before the verb (**打篮球**). Trailing **在体育馆下雨的时候** after **打篮球** mirrors English order and violates Mandarin STPVO.",
      },
      {
        id: "school-subjects-facilities-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Read: **二楼的教室窗户很大，特别明亮。** Why are the second-floor classrooms praised as **特别明亮**?",
        options: [
          "They have large windows and are especially bright and well-lit.",
          "They have thirty advanced computers and large interactive screens.",
          "They are quiet rooms located directly opposite the swimming pool.",
          "They are spacious enough to hold whole-school Monday assemblies.",
        ],
        answerIndex: 0,
        hints: [
          "窗户很大 = the windows are very big.",
          "明 (sun 日 + moon 月) + 亮 (light) → 明亮 (míngliàng) = bright / well-lit.",
        ],
        explanation:
          "**窗户很大，特别明亮** means the classrooms have **large windows and are especially bright/well-lit**. Students sometimes confuse **明亮 (bright)** with **宽敞 (spacious)** or **先进 (advanced)**.",
      },
      {
        id: "school-subjects-facilities-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Which campus venue best matches the outdoor PE activities **跑步和踢足球 (running and playing football)** on a sunny afternoon?",
        options: [
          "保健室 (bǎojiànshì — medical room)",
          "电脑室 (diànnǎoshì — ICT suite)",
          "运动场 / 操场 (yùndòngchǎng / cāochǎng — sports field)",
          "图书馆 (túshūguǎn — school library)",
        ],
        answerIndex: 2,
        hints: [
          "Running (跑步) and playing football (踢足球) require an open outdoor field.",
          "Look for the open-field suffix 场 (chǎng).",
        ],
        explanation:
          "**运动场 / 操场 (sports field / outdoor pitch)** ends in **场** and is where students run (**跑步**) and play football (**踢足球**). None of the indoor rooms (**保健室**, **电脑室**, **图书馆**) suit outdoor field sports.",
      },
      {
        id: "school-subjects-facilities-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "What does **校园 (xiàoyuán)** mean in **唐林的校园又大又干净，到处都是绿树**?",
        options: [
          "campus / school grounds",
          "school uniform",
          "weekly timetable",
          "science laboratory",
        ],
        answerIndex: 0,
        hints: [
          "校 (xiào) = school; 园 (yuán) = garden / grounds (as in 公园 park).",
          "Notice the clue: 到处都是绿树 (green trees everywhere).",
        ],
        explanation:
          "**校园 (xiàoyuán)** combines **校** (*school*) and **园** (*grounds/garden*) to mean **campus / school grounds**. Confusing **校园** with **校服 (uniform)** or **校车 (school bus)** happens when students stop reading after the first character **校**.",
      },
      {
        id: "school-subjects-facilities-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Both **食堂** and **礼堂** end in **堂 (táng)**. Which pairing of hall and typical activity is completely accurate?",
        options: [
          "在礼堂吃午饭 · 在食堂开周会",
          "在食堂做实验 · 在礼堂游泳",
          "在礼堂借书 · 在食堂打篮球",
          "在食堂吃午饭 · 在礼堂开周会",
        ],
        answerIndex: 3,
        hints: [
          "Check the first character: 食 (shí) = food → canteen; 礼 (lǐ) = ceremony → assembly hall.",
          "吃午饭 = eat lunch; 开周会 = hold weekly assembly.",
        ],
        explanation:
          "**在食堂吃午饭** (*eat lunch in the canteen*) and **在礼堂开周会** (*hold weekly assembly in the auditorium*) match **食** (food) and **礼** (ceremony) accurately. Reversing **食堂** and **礼堂** is one of the most common Year 9 vocabulary traps.",
      },
      {
        id: "school-subjects-facilities-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "school-facilities",
        question: "Read: **物理实验室在图书馆的楼上，电脑室在图书馆的楼下。** Which room sits on the lowest floor of the three?",
        options: [
          "the physics lab (物理实验室)",
          "the computer room (电脑室)",
          "the library (图书馆)",
          "the assembly hall (礼堂)",
        ],
        answerIndex: 1,
        hints: [
          "Draw a vertical stack with 图书馆 (library) in the middle.",
          "楼上 = upstairs (above); 楼下 = downstairs (below).",
        ],
        explanation:
          "Since **物理实验室** is upstairs (**楼上**) from **图书馆**, and **电脑室** is downstairs (**楼下**) from **图书馆**, the **computer room (电脑室)** is on the lowest floor. Reversing **A 在 B 的楼下** makes students mistakenly think the library is lower.",
      },
      {
        id: "school-subjects-facilities-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-facilities",
        question: "Which sentence accurately translates *\"The science lab is upstairs from the library, and we do experiments there every Wednesday\"*?",
        options: [
          "科学实验室在图书馆的楼下，我们做实验每个星期三在那里。",
          "图书馆在科学实验室的楼上，每个星期三我们做实验在那里。",
          "科学实验室在图书馆的楼上，我们每个星期三在那里做实验。",
          "科学实验室楼上在图书馆，我们每个星期三在那里做作业。",
        ],
        answerIndex: 2,
        hints: [
          "Clause 1: A (科学实验室) + 在 + B (图书馆) + 的楼上 (upstairs).",
          "Clause 2 (STPVO): Subject (我们) + Time (每个星期三) + Place (在那里) + Verb+Object (做实验).",
        ],
        explanation:
          "**科学实验室在图书馆的楼上，我们每个星期三在那里做实验** gets both the relative floor (**在图书馆的楼上**) and STPVO order (**每个星期三在那里做实验**) right. Common traps include swapping **楼上/楼下**, putting **在那里** after **做实验**, or writing **做作业** (homework) instead of **做实验** (experiments).",
      },
      {
        id: "school-subjects-facilities-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-facilities",
        question: "Read: **艺术室的墙上挂着很多学生画的画儿，旁边就是音乐室，里面有一架钢琴和几把吉他。** Which detail accurately matches the passage?",
        options: [
          "The art room is upstairs from the library and holds thirty advanced computers.",
          "The music room is opposite the swimming pool and hosts Monday assemblies.",
          "Students eat chicken rice in the art room before joining badminton CCA.",
          "Student paintings hang on the art room walls, and the music room next door has a piano and guitars.",
        ],
        answerIndex: 3,
        hints: [
          "墙上挂着很多学生画的画儿 = many student-painted pictures hang on the wall.",
          "旁边就是音乐室，里面有一架钢琴和几把吉他 = right next door is the music room, with a piano and several guitars inside.",
        ],
        explanation:
          "The text explicitly describes **学生画的画儿** (*student paintings*) hanging on the **艺术室** walls and **音乐室** next door (**旁边**) containing **一架钢琴** (*a piano*) and **几把吉他** (*several guitars*). The distractors pull unrelated facilities and activities from other campus contexts.",
      },
      {
        id: "school-subjects-facilities-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-facilities",
        question: "A campus map states: **教学楼在校园中间，图书馆在教学楼的左边，食堂在教学楼的右边，运动场在教学楼的后面。** Standing at the front gate facing the classroom block (**教学楼**), which facility lies directly behind it?",
        options: [
          "the sports field (运动场)",
          "the library (图书馆)",
          "the canteen (食堂)",
          "the swimming pool (游泳池)",
        ],
        answerIndex: 0,
        hints: [
          "Scan the four position phrases: 中间 (middle), 左边 (left), 右边 (right), 后面 (behind).",
          "Check which facility is paired with 在教学楼的后面.",
        ],
        explanation:
          "**运动场在教学楼的后面** places the **sports field (运动场)** directly behind the classroom block (**教学楼**). **图书馆** is on the left (**左边**) and **食堂** is on the right (**右边**), while **游泳池** is not even mentioned.",
      },
      {
        id: "school-subjects-facilities-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-facilities",
        question: "Which sentence accurately contrasts **有** (existence) and **在** (ongoing action in a location) in the ICT suite?",
        options: [
          "三楼有很多电脑室，电脑室都在三楼有。",
          "电脑室在三十台电脑，九年级的学生有电脑室里上课。",
          "电脑室里有三十台电脑，九年级的学生正在电脑室里上课。",
          "三十台电脑在电脑室有，九年级的学生上课在电脑室里。",
        ],
        answerIndex: 2,
        hints: [
          "Clause 1 (existence): Place (电脑室里) + 有 + Quantity+Noun (三十台电脑).",
          "Clause 2 (action in a place): Subject + 正在 + Place (电脑室里) + Verb (上课).",
        ],
        explanation:
          "**电脑室里有三十台电脑，九年级的学生正在电脑室里上课** pairs **Place + 有 + Object** with **Subject + 正在 + Place + Verb** (正在 already contains 在). Common student traps are reversing **有** and **在** (*电脑室在三十台电脑*) or trailing **在电脑室里** after **上课**.",
      },
      {
        id: "school-subjects-facilities-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-facilities",
        question: "A student writes: *每个星期一上午我们在食堂开周会，然后午饭时间在礼堂吃鸡饭。* What mistake did the student make?",
        options: [
          "They placed 每个星期一上午 before 我们 instead of at the end of the sentence.",
          "They swapped 食堂 (canteen) and 礼堂 (assembly hall) for the two activities.",
          "They used 吃鸡饭 instead of 做实验 for a typical lunchtime meal.",
          "They forgot to insert 很 directly before 开周会 and 吃鸡饭.",
        ],
        answerIndex: 1,
        hints: [
          "Check the first character of 食堂 (食 = food) and 礼堂 (礼 = ceremony).",
          "You hold assembly (开周会) in 礼堂, and eat chicken rice (吃鸡饭) in 食堂!",
        ],
        explanation:
          "The student **swapped 食堂 (canteen) and 礼堂 (assembly hall)** — the sentence should be **在礼堂开周会** and **在食堂吃鸡饭**. Word order is already accurate STPVO, so moving time words to the end or adding **很** before verbs would introduce new errors.",
      },
    ],
  },
  {
    id: "school-subjects-facilities-m6",
    title: "MCQ Paper 6 — Comparisons, Teachers & IGCSE Reading",
    questions: [
      {
        id: "school-subjects-facilities-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-subjects-teachers",
        question: "What quality does **友善 (yǒushàn)** describe in **唐林的老师和同学都非常友善**?",
        options: [
          "strict and stern",
          "busy and stressed",
          "loud and talkative",
          "kind and friendly",
        ],
        answerIndex: 3,
        hints: [
          "友 (yǒu) appears in 朋友 (friend); 善 (shàn) means kind/good-hearted.",
          "Strict is 严格 and humorous is 幽默.",
        ],
        explanation:
          "**友善 (yǒushàn)** combines **友** (*friend*) and **善** (*kind*) to mean **kind and friendly**. Learners sometimes guess *funny* or *strict*, confusing it with **幽默 (humorous)** or **严格 (strict)**.",
      },
      {
        id: "school-subjects-facilities-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-subjects-teachers",
        question: "Who is the **校长 (xiàozhǎng)** in a school?",
        options: [
          "the science teacher",
          "the headteacher / principal",
          "the new classmate",
          "the school bus driver",
        ],
        answerIndex: 1,
        hints: [
          "校 (xiào) = school; 长 (zhǎng) = head / leader / chief.",
          "On Monday morning 校长在礼堂讲话 (speaks in the assembly hall).",
        ],
        explanation:
          "**校长 (xiàozhǎng)** combines **校** (*school*) and **长** (*head/chief*) to mean **headteacher / principal**. Reading **长** as *cháng (long)* instead of 3rd-tone **zhǎng (head)** is a common polyphone trap.",
      },
      {
        id: "school-subjects-facilities-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-subjects-teachers",
        question: "Which adverb forms the superlative **\"most / -est\"** in **在所有科目里，我___喜欢科学和体育**?",
        options: [
          "比 (bǐ)",
          "更 (gèng)",
          "最 (zuì)",
          "很 (hěn)",
        ],
        answerIndex: 2,
        hints: [
          "The phrase 在所有科目里 ('of all the subjects') signals a top superlative pick.",
          "比 compares two items, 更 means 'even more', and 很 means 'very'.",
        ],
        explanation:
          "**最 (zuì)** forms the superlative: **我最喜欢科学和体育** (*I like Science and PE best*). Using **更 (even more)** or **比 (more than)** works for comparing two items, not choosing the overall #1 from all subjects.",
      },
      {
        id: "school-subjects-facilities-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-subjects-teachers",
        question: "What does **成绩 (chéngjì)** mean in **只要每天复习，中文成绩就会提高**?",
        options: [
          "grades / exam results",
          "campus facilities",
          "daily timetable",
          "after-school clubs",
        ],
        answerIndex: 0,
        hints: [
          "Notice the verb 提高 (tígāo — improve) after revising every day (每天复习).",
          "What improves when you revise daily before exams?",
        ],
        explanation:
          "**成绩 (chéngjì)** means **grades / exam results**, pairing naturally with **提高** (*improve*) and **考出好成绩** (*get good grades*). Campus facilities are **设施**, timetables are **课程表**, and CCAs are **课外活动**.",
      },
      {
        id: "school-subjects-facilities-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-subjects-teachers",
        question: "Which adverb can sit BEFORE an adjective in a **比** sentence to mean **\"even more\"** without breaking the no-**很** rule?",
        options: [
          "很 (hěn)",
          "非常 (fēicháng)",
          "更 (gèng)",
          "真 (zhēn)",
        ],
        answerIndex: 2,
        hints: [
          "Recall the guide formula: A 比 B + ___ + Adj (e.g. 科学比地理___有趣).",
          "很 and 非常 are strictly forbidden after 比!",
        ],
        explanation:
          "**更 (gèng — even more)** is legal right before the adjective in a **比** sentence (**科学比地理更有趣**). Putting **很**, **非常**, or **真** after **比** is the single most common accuracy mistake in Year 9 and IGCSE comparisons.",
      },
      {
        id: "school-subjects-facilities-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Which sentence accurately says *\"I think Geography is much easier than Chemistry\"*?",
        options: [
          "我觉得地理比化学很容易。",
          "我觉得地理比化学非常容易。",
          "我觉得地理很比化学容易。",
          "我觉得地理比化学容易得多。",
        ],
        answerIndex: 3,
        hints: [
          "NEVER put 很 or 非常 after 比!",
          "Place 得多 (de duō — 'much more') directly AFTER the adjective 容易.",
        ],
        explanation:
          "**我觉得地理比化学容易得多** follows **A 比 B + Adj + 得多** accurately. All three distractors fall into the forbidden **很 / 非常** trap inside a **比** comparison.",
      },
      {
        id: "school-subjects-facilities-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Which sentence accurately translates *\"Music is not as difficult as Physics\"*?",
        options: [
          "音乐没有物理那么难。",
          "音乐不比物理很难。",
          "音乐比物理没有难。",
          "音乐没有物理很难。",
        ],
        answerIndex: 0,
        hints: [
          "Negative comparison formula: A 没有 B (那么) + Adj.",
          "Never insert 很 before 难, and never mix 比 and 没有 together!",
        ],
        explanation:
          "**音乐没有物理那么难** follows Mandarin's negative comparison pattern **A 没有 B (那么) + Adj** cleanly. Adding **很** (*没有物理很难*) or mixing **比** with **没有** (*比物理没有难*) are frequent exam traps.",
      },
      {
        id: "school-subjects-facilities-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Which tone-marked Pinyin reading of **王老师教我们九年级中文** is completely accurate (watch the verb **教**)?",
        options: [
          "Wáng lǎoshī jiào wǒmen jiǔ niánjí Zhōngwén",
          "Wáng lǎoshī jiāo wǒmen jiǔ niánjí Zhōngwén",
          "Wáng lǎoshī jiǎo wǒmen jiǔ niánjí Zhōngwén",
          "Wáng lǎoshī xiào wǒmen jiǔ niánjí Zhōngwén",
        ],
        answerIndex: 1,
        hints: [
          "Here 教 is the action verb 'to teach' — NOT the noun 教室 (classroom)!",
          "Action verb 教 = 1st tone (jiāo); compound noun 教室 = 4th tone (jiàoshì).",
        ],
        explanation:
          "As the action verb *to teach*, **教** is 1st tone **jiāo**: **Wáng lǎoshī jiāo wǒmen jiǔ niánjí Zhōngwén**. Students often mistakenly read it 4th tone (**jiào**) by analogy with **教室 (jiàoshì — classroom)**.",
      },
      {
        id: "school-subjects-facilities-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "A student writes: *数学老师教的很好，她比地理老师很严格。* How many grammar errors are in this sentence, and what are they?",
        options: [
          "One error: only 教的很好 needs changing to 教地很好.",
          "One error: only 比 needs replacing with 没有.",
          "Zero errors: both 教的很好 and 比……很严格 are accurate.",
          "Two errors: 教的很好 must be 教得很好, and 比……很严格 must drop 很.",
        ],
        answerIndex: 3,
        hints: [
          "Scan after the verb 教 (which de particle evaluates a verb?) and scan right after 比 (is 很 allowed?).",
          "There is an error in EACH clause!",
        ],
        explanation:
          "There are **two classic Band-drop errors**: after a verb, **教的很好** must use degree complement **得** (**教得很好**), and inside a **比** sentence, **很** is forbidden (**她比地理老师严格** / **更严格**). Spotting only one mistake leaves the other error unfixed.",
      },
      {
        id: "school-subjects-facilities-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Read: **考试前虽然有点儿压力，但是打篮球能帮我放松。** What does **压力 (yālì)** mean in this sentence?",
        options: [
          "evening homework",
          "exam grades",
          "pressure / stress",
          "school rules",
        ],
        answerIndex: 2,
        hints: [
          "Notice the contrast: 考试前 (before exams) there is a bit of ___, but playing basketball helps me 放松 (relax).",
          "压 (press) + 力 (force) = pressure / stress.",
        ],
        explanation:
          "**压力 (yālì)** means **pressure / stress**, contrasting naturally with **放松 (relax)** before exams (**考试前**). Homework is **作业** and grades are **成绩** — both common distractors when reading exam-related sentences.",
      },
      {
        id: "school-subjects-facilities-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Which question accurately asks *\"Which subject do you think is the easiest?\"* using the right classifier and superlative?",
        options: [
          "你觉得哪节课比容易？",
          "你觉得哪门课最容易？",
          "你觉得哪门课很最容易？",
          "你觉得哪门课没有容易？",
        ],
        answerIndex: 1,
        hints: [
          "Whole subject → 哪门课 (NOT 哪节课!).",
          "Superlative 'easiest' = 最容易 (NEVER stack 很 before 最!).",
        ],
        explanation:
          "**你觉得哪门课最容易？** pairs the whole-subject classifier **门** (**哪门课**) with the superlative **最容易**. Stacking **很** before **最** (*很最容易*) or using **哪节课** (which period) are classic learner traps.",
      },
      {
        id: "school-subjects-facilities-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Read: **她总是耐心地帮我们改正发音错误。** Why is **地 (de)** — rather than **的** or **得** — used right after **耐心**?",
        options: [
          "地 links an adverbial manner (耐心地, patiently) placed BEFORE a verb (帮).",
          "地 sits directly AFTER a verb to evaluate how well someone teaches.",
          "地 links a possessive pronoun to a noun like 'our Chinese teacher'.",
          "地 replaces 没有 when forming a negative comparison between subjects.",
        ],
        answerIndex: 0,
        hints: [
          "Check what comes right after 地 in 耐心地帮我们: is 帮 a noun or a verb?",
          "Recall the 3-de rule: 的 before nouns, 地 before verbs, 得 after verbs.",
        ],
        explanation:
          "**地 (de)** turns the adjective **耐心 (patient)** into the adverb **耐心地 (patiently)** right **before the verb 帮 (help)**. Using **的** (noun-linker) or **得** (post-verb degree complement) before a verb confuses Mandarin's three structural *de* particles.",
      },
      {
        id: "school-subjects-facilities-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Read: **张老师教生物教得很生动，所以生物比历史更受九年级学生欢迎。** Why is Biology more popular than History with Year 9 students?",
        options: [
          "Biology has no written homework and no end-of-term exams.",
          "Teacher Zhang teaches Biology in a very vivid way.",
          "History lessons are cancelled whenever it rains in Singapore.",
          "Teacher Zhang lets Year 9 students leave school at 2:00 p.m.",
        ],
        answerIndex: 1,
        hints: [
          "Look before 所以 (therefore): 张老师教生物教得很生动.",
          "生动 (shēngdòng) = vivid / lively; 更受欢迎 = even more popular.",
        ],
        explanation:
          "**教得很生动** (*teaches very vividly*, using the **得** complement) is the exact cause before **所以** explaining why Biology is **更受欢迎** (*even more popular*) than History. None of the other options appear in the sentence.",
      },
      {
        id: "school-subjects-facilities-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Which sentence accurately expresses *\"Although our Physics teacher is a bit strict, he is very patient and teaches very well\"*?",
        options: [
          "虽然我们的物理老师有点儿严格，所以他非常耐心，而且教的很好。",
          "因为我们的物理老师严格有点儿，但是他非常耐心，而且教得很好。",
          "虽然我们的物理老师有点儿严格，但是他非常耐心，而且教得很好。",
          "虽然我们的物理老师很比严格，但是他非常耐心，而且教地很好。",
        ],
        answerIndex: 2,
        hints: [
          "Verify FOUR grammar rules: 虽然 pairs with 但是, 有点儿 goes BEFORE 严格, and 教得很好 uses 得!",
          "Eliminate any option with 虽然…所以, 因为…但是, 严格有点儿, or 教的/教地.",
        ],
        explanation:
          "**虽然我们的物理老师有点儿严格，但是他非常耐心，而且教得很好** gets all four rules right: **虽然……但是……**, **有点儿严格**, **非常耐心**, and **教得很好** (with **得**). Mixing **虽然……所以……** or writing **教的很好** drops accuracy marks immediately.",
      },
      {
        id: "school-subjects-facilities-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        question: "Read: **我跟同学的关系都很好，午饭时间我们常在食堂一起聊天儿，放学后一起去运动场踢足球。** What does the writer do with classmates after school?",
        options: [
          "plays football together on the sports field",
          "revises Chinese vocabulary in the library",
          "chats over chicken rice in the canteen",
          "practises piano in the music room",
        ],
        answerIndex: 0,
        hints: [
          "Split the two time markers: 午饭时间 (lunchtime) vs 放学后 (after school).",
          "放学后一起去运动场踢足球 = after school go to the sports field together to play football.",
        ],
        explanation:
          "**放学后一起去运动场踢足球** tells us that after school the writer **plays football together on the sports field** with classmates. Chatting in the canteen (**在食堂一起聊天儿**) happens at **午饭时间** (lunchtime), making it a time-mismatch distractor.",
      },
      {
        id: "school-subjects-facilities-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "Read: **上个学期我觉得化学比生物难得多，但是这个学期李老师耐心地帮我复习以后，我觉得化学没有以前那么难了。** How has the student's view of Chemistry changed?",
        options: [
          "Chemistry now feels much harder than last term because homework increased.",
          "The student dropped Chemistry and switched to studying Geography instead.",
          "Biology used to be much harder than Chemistry, and nothing has changed.",
          "Last term Chemistry felt much harder than Biology, but after Teacher Li's patient help it feels less difficult now.",
        ],
        answerIndex: 3,
        hints: [
          "Contrast 上个学期 (last term: 化学比生物难得多) with 这个学期 (this term: 没有以前那么难了).",
          "Check the turning point: 李老师耐心地帮我复习以后 (after Teacher Li patiently helped me revise).",
        ],
        explanation:
          "Last term (**上个学期**) Chemistry seemed **much harder than Biology** (**比生物难得多**), whereas this term (**这个学期**) after Teacher Li's patient revision help, it feels **not as hard as before** (**没有以前那么难了**). Misreading **没有以前那么难** leads to choosing the opposite trend.",
      },
      {
        id: "school-subjects-facilities-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-timetable",
        question: "Read: **我在唐林读九年级，每天从上午八点到下午三点半上课，一共六节课。星期三下午放学后，我从三点四十五分到四点四十五分在游泳池参加游泳俱乐部。** Which statement is FALSE according to the passage?",
        options: [
          "The student is in Year 9 and attends six lessons every day.",
          "Regular school lessons run from 8:00 a.m. to 3:30 p.m.",
          "The student attends swimming club during Wednesday lunchtime.",
          "Swimming club lasts one hour after school on Wednesday.",
        ],
        answerIndex: 2,
        hints: [
          "Carefully check the time marker for swimming club: 星期三下午放学后，从三点四十五分到四点四十五分.",
          "Does 放学后 (3:45–4:45) match lunchtime or after school?",
        ],
        explanation:
          "Swimming club runs **放学后从三点四十五分到四点四十五分** (*after school from 3:45 to 4:45*), NOT during lunchtime — so stating **during Wednesday lunchtime** is FALSE. All three other statements match **九年级**, **六节课**, and **从上午八点到下午三点半**.",
      },
      {
        id: "school-subjects-facilities-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "school-facilities",
        question: "Read: **以前我们的图书馆在食堂的楼上，地方比较小；今年学校建了一个新图书馆，在体育馆的旁边，不但又宽敞又明亮，而且电脑设备也很先进。** How does the new library differ from the old one?",
        options: [
          "It moved upstairs from the canteen and became noticeably smaller.",
          "It is next to the sports hall, spacious, bright, and has advanced computer equipment.",
          "It stands opposite the swimming pool and serves hot lunches at noon.",
          "It replaced the science lab and only lends Spanish storybooks.",
        ],
        answerIndex: 1,
        hints: [
          "Separate 以前 (in the past: 在食堂的楼上，比较小) from 今年的新图书馆 (this year's new library).",
          "Check the new details: 在体育馆的旁边 + 又宽敞又明亮 + 电脑设备很先进.",
        ],
        explanation:
          "This year's new library (**新图书馆**) is **next to the sports hall** (**在体育馆的旁边**), **spacious and bright** (**又宽敞又明亮**), and has **advanced computer equipment** (**电脑设备也很先进**). Saying it is *upstairs from the canteen and smaller* falls for the trap of quoting the old library (**以前**) instead of the new one.",
      },
      {
        id: "school-subjects-facilities-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "Read: **在所有科目里，我最擅长中文和电脑。虽然中文写汉字比英文难一点儿，但是中文老师既幽默又认真，而且学中文在新加坡非常实用。** Which statement is directly supported by the text?",
        options: [
          "The student struggles with Computing and thinks Chinese is impractical in Singapore.",
          "The student finds writing Chinese characters much easier than writing English.",
          "The Chinese teacher is strict and impatient, so the student dislikes Chinese.",
          "Writing Chinese characters is a bit harder than English, yet the student excels at Chinese and values its practicality in Singapore.",
        ],
        answerIndex: 3,
        hints: [
          "Check three details: 最擅长中文和电脑, 写汉字比英文难一点儿, and 在新加坡非常实用.",
          "既幽默又认真 = both humorous and conscientious (positive traits!).",
        ],
        explanation:
          "The passage states the student is **最擅长中文和电脑** (*best at Chinese and Computing*), acknowledges **写汉字比英文难一点儿** (*writing Hanzi is a bit harder than English*), and values how **实用** (*practical*) Chinese is in Singapore. Every other choice contradicts either **擅长**, **难一点儿**, or **幽默又认真**.",
      },
      {
        id: "school-subjects-facilities-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        question: "A Year 9 student wants to upgrade *我喜欢唐林，学校很大，老师很好* into a Band A IGCSE closing with balanced reflection and a Year 10 plan. Which sentence achieves this best?",
        options: [
          "虽然在唐林学习作业不少，但是设施先进、老师教得很好；明年十年级我打算选修中文和设计。",
          "唐林很大，老师很好，每天我们上课从八点到三点半，我每天学习六门课。",
          "我们学校有图书馆、食堂、礼堂和游泳池，我觉得数学比历史很难，老师教的很好。",
          "昨天午饭时间我在食堂吃了鸡饭，然后下午我打篮球在体育馆，我很喜欢学校。",
        ],
        answerIndex: 0,
        hints: [
          "Look for THREE Band A markers with ZERO grammar errors: balanced 虽然……但是……, degree complement 教得很好, and future Year 10 选修 plan.",
          "Check the other choices for forbidden traps like 上课从……, 六门课, 比……很难, 教的很好, or 打篮球在体育馆!",
        ],
        explanation:
          "**虽然在唐林学习作业不少，但是设施先进、老师教得很好；明年十年级我打算选修中文和设计** unites balanced contrast (**虽然……但是……**), **教得很好** (with **得**), and a crisp future plan (**明年……打算选修**) with zero errors. The distractors contain classic Band-drop errors (**上课从……**, **六门课**, **比历史很难**, **教的很好**, **打篮球在体育馆**).",
      },
    ],
  },
];

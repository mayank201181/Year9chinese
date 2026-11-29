// Audited extended written practice bank for Year 9 Mandarin Chinese — School Subjects & Facilities (学校科目与设施)
// 2 written papers × 10 questions = 20 written questions. Simplified Chinese (简体中文) with tone-marked Pinyin throughout.
import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "school-subjects-facilities-p3",
    title: "Written Paper 3 — Subjects, Timetables & Campus Locations",
    questions: [
      {
        id: "school-subjects-facilities-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "school-subjects-opinions",
        marks: 2,
        question:
          "Explain the difference between the two Mandarin classifiers used for school classes (whole curriculum subjects versus single timetable periods), and give ONE accurate Simplified Chinese phrase with tone-marked Pinyin for each.",
        hints: [
          "Visualise a doorway into an entire field of study versus a bamboo joint slicing a school day into 50-minute slots.",
          "Remember that standalone 2 before either classifier is always 两 (liǎng).",
        ],
        modelAnswer:
          "Use 门 (mén) to count whole curriculum subjects or courses — for example, 十门科目 (shí mén kēmù — ten subjects) or 两门外语 (liǎng mén wàiyǔ — two foreign languages). Use 节 (jié) to count individual timetable periods — for example, 每天六节课 (měitiān liù jié kè — six lessons every day) or 第一节课 (dì yī jié kè — Period 1).",
        markScheme: [
          {
            point: "Explains that 门 (mén) counts whole subjects/courses and gives an accurate example",
            keywords: ["门", "mén"],
          },
          {
            point: "Explains that 节 (jié) counts individual timetable periods and gives an accurate example",
            keywords: ["节", "jié"],
          },
        ],
        commonError:
          "Swapping the two classifiers (*每天六门课* or *十节科目*), or defaulting to the generic classifier 个.",
      },
      {
        id: "school-subjects-facilities-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "school-subjects-opinions",
        marks: 2,
        question:
          "Translate into Simplified Chinese with tone-marked Pinyin: *\"I study French and Design. I think Design is very practical.\"* (Remember Mandarin's rule before adjectives!)",
        hints: [
          "French = 法文 (Fǎwén); Design = 设计 (shèjì); practical = 实用 (shíyòng).",
          "Use 我觉得 + Subject + 很/非常 + Adj — NEVER insert 是 before an adjective!",
        ],
        modelAnswer:
          "我学习法文和设计。我觉得设计很实用。(Wǒ xuéxí Fǎwén hé shèjì. Wǒ juéde shèjì hěn shíyòng.)",
        markScheme: [
          {
            point: "Translates 'I study French and Design' accurately (我学习法文和设计)",
            keywords: ["法文", "设计", "fǎwén", "shèjì"],
          },
          {
            point: "Expresses the opinion cleanly with 实用 and no 是 (我觉得设计很实用 / 非常实用)",
            keywords: ["很实用", "非常实用", "shíyòng"],
          },
        ],
        commonError:
          "Translating English *is* literally with 是 (*我觉得设计是很实用*) or confusing 设计 (Design) with 计算机 (Computer Science).",
      },
      {
        id: "school-subjects-facilities-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "school-timetable",
        marks: 3,
        question:
          "Distinguish the two pairs of Mandarin school-schedule verbs: (a) starting and finishing the whole school day, versus (b) starting and finishing a single lesson. Write all FOUR verbs in Simplified Chinese with tone-marked Pinyin, and use ONE in a short sentence.",
        hints: [
          "Pair 1 uses 学 (xué — school); Pair 2 uses 课 (kè — individual lesson).",
          "Match 上 (go to / begin) with 放 (dismiss school) for the whole day, and 上 / 下 for a single class.",
        ],
        modelAnswer:
          "Whole school day: 上学 (shàngxué — go to school) and 放学 (fàngxué — finish school for the day). Single class period: 上课 (shàngkè — start/attend a lesson) and 下课 (xiàkè — finish a lesson). Example: 我们下午三点半放学以后，我去参加课外活动。(Wǒmen xiàwǔ sān diǎn bàn fàngxué yǐhòu, wǒ qù cānjiā kèwài huódòng.)",
        markScheme: [
          {
            point: "Accurately gives the whole-day pair 上学 (shàngxué) and 放学 (fàngxué)",
            keywords: ["上学", "放学", "shàngxué", "fàngxué"],
          },
          {
            point: "Accurately gives the single-lesson pair 上课 (shàngkè) and 下课 (xiàkè)",
            keywords: ["上课", "下课", "shàngkè", "xiàkè"],
          },
          {
            point: "Uses one of the four verbs naturally in a complete Mandarin sentence with time context",
            keywords: ["三点半", "八点", "十点", "以后", "sān diǎn bàn", "bā diǎn"],
          },
        ],
        commonError:
          "Writing 下课 when meaning finishing the entire school day (放学), or using 放学 at morning break after Period 2.",
      },
      {
        id: "school-subjects-facilities-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "school-timetable",
        marks: 3,
        question:
          "Translate into Simplified Chinese with tone-marked Pinyin: *\"On Wednesday morning, Period 1 is Chinese and Period 2 is Chemistry. Morning break is at 10:15.\"*",
        hints: [
          "Use Mandarin's big-to-small time order: 星期三上午 + ordinal lesson 第 + Number + 节课.",
          "Chemistry = 化学 (huàxué); 10:15 = 十点一刻 (shí diǎn yí kè); morning break = 课间休息 (kèjiān xiūxi).",
        ],
        modelAnswer:
          "星期三上午第一节课是中文，第二节课是化学，十点一刻是课间休息。(Xīngqīsān shàngwǔ dì yī jié kè shì Zhōngwén, dì èr jié kè shì huàxué, shí diǎn yí kè shì kèjiān xiūxi.)",
        markScheme: [
          {
            point: "Uses big-to-small time order and Period 1 Chinese accurately (星期三上午第一节课是中文)",
            keywords: ["星期三", "第一节课", "中文", "dì yī jié kè"],
          },
          {
            point: "Translates Period 2 Chemistry accurately (第二节课是化学)",
            keywords: ["第二节课", "化学", "huàxué"],
          },
          {
            point: "Translates 10:15 morning break accurately (十点一刻是课间休息)",
            keywords: ["十点一刻", "课间休息", "shí diǎn yí kè", "kèjiān xiūxi"],
          },
        ],
        commonError:
          "Writing 第一门课 instead of 第一节课 for a timetable slot, or writing 十点三刻 (10:45) instead of 十点一刻 (10:15).",
      },
      {
        id: "school-subjects-facilities-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "school-facilities",
        marks: 3,
        question:
          "Mandarin campus facilities end in informative building suffixes. Choose THREE different suffixes from the study guide, state each suffix's meaning with tone-marked Pinyin, and give ONE campus facility example for each.",
        hints: [
          "Recall the five suffix families: specialist room, large indoor hall/pavilion, big communal hall, open outdoor field, and pool.",
          "Examples include 科学实验室 / 电脑室, 图书馆 / 体育馆, 食堂 / 礼堂, 运动场 / 操场, and 游泳池.",
        ],
        modelAnswer:
          "1) 室 (shì) = specialist room, e.g. 科学实验室 (kēxué shíyànshì — science lab) or 电脑室 (diànnǎoshì — ICT suite). 2) 馆 (guǎn) = large indoor public or sports hall, e.g. 图书馆 (túshūguǎn — library) or 体育馆 (tǐyùguǎn — sports hall). 3) 堂 (táng) = big communal hall, e.g. 食堂 (shítáng — canteen) and 礼堂 (lǐtáng — assembly hall). (Other valid families: 场 chǎng = outdoor field, 运动场; 池 chí = pool, 游泳池.)",
        markScheme: [
          {
            point: "Identifies specialist-room suffix 室 (shì) with an accurate campus room example",
            keywords: ["实验室", "教室", "电脑室", "音乐室", "艺术室", "保健室"],
          },
          {
            point: "Identifies large indoor hall suffix 馆 (guǎn) with an accurate example (图书馆 / 体育馆)",
            keywords: ["图书馆", "体育馆", "túshūguǎn", "tǐyùguǎn"],
          },
          {
            point: "Identifies a third distinct suffix family (堂, 场, or 池) with an accurate campus example",
            keywords: ["食堂", "礼堂", "运动场", "操场", "游泳池", "shítáng", "lǐtáng", "yóuyǒngchí"],
          },
        ],
        commonError:
          "Confusing 馆 (indoor gym, 体育馆) with 场 (outdoor sports field, 运动场 / 操场) or swapping 食堂 and 礼堂.",
      },
      {
        id: "school-subjects-facilities-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "school-facilities",
        marks: 3,
        question:
          "Translate these three campus tour sentences into Simplified Chinese with tone-marked Pinyin:\n1. *\"The music room is next to the assembly hall.\"*\n2. *\"The computer room is upstairs from the science lab.\"*\n3. *\"In the middle of the campus there is a very big swimming pool.\"*",
        hints: [
          "Sentences 1 and 2 use A 在 B 的 + Position (旁边, 楼上) — watch 礼堂 vs 食堂!",
          "Sentence 3 states existence, so open directly with Place (校园中间) + 有 + Facility.",
        ],
        modelAnswer:
          "1. 音乐室在礼堂的旁边。(Yīnyuèshì zài lǐtáng de pángbiān.) 2. 电脑室在科学实验室的楼上。(Diànnǎoshì zài kēxué shíyànshì de lóushàng.) 3. 校园中间有一个很大的游泳池。(Xiàoyuán zhōngjiān yǒu yí ge hěn dà de yóuyǒngchí.)",
        markScheme: [
          {
            point: "Translates Sentence 1 accurately with 音乐室, 礼堂 (not 食堂), and 旁边",
            keywords: ["音乐室", "礼堂", "旁边", "yīnyuèshì", "lǐtáng"],
          },
          {
            point: "Translates Sentence 2 accurately with 电脑室, (科学)实验室, and 楼上",
            keywords: ["电脑室", "实验室", "楼上", "diànnǎoshì", "lóushàng"],
          },
          {
            point: "Translates Sentence 3 with the existence pattern 校园中间有一个很大的游泳池",
            keywords: ["校园中间", "游泳池", "xiàoyuán zhōngjiān", "yóuyǒngchí"],
          },
        ],
        commonError:
          "Writing 食堂 instead of 礼堂 for assembly hall, pronouncing 音乐室 as *yīnlèshì*, or putting 游泳池 before 有 in Sentence 3.",
      },
      {
        id: "school-subjects-facilities-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "school-timetable",
        marks: 4,
        question:
          "Translate into Simplified Chinese with tone-marked Pinyin: *\"Every Tuesday afternoon I have two PE lessons from 2:00 p.m. to 3:30 p.m. After school finishes, I spend one hour doing homework at home.\"* (Watch the number two in both places!)",
        hints: [
          "Both '2:00' (两点) and 'two PE lessons' (两节体育课) MUST use 两 (liǎng), NEVER 二!",
          "Put the 从两点到三点半 time span BEFORE the verb 上两节体育课.",
          "After school finishes = 放学以后; spend one hour doing homework = 花一个小时做作业.",
        ],
        modelAnswer:
          "每个星期二下午，我从两点到三点半上两节体育课。放学以后，我在家花一个小时做作业。(Měi ge xīngqī'èr xiàwǔ, wǒ cóng liǎng diǎn dào sān diǎn bàn shàng liǎng jié tǐyù kè. Fàngxué yǐhòu, wǒ zài jiā huā yí ge xiǎoshí zuò zuòyè.)",
        markScheme: [
          {
            point: "Places Tuesday afternoon and 从两点到三点半 (using 两点) before the verb",
            keywords: ["星期二", "从两点", "到三点半", "liǎng diǎn"],
          },
          {
            point: "Uses 两节体育课 accurately (两 + period classifier 节 + 体育课)",
            keywords: ["两节体育课", "两节课", "liǎng jié tǐyù kè"],
          },
          {
            point: "Translates 'after school finishes' with 放学以后 / 放学后 (not 下课)",
            keywords: ["放学以后", "放学后", "fàngxué"],
          },
          {
            point: "Expresses spending one hour doing homework at home accurately (在家花一个小时做作业)",
            keywords: ["一个小时", "做作业", "yí ge xiǎoshí", "zuò zuòyè"],
          },
        ],
        commonError:
          "Writing 二点 or 二节体育课 instead of 两点 and 两节体育课, or placing 从两点到三点半 after the verb.",
      },
      {
        id: "school-subjects-facilities-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "school-facilities",
        marks: 4,
        question:
          "Find and explain ALL FOUR errors in this campus-tour paragraph, then write the fully corrected Simplified Chinese version with tone-marked Pinyin:\n*星期一上午我们在食堂开周会。午饭时间我吃鸡饭在礼堂。下午下雨的时候，我们打篮球在体育馆。*",
        hints: [
          "Check the two communal halls ending in 堂: which one starts with 食 (food) and which one starts with 礼 (ceremony)?",
          "Check STPVO word order in BOTH sentence 2 and sentence 3: where must 在 + Facility stand relative to 吃鸡饭 and 打篮球?",
        ],
        modelAnswer:
          "1) Change 食堂 to 礼堂 in Sentence 1 because weekly assembly (开周会) takes place in the assembly hall (礼堂, 礼 = ceremony). 2) Change 礼堂 to 食堂 in Sentence 2 because students eat lunch (吃鸡饭) in the canteen (食堂, 食 = food). 3) Fix STPVO in Sentence 2 by moving 在食堂 BEFORE 吃鸡饭. 4) Fix STPVO in Sentence 3 by moving 在体育馆 BEFORE 打篮球. Corrected paragraph: 星期一上午我们在礼堂开周会。午饭时间我在食堂吃鸡饭。下午下雨的时候，我们在体育馆打篮球。(Xīngqīyī shàngwǔ wǒmen zài lǐtáng kāi zhōuhuì. Wǔfàn shíjiān wǒ zài shítáng chī jīfàn. Xiàwǔ xiàyǔ de shíhou, wǒmen zài tǐyùguǎn dǎ lánqiú.)",
        markScheme: [
          {
            point: "Corrects Sentence 1 to 在礼堂开周会 (assembly hall for assembly)",
            keywords: ["在礼堂开周会", "zài lǐtáng kāi zhōuhuì"],
          },
          {
            point: "Explains the 食堂 (canteen / food) vs 礼堂 (assembly hall / ceremony) swap",
            keywords: ["canteen", "assembly hall", "ceremony"],
          },
          {
            point: "Corrects BOTH facility choice and STPVO in Sentence 2 to 在食堂吃鸡饭",
            keywords: ["在食堂吃鸡饭", "在食堂吃午饭", "zài shítáng chī"],
          },
          {
            point: "Corrects STPVO word order in Sentence 3 to 在体育馆打篮球",
            keywords: ["在体育馆打篮球", "zài tǐyùguǎn dǎ lánqiú"],
          },
        ],
        commonError:
          "Spotting the 食堂/礼堂 vocabulary swap while overlooking the English-style trailing locations (*吃鸡饭在……* and *打篮球在体育馆*).",
      },
      {
        id: "school-subjects-facilities-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "school-subjects-opinions",
        marks: 4,
        question:
          "Write a short Mandarin reply (Simplified Chinese + tone-marked Pinyin) to a pen pal asking which subjects you are good at and what you plan to take in Year 10. You must include:\n- TWO subjects you are good at using the accurate verb for *'to be good at'*\n- ONE subject you are not very good at, with a brief reason\n- a paired *'besides … also …'* sentence naming two foreign languages\n- your Year 10 elective choices using a clear future time marker",
        hints: [
          "To be good at = 擅长 (shàncháng); not very good at = 不太擅长 (bú tài shàncháng).",
          "Use 除了……以外，我还…… to pair two foreign languages (e.g. 中文 and 西班牙文 / 法文).",
          "Close with 明年十年级我打算选修…….",
        ],
        modelAnswer:
          "我比较擅长中文和地理，因为我对语言和世界各地的气候很感兴趣，可是我不太擅长物理，因为物理公式有点儿难。除了中文以外，我还学习西班牙文。明年十年级我打算选修中文、地理和计算机，因为这三门课既有趣又实用。(Wǒ bǐjiào shàncháng Zhōngwén hé dìlǐ, yīnwèi wǒ duì yǔyán hé shìjiè gèdì de qìhòu hěn gǎn xìngqù, kěshì wǒ bú tài shàncháng wùlǐ, yīnwèi wùlǐ gōngshì yǒudiǎnr nán. Chúle Zhōngwén yǐwài, wǒ hái xuéxí Xībānyáwén. Míngnián shí niánjí wǒ dǎsuàn xuǎnxiū Zhōngwén, dìlǐ hé jìsuànjī, yīnwèi zhè sān mén kè jì yǒuqù yòu shíyòng.)",
        markScheme: [
          {
            point: "Names two stronger subjects accurately using 擅长 (shàncháng)",
            keywords: ["擅长", "shàncháng"],
          },
          {
            point: "States one weaker subject with 不太擅长 and gives a reason using 因为",
            keywords: ["不太擅长", "因为", "bú tài shàncháng", "yīnwèi"],
          },
          {
            point: "Uses paired 除了……以外，……还…… with two foreign languages",
            keywords: ["除了", "以外", "chúle", "yǐwài"],
          },
          {
            point: "Adds Year 10 future elective plan using 明年 / 打算 / 选修",
            keywords: ["选修", "打算", "xuǎnxiū", "dǎsuàn"],
          },
        ],
        commonError:
          "Omitting 以外 or 还 in 除了……以外，还……, or using 节 instead of 门 when counting elective subjects.",
      },
      {
        id: "school-subjects-facilities-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "school-facilities",
        marks: 4,
        question:
          "Write a 60–80 character Mandarin welcome message to a new Year 9 classmate introducing your school campus (Simplified Chinese + tone-marked Pinyin). Include:\n- ONE existence sentence (*Place + 有 + Facility*) highlighting a standout sports or study venue\n- ONE location sentence (*A 在 B 的 + Position*) telling them where to find the medical room or teachers' office\n- TWO STPVO campus activity sentences (one for rainy-day sport and one for lunch or library study)\n- TWO top-band adjectives praising the classrooms or campus facilities",
        hints: [
          "Existence: 校园中间有一个五十米长的游泳池 (or 学校里有一个现代的图书馆).",
          "Location: 保健室在体育馆的旁边 / 老师办公室在图书馆的楼下.",
          "Praise with 现代, 宽敞, 明亮, or 先进, and keep 在 + Facility BEFORE every verb!",
        ],
        modelAnswer:
          "欢迎来我们学校！我们的教室又宽敞又明亮，设备非常先进。校园中间有一个五十米长的游泳池，保健室在图书馆的楼下，如果上课时头疼可以去那里休息。午饭时间我们常在食堂吃午饭，下雨的时候就在体育馆打篮球。(Huānyíng lái wǒmen xuéxiào! Wǒmen de jiàoshì yòu kuānchang yòu míngliàng, shèbèi fēicháng xiānjìn. Xiàoyuán zhōngjiān yǒu yí ge wǔshí mǐ cháng de yóuyǒngchí, bǎojiànshì zài túshūguǎn de lóuxià, rúguǒ shàngkè shí tóuténg kěyǐ qù nàlǐ xiūxi. Wǔfàn shíjiān wǒmen cháng zài shítáng chī wǔfàn, xiàyǔ de shíhou jiù zài tǐyùguǎn dǎ lánqiú.)",
        markScheme: [
          {
            point: "Uses Place + 有 + Facility to highlight a standout venue (游泳池 / 图书馆 / 运动场)",
            keywords: ["游泳池", "图书馆", "运动场", "yóuyǒngchí", "túshūguǎn"],
          },
          {
            point: "Gives the relative location of 保健室 (medical room) or 办公室 (staff office)",
            keywords: ["保健室", "办公室", "bǎojiànshì", "bàngōngshì"],
          },
          {
            point: "Includes two accurate STPVO activity sentences (在体育馆 + sport, 在食堂 / 在图书馆 + activity)",
            keywords: ["在体育馆", "在食堂", "在图书馆", "zài tǐyùguǎn", "zài shítáng"],
          },
          {
            point: "Uses top-band facility adjectives (现代 / 宽敞 / 明亮 / 先进)",
            keywords: ["宽敞", "明亮", "先进", "现代", "kuānchang", "míngliàng", "xiānjìn"],
          },
        ],
        commonError:
          "Using 在 instead of 有 in the existence sentence (*游泳池有在校园中间*) or putting 在体育馆 after 打篮球.",
      },
    ],
  },
  {
    id: "school-subjects-facilities-p4",
    title: "Written Paper 4 — Comparisons, Teachers & Tanglin School Life",
    questions: [
      {
        id: "school-subjects-facilities-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "comparing-subjects-teachers",
        marks: 2,
        question:
          "Translate into Simplified Chinese with tone-marked Pinyin (avoiding the forbidden *very* trap!): *\"Geography is much easier than Chemistry.\"*",
        hints: [
          "Use A 比 B + Adj + 得多 (de duō — 'much more'), with ZERO 很 or 非常!",
          "Geography = 地理 (dìlǐ); Chemistry = 化学 (huàxué); easy = 容易 (róngyì).",
        ],
        modelAnswer:
          "地理比化学容易得多。(Dìlǐ bǐ huàxué róngyì de duō.)",
        markScheme: [
          {
            point: "Sets up A 比 B cleanly with Geography and Chemistry (地理比化学) and no 很",
            keywords: ["地理比化学", "dìlǐ bǐ huàxué"],
          },
          {
            point: "Expresses 'much easier' accurately using 容易得多 (róngyì de duō)",
            keywords: ["容易得多", "róngyì de duō"],
          },
        ],
        commonError:
          "Inserting 很 or 非常 after 比 (*地理比化学很容易* / *非常容易*), which loses accuracy marks immediately.",
      },
      {
        id: "school-subjects-facilities-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "comparing-subjects-teachers",
        marks: 2,
        question:
          "Explain the Mandarin tone difference between the verb *'to teach'* (as in *teach Physics*) and the noun *'classroom'*. Write BOTH phrases in Simplified Chinese with accurate tone-marked Pinyin.",
        hints: [
          "教 is a polyphone: compare 1st tone (action verb) with 4th tone (compound noun).",
          "Physics = 物理 (wùlǐ); room suffix = 室 (shì).",
        ],
        modelAnswer:
          "As a standalone action verb meaning 'to teach', 教 is 1st tone (jiāo): 教物理 (jiāo wùlǐ — teach Physics). Inside the noun 'classroom', 教 is 4th tone (jiào): 教室 (jiàoshì — classroom).",
        markScheme: [
          {
            point: "Identifies 1st tone jiāo for the verb 'to teach' and writes 教物理 (jiāo wùlǐ)",
            keywords: ["教物理", "jiāo wùlǐ", "jiāo"],
          },
          {
            point: "Identifies 4th tone jiào for 'classroom' and writes 教室 (jiàoshì)",
            keywords: ["教室", "jiàoshì"],
          },
        ],
        commonError:
          "Reading both words with the same tone (*jiāoshì* for classroom or *jiào wùlǐ* for teaching Physics).",
      },
      {
        id: "school-subjects-facilities-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        marks: 3,
        question:
          "Translate these three comparison sentences into Simplified Chinese with tone-marked Pinyin:\n1. *\"Science is even more interesting than Geography.\"*\n2. *\"Spanish is not as difficult as Chinese.\"*\n3. *\"Of all the subjects, I like Drama best.\"*",
        hints: [
          "Sentence 1 uses A 比 B + 更 (gèng) + Adj (no 很!).",
          "Sentence 2 uses A 没有 B (那么) + Adj.",
          "Sentence 3 uses 在所有科目里 + superlative 最喜欢 + 戏剧 (xìjù).",
        ],
        modelAnswer:
          "1. 科学比地理更有趣。(Kēxué bǐ dìlǐ gèng yǒuqù.) 2. 西班牙文没有中文那么难。(Xībānyáwén méiyǒu Zhōngwén nàme nán.) 3. 在所有科目里，我最喜欢戏剧。(Zài suǒyǒu kēmù lǐ, wǒ zuì xǐhuan xìjù.)",
        markScheme: [
          {
            point: "Translates Sentence 1 accurately with 科学比地理更有趣 / 更有意思",
            keywords: ["科学比地理", "更有趣", "更有意思", "gèng yǒuqù"],
          },
          {
            point: "Translates Sentence 2 accurately with 西班牙文没有中文(那么)难",
            keywords: ["西班牙文没有中文", "没有中文", "méiyǒu zhōngwén"],
          },
          {
            point: "Translates Sentence 3 accurately with 最喜欢戏剧",
            keywords: ["最喜欢戏剧", "戏剧", "zuì xǐhuan xìjù"],
          },
        ],
        commonError:
          "Writing *科学比地理很有趣*, *西班牙文不比中文很难*, or forgetting 戏剧 (xìjù) for Drama.",
      },
      {
        id: "school-subjects-facilities-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        marks: 3,
        question:
          "Explain when to use each of Mandarin's three structural *de* particles in school-life writing (linking to nouns, modifying a verb from in front, and evaluating a verb from right behind), and write ONE full teacher-description sentence in Simplified Chinese with tone-marked Pinyin that uses ALL THREE correctly.",
        hints: [
          "Map each slot: noun modifier → 的; adverbial manner before a verb → 地; degree complement right after a verb → 得.",
          "Example frame: 我们的中文老师耐心地帮我们复习，而且教得很好。",
        ],
        modelAnswer:
          "Use 的 before nouns (possessives/adjectives, e.g. 我们的中文老师), 地 right before a verb to show manner (e.g. 耐心地帮我们 — patiently helps us), and 得 right after a verb to evaluate degree or quality (e.g. 教得很好 — teaches very well). Sentence: 我们的中文老师总是耐心地帮我们复习，而且教得很好。(Wǒmen de Zhōngwén lǎoshī zǒngshì nàixīn de bāng wǒmen fùxí, érqiě jiāo de hěn hǎo.)",
        markScheme: [
          {
            point: "Explains and accurately uses noun-linking 的 (e.g. 我们的中文老师 / 我们的老师)",
            keywords: ["我们的", "的老师", "wǒmen de"],
          },
          {
            point: "Explains and accurately uses pre-verb manner 地 (e.g. 耐心地 / 认真地)",
            keywords: ["耐心地", "认真地", "nàixīn de", "rènzhēn de"],
          },
          {
            point: "Explains and accurately uses post-verb degree complement 得 (e.g. 教得很好 / 讲得很清楚)",
            keywords: ["教得很好", "讲得很清楚", "jiāo de hěn hǎo", "jiǎng de hěn qīngchu"],
          },
        ],
        commonError:
          "Using 的 in all three slots (*教的很好*, *耐心的帮*), which is the most frequent particle error in Year 9 essays.",
      },
      {
        id: "school-subjects-facilities-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        marks: 3,
        question:
          "Read this student comment and answer all three questions in English:\n**王老师虽然布置的数学作业不少，而且平时有点儿严格，但是她讲题讲得很清楚，下课后还常常在办公室耐心地帮我们复习，所以这个学期我的数学成绩提高了很多。**\n1. What two challenging points about Teacher Wang does the student mention?\n2. What two things does Teacher Wang do to support her students?\n3. What outcome has this had for the student this term?",
        hints: [
          "Check 作业不少 carefully: 不少 literally means 'not few' (= quite a lot!), and 严格 = strict.",
          "After 但是, decode 讲题讲得很清楚 and 在办公室耐心地帮我们复习.",
          "Final clause after 所以: 数学成绩提高了很多 (成绩 = grades; 提高 = improve).",
        ],
        modelAnswer:
          "1. Teacher Wang sets quite a lot of Maths homework (作业不少) and is usually a bit strict (有点儿严格). 2. She explains Maths questions very clearly in class (讲题讲得很清楚) and often patiently helps students revise in her office after class (下课后常常在办公室耐心地帮我们复习). 3. As a result, the student's Maths grades improved a lot this term (这个学期我的数学成绩提高了很多).",
        markScheme: [
          {
            point: "Identifies both challenges: sets quite a lot of homework and is a bit strict",
            keywords: ["strict", "homework"],
          },
          {
            point: "Identifies both positive actions: explains clearly and patiently helps students revise in her office",
            keywords: ["clearly", "patiently", "office"],
          },
          {
            point: "Identifies the result: the student's Maths grades/results improved a lot this term",
            keywords: ["grades", "improved", "results"],
          },
        ],
        commonError:
          "Misreading 不少 as 'very little / none' instead of 'quite a lot', or missing 办公室 (staff office).",
      },
      {
        id: "school-subjects-facilities-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        marks: 3,
        question:
          "Explain the subtle difference in implication between saying *\"Maths is harder than History\"* with Mandarin's direct comparison word versus saying *\"History is not as hard as Maths\"* with Mandarin's negative comparison pattern. Write BOTH sentences in Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "Sentence 1: A 比 B + Adj (no 很!). Sentence 2: A 没有 B (那么) + Adj.",
          "Think about which structure explicitly presupposes that Maths really IS genuinely difficult.",
        ],
        modelAnswer:
          "Direct comparison: 数学比历史难 (Shùxué bǐ lìshǐ nán — Maths is harder than History). Negative comparison: 历史没有数学那么难 (Lìshǐ méiyǒu shùxué nàme nán — History is not as hard as Maths). The subtle difference is that 历史没有数学那么难 explicitly implies that Maths genuinely is difficult, whereas 数学比历史难 only ranks their relative difficulty (both could still be fairly manageable).",
        markScheme: [
          {
            point: "Writes the direct comparison accurately with no 很 (数学比历史难)",
            keywords: ["数学比历史难", "shùxué bǐ lìshǐ nán"],
          },
          {
            point: "Writes the negative comparison accurately (历史没有数学那么难 / 历史没有数学难)",
            keywords: ["历史没有数学", "lìshǐ méiyǒu shùxué"],
          },
          {
            point: "Explains the nuance: 没有……那么…… implies Maths genuinely/actually is hard",
            keywords: ["genuinely", "implies", "actually"],
          },
        ],
        commonError:
          "Writing *数学比历史很难* or reversing the two subjects inside the 没有 sentence (*数学没有历史那么难*).",
      },
      {
        id: "school-subjects-facilities-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-subjects-teachers",
        marks: 4,
        question:
          "Find and explain ALL FOUR errors in this subject-and-teacher paragraph, then write the fully corrected Simplified Chinese version with tone-marked Pinyin:\n*我觉得物理比生物很难。虽然物理老师严格有点儿，所以他非常友善，而且教的很好。*",
        hints: [
          "Error 1: Scan right after 比 — what adverb is strictly forbidden?",
          "Error 2: Check where 有点儿 sits relative to an adjective (严格).",
          "Errors 3 & 4: Check the connector that pairs with 虽然, and check the de particle right after the verb 教!",
        ],
        modelAnswer:
          "1) Remove 很 after 比 — write 物理比生物难 (or 物理比生物更难 / 难一点儿). 2) Move 有点儿 BEFORE 严格 → 有点儿严格. 3) Replace 所以 with 但是 (or 可是) to pair properly with 虽然. 4) Change 教的很好 to 教得很好 using post-verb degree complement 得. Corrected version: 我觉得物理比生物难一点儿。虽然物理老师有点儿严格，但是他非常友善，而且教得很好。(Wǒ juéde wùlǐ bǐ shēngwù nán yìdiǎnr. Suīrán wùlǐ lǎoshī yǒudiǎnr yángé, dànshì tā fēicháng yǒushàn, érqiě jiāo de hěn hǎo.)",
        markScheme: [
          {
            point: "Removes forbidden 很 after 比 (物理比生物难 / 难一点儿 / 更难)",
            keywords: ["物理比生物难", "物理比生物更难", "wùlǐ bǐ shēngwù nán", "wùlǐ bǐ shēngwù gèng nán"],
          },
          {
            point: "Fixes adverb position to 有点儿严格 (yǒudiǎnr yángé)",
            keywords: ["有点儿严格", "yǒudiǎnr yángé"],
          },
          {
            point: "Replaces 所以 with 但是 or 可是 to pair with 虽然",
            keywords: ["但是", "可是", "dànshì", "kěshì"],
          },
          {
            point: "Fixes post-verb particle to 教得很好 (jiāo de hěn hǎo)",
            keywords: ["教得很好", "jiāo de hěn hǎo"],
          },
        ],
        commonError:
          "Spotting 比……很难 and 教的很好 while missing 严格有点儿 → 有点儿严格 or 虽然……所以…… → 虽然……但是…….",
      },
      {
        id: "school-subjects-facilities-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "school-timetable",
        marks: 4,
        question:
          "Read this Year 9 diary extract and answer all four questions in English:\n**昨天是星期四，我早上七点十分坐校车去上学。上午我们有中文、数学、物理和地理四节课，十点一刻有二十分钟课间休息。午饭时间我在食堂和朋友吃了鸡饭。下午三点半放学以后，我从三点四十五分到四点四十五分在体育馆参加了羽毛球课外活动，回家后又花了一个小时复习下星期的化学考试。**\n1. How and at what time did the writer travel to school?\n2. Name all FOUR morning subjects and state when morning break started and how long it lasted.\n3. Where, when, and for how long did the writer take part in the after-school club?\n4. What did the writer spend an hour doing after returning home?",
        hints: [
          "Q1: 七点十分 = 7:10; 坐校车 = take the school bus.",
          "Q2: Decode 中文, 数学, 物理, 地理 + 十点一刻 (10:15) + 二十分钟 (20 minutes).",
          "Q3 & Q4: 体育馆 = sports hall; 羽毛球 = badminton; 从三点四十五分到四点四十五分 = 3:45 to 4:45; 复习下星期的化学考试 = revise for next week's Chemistry exam.",
        ],
        modelAnswer:
          "1. The writer took the school bus at 7:10 a.m. 2. The four morning subjects were Chinese, Maths, Physics, and Geography; morning break started at 10:15 a.m. and lasted 20 minutes. 3. The writer played badminton in the sports hall from 3:45 p.m. to 4:45 p.m. (for one hour). 4. After getting home, the writer spent an hour revising for next week's Chemistry exam.",
        markScheme: [
          {
            point: "States travel by school bus at 7:10 a.m.",
            keywords: ["7:10", "bus"],
          },
          {
            point: "Lists all four morning subjects (Chinese, Maths, Physics, Geography) plus 10:15 break for 20 minutes",
            keywords: ["physics", "geography", "10:15", "20"],
          },
          {
            point: "Gives badminton CCA details: in the sports hall from 3:45 to 4:45 (1 hour)",
            keywords: ["sports hall", "badminton", "3:45", "4:45"],
          },
          {
            point: "Identifies evening task: revising for next week's Chemistry exam",
            keywords: ["chemistry", "revis"],
          },
        ],
        commonError:
          "Confusing 物理 (Physics) with 生物 (Biology) or 化学 (Chemistry), or misreading 十点一刻 as 10:30 or 10:45.",
      },
      {
        id: "school-subjects-facilities-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        marks: 4,
        question:
          "Write a balanced Year 9 Mandarin paragraph (Simplified Chinese + tone-marked Pinyin) discussing homework stress, teachers, and classmates at your school. You must include:\n- a paired *'although … yet …'* comment about evening homework or pre-exam stress\n- a practical study habit using *'as long as …'* showing how you keep stress low or raise your grades\n- a teacher description with TWO personality traits and a post-verb degree complement after *teach* or *explain*\n- ONE sentence stating what you do with your friendly classmates at lunchtime or after school in STPVO order",
        hints: [
          "Open with 虽然考试前有点儿压力 (or 虽然每天作业不少)，但是只要按时复习，压力就不大 / 成绩就会提高。",
          "Use two traits from 幽默, 耐心, 认真, 友善, 严格 plus 教得很好 or 讲得很清楚 (with 得!).",
          "Close with 我跟友善的同学们午饭时间在食堂…… or 放学后在运动场…….",
        ],
        modelAnswer:
          "虽然每天晚上作业不少，考试前也有点儿压力，但是只要每天按时复习，考试前压力就不大，成绩也会提高。我们的中文老师不但幽默、认真，而且教得很好，总是耐心地帮我们。此外，我的同学们都非常友善，放学后我们经常在运动场一起踢足球。(Suīrán měitiān wǎnshang zuòyè bù shǎo, kǎoshì qián yě yǒudiǎnr yālì, dànshì zhǐyào měitiān ànshí fùxí, kǎoshì qián yālì jiù bú dà, chéngjì yě huì tígāo. Wǒmen de Zhōngwén lǎoshī búdàn yōumò, rènzhēn, érqiě jiāo de hěn hǎo, zǒngshì nàixīn de bāng wǒmen. Cǐwài, wǒ de tóngxuémen dōu fēicháng yǒushàn, fàngxué hòu wǒmen jīngcháng zài yùndòngchǎng yìqǐ tī zúqiú.)",
        markScheme: [
          {
            point: "Uses paired 虽然……但是…… about homework (作业) or exam stress (压力)",
            keywords: ["虽然", "作业", "压力", "suīrán", "yālì"],
          },
          {
            point: "Uses 只要……就…… showing how revising/completing homework keeps 压力不大 or raises 成绩",
            keywords: ["只要", "压力不大", "压力就不大", "成绩", "zhǐyào", "chéngjì"],
          },
          {
            point: "Describes a teacher with two traits and a Verb + 得 complement (教得 / 讲得)",
            keywords: ["教得", "讲得", "jiāo de", "jiǎng de"],
          },
          {
            point: "Includes classmates (同学) and an STPVO campus activity (在运动场 / 在食堂 / 在体育馆)",
            keywords: ["同学", "在运动场", "在食堂", "在体育馆", "tóngxué"],
          },
        ],
        commonError:
          "Writing 教的很好 instead of 教得很好, or placing 在运动场 after 踢足球.",
      },
      {
        id: "school-subjects-facilities-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "comparing-subjects-teachers",
        marks: 5,
        question:
          "Translate this full IGCSE-standard school-life paragraph into Simplified Chinese with tone-marked Pinyin:\n*\"I am in Year 9 at Tanglin Trust School. We have classes from 8:00 a.m. to 3:30 p.m., with six lessons every day. Our campus is not only modern and spacious, but also has a 50-metre swimming pool opposite the sports hall. I think Chemistry is even more interesting than Biology, and our Chemistry teacher is conscientious and teaches very well. Next year I plan to choose Chinese, Chemistry, and Computer Science as my electives.\"*",
        hints: [
          "Sentence 1–2: 我在唐林信托学校读九年级。Put 从上午八点到下午三点半 BEFORE 上课, and count daily lessons with 节 (六节课).",
          "Sentence 3: Pair 不但……而且…… with 现代、宽敞 and 五十米长的游泳池在体育馆的对面.",
          "Sentence 4–5: Use 化学比生物更有趣 (no 很!), 认真, 教得很好 (with 得!), and 明年我打算选修中文、化学和计算机。",
        ],
        modelAnswer:
          "我在唐林信托学校读九年级。我们从上午八点到下午三点半上课，每天有六节课。我们的校园不但现代、宽敞，而且在体育馆的对面还有一个五十米长的游泳池。我觉得化学比生物更有趣，而且我们的化学老师非常认真，教得很好。明年我打算选修中文、化学和计算机。(Wǒ zài Tánglín Xìntuō Xuéxiào dú jiǔ niánjí. Wǒmen cóng shàngwǔ bā diǎn dào xiàwǔ sān diǎn bàn shàngkè, měitiān yǒu liù jié kè. Wǒmen de xiàoyuán búdàn xiàndài, kuānchang, érqiě zài tǐyùguǎn de duìmiàn hái yǒu yí ge wǔshí mǐ cháng de yóuyǒngchí. Wǒ juéde huàxué bǐ shēngwù gèng yǒuqù, érqiě wǒmen de huàxué lǎoshī fēicháng rènzhēn, jiāo de hěn hǎo. Míngnián wǒ dǎsuàn xuǎnxiū Zhōngwén, huàxué hé jìsuànjī.)",
        markScheme: [
          {
            point: "Translates Year 9 intro, 从上午八点到下午三点半上课 (before verb), and 六节课 accurately",
            keywords: ["从上午八点", "六节课", "liù jié kè"],
          },
          {
            point: "Uses 不但……而且…… with modern (现代) and spacious (宽敞)",
            keywords: ["不但", "而且", "现代", "宽敞", "búdàn", "érqiě"],
          },
          {
            point: "Places the 50-metre swimming pool opposite the sports hall (游泳池 + 体育馆的对面)",
            keywords: ["游泳池", "体育馆的对面", "yóuyǒngchí", "duìmiàn"],
          },
          {
            point: "Translates 化学比生物更有趣 (no 很!), conscientious (认真), and 教得很好 (with 得)",
            keywords: ["化学比生物更有趣", "认真", "教得很好", "rènzhēn", "jiāo de hěn hǎo"],
          },
          {
            point: "Translates Year 10 future elective plan (明年 + 打算选修 + 中文、化学和计算机)",
            keywords: ["打算选修", "选修", "计算机", "xuǎnxiū", "jìsuànjī"],
          },
        ],
        commonError:
          "Falling into multiple Band-drop traps at once: placing 从……到…… after 上课, using 六门课, writing *化学比生物很有趣*, or spelling *教的很好*.",
      },
    ],
  },
];

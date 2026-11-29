import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "igcse-bridge-grammar-p3",
    title: "Written Paper 3 — Self-Introduction, Family, Pets & Daily Routine",
    questions: [
      {
        id: "igcse-bridge-grammar-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "igcse-self-intro-family-pets",
        marks: 2,
        question:
          "Translate into Simplified Chinese with tone-marked Pinyin: 'My name is Wang Lin, I am 14 years old this year, and my birthday is 6 November.'",
        hints: [
          "Drop the verb 是 directly before an age (今年十四岁).",
          "Order Chinese dates from Big to Small: Month (十一月) before Day (六号).",
        ],
        modelAnswer:
          "我叫王林，今年十四岁，我的生日是十一月六号。(Wǒ jiào Wáng Lín, jīnnián shísì suì, wǒ de shēngrì shì Shíyīyuè liù hào.)",
        markScheme: [
          {
            point: "States name and age idiomatically without 是 before age (我叫王林，今年十四岁).",
            keywords: ["我叫王林", "今年十四岁", "jīnnián shísì suì"],
          },
          {
            point: "Writes the birthday in Big-to-Small Month → Day order (十一月六号 / 十一月六日).",
            keywords: ["十一月六号", "十一月六日", "shíyīyuè liù hào"],
          },
        ],
        commonError:
          "Inserting `是` before age (`*我是十四岁*`) or writing the day before the month (`*六号十一月*`).",
      },
      {
        id: "igcse-bridge-grammar-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "igcse-self-intro-family-pets",
        marks: 2,
        question:
          "Explain the Mandarin rule for counting a quantity of two before a classifier, and write Simplified Chinese with tone-marked Pinyin for BOTH 'a household of two people' and 'two goldfish'.",
        hints: [
          "Before ANY measure word (口, 个, 只, 条), 2 is always written 两 (liǎng), never 二.",
          "Recall the exact classifiers: household members take 口 (kǒu), and fish take 条 (tiáo).",
        ],
        modelAnswer:
          "Whenever counting a quantity of two directly before a measure word, Mandarin always uses 两 (liǎng) rather than 二 (èr). Therefore 'a household of two people' is 两口人 (liǎng kǒu rén, e.g. 我家有两口人) and 'two goldfish' is 两条金鱼 (liǎng tiáo jīnyú).",
        markScheme: [
          {
            point: "States the 两 before measure-word rule and writes 两口人 (liǎng kǒu rén).",
            keywords: ["两口人", "liǎng kǒu rén"],
          },
          {
            point: "Writes 两条金鱼 (liǎng tiáo jīnyú) using 两 and the fish classifier 条.",
            keywords: ["两条金鱼", "liǎng tiáo jīnyú"],
          },
        ],
        commonError:
          "Writing `*二口人*` or `*二条金鱼*` before measure words, or using `只` / `个` instead of `条` for goldfish.",
      },
      {
        id: "igcse-bridge-grammar-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        marks: 3,
        question:
          "A Year 8 draft reads: `*我是英国人，住新加坡。我有五个人。我们有二只小狗和一条马。*` Rewrite the whole profile accurately in Simplified Chinese with tone-marked Pinyin, fixing all residence, household, counting, pet-verb, and classifier mistakes.",
        hints: [
          "Pair 住 with 在 before a place name, and replace *我有五个人* with 我家有…口人.",
          "Replace 有 with 养了 for keeping pets, fix 二 → 两 before 只, and use the dedicated horse classifier 匹 (pǐ).",
        ],
        modelAnswer:
          "我是英国人，现在住在新加坡。我家有五口人，我们还养了两只小狗和一匹马。(Wǒ shì Yīngguórén, xiànzài zhù zài Xīnjiāpō. Wǒ jiā yǒu wǔ kǒu rén, wǒmen hái yǎngle liǎng zhī xiǎogǒu hé yì pǐ mǎ.)",
        markScheme: [
          {
            point: "Fixes residence using 住在 + Place (住在新加坡).",
            keywords: ["住在新加坡", "zhù zài xīnjiāpō"],
          },
          {
            point: "Fixes household size using 我家有五口人 (classifier 口).",
            keywords: ["我家有五口人", "五口人", "wǔ kǒu rén"],
          },
          {
            point: "Fixes pet verb (养了), counting-2 (两只小狗), and horse classifier (一匹马).",
            keywords: ["养了两只", "一匹马", "liǎng zhī", "yì pǐ mǎ"],
          },
        ],
        commonError:
          "Leaving out `在` after `住`, keeping `有` instead of `养了` for pets, or using `条`/`只` instead of `匹` for a horse.",
      },
      {
        id: "igcse-bridge-grammar-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        marks: 3,
        question:
          "Write two linked sentences in Simplified Chinese with tone-marked Pinyin describing your mother's sister's older daughter: include (1) one born physical feature, (2) one accessory she wears (glasses or a hat), and (3) two balanced positive personality traits linked together without extra intensity adverbs.",
        hints: [
          "Maternal older female cousin = 表姐 (biǎojiě); born features take 长着 (zhǎngzhe).",
          "Accessories like glasses or hats take 戴着 (dàizhe), NEVER 穿着.",
          "Link two matching adjectives cleanly with 又…又… (e.g. 又聪明又耐心) without inserting 很.",
        ],
        modelAnswer:
          "我表姐长着一双大眼睛，平时戴着眼镜。她不但很友好，而且又聪明又耐心。(Wǒ biǎojiě zhǎngzhe yì shuāng dà yǎnjing, píngshí dàizhe yǎnjìng. Tā búdàn hěn yǒuhǎo, érqiě yòu cōngmíng yòu nàixīn.)",
        markScheme: [
          {
            point: "Names maternal cousin (表姐) and describes a born feature with 长着.",
            keywords: ["表姐", "长着", "zhǎngzhe", "biǎojiě"],
          },
          {
            point: "Uses 戴着 accurately for glasses or a hat (戴着眼镜 / 戴着帽子).",
            keywords: ["戴着", "眼镜", "帽子", "dàizhe"],
          },
          {
            point: "Links two positive traits cleanly with 又…又… (no 很 inside the pair).",
            keywords: ["又聪明又", "又耐心又", "又幽默又", "又友好又", "yòu"],
          },
        ],
        commonError:
          "Writing `*穿着眼镜*` instead of `戴着眼镜`, or inserting `很` inside `又…又…` (`*又很聪明又很耐心*`).",
      },
      {
        id: "igcse-bridge-grammar-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        marks: 3,
        question:
          "Write a cohesive weekday evening routine in Simplified Chinese with tone-marked Pinyin using the three-step sequencing ladder (first, then, finally) and exact clock times: arriving home at 4:15 pm, doing homework, eating dinner, and going to bed at 10:30 pm.",
        hints: [
          "Use the sequence ladder 先 (xiān) → 然后 (ránhòu) → 最后 (zuìhòu).",
          "Express 4:15 pm as 下午四点一刻 and 10:30 pm as 晚上十点半.",
          "Place every clock time BEFORE the verb phrase!",
        ],
        modelAnswer:
          "每天下午四点一刻回家以后，我先休息一会儿并做作业，然后跟家人一起吃晚饭，最后晚上十点半睡觉。(Měitiān xiàwǔ sìdiǎn yíkè huíjiā yǐhòu, wǒ xiān xiūxi yíhuìr bìng zuò zuòyè, ránhòu gēn jiārén yìqǐ chī wǎnfàn, zuìhòu wǎnshang shídiǎn bàn shuìjiào.)",
        markScheme: [
          {
            point: "Uses the complete three-step sequencing ladder (先, 然后, 最后).",
            keywords: ["先", "然后", "最后", "ránhòu", "zuìhòu"],
          },
          {
            point: "Writes accurate clock times (四点一刻 for 4:15 and 十点半 for 10:30) before the verbs.",
            keywords: ["四点一刻", "十点半", "sìdiǎn yíkè", "shídiǎn bàn"],
          },
          {
            point: "Includes accurate routine verbs (回家, 做作业, 吃晚饭, 睡觉).",
            keywords: ["回家", "做作业", "吃晚饭", "睡觉", "shuìjiào"],
          },
        ],
        commonError:
          "Placing clock times at the end of the clause like English, or confusing `一刻` (15 minutes) with `半` (30 minutes).",
      },
      {
        id: "igcse-bridge-grammar-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        marks: 3,
        question:
          "Explain why Mandarin avoids the general leisure verb for sports and musical instruments, and write accurate Simplified Chinese with tone-marked Pinyin for: (1) playing badminton, (2) playing football, and (3) playing both the guitar and the violin.",
        hints: [
          "Mandarin matches each activity to the exact physical action (hit with hand, kick with foot, pluck strings, pull a bow).",
          "Recall the mnemonic: Dǎ with hands, Tī with feet, Tán the keys/plucked strings, Lā the bowed strings!",
        ],
        modelAnswer:
          "Mandarin never uses 玩 (wán) for sports or instruments because every activity takes the verb matching its exact physical motion: (1) 打羽毛球 (dǎ yǔmáoqiú — hand/racket sport); (2) 踢足球 (tī zúqiú — foot sport); (3) 弹吉他和拉小提琴 (tán jítā hé lā xiǎotíqín — plucked vs bowed string instruments).",
        markScheme: [
          {
            point: "Matches hand/racket sports to 打 and writes 打羽毛球 (dǎ yǔmáoqiú).",
            keywords: ["打羽毛球", "dǎ yǔmáoqiú"],
          },
          {
            point: "Matches football to 踢 and writes 踢足球 (tī zúqiú).",
            keywords: ["踢足球", "tī zúqiú"],
          },
          {
            point: "Distinguishes plucked guitar (弹吉他) from bowed violin (拉小提琴).",
            keywords: ["弹吉他", "拉小提琴", "tán jítā", "lā xiǎotíqín"],
          },
        ],
        commonError:
          "Writing `*玩羽毛球*` / `*玩吉他*`, or using `弹` for the violin (`*弹小提琴*`) instead of `拉`.",
      },
      {
        id: "igcse-bridge-grammar-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        marks: 3,
        question:
          "Show BOTH grammatically accurate ways to translate 'Yesterday evening I read books for forty-five minutes' into Simplified Chinese with tone-marked Pinyin, and briefly explain why the duration cannot simply sit behind the noun.",
        hints: [
          "Form 1 uses the verb-copy formula: Subject + Time + Verb + Object + Verb + 了 + Duration.",
          "Form 2 uses the 的 shortcut: Subject + Time + Verb + 了 + Duration + 的 + Object.",
          "Explain what already occupies the post-verb slot right after 看.",
        ],
        modelAnswer:
          "Because 看 already has a direct object (书) sitting right after it, Mandarin does not allow a duration complement to attach directly behind that object without a structural bridge — you either repeat the verb (verb-copy) or place Duration + 的 before the noun.\n1. 昨天晚上我看书看了四十五分钟。(Zuótiān wǎnshang wǒ kànshū kànle sìshíwǔ fēnzhōng.)\n2. 昨天晚上我看了四十五分钟的书。(Zuótiān wǎnshang wǒ kànle sìshíwǔ fēnzhōng de shū.)",
        markScheme: [
          {
            point: "Writes the verb-copy structure accurately (昨天晚上我看书看了四十五分钟).",
            keywords: ["看书看了四十五分钟", "kànshū kànle"],
          },
          {
            point: "Writes the Duration + 的 + Object shortcut accurately (昨天晚上我看了四十五分钟的书).",
            keywords: ["看了四十五分钟的书", "sìshíwǔ fēnzhōng de shū"],
          },
          {
            point: "Explains that one verb cannot hold both a direct object and a duration directly after it (must repeat the verb / use verb-copy).",
            keywords: ["verb-copy", "direct object", "repeat the verb", "重复动词"],
          },
        ],
        commonError:
          "Writing `*昨天晚上我看书四十五分钟*` without copying `看` or inserting `的` before `书`.",
      },
      {
        id: "igcse-bridge-grammar-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "igcse-routine-hobbies",
        marks: 4,
        question:
          "Demonstrate four distinct levels of the Mandarin frequency ladder by writing FOUR original hobby sentences (Simplified Chinese + tone-marked Pinyin) expressing: (1) 100% always, (2) sometimes, (3) rarely, and (4) 0% never as a habit. Position every frequency adverb accurately.",
        hints: [
          "Recall the 4 target adverbs: 总是 (zǒngshì), 有时候 (yǒushíhou), 很少 (hěn shǎo), and 从来不 (cónglái bù).",
          "Place every frequency adverb directly BEFORE the main verb (and after any time word like 周末 / 平时).",
          "Use exact hobby verbs (e.g. 打篮球, 看漫画, 跑步, 喝咖啡) — avoid 玩 for sports/instruments.",
        ],
        modelAnswer:
          "1. 我星期六早上总是去公园跑步。(Wǒ xīngqīliù zǎoshang zǒngshì qù gōngyuán pǎobù — always.)\n2. 周末我有时候在家里看漫画。(Zhōumò wǒ yǒushíhou zài jiālǐ kàn mànhuà — sometimes.)\n3. 平时上学的时候，我很少看电视。(Píngshí shàngxué de shíhou, wǒ hěn shǎo kàn diànshì — rarely.)\n4. 因为我不喜欢甜饮料，所以我从来不喝汽水。(Yīnwèi wǒ bù xǐhuan tián yǐnliào, suǒyǐ wǒ cónglái bù hē qìshuǐ — never as a habit.)",
        markScheme: [
          {
            point: "Uses 总是 (zǒngshì — always) accurately before a verb.",
            keywords: ["总是", "zǒngshì"],
          },
          {
            point: "Uses 有时候 (yǒushíhou — sometimes) accurately before a verb or subject.",
            keywords: ["有时候", "yǒushíhou"],
          },
          {
            point: "Uses 很少 (hěn shǎo — rarely) accurately directly before the verb.",
            keywords: ["很少", "hěn shǎo"],
          },
          {
            point: "Uses 从来不 (cónglái bù — never, habit) accurately directly before the verb.",
            keywords: ["从来不", "cónglái bù"],
          },
        ],
        commonError:
          "Placing frequency adverbs at the end of a sentence like English, or confusing habitual `从来不` with experiential `从来没…过`.",
      },
      {
        id: "igcse-bridge-grammar-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "igcse-routine-hobbies",
        marks: 4,
        question:
          "Upgrade the bare sentence 'I like swimming' into a Band-A IGCSE response (Simplified Chinese + tone-marked Pinyin) using the 4W formula: (1) how often you swim, (2) where and with whom you swam last Saturday in STPVO order, (3) exact duration using a valid separable-verb structure, and (4) why you enjoy it.",
        hints: [
          "Open with a frequency adverb (经常 / 常常) right before 游泳.",
          "In Sentence 2, put Time (上个星期六) + Companion (跟朋友/爸爸) + Place (在游泳馆) BEFORE the verb.",
          "Remember 游泳 is a separable V+O verb (游 + 泳), so write 游泳游了一个小时 or 游了一个小时的泳, then justify with 因为…放松 / 锻炼身体!",
        ],
        modelAnswer:
          "我周末经常去游泳。(Wǒ zhōumò jīngcháng qù yóuyǒng.) 上个星期六下午，我跟好朋友在游泳馆游泳游了一个小时，虽然有点儿累，但是因为游泳不但能锻炼身体，而且能让我放松，所以我非常喜欢。(Shàng gè xīngqīliù xiàwǔ, wǒ gēn hǎo péngyou zài yóuyǒngguǎn yóuyǒng yóule yí gè xiǎoshí, suīrán yǒudiǎnr lèi, dànshì yīnwèi yóuyǒng búdàn néng duànliàn shēntǐ, érqiě néng ràng wǒ fàngsōng, suǒyǐ wǒ fēicháng xǐhuan.)",
        markScheme: [
          {
            point: "Adds an authentic frequency adverb before 游泳 (e.g. 经常 / 常常 / 总是).",
            keywords: ["经常", "常常", "总是", "游泳", "yóuyǒng"],
          },
          {
            point: "Places past time, companion, and location (上个星期六 + 跟… + 在游泳馆) before the verb in STPVO order.",
            keywords: ["上个星期六", "上周六", "在游泳馆", "游泳池", "zài yóuyǒngguǎn"],
          },
          {
            point: "Uses a grammatically valid separable-verb duration structure (游泳游了… / 游了…的泳).",
            keywords: ["游了一个小时", "游了四十五分钟", "游了半个小时", "yóule"],
          },
          {
            point: "Justifies enjoyment with a clear reason clause (因为 + 放松 / 锻炼身体).",
            keywords: ["因为", "放松", "锻炼身体", "yīnwèi", "fàngsōng"],
          },
        ],
        commonError:
          "Writing `*我游泳了一个小时*` (forgetting `游泳` is a separable V+O compound needing `游泳游了一个小时`) or putting `在游泳馆` after the verb.",
      },
      {
        id: "igcse-bridge-grammar-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "igcse-self-intro-family-pets",
        marks: 5,
        question:
          "Transform this choppy Year 7 draft into one cohesive Band-A IGCSE 0547 self-introduction paragraph (Simplified Chinese + tone-marked Pinyin): 'My name is Anna. I am 14. I am British. I live in Singapore. I have 4 people in my family. I have 2 cats. Every morning I get up at 6:30, eat breakfast, take the school bus at 7:15. I play piano.' Upgrade all five pillars: comma-linked identity, residence, household & pets, sequenced morning routine, and an expanded hobby with a reason.",
        hints: [
          "Link name, age (no 是!), nationality, and 住在新加坡 smoothly with commas instead of choppy full stops.",
          "Use 我家有四口人 and 还养了两只可爱的猫 (两 before 只!).",
          "Upgrade the morning with 先…，然后…，最后… + 六点半 / 七点一刻, and expand piano with 经常弹钢琴 + 因为…放松.",
        ],
        modelAnswer:
          "大家好！我叫安娜，今年十四岁，是英国人，现在跟家人住在新加坡。(Dàjiā hǎo! Wǒ jiào Ānnà, jīnnián shísì suì, shì Yīngguórén, xiànzài gēn jiārén zhù zài Xīnjiāpō.) 我家有四口人，我们还养了两只又聪明又可爱的小猫。(Wǒ jiā yǒu sì kǒu rén, wǒmen hái yǎngle liǎng zhī yòu cōngmíng yòu kě'ài de xiǎomāo.) 每天早上六点半我先起床，然后刷牙、吃早饭，最后七点一刻坐校车去上学。(Měitiān zǎoshang liùdiǎn bàn wǒ xiān qǐchuáng, ránhòu shuāyá, chī zǎofàn, zuìhòu qīdiǎn yíkè zuò xiàochē qù shàngxué.) 课余时间我经常弹钢琴，周末每次弹半个小时，因为弹钢琴能让我放松。(Kèyú shíjiān wǒ jīngcháng tán gāngqín, zhōumò měicì tán bàn gè xiǎoshí, yīnwèi tán gāngqín néng ràng wǒ fàngsōng.)",
        markScheme: [
          {
            point: "Uses smooth comma-linked identity with name and age without 是 (我叫安娜，今年十四岁).",
            keywords: ["我叫安娜", "今年十四岁", "jīnnián shísì suì"],
          },
          {
            point: "States nationality and Singapore residence accurately using 住在 (英国人 + 住在新加坡).",
            keywords: ["英国人", "住在新加坡", "zhù zài xīnjiāpō"],
          },
          {
            point: "Upgrades family and pets using 我家有四口人 and 养了两只…猫.",
            keywords: ["四口人", "养了两只", "liǎng zhī"],
          },
          {
            point: "Sequences the morning routine with 先…然后…最后… and exact clock times (六点半, 七点一刻).",
            keywords: ["六点半", "先起床", "然后", "七点一刻", "qīdiǎn yíkè"],
          },
          {
            point: "Upgrades piano using 弹钢琴 + frequency + justified reason (因为 + 放松).",
            keywords: ["弹钢琴", "经常", "因为", "放松", "tán gāngqín"],
          },
        ],
        commonError:
          "Keeping choppy full stops with repeated `我`, writing `*我是十四岁*`, `*二只猫*`, or `*玩钢琴*`.",
      },
    ],
  },
  {
    id: "igcse-bridge-grammar-p4",
    title: "Written Paper 4 — STPVO, Aspect Negation, Paired Connectives & IGCSE Writing",
    questions: [
      {
        id: "igcse-bridge-grammar-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        marks: 2,
        question:
          "Expand all five letters of the Mandarin word-order formula **STPVO**, and write ONE original sentence (Simplified Chinese + tone-marked Pinyin) illustrating all five slots in clean order.",
        hints: [
          "Recall the mnemonic: Some Tigers Prefer Very Oranges (Who? When? Where? Action? Target?).",
          "Include an explicit time expression and 在 + Location directly BEFORE your verb!",
        ],
        modelAnswer:
          "STPVO stands for Subject + Time + Place + Verb + Object. Model sentence: 我昨天下午在图书馆看了两本中文书。(Wǒ zuótiān xiàwǔ zài túshūguǎn kànle liǎng běn Zhōngwén shū — S: 我, T: 昨天下午, P: 在图书馆, V: 看了, O: 两本中文书.)",
        markScheme: [
          {
            point: "Accurately expands STPVO as Subject + Time + Place + Verb + Object.",
            keywords: ["subject", "time", "place", "verb", "object"],
          },
          {
            point: "Writes an original Mandarin sentence placing Time and 在 + Place before the Verb and Object.",
            keywords: ["在图书馆", "在公园", "在学校", "在书房", "在运动场", "zài túshūguǎn", "zài gōngyuán"],
          },
        ],
        commonError:
          "Putting Time or `在 + Place` after the verb (English SVOPT order) or reversing Place ahead of Time.",
      },
      {
        id: "igcse-bridge-grammar-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        marks: 2,
        question:
          "Contrast the exact meanings of 'He went to Shanghai' (specific completed trip) and 'He has been to Shanghai before' (past life experience), and write BOTH sentences in Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "Specific completed action uses 了 (le) right after 去 — he might still be in Shanghai now.",
          "Past life experience uses 过 (guo) right after 去 — the visit is completely over and he has returned.",
        ],
        modelAnswer:
          "1. 他去了上海。(Tā qùle Shànghǎi) — uses completed-action 了, meaning he went to Shanghai on a specific trip and may still be there now.\n2. 他以前去过上海。(Tā yǐqián qùguo Shànghǎi) — uses experiential 过, meaning he has the past life experience of visiting Shanghai and has already returned.",
        markScheme: [
          {
            point: "Writes 他去了上海 (tā qùle shànghǎi) and explains it marks a specific completed trip (may still be there).",
            keywords: ["他去了上海", "tā qùle shànghǎi"],
          },
          {
            point: "Writes 他(以前)去过上海 (qùguo shànghǎi) and explains it marks a finished past life experience (has returned).",
            keywords: ["他以前去过上海", "他去过上海", "qùguo shànghǎi"],
          },
        ],
        commonError:
          "Treating `了` and `过` as interchangeable past-tense suffixes without noting whether the experience is finished or ongoing.",
      },
      {
        id: "igcse-bridge-grammar-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        marks: 3,
        question:
          "Translate each of these three negative statements into accurate Simplified Chinese with tone-marked Pinyin, and state the exact negation law for each: (1) Yesterday afternoon I did not buy books; (2) I have never eaten Peking duck before; (3) My younger sister is not watching TV right now.",
        hints: [
          "Rule 1: 没 kicks 了 OUT! (Completed past negation drops 了.)",
          "Rule 2: 没 invites 过 IN! (Experiential negation MUST keep 过.)",
          "Rule 3: Ongoing actions (正在/在 + V) are negated with 没(有)在, NEVER 不在!",
        ],
        modelAnswer:
          "1. 昨天下午我没买书。(Zuótiān xiàwǔ wǒ méi mǎi shū — negate completed past with 没 and DROP 了.)\n2. 我以前没吃过北京烤鸭。(Wǒ yǐqián méi chīguo Běijīng kǎoyā — negate past life experience with 没 and KEEP 过.)\n3. 妹妹现在没在看电视。(Mèimei xiànzài méi zài kàn diànshì — negate ongoing action with 没在, never 不在.)",
        markScheme: [
          {
            point: "Negates completed past with 没买 (dropping 了) and states the drop-了 rule.",
            keywords: ["没买", "没有买", "méi mǎi"],
          },
          {
            point: "Negates life experience with 没吃过 (keeping 过) and states the keep-过 rule.",
            keywords: ["没吃过", "没有吃过", "méi chīguo"],
          },
          {
            point: "Negates ongoing action with 没在看电视 (using 没在 rather than 不在).",
            keywords: ["没在看电视", "没有在看电视", "méi zài kàn diànshì"],
          },
        ],
        commonError:
          "Writing `*没买了书*` (failing to drop `了`), `*不吃过*` (using `不` with `过`), or `*不在看电视*` (using `不在` for an ongoing action).",
      },
      {
        id: "igcse-bridge-grammar-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        marks: 3,
        question:
          "Translate these three future-oriented statements into Simplified Chinese with tone-marked Pinyin, choosing the right modal/intention verb and negator for each: (1) Next summer holiday I plan to travel to Beijing with my family; (2) This weekend I do not plan to play computer games; (3) The weather forecast says it will not rain tomorrow morning.",
        hints: [
          "Human future plans use 打算 (dǎsuàn), negated with 不 (不打算, never 没打算).",
          "Weather predictions use 会 (huì), negated with 不 (不会下雨) — never use 打算 for weather!",
          "Keep Time and Companion (跟家人) BEFORE the main verb in Sentence 1.",
        ],
        modelAnswer:
          "1. 明年暑假我打算跟家人去北京旅游。(Míngnián shǔjià wǒ dǎsuàn gēn jiārén qù Běijīng lǚyóu.)\n2. 这个周末我不打算玩电脑游戏。(Zhège zhōumò wǒ bù dǎsuàn wán diànnǎo yóuxì.)\n3. 天气预报说，明天早上不会下雨。(Tiānqì yùbào shuō, míngtiān zǎoshang bú huì xiàyǔ.)",
        markScheme: [
          {
            point: "Translates the affirmative holiday plan using 明年暑假 + 打算 + STPVO.",
            keywords: ["明年暑假", "打算", "dǎsuàn"],
          },
          {
            point: "Negates the weekend plan accurately with 不打算 (not 没打算).",
            keywords: ["不打算", "bù dǎsuàn"],
          },
          {
            point: "Translates the weather forecast negation accurately using 不会下雨.",
            keywords: ["不会下雨", "bú huì xiàyǔ"],
          },
        ],
        commonError:
          "Writing `*没打算*` instead of `不打算`, or writing `*明天早上不打算下雨*` (treating weather as a human intention instead of using `不会`).",
      },
      {
        id: "igcse-bridge-grammar-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        marks: 3,
        question:
          "Translate all three sentences into natural Simplified Chinese (with tone-marked Pinyin), ensuring Time, Place, Companion, and Transport all sit before the main verb: (1) I ate dinner with friends at a restaurant last night; (2) Tomorrow afternoon I will go to the library by MRT to read Chinese books; (3) Every Sunday morning my father runs in the park.",
        hints: [
          "Sentence 1: Time (昨天晚上) + Subject + Companion (跟朋友) + Place (在餐厅) + 吃了晚饭.",
          "Sentence 2: Time (明天下午) + Subject + Transport (坐地铁) + 去图书馆看中文书.",
          "Sentence 3: Time (每个星期天早上) + Subject (爸爸) + Place (在公园) + 跑步.",
        ],
        modelAnswer:
          "1. 昨天晚上，我跟朋友在餐厅吃了晚饭。(Zuótiān wǎnshang, wǒ gēn péngyou zài cāntīng chīle wǎnfàn.)\n2. 明天下午，我打算坐地铁去图书馆看中文书。(Míngtiān xiàwǔ, wǒ dǎsuàn zuò dìtiě qù túshūguǎn kàn Zhōngwén shū.)\n3. 每个星期天早上，爸爸都在公园里跑步。(Měi gè xīngqītiān zǎoshang, bàba dōu zài gōngyuán lǐ pǎobù.)",
        markScheme: [
          {
            point: "Places Time (昨天晚上), Companion (跟朋友), and Place (在餐厅) before 吃了晚饭.",
            keywords: ["昨天晚上", "跟朋友", "在餐厅", "吃了晚饭", "zài cāntīng"],
          },
          {
            point: "Places Time (明天下午) and Transport (坐地铁) before 去图书馆看中文书.",
            keywords: ["明天下午", "坐地铁", "去图书馆", "zuò dìtiě"],
          },
          {
            point: "Places Time (每个星期天早上) and Place (在公园) before 跑步.",
            keywords: ["每个星期天", "每星期天", "在公园", "跑步", "zài gōngyuán"],
          },
        ],
        commonError:
          "Leaving `坐地铁`, `跟朋友`, or `在公园` at the end of the sentence following English word order.",
      },
      {
        id: "igcse-bridge-grammar-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        marks: 3,
        question:
          "Explain the Mandarin subject-placement rules for BOTH the 'if…, then…' conditional pair AND the 'while doing A, doing B' simultaneous pair, and write ONE accurate Simplified Chinese model sentence (with tone-marked Pinyin) for EACH.",
        hints: [
          "In 如果…，Subject + 就…, remember that 就 is an adverb — does it sit before or after the subject?",
          "In 一边…，一边…, both actions share the same subject — put that subject ONCE before the first 一边.",
        ],
        modelAnswer:
          "1. Conditional rule: 就 is an adverb, so it MUST sit AFTER the subject of the second clause (Subject precedes 就 — never *就我*). Model: 如果明天不下雨，我就跟朋友去公园跑步。(Rúguǒ míngtiān bú xiàyǔ, wǒ jiù gēn péngyou qù gōngyuán pǎobù.)\n2. Simultaneous rule: Because one subject performs both actions at once, the shared subject sits BEFORE the first 一边. Model: 妈妈喜欢一边听音乐，一边做晚饭。(Māma xǐhuan yìbiān tīng yīnyuè, yìbiān zuò wǎnfàn.)",
        markScheme: [
          {
            point: "Writes an accurate conditional sentence with 如果 and Subject + 就 (e.g. 我就 / 我们就).",
            keywords: ["如果", "我就", "我们就", "他就", "rúguǒ"],
          },
          {
            point: "Explicitly states the rule that Subject precedes 就 (就 sits after the subject).",
            keywords: ["precedes", "before 就", "after the subject", "主语在"],
          },
          {
            point: "Explains shared-subject placement before 一边 and writes a valid 一边…一边… model sentence.",
            keywords: ["一边", "yìbiān"],
          },
        ],
        commonError:
          "Writing `*就我去公园*` (`就` before the subject) or `*一边妈妈听音乐，一边做晚饭*` (`一边` before the shared subject).",
      },
      {
        id: "igcse-bridge-grammar-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        marks: 3,
        question:
          "Each sentence below breaks a paired-connective rule (cross-wiring or subject placement). Rewrite ALL THREE cleanly in Simplified Chinese with tone-marked Pinyin and name each fix:\n1. `*虽然汉字有点儿难，所以我每天坚持练习写汉字。*`\n2. `*如果下星期五不下雨，就我们去东海岸骑自行车。*`\n3. `*我不但喜欢打网球，妹妹而且也喜欢打网球。*`",
        hints: [
          "Sentence 1 cross-wires 虽然 with 所以 — replace 所以 with 虽然's exact contrast partner.",
          "Sentence 2 places 就 in front of the subject 我们 — swap their positions!",
          "Sentence 3 has TWO DIFFERENT subjects (我 vs 妹妹) — move 不但 before Subject 1 and 而且 before Subject 2.",
        ],
        modelAnswer:
          "1. 虽然汉字有点儿难，但是我每天坚持练习写汉字。(Suīrán Hànzì yǒudiǎnr nán, dànshì wǒ měitiān jiānchí liànxí xiě Hànzì — fix cross-wired *虽然…所以…* to 虽然…但是….)\n2. 如果下星期五不下雨，我们就去东海岸骑自行车。(Rúguǒ xià xīngqīwǔ bú xiàyǔ, wǒmen jiù qù Dōnghǎi'àn qí zìxíngchē — move subject 我们 before adverb 就.)\n3. 不但我喜欢打网球，而且妹妹也喜欢打网球。(Búdàn wǒ xǐhuan dǎ wǎngqiú, érqiě mèimei yě xǐhuan dǎ wǎngqiú — with two different subjects, place 不但 before Subject 1 and 而且 before Subject 2.)",
        markScheme: [
          {
            point: "Fixes Sentence 1 by replacing 所以 with 但是 (虽然…但是…).",
            keywords: ["但是", "dànshì"],
          },
          {
            point: "Fixes Sentence 2 by placing 我们 before 就 (我们就去东海岸骑自行车).",
            keywords: ["我们就", "wǒmen jiù"],
          },
          {
            point: "Fixes Sentence 3 for different subjects by writing 不但我…，而且妹妹也….",
            keywords: ["不但我", "而且妹妹", "búdàn wǒ", "érqiě mèimei"],
          },
        ],
        commonError:
          "Leaving `我` before `不但` when Clause 2 introduces a different subject (`妹妹`), or putting `也` ahead of `妹妹` (`*而且也妹妹*`).",
      },
      {
        id: "igcse-bridge-grammar-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        marks: 4,
        question:
          "List FOUR of the five items on the **IGCSE 0547 Exam Writing Checklist** and briefly explain how each check safeguards your Content or Language band in an 80–150 character composition.",
        hints: [
          "Recall the 5 pillars from the guide: prompt coverage, time-frame variety, word-order accuracy, complex linkers + opinions, and script consistency.",
          "Explain clearly WHY missing each item caps either Content marks or Language marks.",
        ],
        modelAnswer:
          "1. Cover every prompt bullet point (要点): ticking off all bullets protects your Content/Communication mark, since skipping even one bullet caps your Content band regardless of length.\n2. Include all three time frames (Past 去年/昨天 + 了/过, Present 现在/经常, Future 明天/明年 + 打算/想/会): demonstrating control of past, present, and future unlocks top Language accuracy and range bands.\n3. Verify STPVO word order (语序): checking that every Time and 在 + Place sits before the verb prevents costly English SVOPT errors.\n4. Use at least 2–3 paired connectives + justified opinions AND keep 100% Simplified Chinese (简体中文): paired connectives (因为…所以…, 虽然…但是…, 不但…而且…) lift Language Complexity to Band A, while avoiding Traditional-character slips keeps script accuracy flawless.",
        markScheme: [
          {
            point: "Identifies ticking off every prompt bullet point and links it to protecting Content marks.",
            keywords: ["bullet", "prompt", "要点"],
          },
          {
            point: "Identifies spanning all three time frames (Past, Present, Future) for Language range.",
            keywords: ["time frame", "past", "future", "时态"],
          },
          {
            point: "Identifies checking STPVO word order (Time and Place before the verb).",
            keywords: ["stpvo", "before the verb", "语序"],
          },
          {
            point: "Identifies including paired connectives + opinions and/or maintaining 100% Simplified Chinese (简体).",
            keywords: ["paired connective", "simplified", "简体", "关联词"],
          },
        ],
        commonError:
          "Naming only character count without checking bullet completion, the three time frames, STPVO, or Simplified-character consistency.",
      },
      {
        id: "igcse-bridge-grammar-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        marks: 4,
        question:
          "Write a cohesive 4-sentence study and travel update to a pen pal (Simplified Chinese + tone-marked Pinyin) combining ALL FOUR aspect lenses: (1) a specific activity you finished yesterday evening, (2) a Chinese city or dish you have never experienced before, (3) what you are doing at this exact moment, and (4) a concrete holiday plan for next year.",
        hints: [
          "Sentence 1: 昨天晚上 + STPVO + Verb + 了 + quantified object.",
          "Sentence 2: 以前 + 没 + Verb + 过 (remember to KEEP 过!).",
          "Sentence 3: 现在 + 正在 + Verb + 呢. Sentence 4: 明年 + 打算 + Verb.",
        ],
        modelAnswer:
          "昨天晚上我在书房里练习了半个小时的汉字。(Zuótiān wǎnshang wǒ zài shūfáng lǐ liànxíle bàn gè xiǎoshí de Hànzì — completed past.) 虽然我很喜欢中国文化，但是我以前从来没去过西安，也没吃过四川火锅。(Suīrán wǒ hěn xǐhuan Zhōngguó wénhuà, dànshì wǒ yǐqián cónglái méi qùguo Xī'ān, yě méi chīguo Sìchuān huǒguō — negative past life experience.) 现在我正在客厅里一边听中文音乐，一边给你写信呢！(Xiànzài wǒ zhèngzài kètīng lǐ yìbiān tīng Zhōngwén yīnyuè, yìbiān gěi nǐ xiěxìn ne! — ongoing right now.) 明年暑假我打算跟家人一起去中国旅游，看看名胜古迹。(Míngnián shǔjià wǒ dǎsuàn gēn jiārén yìqǐ qù Zhōngguó lǚyóu, kànkan míngshèng gǔjì — future plan.)",
        markScheme: [
          {
            point: "Demonstrates a specific completed past action yesterday evening with Verb + 了.",
            keywords: ["昨天晚上", "看了", "做了", "买了", "吃了", "练习了"],
          },
          {
            point: "Demonstrates negative past life experience keeping 过 (没去过 / 没吃过).",
            keywords: ["没去过", "没吃过", "没有去过", "没有吃过", "méi qùguo", "méi chīguo"],
          },
          {
            point: "Demonstrates an ongoing action right now using 正在…呢.",
            keywords: ["正在", "zhèngzài"],
          },
          {
            point: "Demonstrates a future holiday plan using 明年 + 打算.",
            keywords: ["明年", "打算", "dǎsuàn", "míngnián"],
          },
        ],
        commonError:
          "Dropping `过` in the negative experiential sentence (`*以前没去西安*`) or accidentally mixing `没` and `了` (`*没去了*`).",
      },
      {
        id: "igcse-bridge-grammar-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        marks: 5,
        question:
          "Full IGCSE 0547 Directed Writing Bridge Task (90–120 characters, Simplified Chinese + tone-marked Pinyin): Write an email to your pen pal in Beijing about school life and weekend plans. Hit ALL FIVE requirements: (1) praise a favourite subject or teacher with 'not only… but also', (2) give a balanced view of a school challenge with 'although… yet', (3) recount one specific school or weekend event from last week in STPVO past, (4) describe a simultaneous weekend habit ('doing A while doing B'), and (5) close with a future 'if… then' invitation and natural email sign-off.",
        hints: [
          "Tick off all 5 bullets in order: 不但…而且…, 虽然…但是…, 上个星期 + STPVO + 了, 一边…一边…, and 如果…我就… + 希望很快收到你的回信!",
          "Audit subject placement: same subject BEFORE 不但 and 一边; Subject BEFORE 就!",
          "Verify 100% Simplified Chinese (学, 习, 书, 虽, 为, 过, 两) before finishing.",
        ],
        modelAnswer:
          "小明，你好！最近在学校我很忙，但是过得很开心。(Xiǎomíng, nǐ hǎo! Zuìjìn zài xuéxiào wǒ hěn máng, dànshì guò de hěn kāixīn.) 我最喜欢中文课，因为我们的中文老师不但非常耐心，而且特别幽默。(Wǒ zuì xǐhuan Zhōngwén kè, yīnwèi wǒmen de Zhōngwén lǎoshī búdàn fēicháng nàixīn, érqiě tèbié yōumò.) 虽然每天的科学和数学作业有点儿多，但是我觉得很有挑战性，也很有趣。(Suīrán měitiān de kēxué hé shùxué zuòyè yǒudiǎnr duō, dànshì wǒ juéde hěn yǒu tiǎozhànxìng, yě hěn yǒuqù.) 上个星期五放学以后，我跟同学在学校运动场踢足球踢了一个小时，大家都非常放松。(Shàng gè xīngqīwǔ fàngxué yǐhòu, wǒ gēn tóngxué zài xuéxiào yùndòngchǎng tī zúqiú tīle yí gè xiǎoshí, dàjiā dōu fēicháng fàngsōng.) 平时周末，我喜欢一边听轻音乐，一边在书房里复习生词。(Píngshí zhōumò, wǒ xǐhuan yìbiān tīng qīng yīnyuè, yìbiān zài shūfáng lǐ fùxí shēngcí.) 如果你明年暑假来新加坡，我就带你去东海岸骑自行车、吃美食。希望很快收到你的回信！(Rúguǒ nǐ míngnián shǔjià lái Xīnjiāpō, wǒ jiù dài nǐ qù Dōnghǎi'àn qí zìxíngchē, chī měishí. Xīwàng hěn kuài shōudào nǐ de huíxìn!)",
        markScheme: [
          {
            point: "Praises a favourite subject or teacher accurately using 不但…，而且….",
            keywords: ["不但", "而且", "búdàn", "érqiě"],
          },
          {
            point: "Balances a school challenge accurately using 虽然…，但是….",
            keywords: ["虽然", "但是", "suīrán", "dànshì"],
          },
          {
            point: "Recounts a specific event from last week in accurate STPVO past with 了.",
            keywords: ["上个星期", "上周", "上个周末", "去了", "打了", "看了", "踢了", "参加了"],
          },
          {
            point: "Describes a simultaneous weekend habit accurately using 一边…，一边….",
            keywords: ["一边", "yìbiān"],
          },
          {
            point: "Closes with a future conditional invitation (如果 + Subject + 就) and natural pen-pal sign-off (回信).",
            keywords: ["如果", "我就", "我们就", "回信", "rúguǒ"],
          },
        ],
        commonError:
          "Skipping one of the five bullets, cross-wiring `*虽然…所以…*`, placing `就` in front of `我` (`*就我带你*`), or slipping Traditional characters into a Simplified script.",
      },
    ],
  },
];

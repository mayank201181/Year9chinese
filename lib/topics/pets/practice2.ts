// Audited extended written practice bank for Year 9 Mandarin Chinese — Pets & Animal Care (宠物)
// 2 written papers × 10 written Qs = 20 written questions. Simplified Chinese with tone-marked Pinyin throughout.
import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "pets-p3",
    title: "Written Paper 3 — Animal Classifiers, Descriptions & Daily Care",
    questions: [
      {
        id: "pets-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        marks: 2,
        question:
          "Explain the Mandarin rule for choosing between the two words for the digit 2 when saying *'two puppies'* versus *'twelve goldfish'*, and write BOTH phrases in Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "Check which number stands alone directly before a measure word, and which is a compound number from 12 upwards.",
          "Match each species to its exact classifier: puppies take 只 (zhī) and goldfish take 条 (tiáo).",
        ],
        modelAnswer:
          "Standalone 2 directly before any measure word must be 两 (liǎng), so 'two puppies' is 两只小狗 (liǎng zhī xiǎogǒu). Compound numbers ending in 2 from 12 upwards revert to 二 (èr), and fish take 条 (tiáo), so 'twelve goldfish' is 十二条金鱼 (shí'èr tiáo jīnyú).",
        markScheme: [
          {
            point: "States that standalone 2 before a measure word uses 两 and writes 两只小狗 (liǎng zhī xiǎogǒu)",
            keywords: ["两只小狗", "两只狗", "liǎng zhī xiǎogǒu", "liǎng zhī gǒu"],
          },
          {
            point: "States that 12+ reverts to 二 and writes 十二条金鱼 (shí'èr tiáo jīnyú) with 条 for fish",
            keywords: ["十二条金鱼", "shí'èr tiáo jīnyú", "shíèr tiáo jīnyú"],
          },
        ],
        commonError:
          "Writing *二只小狗* for two puppies, over-applying 两 to write *十两条金鱼*, or putting 只 on goldfish.",
      },
      {
        id: "pets-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        marks: 3,
        question:
          "Sort these THREE pets under their exact Mandarin animal measure word and write *'two [animals]'* for each one in Simplified Chinese with tone-marked Pinyin: (1) parrots, (2) tropical fish, (3) ponies.",
        hints: [
          "Remember the shape/species map: birds/compact pets → 只, long swimming creatures → 条, horses/ponies → 匹.",
          "Every standalone 'two' directly before a classifier must be 两 (liǎng), never 二.",
        ],
        modelAnswer:
          "(1) Two parrots: 两只鹦鹉 (liǎng zhī yīngwǔ) — birds take 只 (zhī).\n(2) Two tropical fish: 两条热带鱼 (liǎng tiáo rèdàiyú) — slender swimming fish take 条 (tiáo).\n(3) Two ponies: 两匹小马 (liǎng pǐ xiǎomǎ) — horses and ponies strictly take 匹 (pǐ).",
        markScheme: [
          {
            point: "Writes two parrots accurately as 两只鹦鹉 (liǎng zhī yīngwǔ)",
            keywords: ["两只鹦鹉", "liǎng zhī yīngwǔ"],
          },
          {
            point: "Writes two tropical fish accurately as 两条热带鱼 (liǎng tiáo rèdàiyú)",
            keywords: ["两条热带鱼", "liǎng tiáo rèdàiyú"],
          },
          {
            point: "Writes two ponies accurately as 两匹小马 (liǎng pǐ xiǎomǎ)",
            keywords: ["两匹小马", "两匹马", "liǎng pǐ xiǎomǎ", "liǎng pǐ mǎ"],
          },
        ],
        commonError:
          "Using 只 for ponies just because they are called 小马 (small horses), or using 只 for tropical fish.",
      },
      {
        id: "pets-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        marks: 2,
        question:
          "Explain why the same Chinese character appears TWICE with different tones in the Mandarin sentence *'I only have one hamster'*, and translate the full sentence into Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "The adverb 'only' and the compact-animal measure word share one Simplified character, distinguished purely by tone.",
          "Remember: 'only' is 3rd tone (zhǐ), while the animal classifier is 1st tone (zhī); hamster = 仓鼠 (cāngshǔ).",
        ],
        modelAnswer:
          "In Simplified Chinese, the character 只 carries two distinct tones: as the adverb 'only' before a verb it is 3rd tone zhǐ (只有), whereas as the animal measure word before a pet noun it is 1st tone zhī (一只仓鼠).\nTranslation: 我只有一只仓鼠。(Wǒ zhǐ yǒu yì zhī cāngshǔ.)",
        markScheme: [
          {
            point: "Distinguishes 3rd-tone zhǐ ('only') from 1st-tone zhī (animal classifier)",
            keywords: ["zhǐ", "zhī"],
          },
          {
            point: "Translates the sentence accurately as 我只有一只仓鼠 (Wǒ zhǐ yǒu yì zhī cāngshǔ)",
            keywords: ["我只有一只仓鼠", "只有一只仓鼠", "wǒ zhǐ yǒu yì zhī cāngshǔ"],
          },
        ],
        commonError:
          "Pronouncing both occurrences of 只 with the same tone, or defaulting to 个 (*我只有一个仓鼠*).",
      },
      {
        id: "pets-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "describing-pets",
        marks: 3,
        question:
          "Translate this short cat portrait into natural Simplified Chinese with tone-marked Pinyin, avoiding the English *'is'* trap before ages and adjectives: *'My kitten is called Snowball and is three years old this year. It has a pair of big blue eyes, and its fur is both white and soft.'*",
        hints: [
          "Use 叫 (jiào) for the name 雪球 (Xuěqiú) and omit 是 before 今年三岁了.",
          "Use the animal pronoun 它, the innate-feature verb 长着 with 一双大大的蓝眼睛, and 又白又软 for the fur.",
        ],
        modelAnswer:
          "我的小猫叫雪球，今年三岁了。它长着一双大大的蓝眼睛，它的毛又白又软。(Wǒ de xiǎomāo jiào Xuěqiú, jīnnián sān suì le. Tā zhǎngzhe yì shuāng dàdà de lán yǎnjing, tā de máo yòu bái yòu ruǎn.)",
        markScheme: [
          {
            point: "States name with 叫雪球 and age without 是 (今年三岁了 / 今年三岁)",
            keywords: ["叫雪球", "三岁", "jiào xuěqiú", "sān suì"],
          },
          {
            point: "Describes big blue eyes with 长着 and pair classifier 一双 (长着一双大大的蓝眼睛)",
            keywords: ["长着", "蓝眼睛", "zhǎngzhe", "lán yǎnjing"],
          },
          {
            point: "Describes fur accurately using 毛 and 又白又软",
            keywords: ["又白又软", "yòu bái yòu ruǎn", "又白又柔软"],
          },
        ],
        commonError:
          "Writing *今年是三岁* or *它的毛是又白又软*, or writing 她/他 instead of animal pronoun 它.",
      },
      {
        id: "pets-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "describing-pets",
        marks: 3,
        question:
          "A classmate wants to describe their puppy as *'both cute and naughty'* using Mandarin's double-adjective frame. Explain why those two traits clash inside that frame, then write TWO natural Simplified Chinese sentences (with tone-marked Pinyin): one pairing two glowing traits (clever and loyal), and one softening *'naughty'* with a mild-quirk adverb plus a concrete habit (chewing socks).",
        hints: [
          "Check the tone-polarity rule for 又……又……: both adjectives must carry the same positive or negative attitude.",
          "Combine 聪明 and 忠诚 with 又……又……; then place 有点儿 right BEFORE 淘气 and add 常常咬我的袜子.",
        ],
        modelAnswer:
          "The frame 又……又…… (yòu…yòu…) requires two adjectives with matching tone polarity (both favourable or both unfavourable). Because 可爱 (cute) is positive while 淘气 (naughty) is mildly negative, pairing them in *又可爱又淘气* sounds unnatural.\n1) Positive pair: 我的小狗又聪明又忠诚。(Wǒ de xiǎogǒu yòu cōngmíng yòu zhōngchéng.)\n2) Mild quirk with concrete habit: 可是它有时候有点儿淘气，常常咬我的袜子。(Kěshì tā yǒushíhou yǒudiǎnr táoqì, chángcháng yǎo wǒ de wàzi.)",
        markScheme: [
          {
            point: "Explains that 又……又…… requires two adjectives with matching positive/negative tone",
            keywords: ["polarity", "matching", "又……又……", "又…又…", "yòu"],
          },
          {
            point: "Writes the positive pair accurately as 又聪明又忠诚 (yòu cōngmíng yòu zhōngchéng)",
            keywords: ["又聪明又忠诚", "yòu cōngmíng yòu zhōngchéng"],
          },
          {
            point: "Places 有点儿 directly before 淘气 and adds a concrete habit like 咬我的袜子",
            keywords: ["有点儿淘气", "有点淘气", "yǒudiǎnr táoqì", "咬"],
          },
        ],
        commonError:
          "Placing 有点儿 after the adjective (*淘气有点儿*) or stacking *有点儿很淘气*.",
      },
      {
        id: "pets-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "caring-for-pets",
        marks: 3,
        question:
          "Explain why placing a pet noun directly after the Mandarin verb for *'bathe'* is ungrammatical, and translate BOTH sentences into Simplified Chinese with tone-marked Pinyin: (1) *'Every Sunday afternoon I give my puppy a bath.'* (2) *'Every day my older sister brushes the long-haired cat's fur.'*",
        hints: [
          "Break down 洗澡 (wash + bath) and 梳毛 (brush + fur) — both already contain their own internal object!",
          "Introduce the recipient pet BEFORE the verb using 给 (gěi), keeping Time before the action.",
        ],
        modelAnswer:
          "洗澡 (xǐzǎo — wash-bath) is a verb-object compound that already contains its own object (澡), so it cannot take a second direct object after it (*洗澡小狗* is wrong). Instead, introduce the pet beforehand with 给 (gěi).\n(1) 每个星期天下午我给我的小狗洗澡。(Měi ge xīngqītiān xiàwǔ wǒ gěi wǒ de xiǎogǒu xǐzǎo.)\n(2) 姐姐每天给长毛猫梳毛。(Jiějie měitiān gěi chángmáo māo shū máo.)",
        markScheme: [
          {
            point: "Explains that 洗澡 is a verb-object compound and requires 给 (gěi) + pet before the verb",
            keywords: ["verb-object", "separable", "给", "gěi"],
          },
          {
            point: "Translates Sunday afternoon bath cleanly using 给…小狗洗澡 with Time before Verb",
            keywords: ["给我的小狗洗澡", "给小狗洗澡", "xǐzǎo"],
          },
          {
            point: "Translates daily cat grooming accurately using 给…梳毛 (shū máo)",
            keywords: ["梳毛", "shū máo"],
          },
        ],
        commonError:
          "Translating word-for-word as *我洗澡我的小狗* or *姐姐梳毛小猫*, or putting 每个星期天下午 at the end.",
      },
      {
        id: "pets-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "caring-for-pets",
        marks: 4,
        question:
          "Write a structured weekend care log (Simplified Chinese + tone-marked Pinyin) for a family that keeps BOTH a hamster and five goldfish. Using accurate STPVO order and three-step sequencing (*first…, then…, finally…*), include: (1) feeding fish food in the morning, (2) cleaning out the hamster's cage once a week, (3) changing the water in the fish tank every two weeks, and (4) keeping the hamster company playing in the living room after lunch.",
        hints: [
          "Sequence cleanly with 先 (first), 然后 (then), and 最后 (finally).",
          "Check every key care phrase: 喂鱼食, 每星期清理一次仓鼠的笼子, 每两周给鱼缸换一次水, 午饭后在客厅里陪仓鼠玩儿.",
          "Verify STPVO: Time and Place (午饭后在客厅里) must stand BEFORE 陪仓鼠玩儿.",
        ],
        modelAnswer:
          "周末我有很多照顾宠物的工作。每天早上八点，我先给五条金鱼喂鱼食。然后，我每星期清理一次仓鼠的笼子，并且每两周给鱼缸换一次水。最后，午饭以后我在客厅里陪小仓鼠玩儿半个小时。(Zhōumò wǒ yǒu hěn duō zhàogù chǒngwù de gōngzuò. Měitiān zǎoshang bā diǎn, wǒ xiān gěi wǔ tiáo jīnyú wèi yúshí. Ránhòu, wǒ měi xīngqī qīnglǐ yí cì cāngshǔ de lóngzi, bìngqiě měi liǎng zhōu gěi yúgāng huàn yí cì shuǐ. Zuìhòu, wǔfàn yǐhòu wǒ zài kètīng lǐ péi xiǎo cāngshǔ wánr bàn ge xiǎoshí.)",
        markScheme: [
          {
            point: "Uses sequencing markers (先/然后/最后) and mentions morning feeding with 鱼食 (fish food)",
            keywords: ["鱼食", "喂", "yúshí", "先"],
          },
          {
            point: "Includes weekly cage cleaning (清理…笼子 / 每星期一次)",
            keywords: ["清理", "笼子", "qīnglǐ", "lóngzi"],
          },
          {
            point: "Includes changing fish-tank water every two weeks (给鱼缸换…水 / 换水)",
            keywords: ["鱼缸", "换水", "换一次水", "yúgāng"],
          },
          {
            point: "Places location before action in STPVO order for playing with the hamster (在客厅里陪…玩儿)",
            keywords: ["在客厅", "陪", "玩儿", "kètīng", "péi"],
          },
        ],
        commonError:
          "Using 五只金鱼 instead of 五条金鱼, or putting 在客厅里 after 陪仓鼠玩儿.",
      },
      {
        id: "pets-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "caring-for-pets",
        marks: 3,
        question:
          "Spot and explain ALL THREE grammar errors in this student sentence about caring for a puppy, then write the fully corrected Simplified Chinese sentence with tone-marked Pinyin: *我遛狗在公园每天早上，而且周末我洗澡我的小狗，所以他很健康。*",
        hints: [
          "Error 1 breaks STPVO order in the first clause — move Time and Place ahead of the care verb.",
          "Error 2 misuses the separable verb 洗澡 — introduce the puppy beforehand with 给.",
          "Error 3 uses a human pronoun instead of Mandarin's formal animal pronoun.",
        ],
        modelAnswer:
          "1) STPVO error: move Time (每天早上) and Place (在公园) BEFORE 遛狗 → 我每天早上在公园遛狗。\n2) Separable-verb error: 洗澡 cannot take a direct object after it; use 给 + pet before 洗澡 → 周末我给我的小狗洗澡。\n3) Pronoun error: replace human 他 with animal pronoun 它 → 所以它很健康。\nCorrected sentence: 我每天早上在公园遛狗，而且周末我给我的小狗洗澡，所以它很健康。(Wǒ měitiān zǎoshang zài gōngyuán liù gǒu, érqiě zhōumò wǒ gěi wǒ de xiǎogǒu xǐzǎo, suǒyǐ tā hěn jiànkāng.)",
        markScheme: [
          {
            point: "Fixes STPVO order to place 每天早上 and 在公园 before 遛狗 (每天早上在公园遛狗)",
            keywords: ["每天早上在公园遛狗", "zài gōngyuán liù gǒu"],
          },
          {
            point: "Fixes 洗澡我的小狗 → 给我的小狗洗澡 / 给小狗洗澡",
            keywords: ["给我的小狗洗澡", "给小狗洗澡", "gěi wǒ de xiǎogǒu xǐzǎo", "gěi xiǎogǒu xǐzǎo"],
          },
          {
            point: "Replaces human 他 with formal animal pronoun 它 (它很健康)",
            keywords: ["它很健康", "它"],
          },
        ],
        commonError:
          "Fixing STPVO and 给……洗澡 while overlooking the subtle character swap from human 他 to animal 它.",
      },
      {
        id: "pets-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "describing-pets",
        marks: 4,
        question:
          "Write a 4-layer Mandarin profile (Simplified Chinese + tone-marked Pinyin) of a pet parrot kept by your paternal grandfather. You must include: (1) its exact measure word, name, and age (four years old), (2) two natural appearance features (coloured wings and bright eyes) using Mandarin's innate-feature verb, (3) two positive character traits joined with the double-adjective frame, and (4) one mild quirk (a bit noisy in the morning) plus a clever trick it can perform (saying hello or speaking Chinese).",
        hints: [
          "Open with 爷爷养了一只鹦鹉，它叫……，今年四岁了.",
          "Describe wings (翅膀) and eyes (眼睛) with 长着 (zhǎngzhe).",
          "Join two positive traits with 又聪明又活泼, then contrast with 可是每天早上有点儿吵 and 会说中文 / 会说“你好”.",
        ],
        modelAnswer:
          "爷爷在阳台上养了一只鹦鹉，它叫小绿，今年四岁了。它长着绿色和黄色的翅膀，还有一双亮亮的眼睛。小绿又聪明又活泼，已经学会了说“你好”和几句中文！可是每天早上六点它就开始叫，有时候有点儿吵。(Yéye zài yángtái shàng yǎng le yì zhī yīngwǔ, tā jiào Xiǎolǜ, jīnnián sì suì le. Tā zhǎngzhe lǜsè hé huángsè de chìbǎng, hái yǒu yì shuāng liàngliàng de yǎnjing. Xiǎolǜ yòu cōngmíng yòu huópō, yǐjīng xuéhuì le shuō 'nǐ hǎo' hé jǐ jù Zhōngwén! Kěshì měitiān zǎoshang liù diǎn tā jiù kāishǐ jiào, yǒushíhou yǒudiǎnr chǎo.)",
        markScheme: [
          {
            point: "Introduces Grandpa's parrot with exact classifier 一只鹦鹉, name (叫), and age (四岁)",
            keywords: ["一只鹦鹉", "四岁", "yì zhī yīngwǔ", "sì suì"],
          },
          {
            point: "Describes coloured wings (翅膀) and eyes using 长着",
            keywords: ["长着", "翅膀", "zhǎngzhe", "chìbǎng"],
          },
          {
            point: "Joins two positive personality traits cleanly with 又……又……",
            keywords: ["又聪明", "又活泼", "又可爱", "yòu cōngmíng", "yòu huópō"],
          },
          {
            point: "Includes mild quirk 有点儿吵 and a clever speaking trick (会说 / 学会了说)",
            keywords: ["有点儿吵", "有点吵", "yǒudiǎnr chǎo"],
          },
        ],
        commonError:
          "Using 是 before 四岁, putting 吵 inside 又……又…… alongside 聪明, or forgetting the measure word 只 before 鹦鹉.",
      },
      {
        id: "pets-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        marks: 4,
        question:
          "Translate this 3-sentence pet-care update into idiomatic Simplified Chinese with tone-marked Pinyin, handling ongoing action, separable walk duration, and a completed vet visit accurately: *'Right now my older brother is training the puppy in the garden. Every evening he walks the dog in the park for half an hour on a leash. Yesterday Mum took the puppy to the vet clinic for a vaccination.'*",
        hints: [
          "Ongoing action right now: Subject + 正在 + Place/Action + 呢 (训练小狗).",
          "Separable duration for walking the dog: 用牵引绳在公园遛半个小时的狗 (or 遛狗遛半个小时) — NEVER tack 半个小时 after 遛狗 without splitting or repeating!",
          "Completed vet visit: 昨天妈妈带小狗去兽医诊所打针了 (serial verbs + final 了).",
        ],
        modelAnswer:
          "现在哥哥正在花园里训练小狗呢。每天晚上，他都用牵引绳在公园里遛半个小时的狗。昨天妈妈带小狗去兽医诊所打针了。(Xiànzài gēge zhèngzài huāyuán lǐ xùnliàn xiǎogǒu ne. Měitiān wǎnshang, tā dōu yòng qiānyǐnshéng zài gōngyuán lǐ liù bàn ge xiǎoshí de gǒu. Zuótiān māma dài xiǎogǒu qù shòuyī zhěnsuǒ dǎzhēn le.)",
        markScheme: [
          {
            point: "Expresses ongoing training with 正在……呢 and 训练小狗",
            keywords: ["正在", "训练", "zhèngzài", "xùnliàn"],
          },
          {
            point: "Handles separable walk duration accurately (遛半个小时的狗 / 遛狗遛半个小时) with leash (牵引绳)",
            keywords: ["牵引绳", "半个小时", "qiānyǐnshéng", "liù bàn ge xiǎoshí"],
          },
          {
            point: "Uses serial-verb vet pattern accurately (带小狗去兽医诊所 / 带小狗去看兽医)",
            keywords: ["兽医", "shòuyī"],
          },
          {
            point: "Includes vaccination (打针) and completed past marker 了",
            keywords: ["打针了", "打针", "dǎzhēn"],
          },
        ],
        commonError:
          "Writing *遛狗半个小时在公园* (breaking both STPVO and separable-verb duration) or mixing 正在 with completed 了.",
      },
    ],
  },
  {
    id: "pets-p4",
    title: "Written Paper 4 — Opinions, Singapore Context & IGCSE 0547 Synthesis",
    questions: [
      {
        id: "pets-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "reasons-for-against-pets",
        marks: 2,
        question:
          "Explain why English learners often choose the wrong preposition when translating *'allergic to dog fur'*, and write ONE complete Simplified Chinese sentence (with tone-marked Pinyin) stating that because your younger brother is allergic to dog fur, your family cannot keep a puppy.",
        hints: [
          "English uses 'to', tempting learners to write 到 or 给 — Mandarin locks allergies to one fixed preposition.",
          "Combine 因为……，所以…… with Subject + 对 + 狗毛 + 过敏.",
        ],
        modelAnswer:
          "English 'allergic to' tempts learners to write 到 or 给 (or drop the preposition and write *过敏狗毛*). In Mandarin, allergies strictly follow Subject + 对 (duì) + allergen + 过敏 (guòmǐn).\nSentence: 因为弟弟对狗毛过敏，所以我们家不能养小狗。(Yīnwèi dìdi duì gǒumáo guòmǐn, suǒyǐ wǒmen jiā bù néng yǎng xiǎogǒu.)",
        markScheme: [
          {
            point: "Explains the fixed allergy frame Subject + 对 (duì) + allergen + 过敏",
            keywords: ["对", "duì", "过敏", "guòmǐn"],
          },
          {
            point: "Writes the complete cause-effect sentence accurately with 因为……所以…… and 对狗毛过敏",
            keywords: ["对狗毛过敏", "duì gǒumáo guòmǐn"],
          },
        ],
        commonError:
          "Writing *弟弟过敏狗毛* or *弟弟给狗毛过敏* instead of 弟弟对狗毛过敏.",
      },
      {
        id: "pets-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "reasons-for-against-pets",
        marks: 3,
        question:
          "Give the exact Mandarin paired connective for each logical link below and write ONE original pet-topic sentence (Simplified Chinese + tone-marked Pinyin) demonstrating each pair: (1) cause and result, (2) concession and contrast, (3) reinforcing addition (*not only…, but also…*).",
        hints: [
          "Check all three power pairs from the opinions section: 因为……所以……, 虽然……但是……, and 不但……而且…….",
          "Remember to keep BOTH halves of every bracket pair in formal written Mandarin.",
        ],
        modelAnswer:
          "(1) Cause & result — 因为……，所以……: 因为家里空间太小，所以我们没有养大狗。(Yīnwèi jiā lǐ kōngjiān tài xiǎo, suǒyǐ wǒmen méiyǒu yǎng dàgǒu.)\n(2) Concession & contrast — 虽然……，但是……: 虽然养狗很花时间，但是它是我最好的朋友。(Suīrán yǎng gǒu hěn huā shíjiān, dànshì tā shì wǒ zuì hǎo de péngyou.)\n(3) Reinforcing addition — 不但……，而且……: 养宠物不但能陪伴我们，而且能培养责任感。(Yǎng chǒngwù búdàn néng péibàn wǒmen, érqiě néng péiyǎng zérèngǎn.)",
        markScheme: [
          {
            point: "Demonstrates paired 因为……，所以…… cleanly in a pet-topic sentence",
            keywords: ["因为", "所以", "yīnwèi", "suǒyǐ"],
          },
          {
            point: "Demonstrates paired 虽然……，但是…… cleanly in a pet-topic sentence",
            keywords: ["虽然", "但是", "suīrán", "dànshì"],
          },
          {
            point: "Demonstrates paired 不但……，而且…… cleanly in a pet-topic sentence",
            keywords: ["不但", "而且", "búdàn", "érqiě"],
          },
        ],
        commonError:
          "Cross-wiring pairs (e.g. *虽然……所以……* or *不但……但是……*) or dropping the closing bracket due to English interference.",
      },
      {
        id: "pets-p4-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "reasons-for-against-pets",
        marks: 2,
        question:
          "State TWO authentic cultural or practical reasons why many families in Singapore enjoy keeping goldfish or a small turtle in a flat, and write ONE supporting Mandarin sentence (Simplified Chinese + tone-marked Pinyin) using an exact animal measure word.",
        hints: [
          "Cultural angle: recall the homophone link between 鱼 (fish) and 余 (surplus, 年年有余).",
          "Practical flat-living angle: small space (空间小), quiet (安静, won't disturb neighbours), and Singapore HDB rules; remember 条 for goldfish and 只 for turtles.",
        ],
        modelAnswer:
          "Culturally, 鱼 (yú — fish) is a homophone for 余 (yú — surplus, as in 年年有余), so goldfish symbolise good fortune and prosperity. Practically, goldfish and turtles are very quiet, need little space in an HDB or condo flat, and will not disturb neighbours.\nSupporting sentence: 因为我家公寓空间不大，所以我们养了六条金鱼和一只小乌龟，它们都很安静。(Yīnwèi wǒ jiā gōngyù kōngjiān bú dà, suǒyǐ wǒmen yǎng le liù tiáo jīnyú hé yì zhī xiǎo wūguī, tāmen dōu hěn ānjìng.)",
        markScheme: [
          {
            point: "Gives two valid cultural/practical reasons (e.g. 鱼/余 surplus symbolism, quietness, limited flat space, HDB rules)",
            keywords: ["surplus", "homophone", "安静", "空间", "年年有余", "hdb"],
          },
          {
            point: "Writes an accurate Mandarin sentence using exact measure words (条金鱼 and/or 只乌龟)",
            keywords: ["条金鱼", "只小乌龟", "只乌龟", "tiáo jīnyú", "zhī xiǎo wūguī", "zhī wūguī"],
          },
        ],
        commonError:
          "Using 只 for goldfish (*六只金鱼*) or 条 for a turtle (*一条乌龟*).",
      },
      {
        id: "pets-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        marks: 3,
        question:
          "Explain the placement rule for Mandarin's concession connective (*'although'*) when two clauses have DIFFERENT subjects versus a SHARED subject, then translate BOTH sentences into Simplified Chinese with tone-marked Pinyin: (1) *'Although Mum is afraid of snakes, my older brother wants to keep a small lizard.'* (2) *'Although keeping a puppy is tiring, it brings our family a lot of joy.'*",
        hints: [
          "When Clause 1 and Clause 2 have DIFFERENT subjects (妈妈 vs 哥哥), 虽然 MUST stand BEFORE the first subject.",
          "When both clauses share the same topic/subject, 虽然 may sit either before or after it; lizard = 蜥蜴 (xīyì, classifier 只).",
        ],
        modelAnswer:
          "When two clauses have different subjects, 虽然 (suīrán) MUST come BEFORE the first subject. When both clauses share the same subject, 虽然 can sit either before or right after the subject.\n(1) 虽然妈妈很害怕蛇，但是哥哥想养一只小蜥蜴。(Suīrán māma hěn hàipà shé, dànshì gēge xiǎng yǎng yì zhī xiǎo xīyì.)\n(2) 养小狗虽然很累，但是它给我们全家带来了很多快乐。(Yǎng xiǎogǒu suīrán hěn lèi, dànshì tā gěi wǒmen quánjiā dàilái le hěn duō kuàilè.)",
        markScheme: [
          {
            point: "States clearly that with different subjects 虽然 sits before the first subject, whereas with a shared subject it can sit before or after",
            keywords: ["before the first subject", "before", "虽然", "suīrán"],
          },
          {
            point: "Translates sentence (1) with 虽然妈妈…但是哥哥… and 一只小蜥蜴",
            keywords: ["虽然妈妈", "一只小蜥蜴", "suīrán māma", "yì zhī xiǎo xīyì"],
          },
          {
            point: "Translates sentence (2) with 虽然……但是…… and bringing joy (带来……快乐)",
            keywords: ["带来", "快乐", "dàilái", "kuàilè"],
          },
        ],
        commonError:
          "Writing *妈妈虽然害怕蛇，但是哥哥……* with different subjects, or omitting 但是 in the second clause.",
      },
      {
        id: "pets-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        marks: 3,
        question:
          "Translate this opinion about elderly pet owners into natural Simplified Chinese with tone-marked Pinyin: *'I think keeping a gentle dog has many benefits for elderly people. It not only keeps them company so they do not feel lonely, but also encourages them to go to the park every day for more exercise.'*",
        hints: [
          "Key vocabulary: 温顺的小狗 (gentle dog), 对老人有很多好处 (many benefits for elderly people).",
          "Use 不但……，而且…… with 陪伴 (keep company), 不觉得孤独 (not feel lonely), and 每天去公园多做运动.",
        ],
        modelAnswer:
          "我觉得养一只温顺的小狗对老人有很多好处。它不但能陪伴他们、让他们不觉得孤独，而且能鼓励他们每天去公园多做运动。(Wǒ juéde yǎng yì zhī wēnshùn de xiǎogǒu duì lǎorén yǒu hěn duō hǎochù. Tā búdàn néng péibàn tāmen, ràng tāmen bù juéde gūdú, érqiě néng gǔlì tāmen měitiān qù gōngyuán duō zuò yùndòng.)",
        markScheme: [
          {
            point: "Expresses keeping a gentle dog and benefits for elderly people accurately (一只温顺的狗/小狗, 老人, 好处)",
            keywords: ["温顺", "老人", "好处", "wēnshùn", "lǎorén", "hǎochù"],
          },
          {
            point: "Uses 不但 with companionship and not feeling lonely (陪伴, 不觉得孤独)",
            keywords: ["陪伴", "孤独", "péibàn", "gūdú"],
          },
          {
            point: "Completes the bracket with 而且 and daily park exercise (每天去公园多做运动)",
            keywords: ["而且", "运动", "érqiě", "yùndòng"],
          },
        ],
        commonError:
          "Confusing 好处 (benefits) with 坏处 (drawbacks), or pairing 不但 with 但是 instead of 而且.",
      },
      {
        id: "pets-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "describing-pets",
        marks: 4,
        question:
          "Compare keeping a puppy with keeping goldfish in Simplified Chinese (with tone-marked Pinyin), following the strict comparison rule (NO *'very'* before the adjective!): (1) say a puppy is much livelier than goldfish, (2) say goldfish are quieter than a puppy and save more trouble, (3) state ONE drawback of keeping a puppy (cost or holiday travel), and (4) give your personal preference with a clear reason.",
        hints: [
          "Comparison frame: A 比 B + Adjective + 得多 (much more) or 更 + Adjective — NEVER put 很 or 非常 before the adjective!",
          "Useful vocabulary: 活泼得多 (much livelier), 安静 (quiet), 省事 (trouble-saving), 很花钱 / 出门旅游不方便.",
          "Close with 我更喜欢养……，因为…….",
        ],
        modelAnswer:
          "小狗比金鱼活泼得多，能陪我一起玩儿。不过，金鱼比小狗安静，而且也比养狗省事得多。养小狗虽然很有趣，但是买狗粮和看兽医很花钱，出门旅游也不方便。因为我住在公寓里，所以我更喜欢养几条金鱼。(Xiǎogǒu bǐ jīnyú huópō de duō, néng péi wǒ yìqǐ wánr. Búguò, jīnyú bǐ xiǎogǒu ānjìng, érqiě yě bǐ yǎng gǒu shěngshì de duō. Yǎng xiǎogǒu suīrán hěn yǒuqù, dànshì mǎi gǒuliáng hé kàn shòuyī hěn huā qián, chūmén lǚyóu yě bù fāngbiàn. Yīnwèi wǒ zhù zài gōngyù lǐ, suǒyǐ wǒ gèng xǐhuan yǎng jǐ tiáo jīnyú.)",
        markScheme: [
          {
            point: "Compares liveliness accurately with 比……活泼得多 (no 很 before 活泼)",
            keywords: ["活泼得多", "比金鱼活泼", "huópō de duō"],
          },
          {
            point: "Compares quietness and low effort accurately (比小狗安静 / 省事)",
            keywords: ["安静", "省事", "ānjìng", "shěngshì"],
          },
          {
            point: "Names a realistic drawback of dogs (花钱 / 出门旅游不方便 / 没时间照顾)",
            keywords: ["花钱", "不方便", "huā qián", "bù fāngbiàn"],
          },
          {
            point: "States a personal preference with a clear reason (更喜欢 + 因为……所以……)",
            keywords: ["更喜欢", "因为", "gèng xǐhuan", "yīnwèi"],
          },
        ],
        commonError:
          "Writing *小狗比金鱼很活泼* — 很 and 非常 are strictly forbidden in 比 comparisons.",
      },
      {
        id: "pets-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        marks: 4,
        question:
          "In an IGCSE speaking role-play, your friend says they plan to buy a big dog from a pet shop even though they live in a small Singapore flat and their parents work late. Write a polite, constructive 4-point Mandarin response (Simplified Chinese + tone-marked Pinyin) that: (1) raises the space and busy-parents drawbacks using cause-and-effect brackets, (2) recommends adopting from an animal shelter instead of buying, (3) suggests a quieter alternative pet with its exact measure word, and (4) reminds them that responsible ownership means daily care and using a leash in public parks.",
        hints: [
          "Open with 因为你家公寓空间太小，而且爸爸妈妈工作很忙、没时间照顾，所以不太适合养大狗.",
          "Include the shelter slogan 领养代替购买 / 从动物收容所领养.",
          "Suggest 一只安静的小猫 / 一只仓鼠 / 几条金鱼, and finish with 负责任 and 牵引绳.",
        ],
        modelAnswer:
          "因为你家住在小公寓里，没有足够的空间，而且爸爸妈妈工作很忙，没时间照顾大狗，所以我建议你不要养大狗。另外，最好从动物收容所领养代替购买。你可以先领养一只安静的小猫或者养几条金鱼。如果以后养狗，做一个负责任的主人，每天都要认真照顾它，出门遛狗的时候也必须用牵引绳。(Yīnwèi nǐ jiā zhù zài xiǎo gōngyù lǐ, méiyǒu zúgòu de kōngjiān, érqiě bàba māma gōngzuò hěn máng, méi shíjiān zhàogù dàgǒu, suǒyǐ wǒ jiànyì nǐ búyào yǎng dàgǒu. Lìngwài, zuìhǎo cóng dòngwù shōuróngsuǒ lǐngyǎng dàitì gòumǎi. Nǐ kěyǐ xiān lǐngyǎng yì zhī ānjìng de xiǎomāo huòzhě yǎng jǐ tiáo jīnyú. Rúguǒ yǐhòu yǎng gǒu, zuò yí ge fù zérèn de zhǔrén, měitiān dōu yào rènzhēn zhàogù tā, chūmén liù gǒu de shíhou yě bìxū yòng qiānyǐnshéng.)",
        markScheme: [
          {
            point: "Links limited space and lack of time using 因为……，所以……",
            keywords: ["空间", "没时间照顾", "所以", "kōngjiān", "méi shíjiān"],
          },
          {
            point: "Recommends adopting from an animal shelter instead of buying (领养 / 动物收容所 / 领养代替购买)",
            keywords: ["领养", "动物收容所", "lǐngyǎng"],
          },
          {
            point: "Suggests a quieter alternative pet with its exact classifier (只小猫 / 只仓鼠 / 条金鱼 / 只乌龟)",
            keywords: ["只安静的小猫", "只小猫", "条金鱼", "只仓鼠", "只乌龟", "tiáo jīnyú"],
          },
          {
            point: "Highlights responsible ownership (负责任) and park leash rule (牵引绳)",
            keywords: ["负责任", "牵引绳", "fù zérèn", "qiānyǐnshéng"],
          },
        ],
        commonError:
          "Dropping 所以 after 因为, confusing 空间 (space) with 时间 (time), or omitting exact animal classifiers.",
      },
      {
        id: "pets-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        marks: 4,
        question:
          "Spot and explain ALL FOUR errors in this IGCSE draft paragraph, then rewrite the complete paragraph accurately in Simplified Chinese with tone-marked Pinyin: *虽然我姐姐过敏猫毛，所以我们家没有养猫。我有一只热带鱼和二匹马的照片。我觉得养狗很累，而且能培养责任感，所以我最喜欢他。*",
        hints: [
          "Error 1 (sentence 1): mismatched connective brackets AND missing allergy preposition.",
          "Error 2 (sentence 2): check BOTH the tropical-fish classifier AND the word for 'two' before a measure word.",
          "Error 3 (sentence 3): 'tiring' vs 'builds responsibility' is a CONTRAST, not an addition — switch connectives.",
          "Error 4 (end of sentence 3): check the pronoun referring back to a dog.",
        ],
        modelAnswer:
          "1) Change 虽然……所以…… to 因为……所以…… and fix *过敏猫毛* → 对猫毛过敏。\n2) Change *一只热带鱼* to 一条热带鱼 (fish take 条) and *二匹马* to 两匹马 (standalone 2 takes 两).\n3) 'Tiring' and 'builds responsibility' contrast, so replace *很累，而且……* with 虽然很累，但是…….\n4) Replace human pronoun 他 with animal pronoun 它.\nCorrected paragraph: 因为我姐姐对猫毛过敏，所以我们家没有养猫。我有一条热带鱼和两匹马的照片。我觉得养狗虽然很累，但是能培养责任感，所以我最喜欢它。(Yīnwèi wǒ jiějie duì māomáo guòmǐn, suǒyǐ wǒmen jiā méiyǒu yǎng māo. Wǒ yǒu yì tiáo rèdàiyú hé liǎng pǐ mǎ de zhàopiàn. Wǒ juéde yǎng gǒu suīrán hěn lèi, dànshì néng péiyǎng zérèngǎn, suǒyǐ wǒ zuì xǐhuan tā.)",
        markScheme: [
          {
            point: "Fixes Sentence 1 to 因为……对猫毛过敏，所以……",
            keywords: ["对猫毛过敏", "duì māomáo guòmǐn"],
          },
          {
            point: "Fixes both classifiers/numbers in Sentence 2: 一条热带鱼 and 两匹马",
            keywords: ["一条热带鱼", "两匹马", "yì tiáo rèdàiyú", "liǎng pǐ mǎ"],
          },
          {
            point: "Replaces the clashing 而且 with a balanced 虽然……但是…… contrast",
            keywords: ["但是", "dànshì"],
          },
          {
            point: "Changes human pronoun 他 to animal pronoun 它 (最喜欢它)",
            keywords: ["最喜欢它", "它"],
          },
        ],
        commonError:
          "Correcting *一只热带鱼* while forgetting *二匹马* → 两匹马, or failing to see why *很累，而且能培养责任感* clashes logically.",
      },
      {
        id: "pets-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        marks: 5,
        question:
          "Write a persuasive note (85–100 characters in Simplified Chinese + tone-marked Pinyin) to your parents asking them to let you adopt a pet rabbit or kitten next school holiday. You must include: (1) acknowledging TWO of their worries (e.g. cost, busy routine, or holiday inconvenience) using concession brackets, (2) explaining TWO personal benefits (companionship, relaxing after school, or building responsibility) using *'not only…, but also…'*, (3) committing to TWO concrete daily/weekly care chores in accurate STPVO order, (4) stating your wish to adopt from an animal shelter with the pet's exact measure word, and (5) politely asking them to agree.",
        hints: [
          "Open politely (爸爸妈妈：) and acknowledge worries with 虽然照顾宠物很花时间，而且买食物和看兽医也很花钱，但是我已经做好准备了。",
          "Stack two benefits: 养宠物不但能陪伴我、帮我放松心情，而且能培养我的责任感。",
          "Commit to STPVO chores (e.g. 每天早上喂食, 每星期清理笼子/猫砂盆, 放学后在客厅陪它玩儿) and close with 希望你们同意我们从动物收容所领养一只温顺的小兔子/小猫！",
        ],
        modelAnswer:
          "爸爸妈妈：虽然我知道照顾宠物很花时间，出门旅游也不太方便，但是我已经做好准备了。养一只小兔子不但能陪伴我、帮我放学后放松心情，而且能培养我的责任感。我答应每天早上七点在客厅给它喂食、换干净的水，每星期六清理一次笼子。另外，我们可以从动物收容所领养代替购买。希望你们同意我下个假期领养一只温顺的小兔子！(Bàba māma: Suīrán wǒ zhīdào zhàogù chǒngwù hěn huā shíjiān, chūmén lǚyóu yě bú tài fāngbiàn, dànshì wǒ yǐjīng zuòhǎo zhǔnbèi le. Yǎng yì zhī xiǎo tùzi búdàn néng péibàn wǒ, bāng wǒ fàngxué hòu fàngsōng xīnqíng, érqiě néng péiyǎng wǒ de zérèngǎn. Wǒ dāying měitiān zǎoshang qī diǎn zài kètīng gěi tā wèishí, huàn gānjìng de shuǐ, měi xīngqīliù qīnglǐ yí cì lóngzi. Lìngwài, wǒmen kěyǐ cóng dòngwù shōuróngsuǒ lǐngyǎng dàitì gòumǎi. Xīwàng nǐmen tóngyì wǒ xià ge jiàqī lǐngyǎng yì zhī wēnshùn de xiǎo tùzi!)",
        markScheme: [
          {
            point: "Acknowledges parents' worries (花时间 / 花钱 / 旅游不方便 / 忙) inside a paired 虽然……，但是…… concession",
            keywords: ["虽然", "但是", "suīrán", "dànshì"],
          },
          {
            point: "Stacks two clear benefits (陪伴 / 放松心情 / 责任感) using paired 不但……，而且……",
            keywords: ["不但", "而且", "责任感", "陪伴", "érqiě"],
          },
          {
            point: "Promises two concrete daily/weekly care chores in accurate STPVO order (喂食 / 换水 / 清理笼子 / 清理猫砂盆 / 梳毛)",
            keywords: ["清理", "喂食", "换干净的水", "梳毛", "qīnglǐ", "wèishí"],
          },
          {
            point: "Proposes shelter adoption with exact animal classifier (动物收容所 + 领养 + 一只)",
            keywords: ["动物收容所", "领养", "一只", "lǐngyǎng"],
          },
          {
            point: "Politely asks parents to agree (同意 tóngyì)",
            keywords: ["同意", "tóngyì"],
          },
        ],
        commonError:
          "Writing a one-sided demand without acknowledging parents' concerns, dropping 但是/而且, or forgetting the measure word 只.",
      },
      {
        id: "pets-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        marks: 5,
        question:
          "Write an IGCSE 0547 email (95–115 characters in Simplified Chinese + tone-marked Pinyin) to your pen pal in Beijing about the animals in your extended family. Weave together ALL FIVE points naturally: (1) **Past**: when your family got your ginger cat and six goldfish (using exact classifiers and completed action), (2) **Appearance & character**: describe the cat's looks and personality (double trait + one mild quirk), (3) **Shared care routine**: explain how you and another family member divide TWO STPVO care jobs (e.g. brushing fur and changing fish-tank water), (4) **Extended family contrast**: mention your uncle's horse on a farm using its exact classifier, and (5) **Reflection & closing question**: state why pets are true family members and ask what pet your pen pal keeps or wants in the future.",
        hints: [
          "Check all three classifiers in one email: 一只橘猫 (cat), 六条金鱼 (goldfish), 一匹白马/棕色的马 (horse).",
          "Describe the cat with 胖乎乎 / 长着……, 又温顺又可爱, and 有点儿懒.",
          "Split care chores cleanly: 我每天给小猫梳毛, 爸爸每两周给鱼缸换一次水; close with 家庭成员 and 你家养宠物吗？将来你想养什么宠物？",
        ],
        modelAnswer:
          "你好！去年我家领养了一只胖乎乎的橘猫，叫橘子，还在客厅养了六条金鱼。橘子今年两岁，长着短短的尾巴，性格又温顺又可爱，可是有点儿懒，每天在沙发上睡十四个小时。放学以后，我在客厅给橘子梳毛、陪它玩儿；爸爸每两周给鱼缸换一次水。另外，我叔叔在农场养了一匹白马，我假期打算去看它。我觉得宠物不只是动物，还是我们的家庭成员。你家现在有宠物吗？将来你想养什么宠物？(Nǐ hǎo! Qùnián wǒ jiā lǐngyǎng le yì zhī pànghūhū de júmāo, jiào Júzi, hái zài kètīng yǎng le liù tiáo jīnyú. Júzi jīnnián liǎng suì, zhǎngzhe duǎnduǎn de wěiba, xìnggé yòu wēnshùn yòu kě'ài, kěshì yǒudiǎnr lǎn, měitiān zài shāfā shàng shuì shísì ge xiǎoshí. Fàngxué yǐhòu, wǒ zài kètīng gěi Júzi shū máo, péi tā wánr; bàba měi liǎng zhōu gěi yúgāng huàn yí cì shuǐ. Lìngwài, wǒ shūshu zài nóngchǎng yǎng le yì pǐ báimǎ, wǒ jiàqī dǎsuàn qù kàn tā. Wǒ juéde chǒngwù bù zhǐ shì dòngwù, hái shì wǒmen de jiātíng chéngyuán. Nǐ jiā xiànzài yǒu chǒngwù ma? Jiānglái nǐ xiǎng yǎng shénme chǒngwù?)",
        markScheme: [
          {
            point: "Uses past timeframe (去年 + 了) and exact classifiers for both pets (一只橘猫 and 六条金鱼)",
            keywords: ["一只", "六条金鱼", "liù tiáo jīnyú"],
          },
          {
            point: "Describes the cat using innate features/traits (又……又……) and a mild quirk (有点儿懒 / 有点儿淘气)",
            keywords: ["又温顺", "又可爱", "有点儿懒", "yǒudiǎnr lǎn"],
          },
          {
            point: "Divides two STPVO care tasks accurately (给…梳毛 and 给鱼缸换…水)",
            keywords: ["梳毛", "鱼缸", "shū máo", "yúgāng"],
          },
          {
            point: "Mentions uncle's horse on a farm with exact classifier 匹 (一匹马 / 一匹白马)",
            keywords: ["一匹白马", "一匹", "yì pǐ"],
          },
          {
            point: "States pets are family members (家庭成员) and closes with a question to the pen pal",
            keywords: ["家庭成员", "jiātíng chéngyuán"],
          },
        ],
        commonError:
          "Mixing up the three classifiers (只/条/匹) across the paragraph, putting 给 after 梳毛, or forgetting to include a closing question for the pen pal.",
      },
    ],
  },
];

// Audited MCQ bank for Year 9 Mandarin Chinese — Pets & Animal Care (宠物)
// 6 papers × 20 MCQs = 120 MCQs. Simplified Chinese with tone-marked Pinyin throughout.
import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "pets-m1",
    title: "MCQ Paper 1 — Pets, Measure Words & Descriptions",
    questions: [
      {
        id: "pets-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "Which measure word correctly completes **我家有两___金鱼** (My family has two goldfish)?",
        options: ["条 (tiáo)", "只 (zhī)", "匹 (pǐ)", "个 (gè)"],
        answerIndex: 0,
        hints: [
          "Think about the visual shape of a goldfish.",
          "Long, slender or swimming creatures like fish and snakes share one specific classifier.",
        ],
        explanation:
          "Goldfish (**金鱼**) are long, slender swimming creatures, so they take **条 (tiáo)**: **两条金鱼**. Using **只** or **个** for fish is a common error, and **匹** is only for horses.",
      },
      {
        id: "pets-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "How do you say **two horses** accurately in Simplified Mandarin?",
        options: ["二匹马 (èr pǐ mǎ)", "两匹马 (liǎng pǐ mǎ)", "两只马 (liǎng zhī mǎ)", "两条马 (liǎng tiáo mǎ)"],
        answerIndex: 1,
        hints: [
          "Check BOTH the number two before a measure word AND the special classifier for horses.",
          "Horses take 匹 (pǐ), and 2 before a measure word is always 两 (liǎng).",
        ],
        explanation:
          "Horses always take the classifier **匹 (pǐ)**, and the number two directly before any measure word must be **两 (liǎng)**, giving **两匹马 (liǎng pǐ mǎ)**. *二匹马* breaks the 两 rule and *两只马* uses the wrong classifier.",
      },
      {
        id: "pets-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "What does **仓鼠 (cāngshǔ)** mean in English?",
        options: ["guinea pig", "little rabbit", "hamster", "tortoise"],
        answerIndex: 2,
        hints: [
          "Look at the second character 鼠 (shǔ), which means rodent/mouse.",
          "仓 means storehouse — this small pet stores food in its cheeks!",
        ],
        explanation:
          "**仓鼠 (cāngshǔ)** literally means *storehouse mouse* — a **hamster** (taking **只**: 一只仓鼠). A rabbit is 兔子, a tortoise is 乌龟, and a guinea pig is 荷兰猪.",
      },
      {
        id: "pets-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "Which group of animals ALL take the measure word **只 (zhī)**?",
        options: [
          "小狗、金鱼、马",
          "小猫、热带鱼、蛇",
          "兔子、乌龟、马",
          "小狗、兔子、乌龟",
        ],
        answerIndex: 3,
        hints: [
          "Eliminate any list that contains fish (金鱼/热带鱼), snakes (蛇), or horses (马).",
          "Compact pets, birds, and turtles all share 只 (zhī).",
        ],
        explanation:
          "**小狗、兔子、乌龟** (puppy, rabbit, turtle) all take **只 (zhī)**. Goldfish and snakes require **条 (tiáo)**, while horses require **匹 (pǐ)**.",
      },
      {
        id: "pets-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "Which pronoun should you use in formal written Mandarin to refer back to your pet cat or dog?",
        options: ["他 (tā)", "它 (tā)", "她 (tā)", "他们 (tāmen)"],
        answerIndex: 1,
        hints: [
          "All three singular pronouns sound identical (tā), so look closely at the left-hand radical.",
          "Animals and inanimate objects use the character without the person or woman radical.",
        ],
        explanation:
          "Formal Simplified Mandarin uses **它 (tā)** for animals and things: **它很可爱**. **他** and **她** are for people, and **们** is a plural suffix.",
      },
      {
        id: "pets-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Which sentence correctly translates *\"My puppy is very lively\"* without any grammar errors?",
        options: [
          "我的小狗是活泼。",
          "我的小狗活泼很。",
          "我的小狗很活泼。",
          "我的小狗是有活泼。",
        ],
        answerIndex: 2,
        hints: [
          "Remember how Mandarin links a subject to an adjective like 活泼 (huópō).",
          "Never use 是 before a plain adjective; place 很 directly before the adjective.",
        ],
        explanation:
          "Mandarin adjectives do not take **是**; place **很** directly before the adjective: **我的小狗很活泼 (Wǒ de xiǎogǒu hěn huópō)**. Putting 很 after the adjective or inserting 是 is ungrammatical.",
      },
      {
        id: "pets-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "What does **小兔子长着长长的耳朵和短短的尾巴** describe?",
        options: [
          "The little rabbit has long ears and a short tail.",
          "The little rabbit has short fur and a long tail.",
          "The little rabbit has big eyes and small paws.",
          "The little rabbit has white ears and long paws.",
        ],
        answerIndex: 0,
        hints: [
          "Break down the two nouns: 耳朵 (ěrduo) and 尾巴 (wěiba).",
          "长长 means long, and 短短 means short.",
        ],
        explanation:
          "**耳朵 (ěrduo)** means ears and **尾巴 (wěiba)** means tail, with **长着** introducing inborn features — so **小兔子长着长长的耳朵和短短的尾巴** means *The little rabbit has long ears and a short tail*.",
      },
      {
        id: "pets-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Which sentence uses **有点儿 (yǒudiǎnr)** accurately to describe a pet?",
        options: [
          "我的小猫淘气有点儿。",
          "我的小猫有点儿很淘气。",
          "我的小猫非常有点儿懒。",
          "我的小猫有时候有点儿淘气。",
        ],
        answerIndex: 3,
        hints: [
          "Check where 有点儿 must stand relative to the adjective.",
          "有点儿 goes directly BEFORE the adjective and is never stacked with 很 or 非常.",
        ],
        explanation:
          "**有点儿 (yǒudiǎnr)** always stands immediately before a slightly negative adjective without **很/非常**: **我的小猫有时候有点儿淘气** (*My kitten is a bit naughty sometimes*).",
      },
      {
        id: "pets-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Which sentence best combines two positive character traits using **又……又……**?",
        options: [
          "我的小狗很又聪明又活泼。",
          "我的小狗聪明又活泼又。",
          "我的小狗又聪明又活泼。",
          "我的小狗又聪明和又活泼。",
        ],
        answerIndex: 2,
        hints: [
          "Follow the tight frame: Subject + 又 + Adj 1 + 又 + Adj 2.",
          "Do not add 很 or 和 inside the 又……又…… pattern.",
        ],
        explanation:
          "The exact pattern is **又 + Adj 1 + 又 + Adj 2**: **我的小狗又聪明又活泼** (*My puppy is both clever and lively*). Never insert **很** or **和** into this structure.",
      },
      {
        id: "pets-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "In the sentence **这只小狗的毛又白又软**, what does **毛 (máo)** refer to?",
        options: ["its paws", "its fur", "its tail", "its ears"],
        answerIndex: 1,
        hints: [
          "Look at the two adjectives describing 毛: 白 (white) and 软 (soft).",
          "This character also appears in the pet name 毛毛 (Máomao — Fluffy).",
        ],
        explanation:
          "**毛 (máo)** means **fur** (or feathers/hair), so **这只小狗的毛又白又软** means *This puppy's fur is both white and soft*. Paws are 爪子, tail is 尾巴, and ears are 耳朵.",
      },
      {
        id: "pets-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "How do you say *\"Every Saturday I give my puppy a bath\"* in natural Mandarin?",
        options: [
          "我每个星期六洗澡小狗。",
          "我洗澡小狗每个星期六。",
          "我每个星期六小狗洗澡。",
          "我每个星期六给小狗洗澡。",
        ],
        answerIndex: 3,
        hints: [
          "洗澡 (xǐzǎo) is a verb-object compound and cannot take a second object directly after it.",
          "Use 给 (gěi) + pet right before 洗澡, keeping Time before the verb.",
        ],
        explanation:
          "Because **洗澡** already contains its own object (*澡*), the pet must be introduced beforehand with **给**: **我每个星期六给小狗洗澡** (*Every Saturday I give the puppy a bath*).",
      },
      {
        id: "pets-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "Which sentence follows correct **STPVO** word order for *\"I walk the dog in the park every morning\"*?",
        options: [
          "我每天早上在公园遛狗。",
          "我遛狗每天早上在公园。",
          "我在公园遛狗每天早上。",
          "我每天早上遛狗在公园。",
        ],
        answerIndex: 0,
        hints: [
          "Recall STPVO: Subject → Time → Place → Verb + Object.",
          "Place BOTH 每天早上 (Time) and 在公园 (Place) before 遛狗 (Verb+Object).",
        ],
        explanation:
          "Following **Subject + Time + Place + Verb + Object**, **我每天早上在公园遛狗** places **每天早上** and **在公园** neatly before **遛狗**. Putting Time or Place at the end is English word order.",
      },
      {
        id: "pets-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Which preposition completes **妹妹___猫毛过敏** (My younger sister is allergic to cat fur)?",
        options: ["给 (gěi)", "对 (duì)", "在 (zài)", "跟 (gēn)"],
        answerIndex: 1,
        hints: [
          "Mandarin uses one fixed preposition to mean 'towards / to' in the allergy pattern.",
          "Recall: Subject + ___ + allergen + 过敏 (guòmǐn).",
        ],
        explanation:
          "Allergies always follow **Subject + 对 + allergen + 过敏**: **妹妹对猫毛过敏** (*My younger sister is allergic to cat fur*). Using 给, 在, or 跟 is incorrect here.",
      },
      {
        id: "pets-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Choose the most accurate Mandarin sentence for *\"Although keeping a dog is tiring, it is my best friend.\"*",
        options: [
          "因为养狗很累，所以它是我最好的朋友。",
          "不但养狗很累，而且它是我最好的朋友。",
          "养狗很累虽然，但是它是我最好的朋友。",
          "养狗虽然很累，但是它是我最好的朋友。",
        ],
        answerIndex: 3,
        hints: [
          "Contrast requires 虽然……但是……, not 因为……所以…… or 不但……而且…….",
          "Check where 虽然 stands in the first clause — never at the very end before the comma.",
        ],
        explanation:
          "**养狗虽然很累，但是它是我最好的朋友** correctly pairs **虽然** (before the predicate *很累*) with **但是** to express concession (*although… yet…*). **因为……所以……** expresses cause, not contrast.",
      },
      {
        id: "pets-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "common-pets-measure-words",
        question: "Look carefully at the tones of **只** in **我只有一只小猫**. Which Pinyin reading is completely accurate?",
        options: [
          "Wǒ zhǐ yǒu yì zhī xiǎomāo.",
          "Wǒ zhī yǒu yì zhǐ xiǎomāo.",
          "Wǒ zhī yǒu yì zhī xiǎomāo.",
          "Wǒ zhǐ yǒu yì zhǐ xiǎomāo.",
        ],
        answerIndex: 0,
        hints: [
          "The first 只 means 'only' (adverb); the second 只 is the animal measure word.",
          "'Only' is 3rd tone (zhǐ) and the animal measure word is 1st tone (zhī).",
        ],
        explanation:
          "The character **只** has two readings here: **zhǐ** (3rd tone = *only*) before 有, and **zhī** (1st tone = animal classifier) before 小猫 — giving **Wǒ zhǐ yǒu yì zhī xiǎomāo.**",
      },
      {
        id: "pets-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "Which bonus animal measure word correctly completes **爷爷的农场里有三___牛** (Grandpa's farm has three cows)?",
        options: ["只 (zhī)", "匹 (pǐ)", "头 (tóu)", "条 (tiáo)"],
        answerIndex: 2,
        hints: [
          "Large farm livestock like cows (牛) and pigs (猪) use a special classifier meaning 'head'.",
          "It is pronounced in the 2nd tone: tóu.",
        ],
        explanation:
          "Large farm livestock such as **牛 (niú — cow)** and **猪 (zhū — pig)** take **头 (tóu)**: **三头牛**. A common trap is choosing **匹 (pǐ)** (which is exclusively for horses) or **只 (zhī)** (for compact pets and birds).",
      },
      {
        id: "pets-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "How do you say **twenty birds** accurately in Simplified Mandarin?",
        options: [
          "两十只鸟 (liǎngshí zhī niǎo)",
          "二十只鸟 (èrshí zhī niǎo)",
          "二十条鸟 (èrshí tiáo niǎo)",
          "两十个鸟 (liǎngshí ge niǎo)",
        ],
        answerIndex: 1,
        hints: [
          "Does the number 20 use 二 or 两?",
          "Birds (鸟) take the compact/bird animal classifier 只 (zhī).",
        ],
        explanation:
          "Only standalone 2 before a measure word switches to **两**; numbers like 12 and 20 keep **二**, and birds take **只**, giving **二十只鸟 (èrshí zhī niǎo)**. Over-applying **两** to make *两十* or using **条** for birds are common traps.",
      },
      {
        id: "pets-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Which sentence accurately states *\"My little turtle is five years old this year\"* without an English-transfer mistake?",
        options: [
          "我的小乌龟是今年五岁。",
          "我的小乌龟今年是五岁。",
          "我的小乌龟今年有五岁。",
          "我的小乌龟今年五岁了。",
        ],
        answerIndex: 3,
        hints: [
          "In Mandarin, age phrases link directly to the subject without using 是 (shì) or 有 (yǒu).",
          "Pattern: Subject + 今年 + Number + 岁 + 了.",
        ],
        explanation:
          "Mandarin states age directly without **是**: **我的小乌龟今年五岁了 (Wǒ de xiǎo wūguī jīnnián wǔ suì le)**. Copying English *'is'* to write **是五岁** is a classic learner mistake.",
      },
      {
        id: "pets-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "In the sentence **小猫长着一双大大的蓝眼睛**, which physical feature of the kitten is described?",
        options: [
          "a pair of big blue eyes",
          "a pair of long white ears",
          "four soft brown paws",
          "a short fluffy grey tail",
        ],
        answerIndex: 0,
        hints: [
          "Look at the colour 蓝 (lán — blue) and the noun 眼睛 (yǎnjing).",
          "一双 (yì shuāng) counts natural pairs like eyes or hands.",
        ],
        explanation:
          "**一双大大的蓝眼睛** means **a pair of big blue eyes** (**蓝** = blue, **眼睛** = eyes, introduced with **长着**). Students sometimes confuse **眼睛 (eyes)** with **耳朵 (ears)** or **爪子 (paws)**.",
      },
      {
        id: "pets-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-pets",
        question: "Why do teachers often advise against *我的小狗又可爱又淘气* in exam writing, and what is the safer rewrite?",
        options: [
          "Insert 是 before the first 又 so it becomes 是又可爱又淘气.",
          "Swap the two adjectives around to write 又淘气又可爱.",
          "Split the positive and negative traits using 可是有点儿淘气.",
          "Add 很 after both occurrences of 又 to make 又很可爱又很淘气.",
        ],
        answerIndex: 2,
        hints: [
          "Check the tone of 可爱 (positive) versus 淘气 (mildly negative).",
          "For exam writing, keep both adjectives in 又……又…… the same positive or negative tone.",
        ],
        explanation:
          "In exam writing, **又……又……** is safest with two adjectives of the same positive or negative tone (native speakers do say 又可爱又淘气 affectionately, but examiners reward the clearer contrast). Because **可爱** (cute) is positive and **淘气** (naughty) is mildly negative, you should split them with contrast: **很可爱，可是有点儿淘气**. Swapping their order or inserting **是** / **很** does not fix the tone clash.",
      },
    ],
  },
  {
    id: "pets-m2",
    title: "MCQ Paper 2 — Pet Care, Routines & Everyday Usage",
    questions: [
      {
        id: "pets-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "caring-for-pets",
        question: "What does the phrase **带小狗去看兽医 (dài xiǎogǒu qù kàn shòuyī)** mean?",
        options: [
          "buy dog food at the pet shop",
          "train the puppy in the park",
          "take the puppy to see the vet",
          "give the puppy a warm bath",
        ],
        answerIndex: 2,
        hints: [
          "Look at 兽医 (shòuyī): 医 means doctor (as in 医生).",
          "带 (dài) means to take/bring along.",
        ],
        explanation:
          "**带 (dài)** = take, **看兽医 (kàn shòuyī)** = see the vet (animal doctor), so **带小狗去看兽医** means *take the puppy to see the vet*.",
      },
      {
        id: "pets-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "caring-for-pets",
        question: "Which Mandarin verb means **to feed** (a pet)?",
        options: ["喂 (wèi)", "遛 (liù)", "陪 (péi)", "养 (yǎng)"],
        answerIndex: 0,
        hints: [
          "Look at the left-hand radical of the four characters.",
          "The character for 'to feed' has the mouth radical 口 on the left!",
        ],
        explanation:
          "**喂 (wèi)** carries the mouth radical **口** and means *to feed* (e.g. **喂狗 / 喂食**). **遛** means walk a dog, **陪** means accompany, and **养** means keep/raise.",
      },
      {
        id: "pets-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "caring-for-pets",
        question: "In **放学后我陪小狗玩儿**, what does **陪 (péi)** express?",
        options: [
          "to brush its fur",
          "to feed it dinner",
          "to clean its cage",
          "to keep it company",
        ],
        answerIndex: 3,
        hints: [
          "Notice the structure: 陪 + someone/pet + Verb (玩儿 = play).",
          "It is the same first character as 陪伴 (péibàn — companionship).",
        ],
        explanation:
          "**陪 (péi)** means *to accompany / keep company*, so **陪小狗玩儿** means *to play with the puppy (keep it company playing)*.",
      },
      {
        id: "pets-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "describing-pets",
        question: "Which adjective describes a calm, well-behaved dog that never bites strangers?",
        options: ["淘气 (táoqì)", "温顺 (wēnshùn)", "吵 (chǎo)", "胆小 (dǎnxiǎo)"],
        answerIndex: 1,
        hints: [
          "Rule out negative traits like naughty (淘气), noisy (吵), and timid (胆小).",
          "Look for the word meaning 'gentle / docile'.",
        ],
        explanation:
          "**温顺 (wēnshùn)** means *gentle / docile*, ideal for a calm, friendly dog. **淘气** is naughty, **吵** is noisy, and **胆小** is timid.",
      },
      {
        id: "pets-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "A family keeps **五条金鱼** in the living room. Which weekly job matches this pet?",
        options: [
          "给鱼缸换水 (gěi yúgāng huàn shuǐ)",
          "去公园遛金鱼 (qù gōngyuán liù jīnyú)",
          "每天给金鱼梳毛 (měitiān gěi jīnyú shū máo)",
          "用牵引绳带鱼散步 (yòng qiānyǐnshéng dài yú sànbù)",
        ],
        answerIndex: 0,
        hints: [
          "Goldfish live in a 鱼缸 (yúgāng — fish tank) and do not have fur or walk on leads!",
          "换水 (huàn shuǐ) means 'to change the water'.",
        ],
        explanation:
          "**给鱼缸换水 (gěi yúgāng huàn shuǐ)** means *to change the water in the fish tank*, the essential care task for **五条金鱼**. Fish cannot be brushed (**梳毛**) or walked on a leash (**牵引绳**).",
      },
      {
        id: "pets-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "What does **我每星期清理一次仓鼠的笼子** tell us?",
        options: [
          "I feed my hamster fresh carrots every morning.",
          "I take my hamster to the vet once a month.",
          "I clean out the hamster's cage once a week.",
          "I buy a new cage for my hamster every year.",
        ],
        answerIndex: 2,
        hints: [
          "Decode the key nouns and verbs: 每星期一次 (once a week), 清理 (clean), 笼子 (cage).",
          "仓鼠 (cāngshǔ) is a hamster.",
        ],
        explanation:
          "**每星期一次** = once a week, **清理 (qīnglǐ)** = clean out, **笼子 (lóngzi)** = cage — so **我每星期清理一次仓鼠的笼子** means *I clean out the hamster's cage once a week*.",
      },
      {
        id: "pets-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "How should you say **twelve goldfish** in Mandarin?",
        options: [
          "十两条金鱼 (shíliǎng tiáo jīnyú)",
          "十二只金鱼 (shí'èr zhī jīnyú)",
          "两十条金鱼 (liǎngshí tiáo jīnyú)",
          "十二条金鱼 (shí'èr tiáo jīnyú)",
        ],
        answerIndex: 3,
        hints: [
          "Does the 二 → 两 switch apply to 12, or ONLY to standalone 2?",
          "12 is ALWAYS 十二 (never *十两*), and goldfish take 条 (tiáo).",
        ],
        explanation:
          "Standalone 2 becomes **两**, but compound numbers like 12 and 22 always keep **二**: **十二条金鱼 (shí'èr tiáo jīnyú)** with **条** for fish.",
      },
      {
        id: "pets-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Read: **我的小猫叫雪球，今年四岁了。** Which statement is true?",
        options: [
          "The kitten is called Maomao and is two years old.",
          "The kitten is called Xueqiu and is four years old.",
          "The family owns four white kittens called Xueqiu.",
          "The kitten was adopted four months ago in winter.",
        ],
        answerIndex: 1,
        hints: [
          "叫 (jiào) introduces the pet's name: 雪球 (Xuěqiú — Snowball).",
          "四岁 (sì suì) gives the age (4 years old), not the quantity of cats.",
        ],
        explanation:
          "**叫雪球** tells us the cat's name is **Xueqiu (Snowball)**, and **今年四岁了** tells us it is **four years old** this year.",
      },
      {
        id: "pets-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Which sentence correctly uses **因为……，所以……** to explain why a family does not keep a big dog?",
        options: [
          "虽然我家公寓太小，所以没有养大狗。",
          "因为我家公寓太小，但是没有养大狗。",
          "因为我家公寓太小，所以没有养大狗。",
          "所以我家公寓太小，因为没有养大狗。",
        ],
        answerIndex: 2,
        hints: [
          "Cause comes first with 因为 (because); result comes second with 所以 (therefore/so).",
          "Never mix 虽然 with 所以, or 因为 with 但是!",
        ],
        explanation:
          "**因为** (cause) pairs strictly with **所以** (result): **因为我家公寓太小，所以没有养大狗** (*Because our flat is too small, we don't keep a big dog*).",
      },
      {
        id: "pets-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "What benefit of keeping a pet is mentioned in **照顾宠物可以培养孩子的责任感**?",
        options: [
          "It helps children develop a sense of responsibility.",
          "It helps children save a lot of pocket money.",
          "It helps children finish school homework faster.",
          "It stops children from ever feeling tired at home.",
        ],
        answerIndex: 0,
        hints: [
          "Focus on 责任感 (zérèngǎn): 责任 means responsibility, 感 means sense/feeling.",
          "培养 (péiyǎng) means to cultivate/develop.",
        ],
        explanation:
          "**培养 (péiyǎng)** = develop/cultivate, **责任感 (zérèngǎn)** = sense of responsibility — so **照顾宠物可以培养孩子的责任感** means *Looking after a pet can develop children's sense of responsibility*.",
      },
      {
        id: "pets-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "In Singapore, what item must dog owners use in public parks according to **遛狗的时候必须用牵引绳**?",
        options: [
          "a plastic fish tank",
          "a dog leash or lead",
          "a soft fur brush",
          "a hamster cage",
        ],
        answerIndex: 1,
        hints: [
          "Look at the final character 绳 (shéng), which means rope/cord.",
          "牵引绳 (qiānyǐnshéng) is used whenever you walk a dog (遛狗).",
        ],
        explanation:
          "**牵引绳 (qiānyǐnshéng)** means **dog leash / lead** (**绳** = rope/cord), required when walking a dog (**遛狗**) in Singapore parks.",
      },
      {
        id: "pets-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Which sentence means *\"This brown dog is very loyal and friendly to everyone\"*?",
        options: [
          "这只白色的小猫很安静，可是有点儿胆小。",
          "那只灰色的小鸟每天早上都叫，有点儿吵。",
          "这只棕色的兔子毛很柔软，最喜欢吃青菜。",
          "这只棕色的狗非常忠诚，对大家都很友好。",
        ],
        answerIndex: 3,
        hints: [
          "Look for 棕色 (zōngsè — brown), 狗 (dog), 忠诚 (zhōngchéng — loyal), and 友好 (yǒuhǎo — friendly).",
          "Check the animal noun first to eliminate cat, bird, and rabbit.",
        ],
        explanation:
          "**这只棕色的狗非常忠诚，对大家都很友好** matches every detail: **棕色** (brown), **狗** (dog), **忠诚** (loyal), and **友好** (friendly).",
      },
      {
        id: "pets-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        question: "Which sentence correctly expresses *\"Yesterday Mum took Maomao to the vet for a vaccination\"*?",
        options: [
          "明天妈妈带毛毛去看兽医打针。",
          "昨天妈妈去兽医带毛毛看打针。",
          "昨天妈妈带毛毛去看兽医打针了。",
          "昨天妈妈给毛毛打针兽医看了。",
        ],
        answerIndex: 2,
        hints: [
          "Check the time word (昨天 = yesterday, not 明天) and completed-action 了.",
          "Follow the serial-verb chain: 带 + pet + 去 + 看兽医 + 打针 + 了.",
        ],
        explanation:
          "**昨天妈妈带毛毛去看兽医打针了** uses **昨天** (yesterday), the clean serial-verb order **带毛毛去看兽医打针**, and final **了** for a completed past event.",
      },
      {
        id: "pets-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Read: **宠物能陪伴老人，让他们不觉得孤独。** Why are pets helpful to elderly people here?",
        options: [
          "Pets keep them company so they do not feel lonely.",
          "Pets are cheap to feed and never need vaccinations.",
          "Pets help them clean the flat and carry shopping bags.",
          "Pets stay completely silent and sleep all day long.",
        ],
        answerIndex: 0,
        hints: [
          "Decode 陪伴 (péibàn — keep company) and 孤独 (gūdú — lonely).",
          "不觉得孤独 means 'do not feel lonely'.",
        ],
        explanation:
          "**陪伴 (péibàn)** means *keep company* and **不觉得孤独 (bù juéde gūdú)** means *not feel lonely*, so the sentence states that pets keep elderly people company so they do not feel lonely.",
      },
      {
        id: "pets-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Which sentence uses **不但……，而且……** accurately to list TWO benefits of keeping a dog?",
        options: [
          "养狗不但很麻烦，而且我非常喜欢它。",
          "养狗虽然能多做运动，而且能带来快乐。",
          "养狗不但能多做运动，但是能带来快乐。",
          "养狗不但能多做运动，而且能带来快乐。",
        ],
        answerIndex: 3,
        hints: [
          "不但 (not only) ALWAYS pairs with 而且 (but also), never 但是.",
          "Both halves must point in the same direction (here, two benefits).",
        ],
        explanation:
          "**不但……，而且……** pairs two reinforcing points: **养狗不但能多做运动，而且能带来快乐** (*Keeping a dog not only gives more exercise, but also brings joy*).",
      },
      {
        id: "pets-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "caring-for-pets",
        question: "Which pet-care verb carries the **walking radical (辶)** on the left to show moving along a road?",
        options: ["喂 (wèi)", "遛 (liù)", "洗 (xǐ)", "梳 (shū)"],
        answerIndex: 1,
        hints: [
          "Compare the left-hand radicals: mouth (口), walking (辶), water (氵), and wood (木).",
          "Think of the verb used in 'to walk the dog'.",
        ],
        explanation:
          "**遛 (liù — to walk a dog/stroll)** contains the walking radical **辶**. A common mistake is mixing it up with **喂 (wèi — to feed)**, which has the mouth radical **口**, or **洗 (xǐ — to wash)**, which has the water radical **氵**.",
      },
      {
        id: "pets-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "A long-haired cat's coat tangles easily. Which care job keeps its fur neat and smooth?",
        options: [
          "给小猫梳毛 (gěi xiǎomāo shū máo)",
          "给鱼缸换水 (gěi yúgāng huàn shuǐ)",
          "清理鸟笼子 (qīnglǐ niǎolóngzi)",
          "带小猫去遛狗 (dài xiǎomāo qù liù gǒu)",
        ],
        answerIndex: 0,
        hints: [
          "Look for the noun 毛 (máo — fur) paired with a grooming verb.",
          "梳 (shū) means to comb or brush.",
        ],
        explanation:
          "**给小猫梳毛 (gěi xiǎomāo shū máo)** means *to brush the kitten's fur* (**梳** = comb/brush, **毛** = fur). Students sometimes confuse it with **给鱼缸换水** (changing fish-tank water) or **清理笼子** (cleaning a cage).",
      },
      {
        id: "pets-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "Which sentence uses **先……，然后……，最后……** in the correct chronological sequence for an evening pet-care routine?",
        options: [
          "我然后给小狗喂食，先去公园遛狗，最后陪它玩儿。",
          "我最后陪小狗玩儿，先给它喂食，然后去公园遛狗。",
          "我先给小狗喂食，然后去公园遛狗，最后陪它玩儿。",
          "我先去公园遛狗，最后给小狗喂食，然后陪它玩儿。",
        ],
        answerIndex: 2,
        hints: [
          "Check the order of the three sequencing markers: first → then → finally.",
          "先 (xiān = first) must open the chain, 然后 (ránhòu = then) sits in the middle, and 最后 (zuìhòu = finally) closes it.",
        ],
        explanation:
          "Mandarin sequencing always flows **先 (first) → 然后 (then) → 最后 (finally)**: **我先给小狗喂食，然后去公园遛狗，最后陪它玩儿。** Placing **最后** in the middle or opening with **然后** breaks chronological order.",
      },
      {
        id: "pets-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Why do many Chinese homes and shops in Singapore like keeping **三条、六条或九条金鱼**?",
        options: [
          "Because goldfish never need food or fresh water in a tank.",
          "Because 鱼 (fish) sounds like 余 (surplus), symbolising prosperity.",
          "Because goldfish are the only pets allowed inside public parks.",
          "Because 金鱼 literally translates as 'quiet and loyal friend'.",
        ],
        answerIndex: 1,
        hints: [
          "Think of the Chinese New Year idiom 年年有余 (niánnián yǒu yú).",
          "Focus on the homophone link between the character 鱼 (yú) and 余 (yú).",
        ],
        explanation:
          "In Chinese culture, **鱼 (yú — fish)** is a homophone for **余 (yú — surplus)**, echoing **年年有余**, so **金鱼 (goldfish)** symbolise abundance and prosperity. Assuming goldfish need no care is a common misconception — their tank still needs **换水**.",
      },
      {
        id: "pets-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Which sentence accurately says *\"Mum and Dad are very busy with work and have no time to look after a puppy\"*?",
        options: [
          "爸爸妈妈工作很忙，没有空间照顾小狗。",
          "爸爸妈妈工作很忙，不时间照顾小狗。",
          "爸爸妈妈很忙工作，没照顾时间小狗。",
          "爸爸妈妈工作很忙，没时间照顾小狗。",
        ],
        answerIndex: 3,
        hints: [
          "Negating 有时间 ('have time') ALWAYS uses 没 (méi), NEVER 不 (bù).",
          "Keep the clean sequence: 没时间 + 照顾 + 小狗.",
        ],
        explanation:
          "**爸爸妈妈工作很忙，没时间照顾小狗** uses **没时间** (never *不时间*) followed directly by **照顾小狗** (*look after a puppy*). Putting **空间** (space) changes the meaning, and swapping **没照顾时间** scrambles the verb-object phrase.",
      },
    ],
  },
  {
    id: "pets-m3",
    title: "MCQ Paper 3 — Reading Comprehension & IGCSE Accuracy",
    questions: [
      {
        id: "pets-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "Read: **我家没有养狗，只养了六条热带鱼和一只小乌龟。** How many animals does the speaker's family keep in total?",
        options: ["six animals", "seven animals", "five animals", "eight animals"],
        answerIndex: 1,
        hints: [
          "Count each pet carefully: 六条热带鱼 (6 tropical fish) + 一只小乌龟 (1 little turtle).",
          "没有养狗 means they do NOT keep a dog (0 dogs).",
        ],
        explanation:
          "The family keeps **六条热带鱼** (6 tropical fish) plus **一只小乌龟** (1 little turtle) and no dog (**没有养狗**), making **seven animals** in total.",
      },
      {
        id: "pets-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Read: **那只橘猫胖乎乎的，每天在沙发上睡十四个小时，真是太懒了！** What is the ginger cat's main trait?",
        options: [
          "very noisy and barks early",
          "very timid and hides outside",
          "very lively and runs outdoors",
          "very lazy and sleeps all day",
        ],
        answerIndex: 3,
        hints: [
          "Notice 睡十四个小时 (sleeps 14 hours a day) and the final adjective 懒 (lǎn).",
          "懒 (lǎn) means lazy.",
        ],
        explanation:
          "**睡十四个小时** (sleeps 14 hours) and **太懒了** (so **lazy**) show that the ginger cat is **very lazy and sleeps all day**.",
      },
      {
        id: "pets-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "Read: **每天早上七点，我先给小狗喂狗粮，然后换干净的水，放学后再陪它玩儿。** Which job does the writer do FIRST each morning?",
        options: [
          "feeds the puppy dog food",
          "changes the puppy's water",
          "plays with the puppy outdoors",
          "gives the puppy a warm bath",
        ],
        answerIndex: 0,
        hints: [
          "Look right after 先 (xiān — first) in the sentence.",
          "喂狗粮 (wèi gǒuliáng) means to feed dog food.",
        ],
        explanation:
          "**先 (xiān — first)** directly introduces **给小狗喂狗粮** (*feeds the puppy dog food*), followed by **然后换干净的水** (then changes the water) and playing after school.",
      },
      {
        id: "pets-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Read: **我们没有在宠物店买狗，而是从动物收容所领养了一只两岁的小狗。** How did the family get their puppy?",
        options: [
          "They bought it at a large pet shop.",
          "A neighbour gave it as a birthday gift.",
          "They adopted it from an animal shelter.",
          "They found it running in the park.",
        ],
        answerIndex: 2,
        hints: [
          "Note 没有……买 (did not buy) and the key verb 领养 (lǐngyǎng).",
          "动物收容所 means animal shelter; 领养 means to adopt.",
        ],
        explanation:
          "**没有在宠物店买** (did not buy at a pet shop) and **从动物收容所领养** (*adopted from an animal shelter*) confirm they adopted the two-year-old puppy.",
      },
      {
        id: "pets-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Read: **妈妈觉得养狗最大的坏处是出门旅游不方便。** What is Mum's main concern about keeping a dog?",
        options: [
          "Dogs are too noisy in the morning.",
          "Dog food is too hard to buy locally.",
          "She is allergic to dog fur at home.",
          "Going away on holiday is inconvenient.",
        ],
        answerIndex: 3,
        hints: [
          "Look at the clause after 坏处是 (the drawback is): 出门旅游不方便.",
          "旅游 (lǚyóu) = travel / go on holiday; 不方便 = inconvenient.",
        ],
        explanation:
          "**出门旅游不方便** literally means *going out to travel / going on holiday is inconvenient*, which Mum calls the biggest drawback (**最大的坏处**).",
      },
      {
        id: "pets-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "Which sentence contains NO measure-word or number mistakes?",
        options: [
          "爷爷养了一只鹦鹉和二条金鱼。",
          "爷爷养了一只鹦鹉和两条金鱼。",
          "爷爷养了一条鹦鹉和两只金鱼。",
          "爷爷养了一个鹦鹉和两条金鱼。",
        ],
        answerIndex: 1,
        hints: [
          "Parrots (鹦鹉) are birds → 只; goldfish (金鱼) → 条.",
          "Two before a measure word must be 两, not 二.",
        ],
        explanation:
          "A parrot takes **只** (**一只鹦鹉**) and two goldfish take **两 + 条** (**两条金鱼**), so **爷爷养了一只鹦鹉和两条金鱼** is completely accurate.",
      },
      {
        id: "pets-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Why does **我的小鸟的翅膀是绿色和黄色的** use **翅膀 (chìbǎng)**?",
        options: [
          "to describe the bird's loud chirping",
          "to describe the bird's small cage",
          "to describe the bird's coloured wings",
          "to describe the bird's sharp claws",
        ],
        answerIndex: 2,
        hints: [
          "The sentence mentions 绿色 (green) and 黄色 (yellow) on a bird (小鸟).",
          "翅膀 (chìbǎng) is the body part birds use to fly.",
        ],
        explanation:
          "**翅膀 (chìbǎng)** means **wings**, so **我的小鸟的翅膀是绿色和黄色的** describes the bird's green and yellow wings.",
      },
      {
        id: "pets-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        question: "Read: **我每天做完作业以后，都要陪毛毛玩儿半个小时，它高兴得一直摇尾巴。** How does Maomao show it is happy?",
        options: [
          "It keeps wagging its tail happily.",
          "It hides quietly under the sofa.",
          "It eats two whole bowls of food.",
          "It falls asleep on the bed immediately.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the final clause: 它高兴得一直摇尾巴.",
          "摇 (yáo) = wag/shake; 尾巴 (wěiba) = tail.",
        ],
        explanation:
          "**高兴得一直摇尾巴** means *so happy that it keeps wagging its tail* (**摇** = wag, **尾巴** = tail).",
      },
      {
        id: "pets-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "A student wants to say *\"Although Dad does not like dogs, he agreed to let me keep a rabbit.\"* Which sentence is correct?",
        options: [
          "爸爸不喜欢狗虽然，但是他同意我养兔子。",
          "虽然爸爸不喜欢狗，但是他同意我养兔子。",
          "爸爸虽然不喜欢狗，可是同意我养兔子他。",
          "但是爸爸不喜欢狗，虽然他同意我养兔子。",
        ],
        answerIndex: 1,
        hints: [
          "In a 虽然……但是…… sentence, 虽然 opens the concession clause and 但是 opens the contrasting clause.",
          "Check that both clauses have normal Subject + Verb + Object order.",
        ],
        explanation:
          "**虽然爸爸不喜欢狗，但是他同意我养兔子** places **虽然** cleanly at the start of the concession clause and **但是** before the result clause **他同意我养兔子**.",
      },
      {
        id: "pets-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        question: "Which sentence correctly uses **正在……呢** to say *\"My older brother is training the puppy right now\"*?",
        options: [
          "哥哥训练小狗正在呢。",
          "哥哥明天正在训练小狗呢。",
          "哥哥昨天正在训练了小狗呢。",
          "哥哥正在训练小狗呢。",
        ],
        answerIndex: 3,
        hints: [
          "正在 stands directly BEFORE the verb (训练), and 呢 stands at the end.",
          "正在 marks an action happening right now, so it clashes with 明天 or completed 了.",
        ],
        explanation:
          "**正在 + Verb + Object + 呢** expresses an ongoing action right now: **哥哥正在训练小狗呢** (*My older brother is training the puppy right now*).",
      },
      {
        id: "pets-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Read: **毛毛不只是宠物，还是我们的家庭成员。** What is the writer's attitude toward Maomao?",
        options: [
          "Maomao is too expensive and noisy to keep indoors.",
          "Maomao belongs to a neighbour rather than the family.",
          "Maomao is not merely a pet, but a true family member.",
          "Maomao will be given away when the family travels.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the frame 不只是……，还是…… (is not just…, but also…).",
          "家庭成员 (jiātíng chéngyuán) means 'family member'.",
        ],
        explanation:
          "**不只是宠物，还是我们的家庭成员** means *not just a pet, but also our **family member***, expressing deep affection and belonging.",
      },
      {
        id: "pets-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-pets",
        question: "Which sentence uses the **比 (bǐ)** comparison rule accurately without the classic **很** trap?",
        options: [
          "我的小狗比妹妹的小猫活泼得多。",
          "我的小狗比妹妹的小猫很活泼。",
          "我的小狗比妹妹的小猫非常活泼。",
          "我的小狗很比妹妹的小猫活泼。",
        ],
        answerIndex: 0,
        hints: [
          "Remember the golden 比 rule: NEVER put 很 or 非常 before the adjective after 比!",
          "To say 'much more [adj]', add 得多 (de duō) AFTER the adjective.",
        ],
        explanation:
          "In **A 比 B + Adj**, you must NEVER insert **很** or **非常**. To intensify the difference, add **得多** after the adjective: **我的小狗比妹妹的小猫活泼得多** (*My puppy is much livelier than my sister's kitten*).",
      },
      {
        id: "pets-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "common-pets-measure-words",
        question: "Which sentence uses EVERY number and animal measure word accurately?",
        options: [
          "农场里有两只马、三只兔子和二条金鱼。",
          "农场里有两匹马、三只兔子和两条金鱼。",
          "农场里有二匹马、三条兔子和两只金鱼。",
          "农场里有两匹马、三个兔子和两只金鱼。",
        ],
        answerIndex: 1,
        hints: [
          "Check all three classifiers: horses → 匹, rabbits → 只, goldfish → 条.",
          "Check EVERY standalone 'two' before a measure word — it must be 两, never 二!",
        ],
        explanation:
          "**农场里有两匹马、三只兔子和两条金鱼。** gets all three classifiers and numbers right: **两匹马** (2 horses), **三只兔子** (3 rabbits), and **两条金鱼** (2 goldfish).",
      },
      {
        id: "pets-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        question: "Read: **因为弟弟太小了，所以喂狗和遛狗都是我负责的。** Who takes care of feeding and walking the dog?",
        options: [
          "the younger brother every morning",
          "both parents on weekday nights",
          "the speaker, as the brother is too young",
          "the neighbour who lives next door",
        ],
        answerIndex: 2,
        hints: [
          "Check 弟弟太小了 (the younger brother is too young).",
          "都是我负责的 means 'I am the one responsible for all of them'.",
        ],
        explanation:
          "**喂狗和遛狗都是我负责的** states that **the speaker** is responsible for both feeding and walking the dog because **弟弟太小了** (the younger brother is too young).",
      },
      {
        id: "pets-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Which closing sentence best completes an IGCSE paragraph for a student who does NOT currently have a pet?",
        options: [
          "虽然我现在没有宠物，但是将来我想领养一只温顺的小狗。",
          "我现在没有宠物，所以我从来不认识任何小动物。",
          "我没有宠物，因为我不喜欢写关于宠物的作业。",
          "现在我有一只小狗，所以我将来不想养任何宠物。",
        ],
        answerIndex: 0,
        hints: [
          "Top IGCSE endings link present reality with a future aspiration (将来想……).",
          "Look for balanced 虽然……但是…… grammar and natural Year 9 vocabulary like 领养 and 温顺.",
        ],
        explanation:
          "**虽然我现在没有宠物，但是将来我想领养一只温顺的小狗** smoothly pairs **虽然……但是……** with a future time frame (**将来想领养** — in the future I want to adopt a gentle puppy).",
      },
      {
        id: "pets-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "Read: **表姐家养了两只荷兰猪、一只鹦鹉和四条金鱼。** Which pets does the cousin's family keep?",
        options: [
          "two hamsters, one turtle, and four tropical fish",
          "two rabbits, one parrot, and four little snakes",
          "two puppies, one lizard, and four baby turtles",
          "two guinea pigs, one parrot, and four goldfish",
        ],
        answerIndex: 3,
        hints: [
          "Match each species noun carefully: 荷兰猪 (hélánzhū), 鹦鹉 (yīngwǔ), 金鱼 (jīnyú).",
          "荷兰猪 literally means 'Dutch pig' — a popular small rodent pet.",
        ],
        explanation:
          "**两只荷兰猪** = two guinea pigs, **一只鹦鹉** = one parrot, and **四条金鱼** = four goldfish. A common trap is mistaking **荷兰猪** (guinea pig) for **仓鼠** (hamster) or **兔子** (rabbit).",
      },
      {
        id: "pets-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Read: **刚领养的小猫有点儿胆小，看到陌生人就躲在沙发后面。** How does the newly adopted kitten react when it sees strangers?",
        options: [
          "It barks loudly and runs straight to the front door.",
          "It feels timid and hides behind the living-room sofa.",
          "It wags its tail and plays happily with every guest.",
          "It curls up and falls asleep on their shoes at once.",
        ],
        answerIndex: 1,
        hints: [
          "Look at the character trait 胆小 (dǎnxiǎo — timid/shy).",
          "躲在沙发后面 means 'hides behind the sofa'.",
        ],
        explanation:
          "**有点儿胆小** (*a bit timid*) and **躲在沙发后面** (*hides behind the sofa*) show that the kitten feels shy and hides from strangers (**陌生人**). Confusing **胆小 (timid)** with **友好 (friendly)** or **淘气 (naughty)** leads to the wrong reading.",
      },
      {
        id: "pets-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Two clauses have DIFFERENT subjects — Dad (**爸爸**) is allergic to cat fur, yet our family (**我们**) keeps five goldfish. Which sentence places **虽然** correctly?",
        options: [
          "虽然爸爸对猫毛过敏，但是我们养了五条金鱼。",
          "爸爸对猫毛过敏虽然，但是我们养了五条金鱼。",
          "爸爸对猫毛过敏，但是虽然我们养了五条金鱼。",
          "爸爸对猫毛过敏，但是我们虽然养了五条金鱼。",
        ],
        answerIndex: 0,
        hints: [
          "When two clauses have different subjects, 虽然 most naturally opens the first clause, before the first subject.",
          "但是 always opens the second contrasting clause.",
        ],
        explanation:
          "When the two clauses have different subjects (**爸爸** vs **我们**), **虽然** most naturally stands **before** the first subject (爸爸虽然…… is also acceptable): **虽然爸爸对猫毛过敏，但是我们养了五条金鱼。** Putting **虽然** after the predicate or inside the **但是** clause breaks Mandarin clause grammar.",
      },
      {
        id: "pets-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        question: "Read: **如果小猫不吃猫粮或者生病了，爸爸妈妈就会马上带它去兽医诊所检查。** When do the parents take the kitten to the vet clinic?",
        options: [
          "every Saturday afternoon for a warm fur bath",
          "only once a year on the kitten's birthday",
          "whenever the kitten finishes its bowl of cat food",
          "if it stops eating cat food or falls ill",
        ],
        answerIndex: 3,
        hints: [
          "Look right after 如果 (rúguǒ — if) for the two trigger conditions joined by 或者 (or).",
          "不吃猫粮 = does not eat cat food; 生病了 = gets sick.",
        ],
        explanation:
          "**如果小猫不吃猫粮或者生病了** means *if the kitten does not eat cat food or falls ill*, triggering **马上带它去兽医诊所检查** (*immediately take it to the vet clinic for a check-up*). Misreading **不吃猫粮** as finishing its food is a classic negation slip.",
      },
      {
        id: "pets-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Read: **在新加坡组屋里，居民不可以养大型犬，所以很多人选择养安静的小猫、仓鼠或者热带鱼。** Why do many HDB residents choose cats, hamsters, or tropical fish?",
        options: [
          "because Singapore vet clinics only treat small indoor pets",
          "because big dogs dislike walking in neighbourhood parks",
          "because large dog breeds are not permitted in HDB flats",
          "because fish food is provided free in every housing block",
        ],
        answerIndex: 2,
        hints: [
          "Look at the clause before 所以 (so): 居民不可以养大型犬.",
          "不可以养 means 'are not allowed to keep', and 大型犬 means 'large dog breeds'.",
        ],
        explanation:
          "**居民不可以养大型犬** (*residents may not keep large dog breeds*) explains the result after **所以**: many HDB residents choose quieter small pets like **小猫、仓鼠或者热带鱼**. Ignoring **不可以** reverses the rule.",
      },
    ],
  },
  {
    id: "pets-m4",
    title: "MCQ Paper 4 — Animal Species, Classifiers & Counting Precision",
    questions: [
      {
        id: "pets-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "Why did **只 (zhī)** historically become the standard measure word for birds and compact household pets?",
        options: [
          "It originally pictured a winding river flowing past hills.",
          "It originally depicted a single bird held in a hand.",
          "It originally showed a wooden saddle placed on a horse.",
          "It originally represented a round glass bowl of water.",
        ],
        answerIndex: 1,
        hints: [
          "Remember the visual etymology from the measure-words section of the guide.",
          "Think of a small feathered creature grasped neatly in one hand.",
        ],
        explanation:
          "Historically, **只 (zhī)** depicted a **single bird held in a hand**, so it naturally expanded to birds (**鸟/鹦鹉**) and compact household pets (**小狗、小猫、兔子、仓鼠、乌龟**). Winding long shapes belong to **条**, not **只**.",
      },
      {
        id: "pets-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "Because **条 (tiáo)** originally meant a slender branch, which everyday items share **条** with goldfish (**金鱼**) and snakes (**蛇**)?",
        options: [
          "flat desks and dining tables",
          "thick books and notebooks",
          "round bowls and pet cages",
          "long rivers and pairs of trousers",
        ],
        answerIndex: 3,
        hints: [
          "Look for things that are long, narrow, or flexible in silhouette.",
          "Flat surfaces take 张 and books take 本 — eliminate those immediately.",
        ],
        explanation:
          "**条 (tiáo)** classifies long, narrow, or flexible things — linking **金鱼** (goldfish) and **蛇** (snakes) with **rivers (河)** and **trousers (裤子)**. Confusing long shapes (**条**) with flat tops (**张**) or containers is a common classifier mix-up.",
      },
      {
        id: "pets-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "Read: **爷爷在阳台上养了一只绿色的鹦鹉，它会说“你好”。** What pet does Grandpa keep on the balcony?",
        options: [
          "a green parrot",
          "a green turtle",
          "a green lizard",
          "a green snake",
        ],
        answerIndex: 0,
        hints: [
          "Look at the clue 会说“你好” (it can say 'hello') and the bird radical 鸟 inside both characters of 鹦鹉.",
          "鹦鹉 is pronounced yīngwǔ.",
        ],
        explanation:
          "**一只绿色的鹦鹉 (yì zhī lǜsè de yīngwǔ)** means **a green parrot** — confirmed by both the bird radical and **会说“你好”**. A turtle is **乌龟**, a lizard is **蜥蜴**, and a snake (**蛇**) would take **条**, not **只**.",
      },
      {
        id: "pets-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "What kind of pet is **热带鱼 (rèdàiyú)**, often kept in Singapore homes?",
        options: [
          "a pet tortoise",
          "a golden hamster",
          "a tropical fish",
          "a white guinea pig",
        ],
        answerIndex: 2,
        hints: [
          "Break down the compound: 热带 (rèdài = tropics / hot zone) + 鱼 (yú = fish).",
          "Just like 金鱼, it takes the measure word 条 (tiáo).",
        ],
        explanation:
          "**热带 (rèdài)** means *tropical* and **鱼 (yú)** means *fish*, so **热带鱼** is **tropical fish** (taking **条**: **三条热带鱼**). Do not confuse it with **金鱼** (goldfish) or **乌龟** (tortoise).",
      },
      {
        id: "pets-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "Which phrase accurately translates **one little pony** into Simplified Mandarin?",
        options: [
          "一匹小马 (yì pǐ xiǎomǎ)",
          "一只小马 (yì zhī xiǎomǎ)",
          "一条小马 (yì tiáo xiǎomǎ)",
          "一头小马 (yì tóu xiǎomǎ)",
        ],
        answerIndex: 0,
        hints: [
          "Adding 小 (little) before 马 does NOT change the horse classifier!",
          "Horses and ponies strictly share one dedicated measure word: pǐ.",
        ],
        explanation:
          "Both full-grown horses (**马**) and ponies (**小马**) strictly take **匹 (pǐ)**: **一匹小马 (yì pǐ xiǎomǎ)**. A common trap is switching to **只** just because the pony is described as **小** (small).",
      },
      {
        id: "pets-m4-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "common-pets-measure-words",
        question: "Which verb correctly completes **我表姐___了两只小兔子** (My older cousin keeps two little rabbits)?",
        options: ["遛 (liù)", "喂 (wèi)", "陪 (péi)", "养 (yǎng)"],
        answerIndex: 3,
        hints: [
          "You need the core verb meaning 'to keep / raise a pet'.",
          "3rd tone: yǎng — also seen in 领养 (to adopt).",
        ],
        explanation:
          "**养 (yǎng)** means *to keep / raise (a pet)*: **我表姐养了两只小兔子**. Students sometimes substitute **喂 (wèi — feed)** or **陪 (péi — accompany)**, which describe specific care actions rather than keeping a pet.",
      },
      {
        id: "pets-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "Which phrase correctly translates **two small snakes** into Simplified Mandarin?",
        options: [
          "二条小蛇 (èr tiáo xiǎo shé)",
          "两条小蛇 (liǎng tiáo xiǎo shé)",
          "两只小蛇 (liǎng zhī xiǎo shé)",
          "两个小蛇 (liǎng ge xiǎo shé)",
        ],
        answerIndex: 1,
        hints: [
          "Check BOTH rules: standalone 2 before a classifier, and the classifier for long flexible animals.",
          "Snakes (蛇) share their classifier with fish: 条 (tiáo).",
        ],
        explanation:
          "Standalone 2 before a measure word must be **两 (liǎng)**, and snakes take **条 (tiáo)** for their long slender bodies, giving **两条小蛇 (liǎng tiáo xiǎo shé)**. Writing *二条* breaks the **两** rule and *两只* uses the wrong classifier.",
      },
      {
        id: "pets-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "In **公园的池塘里有一群小金鱼**, what does **一群 (yì qún)** express?",
        options: [
          "one solitary goldfish",
          "a matched pair of goldfish",
          "a whole shoal or group of goldfish",
          "exactly twelve expensive goldfish",
        ],
        answerIndex: 2,
        hints: [
          "群 (qún) is a collective measure word used for crowds, flocks, herds, or shoals.",
          "Contrast it with 一条 (one single fish) and 一对 (a pair).",
        ],
        explanation:
          "**群 (qún)** is the collective measure word for a **group / flock / shoal** of animals, so **一群小金鱼** means *a shoal of little goldfish*. Confusing **群 (group)** with **对 (pair)** is a common classifier slip.",
      },
      {
        id: "pets-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "In everyday Mandarin, people often say **一条狗** for a dog, yet NEVER say *一条仓鼠*. Why?",
        options: [
          "Because hamsters live in glass tanks instead of parks.",
          "Because 条 is only allowed for animals with dark fur.",
          "Because 仓鼠 cannot be preceded by any number word.",
          "Because dogs have a long body shape, whereas hamsters are small and compact.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the visual shape rule behind 条 (tiáo) versus 只 (zhī).",
          "Picture the long body of a dog beside a tiny round hamster.",
        ],
        explanation:
          "**条 (tiáo)** highlights a long, stretched silhouette — which is why dogs commonly take **条** as well as **只** (**一条狗 / 一只狗**), whereas a tiny round hamster (**仓鼠**) never looks long and strictly takes **只 (一只仓鼠)**.",
      },
      {
        id: "pets-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "Which pair of phrases applies Mandarin's **两 vs 二** rule with 100% accuracy?",
        options: [
          "两只小猫 和 十二只小鸟",
          "二只小猫 和 十两只小鸟",
          "两只小猫 和 十两只小鸟",
          "二只小猫 和 十二只小鸟",
        ],
        answerIndex: 0,
        hints: [
          "Standalone 2 directly before a measure word becomes 两.",
          "In 12 (十二), the digit 2 always reverts to 二 — never *十两*!",
        ],
        explanation:
          "Standalone 2 uses **两** (**两只小猫** — two kittens), whereas compound numbers ending in 2 from 12 upwards revert to **二** (**十二只小鸟** — twelve birds). Mixing them up into *十两* or *二只* is one of the top Year 9 exam traps.",
      },
      {
        id: "pets-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "Which sentence would LOSE an accuracy mark in IGCSE 0547 for using a lazy catch-all classifier?",
        options: [
          "妹妹在宠物店领养了一只仓鼠。",
          "叔叔的农场里有三头奶牛。",
          "我朋友家里有两个小狗。",
          "客厅的鱼缸里有九条金鱼。",
        ],
        answerIndex: 2,
        hints: [
          "Scan every classifier right before the animal noun: 只, 头, 个, 条.",
          "Which classifier should never replace 只 for pets in exam writing?",
        ],
        explanation:
          "**两个小狗** wrongly uses the generic catch-all **个 (gè)** instead of the exact animal classifier **只 (两只小狗)**. Meanwhile **一只仓鼠**, **三头奶牛**, and **九条金鱼** all use exact classifiers.",
      },
      {
        id: "pets-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "Following Mandarin tone sandhi for **一 (yī)**, how is **一** pronounced in **一对鹦鹉** (a pair of parrots, where **对 duì** is 4th tone)?",
        options: [
          "yī (1st tone)",
          "yí (2nd tone)",
          "yǐ (3rd tone)",
          "yì (4th tone)",
        ],
        answerIndex: 1,
        hints: [
          "Before a 1st, 2nd, or 3rd tone (like 只 zhī or 条 tiáo), 一 shifts to 4th tone yì.",
          "Before a 4th tone (like 对 duì or 次 cì), 一 shifts upward to avoid two falling tones in a row.",
        ],
        explanation:
          "Before a 4th-tone syllable like **对 (duì)**, **一** shifts to **2nd tone yí**: **一对鹦鹉 (yí duì yīngwǔ)**. Students often wrongly keep **yì** (which applies before 1st, 2nd, and 3rd tones like **yì zhī**) or default to dictionary tone **yī**.",
      },
      {
        id: "pets-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "A student writes: **外公养了一只乌龟、两条蛇、三只金鱼和一匹马。** Which SINGLE phrase contains a classifier mistake?",
        options: [
          "三只金鱼 (goldfish should take 条)",
          "一只乌龟 (turtle should take 条)",
          "两条蛇 (snakes should take 只)",
          "一匹马 (horse should take 头)",
        ],
        answerIndex: 0,
        hints: [
          "Check each animal against the table: 乌龟 → 只, 蛇 → 条, 马 → 匹.",
          "Now check 金鱼 (goldfish) — do fish ever take 只?",
        ],
        explanation:
          "Goldfish (**金鱼**) are long swimming creatures and must take **条 (tiáo)** — **三条金鱼**, never **三只金鱼**. **一只乌龟**, **两条蛇**, and **一匹马** are all completely accurate.",
      },
      {
        id: "pets-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "Complete this formal written IGCSE paragraph about a female puppy: **妹妹有一只白色的小狗。___今年两岁，非常可爱。**",
        options: ["她 (tā)", "他 (tā)", "们 (men)", "它 (tā)"],
        answerIndex: 3,
        hints: [
          "Even if you know the puppy is female, formal written Mandarin uses a specific pronoun for animals.",
          "Look for the character tā without the person (亻) or woman (女) radical.",
        ],
        explanation:
          "Formal written Mandarin always uses **它 (tā)** for animals and pets, regardless of whether the pet is male or female. Writing **她** or **他** for a dog or cat is an exam accuracy error.",
      },
      {
        id: "pets-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "Read: **我同学养了一只绿色的小蜥蜴，每天喂它吃小虫子。** What pet does the classmate keep?",
        options: [
          "a small green parrot",
          "a small green turtle",
          "a small green lizard",
          "a small green snake",
        ],
        answerIndex: 2,
        hints: [
          "Look at the insect/reptile radical 虫 on the left of both characters in 蜥蜴 (xīyì).",
          "Notice its classifier is 只 (not 条, which rules out snake).",
        ],
        explanation:
          "**蜥蜴 (xīyì)** means **lizard** (**一只绿色的小蜥蜴** = a small green lizard). Snakes (**蛇**) take **条**, parrots are **鹦鹉**, and turtles are **乌龟**.",
      },
      {
        id: "pets-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "common-pets-measure-words",
        question: "Which animal phrase pairs a large farm animal with the exact bonus measure word **头 (tóu)**?",
        options: [
          "两头白马 (two white horses)",
          "两头奶牛 (two dairy cows)",
          "两头乌龟 (two turtles)",
          "两头热带鱼 (two tropical fish)",
        ],
        answerIndex: 1,
        hints: [
          "Recall the bonus row of the measure-word table: 头 (tóu) is for large farm livestock like cows and pigs.",
          "Horses take 匹, turtles take 只, and tropical fish take 条.",
        ],
        explanation:
          "Dairy cows (**奶牛 nǎiniú**) are large farm livestock and take **头 (tóu)**: **两头奶牛**. A tempting trap is putting **头** on horses (**白马**), which strictly require **匹 (两匹白马)**.",
      },
      {
        id: "pets-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "common-pets-measure-words",
        question: "Read: **小动物区里有两匹小马、四只兔子、三条小蛇和一只鹦鹉。** How many individual animals in this list take the measure word **只 (zhī)**?",
        options: [
          "two animals",
          "three animals",
          "four animals",
          "five animals",
        ],
        answerIndex: 3,
        hints: [
          "Filter the sentence ONLY for animals preceded by 只 (zhī) — ignore 匹 and 条!",
          "Add up 四只兔子 (4) and 一只鹦鹉 (1).",
        ],
        explanation:
          "Only **四只兔子** (4 rabbits) and **一只鹦鹉** (1 parrot) take **只**, giving 4 + 1 = **five animals**. Counting the two ponies (**两匹**) or three snakes (**三条**) is the distraction trap here.",
      },
      {
        id: "pets-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "common-pets-measure-words",
        question: "How must the character **只** be pronounced in **我家只养了四条金鱼** (My family only keeps four goldfish)?",
        options: [
          "zhī (1st tone, animal classifier)",
          "zhí (2nd tone, meaning straight)",
          "zhǐ (3rd tone, meaning 'only')",
          "zhì (4th tone, meaning to treat)",
        ],
        answerIndex: 2,
        hints: [
          "Notice that 只 stands right before the verb 养 (keep), NOT between a number and a noun.",
          "Goldfish already use the classifier 条 (四条金鱼).",
        ],
        explanation:
          "Placed before the verb **养**, **只** is the adverb *'only'* and is pronounced **3rd tone zhǐ**: **Wǒ jiā zhǐ yǎng le sì tiáo jīnyú**. Reading it as 1st tone **zhī** confuses the adverb with the animal classifier.",
      },
      {
        id: "pets-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "common-pets-measure-words",
        question: "Which sentence translates *\"Grandpa keeps two parrots and twenty-two tropical fish\"* with zero number or classifier mistakes?",
        options: [
          "爷爷养了两只鹦鹉和二十二条热带鱼。",
          "爷爷养了二只鹦鹉和二十两条热带鱼。",
          "爷爷养了两只鹦鹉和二十二只热带鱼。",
          "爷爷养了两条鹦鹉和二十二条热带鱼。",
        ],
        answerIndex: 0,
        hints: [
          "Two parrots: standalone 2 → 两, bird → 只 (两只鹦鹉).",
          "Twenty-two tropical fish: 22 stays 二十二 (never 二十两), fish → 条 (二十二条热带鱼).",
        ],
        explanation:
          "**爷爷养了两只鹦鹉和二十二条热带鱼。** nails every rule at once: **两只鹦鹉** (standalone 2 = 两, parrot = 只) and **二十二条热带鱼** (compound 22 keeps 二, fish = 条). Writing *二十两* or *二十二只* are the classic errors.",
      },
      {
        id: "pets-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-pets",
        question: "Compare **小兔子长着一对长长的耳朵** and **小猫长着一双大大的蓝眼睛**. What do **一对 (yí duì)** and **一双 (yì shuāng)** both indicate?",
        options: [
          "that the pet is two years old this year",
          "that the physical features come in a natural pair",
          "that the pet belongs to two different owners",
          "that the features are unusually short and round",
        ],
        answerIndex: 1,
        hints: [
          "Think about how many ears a rabbit has and how many eyes a kitten has.",
          "Both 对 and 双 are Mandarin pair classifiers.",
        ],
        explanation:
          "**一对 (yí duì)** and **一双 (yì shuāng)** both classify **natural matching pairs** — a pair of long ears (**一对长长的耳朵**) and a pair of big blue eyes (**一双大大的蓝眼睛**). Confusing **一双/一对** with age (**两岁**) misses the noun-classifier structure.",
      },
    ],
  },
  {
    id: "pets-m5",
    title: "MCQ Paper 5 — Pet Descriptions, Character Nuances & Daily Care",
    questions: [
      {
        id: "pets-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "describing-pets",
        question: "Read: **这只小乌龟的龟壳非常坚硬。** Which body part of the turtle is described as very hard?",
        options: [
          "its tiny front paws",
          "its short green tail",
          "its protective shell",
          "its small dark eyes",
        ],
        answerIndex: 2,
        hints: [
          "Look at 龟壳 (guīké): 龟 is from 乌龟 (turtle), and 壳 means shell.",
          "坚硬 (jiānyìng) means hard and sturdy.",
        ],
        explanation:
          "**龟壳 (guīké)** means **turtle shell** (**壳** = shell), so the sentence states that the turtle's shell is very hard (**非常坚硬**). Paws are **爪子**, tail is **尾巴**, and eyes are **眼睛**.",
      },
      {
        id: "pets-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "describing-pets",
        question: "Read: **那只黑猫的四只爪子都是白色的。** Which part of the black cat is white?",
        options: [
          "all four of its paws",
          "both of its pointy ears",
          "the tip of its long tail",
          "the fur around its nose",
        ],
        answerIndex: 0,
        hints: [
          "Notice the number 四只 (four) right before 爪子 (zhuǎzi)!",
          "Which body part does a cat have four of?",
        ],
        explanation:
          "**爪子 (zhuǎzi)** means **paws / claws**, so **四只爪子都是白色的** means *all four of its paws are white*. Ears (**耳朵**) come in twos, and a tail (**尾巴**) or nose (**鼻子**) is singular.",
      },
      {
        id: "pets-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "describing-pets",
        question: "Which English description best translates **胖乎乎的** in **那只小仓鼠胖乎乎的，非常可爱**?",
        options: [
          "timid and easily scared",
          "noisy and always squeaking",
          "thin and slightly bony",
          "plump and adorably chubby",
        ],
        answerIndex: 3,
        hints: [
          "Spot the opening character 胖 (pàng — chubby/fat).",
          "Adding 乎乎 turns 胖 into an affectionate, cute description for pets.",
        ],
        explanation:
          "**胖乎乎 (pànghūhū)** means **plump / chubby** in an affectionate way, ideal for describing cute hamsters or ginger cats. Mixing it up with **胆小 (timid)** or **吵 (noisy)** misses the root character **胖**.",
      },
      {
        id: "pets-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "describing-pets",
        question: "Read: **小兔子的白毛摸起来非常柔软。** How does the little rabbit's white fur feel when you stroke it?",
        options: [
          "very rough and prickly",
          "very soft and gentle",
          "very cold and damp",
          "very stiff and heavy",
        ],
        answerIndex: 1,
        hints: [
          "Notice the second character 软 (ruǎn — soft), as in 又白又软.",
          "摸起来 (mō qǐlái) means 'feels to the touch'.",
        ],
        explanation:
          "**柔软 (róuruǎn)** means **soft** (matching **软** in **又白又软**), so the rabbit's white fur feels very soft to touch. Students sometimes misread **柔软** as **坚硬** (hard) or **温和**.",
      },
      {
        id: "pets-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "caring-for-pets",
        question: "You visit a **宠物店 (chǒngwùdiàn)** to buy food for your sister's six goldfish. Which item do you need?",
        options: [
          "一大袋狗粮 (gǒuliáng)",
          "两袋猫粮 (māoliáng)",
          "一个大笼子 (lóngzi)",
          "一瓶鱼食 (yúshí)",
        ],
        answerIndex: 3,
        hints: [
          "Match the animal radical/character in the compound: 狗 (dog), 猫 (cat), or 鱼 (fish).",
          "食 (shí) means food/feed.",
        ],
        explanation:
          "**鱼食 (yúshí)** means **fish food** (**鱼** = fish, **食** = food). **狗粮** is dog food, **猫粮** is cat food, and **笼子** is a cage for hamsters, rabbits, or birds.",
      },
      {
        id: "pets-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Compare **我的小鸟叫小黄** and **小鸟每天早上六点就开始叫**. What are the TWO meanings of **叫 (jiào)** here?",
        options: [
          "to fly; to eat seeds",
          "to sleep; to take a bath",
          "to be called; to chirp or call out",
          "to hide; to wag its tail",
        ],
        answerIndex: 2,
        hints: [
          "In the first sentence, 小黄 (Little Yellow) is a pet's name.",
          "In the second sentence, the bird starts doing this loudly at 6 a.m.",
        ],
        explanation:
          "**叫 (jiào)** means both **to be called** (**我的小鸟叫小黄**) and **to call out / chirp / bark / meow** (**早上六点就开始叫**). Only knowing the naming meaning causes students to misread sentences about noisy pets.",
      },
      {
        id: "pets-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Look closely at the multi-pronunciation character **长** in **小兔子长着长长的耳朵**. Which Pinyin reading is completely accurate?",
        options: [
          "zhǎngzhe chángcháng de ěrduo",
          "chángzhe zhǎngzhǎng de ěrduo",
          "chángzhe chángcháng de ěrduo",
          "zhǎngzhe zhǎngzhǎng de ěrduo",
        ],
        answerIndex: 0,
        hints: [
          "The first 长着 is the verb meaning 'to grow / have inborn features' (3rd tone).",
          "The reduplicated adjective 长长的 means 'long' (2nd tone).",
        ],
        explanation:
          "In **长着**, **长** is 3rd-tone **zhǎng** (*to grow / have natural features*), whereas in **长长的** (*long*), it is 2nd-tone **cháng** — giving **zhǎngzhe chángcháng de ěrduo**. Reading both as *cháng* is a classic pronunciation trap.",
      },
      {
        id: "pets-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Read: **我家的小狗有点儿淘气，常常咬我的袜子和鞋带。** What naughty habit does the puppy have?",
        options: [
          "It sleeps on the sofa for fourteen hours every day.",
          "It often chews the speaker's socks and shoelaces.",
          "It hides under the bed whenever guests come round.",
          "It splashes water out of the living-room fish tank.",
        ],
        answerIndex: 1,
        hints: [
          "Focus on the verb 咬 (yǎo — bite/chew) and the two objects 袜子 (socks) and 鞋带 (shoelaces).",
          "This sentence illustrates the guide's 'Show, Don't Just Tell' strategy for 淘气.",
        ],
        explanation:
          "**常常咬我的袜子和鞋带** means *often chews my socks and shoelaces* (**咬** = bite/chew, **袜子** = socks, **鞋带** = shoelaces), vividly backing up **有点儿淘气** (*a bit naughty*). Confusing **淘气** with **懒** (lazy) or **胆小** (timid) leads to the wrong choice.",
      },
      {
        id: "pets-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Read: **乌龟和金鱼都很安静，不会吵到邻居。** Why are turtles and goldfish considerate pets for flat living?",
        options: [
          "They are very quiet and will not disturb the neighbours.",
          "They are very lively and enjoy greeting the neighbours.",
          "They are very clever and can learn to shake hands.",
          "They are very loyal and guard the front door at night.",
        ],
        answerIndex: 0,
        hints: [
          "Check the key adjective 安静 (ānjìng — quiet) and the negated verb 不会吵到 (will not disturb by noise).",
          "邻居 (línjū) means neighbours.",
        ],
        explanation:
          "**安静 (ānjìng)** means *quiet* and **不会吵到邻居** means *will not disturb the neighbours with noise*. Watch out for **不会** (will not) — overlooking the negation reverses the meaning of **吵** (noisy).",
      },
      {
        id: "pets-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "describing-pets",
        question: "Read: **豆豆非常聪明，已经学会了握手和坐下。** What evidence shows that Doudou is clever?",
        options: [
          "It has soft brown fur and big bright eyes.",
          "It never barks at strangers in the park.",
          "It eats two full bowls of dog food daily.",
          "It has learned to shake hands and sit down.",
        ],
        answerIndex: 3,
        hints: [
          "Decode 已经学会了 (has already learned) + 握手 (shake hands) + 坐下 (sit down).",
          "This concrete action backs up the adjective 聪明 (cōngmíng — clever).",
        ],
        explanation:
          "**已经学会了握手和坐下** means *has already learned to shake hands (**握手**) and sit down (**坐下**)*, proving Doudou is **聪明** (clever). The other choices describe looks, gentleness, or appetite rather than learned tricks.",
      },
      {
        id: "pets-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "Students often mix up two 4th-tone care phrases with **狗**. Which pairing of Mandarin, Pinyin, and English is completely accurate?",
        options: [
          "喂狗 (wèi gǒu) = walk the dog; 遛狗 (liù gǒu) = feed the dog",
          "喂狗 (wèi gǒu) = feed the dog; 遛狗 (liù gǒu) = walk the dog",
          "喂狗 (wèi gǒu) = bathe the dog; 遛狗 (liù gǒu) = train the dog",
          "喂狗 (wèi gǒu) = train the dog; 遛狗 (liù gǒu) = brush the dog",
        ],
        answerIndex: 1,
        hints: [
          "Use the radical mnemonic: 喂 has the mouth radical 口; 遛 has the walking radical 辶.",
          "Match mouth → feed, road/walking → walk.",
        ],
        explanation:
          "**喂狗 (wèi gǒu)** uses the mouth radical **口** for *feed the dog*, while **遛狗 (liù gǒu)** uses the walking radical **辶** for *walk the dog*. Swapping these two 4th-tone verbs is one of the most frequent Year 9 vocabulary traps.",
      },
      {
        id: "pets-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "Read: **爸爸每两周给鱼缸换一次水。** How often does Dad change the water in the fish tank?",
        options: [
          "twice every single morning",
          "once every Saturday afternoon",
          "once every two weeks",
          "once every two months",
        ],
        answerIndex: 2,
        hints: [
          "Decode the time-frequency phrase: 每两周 (every two weeks) + 一次 (once).",
          "周 (zhōu) means week, not month (月) or day (天).",
        ],
        explanation:
          "**每两周……一次** means **once every two weeks** (**两周** = two weeks, **换一次水** = change the water once). Confusing **周 (week)** with **月 (month)** or **天 (day)** leads to the wrong frequency.",
      },
      {
        id: "pets-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "Which sentence correctly translates *\"Every Sunday afternoon I brush my rabbit's fur\"*?",
        options: [
          "我梳毛兔子每个星期天下午。",
          "每个星期天下午我梳毛我的兔子。",
          "我每个星期天下午兔子梳毛。",
          "每个星期天下午我给我的兔子梳毛。",
        ],
        answerIndex: 3,
        hints: [
          "Just like 洗澡, 梳毛 (brush fur) already contains its own object (毛 — fur)!",
          "Introduce the pet beforehand using 给 (gěi) + pet, and keep Time before the verb.",
        ],
        explanation:
          "Because **梳毛** already has the object **毛**, you must introduce the pet with **给** beforehand and keep Time before the action: **每个星期天下午我给我的兔子梳毛。** Writing *梳毛我的兔子* is the exact same separable-verb trap as *洗澡小狗*.",
      },
      {
        id: "pets-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "Which sentence follows accurate **STPVO** word order for *\"After finishing homework, I play with the kitten in the living room\"*?",
        options: [
          "做完作业以后，我在客厅里陪小猫玩儿。",
          "我陪小猫玩儿做完作业以后在客厅里。",
          "在客厅里我陪小猫玩儿做完作业以后。",
          "我做完作业以后陪小猫玩儿在客厅里。",
        ],
        answerIndex: 0,
        hints: [
          "Check where Time (做完作业以后) and Place (在客厅里) stand relative to the action (陪小猫玩儿).",
          "Both Time and Place MUST appear before the verb phrase!",
        ],
        explanation:
          "**做完作业以后，我在客厅里陪小猫玩儿。** places Time (**做完作业以后**) and Place (**在客厅里**) cleanly before **陪小猫玩儿**. Tacking **在客厅里** or **做完作业以后** onto the end copies English word order.",
      },
      {
        id: "pets-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "caring-for-pets",
        question: "Read: **每天早上上学以前，我都要清理猫砂盆，再给小猫换干净的水。** What are the speaker's TWO morning jobs?",
        options: [
          "walking the cat in the park and brushing its tail",
          "cleaning the cat litter tray and giving fresh water",
          "buying cat food at the shop and washing a cage",
          "training the cat to sit and giving it a warm bath",
        ],
        answerIndex: 1,
        hints: [
          "Decode 清理猫砂盆 (qīnglǐ māoshāpén — clean the cat litter tray).",
          "换干净的水 means 'change to clean/fresh water'.",
        ],
        explanation:
          "**清理猫砂盆** (*clean the cat litter tray*) and **给小猫换干净的水** (*give the kitten fresh clean water*) are the two morning chores before school (**上学以前**). Confusing **猫砂盆** (litter tray) with **笼子** (cage) is a common vocabulary slip.",
      },
      {
        id: "pets-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        question: "Why is the student sentence *我洗澡我的小狗* grammatically wrong in Mandarin?",
        options: [
          "Because 小狗 must always have a colour adjective in front of it.",
          "Because 洗澡 can only describe people and never household pets.",
          "Because 洗澡 is a verb-object compound that already has an object.",
          "Because every Mandarin care sentence must end with a time phrase.",
        ],
        answerIndex: 2,
        hints: [
          "Break 洗澡 into its two parts: 洗 (wash) + 澡 (bath).",
          "Can a verb that already carries its own object take a second direct object right after it?",
        ],
        explanation:
          "**洗澡** is a verb-object compound (*wash + bath*), so it already contains its object (**澡**) and cannot take **我的小狗** directly after it. You must introduce the pet beforehand with **给**: **我给我的小狗洗澡**.",
      },
      {
        id: "pets-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-pets",
        question: "Which sentence about a pet hamster contains an English-transfer grammar mistake?",
        options: [
          "我的小仓鼠是非常可爱。",
          "我的小仓鼠今年一岁了。",
          "我的小仓鼠又安静又温顺。",
          "我的小仓鼠有时候有点儿胆小。",
        ],
        answerIndex: 0,
        hints: [
          "Remember that Mandarin adjectives are stative verbs and do NOT take 是 (shì).",
          "Check each sentence for an unnecessary 是 before a degree adverb + adjective.",
        ],
        explanation:
          "**我的小仓鼠是非常可爱** wrongly inserts **是** before **非常可爱** — the correct form is **我的小仓鼠非常可爱**. Meanwhile **今年一岁了**, **又安静又温顺**, and **有点儿胆小** are all completely idiomatic.",
      },
      {
        id: "pets-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        question: "Read: **每天早晚去公园散步不但能让小狗保持健康，而且能帮我多做运动。** What TWO benefits of daily walks are stated?",
        options: [
          "saving money on dog food and avoiding vet clinic visits",
          "meeting friendly neighbours and teaching the dog to sit",
          "making the dog quieter and stopping it from chewing socks",
          "keeping the puppy healthy and helping the speaker exercise more",
        ],
        answerIndex: 3,
        hints: [
          "Look inside each half of 不但……，而且……: 保持健康 (stay healthy) and 多做运动 (get more exercise).",
          "Notice one benefit is for 小狗 and the other is for 我.",
        ],
        explanation:
          "**让小狗保持健康** (*keeps the puppy healthy*) and **帮我多做运动** (*helps me get more exercise*) are linked with **不但……，而且……**. Mixing up **健康 (health)** with **花钱 (cost)** or **安静 (quiet)** misses the exact keywords.",
      },
      {
        id: "pets-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        question: "Read: **我家的小狗每年都要去兽医诊所打针，这样才不容易生病。** Why does the puppy visit the vet clinic every year?",
        options: [
          "to have its long brown fur trimmed short",
          "to get vaccinated so it does not easily fall ill",
          "to buy a new leash and a bigger food bowl",
          "to practise catching a frisbee in the park",
        ],
        answerIndex: 1,
        hints: [
          "Decode 打针 (dǎzhēn — have an injection / vaccination) and 不容易生病 (not easily get sick).",
          "每年 means every year.",
        ],
        explanation:
          "**去兽医诊所打针** (*go to the vet clinic for a vaccination*) ensures **不容易生病** (*it will not easily get sick*). Confusing **打针 (vaccination)** with **洗澡 (bathing)** or **训练 (training)** misreads the health reason.",
      },
      {
        id: "pets-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-pets",
        question: "Which sentence uses **又……又……** accurately in BOTH clauses without violating tone polarity or adding forbidden words?",
        options: [
          "小猫的毛很又白又软，性格又可爱又吵。",
          "小猫的毛又白和又软，性格又温顺又安静。",
          "小猫的毛又白又软，性格又温顺又安静。",
          "小猫的毛白又软又，性格温顺又安静又。",
        ],
        answerIndex: 2,
        hints: [
          "Check three rules: exact frame 又 + Adj1 + 又 + Adj2, NO extra 很 or 和, and matching positive tone.",
          "Eliminate any option that pairs 可爱 (positive) with 吵 (negative).",
        ],
        explanation:
          "**小猫的毛又白又软，性格又温顺又安静。** follows **又 + Adj1 + 又 + Adj2** cleanly in both clauses with matching positive traits. Adding **很** or **和**, trailing **又** at the end, or pairing **可爱** with **吵** are all classic errors.",
      },
    ],
  },
  {
    id: "pets-m6",
    title: "MCQ Paper 6 — Opinions, Paired Connectives & IGCSE 0547 Reading",
    questions: [
      {
        id: "pets-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reasons-for-against-pets",
        question: "Read: **虽然养宠物有一些坏处，但是我觉得好处更多。** What is the speaker's overall conclusion?",
        options: [
          "Keeping pets brings only drawbacks and zero benefits.",
          "Keeping pets has an equal mix of pros and cons.",
          "Keeping pets is far too noisy for any family home.",
          "Despite some drawbacks, keeping pets has more benefits.",
        ],
        answerIndex: 3,
        hints: [
          "Contrast 坏处 (huàichù — drawbacks) with 好处 (hǎochù — benefits).",
          "更多 (gèng duō) means 'even more'.",
        ],
        explanation:
          "**虽然……有一些坏处，但是……好处更多** concludes that **despite some drawbacks, the benefits are greater**. Swapping the meanings of **好处 (pros)** and **坏处 (cons)** reverses the writer's conclusion.",
      },
      {
        id: "pets-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reasons-for-against-pets",
        question: "Read: **放学后陪小猫玩儿能帮我放松心情。** How does playing with the kitten help the speaker after school?",
        options: [
          "It helps them finish school homework faster.",
          "It helps them relax and unwind mentally.",
          "It helps them save pocket money each week.",
          "It helps them wake up earlier on Sundays.",
        ],
        answerIndex: 1,
        hints: [
          "Focus on 放松 (fàngsōng — relax) and 心情 (xīnqíng — mood/mind).",
          "帮我 means 'helps me'.",
        ],
        explanation:
          "**帮我放松心情 (bāng wǒ fàngsōng xīnqíng)** means *helps me relax and unwind*. Do not confuse **放松 (relax)** with **负责任 (be responsible)** or **花钱 (spend money)**.",
      },
      {
        id: "pets-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reasons-for-against-pets",
        question: "In an IGCSE speaking exam, your teacher asks: **你对青少年养宠物有什么看法？** What is the teacher asking?",
        options: [
          "How many pets does your family keep in your flat?",
          "Which pet shop is closest to your secondary school?",
          "What is your opinion on teenagers keeping pets?",
          "How much does a big bag of dog food cost?",
        ],
        answerIndex: 2,
        hints: [
          "Focus on the final noun 看法 (kànfǎ — opinion / point of view).",
          "青少年 (qīngshàonián) means teenagers.",
        ],
        explanation:
          "**有什么看法** asks *'what opinion / point of view do you have?'*, so the teacher is asking for **your opinion on teenagers keeping pets**. Mistaking **看法** for the verb **看 (look at / visit)** misses the question prompt.",
      },
      {
        id: "pets-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "reasons-for-against-pets",
        question: "What does the animal-welfare slogan **领养代替购买 (lǐngyǎng dàitì gòumǎi)** encourage families to do?",
        options: [
          "adopt a pet instead of buying one",
          "train a puppy instead of bathing it",
          "keep goldfish instead of hamsters",
          "walk a dog instead of keeping it indoors",
        ],
        answerIndex: 0,
        hints: [
          "Recall 领养 (lǐngyǎng — adopt) and 购买 (gòumǎi — purchase/buy).",
          "代替 (dàitì) means 'instead of / replace'.",
        ],
        explanation:
          "**领养代替购买** literally translates as **adopt instead of buy** (**领养** = adopt, **代替** = instead of, **购买** = buy). Mixing up **领养 (adopt)** with **饲养/养** misses the shelter-adoption focus.",
      },
      {
        id: "pets-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Which sentence accurately translates *\"Because my younger brother is allergic to dog fur, we cannot keep a puppy\"*?",
        options: [
          "弟弟过敏狗毛，所以我们不能养小狗。",
          "因为弟弟对狗毛过敏，所以我们不能养小狗。",
          "因为弟弟给狗毛过敏，但是我们不能养小狗。",
          "虽然弟弟对狗毛过敏，所以我们不能养小狗。",
        ],
        answerIndex: 1,
        hints: [
          "Check BOTH the allergy frame (对 + allergen + 过敏) and the cause-result connective pair (因为……，所以……).",
          "Never use 给 for allergies or pair 虽然 with 所以!",
        ],
        explanation:
          "**因为弟弟对狗毛过敏，所以我们不能养小狗。** combines the exact allergy frame **对狗毛过敏** with the matched cause-result pair **因为……，所以……**. Writing *过敏狗毛*, *给狗毛过敏*, or *虽然……所以……* are classic grammar traps.",
      },
      {
        id: "pets-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Read: **爸爸说买狗粮、买玩具和带狗看兽医都很花钱。** What drawback of dog ownership is Dad highlighting?",
        options: [
          "Dogs need too much walking in hot weather.",
          "Dogs take up too much bedroom floor space.",
          "Dogs bark loudly and wake everyone at dawn.",
          "Food, toys, and vet visits are all very costly.",
        ],
        answerIndex: 3,
        hints: [
          "Focus on the final verb-object phrase 很花钱 (hěn huā qián).",
          "花 = spend, 钱 = money.",
        ],
        explanation:
          "**很花钱** means *very costly / spends a lot of money*, summarizing the combined cost of **狗粮** (dog food), **玩具** (toys), and **看兽医** (vet visits). Do not confuse **花钱 (costly)** with **花时间 (time-consuming)**.",
      },
      {
        id: "pets-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Read: **大狗需要足够的空间奔跑，所以住在小公寓里不太适合养大狗。** Why does the writer say a small flat is unsuitable for a large dog?",
        options: [
          "because large dogs refuse to eat dry dog food indoors",
          "because small flats prohibit keeping any goldfish tanks",
          "because large dogs need enough space to run around",
          "because flat neighbours only enjoy parrots and rabbits",
        ],
        answerIndex: 2,
        hints: [
          "Decode 足够的空间 (zúgòu de kōngjiān — enough space) and 奔跑 (bēnpǎo — run around).",
          "公寓 (gōngyù) means flat / condominium.",
        ],
        explanation:
          "**大狗需要足够的空间奔跑** states that **large dogs need enough space to run around**, which is why a small **公寓** (flat) is unsuitable (**不太适合**). Misreading **空间 (space)** as **时间 (time)** is a frequent listening/reading slip.",
      },
      {
        id: "pets-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Which sentence uses **不但……，而且……** accurately when both clauses share the same subject **这只小狗**?",
        options: [
          "这只小狗不但很温顺，而且非常聪明。",
          "这只小狗不但很温顺，但是非常聪明。",
          "这只小狗因为很温顺，而且非常聪明。",
          "这只小狗很温顺不但，而且非常聪明。",
        ],
        answerIndex: 0,
        hints: [
          "不但 (not only) ALWAYS pairs with 而且 (but also) — never 但是 or 因为.",
          "With a shared subject, 不但 sits right after the subject and before the first predicate.",
        ],
        explanation:
          "**这只小狗不但很温顺，而且非常聪明。** correctly places **不但** before **很温顺** and pairs it with **而且** (*not only gentle, but also very clever*). Pairing **不但** with **但是** or trailing **不但** before the comma breaks the structure.",
      },
      {
        id: "pets-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Read: **我答应每天自己遛狗和清理狗窝，爸爸终于同意我养一只小狗了。** What persuaded Dad to agree?",
        options: [
          "The speaker offered to buy a cheap hamster instead.",
          "The speaker agreed to keep the dog at Grandma's flat.",
          "The speaker promised to walk the dog and clean its bed daily.",
          "The speaker promised never to go away on school holidays.",
        ],
        answerIndex: 2,
        hints: [
          "Look right after 我答应 (I promised): 每天自己遛狗和清理狗窝.",
          "同意 (tóngyì) means 'to agree'.",
        ],
        explanation:
          "**我答应每天自己遛狗和清理狗窝** means *I promised to walk the dog and clean its bed myself every day*, which convinced Dad to **同意** (agree). Skipping **自己** (myself) misses why Dad finally trusted the speaker.",
      },
      {
        id: "pets-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Read: **虽然我是独生女，但是有小猫雪球陪伴我，我从来不觉得孤独。** How does the kitten Xueqiu affect the writer?",
        options: [
          "It makes her too tired to finish evening homework.",
          "It keeps her company so she never feels lonely.",
          "It causes daily arguments with her older sister.",
          "It prevents her from visiting friends at weekends.",
        ],
        answerIndex: 1,
        hints: [
          "Notice 独生女 (only daughter), 陪伴我 (keeps me company), and 从来不觉得孤独 (never feel lonely).",
          "虽然……，但是…… contrasts being an only child with never feeling lonely.",
        ],
        explanation:
          "**有小猫雪球陪伴我，我从来不觉得孤独** states that Xueqiu **keeps her company so she never feels lonely**, even though she is an only child (**独生女**). Overlooking **不** in **不觉得孤独** flips the meaning completely.",
      },
      {
        id: "pets-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "Read: **养宠物是一辈子的承诺，我们应该爱护和保护小动物，不能随便抛弃它们。** What message does the writer stress?",
        options: [
          "Keeping a pet is a lifelong commitment and animals must never be abandoned.",
          "Pets should always be bought at big shops rather than adopted from shelters.",
          "Small pets are happiest when left outside in public parks overnight.",
          "Teenagers should only care for pets during the summer school holidays.",
        ],
        answerIndex: 0,
        hints: [
          "Key vocabulary: 保护 (bǎohù — protect), 爱护 (cherish), 不能随便抛弃 (must not casually abandon).",
          "一辈子的承诺 means 'a lifelong promise/commitment'.",
        ],
        explanation:
          "The sentence stresses that pet ownership is a **lifelong commitment (一辈子的承诺)** requiring us to **love and protect animals (爱护和保护小动物)** and never abandon them (**不能随便抛弃**). Ignoring **不能** leads to the opposite view.",
      },
      {
        id: "pets-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "reasons-for-against-pets",
        question: "A student wants to stack TWO drawbacks of keeping a hamster: (1) cleaning the cage is troublesome, and (2) vet visits cost money. Which paired connective fits best?",
        options: [
          "虽然……，但是…… (although… yet…)",
          "因为……，所以…… (because… so…)",
          "先……，最后…… (first… finally…)",
          "不但……，而且…… (not only… but also…)",
        ],
        answerIndex: 3,
        hints: [
          "Both points are drawbacks pointing in the SAME direction — not a contrast and not a cause-result pair.",
          "Which bracket pair stacks two reinforcing points ('not only…, but also…')?",
        ],
        explanation:
          "**不但……，而且……** stacks two points heading in the same direction — whether two benefits OR two drawbacks (*not only troublesome, but also costly*). A common trap is assuming **不但……而且……** only works for positive traits, or mistakenly using **虽然……但是……** when there is no contrast.",
      },
      {
        id: "pets-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Read: **我家住在新加坡的公寓里。因为妈妈对猫毛过敏，加上爸爸平时工作非常忙，所以我们没有养猫和狗。不过，我们在客厅养了六条金鱼。每天早上我喂它们鱼食，每两周爸爸帮鱼缸换一次水。** Why does this family NOT keep a cat or dog?",
        options: [
          "because the speaker is frightened of large barking dogs",
          "because Mum is allergic to cat fur and Dad is busy with work",
          "because the flat's balcony is already crowded with parrots",
          "because the family travels overseas every single weekend",
        ],
        answerIndex: 1,
        hints: [
          "Look right after 因为 (because) in the second sentence for the two stated reasons.",
          "对猫毛过敏 = allergic to cat fur; 工作非常忙 = very busy with work.",
        ],
        explanation:
          "The passage explicitly gives two reasons after **因为**: **妈妈对猫毛过敏** (Mum is allergic to cat fur) and **爸爸平时工作非常忙** (Dad is usually very busy with work). The other options invent details never mentioned in the text.",
      },
      {
        id: "pets-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "caring-for-pets",
        question: "Read: **去年十月，我们从动物收容所领养了一只三岁的棕色小狗，叫乐乐。乐乐刚来的时候有点儿胆小，现在已经非常活泼友好。每天晚饭后，我都会用牵引绳带乐乐去东海岸公园遛半个小时。** Which statement is TRUE about Lele?",
        options: [
          "Lele was bought at a pet shop last week and is still very shy.",
          "Lele walks off-leash inside the flat every morning before school.",
          "Lele was adopted from a shelter and is now lively and friendly.",
          "Lele is a three-year-old ginger cat that dislikes East Coast Park.",
        ],
        answerIndex: 2,
        hints: [
          "Compare 刚来的时候 (when it first arrived: 有点儿胆小) with 现在 (now: 非常活泼友好).",
          "Verify how they got Lele: 从动物收容所领养.",
        ],
        explanation:
          "Lele was **adopted from an animal shelter (从动物收容所领养)** last October and has changed from timid to **lively and friendly (现在已经非常活泼友好)**. Confusing past (**刚来的时候**) with present (**现在**) is a classic IGCSE reading trap.",
      },
      {
        id: "pets-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Read: **关于中学生该不该养宠物，同学们有不同的看法。小明觉得养宠物能培养责任感，还能帮我们放松心情；但是小红认为中学生作业很多，没时间每天照顾宠物，而且看兽医很花钱。** What is the core disagreement between Xiaoming and Xiaohong?",
        options: [
          "whether goldfish need fresh tank water every two weeks",
          "whether parrots are quieter than small tortoises in flats",
          "whether Singapore parks require dogs to wear a leash",
          "whether keeping pets brings benefits or is too time-consuming and costly",
        ],
        answerIndex: 3,
        hints: [
          "Summarise Xiaoming's side (培养责任感, 放松心情) versus Xiaohong's side (没时间照顾, 很花钱).",
          "Both are debating 中学生该不该养宠物 (whether secondary students should keep pets).",
        ],
        explanation:
          "Xiaoming highlights **benefits** (building responsibility **责任感** and relaxing **放松心情**), while Xiaohong stresses **lack of time (没时间照顾)** and **vet costs (很花钱)**. Focusing on a single detail misses the contrast signalled by **但是**.",
      },
      {
        id: "pets-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "common-pets-measure-words",
        question: "Which complete sentence has ZERO mistakes across animal classifiers, **两 vs 二**, adjectives, and **给……洗澡**?",
        options: [
          "我家养了两只小狗，它们又活泼又聪明，周末我给它们洗澡。",
          "我家养了二只小狗，它们是很活泼，周末我洗澡它们。",
          "我家养了两只小狗，它们又活泼和聪明，周末我给洗澡它们。",
          "我家养了两个小狗，它们活泼又聪明又，周末我给它们洗澡。",
        ],
        answerIndex: 0,
        hints: [
          "Check all four checkpoints: 两只小狗 (NOT 二只/两个), 又活泼又聪明 (NO 是/和), and 给它们洗澡 (NOT 洗澡它们).",
          "Eliminate any option that breaks even one of these four rules.",
        ],
        explanation:
          "**我家养了两只小狗，它们又活泼又聪明，周末我给它们洗澡。** passes every checkpoint: **两只小狗**, **又活泼又聪明**, and **给它们洗澡**. The distractors illustrate the exact Year 9 traps: *二只/两个*, *是很活泼*, *又……和……*, and *洗澡它们* / *给洗澡它们*.",
      },
      {
        id: "pets-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "An IGCSE student writes: **虽然照顾小狗很花时间，它给我带来了很多快乐。** What single edit makes this sentence completely idiomatic in formal Mandarin?",
        options: [
          "Delete 虽然 so the sentence uses no connectives at all.",
          "Insert 但是 (or 可是) right after the comma to close the pair.",
          "Replace 虽然 with 因为 so both clauses show cause and effect.",
          "Move 虽然 to the very end of the second clause after 快乐.",
        ],
        answerIndex: 1,
        hints: [
          "English forbids 'Although…, but…', but what does formal Mandarin expect?",
          "Paired connectives act like opening and closing brackets.",
        ],
        explanation:
          "Formal Mandarin treats **虽然……，但是……** (or **可是**) as a matched bracket pair — inserting **但是** after the comma closes the concession cleanly. Deleting **但是** due to English interference is a frequent IGCSE accuracy slip.",
      },
      {
        id: "pets-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "describing-pets",
        question: "Which sentence accurately translates *\"A rabbit is much quieter than a parrot, and also easier to look after\"* without the **比 + 很** trap?",
        options: [
          "兔子比鹦鹉安静得多，而且也更容易照顾。",
          "兔子比鹦鹉很安静，而且也很容易照顾。",
          "兔子很比鹦鹉安静，而且容易照顾得多。",
          "兔子比鹦鹉非常安静，而且所以容易照顾。",
        ],
        answerIndex: 0,
        hints: [
          "NEVER place 很 or 非常 directly before the adjective in a 比 comparison!",
          "Use 得多 (de duō) AFTER the adjective for 'much more', and 更 (gèng) for 'even more'.",
        ],
        explanation:
          "**兔子比鹦鹉安静得多，而且也更容易照顾。** follows the strict **比** rule by placing **得多** after **安静** and using **更** (*even more*) rather than forbidden **很** or **非常**. Putting **很** before or after **比** is a classic Year 9 error.",
      },
      {
        id: "pets-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "Read: **做一个负责任的主人，出门遛狗时不仅要牵好牵引绳，还要记得清理小狗的粪便。** Besides using a leash, what must a responsible dog owner do in public?",
        options: [
          "feed the puppy three whole bowls of treats in the park",
          "allow the puppy to swim inside the neighbourhood pond",
          "carry a plastic cat litter tray to the playground",
          "clean up their dog's mess in public places",
        ],
        answerIndex: 3,
        hints: [
          "Decode 不仅……，还要…… (not only…, but also must…) and 清理小狗的粪便 (clean up the puppy's waste/mess).",
          "负责任的主人 means 'a responsible owner'.",
        ],
        explanation:
          "**清理小狗的粪便** means **clean up after the dog** — paired with **牵好牵引绳** (*keep it properly on a leash*) as two concrete habits of a **负责任的主人** (responsible owner). Guessing from unrelated words like **狗粮** or **猫砂盆** misses **清理**.",
      },
      {
        id: "pets-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "reasons-for-against-pets",
        question: "You do NOT currently own a pet, and an IGCSE examiner asks **你家有宠物吗？** Which answer follows the guide's *No-Pet Blueprint* for top marks?",
        options: [
          "我没有宠物，因为我不喜欢回答关于动物的问题。",
          "我家没有宠物，而且我将来也不想了解任何动物。",
          "我家现在没有宠物，因为爸爸对狗毛过敏，但是将来我想领养一只安静的小猫。",
          "虽然我家有两只小狗和三条金鱼，但是我觉得没有宠物更好。",
        ],
        answerIndex: 2,
        hints: [
          "A top-band no-pet answer does three things: states current status, explains WHY (因为), and adds a future wish (将来想……).",
          "Rule out any response that contradicts the prompt by claiming to own pets right now.",
        ],
        explanation:
          "**我家现在没有宠物，因为爸爸对狗毛过敏，但是将来我想领养一只安静的小猫。** follows the complete *No-Pet Blueprint*: clear present status + **因为** reason (**对狗毛过敏**) + future ambition (**将来我想领养一只安静的小猫**). Stopping at a bare *我没有宠物* caps your IGCSE communication and grammar score.",
      },
    ],
  },
];

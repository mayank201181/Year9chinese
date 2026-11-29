import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  {
    id: "igcse-bridge-grammar-m1",
    title: "MCQ Paper 1 — Self-Introduction, Family, Routine & Hobbies",
    questions: [
      {
        id: "igcse-bridge-grammar-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which sentence states a student's age and household size idiomatically in Mandarin?",
        options: [
          "我是十四岁，我有四个人。",
          "我今年十四岁，我家有四口人。",
          "我是十四岁，我家有四口人。",
          "我今年十四岁，我有四个人。",
        ],
        answerIndex: 1,
        explanation:
          "Mandarin drops `是` before an age (`我今年十四岁`) and states household size with `我家有…口人` (`我家有四口人`), never `*我是十四岁*` or `*我有四个人*`.",
        hints: [
          "Check TWO rules: age takes no 是, and family size uses 我家有…口人.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-self-intro-family-pets",
        question: "Choose the sentence that correctly applies the `二` vs `两` rule AND exact animal classifiers.",
        options: [
          "我家养了两只小猫和两条金鱼。",
          "我家养了二只小猫和二条金鱼。",
          "我家养了两匹小猫和两只金鱼。",
          "我家养了两个小猫和两个金鱼。",
        ],
        answerIndex: 0,
        explanation:
          "Before any measure word, 2 is always `两` (liǎng). Cats take `只` (`两只小猫`) and fish take `条` (`两条金鱼`), so `我家养了两只小猫和两条金鱼` is 100% accurate.",
        hints: [
          "Before a classifier, 2 must be 两 (liǎng), never 二.",
          "Check exact classifiers: cats = 只 (zhī); goldfish = 条 (tiáo).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which sentence correctly uses `穿` (chuān) and `戴` (dài) to describe a family member?",
        options: [
          "我表哥穿着一副眼镜，戴着白色衬衫。",
          "我表哥穿着一顶帽子，戴着牛仔裤。",
          "我表哥戴着运动鞋，穿着一块手表。",
          "我表哥穿着白色衬衫，戴着一副眼镜。",
        ],
        answerIndex: 3,
        explanation:
          "Clothes and shoes take `穿` (`穿着白色衬衫`), whereas accessories such as glasses, hats, scarves, and watches take `戴` (`戴着一副眼镜`).",
        hints: [
          "Clothes on the body/feet = 穿 (chuān); accessories = 戴 (dài).",
          "Check which verb pairs with 白色衬衫 (white shirt) and which pairs with 眼镜 (glasses).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        question: "How do you write your birthday '18 October' in correct Chinese Big-to-Small date order?",
        options: [
          "我的生日是十八号十月。",
          "我的生日是十月十八点。",
          "我的生日是十月十八号。",
          "我的生日是十八月十号。",
        ],
        answerIndex: 2,
        explanation:
          "Chinese dates ALWAYS move from largest unit to smallest: Month (`十月`) before Day (`十八号`): `我的生日是十月十八号`. `点` is for clock hours, not calendar days.",
        hints: [
          "Chinese puts the bigger unit (Month 月) before the smaller unit (Day 号/日).",
          "10th month = 十月; 18th day = 十八号.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-routine-hobbies",
        question: "Choose the exact Mandarin verb–object pair for **'to play the piano'** and **'to play football'**.",
        options: [
          "弹钢琴和踢足球 (tán gāngqín hé tī zúqiú)",
          "玩钢琴和打足球 (wán gāngqín hé dǎ zúqiú)",
          "拉钢琴和踢足球 (lā gāngqín hé tī zúqiú)",
          "打钢琴和玩足球 (dǎ gāngqín hé wán zúqiú)",
        ],
        answerIndex: 0,
        explanation:
          "Keyboard/plucked instruments take `弹` (`弹钢琴`), while football takes `踢` (`踢足球`). Never use `玩` for instruments or team sports, and `拉` is for bowed instruments like `拉小提琴`.",
        hints: [
          "Piano keys are pressed/plucked with fingers: 弹 (tán).",
          "Football is kicked with feet: 踢 (tī).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-routine-hobbies",
        question: "Which verb pairs with `小提琴` (xiǎotíqín — violin)?",
        options: [
          "打小提琴 (dǎ xiǎotíqín)",
          "踢小提琴 (tī xiǎotíqín)",
          "拉小提琴 (lā xiǎotíqín)",
          "弹小提琴 (tán xiǎotíqín)",
        ],
        answerIndex: 2,
        explanation:
          "Bowed string instruments like the violin and erhu take `拉` (lā — pull the bow across the strings): `拉小提琴`. `弹` is for piano/guitar, `打` for hand sports, and `踢` for football.",
        hints: [
          "Think of pulling a bow across violin strings!",
          "Which verb literally means 'to pull' (lā)?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Which sequence of daily-routine connectors means **'first…, then…, finally…'**?",
        options: [
          "因为…，所以…，最后…",
          "先…，然后…，最后…",
          "虽然…，然后…，但是…",
          "一边…，一边…，最后…",
        ],
        answerIndex: 1,
        explanation:
          "`先…，然后…，最后…` (xiān…, ránhòu…, zuìhòu…) is the standard three-step sequence ladder for daily routines ('first…, then…, finally…').",
        hints: [
          "先 (xiān) means 'first'; 最后 (zuìhòu) means 'finally'.",
          "Which middle word means 'then / afterwards' (ránhòu)?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Which sentence correctly expresses hobby **duration** ('Yesterday I played the piano for an hour')?",
        options: [
          "昨天我弹钢琴一个小时了。",
          "昨天我一个小时弹了钢琴。",
          "昨天我弹了钢琴一个小时。",
          "昨天我弹钢琴弹了一个小时。",
        ],
        answerIndex: 3,
        explanation:
          "When a verb takes an object (`钢琴`), express duration with the verb-copy pattern `V + O + V + 了 + Duration`: `昨天我弹钢琴弹了一个小时` (or `弹了一个小时的钢琴`).",
        hints: [
          "A single verb cannot hold BOTH a direct object (钢琴) AND a duration (一个小时) right after it.",
          "Look for the sentence that copies the verb 弹 before 了 + 一个小时!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Rank these three frequency adverbs from MOST frequent to LEAST frequent.",
        options: [
          "总是 → 经常 → 偶尔",
          "偶尔 → 经常 → 总是",
          "经常 → 总是 → 偶尔",
          "总是 → 偶尔 → 经常",
        ],
        answerIndex: 0,
        explanation:
          "`总是` (zǒngshì = always, 100%) > `经常` (jīngcháng = often, ~75%) > `偶尔` (ǒu'ěr = occasionally, ~20%).",
        hints: [
          "总是 means 'always' and 偶尔 means 'occasionally'.",
          "Check which order starts with 总是 and ends with 偶尔.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Read: `每天早上六点三刻，我坐校车去东陵学校。` What time does the student board the school bus?",
        options: [
          "6:15 am",
          "6:30 am",
          "6:45 am",
          "7:15 am",
        ],
        answerIndex: 2,
        explanation:
          "`一刻` (yí kè) is 15 minutes (one quarter of an hour), so `六点三刻` is 6 hours + 3 quarters = **6:45 am** (also said `差一刻七点`).",
        hints: [
          "One 刻 (kè) equals 15 minutes.",
          "Calculate 3 × 15 minutes past 6 o'clock.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "How do you say **'I never drink coffee (as a habit)'** in natural Mandarin?",
        options: [
          "我从来没喝咖啡。",
          "我从来不喝过咖啡。",
          "我经常不喝咖啡了。",
          "我从来不喝咖啡。",
        ],
        answerIndex: 3,
        explanation:
          "Habitual 'never' uses `从来不 + Verb`: `我从来不喝咖啡`. By contrast, `从来没 + Verb + 过` (`我从来没喝过咖啡`) means 'I have never tried coffee in my life'.",
        hints: [
          "Habits and preferences are negated with 不 (bù), not 没.",
          "Pair 从来 (ever/at all) with 不 before 喝咖啡.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which sentence uses `又…又…` (both… and…) accurately to describe a pet?",
        options: [
          "我的小狗又聪明又有点儿淘气。",
          "我的小狗又聪明又活泼。",
          "我的小狗很又聪明又活泼。",
          "我的小狗又聪明又很活泼。",
        ],
        answerIndex: 1,
        explanation:
          "`又 + Adj1 + 又 + Adj2` links two balanced qualities without extra `很`: `我的小狗又聪明又活泼`. Never insert `很` or mix a positive trait with `有点儿` inside `又…又…`.",
        hints: [
          "又…又… connects two matching adjectives cleanly without 很.",
          "Check which option has no 很 and keeps both adjectives balanced!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Read: `我平时每天晚上做作业做两个小时，但是周末我喜欢去公园打羽毛球放松一下。` Why does the writer play badminton at weekends?",
        options: [
          "To prepare for a school PE test",
          "To spend two hours doing homework",
          "To relax after busy weekday study",
          "To teach their younger sister sports",
        ],
        answerIndex: 2,
        explanation:
          "`放松一下` (fàngsōng yíxià) means 'to relax a bit' — contrasting with doing two hours of homework on weekday evenings (`平时每天晚上做作业做两个小时`).",
        hints: [
          "Look at the final verb phrase: 放松一下 (fàngsōng yíxià).",
          "放松 is a high-frequency IGCSE word for explaining *why* you enjoy a hobby.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which opening sentence would score the HIGHEST band in an IGCSE 0547 self-introduction?",
        options: [
          "我叫安娜，今年十四岁，现在跟父母和弟弟住在新加坡，还养了一只可爱的兔子。",
          "我叫安娜。我是十四岁。我住新加坡。我有四个人。我有兔子。",
          "我叫安娜，我今年是十四岁，在新加坡我住着，我家有二只兔子。",
          "我是叫安娜，十四岁今年，住在新加坡跟我的父母和弟弟，养了兔子一只。",
        ],
        answerIndex: 0,
        explanation:
          "`我叫安娜，今年十四岁，现在跟父母和弟弟住在新加坡，还养了一只可爱的兔子` links facts smoothly with commas, drops `是` before age, puts `跟…` before `住在新加坡`, and uses `养了 + 一只` accurately.",
        hints: [
          "Check every grammar detail: no 是 before age, 住在 + place, 养了 + classifier + noun.",
          "Eliminate choppy single-clause drafts and English word order.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-routine-hobbies",
        question: "Which alternative structure has the EXACT same meaning as `我昨天看书看了半个小时`?",
        options: [
          "我昨天看书半个小时了。",
          "我昨天半个小时看书了。",
          "我昨天看了书半个小时。",
          "我昨天看了半个小时的书。",
        ],
        answerIndex: 3,
        explanation:
          "Alongside verb-copy (`看书看了半个小时`), Mandarin allows inserting duration + `的` before the object: `Verb + 了 + Duration + 的 + Object` → `我昨天看了半个小时的书`!",
        hints: [
          "Remember the second valid duration pattern from the guide: V + 了 + Duration + 的 + O.",
          "Look for 的 right between 半个小时 and 书.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which sentence uses `长着` (zhǎngzhe) accurately to describe a family member's natural physical feature?",
        options: [
          "我妹妹长着一条蓝色的连衣裙和一双白袜子。",
          "我妹妹长着一双大眼睛和长长的黑头发。",
          "我妹妹长着一副黑色的眼镜和一顶红帽子。",
          "我妹妹长着一件白色的校服和一双运动鞋。",
        ],
        answerIndex: 1,
        explanation:
          "`长着` (zhǎngzhe) is reserved for born/natural body features such as eyes, hair, or a nose (`长着一双大眼睛和长长的黑头发`). A common trap is misusing `长着` for clothes/shoes (which take `穿着`) or accessories like glasses and hats (which take `戴着`).",
        hints: [
          "Separate born body features (长着) from clothing (穿着) and accessories (戴着).",
          "Which option mentions eyes and hair rather than outfits or glasses?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        question: "A student writes about their uncle's farm in England: 'My uncle keeps one horse and two dogs.' Which Simplified Chinese sentence applies BOTH exact classifiers and the `两` rule accurately?",
        options: [
          "我叔叔养了一只马和两匹小狗。",
          "我叔叔养了一条马和两只小狗。",
          "我叔叔养了一匹马和两只小狗。",
          "我叔叔养了一匹马和二只小狗。",
        ],
        answerIndex: 2,
        explanation:
          "Horses take the dedicated classifier `匹` (`一匹马`), small animals like dogs take `只`, and 2 before any classifier is always `两` (`两只小狗`). Common traps are swapping `匹` and `只`, using the fish classifier `条` for a horse, or writing `二只` instead of `两只`.",
        hints: [
          "Recall the dedicated horse classifier (pǐ) and small-animal classifier (zhī).",
          "Check that 2 before a classifier is written 两, never 二.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Read: `每天晚上差一刻十点，我就放下手机准备睡觉。` At what time does the student put down their phone?",
        options: [
          "9:45 pm",
          "10:15 pm",
          "9:15 pm",
          "10:45 pm",
        ],
        answerIndex: 0,
        explanation:
          "`差一刻十点` literally means 'short of one quarter (15 minutes) to 10 o'clock' — that is **9:45 pm**. A frequent exam trap is reading `差一刻十点` backwards as 'quarter past ten' (`十点一刻` = 10:15 pm).",
        hints: [
          "差 (chà) means 'short of / lacking', and 一刻 (yí kè) is 15 minutes.",
          "Subtract 15 minutes from 10:00 pm.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Choose the sentence that places frequency adverbs accurately AND uses exact Mandarin hobby verbs for **guitar** and **table tennis**.",
        options: [
          "我弹吉他偶尔，周末踢乒乓球经常。",
          "我偶尔拉吉他，周末经常打乒乓球。",
          "我偶尔玩吉他，周末经常玩乒乓球。",
          "我偶尔弹吉他，周末经常打乒乓球。",
        ],
        answerIndex: 3,
        explanation:
          "Frequency adverbs (`偶尔`, `经常`) sit directly BEFORE the verb, plucked instruments like guitar take `弹` (`弹吉他`), and hand/racket sports like table tennis take `打` (`打乒乓球`). Classic traps are using `玩` for instruments/sports, using bowed-string `拉` for guitar, or putting frequency words after the verb.",
        hints: [
          "Frequency adverbs (偶尔, 经常) always come BEFORE the verb phrase.",
          "Guitar strings are plucked (弹), and table tennis uses a paddle in your hand (打).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-routine-hobbies",
        question: "Why does `我每天早上跑步跑三十分钟` repeat `跑`, whereas `我每天中午休息三十分钟` does NOT repeat `休息`?",
        options: [
          "Because 休息 already expresses a completed past action with an implied 了",
          "Because 跑步 is a verb–object compound (跑 + 步), whereas 休息 has no object",
          "Because Mandarin only copies verbs when an activity happens in the morning",
          "Because durations of thirty minutes never allow copying a two-character verb",
        ],
        answerIndex: 1,
        explanation:
          "`跑步` is a separable verb–object compound (`跑` run + `步` steps), so a duration cannot sit directly behind the object `步` — you copy the verb `跑` (`跑步跑三十分钟`). By contrast, `休息` (rest) takes no direct object, so `三十分钟` attaches cleanly. Students often assume all two-character verbs behave alike and either drop the copy in `跑步` or wrongly duplicate `休息`.",
        hints: [
          "Break 跑步 apart into its two characters: 跑 (verb: run) + 步 (noun: steps).",
          "Ask whether 休息 has a noun object occupying the slot after the verb.",
        ],
      },
    ],
  },
  {
    id: "igcse-bridge-grammar-m2",
    title: "MCQ Paper 2 — STPVO Word Order & Time/Aspect Markers",
    questions: [
      {
        id: "igcse-bridge-grammar-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        question: "What does the core Mandarin word-order formula **STPVO** stand for?",
        options: [
          "Subject – Tense – Pronoun – Verb – Object",
          "Subject – Topic – Predicate – Verb – Order",
          "Subject – Time – Place – Verb – Object",
          "Subject – Time – Purpose – Verb – Object",
        ],
        answerIndex: 2,
        explanation:
          "**STPVO** stands for **Subject + Time + Place + Verb + Object**, reminding you that BOTH Time and Place (`在…`) sit BEFORE the verb in Mandarin.",
        hints: [
          "Think of the two stage-setting elements that move in front of the verb in Chinese.",
          "When? (T) + Where? (P) → Action (V + O).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        question: "Choose the sentence that follows correct Mandarin **STPVO** word order.",
        options: [
          "我打网球在体育中心昨天下午了。",
          "我在体育中心昨天下午打了网球。",
          "我昨天下午打了网球在体育中心。",
          "我昨天下午在体育中心打了网球。",
        ],
        answerIndex: 3,
        explanation:
          "`我昨天下午在体育中心打了网球` puts Subject (`我`) → Time (`昨天下午`) → Place (`在体育中心`) → Verb + `了` (`打了`) → Object (`网球`) in textbook STPVO order.",
        hints: [
          "Time (昨天下午) comes BEFORE Place (在体育中心), and BOTH come BEFORE the verb (打了网球).",
          "Eliminate any option where 在体育中心 sits after 打了网球 or before 昨天下午.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        question: "Which aspect marker completes a **past life experience**: `你以前去___中国吗？` (Have you ever been to China?)",
        options: [
          "过 (guo)",
          "了 (le)",
          "正在 (zhèngzài)",
          "打算 (dǎsuàn)",
        ],
        answerIndex: 0,
        explanation:
          "`Verb + 过` (`去过中国`) expresses past life experience ('have ever been to'). `正在` is ongoing right now, `打算` is future, and `了` marks a single specific completed event rather than general life experience with `以前`.",
        hints: [
          "Notice 以前 (yǐqián — before / ever).",
          "Which particle means 'have experienced doing X at least once'?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        question: "Complete the ongoing (-ing) sentence: `别吵，姐姐___房间里复习中文呢！`",
        options: [
          "打算在 (dǎsuàn zài)",
          "正在 (zhèngzài)",
          "去过 (qùguo)",
          "买了 (mǎile)",
        ],
        answerIndex: 1,
        explanation:
          "`正在 + (Place) + Verb + 呢` (`姐姐正在房间里复习中文呢`) expresses an action happening right now ('is revising Chinese right now'). Notice sentence-final `呢` confirms ongoing action!",
        hints: [
          "Look at the warning 别吵 ('Don't make noise!') and sentence-final 呢.",
          "Which marker expresses an action in progress right now?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "How do you negate the completed past sentence `昨天我买了两本书`?",
        options: [
          "昨天我不买了书。",
          "昨天我没买了书。",
          "昨天我不买书。",
          "昨天我没买书。",
        ],
        answerIndex: 3,
        explanation:
          "Negating a completed past action requires `没(有)` AND drops `了`: `昨天我没买书`. Remember the golden rule: `没` kicks `了` out!",
        hints: [
          "Completed past events are negated with 没(有), never 不.",
          "When 没 enters the sentence, 了 MUST disappear!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "How do you negate the past-experience sentence `我以前吃过北京烤鸭` ('I have never eaten Peking duck')?",
        options: [
          "我以前没吃过北京烤鸭。",
          "我以前不吃过北京烤鸭。",
          "我以前没吃了北京烤鸭。",
          "我以前不吃北京烤鸭。",
        ],
        answerIndex: 0,
        explanation:
          "Unlike `了`, experiential `过` MUST STAY when negated with `没(有)`: `我以前没吃过北京烤鸭`. Writing `*不吃过*` or `*没吃了*` is ungrammatical.",
        hints: [
          "Recall the mnemonic: 没 kicks 了 out, but invites 过 IN!",
          "Keep both 没 and 过 around the verb 吃.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Which sentence expresses a **future plan** negated accurately?",
        options: [
          "下个周末我没打算了去游泳。",
          "下个周末我打算没去游泳。",
          "下个周末我不打算去游泳。",
          "下个周末我不打算去了游泳。",
        ],
        answerIndex: 2,
        explanation:
          "Future intentions and mental verbs like `打算` (plan to) are negated with `不` (not `没`), and never with past `了`: `下个周末我不打算去游泳`.",
        hints: [
          "Future plans and mental verbs (打算, 想) take 不, not 没.",
          "Check where 不 sits: directly before 打算.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Spot the ONLY sentence where `在 + Place` is positioned correctly with a companion (`跟朋友`).",
        options: [
          "我昨天看了电影跟朋友在电影院。",
          "我昨天跟朋友在电影院看了电影。",
          "我看了电影昨天跟朋友在电影院。",
          "跟朋友我看了电影昨天在电影院。",
        ],
        answerIndex: 1,
        explanation:
          "`我昨天跟朋友在电影院看了电影` places Time (`昨天`), Companion (`跟朋友`), and Place (`在电影院`) ALL cleanly before the verb phrase `看了电影`.",
        hints: [
          "Both Companion (跟朋友) and Place (在电影院) come BEFORE the main verb 看了电影.",
          "Subject + Time + Companion + Place + Verb + Object!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "What is the exact difference between `他去了伦敦` and `他去过伦敦`?",
        options: [
          "他去了伦敦 is a future travel plan; 他去过伦敦 is an ongoing flight",
          "他去了伦敦 means he never went; 他去过伦敦 means he went yesterday",
          "Both sentences mean he is sitting on a plane to London right now",
          "他去了伦敦 means he went (may still be there); 他去过伦敦 means he visited and returned",
        ],
        answerIndex: 3,
        explanation:
          "`他去了伦敦` means he went to London (and could still be there now), whereas `他去过伦敦` means he has the past life experience of visiting London and has already returned.",
        hints: [
          "Think about the core meaning of 过 (guo): a past experience that is completely over.",
          "Contrast 'has gone to London' (去了) vs 'has been to London before' (去过).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Choose the sentence that correctly negates an **ongoing action** ('My younger brother is NOT playing games right now').",
        options: [
          "弟弟现在没在玩电脑游戏。",
          "弟弟现在不在玩电脑游戏。",
          "弟弟现在没玩了电脑游戏。",
          "弟弟现在正在不玩电脑游戏。",
        ],
        answerIndex: 0,
        explanation:
          "Ongoing `正在 + V` is negated with `没(有)在 + V`: `弟弟现在没在玩电脑游戏`. Never write `*不在玩*` or `*正在不玩*`!",
        hints: [
          "The ongoing marker 在/正在 is negated with 没 (not 不) right before 在.",
          "Look for 没在 + Verb.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Which sentence uses **TSPVO** (Time before Subject) naturally and accurately?",
        options: [
          "在公园里，明天早上我打算跑步。",
          "明天早上，我打算在公园里跑步。",
          "明天早上，我打算跑步在公园里。",
          "我打算跑步，明天早上在公园里。",
        ],
        answerIndex: 1,
        explanation:
          "Time (`明天早上`) may smoothly open the sentence before the Subject (`我`), while Place (`在公园里`) stays directly before the Verb (`跑步`): `明天早上，我打算在公园里跑步`.",
        hints: [
          "Time can start the sentence (T, S + P + V + O).",
          "Check that 在公园里 still sits BEFORE 跑步!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Complete the weather/future prediction sentence: `天气预报说，今天下午___下大雨。`",
        options: [
          "过 (guo)",
          "了 (le)",
          "会 (huì)",
          "正在 (zhèngzài)",
        ],
        answerIndex: 2,
        explanation:
          "`会` (huì) expresses future likelihood or weather predictions ('will rain heavily this afternoon'): `今天下午会下大雨`. `打算` is only for human intentions, not weather!",
        hints: [
          "This is a forecast about what WILL happen later today.",
          "Which modal verb expresses 'will / is likely to' for weather predictions?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question: "Why does `今天早上我喝了两杯水` put `了` directly after `喝` rather than only at the end?",
        options: [
          "Verb + 了 right before a quantified object (两杯水) marks a specific completed amount",
          "了 must always be placed before the subject whenever a sentence mentions morning",
          "喝了 means 'has never drunk' when followed by a measure word like 杯",
          "Because 两杯水 is a future plan, 了 replaces 打算 before the noun",
        ],
        answerIndex: 0,
        explanation:
          "When an object has a specific quantity (`两杯水`, `三本书`, `一个苹果`), Mandarin places aspectual `了` right after the verb (`Verb + 了 + Quantity + Noun`): `喝了两杯水`.",
        hints: [
          "Look at what follows 喝了: 两杯水 (a quantified object: number + classifier + noun).",
          "Remember where completed-action 了 goes with quantified objects!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question: "Read this 3-sentence diary entry and identify its time frames in order: `去年我去过香港。现在我正在准备考试呢。明年暑假我打算去日本旅游。`",
        options: [
          "Present → Future → Past",
          "Future → Past → Present",
          "Past → Future → Present",
          "Past → Present → Future",
        ],
        answerIndex: 3,
        explanation:
          "Sentence 1 (`去年…去过`) = **Past**; Sentence 2 (`现在…正在…呢`) = **Present (ongoing)**; Sentence 3 (`明年…打算`) = **Future** — giving the classic Past → Present → Future progression!",
        hints: [
          "Decode the three time cues: 去年 (last year), 现在 (now), 明年暑假 (next summer holiday).",
          "Match each cue to Past, Present, or Future.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question: "Spot the ONLY sentence with ZERO grammar errors across STPVO, aspect, and negation.",
        options: [
          "上个星期天，我在家里没做了作业，因为我去了外婆家。",
          "上个星期天，我没在家里做作业，因为我去了外婆家。",
          "上个星期天，我不在家里做作业了，因为我去外婆家过。",
          "我没做作业在家里上个星期天，因为我去了外婆家。",
        ],
        answerIndex: 1,
        explanation:
          "`上个星期天，我没在家里做作业，因为我去了外婆家` gets every rule right: TSPVO order, `没` before `在家里` with `了` dropped, and `去了外婆家` for the completed visit.",
        hints: [
          "Check three traps: *没做了* (illegal!), *不在…了* (wrong negator!), and English word order.",
          "Only one sentence keeps TSPVO AND drops 了 after 没.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Where does a transport phrase like `坐地铁` (by MRT) sit in a natural Mandarin STPVO sentence?",
        options: [
          "我昨天去了图书馆坐地铁看中文书。",
          "我昨天去图书馆看中文书坐地铁。",
          "我昨天坐地铁去图书馆看了中文书。",
          "坐地铁昨天我去图书馆看了中文书。",
        ],
        answerIndex: 2,
        explanation:
          "Manner and transport phrases (`坐地铁`) sit right BEFORE the verb phrase (`去图书馆`), after Subject (`我`) and Time (`昨天`): `我昨天坐地铁去图书馆看了中文书`. A common English calque trap is tacking `坐地铁` onto the end ('went to the library *by MRT*').",
        hints: [
          "Manner/transport (坐地铁) follows the same pre-verb rule as Time and Place.",
          "Place Subject + Time first, then transport directly before 去图书馆.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "How do you translate the weather forecast **'It will not rain tomorrow afternoon'** into accurate Mandarin?",
        options: [
          "明天下午不会下雨。",
          "明天下午没会下雨。",
          "明天下午不打算下雨。",
          "明天下午没下雨了。",
        ],
        answerIndex: 0,
        explanation:
          "Future likelihood and weather predictions use `会`, negated with `不` (`不会下雨`). Students often fall into the trap of writing `*没会*` (wrong negator), `*不打算下雨*` (`打算` is only for human intentions, not weather!), or `*没下雨了*` (mixing `没` with `了`).",
        hints: [
          "Weather predictions use 会 (will / likely to), not the human-plan verb 打算.",
          "Future modals like 会 are always negated with 不, never 没.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Compare: (1) 'I didn't eat breakfast yesterday' and (2) 'I normally don't eat breakfast.' Which pair applies `没` and `不` accurately?",
        options: [
          "(1) 昨天我不吃早饭。 / (2) 我平时没吃早饭。",
          "(1) 昨天我没吃了早饭。 / (2) 我平时不吃早饭。",
          "(1) 昨天我不吃了早饭。 / (2) 我平时没吃早饭。",
          "(1) 昨天我没吃早饭。 / (2) 我平时不吃早饭。",
        ],
        answerIndex: 3,
        explanation:
          "A specific past event that did not happen takes `没` and DROPS `了` (`昨天我没吃早饭`), whereas a general present habit (`平时`) takes `不` (`我平时不吃早饭`). Students often mistakenly keep `了` (`*没吃了*`) or negate yesterday's event with `不` (`*昨天我不吃早饭*`).",
        hints: [
          "Specific past non-event → 没 (and kick 了 out!).",
          "General routine/habit (平时) → 不.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question: "Read this dialogue: `A: 你以前吃过四川火锅吗？ B: ___` Which reply accurately means **'No, I have never tried it before, so I plan to try it next year'**?",
        options: [
          "不吃过，所以我明年打算尝一尝。",
          "没吃了，所以我明年打算尝一尝。",
          "没吃过，所以我明年打算尝一尝。",
          "没在吃，所以我明年打算尝一尝。",
        ],
        answerIndex: 2,
        explanation:
          "A negative reply to an experiential `Verb + 过` question MUST keep `过` and negate with `没`: `没吃过` ('have never eaten'). Tempting traps include `*不吃过*` (wrong negator `不`), `*没吃了*` (illegal `没 + 了`), and `没在吃` (which means 'not eating right now').",
        hints: [
          "Recall the golden mnemonic: 没 kicks 了 OUT, but invites 过 IN!",
          "Eliminate 不吃过, 没吃了, and the ongoing negation 没在吃.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question: "Four Year 9 classmates message about Mandarin revision. Which student is **actively revising at this exact moment**?",
        options: [
          "明宇：我昨天晚上在书房复习了两个小时的生词。",
          "美玲：我现在正在书房里练习写汉字呢，待会儿回你！",
          "大卫：我以前参加过学校的中文演讲比赛，很有趣。",
          "安娜：今天晚上我打算跟同桌一起复习连接词语法。",
        ],
        answerIndex: 1,
        explanation:
          "美玲 uses `现在` + `正在…呢` (`我现在正在书房里练习写汉字呢`), which uniquely marks an ongoing action happening right now. A common distraction is confusing `复习了` (completed yesterday), `参加过` (past life experience), or `打算` (future plan) with an in-progress action.",
        hints: [
          "Scan all four messages for the exact ongoing-action frame: 正在 + Verb + 呢.",
          "Rule out the past cues (昨天晚上, 以前) and future plan (打算).",
        ],
      },
    ],
  },
  {
    id: "igcse-bridge-grammar-m3",
    title: "MCQ Paper 3 — Paired Connectives & IGCSE 0547 Exam Mastery",
    questions: [
      {
        id: "igcse-bridge-grammar-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-connectives-writing",
        question: "Complete the paired connective: `因为今天下雨，___我们取消了足球比赛。`",
        options: [
          "所以 (suǒyǐ — therefore)",
          "但是 (dànshì — but)",
          "而且 (érqiě — moreover)",
          "一边 (yìbiān — while)",
        ],
        answerIndex: 0,
        explanation:
          "`因为` (yīnwèi — because) ALWAYS pairs with `所以` (suǒyǐ — therefore/so): `因为今天下雨，所以我们取消了足球比赛`.",
        hints: [
          "Match 因为 (cause) with its magnetic result partner.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-connectives-writing",
        question: "Complete the paired connective: `虽然物理有点儿难，___我觉得科学课非常有趣。`",
        options: [
          "所以 (suǒyǐ — so)",
          "而且 (érqiě — also)",
          "但是 (dànshì — yet/but)",
          "如果 (rúguǒ — if)",
        ],
        answerIndex: 2,
        explanation:
          "`虽然` (suīrán — although) ALWAYS pairs with `但是` (dànshì — but/yet) or `可是`: `虽然物理有点儿难，但是我觉得科学课非常有趣`.",
        hints: [
          "The two clauses contrast 'a bit hard' with 'very interesting'.",
          "Recall the exact partner of 虽然 (suīrán).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-connectives-writing",
        question: "Complete the paired connective: `我的新公寓不但交通很方便，___环境特别安静。`",
        options: [
          "但是 (dànshì — however)",
          "而且 (érqiě — but also)",
          "所以 (suǒyǐ — therefore)",
          "然后 (ránhòu — then)",
        ],
        answerIndex: 1,
        explanation:
          "`不但` (búdàn — not only) ALWAYS pairs with `而且` (érqiě — but also): `不但交通很方便，而且环境特别安静`.",
        hints: [
          "Both clauses add positive points about the apartment.",
          "Look for the magnetic partner of 不但 (búdàn).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "Choose the ONLY grammatically correct `如果…，就…` conditional sentence.",
        options: [
          "如果明天晴天，就我们去东海岸骑自行车。",
          "明天如果晴天，就去我们东海岸骑自行车。",
          "如果明天晴天，我们去东海岸就骑自行车了。",
          "如果明天晴天，我们就去东海岸骑自行车。",
        ],
        answerIndex: 3,
        explanation:
          "Because `就` (jiù) is an adverb, the Subject (`我们`) MUST come BEFORE `就`: `如果明天晴天，我们就去东海岸骑自行车`. Never put `就` before the subject (`*就我们…*`)!",
        hints: [
          "Check the golden Subject + 就 rule!",
          "Where must 我们 sit relative to 就?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "Complete the simultaneous-action sentence: `晚上复习的时候，哥哥喜欢___听轻音乐，___写中文作文。`",
        options: [
          "先…然后…",
          "一边…一边…",
          "因为…所以…",
          "虽然…但是…",
        ],
        answerIndex: 1,
        explanation:
          "`一边…一边…` (yìbiān… yìbiān…) expresses two actions happening at the exact same time: listening to soft music while writing a Chinese essay.",
        hints: [
          "He listens to music AND writes his essay simultaneously.",
          "Which repeated pair expresses two actions at once?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "When BOTH clauses share the SAME subject (`我`), where should `我` sit with `不但…而且…`?",
        options: [
          "不但我喜欢历史，而且我喜欢地理。",
          "不但喜欢我历史，而且喜欢地理。",
          "我喜欢不但历史，而且喜欢地理。",
          "我不但喜欢历史，而且喜欢地理。",
        ],
        answerIndex: 3,
        explanation:
          "When both clauses share the same subject (`我`), put the subject ONCE **before `不但`**: `我不但喜欢历史，而且喜欢地理`.",
        hints: [
          "Same subject for both clauses → put the subject at the very front, BEFORE 不但!",
          "Test which sentence flows most cleanly without repeating 我 awkwardly.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "Spot the cross-wired connective ERROR among these four Year 9 sentences.",
        options: [
          "虽然每天坐地铁只要十五分钟，所以我很喜欢我家附近。",
          "因为每天坐地铁只要十五分钟，所以我很喜欢我家附近。",
          "虽然我家离学校有点儿远，但是坐校车非常方便。",
          "我家附近不但有地铁站，而且有一个大图书馆。",
        ],
        answerIndex: 0,
        explanation:
          "`*虽然…所以…*` cross-wires two different connective pairs! `虽然` must pair with `但是` (contrast), whereas `所以` must pair with `因为` (cause–effect).",
        hints: [
          "Inspect the opening and second-clause connective in every option.",
          "One sentence mixes 虽然 (although) with 所以 (so)!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question:
          "Read: `因为我对猫毛过敏，所以家里不能养猫；不过，爸爸妈妈同意让我养两条漂亮的金鱼。` What does `不过` (búguò) function like here?",
        options: [
          "A past-experience marker identical to 过",
          "A sequencing word identical to 最后",
          "A mild contrast word meaning 'however / but'",
          "A conditional word meaning 'if only'",
        ],
        answerIndex: 2,
        explanation:
          "`不过` (búguò) is a high-band conversational contrast connective meaning 'however / though / but' — here softening the disappointment of not keeping a cat by introducing the two goldfish!",
        hints: [
          "Look at the two ideas: allergic to cat fur (can't keep a cat) vs parents agreed to two goldfish.",
          "This connective introduces a softer contrast than 但是.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question:
          "Which sentence uses `有点儿` (yǒudiǎnr) with the RIGHT emotional nuance (typically mild complaint / negative trait)?",
        options: [
          "我的宠物狗有点儿非常聪明。",
          "今天的数学作业有点儿难，但我还是做完了。",
          "新加坡的美食有点儿好吃极了。",
          "妈妈送给我的生日礼物有点儿太棒了。",
        ],
        answerIndex: 1,
        explanation:
          "`有点儿 + Adj` expresses 'a little too / somewhat (undesirable)' — so `今天的数学作业有点儿难` ('a bit hard') is natural, whereas pairing `有点儿` with strongly positive phrases (`*有点儿太棒了*`) is unnatural!",
        hints: [
          "Recall from Year 9: 有点儿 carries a mild complaint or negative nuance.",
          "Which option uses 有点儿 with an adjective like 难, 累, or 贵?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "In an IGCSE 0547 email task with **4 bullet points**, what happens if you write 120 fluent characters but skip Bullet 4?",
        options: [
          "Extra characters automatically replace the missing bullet point",
          "Examiners only grade spelling and ignore bullet completion",
          "Only the first two bullet points count toward total marks",
          "Your Content/Task Completion band is capped for missing a bullet",
        ],
        answerIndex: 3,
        explanation:
          "In Cambridge IGCSE 0547, every bullet point in the prompt is checked directly; skipping even one bullet caps your Content/Communication score regardless of length.",
        hints: [
          "Think about the 5-point IGCSE writing checklist.",
          "Does writing extra words on Bullet 1 compensate for skipping Bullet 4?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        question: "Which sentence is 100% **Simplified Chinese (`简体中文`)** with ZERO grammar slips?",
        options: [
          "如果明天不下雨，就我跟朋友去图书馆看中文书。",
          "虽然我觉得中文很有用，但是我经常在学校学中文每天。",
          "我每天早上七点半起床，然后坐校车去学校学习中文。",
          "因为我喜欢打篮球，所以我昨天没打篮球了。",
        ],
        answerIndex: 2,
        explanation:
          "`我每天早上七点半起床，然后坐校车去学校学习中文` has 100% Simplified characters and flawless grammar! The other options contain `*就我…*` (`就` before subject), `*每天*` at the end, or `*没打篮球了*` (mixing `没` with `了`).",
        hints: [
          "Audit every option for: 就 position, Time position (STPVO), and 没 + 了.",
          "Eliminate the three sentences with clear grammar errors.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        question:
          "Read: `虽然以前我对历史不太感兴趣，但是自从今年换了一位幽默的老师以后，我不但开始认真听课，而且历史成绩进步了很多。` Why did the student's History grade improve?",
        options: [
          "They got a humorous new teacher this year and began listening attentively",
          "They dropped History to spend more time studying Mandarin and Science",
          "They had already loved History since primary school and rarely studied",
          "They hired a private tutor during the Chinese New Year holiday",
        ],
        answerIndex: 0,
        explanation:
          "The clause `自从今年换了一位幽默的老师以后，我不但开始认真听课，而且历史成绩进步了很多` explains that after switching to a humorous teacher this year (`幽默的老师`), the student started listening carefully (`认真听课`) and their History marks improved greatly (`进步了很多`).",
        hints: [
          "Decode 换了一位幽默的老师 (changed to a humorous teacher) and 认真听课 (listen attentively).",
          "Trace the progression from 虽然以前… (previously) to 但是自从今年… (since this year).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        question: "Which sentence correctly contrasts TWO DIFFERENT subjects using `不但…，而且…`?",
        options: [
          "我不但喜欢打网球，妹妹而且也喜欢打网球。",
          "不但我喜欢打网球，而且也妹妹喜欢打网球。",
          "我不但喜欢打网球，而且妹妹喜欢打网球不。",
          "不但我喜欢打网球，而且我妹妹也非常喜欢打网球。",
        ],
        answerIndex: 3,
        explanation:
          "When the two clauses have **different subjects** (`我` vs `我妹妹`), `不但` sits **BEFORE Subject 1** and `而且` sits **BEFORE Subject 2**: `不但我喜欢打网球，而且我妹妹也非常喜欢打网球`!",
        hints: [
          "Same subject → Subject + 不但…，而且…. Different subjects → 不但 + Subject 1…，而且 + Subject 2…!",
          "Check where 也 sits relative to 我妹妹 (always AFTER the subject!).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        question:
          "Which closing line would earn top IGCSE marks for **Future Frame + Conditional Connective + Register** in an email to a Chinese pen pal?",
        options: [
          "再见吧，明年有空我再写信告诉你新加坡的天气，明天见！",
          "如果你明年暑假来新加坡旅游，我就带你去牛车水吃美食，希望很快收到你的回信！",
          "明年来新加坡旅游，就我带你去吃美食在牛车水，希望很快见你，拜拜！",
          "如果明年暑假你来新加坡旅游了，所以我去牛车水跟你吃美食，再见啦！",
        ],
        answerIndex: 1,
        explanation:
          "`如果你明年暑假来新加坡旅游，我就带你去牛车水吃美食，希望很快收到你的回信！` combines `如果…，我就…` (correct subject before `就`), future time (`明年暑假`), natural STPVO, and an authentic email sign-off (`希望很快收到你的回信`).",
        hints: [
          "Check for: Subject BEFORE 就, no *如果…所以…*, Place before Verb, and warm pen-pal sign-off.",
          "Look for 希望很快收到你的回信 ('Hope to receive your reply soon!').",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        question:
          "Read: `为了准备明年的IGCSE中文考试，我打算从下个星期开始，每天晚上在书房里一边听中文播客，一边练习写汉字。` Which THREE grammar structures appear in this single sentence?",
        options: [
          "Comparison 比, experiential 过, and ongoing 正在…呢",
          "Negation 没, sequence 最后, and concession 虽然…但是…",
          "Purpose 为了, future plan 打算 + STPVO, and simultaneous 一边…一边…",
          "Conditional 如果…就…, duration verb-copy, and addition 不但…而且…",
        ],
        answerIndex: 2,
        explanation:
          "The sentence layers three Band-A structures cleanly: `为了` (in order to / purpose), `打算` + Time (`每天晚上`) + Place (`在书房里`) before the verb (Future + STPVO), and `一边…一边…` (doing two actions simultaneously).",
        hints: [
          "Spot the three highlighted structural markers: 为了, 打算 + 每天晚上在书房里, and 一边…一边….",
          "Eliminate any option mentioning 比, 过, 虽然, or 如果 (none appear in the sentence!).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "Which sentence places the subject (`妈妈`) in the exact right position with `一边…，一边…`?",
        options: [
          "妈妈一边听中文音乐，一边在厨房做晚饭。",
          "一边妈妈听中文音乐，一边在厨房做晚饭。",
          "妈妈听中文音乐一边，在厨房做晚饭一边。",
          "一边听中文音乐妈妈，一边在厨房做晚饭。",
        ],
        answerIndex: 0,
        explanation:
          "When one subject performs two simultaneous actions, the subject (`妈妈`) MUST sit BEFORE the first `一边`: `妈妈一边听中文音乐，一边在厨房做晚饭`. A classic trap is translating English 'While Mum...' literally as `*一边妈妈…*` or putting `一边` at the end of each clause.",
        hints: [
          "Both simultaneous actions share the same subject (妈妈).",
          "Where does a shared subject sit relative to the first 一边?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question:
          "Read this Year 9 IGCSE draft: `我叫小明，今年十四岁。每天我坐校车上学，经常跟同学打篮球。昨天我在图书馆看了中文书，因为我觉得很有趣，所以我很开心。` According to the **5-Point IGCSE 0547 Writing Checklist**, which essential pillar is MISSING?",
        options: [
          "A completed past time frame using 了",
          "A cause-and-effect paired connective",
          "Accurate STPVO placement of 在图书馆",
          "A clear future time frame using 打算 / 想 / 会",
        ],
        answerIndex: 3,
        explanation:
          "The draft already demonstrates Present (`每天…经常`), Past (`昨天…看了`), STPVO (`昨天我在图书馆看了中文书`), and a paired connective (`因为…所以…`), so the missing pillar is the third time frame — **Future** (`明年/明天 + 打算 / 想 / 会`). Students frequently forget to include a future plan once they have written past and present sentences.",
        hints: [
          "Check off the 3 required IGCSE time frames: Past (昨天…了), Present (每天…经常), and…?",
          "Look for any mention of 明天, 明年, 打算, 想, or 会.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question:
          "Cambridge IGCSE 0547 scripts must stay 100% consistent in **Simplified Chinese (`简体中文`)**. Which sentence contains ZERO Traditional-character slips?",
        options: [
          "雖然中文有點兒難，但是我非常喜歡學習。",
          "虽然中文有点儿难，但是我非常喜欢学习。",
          "虽然中文有点儿难，但是我非常喜歡学习。",
          "雖然中文有点儿难，但是我非常喜欢學習。",
        ],
        answerIndex: 1,
        explanation:
          "`虽然中文有点儿难，但是我非常喜欢学习。` uses 100% Simplified Chinese characters (`虽`, `点`, `难`, `欢`, `学`, `习`). A frequent exam mistake is slipping even one or two Traditional variants (`雖然`, `點`, `難`, `喜歡`, `學習`) into a Simplified exam script.",
        hints: [
          "Inspect the high-risk Simplified characters from the guide checklist: 虽, 点, 欢, 学, 习.",
          "Eliminate any sentence containing Traditional strokes like 雖, 喜歡, or 學習.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        question:
          "Which sentence combines a comparative opinion (`比…更…`) AND valid paired connectives to earn top IGCSE Language Complexity marks?",
        options: [
          "虽然化学比地理更难，但是因为老师很耐心，所以我还是很喜欢化学课。",
          "虽然化学比地理更难，所以因为老师很耐心，但是我还是很喜欢化学课。",
          "因为化学比地理更难，但是老师很耐心，所以我还是很喜欢化学课。",
          "如果化学比地理更难，就我因为老师很耐心而非常喜欢化学课。",
        ],
        answerIndex: 0,
        explanation:
          "`虽然化学比地理更难，但是因为老师很耐心，所以我还是很喜欢化学课` cleanly nests `因为…所以…` inside `虽然…但是…` alongside `比…更…`. Tempting distractors cross-wire `*虽然…所以…*` or `*因为…但是…*`, or illegally place `就` before the subject (`*就我…*`).",
        hints: [
          "Trace each connective pair carefully: 虽然 must meet 但是, and 因为 must meet 所以.",
          "Watch out for cross-wired pairs or 就 sitting in front of 我!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        question:
          "A student wants to join two positive points: (1) *'The school library is quiet'* and (2) *'There are many Chinese books there.'* Which paired connective fits this logical relationship best?",
        options: [
          "虽然学校图书馆很安静，但是那里有很多中文书。",
          "如果学校图书馆很安静，就那里有很多中文书。",
          "学校图书馆不但很安静，而且那里有很多中文书。",
          "学校图书馆一边很安静，一边有很多中文书。",
        ],
        answerIndex: 2,
        explanation:
          "Both clauses add reinforcing positive qualities, so progressive addition `不但…，而且…` ('not only…, but also…') is the exact logical match. Common traps are using contrast `虽然…但是…` when ideas agree, using `一边…一边…` for static adjectives (it is strictly for simultaneous *actions*!), or placing `就` before the subject `那里`.",
        hints: [
          "Ask whether the two facts contrast, cause each other, or ADD a second positive point.",
          "Remember that 一边…一边… only links two simultaneous verbs/actions, not static adjectives.",
        ],
      },
    ],
  },
  {
    id: "igcse-bridge-grammar-m4",
    title: "MCQ Paper 4 — Personal Profile, Family, Pets & Daily Routine",
    questions: [
      {
        id: "igcse-bridge-grammar-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-self-intro-family-pets",
        question: "How do you say **'I am British, and I live in Singapore now'** in natural IGCSE Mandarin?",
        options: [
          "我是英国人，现在住新加坡在。",
          "我是英国人，现在是住在新加坡。",
          "我是英国人，现在住在新加坡。",
          "我是英国人，现在新加坡住在。",
        ],
        answerIndex: 2,
        explanation:
          "Residence takes the tight verb–preposition pair `住在 + Place`: `我是英国人，现在住在新加坡` (Wǒ shì Yīngguórén, xiànzài zhù zài Xīnjiāpō). Common traps are dropping or misplacing `在` (`*住新加坡在*`), inserting an extra `是` (`*是住在*`), or putting the location before `住在`.",
        hints: [
          "Keep 住 (zhù) and 在 (zài) glued together directly BEFORE the place name.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which sentence correctly states that **'There are two people in my family'**?",
        options: [
          "我家有两口人。",
          "我家有二口人。",
          "我有二个人。",
          "我家有两只人。",
        ],
        answerIndex: 0,
        explanation:
          "Household size uses `我家有…口人`, and before ANY measure word (`口`), 2 MUST be `两` (liǎng): `我家有两口人`. Classic student traps are writing `二口人` (`二` before a classifier), saying `*我有二个人*` (English calque), or using the animal classifier `只` for people.",
        hints: [
          "Check BOTH rules: household classifier 口 (kǒu) AND the 二 vs 两 rule before measure words.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which date follows Mandarin **Big → Small** order for **'8 May 2012'**?",
        options: [
          "八号五月二〇一二年",
          "五月八号二〇一二年",
          "二〇一二年八号五月",
          "二〇一二年五月八号",
        ],
        answerIndex: 3,
        explanation:
          "Chinese dates always progress from largest unit to smallest: **Year (`年`) → Month (`月`) → Day (`号/日`)**, giving `二〇一二年五月八号`. Students often slip into British Day–Month–Year (`*八号五月二〇一二年*`) or American Month–Day–Year order.",
        hints: [
          "Order the three units from biggest to smallest: Year (年) → Month (月) → Day (号).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-routine-hobbies",
        question: "Choose the exact Mandarin phrases for **'to play basketball'** and **'to draw pictures'**.",
        options: [
          "踢篮球和看画儿 (tī lánqiú hé kàn huàr)",
          "打篮球和画画儿 (dǎ lánqiú hé huà huàr)",
          "玩篮球和画画儿 (wán lánqiú hé huà huàr)",
          "打篮球和听画儿 (dǎ lánqiú hé tīng huàr)",
        ],
        answerIndex: 1,
        explanation:
          "Hand/ball sports like basketball take `打` (`打篮球`), and drawing pictures is `画画儿` (huà huàr). A common student trap is translating 'play basketball' with `玩` (`*玩篮球*`) or using the foot-sport verb `踢` (reserved for `踢足球`).",
        hints: [
          "Basketball is played with hands (打), never 玩 or 踢.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-routine-hobbies",
        question: "In the Mandarin daily-routine sequence ladder `先 → 然后 → 接着 → 最后`, what does `接着` (jiēzhe) mean?",
        options: [
          "next / right after that",
          "finally / at the very end",
          "first / at the beginning",
          "occasionally / once in a while",
        ],
        answerIndex: 0,
        explanation:
          "`接着` (jiēzhe) means **'next / immediately following that'**, linking extra middle steps smoothly after `然后` (then) before closing with `最后` (finally). Students sometimes confuse `接着` with `最后` ('finally') or frequency words like `偶尔`.",
        hints: [
          "Look at its position on the ladder: after 然后 (then) and before 最后 (finally).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which sentence idiomatically introduces a pet dog AND its name in an IGCSE speaking opening?",
        options: [
          "我家有二只小狗，它是叫毛毛。",
          "我家养了一条小狗，它叫毛毛。",
          "我家养了一只小狗，它叫毛毛。",
          "我家养了一个小狗，它是毛毛。",
        ],
        answerIndex: 2,
        explanation:
          "Keeping a pet uses `养了` + exact classifier `只` (`养了一只小狗`), and naming the pet uses `它叫毛毛` (dropping `是`). Traps include using `条` (for fish) or generic `个` for dogs, or combining `是` and `叫` (`*它是叫毛毛*`).",
        hints: [
          "Check three points: pet verb 养了, small-animal classifier 只, and naming with 叫 (not 是叫).",
          "Eliminate any option using 条, 个, or 二 before a classifier.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        question: "Read: `我每天放学回家都要帮妈妈遛狗、喂它。` Which TWO daily pet-care duties does the speaker perform?",
        options: [
          "Bathing the dog and buying dog food",
          "Walking the dog and feeding it",
          "Training the dog and taking it to the vet",
          "Brushing the dog and playing fetch with it",
        ],
        answerIndex: 1,
        explanation:
          "`遛狗` (liù gǒu) means 'to walk the dog' and `喂它` (wèi tā) means 'to feed it' — two high-frequency pet-routine phrases from the IGCSE self-introduction toolkit. Students sometimes misguess `遛` as 'wash' or `喂` as 'play with'.",
        hints: [
          "Notice the movement radical 辶 in 遛 (liù — take for a stroll).",
          "Notice the mouth radical 口 in 喂 (wèi — give food to).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        question: "Read: `我家有五口人，其中有两位老人——爷爷和奶奶。` Why does the writer switch from `口` to `位` (wèi) in the second clause?",
        options: [
          "Because 口 can only count children while 位 counts pets and furniture",
          "Because 位 is required whenever a number is smaller than five",
          "Because 两位老人 means 'two old houses' rather than people",
          "Because 口 counts total household members while 位 politely counts respected elders",
        ],
        answerIndex: 3,
        explanation:
          "`口` (kǒu) is the fixed measure word for total household headcount (`我家有五口人`), whereas `位` (wèi) is the polite classifier used to show respect for elders, teachers, or guests (`两位老人`). A common trap is thinking `口` and `位` are determined by the number size.",
        hints: [
          "Think of the polite measure word used for teachers (一位老师) and grandparents.",
          "Contrast total family headcount (口) with polite reference to respected people (位).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        question: "Why does `我叫大卫，今年十四岁，是英国人，现在住在新加坡。` score higher in IGCSE 0547 than `我叫大卫。我十四岁。我是英国人。我住新加坡。`?",
        options: [
          "Because IGCSE examiners prohibit using full stops anywhere inside a paragraph",
          "Because Chinese grammar forbids mentioning nationality and age in the same text",
          "Because it uses smooth comma-linked topic–comment flow and accurate 住在 + Place",
          "Because dropping 我 in later clauses changes the sentence into the future tense",
        ],
        answerIndex: 2,
        explanation:
          "Natural Mandarin groups closely related personal facts into a flowing topic–comment chain separated by commas instead of repeating `我` in choppy sentences, and pairs `住` with `在` (`住在新加坡`). Students often think repeating `我` every three words is safer, which locks their writing in a lower fluency band.",
        hints: [
          "Compare both fluency (comma chaining vs choppy full stops) and accuracy (住新加坡 vs 住在新加坡).",
          "Does Mandarin prefer repeating the subject 我 in every short clause?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Which sentence places the frequency adverb `很少` (hěn shǎo — rarely) accurately to mean **'I rarely watch TV on weekdays'**?",
        options: [
          "我平时很少看电视。",
          "我平时看电视很少了。",
          "我很少平时看电视。",
          "我平时看很少电视。",
        ],
        answerIndex: 0,
        explanation:
          "Frequency adverbs (`总是`, `经常`, `有时候`, `偶尔`, `很少`, `从来不`) sit directly AFTER the time frame (`平时`) and directly BEFORE the verb (`看电视`): `我平时很少看电视`. Common traps are placing `很少` after the verb-object phrase or jamming it between `看` and `电视`.",
        hints: [
          "Keep Time (平时) before the frequency adverb (很少), and put 很少 right before the verb 看.",
          "Never split 看电视 by inserting 很少 in the middle!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Read: `放学回家以后，我先吃一点儿水果，然后遛狗，接着做数学作业，最后跟家人一起吃晚饭。` Which activity happens **third**?",
        options: [
          "Walking the dog",
          "Doing Maths homework",
          "Eating some fruit",
          "Having dinner with family",
        ],
        answerIndex: 1,
        explanation:
          "Follow the 4-step sequence ladder: 1st `先` eat fruit → 2nd `然后` walk the dog (`遛狗`) → 3rd `接着` do Maths homework (`做数学作业`) → 4th `最后` eat dinner. Students sometimes miscount by overlooking `先` or mixing up `然后` and `接着`.",
        hints: [
          "Number the four sequencing markers in order: 1. 先, 2. 然后, 3. 接着, 4. 最后.",
          "Read the exact phrase directly after 接着.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Read: `每天早上六点半起床，七点一刻坐校车上学，下午四点回家做作业，最后晚上十点半睡觉。` How long is the gap from **waking up** until **going to sleep**?",
        options: [
          "14 hours",
          "15 hours",
          "15 hours and 30 minutes",
          "16 hours",
        ],
        answerIndex: 3,
        explanation:
          "Waking up is `早上六点半` (6:30 am) and bedtime is `晚上十点半` (10:30 pm). From 6:30 am to 10:30 pm is exactly **16 hours**. A classic comprehension trap is using `七点一刻` (7:15 am, school bus time) instead of `六点半` (waking-up time).",
        hints: [
          "Match the exact verbs: 起床 (get up) = 6:30 am; 睡觉 (sleep) = 10:30 pm.",
          "Calculate 22:30 − 06:30.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Which sentence accurately states a **present daily habit** with duration ('Every evening I do homework for an hour')?",
        options: [
          "我每天晚上做作业做一个小时。",
          "我每天晚上做作业一个小时。",
          "我每天晚上做了一个小时作业了。",
          "我每天晚上一个小时做作业。",
        ],
        answerIndex: 0,
        explanation:
          "For a habitual duration (`每天晚上`) with a verb–object phrase (`做作业`), repeat the verb WITHOUT completed-past `了`: `我每天晚上做作业做一个小时`. Common traps are omitting the repeated verb (`*做作业一个小时*`) or placing duration before the verb (`*一个小时做作业*`).",
        hints: [
          "Notice 每天晚上 (a regular habit, not a single past event), so completed 了 is not needed.",
          "Look for the verb-copy pattern: 做作业 + 做 + 一个小时.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Choose the exact Mandarin verb–object pairs for **'reading comic books'** and **'listening to music'**.",
        options: [
          "读漫画和看音乐 (dú mànhuà hé kàn yīnyuè)",
          "玩漫画和听音乐 (wán mànhuà hé tīng yīnyuè)",
          "看漫画和听音乐 (kàn mànhuà hé tīng yīnyuè)",
          "画漫画和弹音乐 (huà mànhuà hé tán yīnyuè)",
        ],
        answerIndex: 2,
        explanation:
          "Reading books/comics and watching films use `看` (`看漫画`, kàn mànhuà), and listening to music is `听音乐` (tīng yīnyuè). Note the trap of confusing `画漫画` (drawing comics) with `看漫画` (reading comics), or misusing `玩`.",
        hints: [
          "Books, films, and comic books all pair with the verb 看 (kàn).",
          "Music is listened to with 听 (tīng), not 弹 (which pairs with instruments like 钢琴).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which sentence smoothly compares height AND describes a warm sibling bond at IGCSE Band A?",
        options: [
          "我哥哥高一点儿比我，我们关系很好。",
          "我哥哥比我一点儿高，而且关系很好我们。",
          "我哥哥比我很高一点儿，而且我们关系好。",
          "我哥哥比我高一点儿，而且我们关系很好。",
        ],
        answerIndex: 3,
        explanation:
          "Comparative degree `一点儿` sits AFTER the adjective (`比我高一点儿`), without inserting `很` inside a `比` comparison (`*比我很高*` is ungrammatical!). Students often write `*比我很高*` or put `一点儿` in front of `高`.",
        hints: [
          "In A 比 B + Adj + 一点儿, never put 很 before the adjective and always keep 一点儿 after it.",
          "Check that the subject 我们 sits before 关系很好.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-routine-hobbies",
        question: "The guide's **4W Hobby Formula** combines **Frequency + Exact Verb + Duration + Reason**. Which sentence hits ALL FOUR criteria cleanly?",
        options: [
          "我经常去公园玩网球，昨天玩了一个小时，所以很累。",
          "我周末经常打网球，每次打一个小时，因为能让我放松。",
          "我每天打网球一个小时，因为我觉得网球非常有趣。",
          "我周末偶尔踢网球，每次踢半个小时，因为可以锻炼身体。",
        ],
        answerIndex: 1,
        explanation:
          "`我周末经常打网球，每次打一个小时，因为能让我放松` nails all four Band-A elements: Frequency (`经常`), Exact Verb (`打网球`), valid Duration (`每次打一个小时`), and Reason (`因为能让我放松`). Traps include `*玩网球*` (wrong verb), `*打网球一个小时*` (missing verb-copy!), and `*踢网球*` (wrong sport verb).",
        hints: [
          "Audit every option against 4 rules: frequency word, exact verb 打 for tennis, valid duration grammar, and a reason (因为).",
          "Eliminate *玩网球*, *踢网球*, and any duration stuck directly after an object without verb-copy.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-self-intro-family-pets",
        question: "Spot the ONLY self-introduction draft that avoids ALL THREE classic Year 9 traps (age `是`, `二` vs `两`, and `穿` vs `戴`).",
        options: [
          "我叫陈乐，今年是十五岁，家里有两个弟弟，大弟弟戴着黑眼镜。",
          "我叫陈乐，今年十五岁，家里有二个弟弟，大弟弟戴着黑眼镜。",
          "我叫陈乐，今年十五岁，家里有两个弟弟，大弟弟穿着黑眼镜。",
          "我叫陈乐，今年十五岁，家里有两个弟弟，大弟弟戴着黑眼镜。",
        ],
        answerIndex: 3,
        explanation:
          "`我叫陈乐，今年十五岁，家里有两个弟弟，大弟弟戴着黑眼镜` passes every accuracy check: drops `是` before `十五岁`, uses `两` before `个` (`两个弟弟`), and pairs glasses with `戴着`. Each distractor breaks exactly one of these three IGCSE core rules.",
        hints: [
          "Run a 3-point checklist: (1) NO 是 before 十五岁, (2) 两 before 个, (3) 戴着 (not 穿着) for 眼镜.",
          "Eliminate each distractor by finding its single rule violation.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-routine-hobbies",
        question: "What is the exact difference in meaning between `我从来不打网球` and `我从来没打过网球`?",
        options: [
          "从来不打 means 'I never play tennis (habit)'; 从来没打过 means 'I have never played tennis in my life'",
          "从来不打 refers to last weekend only; 从来没打过 refers to a future plan next term",
          "从来不打 means 'I rarely play tennis'; 从来没打过 means 'I play tennis every week'",
          "Both sentences are grammatically identical and can swap 不 and 没 freely",
        ],
        answerIndex: 0,
        explanation:
          "`从来不 + V` negates a present habit or preference ('never play tennis as a rule'), whereas `从来没 + V + 过` negates past life experience ('have never once tried playing tennis'). Students often confuse the two and write `*从来不打过*` or use `从来没` for a present preference.",
        hints: [
          "Look closely at the negator (不 vs 没) and the experiential particle 过.",
          "Habit = 不; past life experience = 没…过.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-routine-hobbies",
        question:
          "Read: `姐姐每天拉小提琴拉四十五分钟，弟弟只在周末踢足球，每次踢一个半小时。` Based on this sentence, which statement is TRUE?",
        options: [
          "The older sister practises the guitar every weekend for 90 minutes",
          "The younger brother plays football at weekends for 90 minutes each time",
          "Both siblings practise musical instruments for 45 minutes every day",
          "The older sister never plays violin on weekdays because of homework",
        ],
        answerIndex: 1,
        explanation:
          "`一个半小时` equals 1.5 hours = **90 minutes**, and the text states `弟弟只在周末踢足球，每次踢一个半小时` (the younger brother plays football only at weekends, for 90 minutes each session). A classic reading trap is confusing `拉小提琴` (violin) with guitar, or miscalculating `一个半小时` as 45 minutes.",
        hints: [
          "Decode 小提琴 (violin), 踢足球 (play football), and 一个半小时 (1.5 hours = 90 minutes).",
          "Check which sibling matches which hobby and duration.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which description combines `长着`, `穿着`, `戴着`, AND `又…又…` with ZERO grammar mistakes?",
        options: [
          "表哥穿着大眼睛，长着蓝色运动服，戴着运动鞋，又高又很幽默。",
          "表哥长着大眼睛，戴着蓝色运动服，穿着黑框眼镜，又高又幽默。",
          "表哥长着大眼睛，穿着蓝色运动服，戴着黑框眼镜，又高又幽默。",
          "表哥长着大眼睛，穿着蓝色运动服，戴着黑框眼镜，很又高又幽默。",
        ],
        answerIndex: 2,
        explanation:
          "`长着大眼睛` (born feature), `穿着蓝色运动服` (clothing), `戴着黑框眼镜` (glasses), and `又高又幽默` (balanced pair with NO `很`) are all 100% accurate. Traps include swapping `穿`/`戴`/`长` or slipping `很` into `又…又…` (`*又高又很幽默*` or `*很又高又幽默*`).",
        hints: [
          "Check all four verbs/frames: eyes → 长着, sportswear → 穿着, glasses → 戴着, and 又…又… takes NO 很!",
          "Eliminate any option that inserts 很 next to 又 or swaps 穿 and 戴.",
        ],
      },
    ],
  },
  {
    id: "igcse-bridge-grammar-m5",
    title: "MCQ Paper 5 — STPVO Engine, Aspect Lenses & Negation Mastery",
    questions: [
      {
        id: "igcse-bridge-grammar-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        question: "In the STPVO sentence `我明天上午在学校运动场踢足球。`, which chunk fills the **P (Place)** slot?",
        options: [
          "明天上午",
          "在学校运动场",
          "踢足球",
          "我明天",
        ],
        answerIndex: 1,
        explanation:
          "`在学校运动场` ('at the school sports field') is the `在 + Location` chunk filling the **P (Place)** slot right before the verb `踢足球`. A common student slip is confusing the Time slot (`明天上午`) with the Place slot (`在…`).",
        hints: [
          "Look for the chunk that opens with 在 (zài — at/in) directly before the verb.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        question: "Unlike English (*go / went / going*), Mandarin verbs never change their characters for tense. How does Mandarin signal time and aspect instead?",
        options: [
          "By moving the main verb to the very beginning of the sentence",
          "By adding different English-style suffixes onto every subject pronoun",
          "By replacing every noun object with a different measure word",
          "By pairing time words with aspect markers such as 了, 过, 正在…呢, and 打算/会",
        ],
        answerIndex: 3,
        explanation:
          "Mandarin verbs keep one unchanged form; instead, time expressions (`昨天`, `现在`, `明年`) and the four aspect/modality lenses (`了`, `过`, `正在…呢`, `打算/会`) carry the time-frame signal. Learners coming from European languages often look for verb endings instead of watching aspect particles.",
        hints: [
          "Recall the 4 Aspect Lenses table from the guide.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        question: "Complete the ongoing-action sentence ('Right now Dad is cooking dinner in the kitchen'): `现在爸爸___厨房里做晚饭___。`",
        options: [
          "正在 … 呢",
          "去了 … 了",
          "打算 … 过",
          "经常 … 呢",
        ],
        answerIndex: 0,
        explanation:
          "`正在` before the place/verb + sentence-final `呢` (`现在爸爸正在厨房里做晚饭呢`) marks an action happening right now (-ing). Mixing `打算` with `过` or pairing habitual `经常` with `正在…呢` breaks aspect alignment.",
        hints: [
          "Notice 现在 ('right now') — match it with the ongoing (-ing) frame!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        question: "Choose the future-plan verb to complete: `今年冬天，我们一家人___去哈尔滨看冰雕。`",
        options: [
          "去过 (qùguo)",
          "正在 (zhèngzài)",
          "打算 (dǎsuàn)",
          "买了 (mǎile)",
        ],
        answerIndex: 2,
        explanation:
          "`打算` (dǎsuàn — plan to) expresses a human future intention before the main verb (`今年冬天，我们一家人打算去哈尔滨看冰雕`). A common trap is choosing `正在` (ongoing right now) or `去过` (past life experience) when the context is an upcoming winter plan.",
        hints: [
          "Which 2-character verb means 'plan to / intend to' for a future family trip?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "stpvo-tenses-aspect",
        question: "Complete this completed-breakfast sentence with the exact aspect particle: `今天早上我吃___两个包子，喝___一杯牛奶。`",
        options: [
          "过 … 过",
          "了 … 了",
          "呢 … 呢",
          "在 … 在",
        ],
        answerIndex: 1,
        explanation:
          "Specific quantified actions completed earlier today (`两个包子`, `一杯牛奶`) take `了` directly after each verb: `吃了两个包子，喝了一杯牛奶`. Using `过` would turn breakfast this morning into a vague life experience ('have ever eaten'), which does not fit `今天早上`.",
        hints: [
          "This describes specific completed amounts eaten this morning — not general life experience.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Rearrange the English-ordered draft `*我跟同学吃了午饭在食堂今天中午*` into flawless Mandarin word order.",
        options: [
          "今天中午，我跟同学在食堂吃了午饭。",
          "我跟同学吃了午饭，今天中午在食堂。",
          "在食堂今天中午，我跟同学吃了午饭。",
          "今天中午我吃了午饭跟同学在食堂。",
        ],
        answerIndex: 0,
        explanation:
          "`今天中午，我跟同学在食堂吃了午饭` obeys TSPVO cleanly: Time (`今天中午`) → Subject (`我`) → Companion (`跟同学`) → Place (`在食堂`) → Verb + `了` + Object (`吃了午饭`). Students often leave `在食堂` or `跟同学` behind `吃了午饭` due to English SVOPT habits.",
        hints: [
          "Move Time (今天中午), Companion (跟同学), and Place (在食堂) ALL in front of 吃了午饭.",
          "Time must come BEFORE Place — never put 在食堂 ahead of 今天中午.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Apply the mnemonic **'没 kicks 了 OUT, but invites 过 IN'** to negate BOTH `看了电影` (watched the film) and `去过上海` (have been to Shanghai).",
        options: [
          "没看了电影 / 没去上海",
          "不看电影 / 不去过上海",
          "没看电影 / 没去了上海",
          "没看电影 / 没去过上海",
        ],
        answerIndex: 3,
        explanation:
          "Negating completed `看了电影` drops `了` (`没看电影`), while negating experiential `去过上海` MUST keep `过` (`没去过上海`). The #1 IGCSE aspect trap is doing the exact opposite — writing `*没看了*` or dropping `过` in `*没去上海*`.",
        hints: [
          "Rule 1: When 没 negates V + 了, 了 disappears completely.",
          "Rule 2: When 没 negates V + 过, 过 stays glued after the verb.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Choose the ONLY grammatically accurate translation of **'Yesterday afternoon I didn't go to the school gym to play basketball'**.",
        options: [
          "昨天下午我没去了学校体育馆打篮球。",
          "昨天下午我不去学校体育馆打篮球了。",
          "昨天下午我没去学校体育馆打篮球。",
          "我没打篮球昨天下午在学校体育馆。",
        ],
        answerIndex: 2,
        explanation:
          "`昨天下午我没去学校体育馆打篮球` keeps TSPVO order, uses `没` for a past non-event, and drops `了`. Traps include keeping `了` after `没` (`*没去了*`), using `不…了` (which means 'no longer'), or pushing Time/Place to the end.",
        hints: [
          "Past non-event → 没 + 去 (with ZERO 了!).",
          "Verify that 昨天下午 comes at the front, never after the verb.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Which sentence accurately expresses a **future career wish** rather than a past life experience?",
        options: [
          "将来我想当一名中文老师，教外国学生写汉字。",
          "以前我当过一名中文老师，教外国学生写汉字。",
          "去年我当了一名中文老师，教外国学生写汉字。",
          "现在我正在当一名中文老师，教外国学生写汉字呢。",
        ],
        answerIndex: 0,
        explanation:
          "`将来` (in the future) + `想` (want to) expresses a future career wish (`将来我想当一名中文老师`). The other sentences clearly signal past experience (`以前…过`), completed past (`去年…了`), and present ongoing (`现在…正在…呢`).",
        hints: [
          "Look for the future cue 将来 (jiānglái — in the future) paired with 想 (want to).",
          "Eliminate sentences marked by 以前…过, 去年…了, or 现在…正在…呢.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "On a phone call, a friend asks: `喂，你在看电视吗？` Which negative reply accurately says **'I am NOT watching TV; I am doing Maths homework right now'**?",
        options: [
          "我不在看电视，我正在做数学作业呢！",
          "我没在看电视，我正在做数学作业呢！",
          "我没看了电视，我正在做数学作业呢！",
          "我正在不看电视，我在做数学作业呢！",
        ],
        answerIndex: 1,
        explanation:
          "Negating an ongoing action (`在 / 正在 + Verb`) ALWAYS uses `没(有)在 + Verb`: `我没在看电视`. Students often translate 'not -ing' with `*不在看*` or `*正在不看*`, both of which are ungrammatical in standard Mandarin.",
        hints: [
          "Ongoing 在 / 正在 is negated with 没, NEVER 不!",
          "Place 没 directly in front of 在看电视.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Compare `哥哥买了一辆自行车` and `哥哥买过一辆自行车`. What nuance distinguishes the second sentence (`买过`)?",
        options: [
          "He is currently buying a bicycle at a shop right now",
          "He plans to buy a bicycle during next summer's holiday",
          "He refuses to buy any bicycle because he prefers the MRT",
          "He once had the experience of buying a bicycle in the past, and may no longer have it",
        ],
        answerIndex: 3,
        explanation:
          "`Verb + 过` (`买过一辆自行车`) frames the purchase as a past life experience that is over (implying he may not still own that bike), whereas `买了一辆自行车` reports a concrete completed purchase. Students often mistake `过` for a generic synonym of `了`.",
        hints: [
          "Think of the core contrast between completed 了 and experiential 过.",
          "Does 过 imply an ongoing current state, or a past experience that is completely finished?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Which sentence combines **Big → Small Time order** AND **STPVO** accurately for *'At 8 pm last night I watched a football match in the living room'*?",
        options: [
          "我八点晚上昨天在客厅看了一场足球赛。",
          "我在客厅昨天晚上八点看了一场足球赛。",
          "我昨天晚上八点在客厅看了一场足球赛。",
          "我昨天晚上八点看了一场足球赛在客厅。",
        ],
        answerIndex: 2,
        explanation:
          "Inside the Time slot, Mandarin orders Big → Small (`昨天` yesterday → `晚上` evening → `八点` 8 pm), then puts Place (`在客厅`) before `看了一场足球赛`. Common traps are reversing clock time ahead of `昨天` (`*八点晚上昨天*`) or putting `在客厅` before Time or after the verb.",
        hints: [
          "Order Time from largest unit to smallest: 昨天 → 晚上 → 八点.",
          "Keep Time before Place (在客厅), and BOTH before 看了一场足球赛.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Complete BOTH blanks in this experiential mini-dialogue: `A: 你以前爬___长城吗？  B: 还没有，我从来没爬___长城。`",
        options: [
          "了 … 了",
          "过 … 过",
          "过 … 了",
          "了 … 过",
        ],
        answerIndex: 1,
        explanation:
          "Asking about life experience with `以前` uses `爬过`, and negating life experience with `从来没` MUST keep `过` (`从来没爬过`). Students frequently drop `过` or swap in `了` (`*没爬了*`), breaking the experiential pattern.",
        hints: [
          "Notice 以前 ('ever before') in the question and 从来没 ('have never') in the reply.",
          "Experiential 过 appears in BOTH the question AND the negative reply!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Which set of three negative phrases ALL correctly require **`不` (bù)** rather than `没`?",
        options: [
          "不打算去上海 / 明天不会下雨 / 我平时不喝咖啡",
          "不买昨天那本书 / 不去过北京 / 不在听音乐",
          "不吃了早饭 / 明天不打算下雨 / 不去过长城",
          "不看昨晚电影 / 不在看电视 / 不去过新加坡",
        ],
        answerIndex: 0,
        explanation:
          "Future plans (`不打算`), future predictions (`不会`), and present habits (`平时不喝`) ALL take `不`. By contrast, past completed actions (`没买`, `没吃`), past experiences (`没去过`), and ongoing actions (`没在听`) MUST take `没(有)` — mixing them is a major IGCSE accuracy loss.",
        hints: [
          "Remember what takes 不: future plans (打算), future modals (会), and present habits!",
          "Eliminate any set that puts 不 before 过, 在 (ongoing), or a past event like 昨天.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Read four WeChat messages from friends. Which friend is asking about a **past life experience**?",
        options: [
          "小华：你明天下午打算去哪里打羽毛球？",
          "丽丽：我现在正在书房里画画儿呢，一会儿找你。",
          "浩宇：你以前看过那部关于大熊猫的中文电影吗？",
          "美琪：我上个星期天在书店买了两本新漫画。",
        ],
        answerIndex: 2,
        explanation:
          "浩宇 asks `你以前看过…吗？` ('Have you ever watched…?'), combining `以前` + `Verb + 过` for life experience. Students should distinguish this clearly from 小华's future `打算`, 丽丽's ongoing `正在…呢`, and 美琪's specific completed purchase `买了`.",
        hints: [
          "Look for the experiential marker 过 paired with 以前.",
          "Distinguish specific completed purchases (买了) from 'have you ever' (看过).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question: "Select the ONLY sentence that orders Time, Subject, Companion, Transport, Destination, AND quantified `Verb + 了` with 100% precision.",
        options: [
          "我上个星期六去牛车水买了一个灯笼，跟表哥坐地铁。",
          "上个星期六，我坐地铁去牛车水买灯笼了一个跟表哥。",
          "上个星期六，我买了一个灯笼在牛车水跟表哥坐地铁。",
          "上个星期六，我跟表哥坐地铁去牛车水买了一个灯笼。",
        ],
        answerIndex: 3,
        explanation:
          "`上个星期六，我跟表哥坐地铁去牛车水买了一个灯笼` aligns every single slot smoothly: Time (`上个星期六`) → Subject (`我`) → Companion (`跟表哥`) → Transport (`坐地铁`) → Destination (`去牛车水`) → Quantified `V + 了 + O` (`买了一个灯笼`). Common traps are splitting `买` and `了` across the object (`*买灯笼了一个*`) or trailing `跟表哥坐地铁` at the end.",
        hints: [
          "Both Companion (跟表哥) and Transport (坐地铁) belong BEFORE 去牛车水.",
          "With a quantified object (一个灯笼), 了 must sit directly after 买: 买了一个灯笼.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question: "Why is `*昨天我不去了超市*` grammatically wrong when trying to say **'I didn't go to the supermarket yesterday'**?",
        options: [
          "Factual past non-events require 没(有) and must drop 了 (昨天我没去超市)",
          "Supermarket trips are future actions and must always use 打算 instead of 去",
          "Yesterday (昨天) cannot sit at the start of a negative Mandarin sentence",
          "The particle 过 must always replace 了 whenever a sentence mentions a shop",
        ],
        answerIndex: 0,
        explanation:
          "`昨天我不去了超市` commits TWO errors at once: using `不` instead of `没` for a factual past non-event, and keeping `了` after negation! The accurate form is `昨天我没去超市`. (Note that `不…了` means 'no longer / decided not to anymore', not a plain past report.)",
        hints: [
          "Check BOTH the negator (不 vs 没) AND the aspect particle 了.",
          "What happens to 了 when 没 negates a completed past event?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question: "Which sentence uses sentence-final `了` to signal a **new state / newly acquired ability** ('My little sister can ride a bicycle now!') rather than a completed past action?",
        options: [
          "妹妹昨天在公园骑了四十分钟自行车。",
          "妹妹去年去北京的时候骑过自行车。",
          "太好了，妹妹现在会骑自行车了！",
          "妹妹明天打算跟爸爸一起去学骑自行车。",
        ],
        answerIndex: 2,
        explanation:
          "`太好了，妹妹现在会骑自行车了！` uses sentence-final `了` with `现在` and `会` to highlight a **change of state** (she could not ride before, and now she can!). Students often assume every `了` means 'past tense' and miss this essential IGCSE nuance.",
        hints: [
          "Look for 现在 ('now') + a newly true state ending in 了.",
          "Rule out the past duration (昨天…骑了), past experience (去年…骑过), and future plan (打算).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question:
          "Audit this 3-sentence holiday diary: `(1) 去年暑假我去过成都。 (2) 我跟家人在那里看了大熊猫。 (3) 不过我没吃了四川火锅，因为有点儿辣。` Which sentence contains a grammar error, and how do you fix it?",
        options: [
          "Sentence (1): change 去过 to 正在去 because 去年 is in the past",
          "Sentence (2): move 在那里 behind 大熊猫 to match English word order",
          "Sentence (3): change 有点儿辣 to 又辣又有点儿 because spicy food is positive",
          "Sentence (3): delete 了 after 没吃 so it reads 不过我没吃四川火锅",
        ],
        answerIndex: 3,
        explanation:
          "Sentences (1) and (2) are completely accurate (`去年暑假…去过` and TSPVO `在那里看了大熊猫`), while Sentence (3) breaks the cardinal negation law by combining `没` + `了` (`*没吃了*`). Deleting `了` (`不过我没吃四川火锅`) fixes it cleanly.",
        hints: [
          "Inspect each verb phrase: 去过, 在那里看了, and 没吃了.",
          "Spot the forbidden combination 没 + 了!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question: "Transform the affirmative sentence `我以前去过上海，也吃过小笼包` into its exact negative (**'I have never been to Shanghai, nor have I ever eaten xiaolongbao'**).",
        options: [
          "我以前不去过上海，也不吃过小笼包。",
          "我以前没去过上海，也没吃过小笼包。",
          "我以前没去上海，也没吃小笼包。",
          "我以前没去了上海，也没吃了小笼包。",
        ],
        answerIndex: 1,
        explanation:
          "Both clauses negate past life experience, so BOTH must use `没` AND preserve `过`: `我以前没去过上海，也没吃过小笼包`. Common exam slips are replacing `没` with `不` (`*不去过*`), dropping `过` (which erases the 'ever' meaning), or inserting `了` (`*没去了*`).",
        hints: [
          "Apply the experiential negation rule to BOTH clauses: 没 + Verb + 过.",
          "Make sure neither clause uses 不 or drops 过!",
        ],
      },
    ],
  },
  {
    id: "igcse-bridge-grammar-m6",
    title: "MCQ Paper 6 — Paired Connectives & Full IGCSE 0547 Bridge Synthesis",
    questions: [
      {
        id: "igcse-bridge-grammar-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-connectives-writing",
        question: "Why does Mandarin keep BOTH halves of `因为…，所以…` and `虽然…，但是…`, even though English forbids saying *'Because…, so…'* or *'Although…, but…'*?",
        options: [
          "Because Mandarin clauses are never allowed to use commas between ideas",
          "Because keeping both halves turns a present-tense clause into past tense",
          "Because Mandarin has no verbs and relies only on connectives for action",
          "Because paired connectives (关联词) act as magnetic frames that lock logical structure cleanly",
        ],
        answerIndex: 3,
        explanation:
          "In Mandarin, paired connectives (`关联词` guānliáncí) work in matched pairs (`因为↔所以`, `虽然↔但是`, `不但↔而且`, `如果↔就`) to signal the logical link between two clauses unmistakably. A classic student trap is applying the English 'only one connective' rule and leaving one half unanchored.",
        hints: [
          "Recall the discovery opener for paired connectives (关联词 guānliáncí).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-connectives-writing",
        question: "Complete this Chinese New Year sentence with the exact progressive-addition pair: `春节的时候，我们___吃饺子，___看舞狮表演。`",
        options: [
          "虽然 … 但是",
          "不但 … 而且",
          "因为 … 所以",
          "如果 … 就",
        ],
        answerIndex: 1,
        explanation:
          "Eating dumplings and watching a lion dance are two reinforcing festival activities performed by the same subject (`我们`), so `不但…，而且…` ('not only…, but also…') fits cleanly with `我们` sitting BEFORE `不但`. Using `虽然…但是…` would wrongly treat the two festive activities as a contradiction.",
        hints: [
          "Notice that both clauses add enjoyable festival traditions ('not only… but also…').",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-connectives-writing",
        question: "Complete the conditional opening word: `___下个星期六有时间，我就陪外婆去公园散步。`",
        options: [
          "因为 (yīnwèi)",
          "虽然 (suīrán)",
          "如果 (rúguǒ)",
          "一边 (yìbiān)",
        ],
        answerIndex: 2,
        explanation:
          "The second clause contains `我就` (Subject + `就`), which pairs magnetically with `如果` (rúguǒ — if) to form the conditional frame `如果…，Subject + 就…`. Choosing `虽然` or `因为` breaks the paired-connective match.",
        hints: [
          "Spot 就 right after 我 in the second clause — which opening connective pairs with 就?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-connectives-writing",
        question: "Read: `爷爷喜欢一边喝茶，一边看报纸。` What is Grandpa doing?",
        options: [
          "Drinking tea and reading the newspaper at the same time",
          "Drinking tea first, then reading the newspaper afterwards",
          "Choosing between drinking tea or reading the newspaper",
          "Reading the newspaper because he does not like drinking tea",
        ],
        answerIndex: 0,
        explanation:
          "`一边…，一边…` (yìbiān… yìbiān…) indicates two actions happening **simultaneously** (drinking tea while reading the newspaper). A common trap is mistaking `一边…一边…` for sequential `先…然后…` ('first…, then…').",
        hints: [
          "Remember the meaning of the paired frame 一边…，一边… (yìbiān…, yìbiān…).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "igcse-connectives-writing",
        question: "Complete the concession sentence cleanly: `虽然今天天气很热，___运动场上依然有很多同学踢足球。`",
        options: [
          "所以 (suǒyǐ)",
          "而且 (érqiě)",
          "但是 (dànshì)",
          "然后 (ránhòu)",
        ],
        answerIndex: 2,
        explanation:
          "`虽然` (although) ALWAYS pairs with `但是` (but/yet) to link a concession ('it is hot today') with a contrasting outcome ('many classmates are still playing football'). Never cross-wire `虽然` with `所以` or `而且`.",
        hints: [
          "Match 虽然 (suīrán) with its exact contrast partner.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "Apply the **Subject + 就** rule to translate **'If my younger brother finishes his homework early, he will read comic books'**.",
        options: [
          "如果弟弟早点儿做完作业，就他去看漫画。",
          "如果弟弟早点儿做完作业，他看漫画就去。",
          "如果早点儿做完作业，就弟弟去看漫画。",
          "如果弟弟早点儿做完作业，他就去看漫画。",
        ],
        answerIndex: 3,
        explanation:
          "Because `就` (jiù) is an adverb, it MUST sit directly AFTER the subject of the second clause (`他就去看漫画`), NEVER before `他` (`*就他去*`) or before `弟弟` (`*就弟弟去*`). Placing `就` ahead of the subject is one of the highest-frequency IGCSE word-order errors.",
        hints: [
          "Check the exact order in the second clause: Subject (他) + 就 + Verb (去看漫画).",
          "Eliminate any option starting Clause 2 with 就 + Subject.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "Which sentence correctly links TWO DIFFERENT family members (`姐姐` vs `弟弟`) using `不但…，而且…`?",
        options: [
          "不但姐姐会弹钢琴，而且弟弟也会拉小提琴。",
          "姐姐不但会弹钢琴，弟弟而且也会拉小提琴。",
          "不但姐姐会弹钢琴，而且也弟弟会拉小提琴。",
          "姐姐会不但弹钢琴，而且弟弟也会拉小提琴。",
        ],
        answerIndex: 0,
        explanation:
          "When two clauses have **different subjects** (`姐姐` and `弟弟`), `不但` sits BEFORE Subject 1, `而且` sits BEFORE Subject 2, and `也` sits AFTER Subject 2: `不但姐姐会弹钢琴，而且弟弟也会拉小提琴`. Tempting traps place `而且` after `弟弟` or place `也` before `弟弟`.",
        hints: [
          "Different subjects → 不但 + Subject 1…，而且 + Subject 2 + 也….",
          "Remember that adverbs like 也 always sit AFTER the subject (弟弟也, never *也弟弟*)!",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "A Year 9 essay reads: `*因为我家附近坐地铁非常方便，但是我很喜欢住在这里。*` Which single-word correction fixes the cross-wired connective?",
        options: [
          "Replace 但是 with 而且 to make a progressive-addition pair",
          "Replace 但是 with 所以 to complete the cause-and-effect pair",
          "Replace 因为 with 一边 to show two simultaneous actions",
          "Replace 但是 with 如果 to build a future conditional clause",
        ],
        answerIndex: 1,
        explanation:
          "Convenient MRT access is the **cause** and loving to live there is the **result**, so `因为` must pair with `所以` (`因为我家附近坐地铁非常方便，所以我很喜欢住在这里`). Cross-wiring `*因为…但是…*` confuses cause-and-effect with contrast.",
        hints: [
          "Look at the opening connective 因为 (because) and the logical link between the two clauses.",
          "Which 2-character connective is the magnetic partner of 因为?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "Inspect all four options carefully for **Traditional-character slips** (`時`, `間`, `為`, `過`, `兩`, `書`). Which sentence is 100% **Simplified Chinese**?",
        options: [
          "因為时间不够，所以我没买两本书。",
          "因为時間不够，所以我没买两本书。",
          "因为时间不够，所以我没买兩本書。",
          "因为时间不够，所以我没买两本书。",
        ],
        answerIndex: 3,
        explanation:
          "`因为时间不够，所以我没买两本书。` uses 100% Simplified characters (`为`, `时`, `间`, `两`, `书`). Students writing by hand or switching input keyboards sometimes accidentally mix in Traditional forms like `為`, `時間`, or `兩本書`, losing script consistency in IGCSE 0547.",
        hints: [
          "Check five target characters in every option: 为, 时, 间, 两, 书.",
          "Eliminate any sentence containing 為, 時, 間, 兩, or 書.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-routine-hobbies",
        question: "Read: `每天放学回到家，我先休息十五分钟，然后做作业做一个小时，最后跟家人一起吃晚饭。` What does the student do immediately AFTER resting for 15 minutes?",
        options: [
          "Eats dinner with their family",
          "Takes the school bus back home",
          "Does homework for one hour",
          "Plays badminton in the park",
        ],
        answerIndex: 2,
        explanation:
          "Following `先…，然后…，最后…`: step 1 is `先休息十五分钟` (rest for 15 minutes), and step 2 immediately after `然后` is `做作业做一个小时` (do homework for an hour). Notice the accurate habitual verb-copy duration (`做作业做一个小时`)! Students sometimes jump straight to `最后` (dinner) by mistake.",
        hints: [
          "Locate 然后 ('then / afterwards') right after 休息十五分钟.",
          "Read the exact verb-copy duration phrase after 然后.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-self-intro-family-pets",
        question: "Which sentence gives the strongest IGCSE Band-A upgrade of three choppy ideas: *'My home is not big. It is very comfortable. I love my home.'*?",
        options: [
          "虽然我家不大，但是非常舒服，所以我很爱我的家。",
          "虽然我家不大，所以非常舒服，但是我很爱我的家。",
          "因为我家不大，但是非常舒服，一边我很爱我的家。",
          "我家不大。我家舒服。我爱我家。",
        ],
        answerIndex: 0,
        explanation:
          "`虽然我家不大，但是非常舒服，所以我很爱我的家` weaves concession (`虽然…但是…`) smoothly into a justified conclusion (`所以…`) in a single cohesive sentence. Traps include keeping choppy 3-character sentences or cross-wiring `*虽然…所以…*` and `*因为…但是…*`.",
        hints: [
          "First link the contrast ('not big' vs 'very comfortable') with 虽然…但是….",
          "Then introduce the resulting feeling ('love my home') with 所以.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "stpvo-tenses-aspect",
        question: "Which sentence combines `因为…，所以…` AND flawless **STPVO + completed `了`** grammar across BOTH clauses?",
        options: [
          "因为昨天下午下了雨，所以我们打了羽毛球在体育馆里。",
          "因为昨天下午下雨，所以我们在体育馆里打了羽毛球。",
          "因为下雨昨天下午，所以我们没打了羽毛球在运动场。",
          "虽然昨天下午下雨，所以我们在体育馆里打了羽毛球。",
        ],
        answerIndex: 1,
        explanation:
          "`因为昨天下午下雨，所以我们在体育馆里打了羽毛球` maintains `因为…所以…` intact AND obeys STPVO in both clauses (`昨天下午` before `下雨`; `在体育馆里` before `打了羽毛球`). Traps include trailing `在体育馆里` after the object, writing `*没打了*`, or cross-wiring `*虽然…所以…*`.",
        hints: [
          "Check BOTH clauses for STPVO (Time and 在 + Place before the verb) AND intact 因为…所以….",
          "Eliminate *虽然…所以…*, *没打了*, and any sentence with 在体育馆里 at the end.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "Which purpose connective completes this IGCSE health-and-hobbies sentence: `___保持身体健康，我每天早上都去公园跑步。`",
        options: [
          "虽然 (suīrán — although)",
          "而且 (érqiě — moreover)",
          "为了 (wèile — in order to)",
          "不过 (búguò — however)",
        ],
        answerIndex: 2,
        explanation:
          "`为了` (wèile — 'in order to / for the purpose of') opens a goal clause (`为了保持身体健康` — in order to stay healthy) followed by the action taken (`我每天早上都去公园跑步`). A common trap is mistaking a future-oriented goal for a concession (`虽然`) or addition (`而且`).",
        hints: [
          "Notice the goal at the start: 保持身体健康 ('keep the body healthy').",
          "Which 2-character opener means 'in order to' (wèile)?",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question: "Which sentence misuses `一边…，一边…` because the two actions CANNOT realistically happen at the exact same moment, and therefore needs `先…，然后…` instead?",
        options: [
          "妈妈喜欢一边听轻音乐，一边在厨房做晚饭。",
          "弟弟经常一边看动画片，一边吃水果零食。",
          "哥哥复习的时候喜欢一边听中文播客，一边记笔记。",
          "我每天早上六点半一边起床，一边坐校车去学校。",
        ],
        answerIndex: 3,
        explanation:
          "You cannot get out of bed (`起床`) and ride the school bus (`坐校车去学校`) at the exact same moment — those are sequential steps requiring `先起床，然后坐校车去学校`! By contrast, listening to music while cooking, watching cartoons while eating fruit, and listening to podcasts while taking notes are true simultaneous actions.",
        hints: [
          "Test each pair of verbs in real life: can someone physically do BOTH actions at the same instant?",
          "Spot the two morning-routine steps that happen one AFTER the other.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "igcse-connectives-writing",
        question:
          "An IGCSE 0547 email prompt lists four bullets: *(1) describe your home, (2) describe your pet, (3) recount what you did last Sunday, (4) share your plan for next holiday.* Which grammar toolkit correctly matches Bullets (3) and (4)?",
        options: [
          "Bullet (3): 正在…呢 + 现在  |  Bullet (4): 以前…过 + 没",
          "Bullet (3): 上个星期天 + STPVO + 了  |  Bullet (4): 下个假期/明年 + 打算/想",
          "Bullet (3): 从来不 + 经常  |  Bullet (4): 昨天晚上 + 没…了",
          "Bullet (3): 明年 + 会  |  Bullet (4): 昨天 + Verb + 了",
        ],
        answerIndex: 1,
        explanation:
          "Bullet (3) ('last Sunday') requires the completed past frame (`上个星期天 + STPVO + Verb + 了`), and Bullet (4) ('next holiday') requires the future-plan frame (`下个假期/明年 + 打算 / 想`). Mixing up past and future cues is one of the fastest ways to lose IGCSE time-frame marks.",
        hints: [
          "Match Bullet (3) 'last Sunday' to a specific completed past action (了).",
          "Match Bullet (4) 'next holiday' to a future plan verb (打算 / 想).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        question:
          "Read: `我叫高明，今年十四岁，我家有五口人，还养了两条金鱼。平时我经常打网球，上个星期六我跟爸爸在公园打网球打了一个小时。虽然我以前没去过中国，但是明年暑假我打算去北京爬长城，如果时间够，我还想去上海看看！` Which statement about Gao Ming is **TRUE**?",
        options: [
          "He has never visited China yet, plans to climb the Great Wall next summer, and played tennis for an hour with his dad last Saturday",
          "He visited Beijing and Shanghai last summer, owns two cats, and plays football every weekday with his older brother",
          "He lives in a household of four people, has already climbed the Great Wall once, and dislikes playing tennis",
          "He played tennis for two hours last Sunday, keeps a dog and a horse, and does not plan to visit Shanghai",
        ],
        answerIndex: 0,
        explanation:
          "Verify every detail in the passage: `虽然我以前没去过中国` (never been to China yet), `明年暑假我打算去北京爬长城` (plans to climb the Great Wall next summer), and `上个星期六我跟爸爸在公园打网球打了一个小时` (played tennis for an hour with Dad last Saturday). Distractors invert `没去过` into 'visited' or swap pets (`两条金鱼`), family size (`五口人`), and duration (`一个小时`).",
        hints: [
          "Check three exact facts in the passage: 以前没去过中国, 明年暑假打算去北京爬长城, and 上个星期六…打了一个小时.",
          "Notice the pet is 两条金鱼 (two goldfish) and household size is 五口人 (five people).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "stpvo-tenses-aspect",
        question:
          "Proofread four classmate drafts about a younger sister buying comic books at a bookstore. Which sentence passes EVERY IGCSE accuracy check (age without `是`, `两` before classifiers, STPVO, and Subject before `就`)?",
        options: [
          "我妹妹今年是十二岁，昨天她在书店买了二本有趣的中文漫画。",
          "我妹妹今年十二岁，昨天她在书店买了两本有趣的中文漫画。",
          "我妹妹今年十二岁，昨天她买了两本有趣的中文漫画在书店。",
          "我妹妹今年十二岁，如果周末有空，就她去书店买两本中文漫画。",
        ],
        answerIndex: 1,
        explanation:
          "`我妹妹今年十二岁，昨天她在书店买了两本有趣的中文漫画` passes every IGCSE accuracy check: no `是` before `十二岁`, TSPVO order (`昨天她在书店买了…`), `两` before classifier `本` (`两本`), and quantified `Verb + 了`. Each distractor trips a classic exam error (`*是十二岁*` + `*二本*`, English place-at-end, or `*就她去*`).",
        hints: [
          "Audit every option against 4 rules: no 是 before age, 两 before 本, 在书店 BEFORE 买了, and Subject before 就.",
          "Spot the single sentence where every single rule holds simultaneously.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-routine-hobbies",
        question: "Which pair of sentences **BOTH** accurately express *'Yesterday evening I listened to Chinese podcasts for 30 minutes'*?",
        options: [
          "昨天晚上我听中文播客三十分钟。 / 昨天晚上我三十分钟听了中文播客。",
          "昨天晚上我听了中文播客三十分钟。 / 昨天晚上我听中文播客了三十分钟。",
          "昨天晚上我听中文播客听三十分钟了。 / 昨天晚上我中文播客听了三十分钟。",
          "昨天晚上我听中文播客听了三十分钟。 / 昨天晚上我听了三十分钟的中文播客。",
        ],
        answerIndex: 3,
        explanation:
          "Mandarin offers two exact gold-standard duration patterns with an object (`中文播客`): (1) verb-copy `听中文播客听了三十分钟` and (2) `Verb + 了 + Duration + 的 + Object` → `听了三十分钟的中文播客`. Students often mistakenly leave duration stuck directly behind the object without copying `听` or inserting `的`.",
        hints: [
          "Check Form 1: V + O + V + 了 + Duration (听中文播客听了三十分钟).",
          "Check Form 2: V + 了 + Duration + 的 + O (听了三十分钟的中文播客).",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        question:
          "Two Year 9 students answer the same 4-bullet IGCSE 0547 prompt. Draft A writes 130 characters in simple present tense covering Bullets 1–3 only. Draft B writes 110 characters covering all 4 bullets with Past (`了/过`), Present (`经常`), Future (`打算`), and three paired connectives in 100% Simplified Chinese. Why does Draft B earn a far higher grade?",
        options: [
          "Draft B completes every prompt bullet, spans all 3 time frames, and proves Band-A structural complexity",
          "Draft B avoids exceeding 120 characters, whereas IGCSE automatically fails any text over 125 characters",
          "Draft A loses marks solely because simple present tense is never allowed in Mandarin writing",
          "Draft B earns extra bonus marks simply by repeating the subject 我 at the start of every clause",
        ],
        answerIndex: 0,
        explanation:
          "In Cambridge IGCSE 0547, task completion requires addressing **every single bullet point** (missing Bullet 4 caps Draft A's Content mark regardless of extra length), and top Language marks reward controlling **Past, Present, and Future** frames plus **paired connectives** in consistent Simplified Chinese. Writing longer text on fewer bullets never compensates for a skipped bullet.",
        hints: [
          "Review the 5-Point IGCSE 0547 Writing Checklist from the guide.",
          "Compare bullet completion, time-frame range, and grammatical complexity between Draft A and Draft B.",
        ],
      },
      {
        id: "igcse-bridge-grammar-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "igcse-connectives-writing",
        question:
          "Choose the **ONLY** Band-A synthesis sentence that combines (1) shared-subject `不但…，而且…`, (2) exact hobby verb + verb-copy duration, and (3) accurate habitual negation.",
        options: [
          "不但姐姐每天认真复习功课，而且晚上拉小提琴四十五分钟，从来没浪费时间。",
          "姐姐不但每天认真复习功课，而且晚上弹小提琴弹四十五分钟，从来不浪费时间。",
          "姐姐不但每天认真复习功课，而且晚上拉小提琴拉四十五分钟，从来不浪费时间。",
          "姐姐不但每天认真复习功课，所以晚上拉小提琴拉四十五分钟，从来不浪费时间。",
        ],
        answerIndex: 2,
        explanation:
          "`姐姐不但每天认真复习功课，而且晚上拉小提琴拉四十五分钟，从来不浪费时间` executes every Band-A grammar law seamlessly: shared subject `姐姐` before `不但`, exact partner `而且`, bowed-string verb `拉` copied for habitual duration (`拉小提琴拉四十五分钟`), and habitual `从来不`. Traps include putting `不但` before a shared subject + dropping verb-copy, using `弹` for violin, or cross-wiring `不但…所以…`.",
        hints: [
          "Check four precision rules: shared subject 姐姐 BEFORE 不但, partner 而且 (never 所以), exact violin verb 拉 with verb-copy (拉小提琴拉四十五分钟), and habitual 从来不.",
          "Eliminate each distractor by spotting its single grammar break.",
        ],
      },
    ],
  },
];

import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  {
    id: "neighbourhood-m1",
    title: "Neighbourhood & Directions — MCQ Paper 1 (Local Facilities & Distance)",
    questions: [
      {
        id: "neighbourhood-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "local-facilities",
        question: "What does **邮局 (yóujú)** mean in English?",
        options: [
          "post office",
          "supermarket",
          "sports centre",
          "police station",
        ],
        answerIndex: 0,
        hints: [
          "You go here to send letters (寄信) or parcels (寄包裹).",
          "Supermarket is 超市 (chāoshì); police station is 警察局.",
        ],
        explanation:
          "**邮局 (yóujú)** means post office (e.g. 去邮局寄信). Supermarket is **超市 (chāoshì)** and sports centre is **体育中心 (tǐyù zhōngxīn)**.",
      },
      {
        id: "neighbourhood-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "local-facilities",
        question: "What is the correct tone-marked Pinyin for **银行 (bank)**?",
        options: [
          "yínxíng",
          "yínháng",
          "yīnhǎng",
          "yǐnháng",
        ],
        answerIndex: 1,
        hints: [
          "Watch the polyphone 行: it is NOT read xíng here!",
          "Both syllables carry 2nd tone (rising tone).",
        ],
        explanation:
          "**银行 (yínháng)** means bank — the character **行** is pronounced **háng** (2nd tone) in bank/industry words, never *xíng*.",
      },
      {
        id: "neighbourhood-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "local-facilities",
        question: "Which facility is **体育中心 (tǐyù zhōngxīn)**?",
        options: [
          "shopping mall",
          "public library",
          "sports centre",
          "subway station",
        ],
        answerIndex: 2,
        hints: [
          "体育 (tǐyù) is the same word used for PE / sports at school.",
          "Shopping mall is 购物中心 (gòuwù zhōngxīn).",
        ],
        explanation:
          "**体育中心 (tǐyù zhōngxīn)** means sports centre (体育 = sports/PE + 中心 = centre). Shopping mall is **购物中心 (gòuwù zhōngxīn)**.",
      },
      {
        id: "neighbourhood-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "Choose the grammatically correct sentence for **'Near my home there is a supermarket and a library.'**",
        options: [
          "我家附近在一家超市和一个图书馆。",
          "附近我家有一家超市和一个图书馆。",
          "我家附近是在一家超市和一个图书馆。",
          "我家附近有一家超市和一个图书馆。",
        ],
        answerIndex: 3,
        hints: [
          "附近 (nearby) behaves like a position word and goes AFTER 我家.",
          "Use 有 (not 在) as the verb in a Place + 有 + Object existence sentence!",
        ],
        explanation:
          "**我家附近有一家超市和一个图书馆。** (Wǒ jiā fùjìn yǒu yì jiā chāoshì hé yí gè túshūguǎn.) places **附近** after **我家** and uses **有** (not 在) as the existence verb.",
      },
      {
        id: "neighbourhood-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "Which place would you visit to **看电影 (kàn diànyǐng — watch a film)**?",
        options: [
          "电影院 (diànyǐngyuàn)",
          "博物馆 (bówùguǎn)",
          "医院 (yīyuàn)",
          "餐厅 (cāntīng)",
        ],
        answerIndex: 0,
        hints: [
          "Look for the place name containing 电影 (film/movie).",
          "医院 is hospital and 博物馆 is museum.",
        ],
        explanation:
          "**电影院 (diànyǐngyuàn)** is the cinema (movie theatre). **医院 (yīyuàn)** is a hospital and **博物馆 (bówùguǎn)** is a museum.",
      },
      {
        id: "neighbourhood-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "Which classifier is most natural for shops, banks, hospitals, and restaurants (**一___超市 / 银行 / 餐厅**)?",
        options: [
          "间 (jiān)",
          "家 (jiā)",
          "把 (bǎ)",
          "台 (tái)",
        ],
        answerIndex: 1,
        hints: [
          "This character also means 'home/family', and doubles as the classifier for businesses.",
          "间 counts rooms inside a house; 把 and 台 are for furniture/appliances.",
        ],
        explanation:
          "**家 (jiā)** is the standard classifier for businesses and institutions: **一家超市**, **一家银行**, **一家餐厅**, **一家医院**.",
      },
      {
        id: "neighbourhood-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "local-facilities",
        question: "What does **公共汽车站 (gōnggòng qìchēzhàn)** mean?",
        options: [
          "MRT station",
          "airport terminal",
          "bus stop",
          "car park",
        ],
        answerIndex: 2,
        hints: [
          "公共汽车 (gōnggòng qìchē) means public bus; 站 (zhàn) means station/stop.",
          "MRT/subway station is 地铁站 (dìtiězhàn).",
        ],
        explanation:
          "**公共汽车站 (gōnggòng qìchēzhàn)** means bus stop. MRT/subway station is **地铁站 (dìtiězhàn)**.",
      },
      {
        id: "neighbourhood-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Choose the grammatically correct sentence for **'My home is very close to school.'**",
        options: [
          "我家跟学校很近。",
          "我家离开学校很近。",
          "我家是离学校很近。",
          "我家离学校很近。",
        ],
        answerIndex: 3,
        hints: [
          "Mandarin uses the dedicated distance preposition 离 (lí) between the two places.",
          "Never insert 是 before 很近 or 很远!",
        ],
        explanation:
          "**我家离学校很近。** (Wǒ jiā lí xuéxiào hěn jìn.) follows **`A 离 B + 很近`** without **是**. Using 跟, 离开, or adding 是 is incorrect.",
      },
      {
        id: "neighbourhood-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "How do you ask **'How far is the MRT station from your home?'**",
        options: [
          "地铁站离你家有多远？",
          "地铁站跟你家几远？",
          "地铁站到你家多少远？",
          "地铁站是在你家多远？",
        ],
        answerIndex: 0,
        hints: [
          "Use the distance preposition 离 (lí) + 有多远 (how far).",
          "Never use 几远 or 多少远 for distance!",
        ],
        explanation:
          "**地铁站离你家有多远？** (Dìtiězhàn lí nǐ jiā yǒu duō yuǎn?) uses **`A 离 B 有多远？`** cleanly.",
      },
      {
        id: "neighbourhood-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Which verb correctly completes **我每天___自行车去公园** ('I ride a bicycle to the park every day')?",
        options: [
          "坐 (zuò)",
          "骑 (qí)",
          "开 (kāi)",
          "走 (zǒu)",
        ],
        answerIndex: 1,
        hints: [
          "Look for the verb containing the horse radical 马 (used for things you straddle).",
          "坐 is for sitting inside a bus/MRT/taxi; 开 is for driving a car.",
        ],
        explanation:
          "**骑 (qí)** is used for bicycles, motorbikes, and horses: **骑自行车 (qí zìxíngchē)**. Never say *坐自行车*!",
      },
      {
        id: "neighbourhood-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Choose the natural Mandarin sentence for **'From my home to school by MRT takes 20 minutes.'**",
        options: [
          "离我家到学校坐地铁二十分钟。",
          "我家到从学校坐地铁二十分钟。",
          "从我家到学校坐地铁要二十分钟。",
          "从我家离学校骑地铁要二十分钟。",
        ],
        answerIndex: 2,
        hints: [
          "Use the paired frame 从 A 到 B (from A to B).",
          "Check the transport verb for MRT: 坐地铁 (not 骑地铁).",
        ],
        explanation:
          "**从我家到学校坐地铁要二十分钟。** (Cóng wǒ jiā dào xuéxiào zuò dìtiě yào èrshí fēnzhōng.) correctly combines **从…到…** with **坐地铁** and duration.",
      },
      {
        id: "neighbourhood-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "What does **走路十分钟 (zǒulù shí fēnzhōng)** mean?",
        options: [
          "a 10-minute bus ride",
          "a 10-minute bike ride",
          "10 kilometres away",
          "a 10-minute walk",
        ],
        answerIndex: 3,
        hints: [
          "走路 (zǒulù) literally means 'walk the road'.",
          "十分钟 = 10 minutes.",
        ],
        explanation:
          "**走路十分钟 (zǒulù shí fēnzhōng)** means a 10-minute walk (going on foot for 10 minutes).",
      },
      {
        id: "neighbourhood-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Read: **图书馆离我家很近，走路只要五分钟。** Why does the speaker include **只 (zhǐ)**?",
        options: [
          "To emphasise that 5 minutes is quick and convenient ('only 5 minutes').",
          "To complain that 5 minutes is too tiring and far away.",
          "To say the library is closed every five minutes.",
          "To explain that only buses are allowed on that street.",
        ],
        answerIndex: 0,
        hints: [
          "只 (zhǐ) means 'only / just' — here 只要五分钟 ('takes only 5 minutes').",
          "Match that tone with 很近 (very close).",
        ],
        explanation:
          "**只要五分钟 (zhǐ yào wǔ fēnzhōng)** means 'takes only 5 minutes', highlighting how close (**很近**) and convenient the library is.",
      },
      {
        id: "neighbourhood-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "Which building suffix completes the Mandarin words for cultural halls like **library (túshū___)** and **museum (bówù___)**?",
        options: [
          "站 (zhàn — transport stop)",
          "馆 (guǎn — cultural hall)",
          "院 (yuàn — institution)",
          "局 (jú — office/bureau)",
        ],
        answerIndex: 1,
        hints: [
          "Look at the final character shared by both 图书馆 and 博物馆.",
          "站 is for stops (地铁站) and 院 is for 医院/电影院.",
        ],
        explanation:
          "Both **图书馆 (túshūguǎn)** and **博物馆 (bówùguǎn)** share the suffix **馆 (guǎn)**, used for cultural halls and service venues.",
      },
      {
        id: "neighbourhood-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distance-li-transport",
        question: "Read: **公园离我家大概两公里，走路要二十五分钟，但是骑自行车只要十分钟。** Which statement is true?",
        options: [
          "The park is 25 km from the speaker's home.",
          "Walking to the park is faster than cycling there.",
          "Cycling to the park saves 15 minutes compared with walking.",
          "The speaker takes the MRT for 10 minutes to reach the park.",
        ],
        answerIndex: 2,
        hints: [
          "Extract the two durations: 走路 (walking) = 25 minutes; 骑自行车 (cycling) = 10 minutes.",
          "Compute the difference: 25 − 10 = 15 minutes!",
        ],
        explanation:
          "Walking (**走路**) takes **25 minutes (二十五分钟)** while cycling (**骑自行车**) takes **10 minutes (十分钟)**, so cycling saves **15 minutes** over the 2 km (**两公里**) trip.",
      },
      {
        id: "neighbourhood-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "local-facilities",
        question: "Which neighbourhood facility matches the activities **取钱 (qǔ qián — withdraw cash)** and **换钱 (huàn qián — exchange money)**?",
        options: [
          "邮局 (yóujú)",
          "超市 (chāoshì)",
          "医院 (yīyuàn)",
          "银行 (yínháng)",
        ],
        answerIndex: 3,
        hints: [
          "Think about which building handles money rather than parcels or groceries.",
          "Remember its second syllable is pronounced háng, never xíng.",
        ],
        explanation:
          "**银行 (yínháng — bank)** is where you **取钱** (withdraw cash) and **换钱** (exchange money). A common trap is picking **邮局 (yóujú — post office)**, which is for **寄信 / 寄包裹** (sending letters or parcels).",
      },
      {
        id: "neighbourhood-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "Which pair of neighbourhood buildings shares the Mandarin suffix **院 (yuàn — large institution/courtyard)**?",
        options: [
          "图书馆 (library) and 博物馆 (museum)",
          "医院 (hospital) and 电影院 (cinema)",
          "地铁站 (MRT station) and 公共汽车站 (bus stop)",
          "购物中心 (mall) and 体育中心 (sports centre)",
        ],
        answerIndex: 1,
        hints: [
          "Look at the final character of each pair of building names.",
          "Remember the four suffixes: 站 (stop), 院 (institution), 馆 (hall), 中心 (centre).",
        ],
        explanation:
          "**医院 (yīyuàn)** and **电影院 (diànyǐngyuàn)** both end in **院 (yuàn)** for large institutions. Students often confuse **院** with **馆 (guǎn)**, which is used for cultural halls like **图书馆** and **博物馆**.",
      },
      {
        id: "neighbourhood-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Choose the accurate Mandarin sentence for **'The MRT station is only 500 metres from my home.'**",
        options: [
          "地铁站离我家只有五百米。",
          "地铁站离开我家只有五百米。",
          "地铁站跟我家是五百米。",
          "从地铁站我家离五百米。",
        ],
        answerIndex: 0,
        hints: [
          "Use the distance template A + 离 + B + exact distance (no 是!).",
          "Include 只有 (zhǐ yǒu — only has) right before 五百米.",
        ],
        explanation:
          "**地铁站离我家只有五百米。** (Dìtiězhàn lí wǒ jiā zhǐ yǒu wǔbǎi mǐ.) follows **`A 离 B + 只有 + exact distance`**. A classic exam trap is translating 'from' with **离开** or **跟** or inserting **是** instead of **离**.",
      },
      {
        id: "neighbourhood-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Choose the correct transport verb to complete **每天早上爸爸___车送我去学校** ('Every morning Dad drives a car to take me to school').",
        options: [
          "坐 (zuò)",
          "骑 (qí)",
          "走 (zǒu)",
          "开 (kāi)",
        ],
        answerIndex: 3,
        hints: [
          "Dad is steering and operating the car himself, not sitting in the back as a passenger.",
          "Distinguish passenger riding (坐), straddling a bike (骑), and operating a car.",
        ],
        explanation:
          "**开 (kāi)** is used when you drive/operate a car yourself (**开车 kāichē** — **爸爸开车送我上学**). Students often overgeneralise **坐 (zuò)**, which only describes sitting inside a vehicle as a passenger.",
      },
      {
        id: "neighbourhood-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distance-li-transport",
        question: "Read: **学校对面有一个体育中心，图书馆在公园的旁边，超市离我家大概三公里，坐出租车只要十分钟。** Which detail is stated in the passage?",
        options: [
          "The library stands directly opposite the school gate.",
          "The supermarket is three hundred metres away on foot.",
          "Taking a taxi from home to the supermarket takes only ten minutes.",
          "The sports centre is inside the shopping mall beside the park.",
        ],
        answerIndex: 2,
        hints: [
          "Match each building with its exact spatial or transport phrase in the sentence.",
          "Decode 出租车 (chūzūchē) and 三公里 (sān gōnglǐ) carefully.",
        ],
        explanation:
          "**超市离我家大概三公里，坐出租车只要十分钟** states that the supermarket is about 3 km away and **坐出租车** (taking a taxi) takes only 10 minutes. Watch out for misreading **三公里** (3 km) as 300 metres or swapping **体育中心** (opposite school) with **图书馆** (next to the park).",
      },
    ],
  },
  {
    id: "neighbourhood-m2",
    title: "Neighbourhood & Directions — MCQ Paper 2 (Asking & Giving Directions)",
    questions: [
      {
        id: "neighbourhood-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-directions",
        question: "How do you politely ask **'Excuse me, how do I get to the subway station?'**",
        options: [
          "你好，地铁站多远走？",
          "谢谢，地铁站去哪里？",
          "请问，地铁站是什么？",
          "请问，地铁站怎么走？",
        ],
        answerIndex: 3,
        hints: [
          "Open politely with 请问 (qǐngwèn).",
          "Use 怎么走 (zěnme zǒu — how to go/get there) at the end.",
        ],
        explanation:
          "**请问，地铁站怎么走？** (Qǐngwèn, dìtiězhàn zěnme zǒu?) is the standard polite way to ask how to get to the MRT station.",
      },
      {
        id: "neighbourhood-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-directions",
        question: "What does **一直往前走 (yìzhí wǎng qián zǒu)** mean?",
        options: [
          "go straight ahead",
          "turn right quickly",
          "cross the bridge",
          "take the next bus",
        ],
        answerIndex: 0,
        hints: [
          "一直 (yìzhí) = straight/continuously; 往前 = forward; 走 = walk.",
          "Turning right is 往右拐 (wǎng yòu guǎi).",
        ],
        explanation:
          "**一直往前走 (yìzhí wǎng qián zǒu)** means go straight ahead (continuously walk forward).",
      },
      {
        id: "neighbourhood-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Choose the correct Mandarin phrase for **'turn left'**.",
        options: [
          "拐往左 (guǎi wǎng zuǒ)",
          "往左拐 (wǎng zuǒ guǎi)",
          "往右拐 (wǎng yòu guǎi)",
          "走左拐 (zǒu zuǒ guǎi)",
        ],
        answerIndex: 1,
        hints: [
          "In Mandarin, 往 + Direction ALWAYS goes BEFORE the verb 拐 (turn).",
          "Check 左 (left) vs 右 (right).",
        ],
        explanation:
          "**往左拐 (wǎng zuǒ guǎi)** places **往左** ('towards left') BEFORE the verb **拐** ('turn'). **往右拐** means turn right.",
      },
      {
        id: "neighbourhood-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Choose the correct word order for **'turn right at the first intersection'**.",
        options: [
          "往右拐在第一个路口。",
          "第一个路口在往右拐。",
          "在第一个路口往右拐。",
          "在路口第一个拐往右。",
        ],
        answerIndex: 2,
        hints: [
          "Remember P-D-V order: Place → Direction → Verb.",
          "Put 在第一个路口 FIRST, then 往右, then 拐!",
        ],
        explanation:
          "**在第一个路口往右拐。** (Zài dì-yī gè lùkǒu wǎng yòu guǎi.) follows Mandarin Place → Direction → Verb order cleanly.",
      },
      {
        id: "neighbourhood-m2-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-directions",
        question: "What does **过马路 (guò mǎlù)** mean?",
        options: [
          "wait at traffic lights",
          "exit the MRT station",
          "walk down the lane",
          "cross the road",
        ],
        answerIndex: 3,
        hints: [
          "过 (guò) = cross/pass; 马路 (mǎlù) = road/street.",
          "Traffic lights are 红绿灯 (hónglǜdēng).",
        ],
        explanation:
          "**过马路 (guò mǎlù)** means to cross the road (过 = cross + 马路 = road).",
      },
      {
        id: "neighbourhood-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "What does **银行就在你的右边** tell you?",
        options: [
          "The bank is right on your right-hand side.",
          "The bank is far behind the traffic lights.",
          "The bank is directly to your left-hand side.",
          "The bank is closed until tomorrow morning.",
        ],
        answerIndex: 0,
        hints: [
          "就在 (jiù zài) = is right at; 你的右边 = your right side.",
          "银行 (yínháng) = bank.",
        ],
        explanation:
          "**银行就在你的右边** (Yínháng jiù zài nǐ de yòubiān) tells you the bank is **right on your right-hand side**.",
      },
      {
        id: "neighbourhood-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "What is a **红绿灯 (hónglǜdēng)**?",
        options: [
          "a pedestrian bridge",
          "traffic lights",
          "a zebra crossing",
          "a street map",
        ],
        answerIndex: 1,
        hints: [
          "Break it into three roots: 红 (red) + 绿 (green) + 灯 (light).",
          "Pedestrian bridge is 天桥; zebra crossing is 斑马线.",
        ],
        explanation:
          "**红绿灯 (hónglǜdēng)** literally means 'red-green light' — **traffic lights** (e.g. 在第二个红绿灯往左拐).",
      },
      {
        id: "neighbourhood-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Why is a four-way crossroads called **十字路口 (shízì lùkǒu)**?",
        options: [
          "It always has ten different traffic lights.",
          "Only ten cars may cross at one time.",
          "The character 十 looks like a '+' cross.",
          "It takes ten minutes to walk across it.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the visual shape of the Chinese character 十 (shí).",
          "字 (zì) means 'character' — literally '十-character junction'.",
        ],
        explanation:
          "**十字路口 (shízì lùkǒu)** literally means '十-character junction' because **十** looks exactly like a **+** crossroads!",
      },
      {
        id: "neighbourhood-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Read: **从地铁站A出口出来，一直往前走，过马路以后，购物中心就在超市的对面。** Where is the shopping mall?",
        options: [
          "inside MRT Exit A",
          "behind the park entrance",
          "next to the hospital gate",
          "opposite the supermarket",
        ],
        answerIndex: 3,
        hints: [
          "Look at the final phrase: 购物中心就在超市的对面。",
          "对面 (duìmiàn) means opposite / across from.",
        ],
        explanation:
          "**购物中心就在超市的对面** (Gòuwù zhōngxīn jiù zài chāoshì de duìmiàn) states that the shopping mall is **opposite the supermarket**.",
      },
      {
        id: "neighbourhood-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "What does **迷路 (mílù)** mean in **我第一次来这里，有点儿迷路了**?",
        options: [
          "to get lost",
          "to cross the street",
          "to catch a bus",
          "to read a map",
        ],
        answerIndex: 0,
        hints: [
          "路 (lù) = road/way; 迷 (mí) = confused/lost.",
          "Context: 'It's my first time here, I've slightly ___.'",
        ],
        explanation:
          "**迷路 (mílù)** means to get lost (**有点儿迷路了** = got a little lost).",
      },
      {
        id: "neighbourhood-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "You are facing **North (北)**. If someone tells you **往右拐 (wǎng yòu guǎi)**, which compass direction are you now facing?",
        options: [
          "West (西)",
          "East (东)",
          "South (南)",
          "North (北)",
        ],
        answerIndex: 1,
        hints: [
          "Stand facing North on a compass: North is up, South is down, West is left, East is right.",
          "往右拐 means turn right (90° clockwise).",
        ],
        explanation:
          "Facing North (**北**), turning right (**往右拐 wǎng yòu guǎi**) turns you 90° clockwise to face **East (东 dōng)**.",
      },
      {
        id: "neighbourhood-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Which sentence uses **先…，然后…，再…** naturally to give directions?",
        options: [
          "再一直往前走，先过马路，然后往左拐。",
          "然后过马路，再一直往前走，先往左拐。",
          "先一直往前走，然后过马路，再往左拐。",
          "先往左拐，再一直往前走，最后先过马路。",
        ],
        answerIndex: 2,
        hints: [
          "Check the chronological order of Chinese sequence markers: 先 (first) → 然后 (then) → 再 (next/then).",
          "Only one option begins with 先 and follows with 然后 then 再.",
        ],
        explanation:
          "**先一直往前走，然后过马路，再往左拐。** (Xiān yìzhí wǎng qián zǒu, ránhòu guò mǎlù, zài wǎng zuǒ guǎi.) sequences **先 → 然后 → 再** cleanly.",
      },
      {
        id: "neighbourhood-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-directions",
        question: "Follow the route starting facing North: **一直往前走到第二个路口，往左拐，再走一百米，在第一个路口往左拐。** Which direction are you facing now?",
        options: [
          "North (北)",
          "East (东)",
          "West (西)",
          "South (南)",
        ],
        answerIndex: 3,
        hints: [
          "Track each turn step by step from North: First 往左拐 (turn left) → facing West.",
          "Second 往左拐 (turn left again from West) → 180° total turn from North!",
        ],
        explanation:
          "Starting North (**北**), the first **往左拐** faces West (**西**), and the second **往左拐** faces **South (南 nán)**.",
      },
      {
        id: "neighbourhood-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Which phrase is the most polite response after a stranger says **谢谢你帮我指路！**?",
        options: [
          "不客气！(Bú kèqi!)",
          "请问！(Qǐngwèn!)",
          "对不起！(Duìbuqǐ!)",
          "迷路了！(Mílù le!)",
        ],
        answerIndex: 0,
        hints: [
          "谢谢你 means 'Thank you' — choose the standard Mandarin reply meaning 'You're welcome!'.",
          "请问 = Excuse me; 对不起 = Sorry.",
        ],
        explanation:
          "**不客气！(Bú kèqi!)** means 'You're welcome!' and is the natural reply to **谢谢你**.",
      },
      {
        id: "neighbourhood-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-directions",
        question: "Read: **去体育中心不用坐车，你从学校大门出来，往右拐，一直往前走五分钟，过了红绿灯就到了，就在公园旁边。** Which instruction is NOT part of the route?",
        options: [
          "Exit the school main gate and turn right.",
          "Take the MRT for two stops to the park.",
          "Walk straight ahead for five minutes.",
          "Pass the traffic lights to find it next to the park.",
        ],
        answerIndex: 1,
        hints: [
          "Notice the opening words: 不用坐车 ('no need to take transport/ride a vehicle').",
          "Check which option claims you must take the MRT.",
        ],
        explanation:
          "The directions explicitly start with **不用坐车** (no need to take transport) and tell you to walk (**一直往前走五分钟**), so taking the MRT is NOT part of the route.",
      },
      {
        id: "neighbourhood-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-directions",
        question: "How do you politely ask a passer-by **'Excuse me, is there a post office near here?'**",
        options: [
          "请问，邮局离这里几远？",
          "对不起，邮局是这儿附近吗？",
          "请问，这儿附近有邮局吗？",
          "不客气，附近这儿在邮局吗？",
        ],
        answerIndex: 2,
        hints: [
          "Open politely with 请问, then put 附近 AFTER 这儿.",
          "Use the existence verb 有 (is there…) and end with 吗.",
        ],
        explanation:
          "**请问，这儿附近有邮局吗？** (Qǐngwèn, zhèr fùjìn yǒu yóujú ma?) combines the polite opener **请问**, **`这儿附近`** (never *附近这儿*), and **有…吗**. Students often trap themselves by using **是** instead of **有** or opening with **不客气** ('You're welcome').",
      },
      {
        id: "neighbourhood-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Which Mandarin phrase means **'turn right'** and is an accepted synonym of **往右拐 (wǎng yòu guǎi)**?",
        options: [
          "往右转 (wǎng yòu zhuǎn)",
          "右往拐 (yòu wǎng guǎi)",
          "往左转 (wǎng zuǒ zhuǎn)",
          "转往右 (zhuǎn wǎng yòu)",
        ],
        answerIndex: 0,
        hints: [
          "Both 拐 (guǎi) and 转 (zhuǎn) mean 'turn'.",
          "Keep 往 + 右 strictly BEFORE the turn verb!",
        ],
        explanation:
          "**往右转 (wǎng yòu zhuǎn)** means 'turn right', placing **往右** before the turn verb **转**. Common traps are choosing **往左转** (turn LEFT) or putting the verb **转** before **往右** under English word order.",
      },
      {
        id: "neighbourhood-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Look at the shape of the character **丁 (dīng)**. Just as **十字路口** is a four-way crossroads, what kind of junction is a **丁字路口 (dīngzì lùkǒu)**?",
        options: [
          "A multi-lane roundabout with pedestrian bridges",
          "A highway tunnel beside an underground car park",
          "A zebra crossing directly outside an MRT exit",
          "A T-junction where one road meets another",
        ],
        answerIndex: 3,
        hints: [
          "Compare the visual shape of 十 ('+') with the visual shape of 丁 ('T').",
          "路口 (lùkǒu) always refers to a road intersection or junction.",
        ],
        explanation:
          "Because the character **丁** looks like the letter **T**, **丁字路口 (dīngzì lùkǒu)** literally means a **T-junction**. Learners who forget the pictographic clue in **十字路口** ('+') often guess unrelated road features like a roundabout or zebra crossing.",
      },
      {
        id: "neighbourhood-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "In Beijing's grid-shaped streets, locals often give compass directions such as **往北走** or **往东拐**. What does **往东拐 (wǎng dōng guǎi)** instruct you to do?",
        options: [
          "walk straight towards the north",
          "turn towards the west",
          "turn towards the east",
          "cross towards the south",
        ],
        answerIndex: 2,
        hints: [
          "Break down the three parts: 往 (towards) + 东 (compass direction) + 拐 (turn).",
          "Remember the four compass points: 东 (east), 南 (south), 西 (west), 北 (north).",
        ],
        explanation:
          "**往东拐 (wǎng dōng guǎi)** means **turn towards the east** (**东** = east, **拐** = turn). A frequent student trap is mixing up **东 (east)** and **西 (west)** or reading **拐** (turn) as **走** (walk straight).",
      },
      {
        id: "neighbourhood-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-directions",
        question: "You leave the library facing **South (南)**. Follow these steps: **先一直往前走，在第一个红绿灯往左拐，再一直走两分钟，在第二个路口往右拐。** Which compass direction are you facing at the end?",
        options: [
          "North (北)",
          "South (南)",
          "East (东)",
          "West (西)",
        ],
        answerIndex: 1,
        hints: [
          "Imagine standing facing South (down on a map): your left hand points East, and your right hand points West.",
          "Track both 90° turns: one left turn (往左拐) followed by one right turn (往右拐)!",
        ],
        explanation:
          "Starting facing **South (南)**, turning left (**往左拐**) faces **East (东)**, and then turning right (**往右拐**) turns you 90° clockwise back to **South (南)**. Students often mistakenly pick **North** by treating two turns as a 180° reversal instead of noticing that left and right cancel out.",
      },
    ],
  },
  {
    id: "neighbourhood-m3",
    title: "Neighbourhood & Directions — MCQ Paper 3 (City vs Suburbs & Opinions)",
    questions: [
      {
        id: "neighbourhood-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-neighbourhoods",
        question: "What do **市中心 (shìzhōngxīn)** and **郊区 (jiāoqū)** mean?",
        options: [
          "park / playground",
          "north side / south side",
          "city centre / suburbs",
          "bus stop / train station",
        ],
        answerIndex: 2,
        hints: [
          "市 = city + 中心 = centre.",
          "郊区 refers to the quieter residential outskirts outside downtown.",
        ],
        explanation:
          "**市中心 (shìzhōngxīn)** means city centre (downtown) and **郊区 (jiāoqū)** means suburbs.",
      },
      {
        id: "neighbourhood-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-neighbourhoods",
        question: "Which adjective means **convenient**?",
        options: [
          "安静 (ānjìng)",
          "热闹 (rènào)",
          "新鲜 (xīnxiān)",
          "方便 (fāngbiàn)",
        ],
        answerIndex: 3,
        hints: [
          "Used constantly with transport: 交通非常___ (Transport is very convenient).",
          "安静 = quiet; 热闹 = lively; 新鲜 = fresh.",
        ],
        explanation:
          "**方便 (fāngbiàn)** means convenient (e.g. 住在地铁站附近非常方便). **安静** is quiet and **热闹** is lively.",
      },
      {
        id: "neighbourhood-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "How does **热闹 (rènào)** differ in tone from **吵 (chǎo)**?",
        options: [
          "热闹 is usually positive ('lively/bustling'), while 吵 is negative ('noisy').",
          "热闹 means completely silent, while 吵 means clean and spacious.",
          "热闹 only describes rural parks, while 吵 only describes libraries.",
          "热闹 is a verb meaning 'to walk', while 吵 means 'to drive fast'.",
        ],
        answerIndex: 0,
        hints: [
          "Think about describing a vibrant weekend night market vs roaring traffic outside your bedroom window.",
          "热闹 has a warm, festive connotation; 吵 is an annoyance.",
        ],
        explanation:
          "**热闹 (rènào)** has a positive nuance ('lively, vibrant, bustling'), whereas **吵 (chǎo)** is negative ('unpleasantly noisy').",
      },
      {
        id: "neighbourhood-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Choose the grammatically correct sentence for **'The suburbs are not as lively as the city centre, but they are quieter.'**",
        options: [
          "郊区比市中心不热闹，但是很更安静。",
          "郊区没有市中心热闹，但是更安静。",
          "郊区没有市中心比热闹，所以安静。",
          "市中心没有郊区热闹，但是更吵。",
        ],
        answerIndex: 1,
        hints: [
          "Use A 没有 B + Adj for 'not as … as' (NEVER *比…不Adj*!).",
          "Place 更 directly before 安静 without 很.",
        ],
        explanation:
          "**郊区没有市中心热闹，但是更安静。** (Jiāoqū méiyǒu shìzhōngxīn rènào, dànshì gèng ānjìng.) uses **没有** and **更安静** cleanly.",
      },
      {
        id: "neighbourhood-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "What does **环境很好 (huánjìng hěn hǎo)** mean?",
        options: [
          "The bus ticket is very cheap today.",
          "The school homework is quite easy.",
          "The local environment is very good.",
          "The weather is cold and very windy.",
        ],
        answerIndex: 2,
        hints: [
          "环境 (huánjìng) refers to the physical surroundings, greenery, and cleanliness of an area.",
          "Often paired with 空气新鲜 (fresh air) and 安静 (quiet).",
        ],
        explanation:
          "**环境很好 (huánjìng hěn hǎo)** means the environment / surroundings are very good — a core Year 9 & IGCSE phrase for describing neighbourhoods.",
      },
      {
        id: "neighbourhood-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Which sentence correctly compares city transport and suburban transport using **比**?",
        options: [
          "市中心的交通比郊区很方便。",
          "市中心的交通比郊区非常方便。",
          "市中心的交通方便比郊区得多。",
          "市中心的交通比郊区方便得多。",
        ],
        answerIndex: 3,
        hints: [
          "Follow A + 比 + B + Adjective + 得多 (much more).",
          "Eliminate any sentence containing 很 or 非常 right after 比!",
        ],
        explanation:
          "**市中心的交通比郊区方便得多。** (Shìzhōngxīn de jiāotōng bǐ jiāoqū fāngbiàn de duō.) puts **得多** after **方便** with zero forbidden **很/非常**.",
      },
      {
        id: "neighbourhood-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "What does **堵车 (dǔchē)** mean in **早上八点市中心常常堵车，所以坐地铁更快**?",
        options: [
          "traffic jam",
          "buy a new car",
          "park the car",
          "ride a bicycle",
        ],
        answerIndex: 0,
        hints: [
          "Look at the context: at 8 a.m. in the city centre, taking the MRT is faster because roads have ___.",
          "堵 (dǔ) means blocked/jammed + 车 (chē) = cars.",
        ],
        explanation:
          "**堵车 (dǔchē)** means traffic jam (literally 'blocked cars'), which explains why **坐地铁更快** (taking the MRT is faster).",
      },
      {
        id: "neighbourhood-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Choose the connective pair that fits: **我住的社区___交通很方便，___环境非常安静。**",
        options: [
          "虽然……但是……",
          "不但……而且……",
          "因为……但是……",
          "没有……而且……",
        ],
        answerIndex: 1,
        hints: [
          "Notice that BOTH clauses praise the neighbourhood (convenient transport + very quiet environment).",
          "Which pair translates 'not only…, but also…'?",
        ],
        explanation:
          "**不但……而且……** (búdàn… érqiě… — not only…, but also…) joins two positive facts about the neighbourhood smoothly.",
      },
      {
        id: "neighbourhood-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Read: **我更喜欢住在郊区，因为那里的空气比市中心新鲜得多。** Why does the speaker prefer the suburbs?",
        options: [
          "There are more shopping malls and cinemas nearby.",
          "The MRT station is only two minutes from their bedroom.",
          "The air there is much fresher than in the city centre.",
          "The streets there are much busier and louder at night.",
        ],
        answerIndex: 2,
        hints: [
          "Decode the clause after 因为: 那里的空气比市中心新鲜得多.",
          "空气 (kōngqì) = air; 新鲜 (xīnxiān) = fresh.",
        ],
        explanation:
          "**空气比市中心新鲜得多** (kōngqì bǐ shìzhōngxīn xīnxiān de duō) means the air is **much fresher** than in the city centre.",
      },
      {
        id: "neighbourhood-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "What does **邻居 (línjū)** mean in **我们的邻居都很友好**?",
        options: [
          "bus drivers",
          "shopkeepers",
          "classmates",
          "neighbours",
        ],
        answerIndex: 3,
        hints: [
          "邻 (lín) = adjacent/neighbouring; 居 (jū) = reside/dwell.",
          "友好 (yǒuhǎo) means friendly.",
        ],
        explanation:
          "**邻居 (línjū)** means neighbour (**我们的邻居都很友好** = Our neighbours are all very friendly).",
      },
      {
        id: "neighbourhood-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-neighbourhoods",
        question: "Read: **虽然市中心的房子比郊区贵得多，而且周末有点儿吵，但是爸爸还是想住在市中心，因为离他公司很近，不用每天花一个小时坐车。** Why does Dad still want to live downtown?",
        options: [
          "It is close to his office so he avoids a one-hour daily commute.",
          "Houses downtown are much cheaper and quieter than suburban villas.",
          "He enjoys spending an hour on the bus every single morning.",
          "There is a huge farm right beside his office building.",
        ],
        answerIndex: 0,
        hints: [
          "Focus on the reason introduced by 因为 after 但是.",
          "离他公司很近 = close to his company/office; 不用花一个小时坐车 = no need to spend an hour commuting.",
        ],
        explanation:
          "Even though downtown homes are more expensive (**贵得多**) and a bit noisy (**有点儿吵**), Dad prefers it **因为离他公司很近，不用每天花一个小时坐车** — close to his office, avoiding a 1-hour commute.",
      },
      {
        id: "neighbourhood-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "local-facilities",
        question: "Read: **我家搬到了新加坡西边的一个新社区。附近不但有地铁站、大超市和图书馆，而且走路十分钟就到公园。唯一不太方便的是附近没有电影院。** What is the ONLY inconvenience mentioned?",
        options: [
          "There is no MRT station near the new neighbourhood.",
          "There is no cinema nearby.",
          "The park is more than an hour away by bus.",
          "There is neither a supermarket nor a library.",
        ],
        answerIndex: 1,
        hints: [
          "Look at the final sentence starting with 唯一不太方便的是 ('The only inconvenient thing is…').",
          "Identify what comes after 没有 (there is no…).",
        ],
        explanation:
          "**唯一不太方便的是附近没有电影院** (Wéiyī bú tài fāngbiàn de shì fùjìn méiyǒu diànyǐngyuàn) states the sole drawback: **there is no cinema nearby**.",
      },
      {
        id: "neighbourhood-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distance-li-transport",
        question: "Which sentence puts **离**, **从…到…**, and a **transport verb** together with ZERO errors?",
        options: [
          "我家是离地铁站很近，从我家到地铁站坐自行车只要五分钟。",
          "我家跟地铁站很近，离我家到地铁站走路只要五分钟。",
          "我家离地铁站很近，从我家到地铁站走路只要五分钟。",
          "我家离地铁站很近，从我家到地铁站骑地铁只要五分钟。",
        ],
        answerIndex: 2,
        hints: [
          "Check every option for three traps: 是 before 离, 跟 instead of 离, and mismatched verbs (坐自行车 / 骑地铁).",
          "Only one sentence avoids all three traps.",
        ],
        explanation:
          "**我家离地铁站很近，从我家到地铁站走路只要五分钟。** correctly uses **离** (without 是), **从…到…**, and **走路**.",
      },
      {
        id: "neighbourhood-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-neighbourhoods",
        question: "Read: **农村的风景比城市美得多，空气也很新鲜；不过，如果生病了，去医院不太方便。** What does **不过 (búguò)** signal here?",
        options: [
          "A direct cause-and-effect conclusion.",
          "A list of three more reasons to love the countryside.",
          "A street direction telling you to cross a bridge.",
          "A polite contrast introducing a downside ('however / though').",
        ],
        answerIndex: 3,
        hints: [
          "Compare what comes before 不过 (scenery prettier, air fresh) with what comes after (going to hospital is inconvenient).",
          "不过 functions like a softer 但是 ('however').",
        ],
        explanation:
          "**不过 (búguò)** introduces a balanced contrast ('however / though') between the countryside's beauty (**风景美、空气新鲜**) and its drawback (**去医院不太方便**).",
      },
      {
        id: "neighbourhood-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-neighbourhoods",
        question: "Which closing sentence best upgrades an IGCSE essay comparing **city centre vs suburbs** to Band 1?",
        options: [
          "虽然市中心比郊区方便得多，但是将来我更想住在环境安静、空气新鲜的郊区。",
          "市中心很好，郊区也很好，我喜欢市中心，也喜欢郊区，都很好。",
          "我每天早上七点起床，然后坐公共汽车去学校，下午三点半回家。",
          "我家附近有一个超市、一个银行、一个邮局、一个公园和一个医院。",
        ],
        answerIndex: 0,
        hints: [
          "Look for paired connectives (虽然…但是…), a 比 comparison (+ 得多), a future preference (将来我更想住在…), and a pre-noun modifier ending in 的.",
          "Avoid repetitive basic clauses or off-topic daily routine lines.",
        ],
        explanation:
          "**虽然市中心比郊区方便得多，但是将来我更想住在环境安静、空气新鲜的郊区。** combines **虽然…但是…**, **比…得多**, **将来我更想住在**, and rich descriptive modifiers (**环境安静、空气新鲜的郊区**) in one cohesive sentence.",
      },
      {
        id: "neighbourhood-m3-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-neighbourhoods",
        question: "What does **农村 (nóngcūn)** mean when contrasting three living areas (**市中心**, **郊区**, **农村**)?",
        options: [
          "modern business district",
          "countryside or village",
          "underground shopping mall",
          "coastal ferry terminal",
        ],
        answerIndex: 1,
        hints: [
          "农 (nóng) relates to farming/agriculture; 村 (cūn) means village.",
          "Contrast it with 市中心 (city centre) and 郊区 (suburbs).",
        ],
        explanation:
          "**农村 (nóngcūn)** means **countryside or village** (known for **自然风景美** and **空气好**). Learners sometimes confuse **农村** with **郊区 (suburbs)** or **市中心 (business/city centre)**.",
      },
      {
        id: "neighbourhood-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Which Mandarin phrase correctly completes **郊区的房子比市中心___** ('Houses in the suburbs are even more spacious than in the city centre')?",
        options: [
          "很宽敞 (hěn kuānchang)",
          "不宽敞 (bù kuānchang)",
          "非常宽敞 (fēicháng kuānchang)",
          "更宽敞 (gèng kuānchang)",
        ],
        answerIndex: 3,
        hints: [
          "Remember which intensifiers are FORBIDDEN directly after 比!",
          "Look for the single adverb meaning 'even more'.",
        ],
        explanation:
          "**更宽敞 (gèng kuānchang — even more spacious)** pairs cleanly with **比**: **郊区的房子比市中心更宽敞**. A classic exam trap is inserting **很** or **非常** in a **比** sentence, which is ungrammatical in Mandarin.",
      },
      {
        id: "neighbourhood-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Choose the sentence that accurately expresses a balanced personal choice using **虽然……但是……** and **更喜欢**:",
        options: [
          "虽然市中心很安静，而且房子很便宜，所以我没有喜欢郊区。",
          "因为市中心有点儿吵，但是我更喜欢住在市中心逛街。",
          "虽然市中心有点儿吵，但是我更喜欢住在市中心，因为交通更方便。",
          "市中心比郊区很吵，虽然我不喜欢，所以每天住在这里。",
        ],
        answerIndex: 2,
        hints: [
          "Check that 虽然 pairs ONLY with 但是 (never 所以 or 而且), and 因为 never pairs with 但是.",
          "Make sure there is NO 很 right after 比.",
        ],
        explanation:
          "**虽然市中心有点儿吵，但是我更喜欢住在市中心，因为交通更方便。** pairs **虽然…但是…** properly, uses **更喜欢** ('prefer'), and justifies the choice with **因为**. Watch out for the common trap of mixing **因为** with **但是** or pairing **虽然** with **所以**.",
      },
      {
        id: "neighbourhood-m3-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "What does **有点儿吵 (yǒudiǎnr chǎo)** convey in **马路旁边有点儿吵**?",
        options: [
          "It is slightly noisy beside the main road (a mild complaint).",
          "It is lively and cheerful beside the main road (warm praise).",
          "It is completely silent beside the main road after midnight.",
          "It is very expensive to cross the main road by public bus.",
        ],
        answerIndex: 0,
        hints: [
          "马路旁边 = beside the road; 有点儿 (a bit) usually introduces a mild negative quality.",
          "Check the negative tone of 吵 (chǎo) versus the positive tone of 热闹 (rènào).",
        ],
        explanation:
          "**马路旁边有点儿吵** means it is **a bit noisy beside the road** — **有点儿** + **吵** expresses a mild complaint. Students often confuse negative **吵 (noisy)** with positive **热闹 (lively/bustling)**.",
      },
      {
        id: "neighbourhood-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-neighbourhoods",
        question: "Read: **我们一家人住在郊区。虽然离市中心比较远，逛街没有市中心那么方便，但是这里的房子更宽敞，环境也很干净，每天早上去公园跑步特别舒服。** Which pair best summarises the speaker's balanced view?",
        options: [
          "Pro: close to big malls; Con: dirty streets and noisy nights.",
          "Pro: spacious home and clean surroundings; Con: farther from downtown shopping.",
          "Pro: fastest MRT lines downtown; Con: tiny flats with polluted air.",
          "Pro: lively night markets nearby; Con: no parks for morning exercise.",
        ],
        answerIndex: 1,
        hints: [
          "Everything between 虽然 and 但是 lists the drawbacks; everything after 但是 lists the advantages.",
          "Decode 房子更宽敞 (spacious home), 环境很干净 (clean surroundings), and 逛街没有市中心那么方便.",
        ],
        explanation:
          "After **虽然**, the drawback is living farther out where shopping is less convenient (**离市中心比较远，逛街没有市中心那么方便**); after **但是**, the strengths are a **spacious home (房子更宽敞)**, **clean surroundings (环境也很干净)**, and jogging in the park. A frequent trap is misreading **没有市中心那么方便** as meaning suburban shopping is more convenient.",
      },
    ],
  },
  {
    id: "neighbourhood-m4",
    title: "Neighbourhood & Directions — MCQ Paper 4 (Facilities, Classifiers & Distance)",
    questions: [
      {
        id: "neighbourhood-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "local-facilities",
        question: "What does **购物中心 (gòuwù zhōngxīn)** mean in English?",
        options: [
          "sports centre",
          "shopping mall",
          "post office",
          "public library",
        ],
        answerIndex: 1,
        hints: [
          "购物 (gòuwù) means 'shopping' and 中心 (zhōngxīn) means 'centre'.",
          "You go here to 逛街 (browse shops) and 买衣服 (buy clothes).",
        ],
        explanation:
          "**购物中心 (gòuwù zhōngxīn)** means **shopping mall**. Students frequently confuse it with **体育中心 (tǐyù zhōngxīn — sports centre)** because both end with the suffix **中心**.",
      },
      {
        id: "neighbourhood-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "local-facilities",
        question: "Which pair of activities naturally matches visiting a **图书馆 (túshūguǎn)**?",
        options: [
          "寄信和寄包裹 (post letters and parcels)",
          "取钱和换钱 (withdraw and exchange cash)",
          "看病和买药 (see a doctor and buy medicine)",
          "看书和借书 (read books and borrow books)",
        ],
        answerIndex: 3,
        hints: [
          "Look at the character 书 (shū — book) inside 图书馆.",
          "Post parcels belongs to 邮局; withdraw cash belongs to 银行.",
        ],
        explanation:
          "A **图书馆 (túshūguǎn — library)** is where you **看书** (read books) and **借书** (borrow books). Learners sometimes mix up **图书馆** with **邮局** (寄包裹) or **医院** (看病) when skimming facility lists.",
      },
      {
        id: "neighbourhood-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "local-facilities",
        question: "What is the correct tone-marked Pinyin for **餐厅 (restaurant)**?",
        options: [
          "cāntīng",
          "cántíng",
          "cǎntìng",
          "chāntīng",
        ],
        answerIndex: 0,
        hints: [
          "Both syllables carry 1st tone (high and level).",
          "Check the initial consonant of 餐: it is c-, not ch-.",
        ],
        explanation:
          "**餐厅** is pronounced **cāntīng** (1st tone + 1st tone, initial **c-**). A common Pinyin trap is writing *chāntīng* (adding an extra h) or giving **厅** a rising or falling tone.",
      },
      {
        id: "neighbourhood-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "Which neighbourhood place does NOT take the business classifier **家 (jiā)** in standard pairings?",
        options: [
          "超市 (chāoshì — supermarket)",
          "银行 (yínháng — bank)",
          "公园 (gōngyuán — park)",
          "餐厅 (cāntīng — restaurant)",
        ],
        answerIndex: 2,
        hints: [
          "家 (jiā) counts businesses and commercial/service institutions.",
          "An open public green space uses the general classifier 个 instead.",
        ],
        explanation:
          "**公园 (gōngyuán — park)** takes **个** (**一个公园**), not **家**. By contrast, **超市**, **银行**, and **餐厅** are commercial businesses that naturally pair with **家** (**一家超市**, **一家银行**, **一家餐厅**). Overusing **家** for outdoor public spaces is a common trap.",
      },
      {
        id: "neighbourhood-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "Choose the grammatically accurate sentence for **'Opposite the school there is a sports centre.'**",
        options: [
          "学校对面有一个体育中心。",
          "学校对面在一个体育中心。",
          "对面学校有一个体育中心。",
          "学校对面是一个体育中心有。",
        ],
        answerIndex: 0,
        hints: [
          "Position words like 对面 (opposite) always go AFTER the reference noun (学校).",
          "Use 有 (not 在) after the Place in a Place + 有 + Object existence sentence!",
        ],
        explanation:
          "**学校对面有一个体育中心。** (Xuéxiào duìmiàn yǒu yí gè tǐyù zhōngxīn.) puts **对面** after **学校** and opens directly with **Place + 有**. Writing **学校对面在…** (在 instead of 有) or **对面学校…** (English word order) are the two biggest errors here.",
      },
      {
        id: "neighbourhood-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "In **图书馆在公园的旁边**, where is the library located?",
        options: [
          "inside the main park entrance",
          "far away across from the park",
          "directly opposite the park gate",
          "right next to the park",
        ],
        answerIndex: 3,
        hints: [
          "Focus on the final position word 旁边 (pángbiān).",
          "Distinguish 旁边 from 对面 (opposite) and 里面 (inside).",
        ],
        explanation:
          "**旁边 (pángbiān)** means **next to / beside**, so **图书馆在公园的旁边** tells you the library is **next to the park**. A common student trap is confusing **旁边** (beside) with **对面 (duìmiàn — opposite)**.",
      },
      {
        id: "neighbourhood-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "A student hears three **馆 (guǎn)** buildings in a listening test. Which English trio matches **图书馆 / 博物馆 / 体育馆** in exact order?",
        options: [
          "gym / library / museum",
          "library / museum / gym",
          "museum / gym / library",
          "library / cinema / hospital",
        ],
        answerIndex: 1,
        hints: [
          "Spot the root words: 图书 (books/charts), 博物 (broad objects/artefacts), 体育 (PE/sports).",
          "Make sure all three stay in the exact left-to-right order given.",
        ],
        explanation:
          "**图书馆** = library, **博物馆** = museum, and **体育馆** = gym / sports hall. Mixing up these three **馆 (guǎn)** words is a classic IGCSE listening mistake, so always anchor on the first two characters (**图书**, **博物**, **体育**).",
      },
      {
        id: "neighbourhood-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "Which neighbourhood place would you visit in Mandarin to **看病 (kànbìng — see a doctor)**?",
        options: [
          "一家电影院 (yì jiā diànyǐngyuàn)",
          "一个邮局 (yí gè yóujú)",
          "一家医院 (yì jiā yīyuàn)",
          "一个购物中心 (yí gè gòuwù zhōngxīn)",
        ],
        answerIndex: 2,
        hints: [
          "Look for the building containing 医 (yī — medicine/doctor).",
          "Do not be tricked by another building ending in 院!",
        ],
        explanation:
          "**一家医院 (yì jiā yīyuàn — hospital)** is where you go to **看病** (see a doctor). Students frequently confuse **医院 (hospital)** with **电影院 (cinema)** because both share the **院 (yuàn)** suffix.",
      },
      {
        id: "neighbourhood-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "In Singapore, which common Mandarin word is used alongside **购物中心** to refer to a **shopping mall**?",
        options: [
          "食阁 (shígé)",
          "小贩中心 (xiǎofàn zhōngxīn)",
          "公共汽车站 (gōnggòng qìchēzhàn)",
          "商场 (shāngchǎng)",
        ],
        answerIndex: 3,
        hints: [
          "商 (shāng) means commerce/business, as in 商店 (shop).",
          "食阁 and 小贩中心 both refer to places where you eat affordable local meals.",
        ],
        explanation:
          "**商场 (shāngchǎng)** is widely used in Singapore alongside **购物中心** to mean a shopping mall. Watch out for **食阁 (food court)** and **小贩中心 (hawker centre)**, which refer to dining venues rather than malls.",
      },
      {
        id: "neighbourhood-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Why does **我家离学校很近** contain NO **是 (shì)**?",
        options: [
          "Because 很近 is an adjectival predicate that links directly without 是.",
          "Because 离 already replaces the verb 'to go' in every commute sentence.",
          "Because Mandarin never permits 是 in any sentence mentioning school.",
          "Because 近 acts as a time duration phrase rather than an adjective.",
        ],
        answerIndex: 0,
        hints: [
          "Compare 我家离学校很近 with 天气很热 (The weather is very hot).",
          "How do Mandarin adjectives connect to subjects without an English 'is'?",
        ],
        explanation:
          "In Mandarin, **很近** is an adjectival predicate (just like **天气很热**), so it needs NO **是** — **离** simply sets the separation between A and B. Translating English 'is close' literally as *我家是离学校很近* is one of the most common Year 9 errors.",
      },
      {
        id: "neighbourhood-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "What does **步行 (bùxíng)** mean as a slightly more formal alternative to **走路 (zǒulù)**?",
        options: [
          "to ride a bicycle",
          "to take a taxi",
          "to walk / go on foot",
          "to drive a car",
        ],
        answerIndex: 2,
        hints: [
          "步 (bù) means step/pace and 行 (xíng) here means walk/travel.",
          "It pairs with the same meaning as 走路 (zǒulù).",
        ],
        explanation:
          "**步行 (bùxíng)** means **to walk / go on foot** (literally 'step-walk'), synonymous with **走路 (zǒulù)**. Learners sometimes misread **行** as the **háng** in **银行 (bank)** or assume **步行** means riding a vehicle.",
      },
      {
        id: "neighbourhood-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "How is a journey described as **骑自行车一刻钟 (qí zìxíngchē yí kèzhōng)** best translated?",
        options: [
          "a ten-minute bus ride",
          "a fifteen-minute bicycle ride",
          "a thirty-minute walk",
          "a five-minute taxi ride",
        ],
        answerIndex: 1,
        hints: [
          "Decode the transport phrase first: 骑自行车 = ride a bicycle.",
          "Remember 一刻钟 (yí kèzhōng) equals one quarter of an hour.",
        ],
        explanation:
          "**骑自行车** is riding a bicycle and **一刻钟 (yí kèzhōng)** is a quarter of an hour (**15 minutes**), giving a **15-minute bicycle ride**. A common trap is confusing **一刻钟** (15 mins) with **半个小时** (30 mins) or **十分钟** (10 mins).",
      },
      {
        id: "neighbourhood-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Spot the sentence that uses an **INCORRECT** Mandarin transport verb.",
        options: [
          "我每天坐公共汽车去学校。",
          "周末我喜欢骑自行车去公园。",
          "妈妈经常开车去超市买东西。",
          "从我家到医院坐自行车要十分钟。",
        ],
        answerIndex: 3,
        hints: [
          "Check every verb-vehicle pair: 坐公共汽车, 骑自行车, 开车, 坐自行车.",
          "Which vehicle do you straddle rather than sit inside?",
        ],
        explanation:
          "**从我家到医院坐自行车要十分钟** is wrong because bicycles ALWAYS take **骑 (qí)** — **骑自行车** — never **坐**. Students often slip into **坐自行车** because **坐** works for buses, MRT trains, and taxis.",
      },
      {
        id: "neighbourhood-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Choose the correct translation of **'How far is the supermarket from the MRT station?'**",
        options: [
          "从超市到地铁站多少远？",
          "超市跟地铁站有多远？",
          "超市离地铁站有多远？",
          "超市是在地铁站多远？",
        ],
        answerIndex: 2,
        hints: [
          "Follow the exact question template: A + 离 + B + 有多远？",
          "Eliminate any option using 跟, 是, or 多少远.",
        ],
        explanation:
          "**超市离地铁站有多远？** (Chāoshì lí dìtiězhàn yǒu duō yuǎn?) uses **`A 离 B + 有多远？`** cleanly. Common traps are substituting **跟** or **从…到…** for **离**, or writing *多少远* instead of **有多远**.",
      },
      {
        id: "neighbourhood-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Why is the left-hand radical **马 (mǎ — horse)** inside **骑 (qí)** a helpful memory cue?",
        options: [
          "It reminds you that 骑 is for vehicles you sit astride, such as bicycles.",
          "It shows that 骑 is only used when crossing a road (马路).",
          "It signals that 骑 is the standard verb for driving a fast car.",
          "It indicates that 骑 must always be pronounced with a neutral tone.",
        ],
        answerIndex: 0,
        hints: [
          "Think about how a rider sits on a horse versus sitting inside a bus.",
          "Connect that posture to bicycles and motorbikes.",
        ],
        explanation:
          "The **马 (horse)** radical in **骑 (qí)** reminds learners that you use **骑** for things you straddle like a horse (**骑自行车** — ride a bike). Don't be misled by the **马** in **马路 (road)** — crossing a road uses **过马路**, not **骑**.",
      },
      {
        id: "neighbourhood-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Choose the natural Mandarin sentence for **'Taking the bus from school to the shopping mall takes 15 minutes.'**",
        options: [
          "离学校到购物中心坐公共汽车十五分钟。",
          "从学校到购物中心坐公共汽车要十五分钟。",
          "从学校离购物中心骑公共汽车要十五分钟。",
          "学校到从购物中心坐公共汽车要十五分钟。",
        ],
        answerIndex: 1,
        hints: [
          "Frame the journey with 从 A 到 B (never 离…到… or 从…离…).",
          "Check the verb for bus: 坐公共汽车 (not 骑公共汽车).",
        ],
        explanation:
          "**从学校到购物中心坐公共汽车要十五分钟。** (Cóng xuéxiào dào gòuwù zhōngxīn zuò gōnggòng qìchē yào shíwǔ fēnzhōng.) pairs **从…到…** with **坐公共汽车** and **要十五分钟**. Mixing **离** into **从…到…** or using **骑** for a bus are frequent exam slips.",
      },
      {
        id: "neighbourhood-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "local-facilities",
        question: "Read: **我住的社区很方便。我家附近有一家超市、一家餐厅和一个公园。我周末常去公园散步和跑步，然后去餐厅吃饭。** Which facility is NOT mentioned by the speaker?",
        options: [
          "A library (图书馆)",
          "A supermarket (超市)",
          "A restaurant (餐厅)",
          "A park (公园)",
        ],
        answerIndex: 0,
        hints: [
          "Check the three facilities listed right after 我家附近有.",
          "Verify whether 看书 / 图书馆 appears anywhere in the passage.",
        ],
        explanation:
          "The passage mentions **超市** (supermarket), **餐厅** (restaurant — **吃饭**), and **公园** (park — **散步和跑步**), so **图书馆 (library)** is NOT mentioned. Watch out for rushing past the word **NOT** in reading comprehension stems.",
      },
      {
        id: "neighbourhood-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distance-li-transport",
        question: "Read: **我家离学校大概六公里。早上如果妈妈开车送我，只要十二分钟；如果我自己坐公共汽车，要先走路五分钟到公共汽车站，再坐车二十分钟。** How many minutes LONGER does the bus journey take door-to-door than Mom's car ride?",
        options: [
          "8 minutes longer",
          "10 minutes longer",
          "15 minutes longer",
          "13 minutes longer",
        ],
        answerIndex: 3,
        hints: [
          "Add BOTH parts of the bus trip: walking to the bus stop (5 mins) + riding the bus (20 mins).",
          "Now subtract Mom's car time (12 mins) from that door-to-door total.",
        ],
        explanation:
          "The bus trip totals **5 + 20 = 25 minutes** door-to-door (**走路五分钟** + **坐车二十分钟**), while Mom's car (**开车**) takes **12 minutes (十二分钟)**, so the bus takes **25 − 12 = 13 minutes longer**. The classic trap is ignoring the 5-minute walk and computing 20 − 12 = 8 minutes.",
      },
      {
        id: "neighbourhood-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "local-facilities",
        question: "Read about a **'15-minute neighbourhood' (一刻钟便民生活圈)**: **在这个新社区里，超市、公园、医院、图书馆和地铁站离我家都很近，走路一刻钟就能到，所以生活特别方便。** What does this mean for a resident living there?",
        options: [
          "Every facility requires a fifteen-minute taxi ride from home.",
          "Key daily amenities are all within a fifteen-minute walk of home.",
          "The MRT station stays open for only fifteen minutes each hour.",
          "Residents must ride a bicycle for thirty minutes to buy food.",
        ],
        answerIndex: 1,
        hints: [
          "Decode 走路一刻钟就能到 (can reach on foot in one quarter-hour).",
          "Check the list of five places before 离我家都很近.",
        ],
        explanation:
          "**走路一刻钟就能到** means all five essential amenities (**超市, 公园, 医院, 图书馆, 地铁站**) can be reached within a **15-minute walk** of home. A common trap is misreading **走路** (walk) as taking a taxi or misreading **一刻钟** (15 mins) as 30 minutes.",
      },
      {
        id: "neighbourhood-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distance-li-transport",
        question: "Which two-sentence neighbourhood introduction combines **附近有**, **离**, and **从…到…** with ZERO grammar errors?",
        options: [
          "在我家附近有一个公园。我家离地铁站是五百米，从我家到地铁站走路五分钟。",
          "我家附近有一个公园。我家跟地铁站很近，从我家到地铁站骑地铁只要五分钟。",
          "我家附近有一个公园。地铁站离我家只有五百米，从我家到地铁站走路只要五分钟。",
          "附近我家有一个公园。地铁站离我家只有五百米，离我家到地铁站走路五分钟。",
        ],
        answerIndex: 2,
        hints: [
          "Scan every option for leading 在, inverted 附近我家, extra 是, 跟 instead of 离, 骑地铁, and 离…到….",
          "Only one option avoids all of those traps cleanly.",
        ],
        explanation:
          "**我家附近有一个公园。地铁站离我家只有五百米，从我家到地铁站走路只要五分钟。** nails every rule: no leading **在**, **附近** after **我家**, **离** without **是**, **从…到…**, and **走路**. The distractors illustrate the exact errors examiners penalise: *附近我家*, *是五百米*, *骑地铁*, and *离…到…*.",
      },
    ],
  },
  {
    id: "neighbourhood-m5",
    title: "Neighbourhood & Directions — MCQ Paper 5 (Street Directions & Route Logic)",
    questions: [
      {
        id: "neighbourhood-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-directions",
        question: "What do **问路 (wènlù)** and **指路 (zhǐlù)** mean?",
        options: [
          "walking fast / riding a bike",
          "crossing the street / waiting at lights",
          "asking for directions / giving directions",
          "living downtown / moving to suburbs",
        ],
        answerIndex: 2,
        hints: [
          "问 (wèn) means 'to ask', 指 (zhǐ) means 'to point/direct', and 路 (lù) means 'road/way'.",
          "Think of a street Role-Play between a visitor and a local.",
        ],
        explanation:
          "**问路 (wènlù)** means **asking for directions** and **指路 (zhǐlù)** means **giving directions**. Learners sometimes confuse **路 (road)** compounds with **过马路** (cross the road) or **走路** (walk).",
      },
      {
        id: "neighbourhood-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-directions",
        question: "A visitor hears both **请问，图书馆怎么走？** and **请问，去图书馆怎么走？**. How do these two direction questions compare?",
        options: [
          "Both are polite, natural ways to ask how to get to the library.",
          "Only the sentence containing 去 is grammatically accepted in Mandarin.",
          "Dropping 去 changes the question to mean the library is closed.",
          "Adding 去 changes the question to ask how far the library is.",
        ],
        answerIndex: 0,
        hints: [
          "Check the guide's formula: 请问，(去) + Place + 怎么走？",
          "Parentheses around 去 mean that 去 is optional.",
        ],
        explanation:
          "Both **请问，图书馆怎么走？** and **请问，去图书馆怎么走？** are equally polite and natural (**去** is optional in **`请问，(去) + Place + 怎么走？`**). Students sometimes falsely believe **去** is mandatory or changes the meaning to distance (**有多远**).",
      },
      {
        id: "neighbourhood-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-directions",
        question: "What does **就在你的左边 (jiù zài nǐ de zuǒbiān)** tell a visitor?",
        options: [
          "It is far behind your right shoulder.",
          "It is directly opposite the bus stop.",
          "It is straight ahead past the lights.",
          "It is right on your left-hand side.",
        ],
        answerIndex: 3,
        hints: [
          "左 (zuǒ) = left; 右 (yòu) = right.",
          "就在 (jiù zài) pinpoints a spot meaning 'right at / right on'.",
        ],
        explanation:
          "**就在你的左边 (jiù zài nǐ de zuǒbiān)** means **it is right on your left-hand side**. A very frequent slip in listening and reading tests is confusing **左边 (left)** with **右边 (right)**.",
      },
      {
        id: "neighbourhood-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "What role does **就 (jiù)** play in **邮局就在你的左边**?",
        options: [
          "It turns the location negative ('is not on your left').",
          "It adds emphasis meaning 'right there' to reassure the listener.",
          "It shows that the post office moved away several years ago.",
          "It instructs the listener to turn around and walk backwards.",
        ],
        answerIndex: 1,
        hints: [
          "Compare 在你的左边 ('is on your left') with 就在你的左边 ('is RIGHT on your left').",
          "Think about how locals reassure a visitor that a landmark is easy to spot.",
        ],
        explanation:
          "**就 (jiù)** before **在** adds reassuring emphasis meaning **'right there!'** (**邮局就在你的左边** = the post office is right on your left). Learners sometimes mistakenly think **就** marks past tense or negation.",
      },
      {
        id: "neighbourhood-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Which option follows Mandarin's **Place → Direction → Verb (P-D-V)** rule for **'turn right at the second traffic lights'**?",
        options: [
          "往右拐在第二个红绿灯。",
          "在红绿灯第二个往右拐。",
          "在第二个红绿灯拐往右。",
          "在第二个红绿灯往右拐。",
        ],
        answerIndex: 3,
        hints: [
          "Put the Place block (在 + 第 + 二 + 个 + 红绿灯) FIRST.",
          "Follow it with Direction (往右) BEFORE the verb (拐).",
        ],
        explanation:
          "**在第二个红绿灯往右拐。** (Zài dì-èr gè hónglǜdēng wǎng yòu guǎi.) follows **Place → Direction → Verb** order strictly. Putting **在第二个红绿灯** after **往右拐** (English word order) or writing **拐往右** are the two classic exam mistakes.",
      },
      {
        id: "neighbourhood-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Why is **一直走往前，然后拐往左** ungrammatical in Mandarin?",
        options: [
          "Because 一直 cannot be used when giving walking directions.",
          "Because 然后 must always be placed at the start of a sentence.",
          "Because 往 + direction (往前 / 往左) must precede the verb (走 / 拐).",
          "Because Mandarin uses 骑 rather than 走 for all street routes.",
        ],
        answerIndex: 2,
        hints: [
          "Compare *一直走往前* with the correct phrase 一直往前走.",
          "Check where 往前 and 往左 sit relative to 走 and 拐.",
        ],
        explanation:
          "In Mandarin, **`往 + Direction`** ALWAYS goes **BEFORE** the motion verb: **一直往前走，然后往左拐**. Students influenced by English ('walk forward', 'turn left') often trap themselves by placing **往前** or **往左** after the verb.",
      },
      {
        id: "neighbourhood-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "What does **过马路以后 (guò mǎlù yǐhòu)** mean in a multi-step route?",
        options: [
          "after crossing the road",
          "before leaving the station",
          "while waiting for the bus",
          "without turning at the corner",
        ],
        answerIndex: 0,
        hints: [
          "过马路 = cross the road.",
          "以后 (yǐhòu) means 'after' (contrasted with 以前 = before).",
        ],
        explanation:
          "**过马路以后 (guò mǎlù yǐhòu)** means **after crossing the road** (**过马路** = cross the road + **以后** = after). A common slip is confusing **以后 (after)** with **以前 (before)**.",
      },
      {
        id: "neighbourhood-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Why would omitting **请问 (qǐngwèn)** at the start of an IGCSE Role-Play direction request cost credit?",
        options: [
          "Because 怎么走 is grammatically impossible without 请问.",
          "Because opening without 请问 sounds abrupt and loses politeness credit.",
          "Because 请问 is the Mandarin word for a printed street map.",
          "Because listeners will think you are already saying 'thank you'.",
        ],
        answerIndex: 1,
        hints: [
          "Think about register and politeness when approaching a stranger in Chinese.",
          "请问 translates 'Excuse me, may I ask…'.",
        ],
        explanation:
          "Opening a stranger's direction question without **请问 (qǐngwèn)** sounds abrupt and costs **politeness/register credit** in IGCSE Role-Plays. While **地铁站怎么走？** is understandable grammatically, examiners expect **请问** for natural register.",
      },
      {
        id: "neighbourhood-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Which polite closing phrase means **'Thank you so much!'** after receiving helpful directions?",
        options: [
          "太感谢你了！(Tài gǎnxiè nǐ le!)",
          "不客气！(Bú kèqi!)",
          "有点儿迷路了！(Yǒudiǎnr mílù le!)",
          "请问怎么走！(Qǐngwèn zěnme zǒu!)",
        ],
        answerIndex: 0,
        hints: [
          "感谢 (gǎnxiè) means 'to thank / be grateful', intensified by 太…了!",
          "Do not pick the local's reply meaning 'You're welcome!'.",
        ],
        explanation:
          "**太感谢你了！(Tài gǎnxiè nǐ le!)** warmly expresses **'Thank you so much!'**. A classic Role-Play trap is picking **不客气！(You're welcome!)**, which is the helper's reply rather than the visitor's thanks.",
      },
      {
        id: "neighbourhood-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Choose the accurate Mandarin word order for **'Walk straight ahead for about five minutes.'**",
        options: [
          "五分钟大概一直往前走。",
          "一直走往前大概五分钟。",
          "往前大概五分钟一直走。",
          "一直往前走大概五分钟。",
        ],
        answerIndex: 3,
        hints: [
          "Place the complete action (一直往前走) BEFORE the duration (大概五分钟).",
          "Keep 往前 before 走.",
        ],
        explanation:
          "**一直往前走大概五分钟。** (Yìzhí wǎng qián zǒu dàgài wǔ fēnzhōng.) follows Mandarin's **Action + Time Duration** rule and keeps **往前** before **走**. Placing duration before the verb or writing *走往前* are frequent mistakes.",
      },
      {
        id: "neighbourhood-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "In **银行就在你的右边，超市的对面**, which two clues pinpoint the bank?",
        options: [
          "It is on your left and next to the hospital.",
          "It is on your right and opposite the supermarket.",
          "It is behind the park and beside the post office.",
          "It is inside the supermarket and facing the cinema.",
        ],
        answerIndex: 1,
        hints: [
          "Check 右边 (right side) versus 左边 (left side).",
          "Check 对面 (opposite) versus 旁边 (next to).",
        ],
        explanation:
          "**就在你的右边** places the bank on your **right**, and **超市的对面** places it **opposite the supermarket**. Watch out for the common trap of flipping **右边/左边** or confusing **对面 (opposite)** with **旁边 (next to)**.",
      },
      {
        id: "neighbourhood-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "On a Singapore SMRT train, you hear **下一站，纬壹 (One-North)**. What does **下一站 (xià yí zhàn)** announce?",
        options: [
          "the previous station",
          "the ticket counter",
          "the next station",
          "the yellow safety line",
        ],
        answerIndex: 2,
        hints: [
          "下 (xià) in time/sequence expressions means 'next' (as in 下个星期 = next week).",
          "站 (zhàn) is the transport suffix meaning station/stop.",
        ],
        explanation:
          "**下一站 (xià yí zhàn)** means **the next station**. Learners often trip over **上 / 下** in Chinese sequence expressions, forgetting that **上** means 'previous/last' while **下** means 'next'.",
      },
      {
        id: "neighbourhood-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "How do you write **'at the third crossroads'** using the `在 + 第 + Number + 个 + 十字路口` template?",
        options: [
          "在第三个十字路口",
          "在十字路口第三个",
          "第三个在十字路口",
          "在三第个十字路口",
        ],
        answerIndex: 0,
        hints: [
          "Ordinal numbers always put 第 BEFORE the digit: 第三 (3rd).",
          "Place 在 at the very start and the noun 十字路口 at the end.",
        ],
        explanation:
          "**在第三个十字路口** (zài dì-sān gè shízì lùkǒu) follows **`在 + 第 + Number + 个 + 十字路口`** cleanly. Common slips include swapping **第** and **三** (*三第*) or placing **第三个** after **十字路口**.",
      },
      {
        id: "neighbourhood-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "You stand outside the post office facing **West (西)**. Someone says **一直往前走，在第一个路口往右拐**. Which compass direction do you face after turning?",
        options: [
          "South (南)",
          "North (北)",
          "East (东)",
          "West (西)",
        ],
        answerIndex: 1,
        hints: [
          "On a standard compass (N up, E right, S down, W left), turning right means rotating 90° clockwise.",
          "Start pointing left (West) and rotate 90° clockwise!",
        ],
        explanation:
          "Facing **West (西)**, a right turn (**往右拐**, 90° clockwise) turns you to face **North (北)**. A very common spatial trap is rotating counter-clockwise by mistake and answering **South (南)**.",
      },
      {
        id: "neighbourhood-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-directions",
        question: "Read: **你先一直往前走，过了第一个十字路口不要拐弯，再走一百米，电影院就在公园的旁边。** What should you do at the first crossroads?",
        options: [
          "Turn left onto the side street right away.",
          "Turn right towards the supermarket entrance.",
          "Cross the road and catch the public bus.",
          "Go straight past it without making a turn.",
        ],
        answerIndex: 3,
        hints: [
          "Look closely at the negative command: 不要拐弯 (do not turn).",
          "过了第一个十字路口 means 'after passing the first crossroads'.",
        ],
        explanation:
          "**过了第一个十字路口不要拐弯** tells you to go past the first crossroads **without turning** (**不要** = do not + **拐弯** = turn), then walk another 100 metres. Skimming learners often spot **路口** and **拐** and wrongly assume they must turn there.",
      },
      {
        id: "neighbourhood-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-directions",
        question: "Read the street map clues: **学校在邮局的西边，医院在邮局的东边，公园在邮局的北边。** If you walk **east (往东走)** from the school (**学校**) straight past the post office (**邮局**), which building do you reach?",
        options: [
          "The park (公园)",
          "The school (学校)",
          "The hospital (医院)",
          "The supermarket (超市)",
        ],
        answerIndex: 2,
        hints: [
          "Place 邮局 in the centre of a quick mental map: 学校 is West (left), 医院 is East (right), 公园 is North (top).",
          "Walk straight East (left → right) from 学校 past 邮局!",
        ],
        explanation:
          "With **邮局** in the middle, **学校** lies to its West and **医院** lies to its East, so walking straight East (**往东走**) from **学校** past **邮局** leads directly to **医院 (the hospital)**. Students who lose track of the anchor point **邮局** often wrongly pick **公园 (North)**.",
      },
      {
        id: "neighbourhood-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-directions",
        question: "A tourist exits the hospital facing **South (南)** and follows these directions: **先一直往前走，在第一个红绿灯往右拐，过马路以后，在第二个路口往右拐，再一直走。** Which compass direction is the tourist walking at the end?",
        options: [
          "South (南)",
          "North (北)",
          "West (西)",
          "East (东)",
        ],
        answerIndex: 1,
        hints: [
          "Trace each turn clockwise from South: first 往右拐 → West.",
          "Crossing the road keeps your heading unchanged; second 往右拐 turns 90° clockwise again!",
        ],
        explanation:
          "Starting facing **South (南)**, the first **往右拐** faces **West (西)**, crossing the road keeps you facing West, and the second **往右拐** completes a 180° reversal to face **North (北)**. A classic trap is thinking **过马路** adds a turn or reversing clockwise/counter-clockwise when facing South.",
      },
      {
        id: "neighbourhood-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-directions",
        question: "Read the street dialogue:\n**游客：请问，去体育中心怎么走？**\n**路人：这里离体育中心有点儿远，走路要三十分钟。你可以先往前走两百米到地铁站，坐地铁两站就到了。**\nWhat does the local recommend?",
        options: [
          "Walk two hundred metres to the MRT station and ride two stops.",
          "Walk straight ahead for thirty minutes without taking transport.",
          "Cross the road and ride a bicycle for two kilometres.",
          "Turn left at the second crossroads to find the bus stop.",
        ],
        answerIndex: 0,
        hints: [
          "The local first explains why walking takes too long (走路要三十分钟).",
          "Read the suggestion starting with 你可以 ('you can…'): 往前走两百米到地铁站，坐地铁两站就到了.",
        ],
        explanation:
          "Because walking takes 30 minutes (**走路要三十分钟**), the local advises walking 200 metres to the MRT station and riding two stops (**坐地铁两站就到了**). A common reading trap is mistaking **走路要三十分钟** for the recommended route or misreading **两站** (two stops) as two kilometres.",
      },
      {
        id: "neighbourhood-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-directions",
        question: "Which complete direction sentence has **ZERO** Mandarin word-order errors?",
        options: [
          "你先一直走往前，过马路以后，在第一个红绿灯往左拐，邮局就在你的右边。",
          "你先一直往前走，过马路以后，往左拐在第一个红绿灯，邮局就在你的右边。",
          "你先一直往前走，过马路以后，在第一个红绿灯往左拐，邮局就在你的右边。",
          "你先一直往前走，以后过马路，在第一个红绿灯拐往左，邮局就在你的右边。",
        ],
        answerIndex: 2,
        hints: [
          "Check four positions in every option: 往前走, 过马路以后, 在第一个红绿灯 before 往左拐, and 往左 before 拐.",
          "Eliminate any option that reverses even one of those four blocks.",
        ],
        explanation:
          "**你先一直往前走，过马路以后，在第一个红绿灯往左拐，邮局就在你的右边。** keeps every Mandarin rule intact. Each distractor breaks a classic rule: *走往前*, *往左拐在第一个红绿灯* (English Place-last order), and *以后过马路* / *拐往左*.",
      },
      {
        id: "neighbourhood-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-directions",
        question: "Read: **从餐厅出来以后，你先往左拐，一直往前走三分钟，过了红绿灯以后再往右拐，地铁站就在购物中心的对面、银行的旁边。** Which statement is **FALSE**?",
        options: [
          "You turn left right after coming out of the restaurant.",
          "You walk straight ahead for three minutes before the lights.",
          "The MRT station is opposite the mall and next to the bank.",
          "You turn left again right after passing the traffic lights.",
        ],
        answerIndex: 3,
        hints: [
          "Check the exact turn command after 过了红绿灯以后 (after passing the traffic lights).",
          "Does it say 往左拐 (turn left) or 往右拐 (turn right)?",
        ],
        explanation:
          "After passing the traffic lights (**过了红绿灯以后**), the directions say **再往右拐** (turn **right**), NOT turn left again. Learners who scan quickly often carry the opening **往左拐** over to the second turn by mistake.",
      },
    ],
  },
  {
    id: "neighbourhood-m6",
    title: "Neighbourhood & Directions — MCQ Paper 6 (Comparisons, Opinions & IGCSE Bridge)",
    questions: [
      {
        id: "neighbourhood-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-neighbourhoods",
        question: "What does **交通 (jiāotōng)** mean in **市中心的交通非常方便**?",
        options: [
          "transport or traffic",
          "air or weather",
          "parks or gardens",
          "shops or markets",
        ],
        answerIndex: 0,
        hints: [
          "This noun pairs constantly with 方便 (convenient) when describing city MRT and bus links.",
          "Environment is 环境 (huánjìng) and air is 空气 (kōngqì).",
        ],
        explanation:
          "**交通 (jiāotōng)** means **transport / traffic** (**市中心的交通非常方便** = downtown transport is very convenient). Students occasionally confuse **交通** with **环境 (environment)** or **空气 (air)**.",
      },
      {
        id: "neighbourhood-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-neighbourhoods",
        question: "Which Mandarin phrase means **'fresh air'**?",
        options: [
          "环境干净 (huánjìng gānjìng)",
          "交通方便 (jiāotōng fāngbiàn)",
          "空气新鲜 (kōngqì xīnxiān)",
          "风景很美 (fēngjǐng hěn měi)",
        ],
        answerIndex: 2,
        hints: [
          "Look for 空气 (kōngqì — air) followed by 新鲜 (xīnxiān — fresh).",
          "环境干净 means 'clean environment' and 风景很美 means 'beautiful scenery'.",
        ],
        explanation:
          "**空气新鲜 (kōngqì xīnxiān)** means **fresh air**, a staple phrase for praising the suburbs (**郊区**) or countryside (**农村**). Learners sometimes confuse it with **环境干净** (clean surroundings) because both praise suburban life.",
      },
      {
        id: "neighbourhood-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "comparing-neighbourhoods",
        question: "What does **更喜欢 (gèng xǐhuan)** express in **我更喜欢住在郊区**?",
        options: [
          "to dislike strongly",
          "to prefer / like even more",
          "to have never visited before",
          "to plan to move away from",
        ],
        answerIndex: 1,
        hints: [
          "更 (gèng) means 'even more'; 喜欢 (xǐhuan) means 'to like'.",
          "This phrase is ideal when choosing between two areas such as city vs suburbs.",
        ],
        explanation:
          "**更喜欢 (gèng xǐhuan)** means **to prefer / like even more**, allowing you to compare two options smoothly without repeating basic **喜欢**. Do not mistake **更** for a negative word.",
      },
      {
        id: "neighbourhood-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Which sentence accurately says **'The city centre is much livelier than the suburbs'**?",
        options: [
          "市中心比郊区很热闹。",
          "市中心比郊区非常热闹。",
          "市中心热闹比郊区得多。",
          "市中心比郊区热闹得多。",
        ],
        answerIndex: 3,
        hints: [
          "Follow A + 比 + B + Adjective + 得多 (much more).",
          "Reject any option that inserts 很 or 非常 after 比, or moves the adjective before 比.",
        ],
        explanation:
          "**市中心比郊区热闹得多。** (Shìzhōngxīn bǐ jiāoqū rènào de duō.) places **得多** right after **热闹**. Inserting **很** or **非常** after **比** (*比郊区很热闹*) is one of the most heavily penalised IGCSE comparison mistakes.",
      },
      {
        id: "neighbourhood-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Which modifier fits AFTER the adjective in **市中心的房子比郊区贵___** to mean **'a little more expensive'**?",
        options: [
          "很 (hěn)",
          "非常 (fēicháng)",
          "一点儿 (yìdiǎnr)",
          "没有 (méiyǒu)",
        ],
        answerIndex: 2,
        hints: [
          "Degree expressions after 比 + Adj are either 得多 (much more) or this phrase for 'a little more'.",
          "很 and 非常 are banned in 比 comparisons and never go after adjectives.",
        ],
        explanation:
          "**一点儿 (yìdiǎnr)** sits directly after the adjective in a **比** sentence to mean **'a little more …'**: **市中心的房子比郊区贵一点儿**. Trying to insert **很** or **非常** after **比** is a classic grammar trap.",
      },
      {
        id: "neighbourhood-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Why is **郊区比市中心不热闹** grammatically WRONG in Mandarin?",
        options: [
          "You cannot negate a 比 comparison with 不 + Adj; you must switch to 没有.",
          "Because 郊区 must always be placed after 市中心 in every sentence.",
          "Because 热闹 can only describe festivals, never neighbourhoods or cities.",
          "Because every 比 comparison requires inserting 是 before the adjective.",
        ],
        answerIndex: 0,
        hints: [
          "Check how Mandarin translates 'not as … as' (A 没有 B + Adj).",
          "Never write *比…不 + Adj*!",
        ],
        explanation:
          "Mandarin NEVER negates a **比** sentence by placing **不** before the adjective; you must switch to **`A 没有 B (那么) + Adj`**: **郊区没有市中心热闹**. Placing **郊区** first is completely fine — the sole error is *比…不热闹*.",
      },
      {
        id: "neighbourhood-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "How does choosing **热闹 (rènào)** instead of **吵 (chǎo)** change your meaning when describing Chinatown during Chinese New Year?",
        options: [
          "It changes the location from a busy street to a quiet village.",
          "It shifts the sentence from present tense into past-tense regret.",
          "It implies that no buses or MRT trains run near the street.",
          "It portrays the crowd as festive and vibrant rather than irritatingly loud.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the speaker's attitude in 热闹 (positive) versus 吵 (negative).",
          "Think about how examiners judge tone and opinion in reading and writing tasks.",
        ],
        explanation:
          "**热闹 (rènào)** conveys a **positive, festive, lively** attitude, whereas **吵 (chǎo)** signals annoyance ('unpleasantly noisy'). Treating **热闹** and **吵** as interchangeable synonyms causes learners to misread a speaker's attitude.",
      },
      {
        id: "neighbourhood-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Complete the negative comparison: **农村的交通___市中心那么方便，但是自然风景非常美。**",
        options: [
          "比 (bǐ)",
          "没有 (méiyǒu)",
          "离 (lí)",
          "更 (gèng)",
        ],
        answerIndex: 1,
        hints: [
          "Look at the cue word 那么 before 方便 AND the contrast 但是自然风景非常美.",
          "Which word forms the frame A + ___ + B + 那么 + Adj ('not as … as')?",
        ],
        explanation:
          "**没有 (méiyǒu)** completes **`A 没有 B 那么 + Adj`**: **农村的交通没有市中心那么方便** ('Countryside transport is not as convenient as the city centre's'). Picking **比** is a classic trap because **比** never pairs with **那么** and would contradict **但是**.",
      },
      {
        id: "neighbourhood-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Which pair of core nouns unlocks all four high-scoring phrases **___很好**, **___很安静**, **___很方便**, and **___不太方便**?",
        options: [
          "邮局 (post office) and 银行 (bank)",
          "路口 (intersection) and 马路 (road)",
          "环境 (environment) and 交通 (transport)",
          "超市 (supermarket) and 餐厅 (restaurant)",
        ],
        answerIndex: 2,
        hints: [
          "Which broad noun describes quiet, clean surroundings, and which describes convenient buses and MRT?",
          "Look for abstract quality nouns rather than single buildings.",
        ],
        explanation:
          "**环境 (huánjìng — environment)** unlocks **环境很好 / 环境很安静**, and **交通 (jiāotōng — transport)** unlocks **交通很方便 / 交通不太方便**. Listing only individual buildings like **超市** or **邮局** misses these broader evaluative nouns.",
      },
      {
        id: "neighbourhood-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Choose the accurate translation of **'The neighbourhood I live in not only has a great environment, but is also very close to school.'**",
        options: [
          "我住的社区虽然环境很好，而且离学校很近。",
          "我住的社区不但环境很好，而且离学校很近。",
          "我住的社区因为环境很好，但是离学校很近。",
          "我住的社区没有环境很好，而且跟学校很近。",
        ],
        answerIndex: 1,
        hints: [
          "Look for the exact 'not only…, but also…' pair: 不但……而且…….",
          "Verify the distance preposition before 学校 is 离 (not 跟).",
        ],
        explanation:
          "**我住的社区不但环境很好，而且离学校很近。** (Wǒ zhù de shèqū búdàn huánjìng hěn hǎo, érqiě lí xuéxiào hěn jìn.) pairs **不但…而且…** cleanly and uses **离**. Mixing **虽然** with **而且** or **因为** with **但是** is a frequent connective error.",
      },
      {
        id: "neighbourhood-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "local-facilities",
        question: "In **我周末常去图书馆看书、去体育中心游泳**, what makes this sentence stronger for Year 9 & IGCSE assessments?",
        options: [
          "It pairs each neighbourhood facility with a specific activity done there.",
          "It avoids using any time phrases or punctuation marks.",
          "It uses a negative comparison to complain about weekend homework.",
          "It gives step-by-step compass directions from school to home.",
        ],
        answerIndex: 0,
        hints: [
          "Notice what follows 图书馆 (看书) and 体育中心 (游泳).",
          "Compare this with merely listing 我家附近有图书馆和体育中心.",
        ],
        explanation:
          "Adding what you actually do at each venue (**去图书馆看书**, **去体育中心游泳**) upgrades a basic facility list into an authentic, Band 1 description. Don't mistake a weekend leisure sentence for directions or a complaint.",
      },
      {
        id: "neighbourhood-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "distance-li-transport",
        question: "Read: **从我家到购物中心走路只要十分钟，所以周末我常常和朋友去逛街、买衣服。** Which pair of activities does the speaker do at the mall?",
        options: [
          "withdraw cash and mail parcels",
          "see a doctor and borrow books",
          "swim laps and ride a bicycle",
          "browse shops and buy clothes",
        ],
        answerIndex: 3,
        hints: [
          "Decode the two verbs after 去: 逛街 (guàngjiē) and 买衣服 (mǎi yīfu).",
          "Match them naturally with 购物中心 (shopping mall).",
        ],
        explanation:
          "**逛街 (guàngjiē)** means browsing shops / window-shopping and **买衣服 (mǎi yīfu)** means buying clothes. Students occasionally confuse **逛街** with **散步** (strolling in a park) or **取钱** (withdrawing cash at a bank).",
      },
      {
        id: "neighbourhood-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "Identify the sentence that contains a **GRAMMAR ERROR**.",
        options: [
          "郊区没有市中心热闹，但是空气更新鲜。",
          "市中心比郊区非常方便，因为地铁站很多。",
          "虽然马路旁边有点儿吵，但是去学校很近。",
          "我住的社区不但很干净，而且邻居都很友好。",
        ],
        answerIndex: 1,
        hints: [
          "Check every paired connective (虽然…但是…, 不但…而且…) AND check what follows 比!",
          "Remember which intensifier is banned in a 比 comparison.",
        ],
        explanation:
          "**市中心比郊区非常方便** is ungrammatical because **非常** (like **很**) CANNOT be used directly in a **比** sentence — write **市中心比郊区方便得多** instead. All three other sentences use **没有**, **虽然…但是…**, and **不但…而且…** accurately.",
      },
      {
        id: "neighbourhood-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        question: "What does adding **所以生活非常方便** after **我家附近有一家大超市、一个地铁站和一个公园** achieve?",
        options: [
          "It admits a concession that the park is too noisy at night.",
          "It gives a time phrase showing when the supermarket opens.",
          "It provides street directions telling visitors to turn left.",
          "It adds a clear cause-and-effect conclusion about daily life.",
        ],
        answerIndex: 3,
        hints: [
          "所以 (suǒyǐ) means 'so / therefore' and 生活 (shēnghuó) means 'daily life'.",
          "Think about how examiners reward linking facts to an opinion or consequence.",
        ],
        explanation:
          "**所以生活非常方便** ('so daily life is very convenient') turns a plain list of local amenities into a cohesive **cause-and-effect** sentence. Do not confuse **所以** (so/therefore) with a concession marker like **虽然** (although).",
      },
      {
        id: "neighbourhood-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-neighbourhoods",
        question: "Read two students' views:\n- **小华：** 我喜欢住在市中心，虽然房子比较小，有点儿吵，但是去购物中心、电影院和学校都很近，坐地铁十分钟就到了。\n- **美玲：** 我更喜欢住在郊区，因为这里没有市中心那么吵，环境很干净，而且周末可以骑自行车去公园。\nOn which point do Xiao Hua and Mei Ling **AGREE**?",
        options: [
          "Suburban homes are smaller than downtown flats.",
          "Everyone should live far away from any MRT station.",
          "The city centre is noisier than the suburbs.",
          "Cinemas and malls are closer to suburban parks.",
        ],
        answerIndex: 2,
        hints: [
          "Compare what Xiao Hua admits after 虽然 with what Mei Ling states after 因为.",
          "Spot the shared adjective 吵 (noisy) in both quotes!",
        ],
        explanation:
          "Xiao Hua admits the city centre is **有点儿吵** (a bit noisy), and Mei Ling says the suburbs are **没有市中心那么吵** (not as noisy as the city centre), so both agree the city centre is noisier. A common trap is confusing Xiao Hua's **房子比较小** (downtown homes are small) as referring to the suburbs.",
      },
      {
        id: "neighbourhood-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "distance-li-transport",
        question: "Read: **以前我家住在郊区，离学校大概十二公里，每天早上坐公共汽车要四十分钟，堵车的时候更久。今年我们搬到了学校附近的新社区，现在走路只要八分钟！** How much time does the speaker save on a normal traffic-free morning after moving?",
        options: [
          "32 minutes each morning",
          "28 minutes each morning",
          "12 minutes each morning",
          "48 minutes each morning",
        ],
        answerIndex: 0,
        hints: [
          "Extract the old normal bus commute (四十分钟) and the new walking commute (八分钟).",
          "Subtract carefully — do not confuse 十二公里 (12 km distance) with minutes!",
        ],
        explanation:
          "Previously the normal bus ride took **40 minutes (四十分钟)**; now walking takes **8 minutes (八分钟)**, saving **40 − 8 = 32 minutes** every morning. Students often fall for the distractor **12 minutes** by misreading **十二公里** (12 km) or adding 40 + 8 = 48.",
      },
      {
        id: "neighbourhood-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-directions",
        question: "Read this student's draft:\n**① 附近我家有一家医院。 ② 医院离学校很近。 ③ 从学校出来，往右拐在第一个路口。 ④ 医院就在你的左边。**\nWhich TWO sentences contain grammar errors?",
        options: [
          "Sentences ① and ②",
          "Sentences ② and ④",
          "Sentences ③ and ④",
          "Sentences ① and ③",
        ],
        answerIndex: 3,
        hints: [
          "Check ① for the position of 附近 relative to 我家.",
          "Check ③ for Place → Direction → Verb order at the intersection.",
        ],
        explanation:
          "Sentence ① wrongly puts **附近** before **我家** (*附近我家有* → **我家附近有**), and sentence ③ wrongly places **在第一个路口** after **往右拐** (*往右拐在第一个路口* → **在第一个路口往右拐**). Sentences ② (**医院离学校很近**) and ④ (**医院就在你的左边**) are completely accurate.",
      },
      {
        id: "neighbourhood-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-neighbourhoods",
        question: "Read: **农村的空气比市中心新鲜得多，自然风景也很美，而且晚上非常安静；不过，离地铁站和购物中心都很远，看病也不太方便。** Which statement is **NOT** supported by the text?",
        options: [
          "Countryside air is much fresher than downtown air.",
          "Countryside nights are quiet and the scenery is lovely.",
          "It is quick and easy to reach an MRT station there.",
          "Going to see a doctor is not very convenient there.",
        ],
        answerIndex: 2,
        hints: [
          "Read the drawbacks introduced after 不过 (however).",
          "Check what the text says about 地铁站 (MRT station) and 看病 (seeing a doctor).",
        ],
        explanation:
          "After **不过**, the text explicitly states **离地铁站和购物中心都很远** ('very far from MRT stations and malls'), so claiming an MRT station is quick and easy to reach is contradicted. Skipping the contrast marker **不过** is a classic reading comprehension trap.",
      },
      {
        id: "neighbourhood-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "comparing-neighbourhoods",
        question: "A Year 9 student plans an essay comparing **市中心** and **郊区** with: (1) city pro, (2) city con, (3) suburb pro, and (4) future preference. Which Mandarin structure links all four points into a Band 1 paragraph?",
        options: [
          "虽然…有点儿…，但是…；郊区没有市中心那么…，但是更…，所以将来我更想住在…",
          "因为…非常…，而且…；市中心比郊区很…，所以我喜欢…也喜欢…",
          "先一直往前走…，然后过马路…，在第一个路口往左拐…，就在你的右边",
          "我家附近有…，学校对面有…，我家离公园很近，走路只要十分钟",
        ],
        answerIndex: 0,
        hints: [
          "Look for concession (虽然…但是…), negative comparison (没有…那么…), upgrade (更…), and justified preference (所以将来我更想住在…).",
          "Reject any option with *比…很* or off-topic street directions.",
        ],
        explanation:
          "**虽然…有点儿…，但是…；郊区没有市中心那么…，但是更…，所以将来我更想住在…** weaves concession, negative comparison, upgrade, and future preference into one cohesive Band 1 frame. Picking *比…很* or repeating basic *喜欢…也喜欢…* keeps an essay stuck in lower bands.",
      },
      {
        id: "neighbourhood-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "local-facilities",
        question: "Read the email excerpt:\n**大卫：你好！我搬到荷兰村（Holland Village）附近的新社区了。这里离地铁站只有三百米，走路四分钟就到。我家对面有一家大超市和一家银行，旁边还有一个很热闹的食阁。虽然周末晚上有点儿吵，但是交通非常方便，我特别喜欢这里！——小明**\nWhich summary is completely accurate?",
        options: [
          "Xiao Ming lives three kilometres from the MRT station, walks twenty minutes daily, and regrets moving near a quiet food court.",
          "Xiao Ming lives a four-minute walk from the MRT, near a supermarket, bank, and lively food court, and loves how convenient it is.",
          "Xiao Ming moved far into the countryside because Holland Village lacked a supermarket, a bank, and convenient weekend transport.",
          "Xiao Ming lives opposite a quiet library, takes the bus for thirty minutes to Holland Village, and finds weekend nights too dull.",
        ],
        answerIndex: 1,
        hints: [
          "Check four facts: distance to MRT (三百米 / 走路四分钟), nearby places (超市, 银行, 热闹的食阁), drawback (周末晚上有点儿吵), and overall feeling (特别喜欢).",
          "Remember 食阁 (shígé) is a Singapore food court!",
        ],
        explanation:
          "Xiao Ming lives 300 m (**三百米**, a 4-minute walk **走路四分钟**) from the MRT, opposite a supermarket and bank (**超市、银行**), next to a lively food court (**很热闹的食阁**), and loves the convenience (**交通非常方便，特别喜欢这里**) despite slightly noisy weekend evenings. Watch out for confusing **三百米** (300 m) with 3 km or misreading **热闹的食阁** as a quiet library.",
      },
    ],
  },
];

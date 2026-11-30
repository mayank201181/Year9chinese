import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  {
    id: "house-furniture-m1",
    title: "House, Rooms & Furniture — MCQ Paper 1 (Homes, Rooms & Classifiers)",
    questions: [
      {
        id: "house-furniture-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "house-types-rooms",
        question: "What does **公寓 (gōngyù)** mean in English?",
        options: [
          "apartment / condo",
          "detached house / villa",
          "swimming pool",
          "traditional courtyard",
        ],
        answerIndex: 0,
        hints: [
          "This is the most common type of high-rise residence in Singapore.",
          "Contrast it with 别墅 (biéshù), which means a detached house or villa.",
        ],
        explanation:
          "**公寓 (gōngyù)** means apartment / condo (e.g. 我家住在新加坡的一套公寓里). A detached house or villa is **别墅 (biéshù)**, not 公寓.",
      },
      {
        id: "house-furniture-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "house-types-rooms",
        question: "Which room is **书房 (shūfáng)**?",
        options: [
          "the kitchen",
          "the study room",
          "the living room",
          "the dining room",
        ],
        answerIndex: 1,
        hints: [
          "Break the compound into two roots: 书 (shū = book) + 房 (fáng = room).",
          "Kitchen is 厨房 (chúfáng); living room is 客厅 (kètīng).",
        ],
        explanation:
          "**书房 (shūfáng)** literally means 'book room' — the study room. Kitchen is **厨房 (chúfáng)** and living room is **客厅 (kètīng)**.",
      },
      {
        id: "house-furniture-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "house-types-rooms",
        question: "Choose the correct sentence for 'My family lives in a detached house (villa).'",
        options: [
          "我家住别墅里。",
          "我家别墅里住在。",
          "我家住在别墅里。",
          "我家是住别墅里。",
        ],
        answerIndex: 2,
        hints: [
          "Remember the fixed verb-preposition pair for 'to live in/at'.",
          "Never omit 在 after 住, and never add 是 before 住.",
        ],
        explanation:
          "**我家住在别墅里。** (Wǒ jiā zhù zài biéshù lǐ.) correctly uses **住在 (zhù zài)** before the place. Dropping 在 (*我家住别墅里*) or adding 是 (*我家是住…*) is ungrammatical.",
      },
      {
        id: "house-furniture-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question: "Which measure word correctly counts bedrooms in **我家有三___卧室**?",
        options: [
          "张 (zhāng)",
          "把 (bǎ)",
          "层 (céng)",
          "间 (jiān)",
        ],
        answerIndex: 3,
        hints: [
          "Look for the dedicated classifier used for rooms inside a house.",
          "层 counts storeys/floors of a building, whereas 张 and 把 are for furniture.",
        ],
        explanation:
          "**间 (jiān)** is the specific classifier for rooms: **三间卧室** (sān jiān wòshì — three bedrooms). **层 (céng)** counts storeys/floors, not individual rooms.",
      },
      {
        id: "house-furniture-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question: "Complete the sentence accurately: **我们的房子有___层，我的卧室在___楼。**",
        options: [
          "两；二",
          "二；两",
          "两；两",
          "二；二",
        ],
        answerIndex: 0,
        hints: [
          "Check which blank sits directly before a measure word counting quantity (storeys).",
          "Ordinal floor labels (like '2nd floor' on a lift button) use 二, whereas quantities before classifiers use 两.",
        ],
        explanation:
          "**两；二** gives **有两层** (two storeys — quantity before measure word 层 uses 两) and **在二楼** (on the 2nd floor — ordinal floor number uses 二).",
      },
      {
        id: "house-furniture-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "house-types-rooms",
        question: "What is the meaning of **楼上 (lóushàng)** and **楼下 (lóuxià)**?",
        options: [
          "front garden / back garden",
          "upstairs / downstairs",
          "big room / small room",
          "living room / dining room",
        ],
        answerIndex: 1,
        hints: [
          "Look at the two direction roots: 上 (shàng = up) and 下 (xià = down).",
          "楼 (lóu) refers to floors/storeys of a building.",
        ],
        explanation:
          "**楼上 (lóushàng)** means upstairs and **楼下 (lóuxià)** means downstairs (e.g. 楼上有三间卧室，楼下有客厅和厨房).",
      },
      {
        id: "house-furniture-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question: "Which room name translates as **balcony**?",
        options: [
          "花园 (huāyuán)",
          "客厅 (kètīng)",
          "阳台 (yángtái)",
          "卫生间 (wèishēngjiān)",
        ],
        answerIndex: 2,
        hints: [
          "Literally 'sun platform' — 阳 (yáng = sun) + 台 (tái = platform).",
          "花园 means garden and 客厅 means living room.",
        ],
        explanation:
          "**阳台 (yángtái)** means balcony (literally 'sun platform'). **花园 (huāyuán)** is garden, **客厅 (kètīng)** is living room, and **卫生间 (wèishēngjiān)** is bathroom.",
      },
      {
        id: "house-furniture-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "furniture-measure-words",
        question: "Which classifier matches **床 (chuáng — bed)** and **书桌 (shūzhuō — desk)**?",
        options: [
          "把 (bǎ)",
          "台 (tái)",
          "间 (jiān)",
          "张 (zhāng)",
        ],
        answerIndex: 3,
        hints: [
          "Think of the classifier for flat horizontal surfaces.",
          "把 is for chairs, 台 is for electrical appliances, and 间 is for rooms.",
        ],
        explanation:
          "**张 (zhāng)** is used for furniture with a flat top surface: **一张床** (yì zhāng chuáng) and **一张书桌** (yì zhāng shūzhuō).",
      },
      {
        id: "house-furniture-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question: "Choose the correct Mandarin phrase for **two chairs**.",
        options: [
          "两把椅子 (liǎng bǎ yǐzi)",
          "二把椅子 (èr bǎ yǐzi)",
          "两张椅子 (liǎng zhāng yǐzi)",
          "两台椅子 (liǎng tái yǐzi)",
        ],
        answerIndex: 0,
        hints: [
          "First check the classifier for chairs (gripped backrest).",
          "Then apply the 二 vs 两 rule before a measure word.",
        ],
        explanation:
          "**两把椅子 (liǎng bǎ yǐzi)** uses both **两** before a classifier and **把 (bǎ)** for chairs. *二把椅子* violates the 两 rule, and 张/台 do not match chairs.",
      },
      {
        id: "house-furniture-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question: "Which group of items ALL take the measure word **台 (tái)**?",
        options: [
          "床、书桌、沙发",
          "电脑、电视、空调",
          "衣柜、书架、桌子",
          "椅子、台灯、镜子",
        ],
        answerIndex: 1,
        hints: [
          "台 (tái) is the classifier for electrical machines and appliances.",
          "Check which list contains only items you plug into electricity.",
        ],
        explanation:
          "**电脑、电视、空调** (diànnǎo, diànshì, kōngtiáo — computer, TV, air-conditioner) are all electrical appliances taking **台 (tái)**. 床/书桌 take 张 and 椅子 takes 把.",
      },
      {
        id: "house-furniture-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question: "What is the tone-marked Pinyin and meaning of **衣柜**?",
        options: [
          "shūjià — bookshelf",
          "táidēng — desk lamp",
          "yīguì — wardrobe",
          "shāfā — sofa",
        ],
        answerIndex: 2,
        hints: [
          "Look at the first character: 衣 (yī) as in 衣服 (clothes).",
          "柜 (guì) means cabinet or cupboard.",
        ],
        explanation:
          "**衣柜 (yīguì)** literally means 'clothes cabinet' — a wardrobe (一个衣柜). Bookshelf is **书架 (shūjià)** and desk lamp is **台灯 (táidēng)**.",
      },
      {
        id: "house-furniture-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question: "Which sentence uses **又…又… (yòu… yòu…)** correctly?",
        options: [
          "我的卧室又小又舒服。",
          "我的客厅又贵又明亮。",
          "这间厨房又干净又乱。",
          "我的卧室又大又明亮。",
        ],
        answerIndex: 3,
        hints: [
          "又…又… must link two adjectives with the SAME positive or negative tone.",
          "Eliminate any option that mixes a positive trait with a negative or contradictory trait.",
        ],
        explanation:
          "**我的卧室又大又明亮。** (Wǒ de wòshì yòu dà yòu míngliàng — My bedroom is both big and bright) pairs two positive qualities. Mixing 小+舒服 or 干净+乱 breaks the 又…又… rule.",
      },
      {
        id: "house-furniture-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question: "What is the precise classifier for **台灯 (táidēng — desk lamp)**?",
        options: [
          "盏 (zhǎn)",
          "栋 (dòng)",
          "间 (jiān)",
          "层 (céng)",
        ],
        answerIndex: 0,
        hints: [
          "栋, 间, and 层 all count buildings, rooms, or storeys.",
          "Think of the specialised classifier used for lamps and lights.",
        ],
        explanation:
          "**盏 (zhǎn)** is the precise classifier for lamps: **一盏台灯** (yì zhǎn táidēng). **栋** counts buildings, **间** counts rooms, and **层** counts storeys.",
      },
      {
        id: "house-furniture-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question: "Which sentence uses Chinese listing punctuation and **和 (hé)** accurately?",
        options: [
          "楼下有客厅和厨房和餐厅。",
          "楼下有客厅、厨房和餐厅。",
          "楼下有客厅，厨房，餐厅。",
          "楼下和客厅、厨房有餐厅。",
        ],
        answerIndex: 1,
        hints: [
          "Between listed nouns in Chinese, use the enumeration comma (顿号 、).",
          "Place 和 (hé) ONLY before the final noun in the list.",
        ],
        explanation:
          "**楼下有客厅、厨房和餐厅。** (Lóuxià yǒu kètīng, chúfáng hé cāntīng.) uses **、** between the first two nouns and **和** before the last item only.",
      },
      {
        id: "house-furniture-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "furniture-measure-words",
        question: "Read: **我的书房虽然不大，但是有一张白色的大书桌和一个很大的书架。** Which statement is true?",
        options: [
          "The study is large and empty.",
          "The desk is black and small.",
          "The study is not big, yet has a large white desk and big bookshelf.",
          "There are two white desks and two bookshelves in the bedroom.",
        ],
        answerIndex: 2,
        hints: [
          "Break the sentence at 虽然…，但是… ('although…, still/but…').",
          "Check the room name (书房), colour (白色), and quantities (一张, 一个).",
        ],
        explanation:
          "**书房 (shūfáng)** is the study, **虽然不大** means 'although not big', and it contains **一张白色的大书桌** (a large white desk) and **一个很大的书架** (a very big bookshelf).",
      },
      {
        id: "house-furniture-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question:
          "Choose the home nouns that match both classifiers accurately: **这套___在十二楼，而那栋___有两层。**",
        options: [
          "别墅 (biéshù)；公寓 (gōngyù)",
          "客厅 (kètīng)；卧室 (wòshì)",
          "书房 (shūfáng)；厨房 (chúfáng)",
          "公寓 (gōngyù)；别墅 (biéshù)",
        ],
        answerIndex: 3,
        hints: [
          "Check which residential classifier goes with a high-rise flat versus a detached building.",
          "套 (tào) counts apartments/flats, while 栋 (dòng) counts standalone buildings/villas.",
        ],
        explanation:
          "**公寓 (gōngyù)；别墅 (biéshù)** matches **套 (tào)** with an apartment on the 12th floor (**这套公寓**) and **栋 (dòng)** with a two-storey villa (**那栋别墅**). Swapping them (*一套别墅 / 一栋公寓*) is a frequent classifier trap.",
      },
      {
        id: "house-furniture-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question:
          "Which phrase translates **'a blue wardrobe'** using standard neutral Mandarin word order and the exact classifier?",
        options: [
          "一张蓝色的衣柜 (yì zhāng lánsè de yīguì)",
          "一个蓝色的衣柜 (yí gè lánsè de yīguì)",
          "一把蓝色的衣柜 (yì bǎ lánsè de yīguì)",
          "一台蓝色的衣柜 (yì tái lánsè de yīguì)",
        ],
        answerIndex: 1,
        hints: [
          "Follow Number + Measure Word + Colour + 的 + Noun.",
          "Boxy storage items such as wardrobes (衣柜) and bookshelves (书架) take 个 (gè).",
        ],
        explanation:
          "**一个蓝色的衣柜 (yí gè lánsè de yīguì)** pairs boxy storage (**衣柜**) with **个 (gè)** in neutral **`Number + MW + Colour + 的 + Noun`** order. Choosing **张** (flat tops), **把** (chairs), or **台** (appliances) misclassifies a wardrobe.",
      },
      {
        id: "house-furniture-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "house-types-rooms",
        question:
          "Using Chinese compound meaning clues, which room name literally means **'meal hall / dining room'**?",
        options: [
          "饭厅 (fàntīng)",
          "客厅 (kètīng)",
          "书房 (shūfáng)",
          "阳台 (yángtái)",
        ],
        answerIndex: 0,
        hints: [
          "Look for the character meaning 'meal / cooked rice' combined with 厅 (hall).",
          "客 means guest, 书 means book, and 阳 means sun.",
        ],
        explanation:
          "**饭厅 (fàntīng)** combines **饭** (meal) + **厅** (hall) to mean dining room (also **餐厅 cāntīng**). A common mix-up is confusing it with **客厅 (kètīng)**, which literally means 'guest hall' (living room).",
      },
      {
        id: "house-furniture-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question:
          "Which phrase pairs **镜子 (jìngzi — mirror)** and **窗户 (chuānghu — window)** with their exact classifiers?",
        options: [
          "一张镜子、一把窗户",
          "一台镜子、一盏窗户",
          "一间镜子、一层窗户",
          "一面镜子、一扇窗户",
        ],
        answerIndex: 3,
        hints: [
          "Mirrors take the classifier for flat vertical surfaces (面), and windows/doors take the hinged-panel classifier (扇).",
          "Eliminate pairs that use room/storey classifiers (间, 层) or appliance/lamp classifiers (台, 盏).",
        ],
        explanation:
          "**一面镜子、一扇窗户** (yí miàn jìngzi, yí shàn chuānghu) uses **面 (miàn)** for vertical flat panes like mirrors and **扇 (shàn)** for windows. Students often over-generalise **张** or **把** onto every household object.",
      },
      {
        id: "house-furniture-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "house-types-rooms",
        question:
          "Read: **爷爷奶奶住在一栋两层的房子里。楼下有客厅、餐厅和厨房；楼上有三间卧室和两间卫生间。** How many rooms are listed **upstairs (楼上)** in total?",
        options: [
          "three rooms in total",
          "four rooms in total",
          "five rooms in total",
          "six rooms in total",
        ],
        answerIndex: 2,
        hints: [
          "Focus strictly on the clause after 楼上有 (upstairs there are…).",
          "Add the bedrooms (三间卧室) and bathrooms (两间卫生间) together.",
        ],
        explanation:
          "The upstairs clause states **楼上有三间卧室和两间卫生间** (3 bedrooms + 2 bathrooms = **five rooms in total**). A common slip is counting only the **three** downstairs rooms or only the three bedrooms while forgetting **两间卫生间**.",
      },
    ],
  },
  {
    id: "house-furniture-m2",
    title: "House, Rooms & Furniture — MCQ Paper 2 (Position Words & 有 vs 在)",
    questions: [
      {
        id: "house-furniture-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "position-words-you-zai",
        question: "What does **旁边 (pángbiān)** mean?",
        options: [
          "behind",
          "inside",
          "underneath",
          "next to / beside",
        ],
        answerIndex: 3,
        hints: [
          "Compare it with 后面 (behind), 里面 (inside), and 下面 (under).",
          "Example: 书桌在窗户旁边。",
        ],
        explanation:
          "**旁边 (pángbiān)** means next to / beside (e.g. 窗户旁边 = next to the window). Behind is **后面 (hòumiàn)** and inside is **里面 (lǐmiàn)**.",
      },
      {
        id: "house-furniture-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "position-words-you-zai",
        question: "How do you say **'on top of the desk'** in Mandarin?",
        options: [
          "书桌上面 (shūzhuō shàngmiàn)",
          "上面书桌 (shàngmiàn shūzhuō)",
          "书桌下面 (shūzhuō xiàmiàn)",
          "下面书桌 (xiàmiàn shūzhuō)",
        ],
        answerIndex: 0,
        hints: [
          "In Mandarin, position words ALWAYS go AFTER the reference noun.",
          "上面 means on top of; 下面 means under.",
        ],
        explanation:
          "**书桌上面 (shūzhuō shàngmiàn)** places the position word **上面** after the reference noun **书桌**. Putting 上面 before 书桌 is English word order and ungrammatical.",
      },
      {
        id: "house-furniture-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question: "Choose the grammatically correct Mandarin translation of **'There is a computer on the desk.'**",
        options: [
          "在书桌上面有一台电脑。",
          "书桌上面有一台电脑。",
          "有一台电脑在书桌上面。",
          "上面书桌有一台电脑。",
        ],
        answerIndex: 1,
        hints: [
          "Use the PYO existence template: Place + 有 + (Number + MW) + Object.",
          "Never add 在 at the start of a 有 existence sentence!",
        ],
        explanation:
          "**书桌上面有一台电脑。** (Shūzhuō shàngmiàn yǒu yì tái diànnǎo.) follows **`Place + 有 + Object`**. Adding **在** at the beginning (*在书桌上面有…*) is a classic learner error.",
      },
      {
        id: "house-furniture-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question: "Choose the grammatically correct Mandarin translation of **'My computer is on the desk.'**",
        options: [
          "我的电脑是在书桌上面。",
          "书桌上面在我的电脑。",
          "我的电脑在书桌上面。",
          "我的电脑有书桌上面。",
        ],
        answerIndex: 2,
        hints: [
          "This locates a specific/known object → use OZP: Object + 在 + Place.",
          "Remember: 在 already means 'is located at', so NEVER put 是 before 在!",
        ],
        explanation:
          "**我的电脑在书桌上面。** (Wǒ de diànnǎo zài shūzhuō shàngmiàn.) follows **`Object + 在 + Place`**. Never add **是** before **在**, and never swap Object and Place around 在.",
      },
      {
        id: "house-furniture-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question: "Which sentence correctly expresses **'between the bed and the wardrobe'**?",
        options: [
          "中间床和衣柜",
          "床中间和衣柜",
          "床和中间衣柜",
          "床和衣柜中间",
        ],
        answerIndex: 3,
        hints: [
          "In Mandarin, 中间 (zhōngjiān) acts just like any other position word.",
          "Place 中间 AFTER both reference nouns joined by 和: A 和 B 中间.",
        ],
        explanation:
          "**床和衣柜中间** (chuáng hé yīguì zhōngjiān) follows **`A 和 B 中间`** ('in the middle of A and B'). Putting 中间 before or between the nouns is wrong.",
      },
      {
        id: "house-furniture-m2-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "position-words-you-zai",
        question: "What is the opposite of **前面 (qiánmiàn — in front of)**?",
        options: [
          "后面 (hòumiàn)",
          "外面 (wàimiàn)",
          "左边 (zuǒbiān)",
          "下面 (xiàmiàn)",
        ],
        answerIndex: 0,
        hints: [
          "前 means front; look for the character meaning 'back / behind'.",
          "外面 is opposite to 里面; 下面 is opposite to 上面.",
        ],
        explanation:
          "**后面 (hòumiàn — behind)** is the direct opposite of **前面 (qiánmiàn — in front of)**. Outside is **外面 (wàimiàn)** and below is **下面 (xiàmiàn)**.",
      },
      {
        id: "house-furniture-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question: "Which verb correctly completes **书架___床的左边** ('The bookshelf is to the left of the bed')?",
        options: [
          "有 (yǒu)",
          "在 (zài)",
          "是 (shì)",
          "住 (zhù)",
        ],
        answerIndex: 1,
        hints: [
          "Look at what comes FIRST in the sentence: the object (书架), not the location.",
          "Object + ___ + Place requires the location verb.",
        ],
        explanation:
          "**在 (zài)** completes **`Object + 在 + Place`**: **书架在床的左边** (Shūjià zài chuáng de zuǒbiān). **有** would require the Place first (床的左边有一个书架).",
      },
      {
        id: "house-furniture-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question: "Which verb correctly completes **衣柜里面___很多校服** ('Inside the wardrobe there are many school uniforms')?",
        options: [
          "在 (zài)",
          "是 (shì)",
          "有 (yǒu)",
          "住 (zhù)",
        ],
        answerIndex: 2,
        hints: [
          "Look at what comes FIRST: a Place (衣柜里面), followed by an indefinite quantity (很多校服).",
          "Place + ___ + Object uses the existence verb.",
        ],
        explanation:
          "**有 (yǒu)** completes **`Place + 有 + Object`**: **衣柜里面有很多校服** (Yīguì lǐmiàn yǒu hěn duō xiàofú — Inside the wardrobe there are many school uniforms).",
      },
      {
        id: "house-furniture-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question: "Read: **书桌的左边是床，书桌的右边是书架。** Where is the desk (**书桌**)?",
        options: [
          "directly underneath the bed",
          "inside the wooden bookshelf",
          "outside the bedroom window",
          "between the bed and bookshelf",
        ],
        answerIndex: 3,
        hints: [
          "Sketch the left-to-right order: Bed — Desk — Bookshelf.",
          "床 is on the left (左边) of 书桌, and 书架 is on the right (右边) of 书桌.",
        ],
        explanation:
          "Since the bed (**床**) is to the left (**左边**) of the desk (**书桌**) and the bookshelf (**书架**) is to the right (**右边**), the desk is **between the bed and the bookshelf** (床和书架中间).",
      },
      {
        id: "house-furniture-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question: "How do you rewrite **床下面有一双运动鞋** as a **在** sentence?",
        options: [
          "运动鞋在床下面。",
          "床在运动鞋下面。",
          "运动鞋在下面床。",
          "在床下面运动鞋。",
        ],
        answerIndex: 0,
        hints: [
          "Keep the reference noun + position word intact: 床下面.",
          "Put the object (运动鞋) before 在, and the place (床下面) after 在.",
        ],
        explanation:
          "**运动鞋在床下面。** (Yùndòngxié zài chuáng xiàmiàn — The trainers are under the bed) moves **运动鞋** before **在** and keeps **床下面** after **在**. Writing *床在运动鞋下面* flips the meaning upside down!",
      },
      {
        id: "house-furniture-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question: "What does **窗户外面有一个漂亮的花园** mean?",
        options: [
          "Inside the window there is a blue curtain.",
          "Outside the window there is a pretty garden.",
          "Next to the garden there is a big window.",
          "Behind the sofa there is a clean balcony.",
        ],
        answerIndex: 1,
        hints: [
          "Decode each chunk: 窗户 (window) + 外面 (outside) + 有 (there is) + 漂亮的花园.",
          "Note that 外面 means outside, the opposite of 里面.",
        ],
        explanation:
          "**窗户外面 (chuānghu wàimiàn)** means 'outside the window', and **有一个漂亮的花园** means 'there is a pretty garden'.",
      },
      {
        id: "house-furniture-m2-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "position-words-you-zai",
        question: "Which sentence contains a grammar mistake?",
        options: [
          "沙发前面有一张小桌子。",
          "我的台灯在书桌上面。",
          "在我的卧室里有一张大床。",
          "床和衣柜中间有一把椅子。",
        ],
        answerIndex: 2,
        hints: [
          "Check all three 有 sentences and the one 在 sentence against the PYO / OZP templates.",
          "Remember the strict rule: never put 在 before the Place in a Place + 有 + Object sentence!",
        ],
        explanation:
          "**在我的卧室里有一张大床。** is incorrect because **在** must NOT precede the place in an existence (**有**) sentence. Write **我的卧室里有一张大床。** (Wǒ de wòshì lǐ yǒu yì zhāng dà chuáng.)",
      },
      {
        id: "house-furniture-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question: "Read: **电脑在台灯的右边。** Therefore, where is the desk lamp (**台灯**)?",
        options: [
          "台灯在电脑的右边。",
          "台灯在电脑的下面。",
          "台灯在电脑的后面。",
          "台灯在电脑的左边。",
        ],
        answerIndex: 3,
        hints: [
          "Draw the two items side by side: if the computer is to the right of the lamp, which side of the computer is the lamp on?",
          "The opposite of 右边 (right) is 左边 (left).",
        ],
        explanation:
          "If the computer (**电脑**) is to the right (**右边**) of the lamp (**台灯**), then **台灯在电脑的左边** (Táidēng zài diànnǎo de zuǒbiān — the lamp is to the left of the computer).",
      },
      {
        id: "house-furniture-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question: "What does **沙发对面有一台大电视** tell us about the TV?",
        options: [
          "It is opposite the sofa.",
          "It is underneath the sofa.",
          "It is inside the wardrobe.",
          "It is behind the armchair.",
        ],
        answerIndex: 0,
        hints: [
          "Look closely at the position word 对面 (duìmiàn).",
          "对面 means 'facing / opposite / across from'.",
        ],
        explanation:
          "**对面 (duìmiàn)** means opposite / facing across from: **沙发对面有一台大电视** (Shāfā duìmiàn yǒu yì tái dà diànshì — Opposite the sofa there is a big TV).",
      },
      {
        id: "house-furniture-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "position-words-you-zai",
        question: "A room plan says: **门在南边，床在窗户旁边，书桌在床和书架中间，椅子在书桌前面。** Which item is directly in front of the desk?",
        options: [
          "the bed (床)",
          "the chair (椅子)",
          "the bookshelf (书架)",
          "the window (窗户)",
        ],
        answerIndex: 1,
        hints: [
          "Scan the final clause: 椅子在书桌前面。",
          "Remember Object + 在 + Reference Noun + 前面 means the Object is in front of the Reference Noun.",
        ],
        explanation:
          "**椅子在书桌前面** (Yǐzi zài shūzhuō qiánmiàn) states directly that **the chair (椅子)** is in front of the desk (**书桌**).",
      },
      {
        id: "house-furniture-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "Mandarin allows a short one-character position word after a noun (dropping **面**). Which short phrase correctly means **'inside the kitchen'**?",
        options: [
          "里厨房 (lǐ chúfáng)",
          "厨房外 (chúfáng wài)",
          "厨房里 (chúfáng lǐ)",
          "厨房上 (chúfáng shàng)",
        ],
        answerIndex: 2,
        hints: [
          "Even in short forms, the position character MUST stay AFTER the noun.",
          "里 means inside, 外 means outside, and 上 means on top of.",
        ],
        explanation:
          "**厨房里 (chúfáng lǐ)** shortens **厨房里面** by keeping **里** after **厨房**. Placing **里** before the noun (*里厨房*) copies English preposition order, and **厨房外** means outside the kitchen.",
      },
      {
        id: "house-furniture-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "You already mentioned your schoolbag (**我的书包**), and your friend asks where it is. Which answer is natural and error-free?",
        options: [
          "我的书包在椅子下面。",
          "椅子下面有一个书包。",
          "我的书包是在椅子下面。",
          "在椅子下面有我的书包。",
        ],
        answerIndex: 0,
        hints: [
          "When locating a specific, already-known object, start with the Object + 在 + Place.",
          "Watch out for the forbidden 是 before 在 and the forbidden 在 before 有.",
        ],
        explanation:
          "**我的书包在椅子下面。** (Wǒ de shūbāo zài yǐzi xiàmiàn.) follows **`Object + 在 + Place`** to locate a known item. Adding **是** before **在** (*我的书包是在…*) is a classic English-transfer trap, while **椅子下面有一个书包** introduces an indefinite bag.",
      },
      {
        id: "house-furniture-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "Read carefully: **小桌子在沙发前面，书架在沙发后面。** Where is the sofa (**沙发**)?",
        options: [
          "directly in front of the small table",
          "directly behind the wooden bookshelf",
          "underneath the small living-room table",
          "between the small table and bookshelf",
        ],
        answerIndex: 3,
        hints: [
          "Picture the front-to-back line: Small table — Sofa — Bookshelf.",
          "The table is in front (前面) of the sofa and the bookshelf is behind (后面) it.",
        ],
        explanation:
          "With the small table (**小桌子**) in front of (**前面**) the sofa and the bookshelf (**书架**) behind (**后面**) it, the sofa sits **between the small table and bookshelf** (**小桌子和书架中间**). Learners often flip **前面** and **后面** when reading relative positions.",
      },
      {
        id: "house-furniture-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "position-words-you-zai",
        question:
          "A student wants to translate **'The wardrobe is behind the door.'** Which sentence avoids EVERY spatial grammar trap?",
        options: [
          "衣柜是在门后面。",
          "门后面在衣柜。",
          "衣柜在门后面。",
          "衣柜在后面门。",
        ],
        answerIndex: 2,
        hints: [
          "Use Object + 在 + Reference Noun + Position Word.",
          "Remember: never add 是 before 在, never swap Object and Place, and never put 后面 before 门.",
        ],
        explanation:
          "**衣柜在门后面。** (Yīguì zài mén hòumiàn.) uses **`Object + 在 + Place`** with **后面** after **门**. Writing *衣柜是在门后面* wrongly inserts **是** before **在**, and *后面门* uses English word order.",
      },
      {
        id: "house-furniture-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "position-words-you-zai",
        question:
          "Read this bedroom plan: **床在房间右边，窗户在床的对面，书桌在窗户下面，台灯在书桌上面。** Which two items are on the **same side** of the room as the window (**窗户**)?",
        options: [
          "the bed (床) and the desk (书桌)",
          "the desk (书桌) and the desk lamp (台灯)",
          "the bed (床) and the desk lamp (台灯)",
          "the bed (床) and the right-hand wall",
        ],
        answerIndex: 1,
        hints: [
          "窗户在床的对面 means the window is on the OPPOSITE side from the bed.",
          "Trace what sits below the window (窗户下面) and what sits on top of that item.",
        ],
        explanation:
          "Because the desk (**书桌**) is under the window (**窗户下面**) and the desk lamp (**台灯**) is on the desk (**书桌上面**), **the desk (书桌) and the desk lamp (台灯)** share the window side. Students who miss **对面** (opposite) wrongly group the bed with the window.",
      },
    ],
  },
  {
    id: "house-furniture-m3",
    title: "House, Rooms & Furniture — MCQ Paper 3 (Comparisons, Opinions & Writing)",
    questions: [
      {
        id: "house-furniture-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question: "Choose the grammatically correct sentence for **'My bedroom is bigger than my younger brother's.'**",
        options: [
          "我的卧室比弟弟的很大。",
          "我的卧室比弟弟的非常大。",
          "我的卧室比弟弟的大。",
          "我的卧室大比弟弟的。",
        ],
        answerIndex: 2,
        hints: [
          "Follow the 比 template: A + 比 + B + Adjective.",
          "NEVER place 很 or 非常 directly before the adjective in a 比 sentence!",
        ],
        explanation:
          "**我的卧室比弟弟的大。** (Wǒ de wòshì bǐ dìdi de dà.) follows **`A 比 B + Adj`** cleanly without **很** or **非常**, and omits the repeated noun after 弟弟的.",
      },
      {
        id: "house-furniture-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question: "How do you say **'The living room is much brighter than the study'**?",
        options: [
          "客厅比书房很明亮。",
          "客厅比书房明亮一点儿。",
          "客厅比书房有点儿明亮。",
          "客厅比书房明亮得多。",
        ],
        answerIndex: 3,
        hints: [
          "To intensify a 比 comparison ('much more…'), place a degree complement AFTER the adjective.",
          "一点儿 means 'a little more', whereas 得多 means 'much more'.",
        ],
        explanation:
          "**客厅比书房明亮得多。** (Kètīng bǐ shūfáng míngliàng de duō.) places **得多** after **明亮** to mean 'much brighter'. **一点儿** only means 'a little brighter', and **很** is forbidden after 比.",
      },
      {
        id: "house-furniture-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question: "What does **我的卧室没有客厅那么大** mean?",
        options: [
          "My bedroom is not as big as the living room.",
          "My bedroom has no living room inside it.",
          "My bedroom is bigger than the living room.",
          "The living room is smaller than my bedroom.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the comparative structure A + 没有 + B + (那么) + Adjective.",
          "Here 没有 does NOT mean 'does not have'; it negates a comparison ('not as … as').",
        ],
        explanation:
          "**A 没有 B (那么) + Adj** means 'A is not as [adj] as B': **我的卧室没有客厅那么大** (Wǒ de wòshì méiyǒu kètīng nàme dà — My bedroom is not as big as the living room).",
      },
      {
        id: "house-furniture-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question: "Which sentence uses **有点儿 (yǒudiǎnr)** correctly?",
        options: [
          "厨房小有点儿。",
          "厨房有点儿小。",
          "厨房比客厅有点儿大。",
          "客厅有点儿非常宽敞。",
        ],
        answerIndex: 1,
        hints: [
          "有点儿 means 'a little bit' (usually with a mild complaint/undesired adjective) and goes BEFORE the adjective.",
          "After an adjective in comparisons, use 一点儿 (大一点儿), never 有点儿.",
        ],
        explanation:
          "**厨房有点儿小。** (Chúfáng yǒudiǎnr xiǎo — The kitchen is a bit small) places **有点儿** directly BEFORE the negative/limiting adjective **小**. It never goes after an adjective or inside a 比 comparison.",
      },
      {
        id: "house-furniture-m3-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ideal-home-writing",
        question: "Which pair of connectives fits: **___我的房间很小，___非常干净舒服。**",
        options: [
          "因为……所以……",
          "不但……而且……",
          "虽然……但是……",
          "如果……就……",
        ],
        answerIndex: 2,
        hints: [
          "Notice the contrast: small (limiting) vs very clean and comfortable (positive).",
          "Which pair translates 'Although…, still/but…'?",
        ],
        explanation:
          "**虽然……但是……** (suīrán… dànshì… — although…, but…) connects two contrasting ideas: **虽然我的房间很小，但是非常干净舒服。**",
      },
      {
        id: "house-furniture-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question: "How do you say **'a big villa with a garden'** in natural Mandarin word order?",
        options: [
          "一栋大别墅有花园",
          "一栋别墅大有花园的",
          "一栋花园有的大别墅",
          "一栋有花园的大别墅",
        ],
        answerIndex: 3,
        hints: [
          "In Mandarin, ALL noun modifiers (including 'that has a garden') go BEFORE the noun with 的.",
          "Keep 'has a garden' as 有花园 + 的 right before 大别墅.",
        ],
        explanation:
          "**一栋有花园的大别墅** (yí dòng yǒu huāyuán de dà biéshù) places the modifier **有花园的** BEFORE the head noun **大别墅**.",
      },
      {
        id: "house-furniture-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question: "Read: **我最喜欢客厅，因为晚上可以跟家人一起看电视、聊天儿。** Why does the speaker love the living room most?",
        options: [
          "They can watch TV and chat with family there in the evening.",
          "It is the quietest room for doing maths homework alone.",
          "It has three beds and a big study desk next to the door.",
          "They enjoy cooking dinner there with their grandparents.",
        ],
        answerIndex: 0,
        hints: [
          "Decode the clause after 因为 (because): 跟家人一起看电视、聊天儿.",
          "看电视 = watch TV; 聊天儿 = chat.",
        ],
        explanation:
          "**跟家人一起看电视、聊天儿** (gēn jiārén yìqǐ kàn diànshì, liáotiānr) means watching TV and chatting with family together in the evening (**晚上**).",
      },
      {
        id: "house-furniture-m3-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ideal-home-writing",
        question: "What does **收拾房间 (shōushi fángjiān)** mean?",
        options: [
          "to paint the room",
          "to tidy up the room",
          "to move to a new house",
          "to buy new furniture",
        ],
        answerIndex: 1,
        hints: [
          "Example: 我每个星期天都收拾我的卧室。",
          "Moving house is 搬家 (bānjiā).",
        ],
        explanation:
          "**收拾房间 (shōushi fángjiān)** means to tidy up the room. Moving house is **搬家 (bānjiā)** and buying furniture is **买家具 (mǎi jiājù)**.",
      },
      {
        id: "house-furniture-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question: "Which sentence expresses a **future dream home** for an IGCSE writing task?",
        options: [
          "去年我们搬家到了一套新公寓。",
          "现在我家住在新加坡的八楼。",
          "将来我想住在一栋靠海的别墅里。",
          "昨天我在卧室里收拾了书桌。",
        ],
        answerIndex: 2,
        hints: [
          "Look for the future time marker 将来 (jiānglái — in the future) and 想 (want to).",
          "去年 (last year) and 昨天 (yesterday) are past; 现在 (now) is present.",
        ],
        explanation:
          "**将来我想住在一栋靠海的别墅里。** (Jiānglái wǒ xiǎng zhù zài yí dòng kào hǎi de biéshù lǐ — In the future I want to live in a seaside villa) clearly uses the future time marker **将来**.",
      },
      {
        id: "house-furniture-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question: "What is the meaning of **宽敞 (kuānchang)** when describing a room?",
        options: [
          "messy and dark",
          "narrow and noisy",
          "traditional and old",
          "spacious and roomy",
        ],
        answerIndex: 3,
        hints: [
          "Look at the first character 宽 (kuān = wide).",
          "Often paired in 又宽敞又明亮 (both spacious and bright).",
        ],
        explanation:
          "**宽敞 (kuānchang)** means spacious / roomy (e.g. 客厅又宽敞又明亮 — The living room is both spacious and bright).",
      },
      {
        id: "house-furniture-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question: "Read: **姐姐的卧室比我的整齐得多，但是我的卧室比她的明亮一点儿。** Which comparison is accurate?",
        options: [
          "The sister's bedroom is much tidier, while the speaker's is slightly brighter.",
          "The speaker's bedroom is much tidier and much brighter than the sister's.",
          "Both bedrooms are equally tidy, and the sister's is much brighter.",
          "The sister's bedroom is slightly messier and darker than the speaker's.",
        ],
        answerIndex: 0,
        hints: [
          "Track who is A and who is B in BOTH 比 clauses: Clause 1 has 姐姐的比我的整齐得多; Clause 2 has 我的比她的明亮一点儿.",
          "整齐 = tidy; 明亮 = bright; 得多 = much more; 一点儿 = a little more.",
        ],
        explanation:
          "**姐姐的卧室比我的整齐得多** means the older sister's bedroom is **much tidier**, while **我的卧室比她的明亮一点儿** means the speaker's bedroom is **slightly brighter**.",
      },
      {
        id: "house-furniture-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "house-types-rooms",
        question: "Read: **我们一家四口住在十五楼的一套组屋里。家里没有花园，但是有一个很大的阳台，妈妈在阳台上种了很多花。** Which statement is FALSE?",
        options: [
          "There are four people in the family.",
          "Their home has a big garden downstairs.",
          "They live on the 15th floor in an HDB flat.",
          "Mum grows many flowers on the balcony.",
        ],
        answerIndex: 1,
        hints: [
          "Scan carefully for the negative word 没有 (does not have).",
          "Distinguish 花园 (garden) from 阳台 (balcony).",
        ],
        explanation:
          "The passage explicitly says **家里没有花园** (Jiālǐ méiyǒu huāyuán — There is no garden at home), so claiming they have a big garden is false; instead Mum grows flowers on the **阳台 (balcony)**.",
      },
      {
        id: "house-furniture-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question: "Which sentence best expresses **'My room is messy, so Mum tells me to tidy it up'**?",
        options: [
          "我的房间很整齐，所以妈妈叫我收拾。",
          "我的房间虽然很乱，但是妈妈叫我收拾。",
          "因为我的房间很乱，所以妈妈叫我收拾。",
          "我的房间比妈妈的乱，但是我喜欢收拾。",
        ],
        answerIndex: 2,
        hints: [
          "Look for cause and effect: 因为…，所以… ('because…, therefore…').",
          "乱 (luàn) means messy; 整齐 (zhěngqí) means tidy.",
        ],
        explanation:
          "**因为我的房间很乱，所以妈妈叫我收拾。** (Yīnwèi wǒ de fángjiān hěn luàn, suǒyǐ māma jiào wǒ shōushi.) links cause (**乱** messy) and effect (**收拾** tidy up) with **因为…，所以…**.",
      },
      {
        id: "house-furniture-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "furniture-measure-words",
        question: "Which sentence puts **EVERY** classifier and spatial structure together with ZERO errors?",
        options: [
          "在书房里有一把书桌、两张椅子和一台书架。",
          "书房里面有二张书桌、两把椅子和一台电脑。",
          "书房里面有一张书桌、两把椅子，电脑是在书桌上面。",
          "书房里面有一张书桌、两把椅子，电脑在书桌上面。",
        ],
        answerIndex: 3,
        hints: [
          "Check four traps: 在 before 有, 二 before a classifier, 是 before 在, and matching 张/把/台/个 to furniture.",
          "Only one sentence clears all four checks cleanly.",
        ],
        explanation:
          "**书房里面有一张书桌、两把椅子，电脑在书桌上面。** gets every detail right: **书房里面有** (no leading 在), **一张书桌**, **两把椅子** (两 + 把), and **电脑在书桌上面** (no 是 before 在).",
      },
      {
        id: "house-furniture-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question: "In an IGCSE writing task asking about your **current bedroom AND your dream bedroom**, which closing sentence adds the strongest Band 1 upgrade?",
        options: [
          "我今年十四岁，我们一家四口人现在住在一个公寓里。",
          "虽然现在的卧室没有客厅大，但是将来我希望住在一栋有大花园的别墅里。",
          "我的卧室里面有一张大床，床很大也很软，我非常喜欢睡觉。",
          "书桌在卧室里，椅子在卧室里，电脑也在卧室里，都很大。",
        ],
        answerIndex: 1,
        hints: [
          "Look for paired connectives (虽然…但是…), negative comparison (没有…大), future time frame (将来我希望…), and a pre-noun modifier (有大花园的别墅).",
          "Avoid repetitive short clauses that reuse the same verb.",
        ],
        explanation:
          "**虽然现在的卧室没有客厅大，但是将来我希望住在一栋有大花园的别墅里。** combines **虽然…但是…**, a **没有** comparison, a **future time frame (将来)**, and **有大花园的别墅** in one cohesive sentence.",
      },
      {
        id: "house-furniture-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Complete BOTH blanks accurately: **哥哥的书房___吵，但是比我的房间大___。**",
        options: [
          "有点儿；一点儿",
          "一点儿；有点儿",
          "有点儿；有点儿",
          "一点儿；一点儿",
        ],
        answerIndex: 0,
        hints: [
          "The first blank sits BEFORE an undesired adjective (吵 — noisy).",
          "The second blank sits AFTER an adjective (大 — big) inside a 比 comparison.",
        ],
        explanation:
          "**有点儿；一点儿** gives **有点儿吵** ('a bit noisy' — **有点儿** precedes undesired adjectives) and **大一点儿** ('a little bigger' — **一点儿** follows adjectives in **比** comparisons). Swapping them (*一点儿吵* or *大有点儿*) is a classic exam slip.",
      },
      {
        id: "house-furniture-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "In **我的卧室比弟弟的安静得多**, what noun is understood after **弟弟的** so it does not have to be repeated?",
        options: [
          "the whole villa (别墅)",
          "the study desk (书桌)",
          "the living room (客厅)",
          "the bedroom (卧室)",
        ],
        answerIndex: 3,
        hints: [
          "Look back at the head noun being compared at the start of the sentence: 我的卧室.",
          "Mandarin uses 弟弟的 to mean 'my younger brother's [same noun]'.",
        ],
        explanation:
          "**弟弟的** stands for **弟弟的卧室** ('my younger brother's **bedroom (卧室)**'), matching **我的卧室** at the start. Comparing a bedroom against a villa (**别墅**) or desk (**书桌**) would break parallel comparison.",
      },
      {
        id: "house-furniture-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Read: **我不太喜欢我家的餐厅，因为它有点儿小，而且没有窗户。** What are the speaker's TWO complaints about the dining room?",
        options: [
          "It is far too large and very noisy.",
          "It is a bit small and has no window.",
          "It is very messy and has no table.",
          "It is upstairs and lacks air-con.",
        ],
        answerIndex: 1,
        hints: [
          "Check the two clauses linked by 而且 (and moreover) after 因为.",
          "有点儿小 = a bit small; 没有窗户 = has no window.",
        ],
        explanation:
          "**有点儿小** means 'a bit small' and **没有窗户** means 'has no window', so the dining room (**餐厅**) **is a bit small and has no window**. Watch out for confusing **窗户** (window) with **桌子** (table) or **空调** (air-con).",
      },
      {
        id: "house-furniture-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question:
          "Which **比** sentence expresses the **exact same meaning** as **书房没有客厅那么宽敞** ('The study is not as spacious as the living room')?",
        options: [
          "客厅比书房宽敞。",
          "书房比客厅宽敞。",
          "客厅没有书房宽敞。",
          "书房比客厅很宽敞。",
        ],
        answerIndex: 0,
        hints: [
          "If A (书房) is NOT as spacious as B (客厅), then which room IS more spacious?",
          "Put the more spacious room BEFORE 比, and remember never to insert 很 after 比.",
        ],
        explanation:
          "If the study is not as spacious as the living room, then the living room is more spacious than the study: **客厅比书房宽敞。** (Kètīng bǐ shūfáng kuānchang.) Writing *书房比客厅宽敞* reverses the meaning, and *很宽敞* breaks the no-**很**-after-**比** rule.",
      },
      {
        id: "house-furniture-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question:
          "Read: **我们一家住在九楼的一套公寓里。虽然卧室不大，但是客厅又明亮又宽敞。我最喜欢阳台，因为晚上在那里很凉快。将来我想住在一栋靠海的别墅里，希望有一个游泳池。** Which detail is **NOT** mentioned?",
        options: [
          "which floor the family's apartment is on",
          "why the speaker likes the balcony most",
          "how many bathrooms the apartment has",
          "what the speaker hopes to have in the future",
        ],
        answerIndex: 2,
        hints: [
          "Tick off each mentioned fact: 九楼 (9th floor), 阳台…因为…凉快 (reason for balcony), 将来…游泳池 (future wish).",
          "Scan the passage for 卫生间 / 洗手间 (bathroom).",
        ],
        explanation:
          "The passage mentions the floor (**九楼**), why they love the balcony (**晚上在那里很凉快**), and their future dream (**靠海的别墅**, **游泳池**), but never states **how many bathrooms the apartment has** (**卫生间** is absent). Students often misread **九楼** as a room count.",
      },
    ],
  },
  {
    id: "house-furniture-m4",
    title: "House, Rooms & Furniture — MCQ Paper 4 (Singapore Homes & Room Layouts)",
    questions: [
      {
        id: "house-furniture-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "house-types-rooms",
        question:
          "In Singapore Mandarin, what type of residence is **组屋 (zǔwū)**?",
        options: [
          "a detached seaside villa",
          "an HDB public housing flat",
          "a university boarding dorm",
          "a traditional courtyard house",
        ],
        answerIndex: 1,
        hints: [
          "Over 80% of Singapore residents live in this type of high-rise flat or in a 公寓.",
          "A detached villa is 别墅 (biéshù), and a courtyard house is 四合院 (sìhéyuàn).",
        ],
        explanation:
          "**组屋 (zǔwū)** refers specifically to a Singapore **HDB public housing flat** (e.g. 一套组屋). Do not confuse it with **别墅 (biéshù — villa)** or **四合院 (sìhéyuàn — courtyard house)**.",
      },
      {
        id: "house-furniture-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "house-types-rooms",
        question:
          "Alongside **卫生间 (wèishēngjiān)**, which other 3-character word means **bathroom / washroom**?",
        options: [
          "客厅 (kètīng)",
          "饭厅 (fàntīng)",
          "书房 (shūfáng)",
          "洗手间 (xǐshǒujiān)",
        ],
        answerIndex: 3,
        hints: [
          "Look for the compound literally meaning 'wash-hands room'.",
          "It ends with the room character 间 (jiān).",
        ],
        explanation:
          "**洗手间 (xǐshǒujiān)** literally means 'wash-hands room' and is the standard synonym for **卫生间 (wèishēngjiān — bathroom / washroom)**. **客厅** is living room, **饭厅** is dining room, and **书房** is study.",
      },
      {
        id: "house-furniture-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "house-types-rooms",
        question:
          "Which sentence says **'I live in Singapore'** accurately without omitting the required preposition?",
        options: [
          "我住在新加坡。",
          "我住新加坡。",
          "我在住新加坡。",
          "我是住新加坡。",
        ],
        answerIndex: 0,
        hints: [
          "Anchor 'live in/at' with the fixed pair 住在 (zhù zài) directly before the place.",
          "Never drop 在 after 住, reverse them into 在住, or insert 是 before 住.",
        ],
        explanation:
          "**我住在新加坡。** (Wǒ zhù zài Xīnjiāpō.) uses **`Subject + 住在 + Place`**. Dropping **在** (*我住新加坡*) is incomplete in Year 9 exams, and putting **在** or **是** before **住** is ungrammatical.",
      },
      {
        id: "house-furniture-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "furniture-measure-words",
        question:
          "What does **沙发 (shāfā)** mean, and which room is it normally placed in?",
        options: [
          "wardrobe — usually in the kitchen",
          "bookshelf — usually on the balcony",
          "sofa — usually in the living room",
          "mirror — usually in the garden",
        ],
        answerIndex: 2,
        hints: [
          "Say shāfā aloud — it is a Mandarin loanword that sounds just like its English equivalent!",
          "Families sit on it to watch TV in the 客厅 (kètīng).",
        ],
        explanation:
          "**沙发 (shāfā)** is a phonetic loanword for **sofa**, typically placed in the **living room (客厅)**. A wardrobe is **衣柜 (yīguì)** and a bookshelf is **书架 (shūjià)**.",
      },
      {
        id: "house-furniture-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question:
          "Choose the exact measure word to complete: **我们一家五口住在一___组屋里。**",
        options: [
          "栋 (dòng)",
          "套 (tào)",
          "把 (bǎ)",
          "张 (zhāng)",
        ],
        answerIndex: 1,
        hints: [
          "组屋 (HDB flat) takes the exact same residential classifier as 公寓 (apartment/condo).",
          "栋 is for whole detached buildings/villas, whereas 把 and 张 are for furniture.",
        ],
        explanation:
          "**套 (tào)** counts self-contained flats and apartments: **一套组屋** (yí tào zǔwū) and **一套公寓** (yí tào gōngyù). Using **栋 (dòng)** implies an entire standalone house or block rather than one flat.",
      },
      {
        id: "house-furniture-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question:
          "Fill in BOTH blanks accurately with **二** or **两**: **外公外婆家住在___楼，家里有___间卧室。**",
        options: [
          "二；两",
          "两；二",
          "两；两",
          "二；二",
        ],
        answerIndex: 0,
        hints: [
          "Blank 1 names an ordinal floor level (the 2nd floor).",
          "Blank 2 counts a quantity directly before the room classifier 间 (jiān).",
        ],
        explanation:
          "**二；两** yields **在二楼** (ordinal floor label uses **二**) and **两间卧室** (quantity before measure word **间** MUST use **两**). Writing *两楼* or *二间卧室* is the #1 Year 9 classifier error.",
      },
      {
        id: "house-furniture-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question:
          "What is the exact difference in meaning between **我家有三层** and **我家在三楼**?",
        options: [
          "The house has 3 bedrooms vs the house has 3 villas.",
          "The home is on the 3rd floor vs the house has 3 storeys.",
          "The family owns 3 apartments vs the home has 3 balconies.",
          "The house has 3 storeys vs the home is on the 3rd floor.",
        ],
        answerIndex: 3,
        hints: [
          "层 (céng) counts how many total storeys a building has (有 + Number + 层).",
          "楼 (lóu) labels which specific floor level a home sits on (在 + Number + 楼).",
        ],
        explanation:
          "**我家有三层** means **the house has 3 storeys** (**层** counts total storeys), while **我家在三楼** means **the home is on the 3rd floor** (**楼** names a specific level). Reversing **层** and **楼** completely changes the building layout.",
      },
      {
        id: "house-furniture-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question:
          "Which sentence orders places from **largest container to smallest**, following natural Mandarin word order?",
        options: [
          "我住在一套公寓里新加坡的。",
          "我住在十楼新加坡的一套公寓里。",
          "我住在新加坡的一套公寓里，在十楼。",
          "我住在公寓一套新加坡的里面。",
        ],
        answerIndex: 2,
        hints: [
          "Mandarin zooms in from biggest location (country/city) to smaller container (apartment, then floor).",
          "Keep 新加坡的 before 一套公寓里.",
        ],
        explanation:
          "**我住在新加坡的一套公寓里，在十楼。** (Wǒ zhù zài Xīnjiāpō de yí tào gōngyù lǐ, zài shí lóu.) zooms cleanly from **新加坡** (country) → **一套公寓里** (apartment) → **十楼** (floor). Putting **新加坡** at the end copies English word order.",
      },
      {
        id: "house-furniture-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question:
          "What is the difference in meaning between **一张沙发** and **一套沙发**?",
        options: [
          "a single sofa versus a matching full sofa set",
          "a white sofa versus a dark red sofa",
          "an old sofa versus a modern leather sofa",
          "a small chair versus a large dining table",
        ],
        answerIndex: 0,
        hints: [
          "Compare the two classifiers: 张 (one flat-topped piece) vs 套 (a set/suite).",
          "Think of 一套公寓 (a complete apartment suite) or 一套家具 (a set of furniture).",
        ],
        explanation:
          "**一张沙发** (yì zhāng shāfā) means **a single sofa**, whereas **一套沙发** (yí tào shāfā) uses **套** (set/suite) to mean **a matching full sofa set**. Confusing **套** with a colour or age adjective misses the classifier meaning.",
      },
      {
        id: "house-furniture-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question:
          "A student from the UK reads **客厅在一楼，卧室在二楼** in a Singapore home tour. Under Chinese and Singapore floor numbering, where is the living room (**客厅**)?",
        options: [
          "on the rooftop terrace above the bedrooms",
          "one level above the ground floor",
          "in the underground basement car park",
          "on the ground floor (level 1)",
        ],
        answerIndex: 3,
        hints: [
          "In Chinese-speaking cities and Singapore, lift numbering starts at 1F for street/ground level.",
          "Unlike British English, 一楼 is NOT one level above ground.",
        ],
        explanation:
          "In China and Singapore, **一楼 (yī lóu)** means **the ground floor (level 1)**, so **客厅在一楼** places the living room on the ground floor and **卧室在二楼** one storey up. Assuming UK numbering ('one level above ground') shifts every room up by one floor.",
      },
      {
        id: "house-furniture-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question:
          "Which sentence lists **FOUR** rooms using accurate Chinese enumeration punctuation and **和 (hé)**?",
        options: [
          "我家有客厅，厨房，书房和卧室。",
          "我家有客厅、厨房、书房和卧室。",
          "我家有客厅和厨房、书房和卧室。",
          "我家有客厅、厨房、书房、卧室。",
        ],
        answerIndex: 1,
        hints: [
          "Use the Chinese enumeration comma (顿号 、) — NOT a regular clause comma (，) — between listed nouns.",
          "Put 和 (hé) ONCE only, directly before the final item.",
        ],
        explanation:
          "**我家有客厅、厨房、书房和卧室。** uses **顿号 (`、`)** between the listed rooms and places **和** solely before **卧室**. Using regular commas (`，`), repeating **和**, or omitting **和** before the last noun loses punctuation accuracy.",
      },
      {
        id: "house-furniture-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question:
          "Read: **爸爸在饭厅里放了一张大桌子和六把椅子。** What did Dad place inside the dining room?",
        options: [
          "one big bed and six desk lamps",
          "six study desks and one armchair",
          "one big table and six chairs",
          "one large sofa and six mirrors",
        ],
        answerIndex: 2,
        hints: [
          "Decode both noun phrases: 一张大桌子 and 六把椅子.",
          "桌子 = table; 椅子 = chair (counting with 把).",
        ],
        explanation:
          "**一张大桌子** means **one big table** and **六把椅子** means **six chairs**, placed inside the **饭厅 (dining room)**. Do not mix up **桌子 (table)** with **书桌 (study desk)** or **床 (bed)**.",
      },
      {
        id: "house-furniture-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question:
          "In Chinese architectural culture, what is a traditional Beijing **四合院 (sìhéyuàn)** famous for?",
        options: [
          "having thirty storeys and express glass lifts",
          "floating on wooden stilts above a river",
          "combining every room into one studio flat",
          "arranging rooms around a central enclosed courtyard",
        ],
        answerIndex: 3,
        hints: [
          "Look at the final character 院 (yuàn) as in 院子 (courtyard).",
          "Historic Beijing homes face south (坐北朝南) to capture maximum winter sunlight.",
        ],
        explanation:
          "A Beijing **四合院 (sìhéyuàn)** is a traditional courtyard residence **arranging rooms around a central courtyard (院子)**, with the main hall facing south for winter sunshine (**坐北朝南**). High-rise flats with lifts are modern **公寓** or **组屋**.",
      },
      {
        id: "house-furniture-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question:
          "Which Mandarin phrase accurately translates **'two armchairs'** using the classifier taught in the guide?",
        options: [
          "两把扶手椅 (liǎng bǎ fúshǒuyǐ)",
          "二把扶手椅 (èr bǎ fúshǒuyǐ)",
          "两张扶手椅 (liǎng zhāng fúshǒuyǐ)",
          "两台扶手椅 (liǎng tái fúshǒuyǐ)",
        ],
        answerIndex: 0,
        hints: [
          "Armchairs (扶手椅) share the gripped-backrest classifier with 椅子 (chair).",
          "Check the 二 vs 两 rule directly before a measure word.",
        ],
        explanation:
          "**两把扶手椅 (liǎng bǎ fúshǒuyǐ)** uses **两** before the classifier and **把 (bǎ)** for chairs/armchairs. Writing *二把扶手椅* breaks the **两** rule, while **张** and **台** belong to flat surfaces and appliances.",
      },
      {
        id: "house-furniture-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "house-types-rooms",
        question:
          "Read: **这栋房子一共有三层：一楼是车库和厨房，二楼是客厅和餐厅，三楼是四间卧室。** On which floor are the bedrooms?",
        options: [
          "on the first floor (一楼)",
          "on the second floor (二楼)",
          "on the third floor (三楼)",
          "next to the garage downstairs",
        ],
        answerIndex: 2,
        hints: [
          "Match each floor label carefully: 一楼 → 车库和厨房; 二楼 → 客厅和餐厅; 三楼 → …",
          "Do not confuse the number of bedrooms (四间) with the floor number (三楼).",
        ],
        explanation:
          "The final clause states **三楼是四间卧室**, placing all four bedrooms **on the third floor (三楼)**. A common slip is reading **四间** as the fourth floor or mixing **二楼** (living/dining room) with **三楼**.",
      },
      {
        id: "house-furniture-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "Read: **花园在房子前面，游泳池在房子后面。** If you walk to the back of the house, what will you find right there?",
        options: [
          "the flower garden (花园)",
          "the swimming pool (游泳池)",
          "the dining room (饭厅)",
          "the upstairs balcony (阳台)",
        ],
        answerIndex: 1,
        hints: [
          "前面 means in front of; 后面 means behind / at the back of.",
          "Check which feature is matched with 房子后面.",
        ],
        explanation:
          "**游泳池在房子后面** states that **the swimming pool (游泳池)** is behind (**后面**) the house. The garden (**花园**) is in front (**前面**), so reversing **前面** and **后面** leads to the wrong answer.",
      },
      {
        id: "house-furniture-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "house-types-rooms",
        question:
          "Spot the **ONE** sentence that has **ZERO** errors in **住在**, **二 vs 两**, and classifiers:",
        options: [
          "我住在一套两层的别墅里，楼上有二间卧室。",
          "我住新加坡的一套公寓，在两楼。",
          "我住在二栋别墅里，有两间客厅和二个花园。",
          "我住在一栋两层的别墅里，楼上有两间卫生间。",
        ],
        answerIndex: 3,
        hints: [
          "Check four things in every option: 住在 (with 在), 栋 for 别墅 / 套 for 公寓, 两 before classifiers, and 二 for floor numbers.",
          "Reject any option containing 二间, 二栋, 两楼, or bare 我住新加坡.",
        ],
        explanation:
          "**我住在一栋两层的别墅里，楼上有两间卫生间。** nails every rule: **住在**, **一栋…别墅**, **两层**, and **两间卫生间**. The other choices slip on *一套别墅 / 二间*, dropping **在** + *两楼*, or *二栋 / 二个*.",
      },
      {
        id: "house-furniture-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "house-types-rooms",
        question:
          "Read the flat listing: **十二楼公寓：三间卧室、两间卫生间、一间宽敞的客厅和一个大阳台，没有花园，楼下有游泳池。** How many bedrooms and bathrooms does it have **combined**?",
        options: [
          "five rooms (three bedrooms and two bathrooms)",
          "six rooms (three bedrooms and three bathrooms)",
          "three rooms (two bedrooms and one bathroom)",
          "four rooms (three bedrooms and one garden)",
        ],
        answerIndex: 0,
        hints: [
          "Locate 卧室 (bedroom) and 卫生间 (bathroom) in the list and add their numbers.",
          "Remember 两 = 2 and 三 = 3.",
        ],
        explanation:
          "The listing specifies **三间卧室** (three bedrooms) and **两间卫生间** (two bathrooms), giving **five rooms (three bedrooms and two bathrooms)** combined. Counting **客厅** or **阳台** by mistake leads to six, while ignoring **两间卫生间** gives three.",
      },
      {
        id: "house-furniture-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "furniture-measure-words",
        question:
          "A student wants to say **'My younger brother's bedroom is small, yet very tidy'** without violating the **又…又…** rule. Which sentence is best?",
        options: [
          "弟弟的卧室又小又整齐。",
          "弟弟的卧室虽然很小，但是很整齐。",
          "弟弟的卧室因为很小，但是很整齐。",
          "弟弟的卧室又小又舒服。",
        ],
        answerIndex: 1,
        hints: [
          "Small (小) is limiting/negative, while tidy (整齐) is positive — so 又…又… cannot link them!",
          "Use the exact contrasting connective pair meaning 'although…, but…'.",
        ],
        explanation:
          "**弟弟的卧室虽然很小，但是很整齐。** (Dìdi de wòshì suīrán hěn xiǎo, dànshì hěn zhěngqí.) properly links contrasting traits with **虽然…，但是…**. Using **又…又…** (*又小又整齐*) mixes negative and positive tones, and pairing *因为* with *但是* breaks connective matching.",
      },
      {
        id: "house-furniture-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question:
          "Read: **以前我们住在七楼的一套小组屋里，今年搬家到了二楼的一套大公寓。虽然现在没有以前那么高，但是客厅比以前宽敞得多。** What changed after the family moved house?",
        options: [
          "They moved to a higher floor with a smaller lounge.",
          "They moved into a three-storey seaside detached villa.",
          "They moved to a lower floor with a much roomier lounge.",
          "They kept the exact same flat and built a new garden.",
        ],
        answerIndex: 2,
        hints: [
          "Compare 以前 (before: 七楼, 小组屋) with 今年 (now: 二楼, 大公寓).",
          "Decode 没有以前那么高 (not as high as before) and 客厅比以前宽敞得多 (living room much more spacious than before).",
        ],
        explanation:
          "Moving from **七楼** (7th floor) to **二楼** (2nd floor) means a **lower floor** (**没有以前那么高**), while **客厅比以前宽敞得多** means a **much roomier lounge**. Misreading **没有以前那么高** as 'higher' is a frequent negative-comparison trap.",
      },
    ],
  },
  {
    id: "house-furniture-m5",
    title: "House, Rooms & Furniture — MCQ Paper 5 (Furniture, Classifiers & Spatial Grammar)",
    questions: [
      {
        id: "house-furniture-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "furniture-measure-words",
        question:
          "Which furniture item takes the classifier **个 (gè)** because it is boxy storage rather than a flat top, chair, or electrical appliance?",
        options: [
          "床 (chuáng — bed)",
          "空调 (kōngtiáo — air-con)",
          "书架 (shūjià — bookshelf)",
          "椅子 (yǐzi — chair)",
        ],
        answerIndex: 2,
        hints: [
          "Check the shape/category of each item: flat top = 张, appliance = 台, backrest = 把.",
          "Boxy storage units like wardrobes and bookshelves use 个.",
        ],
        explanation:
          "**书架 (shūjià — bookshelf)** takes **个 (gè)** (**一个书架**), just like **衣柜 (wardrobe)**. **床** takes **张**, **空调** takes **台**, and **椅子** takes **把** — overusing **个** on those three loses classifier accuracy marks.",
      },
      {
        id: "house-furniture-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "position-words-you-zai",
        question:
          "What is the direct opposite of the position word **里面 (lǐmiàn — inside)**?",
        options: [
          "外面 (wàimiàn)",
          "上面 (shàngmiàn)",
          "前面 (qiánmiàn)",
          "旁边 (pángbiān)",
        ],
        answerIndex: 0,
        hints: [
          "里 means inside; look for the character meaning outside.",
          "上面 is opposite to 下面, and 前面 is opposite to 后面.",
        ],
        explanation:
          "**外面 (wàimiàn — outside)** is the opposite of **里面 (lǐmiàn — inside)** (e.g. 衣柜里面 vs 窗户外面). **上面** means on top of, **前面** means in front of, and **旁边** means beside.",
      },
      {
        id: "house-furniture-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "furniture-measure-words",
        question:
          "What does **客厅里有一台电视和一台空调** mean in English?",
        options: [
          "There is a desk and a chair in the study.",
          "There is a bed and a wardrobe in the bedroom.",
          "There is a mirror and a lamp in the bathroom.",
          "There is a TV and an air-conditioner in the living room.",
        ],
        answerIndex: 3,
        hints: [
          "Identify the room first: 客厅 (kètīng = living room).",
          "Both 电视 and 空调 are electrical appliances taking 台 (tái).",
        ],
        explanation:
          "**客厅里** means 'in the living room', **一台电视** is 'a TV', and **一台空调** is 'an air-conditioner', giving **There is a TV and an air-conditioner in the living room.** Do not confuse **电视 (TV)** with **电脑 (computer)**.",
      },
      {
        id: "house-furniture-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "position-words-you-zai",
        question:
          "How do you say **'behind the door'** in natural Mandarin?",
        options: [
          "后面门 (hòumiàn mén)",
          "门后面 (mén hòumiàn)",
          "门前面 (mén qiánmiàn)",
          "前面门 (qiánmiàn mén)",
        ],
        answerIndex: 1,
        hints: [
          "Place the reference noun (门 — door) FIRST and the position word AFTER it.",
          "后面 means behind, whereas 前面 means in front of.",
        ],
        explanation:
          "**门后面 (mén hòumiàn)** places **后面** (behind) directly after **门** (door). Putting **后面** before **门** (*后面门*) copies English word order, and **门前面** means in front of the door.",
      },
      {
        id: "house-furniture-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question:
          "Which sentence uses **又…又… (yòu… yòu…)** correctly to describe **two negative** room traits?",
        options: [
          "弟弟的房间又小又干净。",
          "这间厨房又乱又宽敞。",
          "我的卧室又吵又舒服。",
          "弟弟的房间又小又乱。",
        ],
        answerIndex: 3,
        hints: [
          "又…又… works for TWO negatives as well as TWO positives, as long as both adjectives share the same negative tone.",
          "Reject any option that mixes a negative adjective (小, 乱, 吵) with a positive one (干净, 宽敞, 舒服).",
        ],
        explanation:
          "**弟弟的房间又小又乱。** (Dìdi de fángjiān yòu xiǎo yòu luàn — My younger brother's room is both small and messy) pairs two negative qualities cleanly. Mixing **小 + 干净**, **乱 + 宽敞**, or **吵 + 舒服** violates the consistent-tone rule for **又…又…**.",
      },
      {
        id: "house-furniture-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question:
          "Choose the standard neutral Mandarin word order for **'a white desk'**:",
        options: [
          "一张书桌白色的",
          "白色一张的书桌",
          "一张白色的书桌",
          "书桌一张白色的",
        ],
        answerIndex: 2,
        hints: [
          "Follow the standard neutral pattern: Number + Measure Word + Colour + 的 + Noun.",
          "Keep 一张 at the front and 书桌 at the very end.",
        ],
        explanation:
          "**一张白色的书桌** (yì zhāng báisè de shūzhuō) follows **`Number + MW + Colour + 的 + Noun`**. Placing **白色的** after **书桌** or splitting **白色** from **的** is ungrammatical.",
      },
      {
        id: "house-furniture-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question:
          "Which group contains **ONLY** items that take the flat-surface classifier **张 (zhāng)**?",
        options: [
          "床、书桌、桌子、沙发",
          "床、椅子、衣柜、空调",
          "桌子、电脑、书架、台灯",
          "沙发、电视、镜子、窗户",
        ],
        answerIndex: 0,
        hints: [
          "张 (zhāng) matches stretched flat horizontal surfaces.",
          "Eliminate any list containing chairs (把), appliances (台), storage boxes (个), or mirrors (面).",
        ],
        explanation:
          "**床、书桌、桌子、沙发** (chuáng, shūzhuō, zhuōzi, shāfā — bed, desk, table, sofa) all take **张 (zhāng)**. The distractors mix in **椅子 (把)**, **电脑/电视/空调 (台)**, **衣柜/书架 (个)**, **台灯 (盏)**, and **镜子 (面)**.",
      },
      {
        id: "house-furniture-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "Complete this existence sentence ('In front of the desk there is a red chair'): **___有一把红色的椅子。**",
        options: [
          "在书桌前面",
          "书桌前面",
          "前面书桌",
          "书桌是前面",
        ],
        answerIndex: 1,
        hints: [
          "Use Place + 有 + Object directly — NEVER place 在 before the location in a 有 sentence.",
          "Keep the position word 前面 AFTER the reference noun 书桌.",
        ],
        explanation:
          "**书桌前面** gives **书桌前面有一把红色的椅子。** (Shūzhuō qiánmiàn yǒu yì bǎ hóngsè de yǐzi.) Putting **在** before **书桌前面** (*在书桌前面有…*) is the classic redundant-**在** trap, and *前面书桌* reverses Mandarin word order.",
      },
      {
        id: "house-furniture-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "Choose the exact verb to complete this location sentence: **我的校服___衣柜里面。** ('My school uniform is inside the wardrobe.')",
        options: [
          "有 (yǒu)",
          "是在 (shì zài)",
          "在 (zài)",
          "住在 (zhù zài)",
        ],
        answerIndex: 2,
        hints: [
          "The sentence starts with a specific Object (我的校服) and ends with a Place (衣柜里面).",
          "Remember that 在 already means 'is located at' — never put 是 before it, and 住在 is only for people living in homes.",
        ],
        explanation:
          "**在 (zài)** completes **`Object + 在 + Place`**: **我的校服在衣柜里面。** Adding **是** (*是在*) is a direct English 'is in' interference error, **有** would require Place first, and **住在** is for people living somewhere, not clothes.",
      },
      {
        id: "house-furniture-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "How do you convert the location sentence **书架在床的旁边** ('The bookshelf is next to the bed') into an existence sentence using **有**?",
        options: [
          "床的旁边有一个书架。",
          "在床的旁边有一个书架。",
          "书架的旁边有一张床。",
          "床的旁边是一个书架有。",
        ],
        answerIndex: 0,
        hints: [
          "Apply the mirror rule: move the Place (床的旁边) to the front, replace 在 with 有, and add Number + MW before 书架.",
          "Never put 在 at the start of a Place + 有 + Object sentence!",
        ],
        explanation:
          "**床的旁边有一个书架。** (Chuáng de pángbiān yǒu yí gè shūjià.) cleanly flips **`Object + 在 + Place`** into **`Place + 有 + Num + MW + Object`**. Starting with **在床的旁边有…** adds a forbidden **在**, and **书架的旁边有一张床** swaps which object is being introduced.",
      },
      {
        id: "house-furniture-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "Choose the grammatically accurate translation of **'There is a big table in the middle of the dining room.'**",
        options: [
          "在饭厅中间有一张大桌子。",
          "中间饭厅有一张大桌子。",
          "有一张大桌子在饭厅中间。",
          "饭厅中间有一张大桌子。",
        ],
        answerIndex: 3,
        hints: [
          "Start with Place (Reference Noun + 中间), then 有, then Number + MW + Object.",
          "Eliminate any option starting with 在 or 有, or placing 中间 in front of 饭厅.",
        ],
        explanation:
          "**饭厅中间有一张大桌子。** (Fàntīng zhōngjiān yǒu yì zhāng dà zhuōzi.) puts **中间** after **饭厅** and omits any leading **在**. Translating 'There is…' literally as *有一张大桌子在…* or adding **在** before **饭厅中间** is a common exam mistake.",
      },
      {
        id: "house-furniture-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question:
          "An IKEA Singapore label lists: **黑色书桌一张，白色椅子两把，台灯一盏。** How many pieces of furniture/lighting are on the label in total?",
        options: [
          "three items in total",
          "four items in total",
          "five items in total",
          "six items in total",
        ],
        answerIndex: 1,
        hints: [
          "Add up the number paired with each classifier: 一张 (1) + 两把 (2) + 一盏 (1).",
          "Check each item: desk (书桌), chairs (椅子), and desk lamp (台灯).",
        ],
        explanation:
          "The label lists 1 desk (**一张**), 2 chairs (**两把**), and 1 desk lamp (**一盏**): 1 + 2 + 1 = **four items in total**. Learners who count noun types rather than quantities often miscount **两把椅子** as 1 and answer three.",
      },
      {
        id: "house-furniture-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "Read: **我的书包在书桌下面，我的中文书在书桌上面。** Where are the Chinese books (**中文书**)?",
        options: [
          "on top of the desk",
          "underneath the desk",
          "inside the schoolbag",
          "next to the wardrobe",
        ],
        answerIndex: 0,
        hints: [
          "Match each object to its own clause: 书包 → 书桌下面; 中文书 → 书桌上面.",
          "上面 = on top of; 下面 = under.",
        ],
        explanation:
          "**我的中文书在书桌上面** places the Chinese books **on top of the desk** (**书桌上面**). Confusing the two clauses wrongly puts them **underneath the desk** (**书桌下面**), which is where the schoolbag (**书包**) is.",
      },
      {
        id: "house-furniture-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        question:
          "Which sentence matches **ALL THREE** bedroom items to their exact classifiers without a single error?",
        options: [
          "卧室里有一把床、一张椅子和一台衣柜。",
          "卧室里有一张床、两张椅子和一个空调。",
          "卧室里有一张床、两把椅子和一台空调。",
          "卧室里有一间床、两把椅子和一盏电脑。",
        ],
        answerIndex: 2,
        hints: [
          "Verify all three pairs: 床 (flat surface), 椅子 (gripped chair), 空调 (electrical appliance).",
          "Remember: 张 for bed, 把 for chair, 台 for air-con.",
        ],
        explanation:
          "**卧室里有一张床、两把椅子和一台空调。** gets all three classifiers right: **张** for **床**, **把** for **椅子**, and **台** for **空调**. Using **个** for **空调** or swapping **张** and **把** between bed and chair costs accuracy marks.",
      },
      {
        id: "house-furniture-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "Read: **走进房间，衣柜在左边，书架在右边，床在衣柜和书架中间。** Which statement is **FALSE**?",
        options: [
          "The wardrobe is on the left side.",
          "The bookshelf is on the right side.",
          "The bed sits between the wardrobe and bookshelf.",
          "The wardrobe is directly underneath the bed.",
        ],
        answerIndex: 3,
        hints: [
          "Check each clause carefully: 衣柜在左边, 书架在右边, 床在衣柜和书架中间.",
          "Does the passage ever mention 下面 (underneath)?",
        ],
        explanation:
          "The passage places **衣柜** on the left (**左边**), **书架** on the right (**右边**), and **床** between them (**中间**), so claiming **the wardrobe is directly underneath the bed** is false. Confusing **中间** (between) with **下面** (under) is a common trap.",
      },
      {
        id: "house-furniture-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        question:
          "Why does a teacher mark **`在书桌上面有一盏台灯`** incorrect in Year 9 Mandarin?",
        options: [
          "Because 盏 cannot be used to count desk lamps.",
          "Because 在 must not precede the place in a 有 existence sentence.",
          "Because 上面 must be placed in front of 书桌.",
          "Because 有 cannot be used to describe objects on furniture.",
        ],
        answerIndex: 1,
        hints: [
          "Check the PYO template for existence sentences: Place + 有 + Object.",
          "Look at the very first character of the flawed sentence.",
        ],
        explanation:
          "Existence sentences follow **`Place + 有 + Object`** (**书桌上面有一盏台灯**), so **在 must not precede the place in a 有 existence sentence**. Both **一盏台灯** and **书桌上面** are completely accurate, so blaming **盏** or **上面** misses the real verb error.",
      },
      {
        id: "house-furniture-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "position-words-you-zai",
        question:
          "Read carefully: **沙发在客厅中间，小桌子在沙发前面，大电视在小桌子前面，窗户在沙发后面。** Going from the **window (窗户)** toward the **TV (电视)**, what is the exact order?",
        options: [
          "窗户 → 沙发 → 小桌子 → 电视",
          "电视 → 沙发 → 小桌子 → 窗户",
          "窗户 → 小桌子 → 沙发 → 电视",
          "沙发 → 窗户 → 电视 → 小桌子",
        ],
        answerIndex: 0,
        hints: [
          "Anchor 沙发 in the middle: 窗户 is behind (后面) it, and 小桌子 is in front (前面) of it.",
          "Then place 大电视 in front (前面) of 小桌子.",
        ],
        explanation:
          "Tracing from back (**后面**) to front (**前面**) gives **窗户 → 沙发 → 小桌子 → 电视**. Reversing **前面** and **后面** flips the sequence to start with **电视**, and misreading **小桌子在沙发前面** swaps the table and sofa.",
      },
      {
        id: "house-furniture-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "furniture-measure-words",
        question:
          "Which sentence describes furniture size, colour, and quantity with **ZERO** word-order or classifier errors?",
        options: [
          "客厅里有一张沙发很大的红色和二把椅子。",
          "客厅里有很大的红色一张沙发和两把椅子。",
          "客厅里有一把很大的红色沙发和两张椅子。",
          "客厅里有一张很大的红色沙发和两把椅子。",
        ],
        answerIndex: 3,
        hints: [
          "Keep Number + MW first (一张), then modifiers (很大的红色), then the noun (沙发).",
          "Double-check two traps: 二 vs 两 before 把, and 张 (sofa) vs 把 (chairs).",
        ],
        explanation:
          "**客厅里有一张很大的红色沙发和两把椅子。** puts **一张** before **很大的红色沙发** and correctly pairs **两把** with **椅子**. The distractors fail on *二把*, placing *一张* after colour, or swapping *把* and *张*.",
      },
      {
        id: "house-furniture-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "position-words-you-zai",
        question:
          "In a bedroom description, a writer follows **(1) 床旁边有一张书桌** with **(2) 我的电脑在书桌上面**. Why does Mandarin switch from **有** to **在** here?",
        options: [
          "有 is only for large furniture and 在 is only for small gadgets.",
          "有 is used for past locations and 在 is used for present locations.",
          "有 introduces a new item at a place, while 在 locates a known item.",
          "有 always requires a colour word, while 在 always follows a number.",
        ],
        answerIndex: 2,
        hints: [
          "Think about Topic (known information at the front) vs Comment (new information at the end).",
          "Sentence 1 reveals 'a desk' (一张书桌); sentence 2 locates 'my computer' (我的电脑).",
        ],
        explanation:
          "Mandarin places known background first and new information last: **有 introduces a new item at a place** (**床旁边有一张书桌**), while **在 locates a known item** (**我的电脑在书桌上面**). Choosing between **有** and **在** has nothing to do with object size or tense.",
      },
      {
        id: "house-furniture-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "position-words-you-zai",
        question:
          "A bedroom diagram shows four items in a straight row from left to right: **衣柜 — 床 — 书桌 — 窗户**. Which Mandarin description matches the diagram 100%?",
        options: [
          "床在书桌的右边，窗户在衣柜的左边。",
          "床在衣柜和书桌中间，书桌在窗户的左边。",
          "衣柜在床的右边，书桌在床和窗户外面。",
          "书桌在衣柜和床中间，床在窗户的旁边。",
        ],
        answerIndex: 1,
        hints: [
          "Verify left (左边) and right (右边) carefully along the row: 衣柜 (far left) → 床 → 书桌 → 窗户 (far right).",
          "Check what sits between 衣柜 and 书桌, and which side of 窗户 the desk sits on.",
        ],
        explanation:
          "In the row **衣柜 — 床 — 书桌 — 窗户**, the bed sits between the wardrobe and desk (**床在衣柜和书桌中间**) and the desk is to the left of the window (**书桌在窗户的左边**). Reversing **左边** and **右边** makes **床在书桌的右边** look tempting, even though the bed is actually to the desk's left.",
      },
    ],
  },
  {
    id: "house-furniture-m6",
    title: "House, Rooms & Furniture — MCQ Paper 6 (Comparisons, Opinions & IGCSE Reading)",
    questions: [
      {
        id: "house-furniture-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ideal-home-writing",
        question:
          "What does **理想的房子 (lǐxiǎng de fángzi)** mean in an IGCSE essay prompt?",
        options: [
          "a traditional courtyard house",
          "a small downstairs room",
          "an untidy old apartment",
          "an ideal / dream house",
        ],
        answerIndex: 3,
        hints: [
          "理想 (lǐxiǎng) describes the kind of future home you wish to live in.",
          "Traditional is 传统 (chuántǒng) and untidy is 乱 (luàn).",
        ],
        explanation:
          "**理想的房子 (lǐxiǎng de fángzi)** means **an ideal / dream house** — a high-frequency IGCSE 0547 prompt cue. Traditional house is **传统的房子**, not **理想的房子**.",
      },
      {
        id: "house-furniture-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ideal-home-writing",
        question:
          "Which time word introduces a **future time frame** when describing your dream home?",
        options: [
          "以前 (yǐqián)",
          "将来 (jiānglái)",
          "昨天 (zuótiān)",
          "旁边 (pángbiān)",
        ],
        answerIndex: 1,
        hints: [
          "Think of the opener ___我想住在一栋靠海的别墅里 ('In the future I want to live…').",
          "以前 and 昨天 refer to the past, while 旁边 is a position word.",
        ],
        explanation:
          "**将来 (jiānglái — in the future)** clearly signals a future time frame (**将来我想住…**). **以前 (before)** and **昨天 (yesterday)** refer to the past, while **旁边** means beside.",
      },
      {
        id: "house-furniture-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ideal-home-writing",
        question:
          "What does **安静 (ānjìng)** mean in **我喜欢书房，因为书房很安静**?",
        options: [
          "bright and sunny",
          "messy and cramped",
          "quiet and peaceful",
          "modern and spacious",
        ],
        answerIndex: 2,
        hints: [
          "Why is a study room (书房) good for doing homework and reading?",
          "Bright is 明亮, messy is 乱, and spacious is 宽敞.",
        ],
        explanation:
          "**安静 (ānjìng)** means **quiet and peaceful** (e.g. 因为那里又安静又舒服). Do not mix it up with **明亮 (bright)** or **干净 (clean)**, which share a similar rhythm in speech.",
      },
      {
        id: "house-furniture-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ideal-home-writing",
        question:
          "Which phrase accurately translates **'a seaside villa'** (a villa near the sea)?",
        options: [
          "一栋靠海的别墅",
          "一套靠海的书桌",
          "一间靠海的厨房",
          "一把靠海的别墅",
        ],
        answerIndex: 0,
        hints: [
          "Check BOTH the noun (别墅 — villa) and its building classifier (栋 — dòng).",
          "靠海的 ('near the sea / seaside') sits directly before 别墅.",
        ],
        explanation:
          "**一栋靠海的别墅** (yí dòng kào hǎi de biéshù) pairs **栋 (dòng)** with **别墅** and puts the modifier **靠海的** before the noun. Using **把** (for chairs) or the wrong noun (**书桌 / 厨房**) fails the classifier and vocabulary check.",
      },
      {
        id: "house-furniture-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Complete the comparison meaning **'The kitchen is a little bigger than the balcony'**: **厨房比阳台___。**",
        options: [
          "很大 (hěn dà)",
          "有点儿大 (yǒudiǎnr dà)",
          "大一点儿 (dà yìdiǎnr)",
          "大得多 (dà de duō)",
        ],
        answerIndex: 2,
        hints: [
          "Never use 很 or 有点儿 before the adjective inside a 比 comparison.",
          "Compare 'a little bigger' (一点儿) against 'much bigger' (得多).",
        ],
        explanation:
          "**大一点儿 (dà yìdiǎnr)** sits after **厨房比阳台** to mean 'a little bigger'. **大得多** means 'much bigger', **很大** breaks the no-**很**-after-**比** rule, and **有点儿** cannot be used inside a **比** sentence.",
      },
      {
        id: "house-furniture-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Why is **`我的卧室比哥哥的很明亮`** ungrammatical in Mandarin?",
        options: [
          "Because 明亮 can only describe lamps, not bedrooms.",
          "Because 哥哥的 must always repeat the noun 卧室.",
          "Because 比 must be placed after the adjective 明亮.",
          "Because 很 must never precede the adjective in a 比 comparison.",
        ],
        answerIndex: 3,
        hints: [
          "Check the golden comparison rule: A + 比 + B + Adj (+ 一点儿 / 得多).",
          "Look closely at the degree adverb sitting right before 明亮.",
        ],
        explanation:
          "**很 must never precede the adjective in a 比 comparison** — write **我的卧室比哥哥的明亮** or **明亮得多**. Omitting the repeated noun after **哥哥的** is completely natural, so blaming **哥哥的** misses the real error.",
      },
      {
        id: "house-furniture-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Choose the accurate Mandarin translation of **'The study is not as quiet as my bedroom.'**",
        options: [
          "书房比我的卧室不安静。",
          "书房没有我的卧室那么安静。",
          "我的卧室没有书房那么安静。",
          "书房没有我的卧室很安静。",
        ],
        answerIndex: 1,
        hints: [
          "Use the negative comparison formula: A + 没有 + B + (那么) + Adjective.",
          "Check who is A (书房 — the study) and who is B (我的卧室 — my bedroom), without adding 很.",
        ],
        explanation:
          "**书房没有我的卧室那么安静。** (Shūfáng méiyǒu wǒ de wòshì nàme ānjìng.) follows **`A 没有 B 那么 Adj`**. Swapping A and B (*我的卧室没有书房…*) reverses which room is quieter, and *比…不安静* is ungrammatical.",
      },
      {
        id: "house-furniture-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Read this comparison in a diary entry: **爷爷家的厨房很传统，我们新公寓的厨房非常现代。** How do the two kitchens differ?",
        options: [
          "Grandpa's kitchen is traditional, whereas the new apartment's kitchen is very modern.",
          "Grandpa's kitchen is very modern, whereas the new apartment's kitchen is traditional.",
          "Both kitchens are traditional and sit on the second floor of a detached villa.",
          "Grandpa's kitchen is messy and dark, whereas the new apartment's kitchen is noisy.",
        ],
        answerIndex: 0,
        hints: [
          "Pair each adjective with its kitchen: 传统 (chuántǒng) goes with 爷爷家的厨房, and 现代 (xiàndài) goes with 新公寓的厨房.",
          "传统 means traditional; 现代 means modern.",
        ],
        explanation:
          "**传统 (chuántǒng)** means traditional and **现代 (xiàndài)** means modern, so **Grandpa's kitchen is traditional, whereas the new apartment's kitchen is very modern.** Swapping **传统** and **现代** reverses which home has the modern kitchen.",
      },
      {
        id: "house-furniture-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "In the model IGCSE paragraph, which clause translates **'because I can do homework in peace there'**?",
        options: [
          "因为我可以在那里看电视和聊天儿",
          "因为我可以在那里安心做作业",
          "因为我可以在那里种很多漂亮的花",
          "因为我可以在那里跟朋友一起游泳",
        ],
        answerIndex: 1,
        hints: [
          "Look for 做作业 (do homework) and 安心 (with peace of mind / in peace).",
          "Eliminate clauses about watching TV (看电视), planting flowers (种花), or swimming (游泳).",
        ],
        explanation:
          "**因为我可以在那里安心做作业** (yīnwèi wǒ kěyǐ zài nàlǐ ānxīn zuò zuòyè) translates 'because I can do homework in peace there'. **看电视和聊天儿** describes relaxing in the living room, not studying.",
      },
      {
        id: "house-furniture-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Which phrase translates **'a bright apartment with two balconies'** in natural Mandarin modifier-before-noun order?",
        options: [
          "一套公寓明亮有两个阳台",
          "一套明亮公寓有两个阳台的",
          "一栋有两个阳台的明亮公寓",
          "一套有两个阳台的明亮公寓",
        ],
        answerIndex: 3,
        hints: [
          "Put the relative modifier ('that has two balconies' = 有两个阳台的) BEFORE 明亮公寓.",
          "Check the residential classifier carefully: 公寓 takes 套, NOT 栋!",
        ],
        explanation:
          "**一套有两个阳台的明亮公寓** (yí tào yǒu liǎng gè yángtái de míngliàng gōngyù) uses **套** for **公寓** and places **有两个阳台的** before the head noun. Choosing **一栋** misclassifies an apartment as a standalone house, and putting **有两个阳台** after **公寓** copies English order.",
      },
      {
        id: "house-furniture-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Read: **妈妈的卧室比我的宽敞一点儿，爸爸的书房比我的小得多。** Rank the three rooms from **LARGEST to SMALLEST**:",
        options: [
          "妈妈的卧室 → 我的卧室 → 爸爸的书房",
          "爸爸的书房 → 我的卧室 → 妈妈的卧室",
          "我的卧室 → 妈妈的卧室 → 爸爸的书房",
          "妈妈的卧室 → 爸爸的书房 → 我的卧室",
        ],
        answerIndex: 0,
        hints: [
          "Clause 1: 妈妈的卧室 > 我的卧室 (slightly more spacious).",
          "Clause 2: 爸爸的书房 < 我的卧室 (much smaller).",
        ],
        explanation:
          "Since Mum's bedroom is larger than mine (**比我的宽敞一点儿**) and Dad's study is much smaller than mine (**比我的小得多**), the largest-to-smallest order is **妈妈的卧室 → 我的卧室 → 爸爸的书房**. Misreading **小得多** as larger puts Dad's study in the wrong spot.",
      },
      {
        id: "house-furniture-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Which sentence combines a **concession** and a **preference** cleanly for top-band IGCSE writing?",
        options: [
          "因为我的卧室有点儿小，所以很干净，所以我很喜欢。",
          "我的卧室又小又干净，因为我最喜欢它。",
          "虽然我的卧室有点儿小，但是很干净，所以我很喜欢。",
          "虽然我的卧室比客厅很小，但是我最喜欢。",
        ],
        answerIndex: 2,
        hints: [
          "A concession pairs 虽然 (although) with 但是 (but), followed naturally by 所以 (so/therefore).",
          "Reject options with polarity clashes (又小又干净), wrong cause-effect (因为小所以干净), or 很 after 比.",
        ],
        explanation:
          "**虽然我的卧室有点儿小，但是很干净，所以我很喜欢。** combines **虽然…但是…**, **有点儿小**, and **所以** cleanly. Writing *又小又干净* clashes negative and positive traits, and *比客厅很小* violates the no-**很**-after-**比** rule.",
      },
      {
        id: "house-furniture-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Read: **将来我希望住在郊区的一栋平房里，因为那里比市中心安静得多，而且门前可以有一个大花园。** Why does the speaker want a suburban bungalow?",
        options: [
          "It is on the twentieth floor with a fast glass lift.",
          "It is much quieter than the city centre and can have a front garden.",
          "It sits right beside a lively shopping mall and cinema.",
          "It has no outdoor garden so there is less housework to do.",
        ],
        answerIndex: 1,
        hints: [
          "Decode the two reasons after 因为: 比市中心安静得多 and 门前可以有一个大花园.",
          "市中心 = city centre; 安静得多 = much quieter; 门前 = in front of the door.",
        ],
        explanation:
          "**比市中心安静得多** ('much quieter than the city centre') and **门前可以有一个大花园** ('can have a big garden in front') directly explain the wish (**much quieter than the city centre and can have a front garden**). **平房** is a single-storey house, not a 20th-floor flat.",
      },
      {
        id: "house-furniture-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        question:
          "Spot the **ONE** comparison sentence that contains **ZERO** grammar errors:",
        options: [
          "客厅比厨房很宽敞。",
          "厨房没有客厅大得多。",
          "我的卧室比姐姐的小有点儿。",
          "客厅比书房明亮得多。",
        ],
        answerIndex: 3,
        hints: [
          "Check every option for three classic traps: 很 after 比, 得多 inside a 没有 comparison, and 有点儿 after an adjective.",
          "Only A + 比 + B + Adj + 得多 is error-free.",
        ],
        explanation:
          "**客厅比书房明亮得多。** (Kètīng bǐ shūfáng míngliàng de duō.) follows **`A 比 B + Adj + 得多`** accurately. The distractors fail by adding **很** after **比**, attaching **得多** to a **没有** negation, or writing **小有点儿** instead of **小一点儿**.",
      },
      {
        id: "house-furniture-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question:
          "Read: **我家住在新加坡的一套公寓里，在十楼。家里有一间客厅、一间厨房、两间卫生间和三间卧室。我的卧室虽然没有客厅那么大，但是比弟弟的明亮得多。** Which pair of facts is **BOTH** true?",
        options: [
          "There are two bathrooms, and the speaker's bedroom is much brighter than the brother's.",
          "The apartment has ten storeys, and the speaker's bedroom is bigger than the living room.",
          "There are three bathrooms, and the brother's bedroom is brighter than the speaker's.",
          "The family lives in a detached villa, and the living room is smaller than the bedroom.",
        ],
        answerIndex: 0,
        hints: [
          "Check the counts carefully: 两间卫生间 (2 bathrooms), 三间卧室 (3 bedrooms), 在十楼 (on the 10th floor — NOT 10 storeys!).",
          "Check both comparisons: 没有客厅那么大 (not as big as living room) and 比弟弟的明亮得多 (much brighter than brother's).",
        ],
        explanation:
          "**两间卫生间** confirms **two bathrooms**, and **比弟弟的明亮得多** confirms **the speaker's bedroom is much brighter than the brother's**. Misreading **在十楼** as 'ten storeys' (**十层**) or swapping **两间卫生间 / 三间卧室** is a classic reading trap.",
      },
      {
        id: "house-furniture-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question:
          "Read: **周末我常常跟家人在客厅聊天儿，但是星期一到星期五晚上，我最喜欢待在书房里，因为书房比客厅安静得多。** When does the speaker prefer the study room, and why?",
        options: [
          "At weekends, because it has the biggest TV in the home.",
          "On weekday mornings, because it overlooks the swimming pool.",
          "On weekday evenings, because it is much quieter than the living room.",
          "On Sunday afternoons, because the whole family chats there together.",
        ],
        answerIndex: 2,
        hints: [
          "Locate 书房 (study room) and check the time phrase directly before it: 星期一到星期五晚上.",
          "Read the reason after 因为: 书房比客厅安静得多.",
        ],
        explanation:
          "**星期一到星期五晚上** means **weekday evenings** (Monday to Friday evenings), and **因为书房比客厅安静得多** means **because it is much quieter than the living room**. **周末** (weekends) refers to chatting in the living room (**客厅**), not the study.",
      },
      {
        id: "house-furniture-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question:
          "Proofread this flawed sentence: *我的卧室没有客厅那么很大，可是将来我想住在一栋别墅有游泳池。* Which rewrite fixes **BOTH** grammar mistakes cleanly?",
        options: [
          "我的卧室比客厅那么大，可是将来我想住在一栋游泳池的别墅。",
          "我的卧室没有客厅很宽敞，可是将来我想住在一套有游泳池的别墅。",
          "我的卧室没有客厅大得多，可是将来我想住在别墅一栋有游泳池的。",
          "我的卧室没有客厅那么大，可是将来我想住在一栋有游泳池的别墅里。",
        ],
        answerIndex: 3,
        hints: [
          "Fix 1: Remove 很 after 那么 in the 没有 comparison (没有客厅那么大).",
          "Fix 2: Move 'with a swimming pool' (有游泳池的) BEFORE 别墅, keep 栋 for 别墅, and end with 里.",
        ],
        explanation:
          "**我的卧室没有客厅那么大，可是将来我想住在一栋有游泳池的别墅里。** drops the illegal **很** after **那么** and moves **有游泳池的** before **别墅** with **一栋** and **里**. Using **一套** for a villa or leaving **很** in a **没有** comparison introduces new errors.",
      },
      {
        id: "house-furniture-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question:
          "Read the dialogue: **小华：你的新卧室怎么样？ 小明：比以前的大一点儿，墙是蓝色的，窗户旁边有一张新书桌。不过离马路很近，晚上有点儿吵。** What is the **only drawback** of Xiaoming's new bedroom?",
        options: [
          "The new desk does not fit beside the window.",
          "It is close to the road and a bit noisy at night.",
          "It is slightly smaller than his previous bedroom.",
          "The walls are dark and the room has no window.",
        ],
        answerIndex: 1,
        hints: [
          "Look after the contrast marker 不过 (however / though).",
          "Decode 离马路很近 (very close to the road) and 晚上有点儿吵 (a bit noisy at night).",
        ],
        explanation:
          "After **不过** (however), Xiaoming complains **离马路很近，晚上有点儿吵** — **it is close to the road and a bit noisy at night**. Notice **比以前的大一点儿** means slightly BIGGER, not smaller, and **窗户旁边有一张新书桌** confirms the desk fits neatly by the window.",
      },
      {
        id: "house-furniture-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question:
          "Compare four Year 9 paragraphs about a favourite room. Which one hits **ALL** IGCSE high-band targets (preference + connective + two matching adjectives + specific activity)?",
        options: [
          "我喜欢卧室。卧室很大。我在卧室。卧室有床。",
          "我最喜欢卧室，但是卧室又小又明亮，很好。",
          "我最喜欢客厅，因为它又宽敞又舒服，而且我常常在那里跟家人一起看电视。",
          "客厅比卧室很大，所以我最喜欢在客厅里睡觉和洗澡。",
        ],
        answerIndex: 2,
        hints: [
          "Look for 最喜欢 + 因为 + 又…又… (consistent positive tone) + 而且 + a concrete activity.",
          "Eliminate repetitive choppy sentences, 又小又明亮 (polarity clash), and 比…很大 (illegal 很 after 比).",
        ],
        explanation:
          "**我最喜欢客厅，因为它又宽敞又舒服，而且我常常在那里跟家人一起看电视。** delivers **最喜欢**, **因为**, consistent **又宽敞又舒服**, **而且**, and a specific activity (**跟家人一起看电视**). The other options suffer from choppy repetition, *又小又明亮*, or *比卧室很大*.",
      },
      {
        id: "house-furniture-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        question:
          "Read this IGCSE passage: **林家住在八楼的一套组屋里。家里有三间卧室：爸爸妈妈住最大的一间；林明的卧室比妹妹的整齐一点儿，可是妹妹的卧室有大窗户，比林明的明亮得多。林明希望将来能住在一栋两层的别墅里，楼下有花园，楼上有自己的大书房。** Which statement is **TRUE**?",
        options: [
          "Lin Ming's younger sister has a much brighter bedroom than Lin Ming does.",
          "Lin Ming's bedroom is larger than his parents' master bedroom.",
          "Lin Ming's family currently lives in a two-storey villa with a garden.",
          "Lin Ming hopes to place his future study room downstairs next to the garden.",
        ],
        answerIndex: 0,
        hints: [
          "Check each comparison and time frame carefully: current home = 八楼组屋; future hope = 两层别墅.",
          "Verify 妹妹的卧室…比林明的明亮得多 and 楼上有自己的大书房.",
        ],
        explanation:
          "**妹妹的卧室有大窗户，比林明的明亮得多** proves **Lin Ming's younger sister has a much brighter bedroom than Lin Ming does**. The distractors twist key facts: parents have the largest bedroom (**最大的一间**), the villa is a **future** wish (**将来**), and his dream study is **upstairs (楼上)**, not downstairs.",
      },
    ],
  },
];

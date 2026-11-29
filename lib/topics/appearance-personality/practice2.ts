import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "appearance-personality-p3",
    title: "Written Paper 3: Physical Portraits, 穿 vs 戴 & Classifiers (外貌与穿戴写作)",
    questions: [
      {
        id: "appearance-personality-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "height-hair-eyes",
        marks: 2,
        question:
          "Explain why copying the English verb 'is' directly before a bare adjective breaks Mandarin grammar when describing someone's build, and translate *'My maternal aunt is very slim'* into natural Simplified Mandarin with tone-marked Pinyin.",
        hints: [
          "Mandarin adjectives act as built-in predicates linked by a degree adverb rather than the copula.",
          "Use 阿姨 (maternal aunt) + degree adverb + slim (瘦).",
        ],
        modelAnswer:
          "In Mandarin, bare adjectives like tall or slim do not take 是 (shì); instead, they link to the subject with a degree adverb such as 很 (hěn) or 非常 (fēicháng).\nTranslation: 我阿姨很瘦。(Wǒ āyí hěn shòu.)",
        markScheme: [
          {
            point: "States that Mandarin adjectives never take 是 (shì) directly and instead take a degree adverb like 很 (hěn)",
            keywords: ["是", "shì", "很", "hěn"],
          },
          {
            point: "Translates 'My maternal aunt is very slim' accurately without 是 (我阿姨很瘦 / Wǒ āyí hěn shòu)",
            keywords: ["很瘦", "hěn shòu"],
          },
        ],
        commonError:
          "Writing 我阿姨是瘦 or 我阿姨是很瘦 by translating English 'is' literally into 是.",
      },
      {
        id: "appearance-personality-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "height-hair-eyes",
        marks: 3,
        question:
          "Distinguish Mandarin's TWO continuous-state verbs used for (a) chosen hairstyles or facial hair and (b) innate facial features. Give ONE accurate Simplified Mandarin example phrase (with tone-marked Pinyin) for each, and explain the tone change on the innate-feature character versus the adjective 'long'.",
        hints: [
          "Recall the pair meaning 'keeping/maintaining' (hair/beard) vs 'grown/born with' (eyes/face/nose).",
          "Check the two tones of the multi-pronunciation character (多音字): third tone vs second tone.",
        ],
        modelAnswer:
          "1. 留着 (liúzhe — 'keeping/wearing') describes chosen hairstyles and beards, e.g. 留着黑色的短头发 (liúzhe hēisè de duǎn tóufa — having short black hair).\n2. 长着 (zhǎngzhe — 'born/grown with') describes innate facial features such as eyes, nose, mouth, or face shape, e.g. 长着一双大眼睛和一张圆脸 (zhǎngzhe yì shuāng dà yǎnjing hé yì zhāng yuánliǎn).\n3. Tone rule: in 长着, 长 is third-tone zhǎng ('to grow'), whereas in 长头发 ('long hair') it is second-tone cháng ('long').",
        markScheme: [
          {
            point: "Correctly defines 留着 (liúzhe) for hairstyles/beards with an accurate Mandarin example",
            keywords: ["留着", "liúzhe"],
          },
          {
            point: "Correctly defines 长着 (zhǎngzhe) for innate facial features with an accurate Mandarin example",
            keywords: ["长着", "zhǎngzhe"],
          },
          {
            point: "Explains the tone contrast: third-tone zhǎng (grow/born with) vs second-tone cháng (long)",
            keywords: ["zhǎng", "cháng", "third", "second"],
          },
        ],
        commonError:
          "Swapping 长着 onto hairstyles (长着短发) or pronouncing 长着 as second-tone chángzhe instead of third-tone zhǎngzhe.",
      },
      {
        id: "appearance-personality-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "wearing-clothes-glasses",
        marks: 3,
        question:
          "Explain how the character radicals AND Pinyin tones distinguish the Mandarin nouns for **'eyes'** and **'glasses'**, then write ONE grammatical Simplified Mandarin sentence (with tone-marked Pinyin) that uses BOTH nouns accurately.",
        hints: [
          "Compare the left radical of the second character in each word: eye radical vs metal radical.",
          "Remember to pair eyes with 长着 and glasses with 戴着 + 一副.",
        ],
        modelAnswer:
          "1. 眼睛 (yǎnjing — eyes, neutral tone on jing) has the eye radical 目 in BOTH characters.\n2. 眼镜 (yǎnjìng — glasses, 4th tone on jìng) ends with 镜, which carries the metal radical 钅 (evoking metal frames and lenses).\n3. Example sentence: 我妹妹长着一双大眼睛，戴着一副黑框眼镜。(Wǒ mèimei zhǎngzhe yì shuāng dà yǎnjing, dàizhe yí fù hēikuàng yǎnjìng.)",
        markScheme: [
          {
            point: "Identifies 眼睛 (yǎnjing — eyes, neutral tone) and the eye radical 目",
            keywords: ["眼睛", "yǎnjing", "目"],
          },
          {
            point: "Identifies 眼镜 (yǎnjìng — glasses, 4th tone) and the metal radical 钅",
            keywords: ["眼镜", "yǎnjìng", "钅"],
          },
          {
            point: "Uses both words accurately in one sentence with 长着 for eyes and 戴着 (+ 一副) for glasses",
            keywords: ["长着", "戴着", "一副", "dàizhe"],
          },
        ],
        commonError:
          "Writing 戴着一副眼睛 (wearing a pair of eyes!) or using 穿 instead of 戴 for glasses.",
      },
      {
        id: "appearance-personality-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "height-hair-eyes",
        marks: 3,
        question:
          "Translate this polite portrait into natural Simplified Mandarin with tone-marked Pinyin: *'My maternal uncle is of medium build and average height. He has short straight black hair, a prominent nose, and a mouth that often smiles.'*",
        hints: [
          "Maternal uncle = 舅舅 (jiùjiu); medium build = 中等身材; average height = 个子不高不矮.",
          "Split hairstyle (留着) from facial features (长着); prominent nose = 高高的鼻子; mouth that often smiles = 常常笑 / 爱笑的嘴巴.",
        ],
        modelAnswer:
          "我舅舅中等身材，个子不高不矮。他留着黑色的短直发，长着高高的鼻子和常常笑的嘴巴。\nWǒ jiùjiu zhōngděng shēncái, gèzi bù gāo bù ǎi. Tā liúzhe hēisè de duǎn zhífà, zhǎngzhe gāogāo de bízi hé chángcháng xiào de zuǐba.",
        markScheme: [
          {
            point: "Translates maternal uncle, medium build, and average height accurately without 是 (舅舅, 中等身材, 个子不高不矮)",
            keywords: ["舅舅", "中等身材", "不高不矮", "jiùjiu", "zhōngděng shēncái"],
          },
          {
            point: "Uses 留着 for short straight black hair (留着黑色的短直发 / 短短的黑色直发)",
            keywords: ["留着", "直发", "liúzhe", "zhífà"],
          },
          {
            point: "Uses 长着 with prominent nose (高高的鼻子) and smiling mouth (嘴巴 / 常常笑)",
            keywords: ["高高的鼻子", "鼻子", "嘴巴", "bízi", "zuǐba"],
          },
        ],
        commonError:
          "Inserting 是 before 中等身材 or using 叔叔 (paternal uncle) instead of 舅舅 (maternal uncle), or mixing up 直发 (straight hair) with 卷发 (curly hair).",
      },
      {
        id: "appearance-personality-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "wearing-clothes-glasses",
        marks: 4,
        question:
          "Sort these FOUR items under the correct Mandarin wearing verb and write each phrase with its **exact measure word** in Simplified Mandarin plus tone-marked Pinyin: (1) a pair of sunglasses, (2) a sweater, (3) a scarf, (4) a pair of white socks.",
        hints: [
          "Test each item with the Thread-Through rule: garments/footwear → 穿; face/neck accessories → 戴.",
          "Verify all four classifiers: sunglasses (副), sweater (件), scarf (条), socks (双).",
        ],
        modelAnswer:
          "1. Sunglasses (accessory → 戴): 戴一副太阳镜 (dài yí fù tàiyángjìng)\n2. Sweater (garment → 穿): 穿一件毛衣 (chuān yí jiàn máoyī)\n3. Scarf (neck accessory → 戴): 戴一条围巾 (dài yì tiáo wéijīn)\n4. White socks (footwear → 穿): 穿一双白色的袜子 (chuān yì shuāng báisè de wàzi)",
        markScheme: [
          {
            point: "Pairs sunglasses with 戴 and exact classifier 一副太阳镜 (dài yí fù tàiyángjìng)",
            keywords: ["一副太阳镜", "yí fù tàiyángjìng"],
          },
          {
            point: "Pairs sweater with 穿 and exact classifier 一件毛衣 (chuān yí jiàn máoyī)",
            keywords: ["一件毛衣", "yí jiàn máoyī"],
          },
          {
            point: "Pairs scarf with 戴 and exact classifier 一条围巾 (dài yì tiáo wéijīn)",
            keywords: ["戴一条围巾", "dài yì tiáo wéijīn", "一条围巾"],
          },
          {
            point: "Pairs white socks with 穿 and exact classifier 一双(白色)袜子 (chuān yì shuāng báisè de wàzi)",
            keywords: ["一双白色", "袜子", "yì shuāng", "wàzi"],
          },
        ],
        commonError:
          "Using 穿 for scarves (because scarves are fabric) or using 双 instead of 副 for sunglasses by translating English 'a pair' literally.",
      },
      {
        id: "appearance-personality-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "wearing-clothes-glasses",
        marks: 4,
        question:
          "Translate this IGCSE photo-identification sentence into Simplified Mandarin with tone-marked Pinyin, putting the full descriptive modifier BEFORE the person noun: *'The girl standing on the right wearing a school uniform, white trainers, and a pair of earrings is my older paternal female cousin.'*",
        hints: [
          "Structure: 站在右边、穿着…、戴着…的女生是我___。",
          "Check classifiers and kinship: 校服 (套/件), 运动鞋 (双), 耳环 (对 + 戴着!), older paternal female cousin = 堂姐 (tángjiě).",
        ],
        modelAnswer:
          "站在右边、穿着一套校服和一双白色运动鞋、戴着一对耳环的女生是我堂姐。\nZhàn zài yòubiān, chuānzhe yí tào xiàofú hé yì shuāng báisè yùndòngxié, dàizhe yí duì ěrhuán de nǚshēng shì wǒ tángjiě.",
        markScheme: [
          {
            point: "Places 'standing on the right' accurately at the start of the modifier (站在右边)",
            keywords: ["站在右边", "右边", "yòubiān"],
          },
          {
            point: "Uses 穿着 for both school uniform and white trainers (穿着…校服…运动鞋)",
            keywords: ["穿着", "校服", "运动鞋", "xiàofú", "yùndòngxié"],
          },
          {
            point: "Uses 戴着 + 一对耳环 accurately for earrings",
            keywords: ["戴着", "一对耳环", "耳环", "ěrhuán"],
          },
          {
            point: "Places 的女生 AFTER the modifier and translates older paternal female cousin as 堂姐 (tángjiě)",
            keywords: ["的女生", "堂姐", "tángjiě"],
          },
        ],
        commonError:
          "Putting 女生 at the very start of the sentence (copying English 'The girl standing on the right...'), writing 表姐 instead of 堂姐 for a paternal cousin, or using 穿 with earrings.",
      },
      {
        id: "appearance-personality-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "wearing-clothes-glasses",
        marks: 4,
        question:
          "Read the Mandarin witness note and answer in English:\n**校门口那位先生穿着一件深灰色的外套和一条黑色牛仔裤，脚上穿着一双棕色鞋子，头上戴着一顶蓝色的帽子，还戴着一个白色的口罩。他留着短短的棕色卷发，长着大耳朵。**\nGive FOUR separate details in English: (1) his upper and lower garments with colours, (2) his footwear with colour, (3) his TWO accessories with colours, and (4) his hairstyle and innate facial feature.",
        hints: [
          "Scan 穿着 first: 深灰色的外套, 黑色牛仔裤, 棕色鞋子.",
          "Scan 戴着 next: 蓝色的帽子, 白色的口罩; then check 留着 (hair) and 长着 (ears).",
        ],
        modelAnswer:
          "1. He is wearing a dark grey jacket/coat and black jeans.\n2. He is wearing brown shoes.\n3. His two accessories are a blue hat/cap and a white face mask.\n4. He has short curly brown hair and big ears.",
        markScheme: [
          {
            point: "Identifies dark grey jacket/coat and black jeans",
            keywords: ["grey", "jacket", "coat", "jeans"],
          },
          {
            point: "Identifies brown shoes",
            keywords: ["brown shoes", "brown"],
          },
          {
            point: "Identifies both accessories with colours: blue hat/cap and white face mask",
            keywords: ["blue hat", "blue cap", "mask"],
          },
          {
            point: "Identifies short curly brown hair and big ears",
            keywords: ["curly", "big ears", "ears"],
          },
        ],
        commonError:
          "Confusing 口罩 (face mask) with 眼镜 (glasses) or misreading 卷发 (curly hair) as straight hair.",
      },
      {
        id: "appearance-personality-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "height-hair-eyes",
        marks: 4,
        question:
          "Spot and correct FOUR distinct errors in this Year 9 draft, writing out the fully corrected Simplified Mandarin paragraph with tone-marked Pinyin:\n*妈妈是中等身材。她长着棕色的卷发，穿着一条黄色的项链，还戴着一件红色的毛衣。*",
        hints: [
          "Error 1: Delete the copula before 中等身材; Error 2: Hairstyles take 留着, not 长着!",
          "Errors 3 & 4: Check 穿 vs 戴 — a necklace (项链) is an accessory, while a sweater (毛衣) is a garment!",
        ],
        modelAnswer:
          "Corrected Mandarin: 妈妈中等身材。她留着棕色的卷发，戴着一条黄色的项链，还穿着一件红色的毛衣。\nPinyin: Māma zhōngděng shēncái. Tā liúzhe zōngsè de juǎnfà, dàizhe yì tiáo huángsè de xiàngliàn, hái chuānzhe yí jiàn hóngsè de máoyī.",
        markScheme: [
          {
            point: "Removes 是 before 中等身材 (妈妈中等身材)",
            keywords: ["妈妈中等身材", "māma zhōngděng shēncái"],
          },
          {
            point: "Replaces 长着 with 留着 for curly brown hair (留着棕色的卷发)",
            keywords: ["留着", "liúzhe"],
          },
          {
            point: "Replaces 穿着 with 戴着 for the necklace (戴着一条黄色的项链)",
            keywords: ["戴着一条", "dàizhe yì tiáo"],
          },
          {
            point: "Replaces 戴着 with 穿着 for the red sweater (穿着一件红色的毛衣)",
            keywords: ["穿着一件", "chuānzhe yí jiàn"],
          },
        ],
        commonError:
          "Fixing the obvious sweater/necklace 穿-戴 swap while overlooking 是 before 中等身材 or leaving 长着 on hair.",
      },
      {
        id: "appearance-personality-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "wearing-clothes-glasses",
        marks: 4,
        question:
          "Explain why Mandarin groups **skirts** and **scarves** under the SAME measure word yet splits them across **two DIFFERENT wearing verbs**. Give an accurate Simplified Mandarin phrase (with tone-marked Pinyin) for EACH item, then combine both into one winter-outfit sentence using the continuous-state particle.",
        hints: [
          "Think about shape for the classifier (long, flowing/flexible items take 条) vs the Thread-Through test for the verb!",
          "Remember to attach 着 to both verbs in your combined winter sentence.",
        ],
        modelAnswer:
          "1. Shared classifier: Both skirts and scarves are long, flexible items, so both take the measure word 条 (tiáo).\n2. Different verbs: You step into and wear a skirt on your lower body as a garment, so it takes 穿 — 穿一条裙子 (chuān yì tiáo qúnzi). You wrap a scarf around your neck as an accessory, so it takes 戴 — 戴一条围巾 (dài yì tiáo wéijīn).\n3. Combined sentence: 冬天很冷，姐姐穿着一条黑色的长裙子，还戴着一条红色的围巾。(Dōngtiān hěn lěng, jiějie chuānzhe yì tiáo hēisè de cháng qúnzi, hái dàizhe yì tiáo hóngsè de wéijīn.)",
        markScheme: [
          {
            point: "Identifies 条 (tiáo) as the shared measure word for long/flexible items",
            keywords: ["条", "tiáo"],
          },
          {
            point: "Assigns skirt to 穿 with accurate phrase 一条裙子 (qúnzi)",
            keywords: ["一条裙子", "裙子", "qúnzi"],
          },
          {
            point: "Assigns scarf to 戴 with accurate phrase 一条围巾 (wéijīn)",
            keywords: ["一条围巾", "围巾", "wéijīn"],
          },
          {
            point: "Combines both accurately in one sentence using 穿着 and 戴着",
            keywords: ["穿着", "戴着", "chuānzhe", "dàizhe"],
          },
        ],
        commonError:
          "Assuming that because 裙子 and 围巾 share 一条 (and are both cloth), both must take 穿.",
      },
      {
        id: "appearance-personality-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "height-hair-eyes",
        marks: 5,
        question:
          "Compose a vivid Year 9 IGCSE photo-card description (55–75 Simplified characters + tone-marked Pinyin) of **a grandparent or favourite teacher** in a photograph. Include ALL FIVE elements: (1) polite height/build wording with zero copula errors, (2) hair or beard using the hairstyle state verb, (3) at least two facial features using the innate-feature state verb, (4) one garment with an exact classifier and wearing verb, and (5) one accessory with an exact classifier and wearing verb.",
        hints: [
          "Follow the Top-to-Bottom Scan: build (中等身材 / 个子不高不矮 / 微胖) → hair/beard (留着) → facial features (长着) → garment (穿着) → accessory (戴着).",
          "Double-check every single classifier (一件, 一条, 一套, 一副, 一顶, 一块) and make sure 是 never sits before an adjective!",
        ],
        modelAnswer:
          "照片里站在中间的老人是我外公。他个子不高不矮，有点儿微胖，中等身材。外公留着短短的白头发和白胡子，长着大耳朵、小眼睛和一张慈祥的圆脸。他穿着一件深蓝色的外套和一条灰色裤子，手腕上还戴着一块银色手表，鼻梁上戴着一副老花眼镜。\nZhàopiàn lǐ zhàn zài zhōngjiān de lǎorén shì wǒ wàigōng. Tā gèzi bù gāo bù ǎi, yǒudiǎnr wēipàng, zhōngděng shēncái. Wàigōng liúzhe duǎnduǎn de bái tóufa hé bái húzi, zhǎngzhe dà ěrduo, xiǎo yǎnjing hé yì zhāng cíxiáng de yuánliǎn. Tā chuānzhe yí jiàn shēnlánsè de wàitào hé yì tiáo huīsè kùzi, shǒuwàn shàng hái dàizhe yí kuài yínsè shǒubiǎo, bíliáng shàng dàizhe yí fù lǎohuā yǎnjìng.",
        markScheme: [
          {
            point: "Uses polite stature/build phrasing without 是 (个子 / 中等身材 / 微胖 / 很高 / 很瘦)",
            keywords: ["中等身材", "不高不矮", "微胖", "个子很高", "个子"],
          },
          {
            point: "Describes hairstyle or beard with 留着 (liúzhe)",
            keywords: ["留着", "liúzhe"],
          },
          {
            point: "Describes at least two innate facial features with 长着 (zhǎngzhe)",
            keywords: ["长着", "zhǎngzhe"],
          },
          {
            point: "Describes a garment accurately with 穿着 and an exact measure word (一件 / 一条 / 一套)",
            keywords: ["穿着", "一件", "一条", "一套", "chuānzhe"],
          },
          {
            point: "Describes an accessory accurately with 戴着 and an exact measure word (一副 / 一顶 / 一块)",
            keywords: ["戴着", "一副", "一顶", "一块", "dàizhe"],
          },
        ],
        commonError:
          "Repeating 他有… instead of splitting 留着 vs 长着, or dropping exact classifiers (e.g. writing 一个手表 instead of 一块手表, or 穿着眼镜 instead of 戴着一副眼镜).",
      },
    ],
  },
  {
    id: "appearance-personality-p4",
    title: "Written Paper 4: Personality Nuance, Comparisons & IGCSE Synthesis (性格与比较写作)",
    questions: [
      {
        id: "appearance-personality-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "personality-traits",
        marks: 2,
        question:
          "State the TWO strict grammar rules governing Mandarin's *'both ... and ...'* double-adjective pattern, and write ONE error-free Simplified Mandarin sentence (with tone-marked Pinyin) praising a classmate with two positive personality traits.",
        hints: [
          "Rule 1 concerns emotional polarity (positive/negative matching); Rule 2 bans a common degree adverb inside the pattern!",
          "Choose two positive traits such as 聪明, 勤快, 友好, 幽默, 认真, or 耐心.",
        ],
        modelAnswer:
          "Rules: (1) Both adjectives must share the same polarity (both positive or both negative—never mix a strength and a flaw). (2) Never insert 很 (hěn) inside 又…又….\nExample: 我的同桌又聪明又勤快。(Wǒ de tóngzhuō yòu cōngmíng yòu qínkuài.)",
        markScheme: [
          {
            point: "States both rules: same emotional polarity AND never inserting 很 (hěn) inside 又…又…",
            keywords: ["polarity", "same tone", "很", "hěn"],
          },
          {
            point: "Provides a grammatical positive-trait 又…又… example sentence with Pinyin",
            keywords: ["又聪明又", "又友好又", "又幽默又", "又认真又", "又勤快又", "又耐心又", "又开朗又", "又善良又"],
          },
        ],
        commonError:
          "Writing 又很聪明又很勤快 (sneaking 很 inside 又…又…) or mixing positive and negative traits like 又聪明又懒.",
      },
      {
        id: "appearance-personality-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "personality-traits",
        marks: 3,
        question:
          "Contrast the grammar slot and emotional nuance of Mandarin's TWO look-alike phrases for *'a little'*—one that gently softens mild criticism of a trait, and one that measures a small gap between two people—giving ONE Simplified Mandarin sentence (with tone-marked Pinyin) for each.",
        hints: [
          "Compare the phrase containing 有 (stands BEFORE an adjective) with the phrase starting with 一 (stands AFTER an adjective).",
          "Model traits: 害羞 / 严格 / 粗心 vs comparison gaps: 高一点儿 / 耐心一点儿.",
        ],
        modelAnswer:
          "1. 有点儿 (yǒudiǎnr) stands directly BEFORE an adjective and carries a mildly negative or apologetic nuance (softening criticism), e.g. 我妹妹有点儿害羞。(Wǒ mèimei yǒudiǎnr hàixiū.)\n2. 一点儿 (yìdiǎnr) stands directly AFTER an adjective in comparisons or requests to measure a small gap, e.g. 姐姐比我高一点儿。(Jiějie bǐ wǒ gāo yìdiǎnr.)",
        markScheme: [
          {
            point: "Explains 有点儿 (yǒudiǎnr) stands BEFORE an adjective with a mildly negative/softening nuance",
            keywords: ["有点儿", "yǒudiǎnr"],
          },
          {
            point: "Explains 一点儿 (yìdiǎnr) stands AFTER an adjective for comparison gaps or requests",
            keywords: ["一点儿", "yìdiǎnr"],
          },
          {
            point: "Gives accurate Mandarin examples placing each phrase in its exact slot",
            keywords: ["有点儿害羞", "有点儿严格", "有点儿粗心", "有点儿懒", "高一点儿", "耐心一点儿", "认真一点儿"],
          },
        ],
        commonError:
          "Swapping the two phrases to write 姐姐比我有点儿高 or 妹妹一点儿害羞.",
      },
      {
        id: "appearance-personality-p4-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "comparing-people",
        marks: 3,
        question:
          "Explain why translating *'My older cousin is much taller than me'* literally with Mandarin's default degree word for 'very' is ungrammatical, and write TWO accurate Simplified Mandarin sentences (with tone-marked Pinyin): one meaning *'much taller than me'* and one meaning *'even taller than me'*.",
        hints: [
          "Remember the red STOP sign: absolute adverbs (很, 非常, 真, 太) are banned after 比!",
          "Use post-adjective 得多 / 多了 for 'much taller', and pre-adjective 更 for 'even taller'.",
        ],
        modelAnswer:
          "In Mandarin, 很 (as well as 非常, 真, and 太) is an absolute degree adverb and is strictly forbidden after 比 (so 表哥比我很高 is ungrammatical).\n1. Much taller: 表哥比我高得多。(Biǎogē bǐ wǒ gāo de duō.) / 表哥比我高多了。(Biǎogē bǐ wǒ gāo duō le.)\n2. Even taller: 表哥比我更高。(Biǎogē bǐ wǒ gèng gāo.)",
        markScheme: [
          {
            point: "Identifies that 很 (and 非常/太) is forbidden/banned after 比",
            keywords: ["很", "forbidden", "banned", "ungrammatical"],
          },
          {
            point: "Translates 'much taller' using post-adjective 高得多 or 高多了",
            keywords: ["高得多", "高多了", "gāo de duō", "gāo duō le"],
          },
          {
            point: "Translates 'even taller' using pre-adjective 更高 (gèng gāo)",
            keywords: ["更高", "gèng gāo"],
          },
        ],
        commonError:
          "Writing 表哥比我很高 or 表哥比我非常高 under timed exam pressure, or putting 得多 before 高.",
      },
      {
        id: "appearance-personality-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "personality-traits",
        marks: 3,
        question:
          "Translate this balanced portrait into Grade-9 Simplified Mandarin with tone-marked Pinyin, avoiding any polarity clash: *'Although my music teacher looks a bit stern, she is actually both patient and kind-hearted, and she is never impatient.'*",
        hints: [
          "Use 虽然…，但是… + 有点儿严肃 (looks a bit stern = 看起来有点儿严肃).",
          "Both patient (耐心) and kind-hearted (善良) are positive → 又耐心又善良; never impatient = 从来不急躁.",
        ],
        modelAnswer:
          "虽然我的音乐老师看起来有点儿严肃，但是她其实又耐心又善良，而且从来不急躁。\nSuīrán wǒ de yīnyuè lǎoshī kàn qǐlái yǒudiǎnr yánsù, dànshì tā qíshí yòu nàixīn yòu shànliáng, érqiě cónglái bù jízào.",
        markScheme: [
          {
            point: "Uses 虽然…但是… cleanly with 有点儿严肃 (a bit stern)",
            keywords: ["虽然", "但是", "有点儿严肃", "yǒudiǎnr yánsù"],
          },
          {
            point: "Uses same-polarity 又耐心又善良 (both patient and kind-hearted) without 很",
            keywords: ["又耐心又善良", "yòu nàixīn yòu shànliáng", "又善良又耐心"],
          },
          {
            point: "Translates 'never impatient' accurately as 从来不急躁 (cónglái bù jízào)",
            keywords: ["从来不急躁", "不急躁", "cónglái bù jízào"],
          },
        ],
        commonError:
          "Mixing 严肃 and 耐心 inside 又…又… (又严肃又耐心), or writing 一点儿严肃 instead of 有点儿严肃.",
      },
      {
        id: "appearance-personality-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-people",
        marks: 4,
        question:
          "Turn the data below into FOUR distinct, error-free Simplified Mandarin comparison sentences (with tone-marked Pinyin), using each blueprint ONCE: (1) superiority + exact gap, (2) superiority + 'much more', (3) negative 'not as ... as', and (4) equality for a shared hobby.\n**Data**: Xiaoming = 174 cm (very diligent, loves swimming); Linlin = 166 cm (much more outgoing than Xiaoming, loves swimming just as much).",
        hints: [
          "Calculate the exact height gap first: 174 − 166 = 8 cm (八厘米) — place it AFTER 高 or 矮!",
          "Use 开朗得多 / 多了 for 'much more outgoing', 没有 for 'not as tall as', and 跟/和…一样喜欢游泳 for equality.",
        ],
        modelAnswer:
          "1. Exact gap: 小明比琳琳高八厘米。(Xiǎomíng bǐ Línlín gāo bā límǐ.)\n2. Much more: 琳琳比小明开朗得多。(Línlín bǐ Xiǎomíng kāilǎng de duō.)\n3. Not as ... as: 琳琳没有小明那么高。(Línlín méiyǒu Xiǎomíng nàme gāo.)\n4. Equality: 小明和琳琳一样喜欢游泳。(Xiǎomíng hé Línlín yíyàng xǐhuan yóuyǒng.)",
        markScheme: [
          {
            point: "Writes accurate exact height gap of 8 cm AFTER the adjective (高八厘米 / 矮八厘米)",
            keywords: ["高八厘米", "矮八厘米", "gāo bā límǐ", "ǎi bā límǐ"],
          },
          {
            point: "Writes 'much more outgoing' accurately with 开朗得多 or 开朗多了 (no 很)",
            keywords: ["开朗得多", "开朗多了", "kāilǎng de duō", "kāilǎng duō le"],
          },
          {
            point: "Writes a valid negative comparison using 没有 (琳琳没有小明那么高 / 没有小明高)",
            keywords: ["没有", "méiyǒu"],
          },
          {
            point: "Writes a valid equality sentence for swimming using 跟/和…一样 (一样喜欢游泳)",
            keywords: ["一样", "yíyàng", "游泳"],
          },
        ],
        commonError:
          "Putting 八厘米 before 高 (比琳琳八厘米高), slipping 很 after 比 or 一样, or reversing who is taller in the 没有 sentence.",
      },
      {
        id: "appearance-personality-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-people",
        marks: 4,
        question:
          "Read the Mandarin passage and answer in English:\n**我有两个堂兄弟，大堂哥叫浩然，小堂弟叫子轩。浩然今年十七岁，一米七九，性格又开朗又幽默，而且打网球比我厉害得多。子轩比浩然小五岁，没有浩然那么高，虽然表面上有点儿内向，但是学习非常认真，跟我一样喜欢下象棋。**\nProvide FOUR details in English: (1) Haoran's age, height, and two positive character traits, (2) Zixuan's exact age (show your calculation), (3) the contrast in Zixuan's personality, and (4) the exact hobby Zixuan shares with the writer.",
        hints: [
          "Check Haoran: 十七岁 (17), 一米七九 (1.79 m / 179 cm), 又开朗又幽默.",
          "Check Zixuan: 比浩然小五岁 (5 years younger → 17 − 5), 虽然…内向，但是…认真, and 下象棋 (playing Chinese chess).",
        ],
        modelAnswer:
          "1. Haoran is 17 years old, 1.79 m (179 cm) tall, and is both outgoing and humorous.\n2. Zixuan is 12 years old (17 − 5 = 12).\n3. Although Zixuan seems a bit introverted on the outside, he is very diligent/serious about his studies.\n4. Both Zixuan and the writer equally enjoy playing (Chinese) chess.",
        markScheme: [
          {
            point: "States Haoran's age (17), height (1.79 m / 179 cm), and traits (outgoing and humorous)",
            keywords: ["17", "179", "1.79", "outgoing", "humorous"],
          },
          {
            point: "Calculates Zixuan's exact age as 12 (17 − 5)",
            keywords: ["12", "twelve"],
          },
          {
            point: "Explains Zixuan's contrast: seems introverted yet studies diligently/seriously",
            keywords: ["introverted", "diligent", "serious"],
          },
          {
            point: "Identifies their shared hobby: playing chess (Chinese chess)",
            keywords: ["chess"],
          },
        ],
        commonError:
          "Adding 5 to 17 instead of subtracting for 比浩然小五岁 (giving 22 instead of 12), or confusing 网球 (tennis) with Zixuan's hobby 象棋 (chess).",
      },
      {
        id: "appearance-personality-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-people",
        marks: 4,
        question:
          "Spot and correct FOUR grammar mistakes in this Year 9 draft, writing out the fully corrected Simplified Mandarin paragraph with tone-marked Pinyin:\n*我表姐又善良又固执。她的个子比我很高，比我七厘米高，而且她的性格比我一样活泼。*",
        hints: [
          "Error 1: 又善良又固执 mixes positive + negative traits → switch to 虽然…，但是有点儿…!",
          "Errors 2–4: Remove banned 很 after 比 (use 得多/多了/更), move 七厘米 AFTER 高, and replace 比 with 跟/和 before 一样!",
        ],
        modelAnswer:
          "Corrected Mandarin: 我表姐虽然很善良，但是有点儿固执。她的个子比我高得多，比我高七厘米，而且她的性格跟我一样活泼。\nPinyin: Wǒ biǎojiě suīrán hěn shànliáng, dànshì yǒudiǎnr gùzhí. Tā de gèzi bǐ wǒ gāo de duō, bǐ wǒ gāo qī límǐ, érqiě tā de xìnggé gēn wǒ yíyàng huópō.",
        markScheme: [
          {
            point: "Fixes mixed-polarity 又善良又固执 using 虽然…但是(有点儿)固执",
            keywords: ["虽然", "但是", "有点儿固执", "suīrán"],
          },
          {
            point: "Removes banned 很 after 比 and upgrades to 比我高得多 / 高多了 / 更高",
            keywords: ["比我高得多", "比我高多了", "比我更高", "gāo de duō", "gāo duō le"],
          },
          {
            point: "Moves the exact gap 七厘米 AFTER 高 (高七厘米)",
            keywords: ["高七厘米", "gāo qī límǐ"],
          },
          {
            point: "Replaces 比我一样活泼 with 跟我一样活泼 or 和我一样活泼",
            keywords: ["跟我一样", "和我一样", "gēn wǒ yíyàng", "hé wǒ yíyàng"],
          },
        ],
        commonError:
          "Leaving 比我一样活泼 unfixed because both 比 and 一样 are comparison words, or forgetting that 固执 (stubborn) clashes with 善良 (kind-hearted) inside 又…又….",
      },
      {
        id: "appearance-personality-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-people",
        marks: 3,
        question:
          "Explain the exact logical difference between **小刚没有小明高** and **小刚不比小明高**. State which structure Year 9 students should use for a plain *'not as tall as'* statement, and rewrite that exact meaning starting with Xiaoming using the superiority particle.",
        hints: [
          "Compare strict inequality (<) versus denying '>' (which leaves ≤: shorter OR equal height!).",
          "Apply the Scale-Flip Check to start cleanly with 小明.",
        ],
        modelAnswer:
          "1. 小刚没有小明高 strictly means Xiaogang is shorter than Xiaoming (Xiaogang < Xiaoming) — this is the standard Year 9 structure for 'not as tall as'.\n2. 小刚不比小明高 merely denies the claim that Xiaogang is taller (Xiaogang ≤ Xiaoming), meaning Xiaogang is either shorter OR the exact same height (usually used to contradict someone).\n3. Superiority rewrite: 小明比小刚高。(Xiǎomíng bǐ Xiǎogāng gāo.)",
        markScheme: [
          {
            point: "Explains that 没有 strictly means shorter (<) and is the standard Year 9 choice for 'not as tall as'",
            keywords: ["strictly", "shorter", "<", "less"],
          },
          {
            point: "Explains that 不比 denies '>' and therefore allows equal height as well (≤ / shorter or same height)",
            keywords: ["equal", "same height", "≤", "denies", "contradict"],
          },
          {
            point: "Rewrites the meaning cleanly starting with Xiaoming: 小明比小刚高 (Xiǎomíng bǐ Xiǎogāng gāo)",
            keywords: ["小明比小刚高", "xiǎomíng bǐ xiǎogāng gāo"],
          },
        ],
        commonError:
          "Treating 没有 and 不比 as identical synonyms, or forgetting to swap Xiaogang and Xiaoming when switching from 没有 to 比 (writing 小刚比小明高 instead).",
      },
      {
        id: "appearance-personality-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "personality-traits",
        marks: 5,
        question:
          "Read this IGCSE character profile and answer in English:\n**我最佩服的人是我姑姑。她中等身材，留着一头黑色的短直发，总是穿着整洁的深蓝色外套，戴着一副细框眼镜和一块银色手表。在医院工作时，她非常认真，从来不粗心；面对生病的孩子，她比别人更有耐心，从来不急躁。虽然她平时对我有点儿严格，但是她又诚实又善良，我的梦想就是长大以后跟她一样当医生。**\nAnswer FIVE questions in English: (1) Describe her build and hairstyle, (2) Name her clothing item AND both accessories, (3) Give two contrasting points proving her professionalism at work, (4) Explain how she treats sick children compared to others, and (5) State the writer's balanced view of her AND the writer's future dream.",
        hints: [
          "Scan systematically: 中等身材 + 黑色的短直发; 深蓝色外套 + 细框眼镜 + 银色手表.",
          "Check the two antonym pairs: 认真 / 从来不粗心 and 更有耐心 / 从来不急躁; then read 虽然…严格，但是…诚实又善良 and 跟她一样当医生.",
        ],
        modelAnswer:
          "1. She is of medium build and has short straight black hair.\n2. She wears a neat dark blue coat/jacket, plus two accessories: thin-framed glasses and a silver wristwatch.\n3. At the hospital she is very diligent/serious and is never careless.\n4. With sick children, she is even more patient than other people and never gets impatient.\n5. Although she is a bit strict with the writer, she is both honest and kind-hearted; the writer's dream is to become a doctor just like her when grown up.",
        markScheme: [
          {
            point: "Identifies medium build and short straight black hair",
            keywords: ["medium", "straight"],
          },
          {
            point: "Names dark blue coat/jacket AND both glasses and silver watch",
            keywords: ["coat", "jacket", "glasses", "watch"],
          },
          {
            point: "States she is very diligent/serious and never careless at work",
            keywords: ["diligent", "serious", "careless"],
          },
          {
            point: "Explains she is even more patient than others with sick children and never impatient",
            keywords: ["patient", "impatient"],
          },
          {
            point: "Captures balanced opinion (a bit strict yet honest and kind-hearted) AND dream to become a doctor like her",
            keywords: ["strict", "honest", "kind", "doctor"],
          },
        ],
        commonError:
          "Omitting one of the two accessories (glasses or watch), or confusing 姑姑's 'never impatient' (从来不急躁) with being strict.",
      },
      {
        id: "appearance-personality-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "comparing-people",
        marks: 6,
        question:
          "IGCSE Extended Writing (90–120 Simplified characters + tone-marked Pinyin): Write a cohesive school-magazine portrait titled **'My Twin Classmates (我的双胞胎同学)'** showing how the two siblings look alike in some ways yet differ in style and character. Include ALL SIX elements: (1) one shared facial feature using the innate-feature state verb, (2) contrasting hairstyles using the hairstyle state verb, (3) distinct garments AND accessories splitting both wearing verbs with exact classifiers, (4) one twin described with a same-polarity positive paired-adjective pattern (no banned adverbs), (5) the other twin described with a balanced concession softening a mild flaw, and (6) at least TWO comparison structures—one superiority comparison with a degree modifier or exact gap (zero banned adverbs!) AND one 'not as ... as' or equality comparison.",
        hints: [
          "Plan 4 tight sentences: (1) Shared features (长着) + contrasting hair (留着); (2) Clothes + accessories (穿着 + classifier, 戴着 + classifier); (3) Twin A (又…又…) vs Twin B (虽然有点儿…，但是…); (4) 比 + exact gap/得多 + 没有 or 跟…一样.",
          "Audit your draft before finishing: zero 是 before adjectives, zero 很 inside 又…又… or after 比/一样, and exact classifiers on every garment and accessory!",
        ],
        modelAnswer:
          "双胞胎林浩和林宇都长着大眼睛和圆脸，但是林浩留着黑直发，林宇留着棕色卷发。林浩穿着一件白衬衫，戴着一副眼镜；林宇穿着一条牛仔裤，戴着一块手表。林浩又认真又勤快；林宇虽然有点儿害羞，但是非常善良。林浩比林宇高三厘米，林宇没有林浩那么严肃，而且跟我一样喜欢看书！\nShuāngbāotāi Lín Hào hé Lín Yǔ dōu zhǎngzhe dà yǎnjing hé yuánliǎn, dànshì Lín Hào liúzhe hēi zhífà, Lín Yǔ liúzhe zōngsè juǎnfà. Lín Hào chuānzhe yí jiàn bái chènshān, dàizhe yí fù yǎnjìng; Lín Yǔ chuānzhe yì tiáo niúzǎikù, dàizhe yí kuài shǒubiǎo. Lín Hào yòu rènzhēn yòu qínkuài; Lín Yǔ suīrán yǒudiǎnr hàixiū, dànshì fēicháng shànliáng. Lín Hào bǐ Lín Yǔ gāo sān límǐ, Lín Yǔ méiyǒu Lín Hào nàme yánsù, érqiě gēn wǒ yíyàng xǐhuan kànshū!",
        markScheme: [
          {
            point: "Uses 长着 (zhǎngzhe) for a shared innate facial feature (e.g. 大眼睛 / 圆脸)",
            keywords: ["长着", "zhǎngzhe"],
          },
          {
            point: "Uses 留着 (liúzhe) for contrasting hairstyles (e.g. 黑直发 vs 棕色卷发)",
            keywords: ["留着", "liúzhe"],
          },
          {
            point: "Splits 穿着 (with 一件/一条/一套/一双) and 戴着 (with 一副/一顶/一块) accurately",
            keywords: ["穿着", "戴着", "chuānzhe", "dàizhe"],
          },
          {
            point: "Uses same-polarity positive 又…又… with zero 很 inserted",
            keywords: ["又认真又", "又聪明又", "又勤快又", "又开朗又", "又活泼又", "又幽默又", "又善良又"],
          },
          {
            point: "Includes a balanced concession using 虽然…但是… and 有点儿 before a mild flaw",
            keywords: ["虽然", "但是", "有点儿", "yǒudiǎnr"],
          },
          {
            point: "Includes both an error-free 比 comparison with degree/exact gap AND a 没有 or 跟/和…一样 comparison",
            keywords: ["厘米", "得多", "多了", "一点儿", "没有", "一样"],
          },
        ],
        commonError:
          "Slipping 很 into 又…又… or after 比, misplacing the centimetre gap before 高 (三厘米高), writing 穿眼镜 instead of 戴着一副眼镜, or confusing 眼睛 with 眼镜 in an extended essay.",
      },
    ],
  },
];

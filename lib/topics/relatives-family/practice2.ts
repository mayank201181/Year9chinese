import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "relatives-family-p3",
    title: "Written Paper 3: Family-Tree Precision, Measure Words & Error Correction (称呼、量词与改错)",
    questions: [
      {
        id: "relatives-family-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "paternal-maternal-grandparents",
        marks: 3,
        question:
          "Explain the difference between **paternal** and **maternal** grandparent titles in Mandarin. Give (1) the two paternal titles with tone-marked Pinyin, (2) the two standard Singapore/Southern maternal titles with tone-marked Pinyin, and (3) what clue the shared first character in the Southern maternal titles gives.",
        hints: [
          "List father's parents first (both reduplicated titles with neutral second syllables).",
          "List mother's parents in Singapore Mandarin and explain the meaning of the prefix character.",
        ],
        modelAnswer:
          "1. Paternal grandparents (father's parents) are 爷爷 (yéye — father's father) and 奶奶 (nǎinai — father's mother).\n2. Standard Singapore and Southern maternal grandparents (mother's parents) are 外公 (wàigōng — mother's father) and 外婆 (wàipó — mother's mother).\n3. The shared prefix 外 (wài) means 'outer / maternal side', immediately signalling that these grandparents belong to mother's lineage rather than father's.",
        markScheme: [
          {
            point: "Names both paternal grandparents accurately: 爷爷 (yéye) and 奶奶 (nǎinai)",
            keywords: ["爷爷", "奶奶", "yéye", "nǎinai"],
          },
          {
            point: "Names both Southern/Singapore maternal grandparents accurately: 外公 (wàigōng) and 外婆 (wàipó)",
            keywords: ["外公", "外婆", "wàigōng", "wàipó"],
          },
          {
            point: "Explains that 外 (wài) means 'outer / maternal side'",
            keywords: ["外", "wài", "outer"],
          },
        ],
        commonError:
          "Swapping **爷爷/奶奶** (father's side) with **外公/外婆** (mother's side), or mistakenly explaining **外 (wài)** as meaning 'living overseas' instead of mother's lineage.",
      },
      {
        id: "relatives-family-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "paternal-maternal-grandparents",
        marks: 3,
        question:
          "A student from Northern China says they are visiting their mother's parents, using different names from a Singaporean classmate. Write (1) both Northern titles with tone-marked Pinyin, (2) why recognising them matters in listening assessments, and (3) one shared radical in several female elder characters that helps readers spot female relatives.",
        hints: [
          "Recall the Beijing/Northern equivalents of Singapore's 外公 and 外婆.",
          "Inspect the shared component in 奶, 婆, 姥, 姑, and 姨.",
        ],
        modelAnswer:
          "1. In Northern China (such as Beijing), mother's parents are commonly called 姥爷 (lǎoye — maternal grandfather) and 姥姥 (lǎolao — maternal grandmother).\n2. Recognising them is essential in IGCSE listening audio recordings from Northern speakers so you identify them as maternal grandparents rather than mistaking them for father's parents.\n3. Many female relative characters share the woman radical 女 (nǚ), seen in 奶, 婆, 姥, 姑, 姨, and 婶.",
        markScheme: [
          {
            point: "Writes both Northern maternal grandparent titles: 姥爷 (lǎoye) and 姥姥 (lǎolao)",
            keywords: ["姥爷", "姥姥", "lǎoye", "lǎolao"],
          },
          {
            point: "Explains that Northern/Beijing IGCSE audio recordings use them for maternal grandparents",
            keywords: ["beijing", "audio", "maternal"],
          },
          {
            point: "Identifies the woman radical 女 (nǚ) in female relative characters",
            keywords: ["女", "nǚ", "woman"],
          },
        ],
        commonError:
          "Hearing **姥爷 (lǎoye)** or **姥姥 (lǎolao)** on a Beijing listening track and wrongly identifying them as paternal grandparents (**爷爷/奶奶**).",
      },
      {
        id: "relatives-family-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "paternal-maternal-grandparents",
        marks: 4,
        question:
          "Write the exact Simplified Mandarin title and tone-marked Pinyin for the **spouses** of these four blood uncles and aunts: (1) father's older brother's wife, (2) father's younger brother's wife, (3) father's sister's husband, and (4) mother's sister's husband.",
        hints: [
          "Match each spouse to their blood-relative partner first: 伯伯, 叔叔, 姑姑, and 阿姨.",
          "Check which aunt-by-marriage uses 母 (mǔ), which is reduplicated (3rd + neutral tone), and which two uncles-by-marriage end in 父 (fu).",
        ],
        modelAnswer:
          "1. Father's older brother's wife: 伯母 (bómǔ)\n2. Father's younger brother's wife: 婶婶 (shěnshen)\n3. Father's sister's husband: 姑父 (gūfu)\n4. Mother's sister's husband: 姨父 (yífu)",
        markScheme: [
          {
            point: "Father's older brother's wife = 伯母 (bómǔ)",
            keywords: ["伯母", "bómǔ"],
          },
          {
            point: "Father's younger brother's wife = 婶婶 (shěnshen)",
            keywords: ["婶婶", "shěnshen"],
          },
          {
            point: "Father's sister's husband = 姑父 (gūfu)",
            keywords: ["姑父", "gūfu"],
          },
          {
            point: "Mother's sister's husband = 姨父 (yífu)",
            keywords: ["姨父", "yífu"],
          },
        ],
        commonError:
          "Swapping **伯母 (bómǔ)** and **婶婶 (shěnshen)** by forgetting the older/younger split for father's brothers, or confusing **姑父 (gūfu)** with **姨父 (yífu)**.",
      },
      {
        id: "relatives-family-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "cousins-family-tree",
        marks: 4,
        question:
          "You are **15 years old**. Determine the exact Simplified Mandarin title (with tone-marked Pinyin) for each of these four cousins, giving a brief reason for each: (1) father's older brother's 12-year-old daughter, (2) father's younger brother's 19-year-old son, (3) mother's brother's 17-year-old daughter, and (4) father's sister's 10-year-old son.",
        hints: [
          "Step 1: Apply the 'father's brother?' test (yes = 堂; no = 表 — remember father's sister's child is 表!).",
          "Step 2: Compare every cousin's age directly against YOUR age (15), never against your parents' ages.",
        ],
        modelAnswer:
          "1. 堂妹 (tángmèi) — father's brother's child takes 堂, and 12 < 15 (female, younger) takes 妹.\n2. 堂哥 (tánggē) — father's brother's child takes 堂, and 19 > 15 (male, older than you) takes 哥.\n3. 表姐 (biǎojiě) — mother's brother's child takes 表, and 17 > 15 (female, older) takes 姐.\n4. 表弟 (biǎodì) — father's sister's child takes 表 (different paternal surname), and 10 < 15 (male, younger) takes 弟.",
        markScheme: [
          {
            point: "Father's older brother's 12-year-old daughter = 堂妹 (tángmèi)",
            keywords: ["堂妹", "tángmèi"],
          },
          {
            point: "Father's younger brother's 19-year-old son = 堂哥 (tánggē)",
            keywords: ["堂哥", "tánggē"],
          },
          {
            point: "Mother's brother's 17-year-old daughter = 表姐 (biǎojiě)",
            keywords: ["表姐", "biǎojiě"],
          },
          {
            point: "Father's sister's 10-year-old son = 表弟 (biǎodì)",
            keywords: ["表弟", "biǎodì"],
          },
        ],
        commonError:
          "Calling father's younger brother's 19-year-old son **堂弟** because his father is younger than Dad, or calling father's sister's son **堂弟** instead of **表弟**.",
      },
      {
        id: "relatives-family-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "cousins-family-tree",
        marks: 4,
        question:
          "Compare the three essential Mandarin classifiers for people. Explain when each classifier is used, give one accurate Mandarin phrase (with tone-marked Pinyin) for all three, and state the mandatory number rule for 'two' placed directly before any classifier.",
        hints: [
          "Distinguish: total household size, everyday counting of cousins/relatives, and polite respect for elders/professions.",
          "Remember which Mandarin character for 'two' must always precede a measure word.",
        ],
        modelAnswer:
          "1. 口 (kǒu) counts the total number of family members living in one household — e.g. 我家有五口人 (Wǒ jiā yǒu wǔ kǒu rén).\n2. 个 (gè) is the general everyday classifier for relatives, siblings, and cousins — e.g. 我有两个表妹 (Wǒ yǒu liǎng gè biǎomèi).\n3. 位 (wèi) is the polite, respectful classifier for elders, teachers, guests, and professions — e.g. 我伯伯是一位医生 (Wǒ bóbo shì yí wèi yīshēng) or 这位是我外婆 (Zhè wèi shì wǒ wàipó).\n4. Directly before any measure word, always use 两 (liǎng) for 'two', never 二 (èr) — e.g. 两个堂姐, 两位老人.",
        markScheme: [
          {
            point: "Explains 口 (kǒu) for total household members with an accurate example",
            keywords: ["口", "kǒu"],
          },
          {
            point: "Explains 个 (gè) as the general classifier for relatives/cousins with an example",
            keywords: ["个", "gè"],
          },
          {
            point: "Explains 位 (wèi) as the polite/respectful classifier for elders or professions with an example",
            keywords: ["位", "wèi"],
          },
          {
            point: "States the rule to use 两 (liǎng), never 二 (èr), directly before a measure word",
            keywords: ["两", "liǎng"],
          },
        ],
        commonError:
          "Using **口** to count individual cousins outside one's household (~~三口表弟~~) or writing **二个** instead of **两个**.",
      },
      {
        id: "relatives-family-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "visiting-relatives",
        marks: 4,
        question:
          "Four distinct two-character Mandarin verbs express English 'to visit' depending on affection, formality, holiday custom, or long-distance travel. Write all four Simplified Mandarin verbs with tone-marked Pinyin and state the exact context when each is used.",
        hints: [
          "Recall the warm verb for visiting elders/unwell relatives and the courteous verb for formal visits.",
          "Recall the Chinese New Year visiting verb and the verb for travelling far away/overseas to visit relatives.",
        ],
        modelAnswer:
          "1. 看望 (kànwàng) — to visit an elder, relative, or unwell person warmly with care (e.g. 去医院看望爷爷).\n2. 拜访 (bàifǎng) — to pay a courteous or formal visit (e.g. 拜访了很多亲戚).\n3. 拜年 (bàinián) — specifically to pay Chinese New Year greeting visits to relatives and elders (e.g. 大年初一去外婆家拜年).\n4. 探亲 (tànqīn) — to travel (often far away or overseas) to visit relatives (e.g. 暑假回英国探亲).",
        markScheme: [
          {
            point: "看望 (kànwàng) — warm, affectionate visit to elders or relatives",
            keywords: ["看望", "kànwàng"],
          },
          {
            point: "拜访 (bàifǎng) — formal or courteous visit",
            keywords: ["拜访", "bàifǎng"],
          },
          {
            point: "拜年 (bàinián) — Chinese New Year greeting visit",
            keywords: ["拜年", "bàinián"],
          },
          {
            point: "探亲 (tànqīn) — travelling (often overseas/far away) to visit relatives",
            keywords: ["探亲", "tànqīn"],
          },
        ],
        commonError:
          "Using plain **看 (kàn)** or **看见 (kànjiàn — to see/spot)** instead of **看望 (kànwàng)**, or confusing **拜年** (CNY only) with year-round **看望**.",
      },
      {
        id: "relatives-family-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "paternal-maternal-grandparents",
        marks: 3,
        question:
          "In Singapore and China, speakers often address non-relatives of their parents' generation using two everyday kinship words. (1) Write both Simplified Mandarin words with tone-marked Pinyin, (2) give real-world examples of people you would address this way, and (3) explain the exam mistake students must avoid because of this social habit.",
        hints: [
          "Think of the Chinese equivalents of Singapore's 'Uncle' and 'Auntie' at a hawker centre.",
          "Contrast warm social greetings with precise blood-lineage questions on a family tree.",
        ],
        modelAnswer:
          "1. The two everyday social titles are 叔叔 (shūshu — Uncle) and 阿姨 (āyí — Auntie).\n2. Speakers use them politely for non-relatives of their parents' generation, such as a friend's father or mother, a taxi driver, or a hawker-centre stallholder.\n3. In exam family-tree questions, students must avoid lazily translating every uncle as 叔叔 and every aunt as 阿姨 — they must match exact blood titles like 伯伯 (father's older brother), 舅舅 (mother's brother), and 姑姑 (father's sister).",
        markScheme: [
          {
            point: "Identifies both social terms accurately: 叔叔 (shūshu) and 阿姨 (āyí)",
            keywords: ["叔叔", "阿姨", "shūshu", "āyí"],
          },
          {
            point: "Gives realistic social contexts (e.g. polite address for taxi drivers, hawker stallholders, friends' parents)",
            keywords: ["hawker", "taxi", "polite"],
          },
          {
            point: "Warns not to overwrite exact blood titles (伯伯, 舅舅, 姑姑) in exam family trees",
            keywords: ["舅舅", "姑姑", "伯伯", "blood"],
          },
        ],
        commonError:
          "Letting Singapore's polite social habit of saying **叔叔/阿姨** cause careless exam errors like calling mother's brother **叔叔** instead of **舅舅**.",
      },
      {
        id: "relatives-family-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "visiting-relatives",
        marks: 4,
        question:
          "Rewrite this faulty Year 9 passage in accurate Simplified Mandarin (with tone-marked Pinyin underneath), fixing **FOUR** distinct mistakes:\n*'我家有五个口人。我爸爸的妹妹是我的阿姨，她在上海住。每年暑假我们坐飞机去上海看见她。'*",
        hints: [
          "Mistake 1: Check the double classifier 五个口人. Mistake 2: Check father's sister (爸爸的妹妹).",
          "Mistake 3: Check residence word order (在上海住). Mistake 4: Check the verb for warmly visiting a relative (看见).",
        ],
        modelAnswer:
          "Corrected Mandarin: 我家有五口人。我爸爸的妹妹是我的姑姑，她住在上海。每年暑假我们坐飞机去上海看望她。\nPinyin: Wǒ jiā yǒu wǔ kǒu rén. Wǒ bàba de mèimei shì wǒ de gūgu, tā zhù zài Shànghǎi. Měinián shǔjià wǒmen zuò fēijī qù Shànghǎi kànwàng tā.",
        markScheme: [
          {
            point: "Removes extra 个 to write 五口人 (wǔ kǒu rén)",
            keywords: ["五口人", "wǔ kǒu rén"],
          },
          {
            point: "Corrects father's sister from 阿姨 to 姑姑 (gūgu)",
            keywords: ["姑姑", "gūgu"],
          },
          {
            point: "Fixes residence word order from 在上海住 to 住在上海 (zhù zài Shànghǎi)",
            keywords: ["住在上海", "zhù zài shànghǎi"],
          },
          {
            point: "Replaces 看见 with the caring visiting verb 看望 (kànwàng)",
            keywords: ["看望", "kànwàng"],
          },
        ],
        commonError:
          "Leaving **五个口人** with two stacked classifiers or leaving **在上海住** before the verb instead of using **住在 + Place**.",
      },
      {
        id: "relatives-family-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "family-celebrations-writing",
        marks: 4,
        question:
          "Spot and correct **FOUR** errors in this Year 9 draft about a maternal grandmother, writing the corrected Simplified Mandarin and tone-marked Pinyin:\n*'我的外婆今年七十二岁，以前是一口老师，现在已经退休了。我很疼爱外婆。虽然她年纪大了，她每天都去公园散步。我有二个表妹也很喜欢她。'*",
        hints: [
          "Error 1: Classifier for a teacher (一口老师). Error 2: Cultural direction of 我很疼爱外婆.",
          "Error 3: Missing paired partner after 虽然. Error 4: Number 'two' directly before 个 (二个表妹).",
        ],
        modelAnswer:
          "Corrected Mandarin: 我的外婆今年七十二岁，以前是一位老师，现在已经退休了。我很尊敬外婆（or 我很爱外婆）。虽然她年纪大了，但是她每天都去公园散步。我有两个表妹也很喜欢她。\nPinyin: Wǒ de wàipó jīnnián qīshí'èr suì, yǐqián shì yí wèi lǎoshī, xiànzài yǐjīng tuìxiū le. Wǒ hěn zūnjìng wàipó (Wǒ hěn ài wàipó). Suīrán tā niánjì dà le, dànshì tā měitiān dōu qù gōngyuán sànbù. Wǒ yǒu liǎng gè biǎomèi yě hěn xǐhuan tā.",
        markScheme: [
          {
            point: "Fixes 一口老师 to polite 一位老师 (yí wèi lǎoshī)",
            keywords: ["一位老师", "yí wèi lǎoshī"],
          },
          {
            point: "Fixes upward direction of 疼爱 to 很爱 or 尊敬 (zūnjìng)",
            keywords: ["尊敬", "zūnjìng", "很爱", "hěn ài"],
          },
          {
            point: "Adds 但是 (or 可是) to complete the 虽然…但是… connective pair",
            keywords: ["但是", "dànshì", "可是", "kěshì"],
          },
          {
            point: "Fixes 二个表妹 to 两个表妹 (liǎng gè biǎomèi)",
            keywords: ["两个表妹", "两个", "liǎng gè"],
          },
        ],
        commonError:
          "Missing the cultural-direction mistake in **我很疼爱外婆** — **疼爱** flows only from elders down to children (**外婆很疼爱我**), whereas grandchildren use **爱** or **尊敬**.",
      },
      {
        id: "relatives-family-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cousins-family-tree",
        marks: 4,
        question:
          "Read this Mandarin family-tree puzzle and answer all four parts (give exact Mandarin titles with Pinyin for parts 2–4):\n**我叫周浩，今年十四岁。我爷爷有三个孩子：老大是周强，老二是周明（我爸爸），老三是周芳。周强有一个十六岁的儿子周杰；周芳嫁给了林先生，他们有一个十一岁的女儿林美。**\n(1) What is 周浩's family surname and why does 林美 have a different surname? (2) What does 周浩 call 周强 and 周芳? (3) What does 周浩 call 周杰? (4) What does 周浩 call 林美?",
        hints: [
          "Trace Grandpa's three children in birth order: 老大 (eldest) > 老二 (Dad) > 老三 (youngest).",
          "Apply the paternal-brother rule (堂) vs father's-sister rule (表), and compare both cousins' ages (16 and 11) against 周浩's age (14).",
        ],
        modelAnswer:
          "1. 周浩's paternal family surname is Zhōu (周); 林美 carries surname Lín because her mother 周芳 married Mr Lin and children traditionally inherit their husband's/father's surname.\n2. 周浩 calls 周强 (father's older brother) 伯伯 (bóbo) and 周芳 (father's sister) 姑姑 (gūgu).\n3. 周浩 calls 周杰 堂哥 (tánggē) — father's brother's son (same surname → 堂) and older than 14 (16 > 14 → 哥).\n4. 周浩 calls 林美 表妹 (biǎomèi) — father's sister's daughter (different surname → 表) and younger than 14 (11 < 14 → 妹).",
        markScheme: [
          {
            point: "Identifies paternal surname Zhōu and explains 林美 takes her father's/husband's surname Lín",
            keywords: ["zhōu", "paternal", "husband's"],
          },
          {
            point: "Identifies 周强 as 伯伯 (bóbo) and 周芳 as 姑姑 (gūgu)",
            keywords: ["伯伯", "bóbo", "姑姑", "gūgu"],
          },
          {
            point: "Identifies 周杰 as 堂哥 (tánggē)",
            keywords: ["堂哥", "tánggē"],
          },
          {
            point: "Identifies 林美 as 表妹 (biǎomèi)",
            keywords: ["表妹", "biǎomèi"],
          },
        ],
        commonError:
          "Calling father's sister's daughter 林美 **堂妹** because she descends from **爷爷** — forgetting that **姑姑**'s children take her husband's surname and therefore use **表 (biǎo)**.",
      },
    ],
  },
  {
    id: "relatives-family-p4",
    title: "Written Paper 4: Translation, Reading Comprehension & IGCSE Writing (翻译、阅读与写作)",
    questions: [
      {
        id: "relatives-family-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "visiting-relatives",
        marks: 2,
        question:
          "Translate this sentence into natural Simplified Mandarin (include tone-marked Pinyin underneath): *'My maternal grandmother is seventy-six years old this year and has already retired.'*",
        hints: [
          "Use the exact maternal grandmother title (外婆 or 姥姥), NOT paternal 奶奶.",
          "Remember the fixed retirement structure: 已经 + 退休 + 了.",
        ],
        modelAnswer:
          "我外婆今年七十六岁，已经退休了。\nWǒ wàipó jīnnián qīshíliù suì, yǐjīng tuìxiū le.",
        markScheme: [
          {
            point: "Uses maternal grandmother title 外婆 (or 姥姥) and accurate age 七十六岁",
            keywords: ["外婆", "姥姥", "wàipó", "lǎolao"],
          },
          {
            point: "Uses 已经退休了 (yǐjīng tuìxiū le) in the right word order",
            keywords: ["已经退休了", "退休", "tuìxiū"],
          },
        ],
        commonError:
          "Translating maternal grandmother as **奶奶** (paternal) or placing **已经** after **退休** (~~退休已经了~~).",
      },
      {
        id: "relatives-family-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "family-celebrations-writing",
        marks: 2,
        question:
          "Translate this sentence into Simplified Mandarin (include tone-marked Pinyin underneath): *'My older paternal female cousin (father's brother's daughter) and I have a very good relationship and often chat together.'*",
        hints: [
          "Father's brother's older daughter = 堂姐 (tángjiě).",
          "Combine 关系很好 (or 相处得很好) with 常常一起聊天儿.",
        ],
        modelAnswer:
          "我和堂姐关系很好，常常一起聊天儿。\nWǒ hé tángjiě guānxi hěn hǎo, chángcháng yìqǐ liáotiānr.",
        markScheme: [
          {
            point: "Uses exact cousin title 堂姐 (tángjiě) and relationship phrase 关系很好 (or 相处得很好)",
            keywords: ["堂姐", "tángjiě"],
          },
          {
            point: "Includes 常常一起聊天儿 / 聊天 (chángcháng yìqǐ liáotiānr)",
            keywords: ["聊天", "liáotiān"],
          },
        ],
        commonError:
          "Writing **表姐** instead of **堂姐** for father's brother's older daughter, or omitting **一起** before **聊天儿**.",
      },
      {
        id: "relatives-family-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "visiting-relatives",
        marks: 3,
        question:
          "Translate this holiday-visit sentence into natural Simplified Mandarin following chronological STPVO word order (with tone-marked Pinyin underneath): *'Every summer holiday, my parents and I fly to London to visit my paternal aunt.'*",
        hints: [
          "Order the chunks like a film: Time (每年暑假) → Subject + Companion (我和爸爸妈妈) → Transport (坐飞机) → Destination (去伦敦) → Purpose (看望姑姑).",
          "Check father's sister carefully: 姑姑 (gūgu), not 阿姨 (āyí)!",
        ],
        modelAnswer:
          "每年暑假，我和爸爸妈妈坐飞机去伦敦看望姑姑。\nMěinián shǔjià, wǒ hé bàba māma zuò fēijī qù Lúndūn kànwàng gūgu.",
        markScheme: [
          {
            point: "Places time expression 每年暑假 first with subject 我和爸爸妈妈 (or 父母)",
            keywords: ["每年暑假", "měinián shǔjià"],
          },
          {
            point: "Uses chronological transport + destination 坐飞机去伦敦 (zuò fēijī qù Lúndūn)",
            keywords: ["坐飞机去伦敦", "坐飞机", "zuò fēijī"],
          },
          {
            point: "Ends with respectful visiting verb 看望 and paternal aunt 姑姑 (gūgu)",
            keywords: ["看望", "姑姑", "kànwàng", "gūgu"],
          },
        ],
        commonError:
          "Putting **坐飞机** or **每年暑假** at the end of the sentence (English word order), or mistranslating paternal aunt as **阿姨**.",
      },
      {
        id: "relatives-family-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "family-celebrations-writing",
        marks: 3,
        question:
          "Combine these three ideas into ONE fluent Simplified Mandarin sentence (with tone-marked Pinyin underneath) using a simultaneous-action pattern and a festive atmosphere adjective: (1) At Spring Festival our whole family goes to our maternal grandparents' home. (2) We eat dumplings and watch TV at the same time. (3) It is very lively.",
        hints: [
          "Start with 春节时 / 春节的时候 + 我们全家去外公外婆家.",
          "Join 'eat dumplings' and 'watch TV' with 一边…，一边…, then finish with 非常热闹!",
        ],
        modelAnswer:
          "春节的时候，我们全家去外公外婆家，一边吃饺子，一边看电视，非常热闹！\nChūnjié de shíhou, wǒmen quánjiā qù wàigōng wàipó jiā, yìbiān chī jiǎozi, yìbiān kàn diànshì, fēicháng rènao!",
        markScheme: [
          {
            point: "Includes Spring Festival time phrase (春节) and maternal grandparents' home (外公外婆家 / 外婆家)",
            keywords: ["春节", "外公", "外婆", "chūnjié"],
          },
          {
            point: "Joins eating dumplings and watching TV with 一边…一边… (yìbiān... yìbiān...)",
            keywords: ["一边", "yìbiān"],
          },
          {
            point: "Describes the festive atmosphere with 很热闹 / 非常热闹 (rènao)",
            keywords: ["热闹", "rènao"],
          },
        ],
        commonError:
          "Writing short disconnected clauses instead of linking both actions with **一边…一边…**, or using **爷爷奶奶家** instead of **外公外婆家**.",
      },
      {
        id: "relatives-family-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "family-celebrations-writing",
        marks: 4,
        question:
          "Write TWO separate Simplified Mandarin sentences (with tone-marked Pinyin underneath) showcasing two different paired connectives: (1) an 'although..., yet...' sentence contrasting an elder relative's age or busy job with an active or caring habit, and (2) a 'not only..., but also...' sentence praising two positive qualities of an aunt, uncle, or cousin.",
        hints: [
          "Sentence 1: Pair 虽然 (suīrán) with 但是 (dànshì) or 可是 (kěshì) — never drop the second half!",
          "Sentence 2: Pair 不但 (búdàn) with 而且 (érqiě) to add a second positive quality.",
        ],
        modelAnswer:
          "1. 虽然爷爷年纪大了，但是他每天都很喜欢和我们聊天儿。\nSuīrán yéye niánjì dà le, dànshì tā měitiān dōu hěn xǐhuan hé wǒmen liáotiānr.\n2. 我阿姨不但很聪明，而且做饭做得特别好吃。\nWǒ āyí búdàn hěn cōngming, érqiě zuòfàn zuò de tèbié hǎochī.",
        markScheme: [
          {
            point: "Correctly uses the full paired connective 虽然…，但是… (or 可是) in Sentence 1",
            keywords: ["虽然", "但是", "suīrán", "dànshì"],
          },
          {
            point: "Names an elder relative (爷爷/奶奶/外公/外婆/伯伯/叔叔) with a valid contrast",
            keywords: ["爷爷", "外公", "奶奶", "外婆", "伯伯", "叔叔"],
          },
          {
            point: "Correctly uses the full paired connective 不但…，而且… in Sentence 2",
            keywords: ["不但", "而且", "búdàn", "érqiě"],
          },
          {
            point: "Names an aunt, uncle, or cousin with two positive qualities",
            keywords: ["阿姨", "姑姑", "舅妈", "舅舅", "表姐", "堂姐", "表哥", "堂哥"],
          },
        ],
        commonError:
          "Copying English by leaving out **但是** after **虽然**, or mismatching **不但** with **但是** instead of **而且**.",
      },
      {
        id: "relatives-family-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "visiting-relatives",
        marks: 4,
        question:
          "Read the passage carefully and answer all four questions in English (citing the Mandarin title for part 1):\n**我叫苏晴，住在新加坡。我妈妈有一个哥哥和一个妹妹。哥哥住在悉尼，是一位很有经验的律师；妹妹住在香港，在一家餐厅当厨师。虽然他们离新加坡都很远，但是我们常常在网上聊天儿。去年冬天我们全家坐飞机去香港看望了妹妹一家，还和表弟一起去了公园。**\n(1) What Mandarin title should 苏晴 call her mother's brother, and what is his job? (2) Where does mother's sister work and what is her job? (3) How do they stay in touch despite living far away? (4) When did 苏晴's family travel to Hong Kong and which cousin went to the park with 苏晴?",
        hints: [
          "Remember that mother's older brother does NOT take 伯伯! Check 律师 (lawyer) and 厨师 (chef).",
          "Scan 常常在网上聊天儿 (how they stay in touch) and 去年冬天 / 表弟 (when and which cousin).",
        ],
        modelAnswer:
          "1. 苏晴 should call her mother's older brother 舅舅 (jiùjiu), and he is an experienced lawyer.\n2. Mother's younger sister works as a chef in a restaurant in Hong Kong.\n3. Despite living far from Singapore, they often chat online.\n4. They flew to Hong Kong last winter and went to the park with 苏晴's younger male cousin (表弟).",
        markScheme: [
          {
            point: "Identifies mother's brother as 舅舅 (jiùjiu) and his job as a lawyer",
            keywords: ["舅舅", "jiùjiu", "lawyer"],
          },
          {
            point: "States mother's sister works as a chef in a restaurant",
            keywords: ["chef", "restaurant"],
          },
          {
            point: "States they stay in touch by chatting online",
            keywords: ["online", "chat"],
          },
          {
            point: "Gives last winter and younger male cousin (表弟)",
            keywords: ["winter", "younger"],
          },
        ],
        commonError:
          "Calling mother's older brother **伯伯** instead of **舅舅**, or misreading **表弟** as 'older brother' instead of 'younger male cousin'.",
      },
      {
        id: "relatives-family-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "family-celebrations-writing",
        marks: 4,
        question:
          "Read this diary entry about a festive gathering and answer in English:\n**大年初一，我们全家一大早就去外公外婆家拜年。那天来了很多亲戚：舅舅、舅妈、阿姨、姨父，还有三个表妹和两个表哥，家里非常热闹！中午大家一起吃了丰盛的团圆饭，下午我们一边喝茶一边听外公讲故事，最后全家人一起拍了一张全家福。外婆非常疼爱我，给了我一个大红包。**\nGive FOUR details: (1) what specific New Year custom the family carried out early on Day 1 and whose house they went to, (2) how many cousins attended altogether (specifying younger female vs older male), (3) a pair of afternoon activities mentioned, and (4) how Grandma showed her affection.",
        hints: [
          "Decode 外公外婆家拜年 (maternal side + CNY greetings visit) and add 三个表妹 + 两个表哥.",
          "Scan the afternoon clause (一边喝茶一边听外公讲故事, 拍了一张全家福) and final sentence (疼爱 / 大红包).",
        ],
        modelAnswer:
          "1. They went to their maternal grandparents' home to pay Chinese New Year greeting visits (拜年).\n2. Five cousins attended in total: three younger female cousins (表妹) and two older male cousins (表哥).\n3. In the afternoon they drank tea while listening to Grandpa tell stories, and took a whole-family portrait photo together.\n4. Maternal Grandma doted deeply on the writer and gave the writer a big red packet (红包).",
        markScheme: [
          {
            point: "Paid Chinese New Year greetings visits at maternal grandparents' house",
            keywords: ["greetings", "maternal"],
          },
          {
            point: "Five cousins altogether: three younger female cousins and two older male cousins",
            keywords: ["five", "three"],
          },
          {
            point: "Mentions at least two of: drinking tea, listening to Grandpa's stories, taking a whole-family portrait photo",
            keywords: ["tea", "stories", "portrait"],
          },
          {
            point: "Grandma doted on the writer and gave a big red packet / red envelope",
            keywords: ["packet", "envelope", "doted"],
          },
        ],
        commonError:
          "Translating **外公外婆** as paternal grandparents, or missing the total headcount of **三个表妹和两个表哥** (five cousins).",
      },
      {
        id: "relatives-family-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "visiting-relatives",
        marks: 4,
        question:
          "Translate this four-sentence family profile into accurate Simplified Mandarin (with tone-marked Pinyin underneath):\n*'My elder paternal uncle lives in Hong Kong, and he is an engineer. My younger paternal uncle lives together with our paternal grandparents in Singapore. Last month we went to a restaurant for a family gathering. Next summer I plan to visit my elder uncle in Hong Kong.'*",
        hints: [
          "Distinguish father's older brother (伯伯) from father's younger brother (叔叔); use 住在 + City and 一位工程师.",
          "Use A 和 B 住在一起, past aspect 了 with 上个月 + 家庭聚会, and future 打算 + 看望.",
        ],
        modelAnswer:
          "我伯伯住在香港，他是一位工程师。我叔叔和爷爷奶奶住在一起，他们住在新加坡。上个月我们去一家餐厅参加了家庭聚会。明年暑假我打算去香港看望伯伯。\nWǒ bóbo zhù zài Xiānggǎng, tā shì yí wèi gōngchéngshī. Wǒ shūshu hé yéye nǎinai zhù zài yìqǐ, tāmen zhù zài Xīnjiāpō. Shàng gè yuè wǒmen qù yì jiā cāntīng cānjiā le jiātíng jùhuì. Míngnián shǔjià wǒ dǎsuan qù Xiānggǎng kànwàng bóbo.",
        markScheme: [
          {
            point: "Uses 伯伯, 住在香港, and 一位工程师 (or 工程师)",
            keywords: ["伯伯", "住在香港", "工程师"],
          },
          {
            point: "Uses 叔叔, 爷爷奶奶, and 住在一起 accurately",
            keywords: ["叔叔", "爷爷", "住在一起"],
          },
          {
            point: "Describes last month's family gathering using 上个月 and 家庭聚会 / 聚会",
            keywords: ["上个月", "家庭聚会", "聚会"],
          },
          {
            point: "Expresses the future visit plan with 打算 (dǎsuan) and 看望 (kànwàng)",
            keywords: ["打算", "看望", "dǎsuan", "kànwàng"],
          },
        ],
        commonError:
          "Writing **在香港住** instead of **住在香港**, mixing up **伯伯** and **叔叔**, or leaving out **打算** in the future-time closing sentence.",
      },
      {
        id: "relatives-family-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "cousins-family-tree",
        marks: 4,
        question:
          "Read the family profile below and answer all four questions in English (include exact Mandarin titles with Pinyin for parts 2–4):\n**我叫陈安（十四岁），我家三代同堂，一共有六口人：爷爷、奶奶、爸爸、妈妈、弟弟和我。我爸爸有一个弟弟，住在澳大利亚，他有一个十七岁的儿子和一个十一岁的女儿。我妈妈有一个姐姐，住在新加坡，她也有一个十五岁的儿子。**\n(1) Explain what **三代同堂** means and prove it applies to 陈安's household. (2) Name the exact Mandarin title (with Pinyin) for father's brother's 17-year-old son and justify your choice. (3) Name the exact Mandarin title (with Pinyin) for father's brother's 11-year-old daughter. (4) Name the exact Mandarin title (with Pinyin) for mother's sister's 15-year-old son and explain the prefix change.",
        hints: [
          "Count the generations living in 陈安's six-person household: 爷爷/奶奶, 爸爸/妈妈, 弟弟/我.",
          "Compare all three cousins' ages (17, 11, 15) directly against 陈安's age (14), and check father's brother (堂) vs mother's sister (表).",
        ],
        modelAnswer:
          "1. 三代同堂 means three generations living under one roof; it applies here because grandparents (爷爷奶奶), parents (爸爸妈妈), and children (弟弟和我) all live together.\n2. 堂哥 (tánggē) — father's younger brother (叔叔)'s child takes 堂 (same paternal surname), and 17 is older than 陈安 (14), so 哥.\n3. 堂妹 (tángmèi) — father's younger brother's child takes 堂, and 11 is younger than 14 (female), so 妹.\n4. 表哥 (biǎogē) — mother's older sister (阿姨)'s child is not father's brother's child and has a different paternal surname, so the prefix switches to 表, with 哥 for 15 > 14.",
        markScheme: [
          {
            point: "Explains three generations under one roof and names grandparents, parents, and children living together",
            keywords: ["generations", "roof", "grandparents"],
          },
          {
            point: "Identifies father's brother's 17-year-old son as 堂哥 (tánggē)",
            keywords: ["堂哥", "tánggē"],
          },
          {
            point: "Identifies father's brother's 11-year-old daughter as 堂妹 (tángmèi)",
            keywords: ["堂妹", "tángmèi"],
          },
          {
            point: "Identifies mother's sister's 15-year-old son as 表哥 (biǎogē)",
            keywords: ["表哥", "biǎogē"],
          },
        ],
        commonError:
          "Calling father's younger brother's 17-year-old son **堂弟** by comparing Dad's brother's age to Dad instead of comparing 17 to 陈安's age (14).",
      },
      {
        id: "relatives-family-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "family-celebrations-writing",
        marks: 5,
        question:
          "IGCSE Extended Writing (90–120 Simplified characters, plus tone-marked Pinyin underneath): Write a connected paragraph describing **a memorable family gathering** (such as Spring Festival or Mid-Autumn Festival). Your response must include: (1) who hosted the gathering plus at least two exact extended-relative titles, (2) a polite people classifier or accurate household/relative count, (3) two simultaneous activities plus a festive atmosphere description, (4) a paired contrasting or additive connective explaining why your family gets along well, and (5) both a completed past event and a future wish or visit plan.",
        hints: [
          "Open with a specific past festival (去年春节 / 去年中秋节), name the host (爷爷奶奶家 / 外公外婆家), and list exact relatives (伯伯, 姑姑, 舅舅, 表妹, etc.).",
          "Include 位 or 口/两, link two activities with 一边…一边… + 很热闹, and add 拍全家福 or 吃团圆饭.",
          "Include 虽然…但是… or 不但…而且… with 关系很好 / 相处得很好 / 互相照顾, then close with 打算 or 希望!",
        ],
        modelAnswer:
          "去年春节，我们全家去外公外婆家参加了一次难忘的家庭聚会。我家有五口人，那天还来了舅舅、舅妈和两个表妹，舅舅是一位很有经验的医生。晚上大家一起吃了团圆饭，一边包饺子一边聊天儿，还拍了一张全家福，家里非常热闹！虽然大家平时都很忙，但是我们关系非常亲密，常常互相照顾。今年暑假我打算再去新加坡看望外婆，希望她身体健康！\nQùnián Chūnjié, wǒmen quánjiā qù wàigōng wàipó jiā cānjiā le yí cì nánwàng de jiātíng jùhuì. Wǒ jiā yǒu wǔ kǒu rén, nàtiān hái lái le jiùjiu, jiùmā hé liǎng gè biǎomèi, jiùjiu shì yí wèi hěn yǒu jīngyàn de yīshēng. Wǎnshang dàjiā yìqǐ chī le tuányuánfàn, yìbiān bāo jiǎozi yìbiān liáotiānr, hái pāi le yì zhāng quánjiāfú, jiālǐ fēicháng rènao! Suīrán dàjiā píngshí dōu hěn máng, dànshì wǒmen guānxi fēicháng qīnmì, chángcháng hùxiāng zhàogù. Jīnnián shǔjià wǒ dǎsuan zài qù Xīnjiāpō kànwàng wàipó, xīwàng tā shēntǐ jiànkāng!",
        markScheme: [
          {
            point: "Names the host and at least two exact paternal/maternal relative titles",
            keywords: ["外婆", "外公", "爷爷", "奶奶", "舅舅", "姑姑", "阿姨", "伯伯", "叔叔", "堂哥", "表姐", "表妹", "堂弟"],
          },
          {
            point: "Uses a polite classifier (位) or accurate household/relative count (口 / 两)",
            keywords: ["位", "口", "两个", "两位"],
          },
          {
            point: "Includes simultaneous actions (一边…一边…) and festive atmosphere (热闹)",
            keywords: ["一边", "热闹", "rènao"],
          },
          {
            point: "Uses a paired connective (虽然…但是 / 不但…而且 / 因为…所以) with a relationship phrase (关系/相处/互相)",
            keywords: ["但是", "而且", "所以", "关系", "相处", "互相"],
          },
          {
            point: "Covers both completed past detail (了) and a future plan or wish (打算 / 希望)",
            keywords: ["打算", "希望", "dǎsuan", "xīwàng"],
          },
        ],
        commonError:
          "Writing the entire essay in present tense (missing past **了** and future **打算/希望**) or dropping **但是** after **虽然**, which prevents accessing the top IGCSE language band.",
      },
    ],
  },
];

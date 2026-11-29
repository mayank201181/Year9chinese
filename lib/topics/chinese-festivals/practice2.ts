import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "chinese-festivals-p3",
    title: "Written Paper 3 — Lunar Dates, Exact Verbs & Cultural Symbolism",
    questions: [
      {
        id: "chinese-festivals-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "spring-festival",
        marks: 2,
        question:
          "Explain the two lunar-calendar naming rules for the **1st lunar month** and for **days 1–10 versus days 11–30**, then write BOTH the Spring Festival start date and the Mid-Autumn Festival date in Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "Recall the special two-character name for the 1st lunar month (first tone!) and the prefix attached only to days 1–10.",
          "Remember the rhyme: '1 to 10 gets 初; 11 to 30 says No!'",
        ],
        modelAnswer:
          "1. On the lunar calendar, the 1st month is specially named 正月 (Zhēngyuè, 1st tone), and days 1–10 take the prefix 初 (chū), whereas days 11–30 never take 初.\n2. Spring Festival: 农历正月初一 (Nónglì Zhēngyuè chūyī); Mid-Autumn Festival: 农历八月十五 (Nónglì Bāyuè shíwǔ).",
        markScheme: [
          {
            point: "States both lunar naming rules: 1st month is 正月 (Zhēngyuè) and 初 (chū) applies strictly to days 1–10.",
            keywords: ["正月", "zhēngyuè", "初", "chū"],
          },
          {
            point: "Writes BOTH dates accurately in Simplified Chinese / tone-marked Pinyin (正月初一 and 八月十五 without 初).",
            keywords: ["正月初一", "八月十五", "zhēngyuè chūyī", "bāyuè shíwǔ"],
          },
        ],
        commonError:
          "Writing `*农历一月初一*` instead of `正月`, or inserting an illegal `初` into Mid-Autumn (`*八月初十五*`).",
      },
      {
        id: "chinese-festivals-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "spring-festival",
        marks: 3,
        question:
          "A Year 9 student translates literally from English and writes three unnatural Spring Festival phrases: `*做烟花*` (set off fireworks), `*玩狮子*` (perform dragon and lion dances), and `*做春联*` (paste Spring couplets). Replace ALL THREE with exact, authentic Simplified Mandarin verb–object collocations and tone-marked Pinyin.",
        hints: [
          "Pair each festive noun with its exact Mandarin verb: 'release/set off', 'dance/perform', and 'paste/stick'.",
          "Avoid generic verbs like 做 (do/make) or 玩 (play) in festival writing.",
        ],
        modelAnswer:
          "1. Set off fireworks: 放烟花 (fàng yānhuā — using 放 'to set off/release', not 做).\n2. Perform dragon and lion dances: 舞龙舞狮 / 舞狮 (wǔlóng wǔshī / wǔshī — using 舞 'to dance/perform', not 玩).\n3. Paste Spring Festival couplets: 贴春联 (tiē chūnlián — using 贴 'to paste/stick', not 做).",
        markScheme: [
          {
            point: "Gives the exact firework collocation 放烟花 (fàng yānhuā).",
            keywords: ["放烟花", "fàng yānhuā"],
          },
          {
            point: "Gives the exact lion/dragon dance collocation 舞龙舞狮 or 舞狮 (wǔlóng wǔshī / wǔshī).",
            keywords: ["舞龙舞狮", "舞狮", "wǔlóng", "wǔshī"],
          },
          {
            point: "Gives the exact couplet collocation 贴春联 (tiē chūnlián).",
            keywords: ["贴春联", "tiē chūnlián"],
          },
        ],
        commonError:
          "Keeping generic English-calque verbs (`*做*` or `*玩*`) or confusing `贴` (tiē, paste) with `提` (tí, carry by handle).",
      },
      {
        id: "chinese-festivals-p3-q03",
        kind: "written",
        difficulty: "warmup",
        guideRef: "spring-festival",
        marks: 3,
        question:
          "A 14-year-old student writes: `春节的时候，我给爷爷奶奶发红包。` (1) Explain the cultural slip, (2) rewrite the sentence accurately from a teenager's perspective in Simplified Chinese with tone-marked Pinyin, and (3) give the alternative 3-character Mandarin noun for New Year lucky money.",
        hints: [
          "Think about who gives red packets to whom at Chinese New Year.",
          "You can either make the grandparents the subject with 给我发 or keep 我 as subject using 收到 (receive).",
        ],
        modelAnswer:
          "1. Cultural slip: At Spring Festival, elders and married adults (长辈 zhǎngbèi) give red packets to children and unmarried young people, not the other way around.\n2. Corrected sentences: 春节的时候，爷爷奶奶给我发红包。(Chūnjié de shíhou, yéye nǎinai gěi wǒ fā hóngbāo.) / 春节的时候，我收到爷爷奶奶给我的红包。(Chūnjié de shíhou, wǒ shōudào yéye nǎinai gěi wǒ de hóngbāo.)\n3. Alternative 3-character noun: 压岁钱 (yāsuìqián).",
        markScheme: [
          {
            point: "Explains that elders/married adults (长辈) give red packets to children, not vice versa.",
            keywords: ["长辈", "zhǎngbèi", "elders", "married"],
          },
          {
            point: "Provides an accurate corrected sentence using 给我发 or 收到 / 收红包.",
            keywords: ["给我发", "gěi wǒ fā", "收到", "shōudào", "收红包"],
          },
          {
            point: "Gives the 3-character noun 压岁钱 (yāsuìqián).",
            keywords: ["压岁钱", "yāsuìqián"],
          },
        ],
        commonError:
          "Keeping the teenager as the giver of `发红包` or forgetting the tone-marked Pinyin and Simplified characters for `压岁钱`.",
      },
      {
        id: "chinese-festivals-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "spring-festival",
        marks: 3,
        question:
          "Explain how **one northern Chinese dish**, **one southern Chinese / Singaporean sticky rice cake**, and **Singapore's raw-fish salad custom** each bring auspicious wishes to the New Year table. Include exact Simplified Hanzi, tone-marked Pinyin, and cultural symbolism for all three.",
        hints: [
          "Northern China wraps crescent dumplings shaped like ancient gold ingots; southern China/Singapore eats a rice cake that puns with climbing higher.",
          "Recall Singapore's lively chopstick-tossing tradition shouted with four-character blessings.",
        ],
        modelAnswer:
          "1. Northern China: 饺子 (jiǎozi — dumplings), shaped like ancient gold ingots (元宝 yuánbǎo), symbolising wealth and good fortune.\n2. Southern China & Singapore: 年糕 (niángāo — sticky rice cake), where 糕 (gāo) puns with 高 (gāo, high), symbolising 年年高升 (rising higher every year).\n3. Singapore custom: 捞鱼生 (lāo yúshēng — tossing prosperity raw-fish salad), where diners lift the ingredients high with chopsticks while shouting blessings such as 年年有余 and 步步高升 for abundance and success.",
        markScheme: [
          {
            point: "Names northern dumplings 饺子 (jiǎozi) and links their shape to gold ingots (元宝) / wealth.",
            keywords: ["饺子", "jiǎozi", "元宝", "yuánbǎo"],
          },
          {
            point: "Names sticky rice cake 年糕 (niángāo) and explains the pun 年年高升 (rising higher every year).",
            keywords: ["年糕", "niángāo", "年年高升", "高升"],
          },
          {
            point: "Names Singapore's 捞鱼生 (lāo yúshēng) and explains tossing it high while shouting blessings.",
            keywords: ["捞鱼生", "lāo yúshēng", "yusheng"],
          },
        ],
        commonError:
          "Listing the dish names without stating *why* each one is auspicious (ingot shape for `饺子`, `糕/高` homophone for `年糕`, high toss + blessings for `捞鱼生`).",
      },
      {
        id: "chinese-festivals-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        marks: 4,
        question:
          "Retell the four-stage Mid-Autumn legend in clear bilingual notes (Simplified Hanzi + tone-marked Pinyin with English explanation), naming ALL THREE key figures (the archer, his wife, and the lunar animal companion) and explaining how the ending inspired modern evening traditions.",
        hints: [
          "Follow the four stages: ten suns → elixir given to his wife → drinking it to stop a thief and meeting a moon companion → offerings under the full moon.",
          "Include the exact Mandarin names for all three figures and the two resulting Mid-Autumn verbs.",
        ],
        modelAnswer:
          "1. Long ago, ten suns scorched the earth until the brave archer 后羿 (Hòu Yì) shot down nine suns (后羿射日) to save humanity and was rewarded with an elixir of immortality.\n2. He entrusted the elixir to his wife 嫦娥 (Cháng'é); to stop a greedy thief from stealing it, she drank the elixir and floated up to the Moon Palace (嫦娥奔月 Cháng'é bēn yuè).\n3. On the moon, she was accompanied by the Jade Rabbit, 玉兔 (Yùtù).\n4. Missing his wife deeply, 后羿 placed cakes and fruit in the courtyard under the full moon — inspiring the Mid-Autumn traditions of 赏月 (shǎngyuè, admiring the moon) and 吃月饼 (chī yuèbǐng, eating mooncakes).",
        markScheme: [
          {
            point: "Names the archer 后羿 (Hòu Yì) shooting down nine of the ten suns to save humanity.",
            keywords: ["后羿", "hòu yì", "射日", "nine suns"],
          },
          {
            point: "Names 嫦娥 (Cháng'é) drinking the elixir to protect it and flying to the moon (嫦娥奔月).",
            keywords: ["嫦娥", "cháng'é", "奔月", "elixir"],
          },
          {
            point: "Names her lunar companion, the Jade Rabbit 玉兔 (Yùtù).",
            keywords: ["玉兔", "yùtù", "jade rabbit"],
          },
          {
            point: "Links the ending (placing cakes/fruit under the moon) to modern customs 赏月 and 吃月饼.",
            keywords: ["赏月", "shǎngyuè", "吃月饼", "yuèbǐng"],
          },
        ],
        commonError:
          "Saying the archer shot down all ten suns, omitting `玉兔`, or failing to connect the ending to `赏月` and `吃月饼`.",
      },
      {
        id: "chinese-festivals-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        marks: 3,
        question:
          "Distinguish the THREE exact Mandarin lantern verb–object phrases for: (a) children walking through a park holding lanterns by their sticks, (b) hanging red lanterns at a doorway, and (c) viewing large illuminated festival displays. Give Simplified Hanzi, tone-marked Pinyin, and ONE complete Mandarin sentence set at a Singapore landmark.",
        hints: [
          "Match each action to its precise verb: carry by handle (2nd tone tí), hang up (4th tone guà), and view ornate lantern displays (kàn huādēng).",
          "In your Singapore example sentence, put the venue (e.g. Gardens by the Bay or Chinatown) BEFORE the verb.",
        ],
        modelAnswer:
          "1. Walking with a lantern held by its stick/handle: 提灯笼 (tí dēnglóng).\n2. Hanging lanterns up at a doorway or garden: 挂灯笼 (guà dēnglóng).\n3. Viewing large illuminated lantern displays: 看花灯 (kàn huādēng).\nExample sentence: 中秋节晚上，我们在滨海湾花园一边看花灯，一边提灯笼。(Zhōngqiūjié wǎnshang, wǒmen zài Bīnhǎiwān Huāyuán yìbiān kàn huādēng, yìbiān tí dēnglóng.)",
        markScheme: [
          {
            point: "Correctly gives 提灯笼 (tí dēnglóng) for carrying a lantern by its handle/stick.",
            keywords: ["提灯笼", "tí dēnglóng"],
          },
          {
            point: "Correctly gives 挂灯笼 (guà dēnglóng) for hanging lanterns up.",
            keywords: ["挂灯笼", "guà dēnglóng"],
          },
          {
            point: "Correctly gives 看花灯 (kàn huādēng) AND writes an accurate Singapore-set example sentence.",
            keywords: ["看花灯", "kàn huādēng", "滨海湾花园", "牛车水"],
          },
        ],
        commonError:
          "Writing `*玩灯笼*` instead of `提灯笼`, mixing up `提` (carry) with `挂` (hang), or placing the Singapore venue after the verb.",
      },
      {
        id: "chinese-festivals-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        marks: 3,
        question:
          "A classmate confuses the character for **rowing dragon boats** with the character for **drawing pictures**, and also mixes up the verb meaning **'to commemorate a historical hero'** with the verb meaning **'to symbolise an abstract value'**. Explain BOTH pairs clearly with Simplified Hanzi, tone-marked Pinyin, and one authentic festival sentence demonstrating each high-band verb.",
        hints: [
          "Compare radical and tone: knife/blade radical 刂 (2nd tone huá) vs drawing (4th tone huà).",
          "Pair 'commemorate' (jìniàn) with the Dragon Boat poet, and 'symbolise' (xiàngzhēng) with reunion or good luck.",
        ],
        modelAnswer:
          "1. 划 (huá, 2nd tone, with blade radical 刂 like an oar) means 'to row/paddle' in 划龙舟 (huá lóngzhōu), whereas 画 (huà, 4th tone) means 'to draw/paint' in 画画儿 (huàhuàr).\n2. 纪念 (jìniàn) means 'to commemorate a person or historical event': 为了纪念爱国诗人屈原，人们在五月初五划龙舟、吃粽子。(Wèile jìniàn àiguó shīrén Qū Yuán, rénmen zài Wǔyuè chūwǔ huá lóngzhōu, chī zòngzi.)\n3. 象征 (xiàngzhēng) means 'to symbolise an abstract meaning': 在中国文化里，红色象征好运，圆圆的月饼象征全家团圆。(Zài Zhōngguó wénhuà lǐ, hóngsè xiàngzhēng hǎoyùn, yuányuán de yuèbǐng xiàngzhēng quánjiā tuányuán.)",
        markScheme: [
          {
            point: "Contrasts 划 (huá, 2nd tone, radical 刂 — row) in 划龙舟 with 画 (huà, 4th tone — draw).",
            keywords: ["划龙舟", "huá lóngzhōu", "画画儿", "刂"],
          },
          {
            point: "Defines 纪念 (jìniàn — commemorate a person) with an accurate 屈原 festival sentence.",
            keywords: ["纪念", "jìniàn", "屈原", "qū yuán"],
          },
          {
            point: "Defines 象征 (xiàngzhēng — symbolise a value) with an accurate festival symbolism sentence.",
            keywords: ["象征", "xiàngzhēng", "团圆", "好运"],
          },
        ],
        commonError:
          "Writing `*画龙舟*` with 4th-tone `画`, or using `*纪念团圆*` / `*象征屈原*` by swapping the two verbs.",
      },
      {
        id: "chinese-festivals-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        marks: 3,
        question:
          "Explain why **Lantern Festival** marks the grand finale of Chinese New Year celebrations. State its exact lunar date in Simplified Chinese with tone-marked Pinyin, describe TWO signature evening activities, and give BOTH regional names for its traditional sweet round food together with its homophone symbolism.",
        hints: [
          "Count 15 days from the start of the 1st lunar month (the first full moon of the lunar year).",
          "Name both the southern/Singaporean and northern Chinese terms for the glutinous rice balls and link them to family reunion.",
        ],
        modelAnswer:
          "1. Lantern Festival (元宵节 Yuánxiāojié) falls on 农历正月十五 (Nónglì Zhēngyuè shíwǔ — the 15th day of the 1st lunar month), the first full moon of the new year, closing the 15-day Spring Festival period.\n2. Two signature evening activities are 看花灯 (kàn huādēng — admiring illuminated lantern displays) and 猜灯谜 (cāi dēngmí — solving riddles hung on lanterns).\n3. People eat sweet glutinous rice balls called 汤圆 (tāngyuán) in southern China and Singapore or 元宵 (yuánxiāo) in northern China; their round shape and sound pun with 团圆 (tuányuán — family reunion).",
        markScheme: [
          {
            point: "States the exact lunar date 正月十五 (Zhēngyuè shíwǔ) and notes it ends the 15-day Spring Festival.",
            keywords: ["正月十五", "zhēngyuè shíwǔ"],
          },
          {
            point: "Names both signature evening customs: 看花灯 (kàn huādēng) and 猜灯谜 (cāi dēngmí).",
            keywords: ["猜灯谜", "cāi dēngmí", "看花灯", "huādēng"],
          },
          {
            point: "Gives both food names 汤圆 (tāngyuán) and 元宵 (yuánxiāo) and links them to 团圆 (family reunion).",
            keywords: ["汤圆", "tāngyuán", "元宵", "yuánxiāo", "团圆"],
          },
        ],
        commonError:
          "Confusing `正月十五` (`元宵节`) with `八月十五` (`中秋节`), or naming mooncakes instead of `汤圆`/`元宵`.",
      },
      {
        id: "chinese-festivals-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "spring-festival",
        marks: 4,
        question:
          "Explain FOUR traditional Spring Festival beliefs and customs concisely in bilingual notes (Simplified Hanzi + tone-marked Pinyin + English reason): (1) why families clean thoroughly *before* New Year's Eve rather than sweeping on Day 1, (2) why the colour red and loud fireworks are used, (3) why the character for good fortune is hung upside down, and (4) why Singapore visitors bring two mandarin oranges on New Year visits.",
        hints: [
          "Recall 大扫除 vs sweeping away luck on Day 1, and the legend of the fierce monster who feared red and noise.",
          "Include exact homophone explanations for upside-down good fortune (dào/dào) and mandarin oranges (jú/jí).",
        ],
        modelAnswer:
          "1. Thorough cleaning (大扫除 dàsǎochú) is finished before 除夕 to sweep away old dust; sweeping on 正月初一 is avoided for fear of sweeping away good luck (怕把好运扫走 pà bǎ hǎoyùn sǎozǒu).\n2. Red (红色 hóngsè) and loud fireworks/firecrackers (放烟花 fàng yānhuā / 放鞭炮 fàng biānpào) symbolise good luck and ward off the legendary monster 年 (Nián), who feared the colour red and loud noises.\n3. Hanging 福 upside down (倒 dào) creates the homophone pun 福倒了 = 福到了 (fú dào le — 'good fortune has arrived!').\n4. When going to 拜年 (bàinián — pay New Year visits), bringing a pair of mandarin oranges (一对橘子 yí duì júzi) symbolises double blessings because 橘 (jú) links with 吉 (jí, luck) in 大吉大利 (great luck and prosperity).",
        markScheme: [
          {
            point: "Explains 大扫除 before Eve vs avoiding sweeping on Day 1 so good luck is not swept away (扫走).",
            keywords: ["大扫除", "dàsǎochú", "扫走", "sweep away"],
          },
          {
            point: "Links red colour and 放烟花 / 放鞭炮 to warding off the monster 年 (Nián).",
            keywords: ["放烟花", "放鞭炮", "monster", "nián"],
          },
          {
            point: "Explains the upside-down 福 homophone: 倒 (dào) sounds like 到 (dào) → 福到了 (good fortune has arrived).",
            keywords: ["福倒了", "福到了", "dào", "arrived"],
          },
          {
            point: "Explains bringing two mandarin oranges (橘子) during 拜年 for 大吉大利 / double good luck.",
            keywords: ["橘子", "júzi", "大吉大利", "拜年", "bàinián"],
          },
        ],
        commonError:
          "Describing the visible custom (e.g. 'people hang it upside down' or 'bring two oranges') without naming the underlying Mandarin homophone or legend.",
      },
      {
        id: "chinese-festivals-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "mid-autumn-festival",
        marks: 4,
        question:
          "Translate this paragraph into natural, high-band Simplified Chinese (with tone-marked Pinyin), applying STPVO word order and authentic Mid-Autumn idioms: *'Mid-Autumn Festival falls on the 15th day of the 8th lunar month. That evening, the moon is both big and round. My whole family admires the moon while eating snow-skin mooncakes and drinking green tea in Gardens by the Bay, because round mooncakes symbolise whole-family reunion.'*",
        hints: [
          "Drop 初 for lunar day 15, use 又大又圆 for the moon, and upgrade 'look at the moon' to 赏月.",
          "Place 在滨海湾花园 BEFORE the simultaneous 一边…一边… actions, and finish with 象征全家团圆.",
        ],
        modelAnswer:
          "中秋节在农历八月十五。那天晚上，月亮又大又圆。我们全家人一边在滨海湾花园赏月，一边吃冰皮月饼、喝绿茶，因为圆圆的月饼象征全家团圆。(Alternatively: 我们在滨海湾花园一边赏月，一边吃冰皮月饼、喝绿茶，因为圆圆的月饼象征全家团圆。)\nPinyin: Zhōngqiūjié zài Nónglì Bāyuè shíwǔ. Nàtiān wǎnshang, yuèliang yòu dà yòu yuán. Wǒmen quánjiārén zài Bīnhǎiwān Huāyuán yìbiān shǎngyuè, yìbiān chī bīngpí yuèbǐng, hē lǜchá, yīnwèi yuányuán de yuèbǐng xiàngzhēng quánjiā tuányuán.",
        markScheme: [
          {
            point: "Translates the lunar date accurately as 农历八月十五 without an illegal 初.",
            keywords: ["八月十五", "bāyuè shíwǔ"],
          },
          {
            point: "Describes the moon using 又大又圆 (yòu dà yòu yuán).",
            keywords: ["又大又圆", "yòu dà yòu yuán"],
          },
          {
            point: "Places 在滨海湾花园 before the verb with 一边赏月, 冰皮月饼, and 喝绿茶.",
            keywords: ["在滨海湾花园", "一边赏月", "冰皮月饼", "shǎngyuè"],
          },
          {
            point: "Translates the symbolism clause accurately using 象征 (xiàngzhēng) and 团圆 (tuányuán).",
            keywords: ["象征", "xiàngzhēng", "团圆", "tuányuán"],
          },
        ],
        commonError:
          "Writing `*八月初十五*`, using plain `看月亮` instead of `赏月`, or putting `在滨海湾花园` at the end of the clause.",
      },
    ],
  },
  {
    id: "chinese-festivals-p4",
    title: "Written Paper 4 — Grammar Repair, Reading Response & IGCSE Writing",
    questions: [
      {
        id: "chinese-festivals-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "festival-comparisons-writing",
        marks: 3,
        question:
          "Diagnose and repair ALL THREE classic Year 9 exam mistakes. For each sentence, write the corrected Simplified Chinese (with tone-marked Pinyin) AND state the exact rule broken:\n(a) `*中秋节在农历八月初十五。*`\n(b) `*去年端午节，我没吃了粽子。*`\n(c) `*我们看花灯在牛车水去年春节。*`",
        hints: [
          "Check three core rules from the guide: lunar-date 初 rule, negating past actions with 没, and STPVO word order.",
          "Make sure BOTH Time and Place sit before the verb in (c).",
        ],
        modelAnswer:
          "(a) 中秋节在农历八月十五。(Zhōngqiūjié zài Nónglì Bāyuè shíwǔ.) — Rule: 初 (chū) is ONLY used for lunar days 1–10, never for day 15.\n(b) 去年端午节，我没吃粽子。(Qùnián Duānwǔjié, wǒ méi chī zòngzi.) — Rule: Always drop 了 when negating a past action with 没(有).\n(c) 去年春节，我们在牛车水看花灯。(Qùnián Chūnjié, wǒmen zài Niúchēshuǐ kàn huādēng.) — Rule: Follow STPVO word order — Time and Place (在牛车水) must come BEFORE the verb.",
        markScheme: [
          {
            point: "Fixes (a) to 八月十五 and explains 初 is only for lunar days 1–10.",
            keywords: ["八月十五", "bāyuè shíwǔ", "days 1–10", "1 to 10"],
          },
          {
            point: "Fixes (b) to 我没吃粽子 and states that 了 must be dropped with 没.",
            keywords: ["我没吃粽子", "wǒ méi chī zòngzi", "drop"],
          },
          {
            point: "Fixes (c) to 去年春节，我们在牛车水看花灯 and cites STPVO / Time & Place before verb.",
            keywords: ["在牛车水看花灯", "zài niúchēshuǐ kàn huādēng", "stpvo"],
          },
        ],
        commonError:
          "Fixing the Chinese sentence without naming the rule, or leaving `在牛车水` after `看花灯` in (c).",
      },
      {
        id: "chinese-festivals-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "festival-comparisons-writing",
        marks: 3,
        question:
          "Distinguish Mandarin's TWO past aspect particles — one for a single completed occasion last year, and the other for life-history familiarity ('have ever done'). Write ONE affirmative Mandarin sentence and ONE negative Mandarin sentence about traditional festival foods (with tone-marked Pinyin) to show how each particle behaves.",
        hints: [
          "Recall how one particle drops when negated with 没, while the experiential particle STAYS in 从来没(有)…过!",
          "Pair 去年 with completed action and 以前 with past life familiarity.",
        ],
        modelAnswer:
          "1. 了 (le) marks a single completed event on a specific past occasion, whereas 过 (guo) marks past life experience ('have ever done before', often with 以前 yǐqián).\n2. Affirmative examples: 去年端午节，我吃了两个粽子。(Qùnián Duānwǔjié, wǒ chīle liǎng gè zòngzi.) / 我以前吃过冰皮月饼。(Wǒ yǐqián chīguo bīngpí yuèbǐng.)\n3. Negative examples: 去年端午节，我没吃粽子。(Qùnián Duānwǔjié, wǒ méi chī zòngzi — 了 drops with 没!) / 我从来没吃过传统月饼。(Wǒ cónglái méi chīguo chuántǒng yuèbǐng — 过 stays with 从来没!)",
        markScheme: [
          {
            point: "Distinguishes 了 (specific completed occasion) from 过 (past life experience / 以前).",
            keywords: ["specific", "experience", "以前", "yǐqián"],
          },
          {
            point: "Provides an accurate affirmative festival-food sentence using 吃了 or 吃过.",
            keywords: ["吃了", "吃过", "chīle", "chīguo"],
          },
          {
            point: "Provides an accurate negative sentence dropping 了 with 没吃 OR keeping 过 with 从来没…过.",
            keywords: ["没吃", "从来没", "méi chī", "méi chīguo"],
          },
        ],
        commonError:
          "Writing `*我没吃了粽子*` (keeping `了` with `没`) or `*我不吃过月饼*` (using `不` instead of `没` with `过`).",
      },
      {
        id: "chinese-festivals-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        marks: 3,
        question:
          "Repair TWO broken festival comparison sentences and compose ONE new contrast sentence (include Simplified Hanzi + tone-marked Pinyin for all three):\n(a) Fix `*我觉得春节比端午节很热闹。*`\n(b) Fix `*我喜欢中秋节比端午节。*`\n(c) Write a Mandarin sentence stating that Dragon Boat Festival is not as long as Spring Festival, yet it is still very interesting.",
        hints: [
          "In (a), replace the banned adverb 很 with 更 (before adj) or 得多 (after adj). In (b), avoid putting 喜欢 before 比.",
          "In (c), use A 没有 B 那么 + adj, placing the SHORTER festival first as A.",
        ],
        modelAnswer:
          "(a) 我觉得春节比端午节更热闹。(Wǒ juéde Chūnjié bǐ Duānwǔjié gèng rènao.) / 春节比端午节热闹得多。(Chūnjié bǐ Duānwǔjié rènao de duō.)\n(b) 跟端午节比起来，我更喜欢中秋节。(Gēn Duānwǔjié bǐqǐlái, wǒ gèng xǐhuan Zhōngqiūjié.)\n(c) 端午节没有春节那么长，但是也很有意思。(Duānwǔjié méiyǒu Chūnjié nàme cháng, dànshì yě hěn yǒu yìsi.)",
        markScheme: [
          {
            point: "Repairs (a) accurately using 更热闹 or 热闹得多 without illegal 很.",
            keywords: ["更热闹", "gèng rènao", "热闹得多"],
          },
          {
            point: "Repairs (b) accurately using 跟…比起来 + 更喜欢.",
            keywords: ["比起来", "更喜欢", "gèng xǐhuan"],
          },
          {
            point: "Writes (c) accurately using 端午节没有春节那么长 + 但是 + 很有意思.",
            keywords: ["没有春节那么长", "nàme cháng", "很有意思"],
          },
        ],
        commonError:
          "Leaving `很` after `比`, keeping English `*喜欢 A 比 B*` order, or reversing `端午节` and `春节` in `没有…那么长`.",
      },
      {
        id: "chinese-festivals-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        marks: 3,
        question:
          "Spot ALL SIX Traditional characters (`繁体字`) hiding in this Year 9 draft, pair each one with its standard Simplified Chinese (`简体字`) replacement, and rewrite the entire sentence cleanly with tone-marked Pinyin:\n`在中国傳統節日里，人们划龍舟、看花燈，一起慶祝全家团圓。`",
        hints: [
          "Check the six target characters highlighted in Exam Mistakes: 传统, 节日, 龙舟, 花灯, 庆祝, 团圆.",
          "Scan every single character carefully from left to right so you don't miss the last one!",
        ],
        modelAnswer:
          "Six Traditional → Simplified fixes:\n1. 傳 → 传 (chuán), 節 → 节 (jié) → 传统节日\n2. 龍 → 龙 (lóng), 燈 → 灯 (dēng) → 龙舟、花灯\n3. 慶 → 庆 (qìng), 圓 → 圆 (yuán) → 庆祝、团圆\nClean Simplified sentence: 在中国传统节日里，人们划龙舟、看花灯，一起庆祝全家团圆。(Zài Zhōngguó chuántǒng jiérì lǐ, rénmen huá lóngzhōu, kàn huādēng, yìqǐ qìngzhù quánjiā tuányuán.)",
        markScheme: [
          {
            point: "Converts 傳 → 传 and 節 → 节 accurately (传统 / 节日).",
            keywords: ["传统", "节日", "chuántǒng", "jiérì"],
          },
          {
            point: "Converts 龍 → 龙 and 燈 → 灯 accurately (龙舟 / 花灯).",
            keywords: ["龙舟", "花灯", "lóngzhōu", "huādēng"],
          },
          {
            point: "Converts 慶 → 庆 and 圓 → 圆 accurately (庆祝 / 团圆).",
            keywords: ["庆祝", "团圆", "qìngzhù", "tuányuán"],
          },
        ],
        commonError:
          "Missing subtle Traditional forms such as `圓` (vs `圆`) or `慶` (vs `庆`), or mixing Simplified and Traditional in the rewritten sentence.",
      },
      {
        id: "chinese-festivals-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "spring-festival",
        marks: 4,
        question:
          "Read this Singapore Year 9 diary extract and answer ALL FOUR parts in English:\n`今年春节前三天，我和妈妈去了牛车水买年糕、春联和两盆金橘。除夕晚上，我们全家人先在外婆家捞鱼生，一边捞一边大声说“年年有余”，然后一起吃年夜饭。初一早上，我穿上新衣服给长辈拜年，收到了五个红包。虽然这两天特别忙，但是我觉得比平时快乐得多！`\n(1) When did they shop in Chinatown, and what three items did they buy?\n(2) What exact sequence of two activities happened on New Year's Eve, and what blessing did they shout?\n(3) What did the writer do on Day 1 morning, and how many red packets did they get?\n(4) How did the writer sum up their feelings about the two festive days?",
        hints: [
          "Check 前三天 (three days before) and track 先…然后… on New Year's Eve carefully.",
          "Look at the final 虽然…但是… sentence and note 比平时快乐得多 (much happier than usual).",
        ],
        modelAnswer:
          "1. They went to Chinatown three days before Spring Festival and bought sticky rice cake (年糕), Spring couplets (春联), and two pots of kumquats/mandarin orange trees (两盆金橘).\n2. On New Year's Eve at Grandma's house, they first tossed yusheng (捞鱼生) while shouting '年年有余' ('abundance every year'), and then ate the reunion dinner (年夜饭) together.\n3. On Day 1 morning, the writer put on new clothes, paid New Year visits/greetings to elders (拜年), and received five red packets.\n4. Although the two days were very busy, the writer felt much happier than usual.",
        markScheme: [
          {
            point: "Identifies timing (three days before CNY) and items bought (rice cake, couplets, kumquats/oranges).",
            keywords: ["three days before", "rice cake", "couplets", "kumquats", "mandarin"],
          },
          {
            point: "States Eve sequence (tossed yusheng shouting 'abundance every year', then ate reunion dinner).",
            keywords: ["yusheng", "abundance", "reunion dinner"],
          },
          {
            point: "States Day 1 actions (wore new clothes, greeted elders) and count (five red packets).",
            keywords: ["new clothes", "five", "elders"],
          },
          {
            point: "Captures the contrast: although very busy, felt much happier than usual.",
            keywords: ["busy", "much happier", "happier"],
          },
        ],
        commonError:
          "Misreading `春节前三天` as 'for three days after CNY' or forgetting to translate the shouted blessing `年年有余`.",
      },
      {
        id: "chinese-festivals-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        marks: 4,
        question:
          "Read this message from a Singapore teenager to a pen pal in London and answer ALL FOUR parts in English:\n`大卫：下个星期五就是农历八月十五了。新加坡虽然没有秋天的凉风，但是滨海湾花园已经挂满了关于嫦娥和玉兔的巨型花灯。我以前只吃过传统的莲蓉蛋黄月饼，不过今年妈妈买了新加坡特色的冰皮月饼。中秋节晚上，我们打算一边喝绿茶，一边跟住在英国的爷爷视频赏月！`\n(1) Which festival takes place next Friday, and what contrast does the writer draw about Singapore's weather and atmosphere?\n(2) Which two folklore figures appear in the landmark displays?\n(3) How does this year's pastry differ from what the writer has tried before?\n(4) What two simultaneous evening activities do they plan to share with Grandpa in the UK?",
        hints: [
          "Match 农历八月十五 to its festival, and unpack 虽然没有秋天的凉风，但是滨海湾花园….",
          "Compare 以前只吃过 (only tried before) with 今年妈妈买了 (this year Mum bought).",
        ],
        modelAnswer:
          "1. Mid-Autumn Festival takes place next Friday; although Singapore has no cool autumn breeze, Gardens by the Bay is already filled with giant lanterns creating a rich festive atmosphere.\n2. The giant lantern displays feature Chang'e (嫦娥) and the Jade Rabbit (玉兔).\n3. Previously the writer had only tried traditional lotus-paste salted-egg-yolk mooncakes, whereas this year Mum bought Singapore's signature snow-skin mooncakes (冰皮月饼).\n4. That evening they plan to drink green tea while admiring the moon together with Grandpa in the UK via video call.",
        markScheme: [
          {
            point: "Identifies Mid-Autumn Festival and contrasts no cool autumn breeze with Gardens by the Bay's giant lanterns.",
            keywords: ["mid-autumn", "gardens by the bay", "cool", "autumn breeze"],
          },
          {
            point: "Names both folklore figures: Chang'e and the Jade Rabbit.",
            keywords: ["chang'e", "jade rabbit"],
          },
          {
            point: "Contrasts previously eating lotus-paste salted-egg mooncakes with this year's snow-skin mooncakes.",
            keywords: ["snow-skin", "lotus", "salted egg"],
          },
          {
            point: "Identifies both simultaneous actions: drinking green tea and admiring the moon on a video call.",
            keywords: ["green tea", "video call", "admire the moon"],
          },
        ],
        commonError:
          "Missing the `只吃过…不过今年…` contrast or omitting `视频` (video call) in the final question.",
      },
      {
        id: "chinese-festivals-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        marks: 4,
        question:
          "Read this Mandarin dialogue and answer ALL FOUR parts:\n`小美：你以前在新加坡看过龙舟比赛吗？`\n`俊杰：看过！去年五月初五，我和爸爸去了滨海湾看比赛。天气热极了，可是队员们划得特别快，非常精彩。`\n`小美：那你们吃粽子了吗？`\n`俊杰：吃了两个咸蛋肉粽！爸爸还告诉我，人们划龙舟、吃粽子都是为了纪念古代爱国诗人屈原。明年我打算参加学校的龙舟社！`\n(1) In English, state WHEN and WHERE Junjie watched the race, and how he felt despite the weather.\n(2) In English, state how many rice dumplings he ate and what filling they had.\n(3) Write ONE full Simplified Chinese sentence with tone-marked Pinyin explaining *why* people celebrate this festival.\n(4) In English, state Junjie's goal for next year.",
        hints: [
          "Translate 去年五月初五, 滨海湾, 热极了, and 非常精彩 accurately for part (1).",
          "In part (3), use the high-band pattern 为了纪念… + 划龙舟、吃粽子 with tone-marked Pinyin.",
        ],
        modelAnswer:
          "1. Junjie watched the race at Marina Bay last year on Dragon Boat Festival (lunar 5/5); although the weather was extremely hot, he found the fast rowing super exciting.\n2. He ate two savoury meat zongzi with salted egg yolk.\n3. 为了纪念爱国诗人屈原，人们在农历五月初五划龙舟、吃粽子。(Wèile jìniàn àiguó shīrén Qū Yuán, rénmen zài Nónglì Wǔyuè chūwǔ huá lóngzhōu, chī zòngzi.)\n4. Next year, Junjie plans to join his school's dragon boat club.",
        markScheme: [
          {
            point: "Identifies Marina Bay, last year's 5/5, extreme heat, and that the race was exciting.",
            keywords: ["marina bay", "hot", "exciting"],
          },
          {
            point: "States he ate two salted-egg meat zongzi.",
            keywords: ["two", "salted egg", "meat"],
          },
          {
            point: "Writes an accurate Mandarin + Pinyin sentence explaining commemoration of Qu Yuan (Wèile jìniàn àiguó shīrén Qū Yuán).",
            keywords: ["wèile jìniàn", "àiguó shīrén", "qū yuán"],
          },
          {
            point: "States Junjie plans to join the school dragon boat club next year.",
            keywords: ["join", "club", "school"],
          },
        ],
        commonError:
          "Writing only English for part (3) when Simplified Chinese + tone-marked Pinyin is requested, or confusing `滨海湾` (Marina Bay) with `牛车水` (Chinatown).",
      },
      {
        id: "chinese-festivals-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        marks: 4,
        question:
          "Upgrade this weak Band C draft into a polished 60–80 character Simplified Chinese paragraph (include tone-marked Pinyin or English gloss):\n`我喜欢春节。春节很好玩。去年我吃年糕在牛车水。春节比中秋节很热闹。`\nYour upgraded paragraph must: (1) repair BOTH grammar errors (place word order + banned adverb after comparison), (2) add the accurate lunar date and a completed past marker, (3) explain ONE cultural symbolism using the high-band verb for 'symbolises', and (4) close with a realistic plan for next year using a future-intention verb.",
        hints: [
          "Move 在牛车水 BEFORE 吃了年糕, and replace 很热闹 after 比 with 更热闹 or 热闹得多.",
          "Include 农历正月初一, 象征 (e.g. 年年高升 or 好运), and 明年我打算….",
        ],
        modelAnswer:
          "我最喜欢的中国节日是春节，它在农历正月初一。去年春节，我和家人在牛车水吃了又香又甜的年糕，还看了漂亮的生肖花灯。我觉得春节比中秋节更热闹，因为年糕象征年年高升，红色象征好运。明年春节，我打算帮妈妈贴春联，还要去外婆家拜年！\n(Wǒ zuì xǐhuan de Zhōngguó jiérì shì Chūnjié, tā zài Nónglì Zhēngyuè chūyī. Qùnián Chūnjié, wǒ hé jiārén zài Niúchēshuǐ chīle yòu xiāng yòu tián de niángāo, hái kànle piàoliang de shēngxiào huādēng. Wǒ juéde Chūnjié bǐ Zhōngqiūjié gèng rènao, yīnwèi niángāo xiàngzhēng niánnián gāoshēng, hóngsè xiàngzhēng hǎoyùn. Míngnián Chūnjié, wǒ dǎsuàn bāng māma tiē chūnlián, hái yào qù wàipó jiā bàinián!)",
        markScheme: [
          {
            point: "Repairs BOTH grammar traps: 在牛车水 before verb AND 更热闹 / 热闹得多 without 很.",
            keywords: ["在牛车水吃", "更热闹", "gèng rènao", "热闹得多"],
          },
          {
            point: "Adds the exact lunar date 正月初一 and a completed past marker 了 (吃了 / 看了).",
            keywords: ["正月初一", "zhēngyuè chūyī", "吃了", "看了"],
          },
          {
            point: "Explains genuine cultural symbolism with 象征 (e.g. 年年高升 / 好运 / 年年有余).",
            keywords: ["象征", "xiàngzhēng", "年年高升", "好运"],
          },
          {
            point: "Closes with a clear future plan for next year using 明年 and 打算.",
            keywords: ["明年", "míngnián", "打算", "dǎsuàn"],
          },
        ],
        commonError:
          "Fixing only one of the two original mistakes (often forgetting to remove `很` after `比`), or adding new sentences without correcting `吃年糕在牛车水`.",
      },
      {
        id: "chinese-festivals-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        marks: 5,
        question:
          "Compose a natural 4-turn Mandarin dialogue (include Simplified Hanzi + tone-marked Pinyin or English gloss) between two Singapore classmates planning an outing for **Lantern Festival**. Include ALL FIVE elements:\n(1) state the exact lunar date and mention it closes Chinese New Year,\n(2) ask whether the friend has ever tried solving lantern riddles using the experiential particle,\n(3) invite them to a named Singapore landmark (placed before the verb) to view lanterns and eat sweet glutinous rice balls,\n(4) explain the family-reunion symbolism of those rice balls, and\n(5) accept warmly with a simultaneous-action sentence.",
        hints: [
          "Anchor the dialogue with 农历正月十五 (元宵节) and experiential 猜过灯谜吗？",
          "Place 在牛车水 or 在滨海湾花园 before the verb, mention 汤圆象征团圆, and finish with 一边…一边…!",
        ],
        modelAnswer:
          "小琳：这个星期天是农历正月十五元宵节，也是春节的最后一天。你以前猜过灯谜吗？\n(Xiǎolín: Zhège xīngqītiān shì Nónglì Zhēngyuè shíwǔ Yuánxiāojié, yě shì Chūnjié de zuìhòu yìtiān. Nǐ yǐqián cāiguo dēngmí ma?)\n大明：我以前在学校猜过两次灯谜，非常有意思！今年你打算怎么庆祝？\n(Dàmíng: Wǒ yǐqián zài xuéxiào cāiguo liǎng cì dēngmí, fēicháng yǒu yìsi! Jīnnián nǐ dǎsuàn zěnme qìngzhù?)\n小琳：晚上我们一起在牛车水看花灯、吃汤圆吧！因为圆圆的汤圆象征全家团圆。\n(Xiǎolín: Wǎnshang wǒmen yìqǐ zài Niúchēshuǐ kàn huādēng, chī tāngyuán ba! Yīnwèi yuányuán de tāngyuán xiàngzhēng quánjiā tuányuán.)\n大明：太好了！我们可以一边赏灯，一边猜灯谜，一定很开心！\n(Dàmíng: Tài hǎo le! Wǒmen kěyǐ yìbiān shǎngdēng, yìbiān cāi dēngmí, yídìng hěn kāixīn!)",
        markScheme: [
          {
            point: "States 正月十五 / 元宵节 and notes it marks the end of Spring Festival.",
            keywords: ["正月十五", "zhēngyuè shíwǔ", "元宵节"],
          },
          {
            point: "Uses the experiential aspect particle 过 accurately (e.g. 猜过灯谜 / 吃过 / 看过).",
            keywords: ["猜过", "cāiguo", "吃过", "看过"],
          },
          {
            point: "Places a Singapore venue (牛车水 / 滨海湾花园) before the verb with 看花灯 and 吃汤圆.",
            keywords: ["牛车水", "滨海湾花园", "看花灯", "吃汤圆"],
          },
          {
            point: "Explains cultural reunion symbolism with 象征 and 团圆.",
            keywords: ["团圆", "tuányuán", "象征", "xiàngzhēng"],
          },
          {
            point: "Accepts with an accurate simultaneous-action sentence using 一边…一边….",
            keywords: ["一边", "yìbiān", "yībiān"],
          },
        ],
        commonError:
          "Confusing Lantern Festival with Mid-Autumn (`月饼` / `八月十五`), or using `了` instead of `过` in an 'have you ever?' question.",
      },
      {
        id: "chinese-festivals-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        marks: 6,
        question:
          "IGCSE 0547 Extended Cultural Article (90–120 characters, include tone-marked Pinyin or English gloss): Your Singapore school magazine wants an article introducing Chinese festivals to international students. Cover ALL SIX bullet points:\n(1) introduce TWO different Chinese festivals with BOTH exact lunar dates,\n(2) narrate one specific celebration you enjoyed last year in Singapore using STPVO word order and a completed past marker,\n(3) mention one festival food or custom you have experienced (or never experienced) before,\n(4) compare the two festivals accurately without violating Mandarin comparison grammar,\n(5) explain the cultural symbolism or historical commemoration behind at least one festival, and\n(6) share your plan for next year and end with an authentic Mandarin festival greeting.",
        hints: [
          "Plan one crisp sentence per bullet so you cover all 6 requirements cleanly within 90–120 characters.",
          "Double-check: no *初十五*, no *比…很*, Place BEFORE verb, and keep 了 (specific past) distinct from 过 (life experience).",
        ],
        modelAnswer:
          "在新加坡，我最喜欢春节（农历正月初一）和中秋节（农历八月十五）。去年春节，我和家人在牛车水看了舞狮表演，还在外婆家吃了年夜饭、捞了鱼生。我以前也在滨海湾看过端午节的龙舟比赛，非常精彩！我觉得春节比中秋节更热闹，因为到处都有红色的花灯和鞭炮声；不过中秋节圆圆的月饼象征全家团圆，同样非常温馨。明年春节，我打算自己学写春联，也祝大家新年快乐，恭喜发财！\n(Zài Xīnjiāpō, wǒ zuì xǐhuan Chūnjié (Nónglì Zhēngyuè chūyī) hé Zhōngqiūjié (Nónglì Bāyuè shíwǔ). Qùnián Chūnjié, wǒ hé jiārén zài Niúchēshuǐ kànle wǔshī biǎoyǎn, hái zài wàipó jiā chīle niányèfàn, lāole yúshēng. Wǒ yǐqián yě zài Bīnhǎiwān kànguo Duānwǔjié de lóngzhōu bǐsài, fēicháng jīngcǎi! Wǒ juéde Chūnjié bǐ Zhōngqiūjié gèng rènao, yīnwèi dàochù dōu yǒu hóngsè de huādēng hé biānpào shēng; búguò Zhōngqiūjié yuányuán de yuèbǐng xiàngzhēng quánjiā tuányuán, tóngyàng fēicháng wēnxīn. Míngnián Chūnjié, wǒ dǎsuàn zìjǐ xué xiě chūnlián, yě zhù dàjiā Xīnnián kuàilè, Gōngxǐ fācái!)",
        markScheme: [
          {
            point: "Introduces two Chinese festivals with BOTH accurate lunar dates (正月初一 / 八月十五 / 五月初五 / 正月十五).",
            keywords: ["正月初一", "八月十五", "五月初五", "正月十五"],
          },
          {
            point: "Narrates a specific past Singapore celebration with 去年, venue before verb, and 了 (看了 / 吃了 / 去了).",
            keywords: ["去年", "qùnián", "吃了", "看了", "去了"],
          },
          {
            point: "Includes an experiential clause using 以前 + Verb + 过 (or 从来没…过).",
            keywords: ["以前", "吃过", "看过", "划过", "chīguo", "kànguo"],
          },
          {
            point: "Compares two festivals accurately (比…更… / 得多 / 没有…那么…) without banned 很.",
            keywords: ["更热闹", "更有意思", "得多", "那么"],
          },
          {
            point: "Explains authentic cultural meaning using 象征 (symbolises) or 纪念 (commemorates).",
            keywords: ["象征", "xiàngzhēng", "纪念", "jìniàn"],
          },
          {
            point: "Includes a future plan (明年 + 打算) and closes with a valid festival greeting (新年快乐 / 恭喜发财 / 中秋节快乐).",
            keywords: ["明年", "打算", "新年快乐", "恭喜发财", "中秋节快乐"],
          },
        ],
        commonError:
          "Dropping one of the six bullets (especially the experiential `过` sentence or the closing festival greeting), or writing `*比…很热闹*`.",
      },
    ],
  },
];

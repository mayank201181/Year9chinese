import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "neighbourhood-p3",
    title: "Neighbourhood & Directions — Written Paper 3",
    questions: [
      {
        id: "neighbourhood-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "local-facilities",
        marks: 2,
        question:
          "Translate **'Opposite the school there is a bank and a post office'** into Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "Put 对面 (opposite) AFTER 学校 and open directly with 有 (no leading 在!).",
          "Watch the polyphone reading of 银行 (yínháng, never yínxíng) and use 家 for banks.",
        ],
        modelAnswer:
          "学校对面有一家银行和一个邮局。(Xuéxiào duìmiàn yǒu yì jiā yínháng hé yí gè yóujú.)",
        markScheme: [
          {
            point: "Uses 学校对面有 accurately (对面 after 学校, no leading 在)",
            keywords: ["学校对面有", "对面有", "xuéxiào duìmiàn yǒu"],
          },
          {
            point: "Accurately translates bank (一家银行 yínháng) and post office (一个邮局 yóujú)",
            keywords: ["银行和一个邮局", "一家银行", "一个邮局", "yínháng", "yóujú"],
          },
        ],
        commonError:
          "Adding a leading 在 (*在学校对面有…*), placing 对面 before 学校 under English word order, or writing *yínxíng* instead of yínháng.",
      },
      {
        id: "neighbourhood-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "distance-li-transport",
        marks: 2,
        question:
          "Translate **'How far is the hospital from the MRT station?'** into Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "Use the exact distance-question frame: A + 离 + B + 有多远？",
          "Hospital is 医院 (yīyuàn) and MRT station is 地铁站 (dìtiězhàn).",
        ],
        modelAnswer:
          "医院离地铁站有多远？(Yīyuàn lí dìtiězhàn yǒu duō yuǎn?)",
        markScheme: [
          {
            point: "Connects both places with the distance preposition 离 (医院离地铁站 / 地铁站离医院)",
            keywords: ["医院离地铁站", "地铁站离医院", "yīyuàn lí dìtiězhàn", "dìtiězhàn lí yīyuàn"],
          },
          {
            point: "Uses 有多远 (yǒu duō yuǎn) accurately to ask 'how far'",
            keywords: ["有多远", "多远", "yǒu duō yuǎn", "duō yuǎn"],
          },
        ],
        commonError:
          "Using 跟 or 到 instead of 离 (lí), or writing *几远* / *多少远* instead of 有多远.",
      },
      {
        id: "neighbourhood-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "local-facilities",
        marks: 3,
        question:
          "Explain in English how Mandarin building suffixes help decode town vocabulary, giving one Simplified Chinese + Pinyin example each for **transport stop**, **large institution**, and **cultural hall**.",
        hints: [
          "Recall the category suffixes from the guide: 站 (zhàn), 院 (yuàn), and 馆 (guǎn).",
          "Pair each suffix with a concrete neighbourhood facility such as 地铁站, 医院/电影院, or 图书馆.",
        ],
        modelAnswer:
          "Mandarin place names end with logical category suffixes: 站 (zhàn) marks transport stops such as 地铁站 (dìtiězhàn — MRT station) or 公共汽车站 (gōnggòng qìchēzhàn — bus stop); 院 (yuàn) marks large institutions such as 医院 (yīyuàn — hospital) or 电影院 (diànyǐngyuàn — cinema); and 馆 (guǎn) marks cultural or service halls such as 图书馆 (túshūguǎn — library), 博物馆 (bówùguǎn — museum), or 体育馆 (tǐyùguǎn — gym).",
        markScheme: [
          {
            point: "Identifies 站 (zhàn) for transport stops with a valid example (地铁站 / 公共汽车站)",
            keywords: ["地铁站", "公共汽车站", "dìtiězhàn", "zhàn"],
          },
          {
            point: "Identifies 院 (yuàn) for large institutions with a valid example (医院 / 电影院)",
            keywords: ["医院", "电影院", "yīyuàn", "diànyǐngyuàn", "yuàn"],
          },
          {
            point: "Identifies 馆 (guǎn) for cultural/service halls with a valid example (图书馆 / 博物馆 / 体育馆)",
            keywords: ["图书馆", "博物馆", "体育馆", "túshūguǎn", "guǎn"],
          },
        ],
        commonError:
          "Mixing up 院 (医院, 电影院) with 馆 (图书馆, 博物馆, 体育馆) or leaving off 站 from 地铁站.",
      },
      {
        id: "neighbourhood-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "distance-li-transport",
        marks: 3,
        question:
          "Translate this two-sentence commute description into Simplified Chinese with tone-marked Pinyin: **'My home is about three kilometres from the shopping mall. Going from my home to the shopping mall by bus takes fifteen minutes.'**",
        hints: [
          "Sentence 1 uses `A + 离 + B + 大概三公里` with NO 是.",
          "Sentence 2 uses `从 A 到 B + 坐公共汽车 + 要十五分钟`.",
          "Shopping mall is 购物中心 (gòuwù zhōngxīn).",
        ],
        modelAnswer:
          "我家离购物中心大概三公里。从我家到购物中心坐公共汽车要十五分钟。(Wǒ jiā lí gòuwù zhōngxīn dàgài sān gōnglǐ. Cóng wǒ jiā dào gòuwù zhōngxīn zuò gōnggòng qìchē yào shíwǔ fēnzhōng.)",
        markScheme: [
          {
            point: "States exact distance accurately with 离 and 大概三公里 (no 是)",
            keywords: ["离购物中心", "大概三公里", "三公里", "lí gòuwù zhōngxīn", "sān gōnglǐ"],
          },
          {
            point: "Frames the journey from start to finish with 从我家到购物中心",
            keywords: ["从我家到购物中心", "cóng wǒ jiā dào gòuwù zhōngxīn"],
          },
          {
            point: "Combines 坐公共汽车 with the 15-minute duration (要十五分钟 / 十五分钟)",
            keywords: ["坐公共汽车", "十五分钟", "zuò gōnggòng qìchē", "shíwǔ fēnzhōng"],
          },
        ],
        commonError:
          "Inserting 是 before 大概三公里, mixing 离 into 从…到… (*离我家到购物中心*), or writing *骑公共汽车* instead of 坐公共汽车.",
      },
      {
        id: "neighbourhood-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "distance-li-transport",
        marks: 3,
        question:
          "Explain the rule for choosing between the Mandarin transport verbs for sitting inside a vehicle, straddling a bike, and operating a car yourself, and write one full example sentence in Simplified Chinese with tone-marked Pinyin for each.",
        hints: [
          "Match each mode to its exact verb: passenger inside (坐), straddling (骑 — horse radical 马), driving yourself (开).",
          "Write a full sentence for each verb (e.g. 坐地铁, 骑自行车, 开车).",
        ],
        modelAnswer:
          "Use 坐 (zuò) when riding inside a vehicle as a passenger (MRT, bus, taxi): 我每天坐地铁去学校。(Wǒ měitiān zuò dìtiě qù xuéxiào.) Use 骑 (qí — with the horse radical 马) when straddling a bicycle: 我周末骑自行车去公园。(Wǒ zhōumò qí zìxíngchē qù gōngyuán.) Use 开 (kāi) when driving a car yourself: 爸爸每天开车送我上学。(Bàba měitiān kāichē sòng wǒ shàngxué.)",
        markScheme: [
          {
            point: "Explains 坐 (zuò) for sitting inside a vehicle and gives an accurate sentence (坐地铁 / 坐公共汽车 / 坐出租车)",
            keywords: ["坐地铁", "坐公共汽车", "坐出租车", "zuò dìtiě", "zuò gōnggòng qìchē"],
          },
          {
            point: "Explains 骑 (qí) for straddling a bicycle and gives an accurate sentence (骑自行车)",
            keywords: ["骑自行车", "qí zìxíngchē"],
          },
          {
            point: "Explains 开 (kāi) for driving/operating a car and gives an accurate sentence (开车)",
            keywords: ["开车", "kāichē"],
          },
        ],
        commonError:
          "Writing *坐自行车* instead of 骑自行车, or *骑地铁* instead of 坐地铁.",
      },
      {
        id: "neighbourhood-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "giving-directions",
        marks: 3,
        question:
          "Translate this 3-step street route into Simplified Chinese with tone-marked Pinyin: **'First walk straight ahead; after crossing the road, turn left at the second traffic lights; the cinema is right on your right, opposite the park.'**",
        hints: [
          "Step 1: 你先一直往前走，过马路以后… (keep 往前 before 走).",
          "Step 2: Place BEFORE turn — 在第二个红绿灯 + 往左拐.",
          "Step 3: 电影院就在你的右边，公园的对面.",
        ],
        modelAnswer:
          "你先一直往前走，过马路以后，在第二个红绿灯往左拐，电影院就在你的右边，公园的对面。(Nǐ xiān yìzhí wǎng qián zǒu, guò mǎlù yǐhòu, zài dì-èr gè hónglǜdēng wǎng zuǒ guǎi, diànyǐngyuàn jiù zài nǐ de yòubiān, gōngyuán de duìmiàn.)",
        markScheme: [
          {
            point: "Translates straight ahead and crossing the road accurately (先一直往前走, 过马路以后)",
            keywords: ["一直往前走", "过马路", "wǎng qián zǒu", "guò mǎlù"],
          },
          {
            point: "Follows P-D-V order at the lights (在第二个红绿灯往左拐 / 往左转)",
            keywords: ["在第二个红绿灯往左拐", "在第二个红绿灯往左转", "红绿灯往左", "hónglǜdēng wǎng zuǒ"],
          },
          {
            point: "Pinpoints the cinema accurately (电影院就在你的右边, 公园的对面)",
            keywords: ["电影院就在你的右边", "公园的对面", "diànyǐngyuàn jiù zài", "gōngyuán de duìmiàn"],
          },
        ],
        commonError:
          "Putting 在第二个红绿灯 after 往左拐 (*往左拐在第二个红绿灯*), reversing 往左拐 into *拐往左*, or mixing up 左边 and 右边.",
      },
      {
        id: "neighbourhood-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        marks: 3,
        question:
          "Write two contrasting sentences in Simplified Chinese with tone-marked Pinyin comparing downtown and the suburbs: (1) use a **比** comparison with a post-adjective degree phrase (**得多** or **一点儿**) for a downtown strength, and (2) use a **没有** negative comparison followed by **但是更…** for a suburban strength.",
        hints: [
          "Sentence 1: 市中心比郊区 + Adj (方便 / 热闹) + 得多 (NEVER insert 很!).",
          "Sentence 2: 郊区没有市中心 + 热闹 / 方便，但是 + 更安静 / 空气也更新鲜.",
        ],
        modelAnswer:
          "1) 市中心比郊区方便得多，因为有很多地铁站和超市。(Shìzhōngxīn bǐ jiāoqū fāngbiàn de duō, yīnwèi yǒu hěn duō dìtiězhàn hé chāoshì.) 2) 郊区没有市中心热闹，但是环境更安静，空气也更新鲜。(Jiāoqū méiyǒu shìzhōngxīn rènao, dànshì huánjìng gèng ānjìng, kōngqì yě gèng xīnxiān.)",
        markScheme: [
          {
            point: "Uses A 比 B + Adj + 得多 / 一点儿 accurately without inserting 很 (e.g. 市中心比郊区方便得多)",
            keywords: ["市中心比郊区", "方便得多", "热闹得多", "shìzhōngxīn bǐ jiāoqū", "fāngbiàn de duō"],
          },
          {
            point: "Uses A 没有 B + Adj accurately for 'not as … as' (郊区没有市中心…)",
            keywords: ["郊区没有市中心", "jiāoqū méiyǒu shìzhōngxīn"],
          },
          {
            point: "Upgrades the suburban strength cleanly with 更 + Adj (更安静 / 更新鲜 / 更宽敞)",
            keywords: ["更安静", "更新鲜", "更宽敞", "gèng ānjìng", "gèng xīnxiān", "gèng kuānchang"],
          },
        ],
        commonError:
          "Inserting 很 after 比 (*市中心比郊区很方便*) or negating a 比 sentence with 不 (*郊区比市中心不热闹*).",
      },
      {
        id: "neighbourhood-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "local-facilities",
        marks: 4,
        question:
          "Read this flawed student paragraph and rewrite all four sentences accurately in Simplified Chinese with tone-marked Pinyin, briefly noting each correction:\n(1) 在学校附近有一个大公园和一家银行（yínxíng）。\n(2) 体育中心跟我家很近，走路五分钟。\n(3) 从我家出来，往左拐在第一个红绿灯。\n(4) 农村比城市不方便，但是风景很美。",
        hints: [
          "Sentence (1) actually hides TWO traps: check the leading character before 学校附近有 AND check the Pinyin of 银行!",
          "Sentence (2) needs the distance preposition 离 instead of 跟.",
          "Sentence (3) breaks Place → Direction → Verb order; Sentence (4) wrongly negates 比 with 不.",
        ],
        modelAnswer:
          "1) 学校附近有一个大公园和一家银行。(Xuéxiào fùjìn yǒu yí gè dà gōngyuán hé yì jiā yínháng.) — Drop the unnecessary leading 在 (standard pattern: Place + 有 + Object) and read 银行 as yínháng (not yínxíng). 2) 体育中心离我家很近，走路五分钟。(Tǐyù zhōngxīn lí wǒ jiā hěn jìn, zǒulù wǔ fēnzhōng.) — Replace 跟 with 离 (lí). 3) 从我家出来，在第一个红绿灯往左拐。(Cóng wǒ jiā chūlái, zài dì-yī gè hónglǜdēng wǎng zuǒ guǎi.) — Put the place 在第一个红绿灯 BEFORE the turn 往左拐. 4) 农村没有城市那么方便，但是风景很美。(Nóngcūn méiyǒu chéngshì nàme fāngbiàn, dànshì fēngjǐng hěn měi.) — Replace *比…不方便* with 没有…(那么)方便.",
        markScheme: [
          {
            point: "Corrects sentence (1) by dropping leading 在 and fixing the polyphone to yínháng",
            keywords: ["yínháng", "xuéxiào fùjìn"],
          },
          {
            point: "Corrects sentence (2) by replacing 跟 with 离 (体育中心离我家很近)",
            keywords: ["离我家", "lí wǒ jiā"],
          },
          {
            point: "Corrects sentence (3) into P-D-V order (在第一个红绿灯往左拐)",
            keywords: ["红绿灯往左拐", "红绿灯往左转", "hónglǜdēng wǎng zuǒ"],
          },
          {
            point: "Corrects sentence (4) using 没有 instead of *比…不方便* (农村没有城市那么方便)",
            keywords: ["农村没有城市", "没有城市", "nóngcūn méiyǒu chéngshì"],
          },
        ],
        commonError:
          "Spotting the leading 在 in sentence (1) while missing the polyphone error *yínxíng*, or keeping 往左拐 ahead of 在第一个红绿灯.",
      },
      {
        id: "neighbourhood-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "giving-directions",
        marks: 4,
        question:
          "Write a complete 4-turn street Role-Play dialogue (Tourist + Local) in Simplified Chinese with tone-marked Pinyin: (1) the tourist opens politely and asks how to get to the nearest supermarket, (2) the local gives a 2-step route with a sequence marker and a final side/landmark, (3) the tourist thanks the local warmly, and (4) the local replies politely.",
        hints: [
          "Turn 1: Open with 请问 (qǐngwèn) and ask 这儿附近有超市吗？怎么走？",
          "Turn 2: Combine 先一直往前走 + 过马路以后 / 在第一个十字路口往右拐 + 超市就在你的左边，银行的对面.",
          "Turns 3–4: Close warmly with 太感谢你了！(or 谢谢你！) and 不客气！",
        ],
        modelAnswer:
          "游客：请问，这儿附近有超市吗？怎么走？(Yóukè: Qǐngwèn, zhèr fùjìn yǒu chāoshì ma? Zěnme zǒu?) 路人：有！你先一直往前走，过马路以后，在第一个十字路口往右拐，超市就在你的左边，银行的对面。(Lùrén: Yǒu! Nǐ xiān yìzhí wǎng qián zǒu, guò mǎlù yǐhòu, zài dì-yī gè shízì lùkǒu wǎng yòu guǎi, chāoshì jiù zài nǐ de zuǒbiān, yínháng de duìmiàn.) 游客：太感谢你了！(Yóukè: Tài gǎnxiè nǐ le!) 路人：不客气！(Lùrén: Bú kèqi!)",
        markScheme: [
          {
            point: "Tourist opens politely with 请问 and asks for directions to the supermarket (超市 + 怎么走)",
            keywords: ["请问", "怎么走", "qǐngwèn", "zěnme zǒu"],
          },
          {
            point: "Local gives a sequenced, grammatically ordered route (一直往前走 + 在第一个…往左/右拐)",
            keywords: ["一直往前走", "往右拐", "往左拐", "wǎng qián zǒu", "wǎng yòu guǎi", "wǎng zuǒ guǎi"],
          },
          {
            point: "Local pinpoints the destination using 就在你的左边/右边 and a clear landmark (对面 / 旁边)",
            keywords: ["就在你的左边", "就在你的右边", "对面", "旁边", "jiù zài nǐ de"],
          },
          {
            point: "Includes warm thanks (太感谢你了 / 谢谢你) and polite response (不客气)",
            keywords: ["不客气", "太感谢你了", "谢谢你", "bú kèqi", "xièxie"],
          },
        ],
        commonError:
          "Skipping 请问 at the start of the Role-Play, reversing intersection/turn order, or forgetting the polite closing reply 不客气.",
      },
      {
        id: "neighbourhood-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "comparing-neighbourhoods",
        marks: 5,
        question:
          "Write an IGCSE 0547 blog post (130–150 characters in Simplified Chinese with tone-marked Pinyin) evaluating **countryside life vs city centre life**: mention two strengths of the city centre, two strengths of the countryside, one clear drawback of the countryside (e.g. transport or hospital access), and conclude with where you would prefer to live in the future and why.",
        hints: [
          "Open with city strengths using 比…得多 and 不但…而且… (方便, 交通发达, 热闹, 地铁站, 购物中心).",
          "Introduce countryside drawbacks with 不过 / 没有市中心那么方便 / 离医院比较远.",
          "Highlight countryside strengths (自然风景美, 空气新鲜, 环境安静) and finish with 虽然…但是将来我更想住在…，因为….",
        ],
        modelAnswer:
          "市中心比农村方便得多，不但交通发达、地铁站和购物中心很多，而且非常热闹，买东西和看电影都很容易。不过，市中心常常堵车，晚上也有点儿吵。农村没有市中心那么方便，离医院也比较远，但是那里自然风景很美，空气比城市新鲜得多，环境也非常安静。虽然我喜欢周末去市中心逛街，但是将来我更想住在郊区或者农村附近，因为环境干净又舒服。(Shìzhōngxīn bǐ nóngcūn fāngbiàn de duō, búdàn jiāotōng fādá, dìtiězhàn hé gòuwù zhōngxīn hěn duō, érqiě fēicháng rènao, mǎi dōngxi hé kàn diànyǐng dōu hěn róngyì. Búguò, shìzhōngxīn chángcháng dǔchē, wǎnshang yě yǒudiǎnr chǎo. Nóngcūn méiyǒu shìzhōngxīn nàme fāngbiàn, lí yīyuàn yě bǐjiào yuǎn, dànshì nàlǐ zìrán fēngjǐng hěn měi, kōngqì bǐ chéngshì xīnxiān de duō, huánjìng yě fēicháng ānjìng. Suīrán wǒ xǐhuan zhōumò qù shìzhōngxīn guàngjiē, dànshì jiānglái wǒ gèng xiǎng zhù zài jiāoqū huòzhě nóngcūn fùjìn, yīnwèi huánjìng gānjìng yòu shūfu.)",
        markScheme: [
          {
            point: "Presents two city centre strengths using comparative or paired structures (方便得多 / 热闹 / 交通)",
            keywords: ["市中心比农村", "方便得多", "热闹", "交通", "shìzhōngxīn"],
          },
          {
            point: "Presents two countryside strengths (自然风景美, 空气新鲜, 环境安静)",
            keywords: ["空气", "新鲜", "风景", "安静", "ānjìng", "xīnxiān"],
          },
          {
            point: "Acknowledges a clear drawback of the countryside (没有市中心那么方便 / 离医院比较远)",
            keywords: ["没有市中心", "医院", "不太方便", "比较远", "méiyǒu shìzhōngxīn"],
          },
          {
            point: "Uses balanced contrast connectives cleanly (虽然…但是… / 不过)",
            keywords: ["虽然", "但是", "不过", "suīrán", "dànshì", "búguò"],
          },
          {
            point: "Concludes with a justified future living preference (将来我更想住在… / 更喜欢… + 因为)",
            keywords: ["将来", "更想住", "更喜欢", "因为", "jiānglái", "gèng xiǎng", "yīnwèi"],
          },
        ],
        commonError:
          "Writing a one-sided comparison with repetitive 很好 clauses, inserting 很 after 比, or omitting a justified future preference.",
      },
    ],
  },
  {
    id: "neighbourhood-p4",
    title: "Neighbourhood & Directions — Written Paper 4",
    questions: [
      {
        id: "neighbourhood-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "local-facilities",
        marks: 2,
        question:
          "Translate **'At weekends I often go to the library to read books and to the sports centre to swim'** into Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "Put the time word 周末 (at weekends) right after 我 (STPVO word order).",
          "Pair 图书馆 with 看书 and 体育中心 with 游泳.",
        ],
        modelAnswer:
          "我周末常去图书馆看书、去体育中心游泳。(Wǒ zhōumò cháng qù túshūguǎn kànshū, qù tǐyù zhōngxīn yóuyǒng.)",
        markScheme: [
          {
            point: "Pairs 图书馆 accurately with 看书 in STPVO order (我周末常去图书馆看书)",
            keywords: ["图书馆看书", "去图书馆", "túshūguǎn kànshū"],
          },
          {
            point: "Pairs 体育中心 accurately with 游泳 (去体育中心游泳)",
            keywords: ["体育中心游泳", "去体育中心", "tǐyù zhōngxīn yóuyǒng"],
          },
        ],
        commonError:
          "Putting 周末 at the end of the sentence under English word order, or confusing 图书馆 (library) with 博物馆 (museum).",
      },
      {
        id: "neighbourhood-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "giving-directions",
        marks: 2,
        question:
          "Translate **'Excuse me, is there a bus stop near here?'** into Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "Start politely with 请问, then put 附近 AFTER 这儿 / 这里 with 有 (no leading 在).",
          "Bus stop is 公共汽车站 (gōnggòng qìchēzhàn).",
        ],
        modelAnswer:
          "请问，这儿附近有公共汽车站吗？(Qǐngwèn, zhèr fùjìn yǒu gōnggòng qìchēzhàn ma?)",
        markScheme: [
          {
            point: "Opens politely with 请问 and uses 这儿/这里附近有 without leading 在",
            keywords: ["请问", "这儿附近有", "这里附近有", "qǐngwèn", "fùjìn yǒu"],
          },
          {
            point: "Accurately translates bus stop (公共汽车站) and ends with 吗",
            keywords: ["公共汽车站吗", "公共汽车站", "gōnggòng qìchēzhàn"],
          },
        ],
        commonError:
          "Writing *附近这儿有…* (reversing location + 附近), adding a leading 在, or writing 地铁站 (MRT station) instead of 公共汽车站.",
      },
      {
        id: "neighbourhood-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "distance-li-transport",
        marks: 3,
        question:
          "Translate into Simplified Chinese with tone-marked Pinyin: **'The park is only five hundred metres from my home; walking from my home to the park only takes five minutes.'**",
        hints: [
          "Clause 1 uses `公园离我家只有五百米` (no 是!).",
          "Clause 2 uses `从我家到公园` + `走路只要五分钟`.",
        ],
        modelAnswer:
          "公园离我家只有五百米，从我家到公园走路只要五分钟。(Gōngyuán lí wǒ jiā zhǐ yǒu wǔbǎi mǐ, cóng wǒ jiā dào gōngyuán zǒulù zhǐ yào wǔ fēnzhōng.)",
        markScheme: [
          {
            point: "Uses 公园离我家 + 只有五百米 cleanly (no 是)",
            keywords: ["公园离我家", "五百米", "gōngyuán lí wǒ jiā", "wǔbǎi mǐ"],
          },
          {
            point: "Uses 从我家到公园 accurately for 'from my home to the park'",
            keywords: ["从我家到公园", "cóng wǒ jiā dào gōngyuán"],
          },
          {
            point: "Uses 走路 + 只要五分钟 to emphasise the quick walk",
            keywords: ["走路只要五分钟", "只要五分钟", "zǒulù zhǐ yào wǔ fēnzhōng"],
          },
        ],
        commonError:
          "Writing *公园是离我家五百米* (extra 是), writing 花园 (private garden) instead of 公园 (public park), or dropping 只 (only).",
      },
      {
        id: "neighbourhood-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "local-facilities",
        marks: 3,
        question:
          "Write three sentences in Simplified Chinese with tone-marked Pinyin describing a **15-minute neighbourhood**: name at least four local amenities using accurate classifiers, state that walking to them takes only a quarter of an hour, and conclude with a cause-and-effect remark about daily convenience.",
        hints: [
          "List amenities with 我家附近有… using 一家 for businesses (超市, 医院, 银行, 餐厅) and 一个 for 公园, 图书馆, 地铁站.",
          "Express a 15-minute walk using 走路只要一刻钟 (or 十五分钟).",
          "Close with 所以生活非常方便.",
        ],
        modelAnswer:
          "我住在一个一刻钟便民生活圈里。我家附近有一家超市、一家医院、一个图书馆和一个地铁站。从我家去这些地方走路只要一刻钟，所以生活非常方便。(Wǒ zhù zài yí gè yí kèzhōng biànmín shēnghuóquān lǐ. Wǒ jiā fùjìn yǒu yì jiā chāoshì, yì jiā yīyuàn, yí gè túshūguǎn hé yí gè dìtiězhàn. Cóng wǒ jiā qù zhèxiē dìfang zǒulù zhǐ yào yí kèzhōng, suǒyǐ shēnghuó fēicháng fāngbiàn.)",
        markScheme: [
          {
            point: "Names local amenities using 附近有 (no leading 在) and accurate classifiers (一家 / 一个)",
            keywords: ["附近有", "一家超市", "一家医院", "一家餐厅", "一个图书馆", "fùjìn yǒu"],
          },
          {
            point: "States walking time accurately as a quarter of an hour (一刻钟 / 十五分钟)",
            keywords: ["一刻钟", "十五分钟", "yí kèzhōng", "shíwǔ fēnzhōng"],
          },
          {
            point: "Closes with a cause-and-effect remark on convenience (所以生活非常方便 / 所以很方便)",
            keywords: ["所以生活非常方便", "所以非常方便", "所以很方便", "suǒyǐ"],
          },
        ],
        commonError:
          "Writing *在我家附近有…* (extra 在) or using 个 for every business instead of demonstrating 家 (一家超市, 一家医院).",
      },
      {
        id: "neighbourhood-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "giving-directions",
        marks: 3,
        question:
          "Read this route starting from the school gate facing **North**: *先一直往前走到第一个十字路口，往东（右）拐，再走三百米，在第二个红绿灯往右拐，过马路以后再往左拐。* (a) Trace each turn step by step to state the final compass direction in English and Simplified Chinese, and (b) explain why Mandarin puts the junction phrase before the turn verb.",
        hints: [
          "Trace step by step: North + right turn → East; East + right turn → ?; crossing the road keeps your heading unchanged; then add the final left turn!",
          "Notice that the second right turn and the final left turn cancel each other out.",
          "For part (b), recall the Mandarin P-D-V (Place → Direction → Verb) principle.",
        ],
        modelAnswer:
          "(a) Starting facing North, Turn 1 (往右拐) turns 90° clockwise to face East; Turn 2 (在第二个红绿灯往右拐) turns 90° clockwise to face South (南 nán); crossing the road keeps the same heading; Turn 3 (往左拐) turns 90° counter-clockwise back to facing East (东边 dōngbiān). (b) Mandarin follows chronological Place → Direction → Verb (P-D-V) pre-verbal order: you set the location first (在第二个红绿灯) and the direction next (往右) before naming the action (拐).",
        markScheme: [
          {
            point: "Correctly traces the intermediate turn to South (南 / nán)",
            keywords: ["south", "南", "nán"],
          },
          {
            point: "States the final heading accurately as facing East (东边 / dōngbiān)",
            keywords: ["facing east", "东边", "dōngbiān"],
          },
          {
            point: "Explains Mandarin chronological / pre-verbal Place → Direction → Verb (P-D-V) order",
            keywords: ["place", "chronological", "p-d-v", "pre-verbal"],
          },
        ],
        commonError:
          "Forgetting that turning left while facing South points East (not West), or assuming crossing the road changes your compass heading.",
      },
      {
        id: "neighbourhood-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "distance-li-transport",
        marks: 3,
        question:
          "Read the morning commutes of three students and answer in English and Simplified Chinese:\n- **安娜：** 我家离学校两公里，每天骑自行车只要八分钟。\n- **杰克：** 我家离学校九公里，先走路六分钟到地铁站，再坐地铁十四分钟，最后走路五分钟到学校。\n- **小琳：** 我家离学校五公里，坐公共汽车要十八分钟，如果堵车要三十分钟。\n(a) Calculate Jack's total door-to-door commute time, (b) identify who takes the longest on a traffic-free morning AND who takes the longest during a traffic jam, and (c) write one Mandarin sentence comparing Anna's commute with Jack's using a comparative structure.",
        hints: [
          "Add ALL three segments of Jack's trip: walk (6) + MRT (14) + walk (5).",
          "Compare 8 mins, Jack's total, and Xiao Lin's normal (18 mins) vs traffic-jam (30 mins) times.",
          "For part (c), use `A 比 B + 快得多 / 慢得多` with NO 很!",
        ],
        modelAnswer:
          "(a) Jack's door-to-door commute is 6 + 14 + 5 = 25 minutes (二十五分钟). (b) On a traffic-free morning Jack takes the longest (25 minutes), whereas during a traffic jam Xiao Lin takes the longest (30 minutes). (c) 安娜上学比杰克快得多。(Ānnà shàngxué bǐ Jiékè kuài de duō. — Anna gets to school much faster than Jack.)",
        markScheme: [
          {
            point: "Calculates Jack's total door-to-door commute as 25 minutes (6 + 14 + 5)",
            keywords: ["25 minutes", "25 mins", "二十五分钟"],
          },
          {
            point: "Identifies both longest commutes accurately (Jack traffic-free; Xiao Lin at 30 minutes in a traffic jam)",
            keywords: ["xiao lin", "30 minutes", "30 mins"],
          },
          {
            point: "Writes an accurate Mandarin 比 comparison without 很 (e.g. 安娜上学比杰克快得多)",
            keywords: ["比杰克", "比安娜", "快得多", "慢得多", "bǐ jiékè", "bǐ ānnà"],
          },
        ],
        commonError:
          "Counting only Jack's 14-minute MRT ride while ignoring his two walks (6 + 5 minutes), or inserting 很 after 比.",
      },
      {
        id: "neighbourhood-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "comparing-neighbourhoods",
        marks: 3,
        question:
          "Explain the difference in attitude between **热闹** and **吵**, and write two contrasting sentences in Simplified Chinese with tone-marked Pinyin — one praising a lively city street and one noting a mild noise drawback near a main road.",
        hints: [
          "Distinguish positive attitude (lively, vibrant, bustling) from negative attitude (irritatingly noisy).",
          "For Sentence 2, pair 马路旁边 (beside the main road) with 有点儿 (a bit).",
        ],
        modelAnswer:
          "热闹 (rènao) carries a positive, warm attitude meaning lively, vibrant, or bustling, whereas 吵 (chǎo) is negative and means unpleasantly noisy. Sentence 1: 春节的时候市中心非常热闹，我特别喜欢去那里逛街。(Chūnjié de shíhou shìzhōngxīn fēicháng rènao, wǒ tèbié xǐhuan qù nàlǐ guàngjiē.) Sentence 2: 我家在马路旁边，晚上有点儿吵。(Wǒ jiā zài mǎlù pángbiān, wǎnshang yǒudiǎnr chǎo.)",
        markScheme: [
          {
            point: "Clearly distinguishes positive/vibrant tone of 热闹 from negative/unpleasantly noisy tone of 吵",
            keywords: ["positive", "negative", "vibrant", "unpleasantly", "annoying"],
          },
          {
            point: "Writes an accurate praising sentence using 非常热闹 / 很热闹 (rènao)",
            keywords: ["非常热闹", "很热闹", "rènào", "rènao"],
          },
          {
            point: "Writes an accurate mild-drawback sentence using 马路旁边 and 有点儿吵",
            keywords: ["有点儿吵", "马路旁边", "yǒudiǎnr chǎo", "mǎlù pángbiān"],
          },
        ],
        commonError:
          "Treating 热闹 and 吵 as interchangeable synonyms, such as using 吵 to praise a festival street or 热闹 to complain about traffic noise.",
      },
      {
        id: "neighbourhood-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "comparing-neighbourhoods",
        marks: 4,
        question:
          "Combine these four ideas into two smooth, high-band sentences in Simplified Chinese with tone-marked Pinyin — Sentence 1 using **不但……而且……** and Sentence 2 using **虽然……但是……**:\n(a) My neighbourhood has very convenient transport.\n(b) Near my home there is a big park and a library.\n(c) The houses in this area are quite expensive.\n(d) My whole family still loves living here because the environment is quiet and safe.",
        hints: [
          "Sentence 1: 我住的社区不但交通非常方便，而且附近有一个大公园和一个图书馆。(No leading 在!)",
          "Sentence 2: 虽然这里的房子比较贵，但是我们一家人还是很喜欢住在这里，因为环境安静又安全。",
          "Double-check that 不但 pairs strictly with 而且 and 虽然 pairs strictly with 但是.",
        ],
        modelAnswer:
          "我住的社区不但交通非常方便，而且附近有一个大公园和一个图书馆。(Wǒ zhù de shèqū búdàn jiāotōng fēicháng fāngbiàn, érqiě fùjìn yǒu yí gè dà gōngyuán hé yí gè túshūguǎn.) 虽然这里的房子比较贵，但是我们一家人还是很喜欢住在这里，因为环境安静又安全。(Suīrán zhèlǐ de fángzi bǐjiào guì, dànshì wǒmen yìjiārén háishì hěn xǐhuan zhù zài zhèlǐ, yīnwèi huánjìng ānjìng yòu ānquán.)",
        markScheme: [
          {
            point: "Introduces convenient transport after 不但 (不但交通非常方便)",
            keywords: ["不但交通", "交通非常方便", "交通很方便", "búdàn jiāotōng"],
          },
          {
            point: "Adds nearby park and library cleanly after 而且 (而且附近有一个大公园和一个图书馆)",
            keywords: ["而且附近有", "公园和一个图书馆", "公园和图书馆", "érqiě fùjìn yǒu"],
          },
          {
            point: "Concedes housing cost accurately after 虽然 (这里的房子比较贵)",
            keywords: ["房子比较贵", "房子很贵", "fángzi bǐjiào guì"],
          },
          {
            point: "Justifies the family's preference after 但是 with quiet and safe environment (环境安静又安全)",
            keywords: ["环境安静", "环境很安静", "安全", "huánjìng", "ānquán"],
          },
        ],
        commonError:
          "Scrambling paired connectives (*虽然…而且…* or *因为…但是…*), or inserting a leading 在 before 附近有.",
      },
      {
        id: "neighbourhood-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "giving-directions",
        marks: 4,
        question:
          "A new Year 9 friend just got off at the MRT station near your home and messaged you that they got slightly lost. Write a helpful 4-sentence reply in Simplified Chinese with tone-marked Pinyin: (1) reassure them and state how close your home is to the station with a walking duration, (2) give two sequential walking steps including crossing the road and turning at traffic lights or an intersection, (3) pinpoint your building using two landmarks, and (4) tell them you will wait outside the supermarket.",
        hints: [
          "Sentence 1: 别担心！我家离地铁站很近，走路只要…分钟。(Remember: NO 是 before 很近!)",
          "Sentence 2: 先一直往前走，过马路以后，在第一个红绿灯往左/右拐。",
          "Sentences 3–4: 我家就在公园的对面、银行的旁边。我在超市门口等你！",
        ],
        modelAnswer:
          "别担心！我家离地铁站很近，走路只要六分钟。你从A出口出来以后，先一直往前走，过马路以后在第一个红绿灯往左拐。再一直往前走两百米，我家就在公园的对面、银行的旁边。我在超市门口等你！(Bié dānxīn! Wǒ jiā lí dìtiězhàn hěn jìn, zǒulù zhǐ yào liù fēnzhōng. Nǐ cóng A chūkǒu chūlái yǐhòu, xiān yìzhí wǎng qián zǒu, guò mǎlù yǐhòu zài dì-yī gè hónglǜdēng wǎng zuǒ guǎi. Zài yìzhí wǎng qián zǒu liǎngbǎi mǐ, wǒ jiā jiù zài gōngyuán de duìmiàn, yínháng de pángbiān. Wǒ zài chāoshì ménkǒu děng nǐ!)",
        markScheme: [
          {
            point: "States distance with 离地铁站 (no 是) and walking duration (走路只要…分钟)",
            keywords: ["离地铁站", "走路", "分钟", "lí dìtiězhàn", "zǒulù"],
          },
          {
            point: "Gives accurately ordered directions including 一直往前走, 过马路, and Place-before-turn",
            keywords: ["一直往前走", "过马路", "往左拐", "往右拐", "guò mǎlù"],
          },
          {
            point: "Pinpoints home cleanly with 就在 and two landmarks (对面 and 旁边)",
            keywords: ["就在", "对面", "旁边", "duìmiàn", "pángbiān"],
          },
          {
            point: "States waiting point outside the supermarket (在超市门口等你 / 超市外面)",
            keywords: ["超市", "等你", "chāoshì", "děng nǐ"],
          },
        ],
        commonError:
          "Putting the traffic lights/intersection after the turn command (*往左拐在第一个红绿灯*) or inserting 是 before 很近.",
      },
      {
        id: "neighbourhood-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "comparing-neighbourhoods",
        marks: 5,
        question:
          "Write a structured IGCSE 0547 speech (140–160 characters in Simplified Chinese with tone-marked Pinyin) titled **'My Ideal Neighbourhood'**: (1) describe your current neighbourhood amenities and school commute, (2) mention one thing you wish were better in your current area, (3) compare your ideal area with a crowded downtown using a comparative structure, (4) state two environmental or lifestyle features your ideal neighbourhood must have, and (5) finish with a clear personal conclusion.",
        hints: [
          "Current area: 我家附近有… + 我家离学校不远，坐公共汽车只要十五分钟 + 唯一不太方便的是…有点儿吵.",
          "Ideal comparison: 我理想的社区没有市中心那么吵，但是交通一样方便.",
          "Features + conclusion: 我希望那里不但环境安静、空气新鲜，而且有… + 我觉得这样的社区最适合一家人生活！",
        ],
        modelAnswer:
          "我现在住在一个很方便的社区，我家附近有一家大超市、一个地铁站和一个体育中心。我家离学校不远，坐公共汽车只要十五分钟。唯一不太方便的是马路旁边有点儿吵，附近也没有图书馆。我理想的社区没有市中心那么吵，但是交通一样方便。我希望那里不但环境安静、空气新鲜，而且有一个大公园和一个图书馆，周末可以散步和看书。我觉得这样的社区最适合一家人生活！(Wǒ xiànzài zhù zài yí gè hěn fāngbiàn de shèqū, wǒ jiā fùjìn yǒu yì jiā dà chāoshì, yí gè dìtiězhàn hé yí gè tǐyù zhōngxīn. Wǒ jiā lí xuéxiào bù yuǎn, zuò gōnggòng qìchē zhǐ yào shíwǔ fēnzhōng. Wéiyī bú tài fāngbiàn de shì mǎlù pángbiān yǒudiǎnr chǎo, fùjìn yě méiyǒu túshūguǎn. Wǒ lǐxiǎng de shèqū méiyǒu shìzhōngxīn nàme chǎo, dànshì jiāotōng yíyàng fāngbiàn. Wǒ xīwàng nàlǐ búdàn huánjìng ānjìng, kōngqì xīnxiān, érqiě yǒu yí gè dà gōngyuán hé yí gè túshūguǎn, zhōumò kěyǐ sànbù hé kànshū. Wǒ juéde zhèyàng de shèqū zuì shìhé yìjiārén shēnghuó!)",
        markScheme: [
          {
            point: "Describes current amenities (附近有) and school commute accurately (离学校 + transport + 分钟)",
            keywords: ["附近有", "离学校", "分钟", "fùjìn yǒu", "lí xuéxiào"],
          },
          {
            point: "Identifies a specific drawback in the current area (不太方便 / 有点儿吵 / 没有)",
            keywords: ["不太方便", "有点儿吵", "没有", "bú tài fāngbiàn", "yǒudiǎnr chǎo"],
          },
          {
            point: "Compares ideal neighbourhood with downtown accurately (没有市中心… / 比市中心…)",
            keywords: ["没有市中心", "比市中心", "méiyǒu shìzhōngxīn", "bǐ shìzhōngxīn"],
          },
          {
            point: "Links two environmental/lifestyle features using 不但…而且… (环境安静, 空气新鲜, 公园, 图书馆)",
            keywords: ["不但", "而且", "环境安静", "空气新鲜", "búdàn", "érqiě"],
          },
          {
            point: "Finishes with a clear personal conclusion (我觉得…最适合… / 我更喜欢…)",
            keywords: ["我觉得", "最适合", "更喜欢", "wǒ juéde", "shìhé"],
          },
        ],
        commonError:
          "Adding a leading 在 before 我家附近有, omitting a valid comparative structure against downtown, or forgetting a clear personal closing opinion.",
      },
    ],
  },
];

import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "house-furniture-p3",
    title: "House, Rooms & Furniture — Written Paper 3 (Homes, Furniture & Spatial Grammar)",
    questions: [
      {
        id: "house-furniture-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "house-types-rooms",
        marks: 2,
        question:
          "Translate into Simplified Chinese with tone-marked Pinyin: 'My paternal grandparents live in a two-storey detached villa.'",
        hints: [
          "Anchor 'live in' with 住在 (zhù zài) and place 里 at the end.",
          "Remember that 2 before the storey classifier 层 MUST be 两, and detached villas take 栋.",
        ],
        modelAnswer:
          "我爷爷奶奶住在一栋两层的别墅里。(Wǒ yéye nǎinai zhù zài yí dòng liǎng céng de biéshù lǐ.)",
        markScheme: [
          {
            point: "Uses paternal grandparents (爷爷奶奶) and 住在 (zhù zài) accurately",
            keywords: ["爷爷奶奶", "住在", "zhù zài"],
          },
          {
            point: "Uses 一栋两层的别墅 (栋 classifier and 两层 before 的 + 别墅)",
            keywords: ["两层", "别墅", "一栋", "liǎng céng", "biéshù"],
          },
        ],
        commonError:
          "Omitting 在 after 住 (*我爷爷奶奶住别墅*) or writing 二层 instead of 两层 before the storey classifier.",
      },
      {
        id: "house-furniture-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "house-types-rooms",
        marks: 2,
        question:
          "Explain the Mandarin rule that decides between the two words for the number 2 when saying 'two storeys' versus 'on the second floor', and write BOTH phrases in Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "Check which phrase counts a quantity directly before a measure word, and which phrase names an ordinal floor level on a lift.",
          "Contrast 层 (storeys) with 楼 (floor level).",
        ],
        modelAnswer:
          "Before any measure word counting quantity, 2 is always 两 (liǎng), so 'two storeys' is 两层 (liǎng céng). For ordinal floor labels on a building or lift, use 二 (èr), so 'on the second floor' is 在二楼 (zài èr lóu).",
        markScheme: [
          {
            point: "States that counting before a measure word uses 两 and writes 两层 (liǎng céng)",
            keywords: ["两层", "liǎng céng"],
          },
          {
            point: "States that ordinal floor numbers use 二 and writes (在)二楼 (èr lóu)",
            keywords: ["二楼", "èr lóu"],
          },
        ],
        commonError:
          "Writing 二层 for a count of storeys or 两楼 for the 2nd floor level.",
      },
      {
        id: "house-furniture-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "house-types-rooms",
        marks: 3,
        question:
          "Describe the layout of a two-storey family home in Simplified Chinese with tone-marked Pinyin. State the total number of storeys, list three downstairs spaces separated with accurate Chinese punctuation, and list two upstairs rooms using the dedicated room classifier.",
        hints: [
          "Open with 我家有两层 (or 我们家的房子有两层).",
          "Split the floors cleanly using 楼下有…；楼上有…, placing 顿号 (、) between listed nouns and 和 only before the final noun.",
          "Use the room classifier 间 (jiān) with 两 (not 二) when counting two rooms.",
        ],
        modelAnswer:
          "我们家的房子有两层。楼下有客厅、饭厅和厨房；楼上有三间卧室和两间卫生间。(Wǒmen jiā de fángzi yǒu liǎng céng. Lóuxià yǒu kètīng, fàntīng hé chúfáng; lóushàng yǒu sān jiān wòshì hé liǎng jiān wèishēngjiān.)",
        markScheme: [
          {
            point: "States total storeys accurately with 两层 (or 三层)",
            keywords: ["两层", "三层", "liǎng céng", "sān céng"],
          },
          {
            point: "Lists three downstairs spaces with 楼下, Chinese enumeration comma (、), and 和",
            keywords: ["楼下", "、", "客厅", "lóuxià", "kètīng"],
          },
          {
            point: "Lists upstairs rooms with 楼上 and accurate room classifier 间",
            keywords: ["楼上", "间卧室", "间卫生间", "间书房", "lóushàng", "jiān"],
          },
        ],
        commonError:
          "Using regular commas or repeating 和 between every listed room (*客厅和饭厅和厨房*) instead of `、` with `和` only before the last item.",
      },
      {
        id: "house-furniture-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        marks: 3,
        question:
          "Write ONE fluent sentence in Simplified Chinese (with tone-marked Pinyin) stating that inside a living room there is a red sofa, a television, and an air-conditioner, matching EVERY item to its exact shape or category classifier.",
        hints: [
          "Use Place + 有 + Object directly — never start with 在客厅里有….",
          "Follow Number + MW + Colour + 的 + Noun for the red sofa (张 for flat-topped sofa).",
          "Both television (电视) and air-conditioner (空调) are electrical appliances taking 台 (tái).",
        ],
        modelAnswer:
          "客厅里面有一张红色的沙发、一台电视和一台空调。(Kètīng lǐmiàn yǒu yì zhāng hóngsè de shāfā, yì tái diànshì hé yì tái kōngtiáo.)",
        markScheme: [
          {
            point: "Opens cleanly with living-room location + 有 (no leading 在)",
            keywords: ["客厅里面有", "客厅里有", "kètīng lǐmiàn yǒu", "kètīng lǐ yǒu"],
          },
          {
            point: "Describes red sofa with accurate word order and classifier (一张红色的沙发)",
            keywords: ["红色的沙发", "一张", "hóngsè de shāfā", "zhāng"],
          },
          {
            point: "Uses appliance classifier 台 for both TV and air-conditioner",
            keywords: ["一台电视", "一台空调", "tái diànshì", "tái kōngtiáo"],
          },
        ],
        commonError:
          "Adding a forbidden 在 at the start (*在客厅里有…*) or using generic 个 instead of 台 for electrical appliances.",
      },
      {
        id: "house-furniture-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "furniture-measure-words",
        marks: 3,
        question:
          "A classmate wants to use the Mandarin 'both ... and ...' pattern to describe a cosy bedroom as 'small and comfortable', and another room as 'messy and noisy'. Explain why only ONE pair fits that pattern, and write BOTH corrected descriptions in Simplified Chinese with tone-marked Pinyin.",
        hints: [
          "Check the tone-polarity rule for 又…又…: both adjectives must share the same positive or negative evaluation.",
          "For two negative traits (messy and noisy), 又…又… works naturally.",
          "For two contrasting traits (small yet comfortable), switch to 虽然…，但是….",
        ],
        modelAnswer:
          "The pattern 又…又… (yòu… yòu…) must link two adjectives with the same positive or negative tone. 'Messy and noisy' shares a negative tone so it works: 房间又乱又吵 (Fángjiān yòu luàn yòu chǎo). 'Small and comfortable' mixes a limiting trait with a positive trait, so switch to 虽然…，但是…: 我的卧室虽然很小，但是很舒服 (Wǒ de wòshì suīrán hěn xiǎo, dànshì hěn shūfu).",
        markScheme: [
          {
            point: "Explains that 又…又… requires two adjectives with matching positive/negative tone",
            keywords: ["same positive", "same tone", "又…又…", "yòu"],
          },
          {
            point: "Writes accurate two-negative description (又乱又吵 / 又小又乱)",
            keywords: ["又乱又吵", "又小又乱", "yòu luàn yòu chǎo", "yòu xiǎo yòu luàn"],
          },
          {
            point: "Rewrites the contrasting bedroom pair using 虽然…，但是…",
            keywords: ["虽然", "但是", "suīrán", "dànshì"],
          },
        ],
        commonError:
          "Writing *又小又舒服* instead of switching to *虽然很小，但是很舒服* when traits contrast.",
      },
      {
        id: "house-furniture-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        marks: 3,
        question:
          "Translate these THREE spatial phrases into Simplified Chinese with tone-marked Pinyin, placing every position word after its reference noun: (1) under the chair, (2) outside the window, (3) between the sofa and the bookshelf.",
        hints: [
          "Reference noun ALWAYS comes first in Mandarin: Noun + Position Word.",
          "For 'between A and B', use A 和 B 中间 with 中间 at the very end.",
        ],
        modelAnswer:
          "(1) 椅子下面 (yǐzi xiàmiàn); (2) 窗户外面 (chuānghu wàimiàn); (3) 沙发和书架中间 (shāfā hé shūjià zhōngjiān).",
        markScheme: [
          {
            point: "Translates 'under the chair' as 椅子下面",
            keywords: ["椅子下面", "椅子的下面", "yǐzi xiàmiàn"],
          },
          {
            point: "Translates 'outside the window' as 窗户外面",
            keywords: ["窗户外面", "窗户的外面", "chuānghu wàimiàn"],
          },
          {
            point: "Translates 'between the sofa and the bookshelf' as 沙发和书架中间",
            keywords: ["沙发和书架中间", "沙发和书架的中间", "shāfā hé shūjià zhōngjiān"],
          },
        ],
        commonError:
          "Copying English preposition word order (*下面椅子*, *外面窗户*, or *中间沙发和书架*).",
      },
      {
        id: "house-furniture-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "position-words-you-zai",
        marks: 3,
        question:
          "Write THREE separate Simplified Chinese sentences (with tone-marked Pinyin) locating specific bedroom items: (1) My schoolbag is under the desk. (2) The mirror is behind the door. (3) The desk lamp is to the left of the computer.",
        hints: [
          "All three sentences locate a known item → use Object + 在 + Reference Noun + Position Word.",
          "NEVER insert 是 before 在 — 在 already functions as 'is located at'.",
        ],
        modelAnswer:
          "(1) 我的书包在书桌下面。(Wǒ de shūbāo zài shūzhuō xiàmiàn.) (2) 镜子在门后面。(Jìngzi zài mén hòumiàn.) (3) 台灯在电脑的左边。(Táidēng zài diànnǎo de zuǒbiān.)",
        markScheme: [
          {
            point: "Locates schoolbag under desk accurately using 在",
            keywords: ["书包在书桌下面", "书包在书桌下", "shūbāo zài shūzhuō xiàmiàn"],
          },
          {
            point: "Locates mirror behind door accurately using 在",
            keywords: ["镜子在门后面", "镜子在门后", "jìngzi zài mén hòumiàn"],
          },
          {
            point: "Locates desk lamp to the left of computer accurately using 在",
            keywords: ["台灯在电脑的左边", "台灯在电脑左边", "táidēng zài diànnǎo de zuǒbiān", "táidēng zài diànnǎo zuǒbiān"],
          },
        ],
        commonError:
          "Writing *我的书包是在书桌下面* by inserting an English-influenced 是 before 在.",
      },
      {
        id: "house-furniture-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "position-words-you-zai",
        marks: 4,
        question:
          "Convert BOTH existence sentences below into natural location sentences (Simplified Chinese + tone-marked Pinyin), and identify the ONE fatal verb error learners often make in each pattern: (a) 墙上有一面镜子。 (b) 床和衣柜中间有一张白书桌。",
        hints: [
          "Drop the indefinite classifier (一面 / 一张) and flip to Object + 在 + Place.",
          "Keep the full Place phrase intact after 在 (墙上; 床和衣柜中间).",
          "Name the extra-在 trap for 有 sentences and the extra-是 trap for 在 sentences.",
        ],
        modelAnswer:
          "(a) 镜子在墙上。(Jìngzi zài qiáng shàng.) (b) 白书桌在床和衣柜中间。(Bái shūzhuō zài chuáng hé yīguì zhōngjiān.) In an existence sentence, never put 在 before the place (avoid *在墙上有…*); in a location sentence, never put 是 before 在 (avoid *镜子是在墙上*).",
        markScheme: [
          {
            point: "Converts (a) cleanly to 镜子在墙上",
            keywords: ["镜子在墙上", "镜子在墙上面", "jìngzi zài qiáng"],
          },
          {
            point: "Converts (b) cleanly to 白书桌在床和衣柜中间",
            keywords: ["书桌在床和衣柜中间", "书桌在床和衣柜的中间", "shūzhuō zài chuáng hé yīguì"],
          },
          {
            point: "Identifies the existence-sentence trap (never add 在 before the place)",
            keywords: ["never put 在", "no 在 before", "before the place", "leading 在"],
          },
          {
            point: "Identifies the location-sentence trap (never add 是 before 在)",
            keywords: ["never put 是", "no 是 before", "是 before 在", "before 在"],
          },
        ],
        commonError:
          "Keeping the indefinite classifier (*一面镜子在墙上*) or reversing subject and location (*墙在镜子上*) during conversion.",
      },
      {
        id: "house-furniture-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "furniture-measure-words",
        marks: 4,
        question:
          "Write a short room tour (3–4 sentences in Simplified Chinese with tone-marked Pinyin) describing a bright study room. Include: (1) a two-adjective room description, (2) a coloured desk with its exact classifier, (3) an electrical appliance and a lamp using existence grammar, and (4) where the bookshelf stands using location grammar.",
        hints: [
          "Open with 又…又… pairing two positive adjectives (e.g. 又安静又明亮).",
          "Use Number + 张 + Colour + 的 + 书桌, plus 一台电脑 and 一盏台灯.",
          "Finish with 书架在… + a position word such as 右边 or 旁边.",
        ],
        modelAnswer:
          "我家的书房又安静又明亮。窗户旁边有一张白色的书桌，书桌前面有一把椅子。书桌上面有一台电脑和一盏台灯。书架在书桌的右边，里面有很多中文书。(Wǒ jiā de shūfáng yòu ānjìng yòu míngliàng. Chuānghu pángbiān yǒu yì zhāng báisè de shūzhuō, shūzhuō qiánmiàn yǒu yì bǎ yǐzi. Shūzhuō shàngmiàn yǒu yì tái diànnǎo hé yì zhǎn táidēng. Shūjià zài shūzhuō de yòubiān, lǐmiàn yǒu hěn duō Zhōngwén shū.)",
        markScheme: [
          {
            point: "Describes study room with two matching positive adjectives using 又…又…",
            keywords: ["又安静又明亮", "又大又明亮", "又干净又明亮", "yòu ānjìng yòu míngliàng", "yòu dà yòu míngliàng"],
          },
          {
            point: "Includes coloured desk with exact classifier 张 and standard neutral order",
            keywords: ["一张白色的书桌", "一张蓝色的书桌", "一张黑色的书桌", "zhāng báisè de shūzhuō"],
          },
          {
            point: "Uses Place + 有 with exact appliance (台) and lamp (盏) classifiers",
            keywords: ["一台电脑", "一台空调", "一盏台灯", "tái diànnǎo", "zhǎn táidēng"],
          },
          {
            point: "Locates the bookshelf using Object + 在 + Place (书架在…)",
            keywords: ["书架在", "shūjià zài"],
          },
        ],
        commonError:
          "Putting the colour before the classifier (*白色的一张书桌*) or adding a forbidden 在 before 有 (*在书桌上面有一台电脑*).",
      },
      {
        id: "house-furniture-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "position-words-you-zai",
        marks: 4,
        question:
          "Read this English floorplan description and write a cohesive 4-sentence Mandarin version (Simplified Chinese + tone-marked Pinyin): A Singapore HDB flat on the 12th floor has a balcony outside the living room; inside the living room, a big sofa sits in the middle, a TV stands opposite the sofa, and two armchairs stand next to the balcony window.",
        hints: [
          "Use 住在 + 十二楼的一套组屋里 (ordinal 12th floor uses 二, never 两!).",
          "Place 阳台 at 客厅外面, 沙发 at 客厅中间, and 电视 at 沙发对面.",
          "Count two armchairs with 两把扶手椅 and place them at 阳台窗户旁边.",
        ],
        modelAnswer:
          "我家住在十二楼的一套组屋里。客厅外面有一个阳台。客厅中间有一张大沙发，电视在沙发对面。阳台窗户旁边有两把扶手椅。(Wǒ jiā zhù zài shí'èr lóu de yí tào zǔwū lǐ. Kètīng wàimiàn yǒu yí gè yángtái. Kètīng zhōngjiān yǒu yì zhāng dà shāfā, diànshì zài shāfā duìmiàn. Yángtái chuānghu pángbiān yǒu liǎng bǎ fúshǒuyǐ.)",
        markScheme: [
          {
            point: "States Singapore HDB flat (组屋) on the 12th floor (十二楼) with 住在",
            keywords: ["十二楼", "组屋", "住在", "shí'èr lóu", "zǔwū"],
          },
          {
            point: "Places balcony outside the living room (客厅外面 + 阳台)",
            keywords: ["客厅外面", "阳台", "kètīng wàimiàn", "yángtái"],
          },
          {
            point: "Locates sofa in the middle (中间) and TV opposite the sofa (对面)",
            keywords: ["中间", "对面", "沙发", "电视", "zhōngjiān", "duìmiàn"],
          },
          {
            point: "Places two armchairs next to the window using 两把扶手椅 and 旁边",
            keywords: ["两把扶手椅", "旁边", "liǎng bǎ fúshǒuyǐ", "pángbiān"],
          },
        ],
        commonError:
          "Writing *十两楼* instead of **十二楼** for the 12th floor, or *二把扶手椅* instead of **两把扶手椅**.",
      },
    ],
  },
  {
    id: "house-furniture-p4",
    title: "House, Rooms & Furniture — Written Paper 4 (Comparisons, Proofreading & IGCSE Writing)",
    questions: [
      {
        id: "house-furniture-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "ideal-home-writing",
        marks: 2,
        question:
          "Translate BOTH room comparisons into Simplified Chinese with tone-marked Pinyin: (1) The living room is much bigger than the kitchen. (2) The dining room is a little smaller than the study.",
        hints: [
          "Follow A + 比 + B + Adj + degree complement, and NEVER put 很 before the adjective!",
          "Use 得多 for 'much more' and 一点儿 for 'a little more'.",
        ],
        modelAnswer:
          "(1) 客厅比厨房大得多。(Kètīng bǐ chúfáng dà de duō.) (2) 饭厅比书房小一点儿。(Fàntīng bǐ shūfáng xiǎo yìdiǎnr.)",
        markScheme: [
          {
            point: "Translates (1) cleanly as 客厅比厨房大得多 (no 很)",
            keywords: ["客厅比厨房大得多", "kètīng bǐ chúfáng dà de duō"],
          },
          {
            point: "Translates (2) cleanly as 饭厅/餐厅比书房小一点儿 (no 很 or 有点儿)",
            keywords: ["饭厅比书房小一点儿", "餐厅比书房小一点儿", "fàntīng bǐ shūfáng xiǎo yìdiǎnr", "cāntīng bǐ shūfáng xiǎo yìdiǎnr"],
          },
        ],
        commonError:
          "Inserting 很 after 比 (*客厅比厨房很大*) or writing *小有点儿* instead of **小一点儿**.",
      },
      {
        id: "house-furniture-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "ideal-home-writing",
        marks: 2,
        question:
          "Explain the difference between the two Mandarin expressions for 'a little bit' used when complaining about a noisy room versus comparing two rooms' sizes, and write ONE accurate example sentence for each (Simplified Chinese + tone-marked Pinyin).",
        hints: [
          "Check which phrase goes BEFORE an undesired/negative adjective (吵, 小, 乱).",
          "Check which phrase goes AFTER an adjective inside a comparison.",
        ],
        modelAnswer:
          "Use 有点儿 (yǒudiǎnr) BEFORE an undesired or negative adjective for a mild complaint: 我的房间有点儿吵 (Wǒ de fángjiān yǒudiǎnr chǎo). Use 一点儿 (yìdiǎnr) AFTER an adjective inside a comparison: 客厅比卧室大一点儿 (Kètīng bǐ wòshì dà yìdiǎnr).",
        markScheme: [
          {
            point: "Uses 有点儿 correctly BEFORE a negative adjective (e.g. 有点儿吵 / 有点儿小)",
            keywords: ["有点儿吵", "有点儿小", "有点儿乱", "yǒudiǎnr chǎo", "yǒudiǎnr xiǎo"],
          },
          {
            point: "Uses 一点儿 correctly AFTER an adjective in a comparison (e.g. 大一点儿 / 小一点儿)",
            keywords: ["大一点儿", "小一点儿", "dà yìdiǎnr", "xiǎo yìdiǎnr"],
          },
        ],
        commonError:
          "Putting 有点儿 after the adjective (*房间吵有点儿*) or inside a 比 comparison (*比卧室有点儿大*).",
      },
      {
        id: "house-furniture-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        marks: 3,
        question:
          "Translate this negative comparison and justified dislike into Simplified Chinese with tone-marked Pinyin: 'My bedroom is not as spacious as the living room. I do not really like the kitchen because it is a bit small.'",
        hints: [
          "For 'not as … as', use A + 没有 + B + (那么) + Adj.",
          "Translate 'do not really like' with 不太喜欢 and 'a bit small' with 有点儿小.",
        ],
        modelAnswer:
          "我的卧室没有客厅那么宽敞。我不太喜欢厨房，因为厨房有点儿小。(Wǒ de wòshì méiyǒu kètīng nàme kuānchang. Wǒ bú tài xǐhuan chúfáng, yīnwèi chúfáng yǒudiǎnr xiǎo.)",
        markScheme: [
          {
            point: "Uses A 没有 B (那么) 宽敞 accurately for the negative comparison",
            keywords: ["没有客厅那么宽敞", "没有客厅宽敞", "méiyǒu kètīng nàme kuānchang", "méiyǒu kètīng kuānchang"],
          },
          {
            point: "Expresses mild dislike using 不太喜欢厨房",
            keywords: ["不太喜欢厨房", "bú tài xǐhuan chúfáng", "bù tài xǐhuan chúfáng"],
          },
          {
            point: "Justifies with 因为 and 有点儿小",
            keywords: ["因为", "有点儿小", "yīnwèi", "yǒudiǎnr xiǎo"],
          },
        ],
        commonError:
          "Writing *厨房一点儿小* instead of **厨房有点儿小**, or adding 很 after 那么 in the 没有 comparison.",
      },
      {
        id: "house-furniture-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "house-types-rooms",
        marks: 3,
        question:
          "A student from London moves to a two-storey home in Singapore and tells her Chinese friend: 'My bedroom is on the first floor (一楼)', meaning the upstairs level. Explain in English why this creates confusion, and write TWO unambiguous Mandarin sentences (with tone-marked Pinyin) stating that the living room is downstairs and her bedroom is upstairs on the second level.",
        hints: [
          "Compare British English 'first floor' against Chinese/Singapore lift numbering where 1F is street/ground level.",
          "Use 楼下 for downstairs and 楼上 + 二楼 for upstairs on the 2nd level (二, not 两!).",
        ],
        modelAnswer:
          "In China and Singapore, 一楼 (yī lóu) refers to the ground floor, whereas in British English 'first floor' means one storey above ground, so her friend will picture her bedroom downstairs on the ground floor. Clear Mandarin: 客厅在楼下。我的卧室在楼上的二楼。(Kètīng zài lóuxià. Wǒ de wòshì zài lóushàng de èr lóu.)",
        markScheme: [
          {
            point: "Explains that 一楼 refers to the ground floor in China/Singapore",
            keywords: ["ground floor", "ground level"],
          },
          {
            point: "States unambiguously that the living room is downstairs using 楼下",
            keywords: ["客厅在楼下", "楼下有客厅", "lóuxià"],
          },
          {
            point: "States unambiguously that the bedroom is upstairs on the second level using 楼上 and 二楼",
            keywords: ["楼上", "二楼", "lóushàng", "èr lóu"],
          },
        ],
        commonError:
          "Writing *两楼* instead of **二楼** for the 2nd floor, or failing to state that Chinese 一楼 equals the British ground floor.",
      },
      {
        id: "house-furniture-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        marks: 3,
        question:
          "Translate these THREE pre-noun modifier phrases into natural Simplified Chinese with tone-marked Pinyin, placing every modifier BEFORE its head noun: (1) a seaside villa, (2) an apartment with a big balcony, (3) a quiet two-storey house.",
        hints: [
          "In Mandarin, relative clauses ('that has a big balcony') and descriptive modifiers ALWAYS sit before the noun with 的.",
          "Match each residential noun to its exact classifier: 栋 for villas/houses, 套 for apartments, and 两层 for two storeys.",
        ],
        modelAnswer:
          "(1) 一栋靠海的别墅 (yí dòng kào hǎi de biéshù); (2) 一套有大阳台的公寓 (yí tào yǒu dà yángtái de gōngyù); (3) 一栋安静的两层房子 (yí dòng ānjìng de liǎng céng fángzi).",
        markScheme: [
          {
            point: "Translates 'a seaside villa' with 靠海的/海边的 before 别墅 and 栋",
            keywords: ["靠海的别墅", "海边的别墅", "kào hǎi de biéshù", "hǎibiān de biéshù"],
          },
          {
            point: "Translates 'an apartment with a big balcony' with 有大阳台的 before 公寓 and 套",
            keywords: ["有大阳台的公寓", "有一个大阳台的公寓", "yǒu dà yángtái de gōngyù"],
          },
          {
            point: "Translates 'a quiet two-storey house' with 安静 and 两层 before 房子",
            keywords: ["安静的两层房子", "两层的安静房子", "两层安静的房子", "ānjìng de liǎng céng fángzi"],
          },
        ],
        commonError:
          "Copying English order by placing 'with a big balcony' after 公寓 (*一套公寓有大阳台*) or using 栋 for an apartment.",
      },
      {
        id: "house-furniture-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        marks: 3,
        question:
          "Write 2–3 sentences in Simplified Chinese (with tone-marked Pinyin) naming your favourite room at home, linking TWO consistent positive qualities, and explaining what you often do there alone or with family.",
        hints: [
          "Open with 我最喜欢 + Room，因为….",
          "Use 又…又… to link two positive adjectives (e.g. 又宽敞又舒服 or 又安静又明亮).",
          "Upgrade your opinion by naming an activity you do there (看电视, 聊天儿, 做作业, 看书).",
        ],
        modelAnswer:
          "我最喜欢客厅，因为它又宽敞又舒服。每天晚上我常常在那里跟家人一起看电视、聊天儿，非常开心。(Wǒ zuì xǐhuan kètīng, yīnwèi tā yòu kuānchang yòu shūfu. Měitiān wǎnshang wǒ chángcháng zài nàlǐ gēn jiārén yìqǐ kàn diànshì, liáotiānr, fēicháng kāixīn.)",
        markScheme: [
          {
            point: "Clearly states favourite room with 最喜欢",
            keywords: ["最喜欢", "zuì xǐhuan"],
          },
          {
            point: "Gives reason with 因为 and two consistent positive adjectives via 又…又…",
            keywords: ["因为", "又宽敞又舒服", "又安静又舒服", "又大又明亮", "yīnwèi"],
          },
          {
            point: "Describes a specific activity done in that room",
            keywords: ["看电视", "聊天儿", "做作业", "看书", "kàn diànshì", "zuò zuòyè", "kànshū"],
          },
        ],
        commonError:
          "Giving only a bare one-word reason (*因为很大*) instead of combining paired adjectives with a specific activity.",
      },
      {
        id: "house-furniture-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "ideal-home-writing",
        marks: 4,
        question:
          "Read this Mandarin passage and answer ALL FOUR questions in English: '我们一家四口住在八楼的一套公寓里。虽然没有花园，但是有一个很大的阳台。我的卧室比弟弟的整齐得多，不过弟弟的卧室比我的明亮一点儿。将来爸爸希望买一栋有游泳池的别墅。' (1) What type of home and floor does the family live on? (2) What outdoor space do they lack, and what do they have instead? (3) Compare the speaker's bedroom with the younger brother's bedroom on BOTH tidiness and brightness. (4) What does Dad hope to buy in the future?",
        hints: [
          "Decode 八楼 (8th floor), 公寓 (apartment/condo), 没有花园 (no garden), and 阳台 (balcony).",
          "Watch BOTH degree complements carefully: 整齐得多 (much tidier) vs 明亮一点儿 (slightly/a little brighter), and track who is A and who is B!",
          "Read the final sentence starting with 将来 (in the future) for Dad's wish.",
        ],
        modelAnswer:
          "(1) They live in an apartment/condo on the 8th floor. (2) They do not have a garden, but they have a very big balcony instead. (3) The speaker's bedroom is much tidier than the younger brother's, whereas the younger brother's bedroom is slightly brighter than the speaker's. (4) In the future Dad hopes to buy a villa with a swimming pool.",
        markScheme: [
          {
            point: "Identifies an apartment/condo on the 8th floor",
            keywords: ["8th floor", "eighth floor", "apartment", "condo"],
          },
          {
            point: "Identifies no garden, but a very big balcony instead",
            keywords: ["garden", "balcony"],
          },
          {
            point: "Accurately distinguishes much tidier (speaker) vs slightly/a little brighter (younger brother)",
            keywords: ["much tidier", "slightly brighter", "little brighter"],
          },
          {
            point: "Identifies a villa with a swimming pool for Dad's future wish",
            keywords: ["villa", "swimming pool"],
          },
        ],
        commonError:
          "Reversing whose bedroom is brighter or missing the degree difference between 得多 ('much') and 一点儿 ('a little').",
      },
      {
        id: "house-furniture-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "furniture-measure-words",
        marks: 4,
        question:
          "Proofread and rewrite ALL FOUR flawed sentences below in accurate Simplified Chinese (with tone-marked Pinyin), fixing every single error: (1) 我家住一套组屋在十五楼。 (2) 客厅里有二张沙发、一把空调和两张椅子。 (3) 书架是在床的旁边，电脑在上面书桌。 (4) 姐姐的卧室比我的很整齐，而且房间又小又舒服。",
        hints: [
          "Sentence 1: add 在 after 住 and place big-to-small location cleanly (十五楼的一套组屋里).",
          "Sentence 2: fix 二→两, 空调→台, and 椅子→把.",
          "Sentence 3 & 4: delete 是 before 在, fix 上面书桌→书桌上面, remove 很 after 比, and replace the polarity clash 又小又舒服 with 虽然…但是….",
        ],
        modelAnswer:
          "(1) 我家住在十五楼的一套组屋里。(Wǒ jiā zhù zài shíwǔ lóu de yí tào zǔwū lǐ.) (2) 客厅里有两张沙发、一台空调和两把椅子。(Kètīng lǐ yǒu liǎng zhāng shāfā, yì tái kōngtiáo hé liǎng bǎ yǐzi.) (3) 书架在床的旁边，电脑在书桌上面。(Shūjià zài chuáng de pángbiān, diànnǎo zài shūzhuō shàngmiàn.) (4) 姐姐的卧室比我的整齐得多，而且虽然房间很小，但是很舒服。(Jiějie de wòshì bǐ wǒ de zhěngqí de duō, érqiě suīrán fángjiān hěn xiǎo, dànshì hěn shūfu.)",
        markScheme: [
          {
            point: "Fixes (1) using 住在 and natural location order (住在十五楼的一套组屋里)",
            keywords: ["住在十五楼", "zhù zài shíwǔ lóu", "zhù zài"],
          },
          {
            point: "Fixes (2) with 两张沙发, 一台空调, and 两把椅子",
            keywords: ["两张沙发", "一台空调", "两把椅子", "liǎng zhāng shāfā", "yì tái kōngtiáo", "liǎng bǎ yǐzi"],
          },
          {
            point: "Fixes (3) by dropping 是 before 在 and writing 书桌上面",
            keywords: ["书架在床", "书桌上面", "shūjià zài chuáng", "shūzhuō shàngmiàn"],
          },
          {
            point: "Fixes (4) by replacing 很整齐 after 比 and rewriting 又小又舒服 with 虽然…但是…",
            keywords: ["整齐得多", "整齐一点儿", "虽然", "但是", "zhěngqí de duō", "suīrán"],
          },
        ],
        commonError:
          "Fixing the classifiers in (2) while overlooking 二→两, or deleting 很 in (4) while leaving the polarity clash *又小又舒服* unfixed.",
      },
      {
        id: "house-furniture-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        marks: 4,
        question:
          "Write an IGCSE-style paragraph (75–95 characters in Simplified Chinese + tone-marked Pinyin) comparing your family's current high-rise flat with your grandparents' detached house. Include: (1) both home types with accurate classifiers, (2) a comparison of living spaces using a degree complement, (3) a negative comparison meaning 'not as ... as', and (4) which home you prefer with a clear reason.",
        hints: [
          "Pair 一套公寓/组屋 with 一栋两层的别墅.",
          "Use A 比 B + Adj + 得多/一点儿 (NO 很!) for the positive comparison, and A 没有 B 那么 + Adj for the negative comparison.",
          "Close with 我最喜欢…，因为… plus 又…又… and an activity.",
        ],
        modelAnswer:
          "我家住在新加坡十楼的一套公寓里，爷爷奶奶住在一栋两层的别墅里。爷爷奶奶家的客厅比我家的宽敞得多，而且外面有一个大花园。虽然我们的公寓没有别墅那么大，但是非常现代和方便。我最喜欢爷爷奶奶的别墅，因为那里又安静又舒服，周末我可以在花园里看书。(Wǒ jiā zhù zài Xīnjiāpō shí lóu de yí tào gōngyù lǐ, yéye nǎinai zhù zài yí dòng liǎng céng de biéshù lǐ. Yéye nǎinai jiā de kètīng bǐ wǒ jiā de kuānchang de duō, érqiě wàimiàn yǒu yí gè dà huāyuán. Suīrán wǒmen de gōngyù méiyǒu biéshù nàme dà, dànshì fēicháng xiàndài hé fāngbiàn. Wǒ zuì xǐhuan yéye nǎinai de biéshù, yīnwèi nàlǐ yòu ānjìng yòu shūfu, zhōumò wǒ kěyǐ zài huāyuán lǐ kànshū.)",
        markScheme: [
          {
            point: "Names both residences with exact classifiers (一套公寓/组屋 and 一栋别墅)",
            keywords: ["一套公寓", "一套组屋", "一栋别墅", "yí tào gōngyù", "yí dòng biéshù"],
          },
          {
            point: "Uses an accurate 比 comparison with 得多 or 一点儿 (no 很)",
            keywords: ["宽敞得多", "大得多", "安静得多", "大一点儿", "kuānchang de duō", "dà de duō"],
          },
          {
            point: "Uses an accurate 没有…那么… negative comparison",
            keywords: ["没有别墅那么大", "没有公寓那么", "没有那么大", "méiyǒu biéshù nàme"],
          },
          {
            point: "Expresses preference with 最喜欢 and a clear 因为 justification",
            keywords: ["最喜欢", "因为", "zuì xǐhuan", "yīnwèi"],
          },
        ],
        commonError:
          "Inserting 很 before the adjective after 比 (*客厅比我家的很宽敞*) or mixing up 套 (flat) and 栋 (villa).",
      },
      {
        id: "house-furniture-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "ideal-home-writing",
        marks: 5,
        question:
          "Write a complete 90–110 character IGCSE 0547 blog post (Simplified Chinese + tone-marked Pinyin) titled 'My Current Bedroom and My Dream Home'. Cover ALL FIVE bullet points: (1) where you live and how many rooms your home has, (2) two bedroom furniture items with accurate classifiers and positions, (3) one comparison between your bedroom and another room, (4) why you like or dislike your current room using a paired connective, and (5) your future dream residence with at least two desired features.",
        hints: [
          "Follow the 4-pillar IGCSE blueprint: 房子和房间 → 家具和方位 → 比较房间 → 看法和将来.",
          "Double-check every grammar hotspot: 住在, 两 before classifiers, no leading 在 before 有, no 是 before 在, and no 很 after 比.",
          "Include a paired connective (虽然…但是… or 因为…所以…) and end with 将来我想住在… + 希望有….",
        ],
        modelAnswer:
          "我家住在新加坡九楼的一套公寓里，有一间客厅、一间厨房、两间卫生间和三间卧室。我的卧室窗户旁边有一张白色的书桌，书桌上面有一台电脑和一盏台灯，衣柜在床的右边。我的卧室虽然没有客厅那么宽敞，但是比弟弟的明亮得多。因为这里又安静又整齐，所以我最喜欢在卧室里安心做作业。将来我想住在一栋靠海的两层别墅里，希望有一个大花园和一个游泳池。(Wǒ jiā zhù zài Xīnjiāpō jiǔ lóu de yí tào gōngyù lǐ, yǒu yì jiān kètīng, yì jiān chúfáng, liǎng jiān wèishēngjiān hé sān jiān wòshì. Wǒ de wòshì chuānghu pángbiān yǒu yì zhāng báisè de shūzhuō, shūzhuō shàngmiàn yǒu yì tái diànnǎo hé yì zhǎn táidēng, yīguì zài chuáng de yòubiān. Wǒ de wòshì suīrán méiyǒu kètīng nàme kuānchang, dànshì bǐ dìdi de míngliàng de duō. Yīnwèi zhèlǐ yòu ānjìng yòu zhěngqí, suǒyǐ wǒ zuì xǐhuan zài wòshì lǐ ānxīn zuò zuòyè. Jiānglái wǒ xiǎng zhù zài yí dòng kào hǎi de liǎng céng biéshù lǐ, xīwàng yǒu yí gè dà huāyuán hé yí gè yóuyǒngchí.)",
        markScheme: [
          {
            point: "States home type/location using 住在 and counts rooms with 间",
            keywords: ["住在", "套公寓", "栋别墅", "间卧室", "zhù zài", "jiān wòshì"],
          },
          {
            point: "Describes bedroom furniture using exact classifiers (张/把/台/盏) and post-noun position words",
            keywords: ["一张", "一台", "一盏", "旁边", "上面", "右边", "shūzhuō", "pángbiān"],
          },
          {
            point: "Compares two rooms accurately using 比 (+ 得多/一点儿) or 没有…那么…",
            keywords: ["明亮得多", "大得多", "没有客厅那么", "míngliàng de duō", "dà de duō"],
          },
          {
            point: "Justifies opinion clearly using paired connectives (因为…所以… or 虽然…但是…)",
            keywords: ["因为", "所以", "虽然", "但是", "yīnwèi", "suǒyǐ"],
          },
          {
            point: "Describes a future dream residence with 将来 / 希望 and two features",
            keywords: ["将来", "希望", "花园", "游泳池", "jiānglái", "yóuyǒngchí"],
          },
        ],
        commonError:
          "Forgetting the future time frame (将来我想住…) or inserting 在 before a location in a 有 existence sentence (*在窗户旁边有一张书桌*).",
      },
    ],
  },
];

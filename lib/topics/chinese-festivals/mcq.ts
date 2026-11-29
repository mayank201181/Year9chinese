import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  {
    id: "chinese-festivals-m1",
    title: "MCQ Paper 1 — Spring Festival & Mid-Autumn Core",
    questions: [
      {
        id: "chinese-festivals-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spring-festival",
        question: "On which lunar calendar date does Spring Festival (`春节` Chūnjié) begin?",
        options: [
          "农历正月初一 (Nónglì Zhēngyuè chūyī)",
          "农历正月十五 (Nónglì Zhēngyuè shíwǔ)",
          "农历五月初五 (Nónglì Wǔyuè chūwǔ)",
          "农历八月十五 (Nónglì Bāyuè shíwǔ)",
        ],
        answerIndex: 0,
        explanation:
          "`春节` begins on `农历正月初一` (the 1st day of the 1st lunar month). `正月十五` is Lantern Festival, `五月初五` is Dragon Boat Festival, and `八月十五` is Mid-Autumn Festival.",
        hints: [
          "Spring Festival marks the very first day of the lunar new year.",
          "The first lunar month is specially named 正月 (Zhēngyuè) and day 1 takes 初 (chū).",
        ],
      },
      {
        id: "chinese-festivals-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spring-festival",
        question: "What does `除夕` (chúxī) mean in English?",
        options: [
          "Lantern Festival evening",
          "Chinese New Year's Eve",
          "Mid-Autumn full moon night",
          "Dragon Boat Festival morning",
        ],
        answerIndex: 1,
        explanation:
          "`除夕` (chúxī) is Chinese New Year's Eve — the night before `正月初一` when families gather to eat `年夜饭` (niányèfàn).",
        hints: [
          "This evening comes immediately before 农历正月初一.",
          "Families stay up late (守岁 shǒusuì) and share 年夜饭 on this night.",
        ],
      },
      {
        id: "chinese-festivals-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spring-festival",
        question: "Choose the exact verb–object phrase for 'to paste Spring Festival couplets'.",
        options: [
          "放春联 (fàng chūnlián)",
          "划春联 (huá chūnlián)",
          "贴春联 (tiē chūnlián)",
          "猜春联 (cāi chūnlián)",
        ],
        answerIndex: 2,
        explanation:
          "`贴春联` (tiē chūnlián) uses `贴` (to paste/stick). `放` is for fireworks (`放烟花`), `划` is for rowing boats (`划龙舟`), and `猜` is for guessing riddles (`猜灯谜`).",
        hints: [
          "Spring Festival couplets are stuck onto the sides of doorways.",
          "Look for the Mandarin verb meaning 'to stick or paste' (tiē).",
        ],
      },
      {
        id: "chinese-festivals-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "Why do many Chinese families leave a little fish (`鱼` yú) uneaten at `年夜饭`?",
        options: [
          "Fish symbolises longevity and strong health",
          "Fish is too salty to finish in one meal",
          "Fish reminds people of the poet 屈原 (Qū Yuán)",
          "Fish sounds like 余 (yú), meaning surplus",
        ],
        answerIndex: 3,
        explanation:
          "`鱼` (yú, fish) is a homophone of `余` (yú, surplus), giving the auspicious blessing `年年有余` (niánnián yǒuyú — abundance every year). `屈原` belongs to Dragon Boat Festival.",
        hints: [
          "Think about Mandarin homophones (谐音 xiéyīn).",
          "Recall the 4-character New Year blessing 年年有余 (niánnián yǒuyú).",
        ],
      },
      {
        id: "chinese-festivals-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "Which sentence correctly describes how red packets (`红包`) are exchanged at `春节`?",
        options: [
          "爷爷奶奶给孩子们发红包。(Elders give children red packets.)",
          "小学生给爷爷奶奶发红包。(Pupils give elders red packets.)",
          "大家在端午节互相发红包。(Everyone gives red packets at Dragon Boat.)",
          "人们把红包贴在大门两边。(People paste red packets on doors.)",
        ],
        answerIndex: 0,
        explanation:
          "At `春节`, elders and married adults give `红包` (or `压岁钱`) to children: `爷爷奶奶给孩子们发红包`. Doorways are decorated with `春联`, not `红包`.",
        hints: [
          "Who traditionally gives 红包 (hóngbāo / 压岁钱) to whom?",
          "Check both the giver/receiver relationship and the correct festival.",
        ],
      },
      {
        id: "chinese-festivals-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spring-festival",
        question: "What does the popular Chinese New Year greeting `恭喜发财` (Gōngxǐ fācái) wish someone?",
        options: [
          "Good luck in school exams",
          "A safe and pleasant journey",
          "Wishing you wealth and prosperity",
          "A peaceful Mid-Autumn reunion",
        ],
        answerIndex: 2,
        explanation:
          "`恭喜发财` (Gōngxǐ fācái) literally means 'congratulations and wishing you wealth and prosperity'. It is one of the most common `春节` greetings in Singapore and China.",
        hints: [
          "恭喜 means congratulations; 发财 relates to prosperity/fortune.",
          "People often say it right after 新年快乐 when visiting relatives.",
        ],
      },
      {
        id: "chinese-festivals-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "Why is hanging the character `福` (fú) upside down (`倒` dào) considered auspicious?",
        options: [
          "Because 倒 (dào) sounds like 跑 (pǎo), chasing winter away",
          "Because 倒 (dào) sounds like 到 (dào), meaning luck arrives",
          "Because 倒 (dào) sounds like 高 (gāo), meaning rising higher",
          "Because 倒 (dào) sounds like 圆 (yuán), meaning family unity",
        ],
        answerIndex: 1,
        explanation:
          "`福倒了` (fú dào le — good fortune is upside down) sounds identical to `福到了` (fú dào le — good fortune has arrived!), because `倒` and `到` share the exact pronunciation `dào`.",
        hints: [
          "Check the Pinyin and tone of 倒 (dào, upside down).",
          "Which common verb also has the exact pronunciation dào?",
        ],
      },
      {
        id: "chinese-festivals-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "Which traditional Spring Festival food puns with 'rising higher every year' (`年年高升`)?",
        options: [
          "月饼 (yuèbǐng)",
          "粽子 (zòngzi)",
          "汤圆 (tāngyuán)",
          "年糕 (niángāo)",
        ],
        answerIndex: 3,
        explanation:
          "`年糕` (niángāo — sticky rice cake) contains `糕` (gāo), a homophone of `高` (gāo — high/tall), symbolising `年年高升` (improving every year). `月饼`, `粽子` and `汤圆` belong to other festivals.",
        hints: [
          "Look for the food whose second syllable sounds like 高 (gāo, high).",
          "Eliminate foods eaten at Mid-Autumn, Dragon Boat, and Lantern Festival.",
        ],
      },
      {
        id: "chinese-festivals-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mid-autumn-festival",
        question: "Which lunar calendar date is correctly written for Mid-Autumn Festival (`中秋节`)?",
        options: [
          "农历八月初十五 (Bāyuè chūshíwǔ)",
          "农历八月初五 (Bāyuè chūwǔ)",
          "农历八月十五 (Bāyuè shíwǔ)",
          "农历正月十五 (Zhēngyuè shíwǔ)",
        ],
        answerIndex: 2,
        explanation:
          "`中秋节` is on `农历八月十五` (the 15th day of the 8th lunar month). Never put `初` before days 11–30 (`*八月初十五*` is wrong), and `正月十五` is Lantern Festival.",
        hints: [
          "Mid-Autumn falls in the 8th lunar month on the night of the full moon (day 15).",
          "Remember the rule for 初 (chū): only days 1–10 use 初!",
        ],
      },
      {
        id: "chinese-festivals-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mid-autumn-festival",
        question: "What does the high-band Mid-Autumn verb `赏月` (shǎngyuè) mean?",
        options: [
          "To admire the full moon",
          "To bake sweet mooncakes",
          "To light paper lanterns",
          "To tell the Chang'e story",
        ],
        answerIndex: 0,
        explanation:
          "`赏月` (shǎngyuè) means 'to admire / appreciate the full moon', combining `赏` (appreciate) and `月` (moon). It is much more idiomatic than `看月亮`.",
        hints: [
          "Notice the character 月 (yuè — moon) inside 赏月.",
          "赏 (shǎng) means to appreciate or admire scenery.",
        ],
      },
      {
        id: "chinese-festivals-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question: "Choose the most accurate verb–object phrase for children walking in a park carrying lanterns.",
        options: [
          "放灯笼 (fàng dēnglóng)",
          "贴灯笼 (tiē dēnglóng)",
          "划灯笼 (huá dēnglóng)",
          "提灯笼 (tí dēnglóng)",
        ],
        answerIndex: 3,
        explanation:
          "`提灯笼` (tí dēnglóng) uses `提` (to carry something hanging from your hand/stick). `放` is for fireworks, `贴` is for couplets, and `划` is for dragon boats.",
        hints: [
          "Think about how a child holds a lantern by its stick or handle.",
          "The verb 提 (tí) has the hand radical 扌 and means 'to carry by a handle'.",
        ],
      },
      {
        id: "chinese-festivals-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question: "In the Mid-Autumn legend, who is `嫦娥` (Cháng'é)?",
        options: [
          "The patriotic poet remembered by dragon boat races",
          "The woman who flew to the moon after drinking an elixir",
          "The fierce monster frightened away by red couplets",
          "The scholar who invented the first lantern riddles",
        ],
        answerIndex: 1,
        explanation:
          "`嫦娥` (Cháng'é), wife of the archer `后羿` (Hòu Yì), drank the elixir of immortality to keep it safe and floated up to the moon, inspiring the legend `嫦娥奔月`. `屈原` is the poet of Dragon Boat Festival.",
        hints: [
          "Recall the four-character title 嫦娥奔月 (Cháng'é bēn yuè).",
          "Who lives on the moon with the Jade Rabbit (玉兔 Yùtù)?",
        ],
      },
      {
        id: "chinese-festivals-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question: "Why do both the full moon and round mooncakes (`月饼`) symbolise `团圆` (tuányuán)?",
        options: [
          "Their round shape (圆 yuán) stands for a whole, united family",
          "Their golden colour stands for wealth and good exam grades",
          "Their sweet taste stands for defeating the monster 年 (Nián)",
          "Their small size stands for travelling safely across rivers",
        ],
        answerIndex: 0,
        explanation:
          "The character `圆` (yuán, round/complete) appears inside `团圆` (tuányuán, family reunion), so the round moon (`又大又圆`) and round `月饼` symbolise a whole, united family.",
        hints: [
          "Look at the second character of 团圆 (tuányuán).",
          "What physical shape do the Mid-Autumn moon and traditional mooncakes share?",
        ],
      },
      {
        id: "chinese-festivals-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spring-festival",
        question: "Read the sentence: `虽然除夕晚上很晚了，但是我们一家人还是守岁到十二点。` What did the family do?",
        options: [
          "They swept the house carefully before midnight",
          "They went to sleep early because they were tired",
          "They stayed awake until midnight to welcome the New Year",
          "They walked to Chinatown to solve lantern riddles",
        ],
        answerIndex: 2,
        explanation:
          "`守岁` (shǒusuì) means staying up late on `除夕` (New Year's Eve) to see out the old year and welcome the new one at midnight (`到十二点`).",
        hints: [
          "Look at the concession structure 虽然…但是… ('Although it was very late, our family still…').",
          "守 (shǒu) means to keep watch and 岁 (suì) means year — staying up until 12 o'clock.",
        ],
      },
      {
        id: "chinese-festivals-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mid-autumn-festival",
        question: "Which sentence best describes a Mid-Autumn evening in natural, high-band Mandarin?",
        options: [
          "八月十五晚上，我们一家人划龙舟，还吃了饺子。",
          "正月初一晚上，我们全家人赏月，还吃了月饼。",
          "八月十五晚上，月亮又大又圆，我们一边吃粽子一边看烟花。",
          "八月十五晚上，月亮又大又圆，我们一边赏月一边吃月饼。",
        ],
        answerIndex: 3,
        explanation:
          "Only `八月十五晚上，月亮又大又圆，我们一边赏月一边吃月饼` matches the Mid-Autumn date (`八月十五`), description (`又大又圆`), and authentic customs (`赏月` and `吃月饼`).",
        hints: [
          "Check all three details: lunar date, moon description, and festival customs/food.",
          "Eliminate any option mentioning 正月初一, 划龙舟, 饺子, or 粽子.",
        ],
      },
      {
        id: "chinese-festivals-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spring-festival",
        question: "Why are dumplings (`饺子` jiǎozi) traditionally eaten during Spring Festival in northern China?",
        options: [
          "Their triangular bamboo wrapping honours the poet 屈原 (Qū Yuán)",
          "Their crescent shape resembles ancient gold ingots (元宝) for wealth",
          "Their sweet glutinous texture puns with rising higher every year",
          "Their bright red filling scares away the legendary monster 年 (Nián)",
        ],
        answerIndex: 1,
        explanation:
          "In northern China, families wrap `饺子` (jiǎozi) on `除夕` because their crescent shape resembles ancient Chinese gold ingots (`元宝` yuánbǎo), symbolising wealth and prosperity. A common trap is confusing `饺子` with `年糕` (rising higher) or bamboo-wrapped `粽子` (`端午节`).",
        hints: [
          "Think about the visual shape of a folded northern dumpling rather than a sound-alike pun.",
          "Compare the crescent shape to ancient Chinese gold currency (元宝 yuánbǎo).",
        ],
      },
      {
        id: "chinese-festivals-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "According to traditional Spring Festival folklore, what TWO things frightened away the legendary beast `年` (Nián)?",
        options: [
          "Loud noises from firecrackers and the bright colour red (红色)",
          "Sweet lotus-paste mooncakes and fragrant Chinese green tea",
          "Drums beating on dragon boats and triangular rice dumplings",
          "Glowing paper lanterns and riddles hung along Chinatown streets",
        ],
        answerIndex: 0,
        explanation:
          "Folklore says the legendary beast `年` (Nián) feared loud noises (`放鞭炮` / `放烟花`) and the colour red (`红色`), which explains why Spring Festival features red couplets, red packets, and fireworks. Students often mix this legend with Mid-Autumn mooncakes or Dragon Boat drums.",
        hints: [
          "Link this legend to two famous sensory traditions of Spring Festival: colour and sound.",
          "Think about why families wear red, paste red couplets, and set off 鞭炮.",
        ],
      },
      {
        id: "chinese-festivals-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question: "In the Mid-Autumn legend `嫦娥奔月`, what heroic deed did the archer `后羿` (Hòu Yì) accomplish before receiving the elixir?",
        options: [
          "He built the fastest dragon boat to rescue a drowning poet",
          "He drove the fierce monster 年 out of the village with fire",
          "He composed the very first lantern riddles for the emperor",
          "He shot down nine of the ten scorching suns to save humanity",
        ],
        answerIndex: 3,
        explanation:
          "In the legend (`后羿射日`), ten suns scorched the earth until the brave archer `后羿` (Hòu Yì) shot down nine of them to save humanity and was rewarded with the elixir of immortality. Do not confuse `后羿` with `屈原` (`端午节`) or the monster `年` (`春节`).",
        hints: [
          "Remember that 后羿 (Hòu Yì) was famous for his skill with a bow and arrow.",
          "Recall the four-character phrase 后羿射日 (shooting down the suns).",
        ],
      },
      {
        id: "chinese-festivals-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question: "In the `嫦娥奔月` legend, which mythical companion lives alongside `嫦娥` in the Moon Palace?",
        options: [
          "The golden dancing lion (金狮 jīnshī)",
          "The Jade Rabbit (玉兔 Yùtù)",
          "The river dragon (龙王 Lóngwáng)",
          "The winter monster (年兽 Niánshòu)",
        ],
        answerIndex: 1,
        explanation:
          "When `嫦娥` (Cháng'é) floated up to the Moon Palace, she was accompanied by the Jade Rabbit (`玉兔` Yùtù), which is why rabbit lanterns are popular at Mid-Autumn. Lions, dragons, and `年` belong to Spring Festival and Dragon Boat Festival.",
        hints: [
          "Think of the small white animal often featured on Mid-Autumn lantern displays in Singapore.",
          "Its Mandarin name combines 玉 (yù — jade) + 兔 (tù — rabbit).",
        ],
      },
      {
        id: "chinese-festivals-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spring-festival",
        question: "A Year 9 student translates literally from English: `*春节时我们做烟花，也玩舞狮*`. Which revision uses authentic Mandarin festival verbs?",
        options: [
          "春节时我们贴烟花，也划舞狮。",
          "春节时我们提烟花，也猜舞狮。",
          "春节时我们放烟花，也看舞狮。",
          "春节时我们发烟花，也赏舞狮。",
        ],
        answerIndex: 2,
        explanation:
          "Setting off fireworks always takes `放` (`放烟花` fàng yānhuā), and watching a lion dance takes `看舞狮` (or performing it uses `舞龙舞狮`). Literal calques like `*做烟花*` / `*玩舞狮*` or mismatched verbs like `贴` (paste couplets) and `划` (row boats) lose lexical accuracy marks.",
        hints: [
          "Check the exact verb–object pair for fireworks: which verb means 'to set off / release'?",
          "Eliminate verbs tied to couplets (贴), lanterns (提), dragon boats (划), or red packets (发).",
        ],
      },
    ],
  },
  {
    id: "chinese-festivals-m2",
    title: "MCQ Paper 2 — Dragon Boat, Lantern Festival & Singapore",
    questions: [
      {
        id: "chinese-festivals-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dragon-boat-lantern",
        question: "When is Dragon Boat Festival (`端午节` Duānwǔjié) celebrated on the lunar calendar?",
        options: [
          "农历正月初一 (1st month, 1st day)",
          "农历五月初五 (5th month, 5th day)",
          "农历正月十五 (1st month, 15th day)",
          "农历八月十五 (8th month, 15th day)",
        ],
        answerIndex: 1,
        explanation:
          "`端午节` falls on `农历五月初五` (the 5th day of the 5th lunar month) — easy to remember as 'double five'.",
        hints: [
          "Dragon Boat Festival is also known as the 'Double Fifth' festival.",
          "Because day 5 is between 1 and 10, it takes 初: 初五.",
        ],
      },
      {
        id: "chinese-festivals-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dragon-boat-lantern",
        question: "Which two customs belong specifically to Dragon Boat Festival (`端午节`)?",
        options: [
          "贴春联和发红包 (couplets & red packets)",
          "赏月和吃月饼 (moon viewing & mooncakes)",
          "猜灯谜和吃汤圆 (riddles & rice balls)",
          "划龙舟和吃粽子 (dragon boats & zongzi)",
        ],
        answerIndex: 3,
        explanation:
          "At `端午节`, people `划龙舟` (row dragon boats) and `吃粽子` (eat bamboo-leaf sticky rice dumplings). The other three pairs belong to `春节`, `中秋节`, and `元宵节`.",
        hints: [
          "Look for the characters 龙舟 (dragon boat) and 粽子 (sticky rice dumplings).",
          "Eliminate customs tied to New Year, Mid-Autumn, or Lantern Festival.",
        ],
      },
      {
        id: "chinese-festivals-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question: "Which character is the CORRECT verb meaning 'to row / paddle' in `___龙舟`?",
        options: [
          "划 (huá)",
          "画 (huà)",
          "花 (huā)",
          "话 (huà)",
        ],
        answerIndex: 0,
        explanation:
          "`划龙舟` (huá lóngzhōu) uses `划` (huá, rising 2nd tone, with radical `刂` like an oar slicing water). `画` means 'to draw', `花` means 'flower/spend', and `话` means 'speech'.",
        hints: [
          "Be careful not to confuse huá (row) with huà (draw a picture)!",
          "Picture the right-hand blade radical 刂 as a paddle cutting through water.",
        ],
      },
      {
        id: "chinese-festivals-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question: "Whom do Chinese people commemorate (`纪念` jìniàn) on Dragon Boat Festival?",
        options: [
          "The legendary archer 后羿 (Hòu Yì)",
          "The Moon Goddess 嫦娥 (Cháng'é)",
          "The patriotic poet 屈原 (Qū Yuán)",
          "The New Year monster 年 (Nián)",
        ],
        answerIndex: 2,
        explanation:
          "`端午节` commemorates the ancient patriotic poet `屈原` (Qū Yuán): villagers rowed boats (`划龙舟`) to look for him and tossed rice dumplings (`粽子`) into the river to protect his body from fish.",
        hints: [
          "This historical figure from the Warring States period wrote famous poetry.",
          "后羿 and 嫦娥 belong to Mid-Autumn; 年 belongs to Spring Festival.",
        ],
      },
      {
        id: "chinese-festivals-m2-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dragon-boat-lantern",
        question: "Which festival falls on `农历正月十五` and marks the official end of Spring Festival celebrations?",
        options: [
          "端午节 (Duānwǔjié — Dragon Boat)",
          "元宵节 (Yuánxiāojié — Lantern Festival)",
          "中秋节 (Zhōngqiūjié — Mid-Autumn)",
          "除夕 (chúxī — New Year's Eve)",
        ],
        answerIndex: 1,
        explanation:
          "`元宵节` (Yuánxiāojié — Lantern Festival) falls on `农历正月十五`, the 15th day of the 1st lunar month, closing the 15-day Spring Festival period.",
        hints: [
          "Count 15 days after 正月初一 (Spring Festival Day 1).",
          "It is celebrated on the first full moon of the lunar new year.",
        ],
      },
      {
        id: "chinese-festivals-m2-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dragon-boat-lantern",
        question: "What does the Lantern Festival activity `猜灯谜` (cāi dēngmí) mean?",
        options: [
          "Guessing riddles written on lanterns",
          "Making sweet glutinous rice balls",
          "Watching dragon and lion dances",
          "Pasting red couplets on doorways",
        ],
        answerIndex: 0,
        explanation:
          "`猜灯谜` (cāi dēngmí) combines `猜` (guess), `灯` (lantern), and `谜` (riddle) — solving riddles hung on festive lanterns during `元宵节`.",
        hints: [
          "Break the word into 猜 (guess) + 灯 (lantern) + 谜 (riddle).",
          "People play this word game while viewing 花灯 (huādēng).",
        ],
      },
      {
        id: "chinese-festivals-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question: "Why do families eat round `汤圆` (tāngyuán) at Lantern Festival (`元宵节`)?",
        options: [
          "Because 汤圆 honours the poet 屈原 (Qū Yuán)",
          "Because 汤圆 scares away the monster 年 (Nián)",
          "Because 汤圆 sounds like 年糕 (rising higher)",
          "Because 汤圆 sounds like 团圆 (family reunion)",
        ],
        answerIndex: 3,
        explanation:
          "Round `汤圆` (tāngyuán) sound closely like `团圆` (tuányuán — family reunion), wishing the family harmony and togetherness in the new year.",
        hints: [
          "Listen to the sound of tāngyuán and look at its round shape (圆).",
          "Which key festival value means 'family reunion'?",
        ],
      },
      {
        id: "chinese-festivals-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Where in Singapore is `牛车水` (Niúchēshuǐ), famous for its Spring Festival & Mid-Autumn lights?",
        options: [
          "Orchard Road shopping district",
          "Sentosa Island beach resort",
          "Chinatown heritage district",
          "East Coast Park cycling trail",
        ],
        answerIndex: 2,
        explanation:
          "`牛车水` (Niúchēshuǐ — literally 'bullock-cart water') is the Mandarin name for Singapore's Chinatown, famous for festive markets and `花灯` displays.",
        hints: [
          "Historically, water was delivered to this Singapore Chinese heritage quarter by ox-drawn carts (牛车).",
          "Families go to 牛车水 before 春节 to buy decorations and view zodiac lanterns.",
        ],
      },
      {
        id: "chinese-festivals-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Which sentence follows correct Mandarin STPVO word order for a past celebration in Singapore?",
        options: [
          "我和家人看花灯在牛车水去年春节了。",
          "去年春节，我和家人在牛车水看了花灯。",
          "在牛车水我和家人去年春节看了花灯。",
          "我和家人去年春节看了花灯在牛车水。",
        ],
        answerIndex: 1,
        explanation:
          "`去年春节，我和家人在牛车水看了花灯` follows STPVO strictly: Time (`去年春节`), Subject (`我和家人`), Place (`在牛车水`), Verb + `了` + Object (`看了花灯`). Never put `在 + Place` after the verb here.",
        hints: [
          "Remember STPVO: Time and Place must BOTH come before the verb!",
          "Check where 在牛车水 sits relative to 看了花灯.",
        ],
      },
      {
        id: "chinese-festivals-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Which comparison between two festivals is grammatically CORRECT in Mandarin?",
        options: [
          "春节比端午节很热闹。",
          "春节比端午节非常热闹。",
          "春节比很端午节热闹。",
          "春节比端午节更热闹。",
        ],
        answerIndex: 3,
        explanation:
          "With `比` (bǐ), NEVER use `很` or `非常` directly before the adjective. Use `更` (gèng — even more) or a degree phrase after the adjective: `春节比端午节更热闹`.",
        hints: [
          "Recall the golden 比 rule: 很 and 非常 are banned after 比!",
          "Which adverb means 'even more' and works smoothly with 比?",
        ],
      },
      {
        id: "chinese-festivals-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Choose the sentence that correctly expresses a **past life experience** ('I have eaten zongzi before').",
        options: [
          "我以前吃过粽子，非常好吃。",
          "我以前吃了粽子，非常好吃。",
          "我以前正在吃粽子，非常好吃。",
          "我以前打算吃粽子，非常好吃。",
        ],
        answerIndex: 0,
        explanation:
          "`以前 + Verb + 过` (`我以前吃过粽子`) expresses life experience ('have ever eaten before'). `正在` means right now, `打算` is future, and `了` marks a single specific completed event rather than general life experience with `以前`.",
        hints: [
          "Which aspect particle goes right after a verb to mean 'have ever done'?",
          "Pair 以前 (before/previously) with the experiential marker 过 (guo).",
        ],
      },
      {
        id: "chinese-festivals-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "How do you negate a past festival action correctly: 'Last Dragon Boat Festival I didn't eat zongzi'?",
        options: [
          "去年端午节，我不吃了粽子。",
          "去年端午节，我没吃了粽子。",
          "去年端午节，我没吃粽子。",
          "去年端午节，我不吃粽子。",
        ],
        answerIndex: 2,
        explanation:
          "Negating a completed past action uses `没(有)` AND drops `了`: `去年端午节，我没吃粽子`. Never write `*没吃了*` or `*不吃了*` for a simple past non-event.",
        hints: [
          "Past actions are negated with 没(有), never 不.",
          "When 没 negates a past verb, what happens to 了?",
        ],
      },
      {
        id: "chinese-festivals-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Complete the sentence explaining cultural meaning: `在中国文化里，红色___好运和幸福。`",
        options: [
          "纪念 (jìniàn — commemorate)",
          "象征 (xiàngzhēng — symbolise)",
          "庆祝 (qìngzhù — celebrate)",
          "准备 (zhǔnbèi — prepare)",
        ],
        answerIndex: 1,
        explanation:
          "`象征` (xiàngzhēng) means 'to symbolise': `红色象征好运和幸福` (Red symbolises good luck and happiness). `纪念` is used for commemorating a person or historical event, such as `纪念屈原`.",
        hints: [
          "Red represents or symbolises good fortune — which verb means 'symbolise'?",
          "Contrast 纪念 (commemorate a person) with 象征 (symbolise an abstract meaning).",
        ],
      },
      {
        id: "chinese-festivals-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "dragon-boat-lantern",
        question: "A classmate says: `我们在正月十五那天去公园赏灯，还吃了汤圆，也猜了很多灯谜。` Which festival are they describing?",
        options: [
          "元宵节 (Lantern Festival)",
          "中秋节 (Mid-Autumn Festival)",
          "端午节 (Dragon Boat Festival)",
          "除夕夜 (New Year's Eve)",
        ],
        answerIndex: 0,
        explanation:
          "All three clues point directly to `元宵节` (Lantern Festival): the date `正月十五`, eating `汤圆`, and solving `灯谜` (lantern riddles).",
        hints: [
          "Check the lunar date: 正月十五 is the 15th day of the 1st lunar month.",
          "Both 汤圆 and 猜灯谜 are signature customs of one specific festival.",
        ],
      },
      {
        id: "chinese-festivals-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question: "Which sentence correctly uses `没有` to say 'Dragon Boat Festival is not as lively as Spring Festival'?",
        options: [
          "端午节不比春节很热闹。",
          "端午节没有春节很热闹。",
          "春节没有端午节那么热闹。",
          "端午节没有春节那么热闹。",
        ],
        answerIndex: 3,
        explanation:
          "`A 没有 B (那么) + Adjective` means 'A is not as adj as B': `端午节没有春节那么热闹`. Reversing the order (`春节没有端午节那么热闹`) flips the meaning!",
        hints: [
          "Check which festival is LESS lively: Dragon Boat (端午节) goes first as A.",
          "Use A 没有 B 那么 + adj, never *没有…很…*.",
        ],
      },
      {
        id: "chinese-festivals-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dragon-boat-lantern",
        question: "In southern China and Singapore, sweet glutinous rice balls eaten at Lantern Festival are called `汤圆` (tāngyuán). What are they usually called in northern China?",
        options: [
          "年糕 (niángāo)",
          "饺子 (jiǎozi)",
          "元宵 (yuánxiāo)",
          "粽子 (zòngzi)",
        ],
        answerIndex: 2,
        explanation:
          "Northern China calls Lantern Festival sweet rice balls `元宵` (yuánxiāo — sharing the festival's own name `元宵节`), while southern China and Singapore say `汤圆` (tāngyuán). Students often confuse `元宵` with Spring Festival `饺子` or Dragon Boat `粽子`.",
        hints: [
          "Look closely at the first two characters of Lantern Festival's Mandarin name (元宵节).",
          "Eliminate foods belonging to Spring Festival (年糕, 饺子) and Dragon Boat (粽子).",
        ],
      },
      {
        id: "chinese-festivals-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question: "Around which time of the Western (Gregorian) calendar does Dragon Boat Festival (`农历五月初五`) usually take place?",
        options: [
          "Late May or June (early summer)",
          "Late January or February (winter)",
          "September or early October (autumn)",
          "Late November or December (year-end)",
        ],
        answerIndex: 0,
        explanation:
          "`端午节` (`农历五月初五`, the 5th day of the 5th lunar month) usually falls in late May or June in early summer. A common trap is confusing it with `春节` (late January or February) or `中秋节` (September or early October).",
        hints: [
          "The lunar calendar runs roughly 3–6 weeks behind the Gregorian calendar.",
          "Count forward from lunar month 1 (Jan/Feb) to lunar month 5.",
        ],
      },
      {
        id: "chinese-festivals-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question: "Besides rowing dragon boats (`划龙舟`) and eating `粽子`, which traditional custom belongs to Dragon Boat Festival (`端午节`)?",
        options: [
          "贴春联 (tiē chūnlián — pasting red couplets)",
          "挂艾草 (guà àicǎo — hanging mugwort leaves)",
          "猜灯谜 (cāi dēngmí — solving lantern riddles)",
          "发红包 (fā hóngbāo — handing out red packets)",
        ],
        answerIndex: 1,
        explanation:
          "`挂艾草` (guà àicǎo — hanging mugwort leaves by the doorway to ward off summer illness and insects) is a traditional `端午节` custom alongside `划龙舟` and `吃粽子`. Do not confuse it with `贴春联` / `发红包` (`春节`) or `猜灯谜` (`元宵节`).",
        hints: [
          "Eliminate the three customs that belong clearly to Spring Festival or Lantern Festival.",
          "Notice the verb 挂 (guà — to hang) paired with a fragrant plant (草 grass/herb radical 艹).",
        ],
      },
      {
        id: "chinese-festivals-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Which sentence correctly expresses a Year 9 student's future plan for next Spring Festival?",
        options: [
          "明年春节，我贴了春联，还包过饺子。",
          "去年春节，我打算帮妈妈贴春联，还要学包饺子。",
          "明年春节，我打算帮妈妈贴春联，还要学包饺子。",
          "明年春节，我没贴春联，也没包过饺子。",
        ],
        answerIndex: 2,
        explanation:
          "`明年春节，我打算帮妈妈贴春联，还要学包饺子` pairs the future time phrase `明年春节` cleanly with the future intention verbs `打算` (plan to) and `要` (going to). Mixing `明年` with past markers `了`/`过`/`没` or pairing `去年` with `打算` creates a tense clash.",
        hints: [
          "Match the time marker (明年 next year) with a future-intention verb (打算 / 想 / 要).",
          "Check every option for tense clashes such as 明年 + 了/过/没 or 去年 + 打算.",
        ],
      },
      {
        id: "chinese-festivals-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question: "Why is `去年春节，我在牛车水看了花灯` more natural than `*我去年在牛车水看过了花灯*`?",
        options: [
          "Because 过 can only be attached to eating verbs like 吃过",
          "Because 牛车水 is a Singapore venue that never takes 在",
          "Because 了 is strictly reserved for next year's future plans",
          "Because 去年春节 marks one specific past occasion, which takes 了 rather than stacking 过 + 了",
        ],
        answerIndex: 3,
        explanation:
          "When narrating a specific past festival (`去年春节`), Mandarin uses `了` (`看了花灯`), whereas `过` (`以前看过花灯`) expresses general life experience ('have ever seen before'). Stacking `*看过了*` with a specific time phrase like `去年` sounds awkward and blurs the `了` vs `过` distinction.",
        hints: [
          "Recall the two distinct jobs of 了 (specific completed event) and 过 (general life experience).",
          "Look at what happens when 过 and 了 are stacked together right after 看 with 去年.",
        ],
      },
    ],
  },
  {
    id: "chinese-festivals-m3",
    title: "MCQ Paper 3 — IGCSE Reading Comprehension & Cultural Nuance",
    questions: [
      {
        id: "chinese-festivals-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question:
          "Read: `每年春节前一个星期，妈妈都会带我去牛车水买年糕、橘子和春联，因为那里特别热闹。` When do they visit Chinatown?",
        options: [
          "On the night of Lantern Festival",
          "One week after Spring Festival",
          "One week before Spring Festival",
          "On the morning of Mid-Autumn Festival",
        ],
        answerIndex: 2,
        explanation:
          "`春节前一个星期` means 'one week before Spring Festival' (`前` = before), when they go to `牛车水` to buy `年糕`, `橘子` (mandarin oranges), and `春联`.",
        hints: [
          "Look closely at the time word 前 (qián — before) vs 后 (hòu — after).",
          "Check what items they are buying: 年糕, 橘子, 春联.",
        ],
      },
      {
        id: "chinese-festivals-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question:
          "Read: `我不怎么喜欢传统的蛋黄月饼，因为太甜了；我更喜欢新加坡的冰皮月饼，又凉又好吃！` Why does the writer prefer snow-skin mooncakes?",
        options: [
          "They are cool and tasty, whereas traditional ones are too sweet",
          "They are much cheaper than traditional salted-yolk mooncakes",
          "They are shaped like bamboo triangles instead of circles",
          "They are eaten only during Spring Festival in Chinatown",
        ],
        answerIndex: 0,
        explanation:
          "The writer says traditional `蛋黄月饼` are `太甜了` (too sweet) and prefers `冰皮月饼` (snow-skin mooncakes) because they are `又凉又好吃` (both cool and delicious).",
        hints: [
          "Translate 太甜了 (tài tián le) and 又凉又好吃 (yòu liáng yòu hǎochī).",
          "Notice the contrast between 不怎么喜欢 (don't really like) and 更喜欢 (prefer).",
        ],
      },
      {
        id: "chinese-festivals-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question:
          "Read: `除夕那天，我们先打扫房间，然后在门上贴红色的春联，晚上全家人一起吃年夜饭。` What is the SECOND thing they do?",
        options: [
          "Eat the reunion dinner together",
          "Clean and tidy all the rooms",
          "Watch the lion dance outdoors",
          "Paste red couplets on the door",
        ],
        answerIndex: 3,
        explanation:
          "The sequence is `先打扫房间` (1st: clean the rooms), `然后在门上贴红色的春联` (2nd: paste red couplets on the door), and `晚上…吃年夜饭` (3rd: eat reunion dinner).",
        hints: [
          "Track the sequence markers: 先 (first) → 然后 (then) → 晚上 (in the evening).",
          "Read the clause right after 然后 (ránhòu).",
        ],
      },
      {
        id: "chinese-festivals-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question:
          "Read: `去年端午节，我和同学去滨海湾看了龙舟比赛。虽然天气非常热，但是比赛精彩极了！` How did the writer feel about the race?",
        options: [
          "Bored because the race took too long",
          "Thrilled despite the very hot weather",
          "Disappointed because it rained heavily",
          "Tired from rowing the dragon boat themselves",
        ],
        answerIndex: 1,
        explanation:
          "`虽然天气非常热，但是比赛精彩极了` means 'Although the weather was very hot, the race was extraordinarily exciting (`精彩极了`)!' Notice the writer `看了` (watched), not rowed.",
        hints: [
          "Look at 虽然…但是…: the second clause gives the main opinion.",
          "精彩极了 (jīngcǎi jíle) means 'extremely exciting / brilliant'.",
        ],
      },
      {
        id: "chinese-festivals-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "In Singapore, why do visitors bring a pair of mandarin oranges (`一对橘子`) when visiting relatives at `春节`?",
        options: [
          "Because oranges symbolise remembering ancient poets",
          "Because oranges are only harvested on 正月十五",
          "Because 橘 (jú) sounds like 吉 (jí), meaning good luck",
          "Because oranges replace eating dumplings at dinner",
        ],
        answerIndex: 2,
        explanation:
          "In Chinese dialects and Mandarin cultural wordplay, `橘` (jú — mandarin orange) connects with `吉` (jí — auspicious/good luck), expressed in the greeting `大吉大利` (great luck and prosperity), and pairs symbolise double blessings (`好事成双`).",
        hints: [
          "Think of another auspicious pun (谐音) connected to the greeting 大吉大利!",
          "Pairs (two oranges) are given for double good fortune.",
        ],
      },
      {
        id: "chinese-festivals-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question: "Which pairing of **Festival → Traditional Food → Cultural Reason** is 100% accurate?",
        options: [
          "中秋节 → 汤圆 → 纪念屈原",
          "端午节 → 月饼 → 象征年年有余",
          "春节 → 粽子 → 庆祝月亮又大又圆",
          "元宵节 → 汤圆 → 象征全家团圆",
        ],
        answerIndex: 3,
        explanation:
          "`元宵节 → 汤圆 → 象征全家团圆` is completely accurate! The other options scramble foods and reasons across different festivals.",
        hints: [
          "Check every single link in the chain: festival, food, AND reason.",
          "Eliminate pairs that mismatch 屈原, 月饼, or 粽子.",
        ],
      },
      {
        id: "chinese-festivals-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "What does `去年春节，我和表哥一起去舞狮表演现场拍了很多照片` tell us?",
        options: [
          "The writer performed a lion dance with their cousin",
          "The writer and cousin took many photos at a lion dance show",
          "The writer plans to watch a lion dance next Spring Festival",
          "The writer has never seen a lion dance in Singapore before",
        ],
        answerIndex: 1,
        explanation:
          "`去舞狮表演现场拍了很多照片` means they went to the lion dance performance venue and took many photos (`拍了很多照片`). `去年` + `了` makes it a completed past event, not a future plan.",
        hints: [
          "Identify the main verb: 拍了很多照片 (took many photos).",
          "Check the time frame: 去年 (last year) + 了.",
        ],
      },
      {
        id: "chinese-festivals-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question: "Choose the sentence that correctly combines **past experience** AND **future intention** about Chinese festivals.",
        options: [
          "我以前吃过粽子，明年端午节我打算自己学包粽子。",
          "我以前吃了粽子，明年端午节我吃过自己包的粽子。",
          "我明年吃过粽子，以前端午节我打算自己学包粽子。",
          "我以前正在吃粽子，明年端午节我没学包粽子。",
        ],
        answerIndex: 0,
        explanation:
          "`我以前吃过粽子` correctly uses `以前 + Verb + 过` for past life experience, and `明年端午节我打算自己学包粽子` correctly uses `明年 + 打算` for a future plan.",
        hints: [
          "Check both time markers: 以前 pairs with 过; 明年 pairs with 打算.",
          "Eliminate sentences where 明年 is paired with 过 or 没.",
        ],
      },
      {
        id: "chinese-festivals-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question: "Read: `中秋节那天，虽然爷爷住在伦敦，但是我们通过视频电话一起赏月、聊天儿。` How did they celebrate with Grandpa?",
        options: [
          "Grandpa flew from London to Singapore for dinner",
          "They sent Grandpa a box of snow-skin mooncakes by post",
          "They admired the moon and chatted with him via video call",
          "They waited until Spring Festival to visit Grandpa in London",
        ],
        answerIndex: 2,
        explanation:
          "`通过视频电话一起赏月、聊天儿` means 'admired the moon and chatted together via video call (`视频电话` shìpín diànhuà)' even though Grandpa lives in London.",
        hints: [
          "Look at 通过视频电话 (tōngguò shìpín diànhuà — via video call).",
          "Notice 虽然…但是… explains how distance did not stop their celebration.",
        ],
      },
      {
        id: "chinese-festivals-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "dragon-boat-lantern",
        question: "Why do BOTH `元宵节` (正月十五) and `中秋节` (八月十五) share the cultural theme of `团圆` (reunion)?",
        options: [
          "Both festivals take place during Singapore's December school holidays",
          "Both fall on the 15th lunar day when the moon is completely round",
          "Both festivals commemorate the ancient poet 屈原 (Qū Yuán)",
          "Both festivals forbid eating sweet foods or lighting red lanterns",
        ],
        answerIndex: 1,
        explanation:
          "In the lunar calendar, the 15th day (`十五`) of a month is the full moon (`满月` mǎnyuè). Both `正月十五` (`元宵节`) and `八月十五` (`中秋节`) celebrate the round full moon, linking `圆` (round) with `团圆` (reunion).",
        hints: [
          "Compare the day number in 正月十五 and 八月十五.",
          "What phase is the moon on the 15th day of any lunar month?",
        ],
      },
      {
        id: "chinese-festivals-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "In the Singapore Chinese New Year custom `捞鱼生` (lāo yúshēng), what do diners do as they lift the ingredients high?",
        options: [
          "Stay completely silent to honour ancestors",
          "Sing the story of Chang'e and the Jade Rabbit",
          "Solve riddles written on red paper strips",
          "Shout auspicious blessings for luck and success",
        ],
        answerIndex: 3,
        explanation:
          "During `捞鱼生` (tossing yusheng), everyone lifts the shredded ingredients high with chopsticks while shouting auspicious four-character blessings (`吉祥话`) like `年年有余` and `步步高升`.",
        hints: [
          "Think about the lively Singapore CNY dinner tradition of 'Lo Hei' (捞起 / 捞鱼生).",
          "Higher tosses and loud blessings represent higher luck in the new year!",
        ],
      },
      {
        id: "chinese-festivals-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question: "Spot the ONLY sentence with ZERO Traditional characters AND correct grammar.",
        options: [
          "我觉得春节不但很热闹，而且非常有意义。",
          "我觉得春节不但很热闹，而且非常有意义，因为我喜欢春节比中秋节。",
          "我觉得春节比中秋节很热闹，因为有红包。",
          "我觉得春节虽然很热闹，所以非常有意义。",
        ],
        answerIndex: 0,
        explanation:
          "`我觉得春节不但很热闹，而且非常有意义` uses the paired connective `不但…而且…` cleanly with 100% Simplified Chinese. The others misuse `比` (`*喜欢春节比中秋节*`, `*比…很热闹*`) or break a paired connective (`*虽然…所以…*`).",
        hints: [
          "Check every grammar structure carefully: 不但…而且…, 比, and 虽然…但是….",
          "Can 虽然 ever pair with 所以? Can 很 follow 比?",
        ],
      },
      {
        id: "chinese-festivals-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "Which 4-character expression best describes a festival street filled with lanterns, music, and crowds?",
        options: [
          "安安静静 (ān'ān jìngjìng)",
          "热热闹闹 (rèrè nàonào)",
          "冷冷清清 (lěnglěng qīngqīng)",
          "马马虎虎 (mǎmǎ hūhū)",
        ],
        answerIndex: 1,
        explanation:
          "`热热闹闹` (rèrè nàonào — bustling, lively, festive) is the AABB reduplicated form of `热闹` (rènao), ideal for describing `春节` or `牛车水`. `安安静静` means quiet and `冷冷清清` means deserted.",
        hints: [
          "Which adjective means 'lively and bustling'?",
          "AABB reduplication intensifies two-character adjectives like 热闹.",
        ],
      },
      {
        id: "chinese-festivals-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mid-autumn-festival",
        question:
          "Read: `虽然月饼很好吃，但是因为热量太高，爸爸只让我每天吃半个，还要配一杯绿茶。` What rule did Dad set?",
        options: [
          "No mooncakes at all until after Mid-Autumn",
          "Two whole mooncakes every night with milk",
          "Only half a mooncake per day with green tea",
          "One snow-skin mooncake only at weekends",
        ],
        answerIndex: 2,
        explanation:
          "`只让我每天吃半个，还要配一杯绿茶` means Dad only lets the writer eat half a mooncake (`半个`) each day paired with a cup of green tea (`配一杯绿茶`), because mooncakes are high in calories (`热量太高`).",
        hints: [
          "Focus on 只让 (only lets), 每天 (every day), 半个 (half of one), and 配一杯绿茶.",
          "热量太高 (rèliàng tài gāo) means 'too high in calories'.",
        ],
      },
      {
        id: "chinese-festivals-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question:
          "An IGCSE prompt asks: `介绍一下你最喜欢的中国节日、去年怎么庆祝的，以及明年的打算。` Which checklist hits ALL three bullets?",
        options: [
          "Name festival + 象征 meaning; 去年…了 past story; 明年我打算… future plan",
          "Name three festivals; list four lunar dates; translate five foods into English",
          "Describe your school timetable; describe your pet; say Happy New Year",
          "Explain 屈原's biography; copy two greetings; compare two flavours of tea",
        ],
        answerIndex: 0,
        explanation:
          "The prompt has three exact bullets: favourite festival (`我最喜欢的中国节日` + `象征`), how you celebrated last year (`去年怎么庆祝的` → `去年…了`), and next year's plan (`明年的打算` → `明年我打算…`). Covering all three time frames unlocks top IGCSE marks!",
        hints: [
          "Count the three bullet points in the Chinese prompt carefully.",
          "Match each bullet to its time frame: present opinion, past (去年), and future (明年).",
        ],
      },
      {
        id: "chinese-festivals-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question:
          "Read: `奶奶最爱吃传统的莲蓉蛋黄月饼，每次都要切成小块，跟全家人一边喝茶一边分享。` How does Grandma enjoy her mooncakes?",
        options: [
          "She eats a whole chilled snow-skin mooncake on her own",
          "She fries lotus-paste dumplings to serve on New Year's Eve",
          "She saves salted-egg mooncakes until Lantern Festival night",
          "She cuts lotus-paste egg-yolk mooncakes to share over tea",
        ],
        answerIndex: 3,
        explanation:
          "`传统的莲蓉蛋黄月饼` means traditional lotus-paste (`莲蓉`) salted-egg-yolk (`蛋黄`) mooncakes, which Grandma cuts into small wedges (`切成小块`) to share (`分享`) with the family while drinking tea (`一边喝茶`). A common trap is confusing `莲蓉蛋黄` with `冰皮月饼` (snow-skin mooncakes).",
        hints: [
          "Identify the two fillings named before 月饼: 莲蓉 (liánróng) and 蛋黄 (dànhuáng).",
          "Check what 切成小块 (cut into small pieces) and 跟全家人…分享 (share with the whole family) mean.",
        ],
      },
      {
        id: "chinese-festivals-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question:
          "Read: `正月初一早上，弟弟早早起床穿上红色的新衣服，笑着给外公外婆拜年，还收到了两个大红包。` Which statement about the younger brother is TRUE?",
        options: [
          "He handed out two red packets to his maternal grandparents",
          "He wore new red clothes on Day 1 and got two red packets",
          "He visited his paternal grandparents on New Year's Eve night",
          "He swept the living room before pasting Spring couplets",
        ],
        answerIndex: 1,
        explanation:
          "On `正月初一早上` (Day 1 morning), the younger brother put on new red clothes (`穿上红色的新衣服`), greeted his maternal grandparents (`给外公外婆拜年`), and received (`收到了`) two red packets. Watch the trap of reversing `收到` (receive) into giving red packets to elders, or confusing `外公外婆` (maternal) with `爷爷奶奶` (paternal).",
        hints: [
          "Check the verb 收到了 (shōudàole — received) carefully so you don't reverse who gave the red packets.",
          "Notice 外公外婆 (maternal grandparents) and 正月初一早上 (Day 1 morning).",
        ],
      },
      {
        id: "chinese-festivals-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question:
          "Read: `两千多年前，屈原投江以后，当地百姓非常难过，就把用竹叶包好的米饭扔进河里，希望鱼不要吃屈原的身体。` What traditional custom does this passage explain?",
        options: [
          "Tossing shredded prosperity salad (捞鱼生) at reunion dinners",
          "Sharing sweet round rice balls (汤圆) on the first full moon",
          "Wrapping and eating bamboo-leaf sticky rice dumplings (粽子)",
          "Hanging red lanterns and guessing riddles (猜灯谜) in parks",
        ],
        answerIndex: 2,
        explanation:
          "`用竹叶包好的米饭` (rice wrapped neatly in bamboo leaves) tossed into the river (`汨罗江`) to protect the patriotic poet `屈原` explains the origin of eating `粽子` (zòngzi) on `端午节`. Students sometimes confuse the fish detail here with the Spring Festival `鱼/余` pun or `捞鱼生`.",
        hints: [
          "Spot the historical name 屈原 (Qū Yuán) and the clue 用竹叶包好的米饭 (rice wrapped in bamboo leaves).",
          "Do not let the word 鱼 (fish) trick you into picking a Spring Festival custom!",
        ],
      },
      {
        id: "chinese-festivals-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question:
          "Which pair of high-band verbs completes this IGCSE sentence accurately? `我们庆祝端午节是为了___屈原，而中秋节圆圆的月饼___全家团圆。`",
        options: [
          "纪念 (commemorate) …… 象征 (symbolise)",
          "象征 (symbolise) …… 纪念 (commemorate)",
          "准备 (prepare) …… 庆祝 (celebrate)",
          "打算 (plan to) …… 纪念 (commemorate)",
        ],
        answerIndex: 0,
        explanation:
          "Use `纪念` (jìniàn — commemorate) for honouring a historical person (`为了纪念屈原`), and `象征` (xiàngzhēng — symbolise) for linking an object to an abstract value (`月饼象征全家团圆`). Swapping `纪念` and `象征` is one of the most frequent IGCSE cultural-writing errors.",
        hints: [
          "Match the first blank with a historical person (屈原) and the second blank with an abstract concept (团圆).",
          "Remember: you commemorate (纪念) a person, while an object symbolises (象征) a meaning.",
        ],
      },
      {
        id: "chinese-festivals-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question:
          "Read: `在新加坡，春节时我们常去“春到河畔”看烟花和花灯；到了中秋节，我们更喜欢去滨海湾花园，在树下赏月、提灯笼。` Which summary matches the passage accurately?",
        options: [
          "They watch dragon boat races at River Hongbao during Mid-Autumn",
          "They set off firecrackers under the Supertrees at Spring Festival",
          "They only celebrate Spring Festival in Singapore and skip Mid-Autumn",
          "They visit River Hongbao for CNY fireworks and Gardens by the Bay at Mid-Autumn",
        ],
        answerIndex: 3,
        explanation:
          "The passage contrasts two Singapore venues across two festivals: `春到河畔` (River Hongbao) for `春节` fireworks and lanterns (`看烟花和花灯`), and `滨海湾花园` (Gardens by the Bay) for `中秋节` moon viewing and carrying lanterns (`赏月、提灯笼`). Watch out for traps that swap the festivals and venues.",
        hints: [
          "Match each festival before the semicolon (春节) and after the semicolon (中秋节) to its venue.",
          "春到河畔 = River Hongbao; 滨海湾花园 = Gardens by the Bay.",
        ],
      },
    ],
  },
  {
    id: "chinese-festivals-m4",
    title: "MCQ Paper 4 — Lunar Calendar Rules, Vocabulary & Collocations",
    questions: [
      {
        id: "chinese-festivals-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spring-festival",
        question: "In traditional Chinese lunar dates, what is the special name and tone-marked Pinyin for the **1st lunar month**?",
        options: [
          "一月 (Yīyuè)",
          "正月 (Zhēngyuè)",
          "初月 (Chūyuè)",
          "春月 (Chūnyuè)",
        ],
        answerIndex: 1,
        explanation:
          "On the lunar calendar, the 1st month is specially called `正月` (pronounced first-tone `Zhēngyuè`, NOT fourth-tone `zhèng`), as in `正月初一` (`春节`) and `正月十五` (`元宵节`). Writing `*农历一月初一*` or `*初月*` is a classic beginner slip.",
        hints: [
          "Check how Spring Festival (___初一) and Lantern Festival (___十五) name the 1st lunar month.",
          "Remember its special first-tone pronunciation Zhēngyuè.",
        ],
      },
      {
        id: "chinese-festivals-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mid-autumn-festival",
        question: "Applying the `初` (chū) lunar-day rule, which list of four lunar dates contains **ZERO** errors?",
        options: [
          "正月初一、五月初五、八月初十五、正月初十五",
          "正月一、五月五、八月十五、正月十五",
          "正月初一、五月初五、八月十五、正月初十五",
          "正月初一、正月初二、五月初五、八月十五",
        ],
        answerIndex: 3,
        explanation:
          "Remember the rule: days 1–10 take `初` (`初一`, `初二`, `初五`, `初十`), while days 11–30 NEVER take `初` (`十五`, never `*初十五*`). Omitting `初` from `初一`/`初五` or adding `*初十五*` are both common exam traps.",
        hints: [
          "Recall the rhyme: '1 to 10 gets 初; 11 to 30 says No!'",
          "Eliminate any option containing *初十五* or missing 初 before 一 or 五.",
        ],
      },
      {
        id: "chinese-festivals-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spring-festival",
        question: "Which 4-character Mandarin name is used interchangeably with `春节` to mean **'Lunar New Year'**?",
        options: [
          "农历新年 (Nónglì Xīnnián)",
          "公共假期 (Gōnggòng Jiàqī)",
          "中秋佳节 (Zhōngqiū Jiājié)",
          "除夕之夜 (Chúxī zhī Yè)",
        ],
        answerIndex: 0,
        explanation:
          "`农历新年` (Nónglì Xīnnián — literally 'agricultural/lunar calendar New Year') is the standard synonym for `春节` (Spring Festival), especially common in Singapore. `公共假期` means public holiday, and `除夕之夜` means New Year's Eve night.",
        hints: [
          "农历 (Nónglì) means 'lunar calendar', and 新年 (Xīnnián) means 'New Year'.",
          "Eliminate phrases meaning public holiday or New Year's Eve.",
        ],
      },
      {
        id: "chinese-festivals-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spring-festival",
        question: "When paying a New Year visit (`拜年`) to your grandparents, which 4-character greeting wishes them **good health**?",
        options: [
          "恭喜发财 (Gōngxǐ fācái)",
          "年年有余 (Niánnián yǒuyú)",
          "身体健康 (Shēntǐ jiànkāng)",
          "中秋节快乐 (Zhōngqiūjié kuàilè)",
        ],
        answerIndex: 2,
        explanation:
          "`身体健康` (shēntǐ jiànkāng — wishing you good health) is the most respectful `拜年` blessing for elders and grandparents. `恭喜发财` wishes wealth/prosperity, `年年有余` wishes annual abundance, and `中秋节快乐` belongs to Mid-Autumn.",
        hints: [
          "Look for the characters 身体 (shēntǐ — body/health) and 健康 (jiànkāng — healthy).",
          "This greeting is especially thoughtful when speaking to older relatives.",
        ],
      },
      {
        id: "chinese-festivals-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mid-autumn-festival",
        question: "What are the TWO classic baked mooncake fillings highlighted in the guide: `莲蓉` (liánróng) and `蛋黄` (dànhuáng)?",
        options: [
          "Glutinous rice and marinated pork",
          "Lotus seed paste and salted egg yolk",
          "Shredded raw fish and sweet plum sauce",
          "Black sesame soup and ginger syrup",
        ],
        answerIndex: 1,
        explanation:
          "`莲蓉` (liánróng) is smooth lotus seed paste and `蛋黄` (dànhuáng) is salted egg yolk — the signature filling of traditional baked Mid-Autumn `月饼`. Students sometimes confuse these with `粽子` (glutinous rice), `捞鱼生` (raw fish), or `汤圆` (sesame soup).",
        hints: [
          "Notice 蛋 (dàn — egg) and 黄 (huáng — yellow) inside 蛋黄.",
          "莲 (lián) refers to the lotus plant used for smooth sweet paste.",
        ],
      },
      {
        id: "chinese-festivals-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question: "Your father is hanging red lanterns above the front doorway before a festival. Which exact verb–object phrase describes his action?",
        options: [
          "挂灯笼 (guà dēnglóng)",
          "提灯笼 (tí dēnglóng)",
          "划灯笼 (huá dēnglóng)",
          "猜灯笼 (cāi dēnglóng)",
        ],
        answerIndex: 0,
        explanation:
          "`挂灯笼` (guà dēnglóng) uses `挂` (to hang up on a hook or doorway). A common trap is using `提灯笼` (tí dēnglóng), which specifically means carrying a lantern by its stick/handle while walking.",
        hints: [
          "Distinguish carrying a lantern in your hand (提) from hanging it up at a doorway (挂).",
          "Eliminate verbs meaning 'to row' (划) or 'to guess' (猜).",
        ],
      },
      {
        id: "chinese-festivals-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "What does `压岁钱` (yāsuìqián) specifically refer to during Spring Festival?",
        options: [
          "Entry tickets bought to watch lion dances in Chinatown",
          "Coins hidden inside lotus-paste mooncakes for good luck",
          "Donations collected to build wooden dragon boats in May",
          "Lucky money inside red packets given by elders to children",
        ],
        answerIndex: 3,
        explanation:
          "`压岁钱` (yāsuìqián — literally 'money to suppress/ward off bad luck with the passing year') is the lucky money elders give children inside `红包` to wish them safety and luck. Do not confuse it with mooncakes or dragon boat expenses.",
        hints: [
          "Break down the characters: 岁 (suì — year/age) + 钱 (qián — money).",
          "It pairs directly with 发红包 (giving out red packets) from elders to children.",
        ],
      },
      {
        id: "chinese-festivals-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question: "Which pairing states the EXACT pronunciation, tone, and meaning difference between `划` and `画`?",
        options: [
          "划 (huà, 4th tone) = to draw; 画 (huá, 2nd tone) = to row",
          "划 (huā, 1st tone) = to spend; 画 (huá, 2nd tone) = to paddle",
          "划 (huá, 2nd tone) = to row; 画 (huà, 4th tone) = to draw",
          "划 (huǎ, 3rd tone) = to paste; 画 (huà, 4th tone) = to hang",
        ],
        answerIndex: 2,
        explanation:
          "In `划龙舟` (huá lóngzhōu), `划` is rising 2nd tone `huá` ('to row/paddle', with blade radical `刂` like an oar), whereas `画` in `画画儿` is falling 4th tone `huà` ('to draw/paint'). Mixing up their tones or characters is a top Year 9 exam mistake.",
        hints: [
          "Picture the right-hand blade radical 刂 in 划 as an oar slicing water.",
          "Rowing is rising 2nd tone (huá); drawing a picture is falling 4th tone (huà).",
        ],
      },
      {
        id: "chinese-festivals-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "When do families in Singapore typically go `拜年` (bàinián — paying New Year visits to relatives with mandarin oranges)?",
        options: [
          "From 正月初一 and 初二 onwards during the 15-day festive period",
          "On 农历五月初五 right after watching dragon boat regattas",
          "On 农历八月十五 after finishing mooncakes in Gardens by the Bay",
          "Only on 除夕 morning while doing the thorough house clean",
        ],
        answerIndex: 0,
        explanation:
          "`拜年` (paying New Year visits) begins on `正月初一` and continues on `初二` through the 15-day Spring Festival period up to `元宵节`. Doing `大扫除` happens before `除夕`, while `五月初五` and `八月十五` are completely different festivals.",
        hints: [
          "Think about the Spring Festival timeline: Eve (除夕) is for 年夜饭, then visits begin once the New Year starts.",
          "Remember that Spring Festival celebrations run from 正月初一 until 正月十五.",
        ],
      },
      {
        id: "chinese-festivals-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question: "Why is Lantern Festival (`元宵节`, `农历正月十五`) closely linked to Spring Festival (`春节`, `农历正月初一`)?",
        options: [
          "Because both festivals commemorate the patriotic poet 屈原",
          "Because both festivals take place in September and October",
          "Because both festivals forbid eating sweet glutinous rice foods",
          "Because 元宵节 falls on the 15th lunar day as Spring Festival's grand finale",
        ],
        answerIndex: 3,
        explanation:
          "Falling on `农历正月十五` (the 15th day of the 1st lunar month, the first full moon of the lunar year), `元宵节` marks the official 15th and final day of Spring Festival celebrations. Students often mistakenly link `元宵节` with autumn's `中秋节` or `屈原`.",
        hints: [
          "Compare the lunar dates: 正月初一 (1/1) vs 正月十五 (1/15).",
          "Both happen in the very same lunar month — 正月 (the 1st lunar month)!",
        ],
      },
      {
        id: "chinese-festivals-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question: "Which `又…又…` description from the guide best praises freshly baked traditional mooncakes (`月饼`)?",
        options: [
          "又长又累 (both long and tiring)",
          "又香又甜 (both fragrant and sweet)",
          "又吵又冷 (both noisy and cold)",
          "又旧又脏 (both old and dirty)",
        ],
        answerIndex: 1,
        explanation:
          "`又香又甜` (yòu xiāng yòu tián — both fragrant and sweet) is the classic `又…又…` adjective pair for praising `月饼` or `年糕`. (By contrast, `又大又圆` describes the full moon, and `又凉又好吃` describes chilled snow-skin mooncakes.)",
        hints: [
          "Look for two positive taste/smell adjectives: 香 (fragrant) and 甜 (sweet).",
          "Remember that 又…又… joins two complementary qualities of the same noun.",
        ],
      },
      {
        id: "chinese-festivals-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "Which exact Simplified Chinese verb collocates with `鞭炮` (biānpào — firecrackers) in `___鞭炮`?",
        options: [
          "贴 (tiē — to paste)",
          "提 (tí — to carry by handle)",
          "放 (fàng — to set off)",
          "舞 (wǔ — to dance)",
        ],
        answerIndex: 2,
        explanation:
          "`放鞭炮` (fàng biānpào — to set off firecrackers) uses the exact same verb `放` as `放烟花` (to set off fireworks). Pairing `鞭炮` with `贴` (couplets), `提` (lanterns), or `舞` (dragon/lion dance) breaks Mandarin collocation rules.",
        hints: [
          "Use the same verb you already learned for 烟花 (fireworks).",
          "This verb is pronounced fàng (4th tone) and literally means 'to release / let off'.",
        ],
      },
      {
        id: "chinese-festivals-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "For Year 9 and IGCSE 0547 exams, you must write standard Simplified Chinese (`简体字`). Which list contains **ZERO** Traditional characters?",
        options: [
          "春節、龙舟、花灯、团圆、传统",
          "春节、龍舟、花灯、团圆、传统",
          "春节、龙舟、花燈、团圓、傳統",
          "春节、龙舟、花灯、团圆、传统",
        ],
        answerIndex: 3,
        explanation:
          "Only `春节、龙舟、花灯、团圆、传统` uses 100% standard Simplified characters (`节`, `龙`, `灯`, `圆`, `传`). The distractors slip in Traditional forms (`節`, `龍`, `燈`, `圓`, `傳統`) that are flagged in IGCSE exam mistakes.",
        hints: [
          "Inspect the exact six characters warned about in Exam Mistakes: 节, 龙, 灯, 圆, 庆, 传.",
          "Eliminate any list containing complex Traditional strokes like 節, 龍, 燈, 圓, or 傳.",
        ],
      },
      {
        id: "chinese-festivals-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "In a Singapore school cultural workshop before Lunar New Year, what are students doing when they `写春联` (xiě chūnlián)?",
        options: [
          "Writing Spring Festival couplets with calligraphy brushes",
          "Throwing bamboo-wrapped rice dumplings into a river",
          "Tossing shredded raw fish salad while shouting blessings",
          "Carrying glowing lanterns around Gardens by the Bay",
        ],
        answerIndex: 0,
        explanation:
          "`写春联` (xiě chūnlián) means writing Spring Festival couplets (usually with black ink on red paper in calligraphy workshops), whereas `贴春联` (tiē chūnlián) means pasting finished couplets onto doorways. Watch the verb distinction between `写` (write) and `贴` (paste)!",
        hints: [
          "Combine the familiar verb 写 (xiě — to write) with 春联 (chūnlián — Spring couplets).",
          "Think about Chinese calligraphy activities held in schools before 春节.",
        ],
      },
      {
        id: "chinese-festivals-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question: "In the Mid-Autumn legend, why did `后羿` (Hòu Yì) begin placing cakes and fruit out under the bright full moon?",
        options: [
          "To feed the monster 年 so it would spare his village",
          "To honour the ancient poet 屈原 along the Miluo River",
          "Because he missed his wife 嫦娥 after she floated to the moon",
          "To celebrate shooting down all ten suns on New Year's Eve",
        ],
        answerIndex: 2,
        explanation:
          "Missing his wife `嫦娥` after she drank the elixir and floated up to the Moon Palace, `后羿` arranged her favourite cakes and fruit in the courtyard under the full moon — inspiring the tradition of `赏月` and `吃月饼`. Note also that `后羿` shot down nine of the ten suns, not all ten!",
        hints: [
          "Think about the emotional ending of the 嫦娥奔月 story.",
          "Remember 后羿 only shot down nine suns — one had to remain to light the earth!",
        ],
      },
      {
        id: "chinese-festivals-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question: "Which sequence lists all FOUR major Chinese festivals in accurate **chronological order** across a single lunar year?",
        options: [
          "春节 (1/1) → 端午节 (5/5) → 元宵节 (1/15) → 中秋节 (8/15)",
          "春节 (1/1) → 元宵节 (1/15) → 端午节 (5/5) → 中秋节 (8/15)",
          "元宵节 (1/15) → 春节 (1/1) → 中秋节 (8/15) → 端午节 (5/5)",
          "春节 (1/1) → 中秋节 (8/15) → 端午节 (5/5) → 元宵节 (1/15)",
        ],
        answerIndex: 1,
        explanation:
          "Across the lunar calendar, the four festivals unfold in order: `春节` (`正月初一`, 1/1) → `元宵节` (`正月十五`, 1/15) → `端午节` (`五月初五`, 5/5) → `中秋节` (`八月十五`, 8/15). A frequent trap is placing `元宵节` after `端午节` or swapping `5/5` and `8/15`.",
        hints: [
          "Use the mnemonic: '1-1 Starts, 1-15 Glows, 5-5 Rows, 8-15 Rounds!'",
          "Check the lunar month numbers in ascending order: 1 → 1 → 5 → 8.",
        ],
      },
      {
        id: "chinese-festivals-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question: "Which Mandarin sentence accurately states that Singapore has a two-day public holiday for Spring Festival?",
        options: [
          "在新加坡，春节有两天公共假期。",
          "春节有二天公共假期在新加坡。",
          "在新加坡，端午节有两天公共假期。",
          "在新加坡，春节有公共假期两天了。",
        ],
        answerIndex: 0,
        explanation:
          "`在新加坡，春节有两天公共假期` places the location phrase `在新加坡` at the front, uses `两` (never `二`) before `天` (`两天`), and uses the exact term `公共假期` (public holiday) for `春节`. Putting `在新加坡` at the end or writing `*二天*` violates Mandarin grammar.",
        hints: [
          "Check three details: place before verb, 两 (not 二) before 天, and the right festival (春节).",
          "公共假期 (gōnggòng jiàqī) means 'public holiday'.",
        ],
      },
      {
        id: "chinese-festivals-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mid-autumn-festival",
        question: "Why does the guide advise Year 9 and IGCSE writers to upgrade `看月亮` to `赏月` (shǎngyuè) when describing Mid-Autumn Festival?",
        options: [
          "Because 看月亮 is grammatically illegal in modern Mandarin",
          "Because 赏月 literally means baking and sharing mooncakes",
          "Because 看 can never be used for activities taking place at night",
          "Because 赏 conveys cultural appreciation, boosting lexical precision",
        ],
        answerIndex: 3,
        explanation:
          "`看月亮` is understandable, but `赏月` (shǎngyuè — appreciating/admiring the moon) uses the literary aesthetic verb `赏`, demonstrating authentic cultural vocabulary that lifts IGCSE writing into higher mark bands.",
        hints: [
          "Consider what 赏 (shǎng — admire/appreciate) adds compared with the basic verb 看 (look at).",
          "Both phrases are grammatical, so focus on cultural register and exam band descriptors.",
        ],
      },
      {
        id: "chinese-festivals-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spring-festival",
        question: "A Year 9 student wants to say: 'At Spring Festival, I received many red packets from my grandparents.' Which sentence is BOTH culturally and grammatically accurate?",
        options: [
          "春节的时候，我给爷爷奶奶发了很多红包。",
          "春节的时候，我贴了很多爷爷奶奶的红包。",
          "春节的时候，我收到了爷爷奶奶给我的很多红包。",
          "春节的时候，我放了很多爷爷奶奶给我的红包。",
        ],
        answerIndex: 2,
        explanation:
          "`收到了` (shōudàole — received) expresses the teenager's perspective accurately: `春节的时候，我收到了爷爷奶奶给我的很多红包`. Writing `我给爷爷奶奶发红包` reverses the cultural hierarchy, while `贴` and `放` are wrong verbs for red packets.",
        hints: [
          "Look for the verb meaning 'to receive' (收 / 收到 shōudào) rather than 'to give out' (发).",
          "Check that the grandparents are the ones giving (给我的) and the student is receiving.",
        ],
      },
      {
        id: "chinese-festivals-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "dragon-boat-lantern",
        question: "How do the contrasting shapes of `粽子` (zòngzi) and `汤圆` (tāngyuán) reflect their two different festival origins?",
        options: [
          "Round 粽子 stand for the full moon, while triangular 汤圆 honour the poet 屈原",
          "Triangular bamboo-tied 粽子 recall river offerings for 屈原, while round 汤圆 symbolise 团圆",
          "Both 粽子 and 汤圆 are shaped like gold ingots (元宝) to wish families wealth",
          "Triangular 粽子 scare away the beast 年, while square 汤圆 celebrate autumn harvest",
        ],
        answerIndex: 1,
        explanation:
          "Triangular `粽子` wrapped tightly in bamboo leaves recall the rice packages villagers threw into the Miluo River to protect `屈原`'s body from fish, whereas round `汤圆` echo the full moon on `正月十五` and sound like `团圆` (reunion). Students often swap the two shapes and stories or mix in `饺子`'s gold-ingot symbolism.",
        hints: [
          "Recall the discovery comparison between triangular bamboo-wrapped dumplings and round white soup balls.",
          "Match 屈原 with 粽子 (端午节) and 团圆 with 汤圆 (元宵节).",
        ],
      },
    ],
  },
  {
    id: "chinese-festivals-m5",
    title: "MCQ Paper 5 — Grammar Traps, Time Frames & Comparisons",
    questions: [
      {
        id: "chinese-festivals-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "festival-comparisons-writing",
        question: "Which time expression signals a **habitual present** family tradition rather than a past event or future plan?",
        options: [
          "去年中秋节 (last Mid-Autumn Festival)",
          "明年中秋节 (next Mid-Autumn Festival)",
          "每年中秋节 (every Mid-Autumn Festival)",
          "以前的中秋节 (Mid-Autumn in the past)",
        ],
        answerIndex: 2,
        explanation:
          "`每年中秋节` ('every Mid-Autumn Festival', often paired with `都`) signals a repeated present habit, such as `每年中秋节，我们一家人都在公园里赏月`. `去年` and `以前` signal past time frames, while `明年` signals the future.",
        hints: [
          "Look for the character 每 (měi — every/each) to spot a yearly routine.",
          "Eliminate markers referring strictly to last year (去年), before (以前), or next year (明年).",
        ],
      },
      {
        id: "chinese-festivals-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "festival-comparisons-writing",
        question: "Which paired structure completes this simultaneous-action sentence? `除夕晚上，我们一家人___吃年夜饭，___看春节晚会。`",
        options: [
          "一边 …… 一边 ……",
          "虽然 …… 但是 ……",
          "因为 …… 所以 ……",
          "不但 …… 而且 ……",
        ],
        answerIndex: 0,
        explanation:
          "`一边 + Action 1，一边 + Action 2` expresses two actions happening at the same time (eating reunion dinner while watching the Spring Festival Gala). Students sometimes pick `虽然…但是…` (contrast) or `因为…所以…` (cause/effect), which change the logic completely.",
        hints: [
          "Both actions — eating dinner and watching TV — happen simultaneously.",
          "Look for the repeated two-character pattern meaning 'while doing A, also doing B'.",
        ],
      },
      {
        id: "chinese-festivals-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "festival-comparisons-writing",
        question: "Which pair of verbs correctly fills the future-plan slot in `明年端午节，我___跟爸爸一起学包粽子`?",
        options: [
          "过 / 了",
          "没 / 别",
          "象征 / 纪念",
          "打算 / 想",
        ],
        answerIndex: 3,
        explanation:
          "`打算` (dǎsuàn — plan to) and `想` (xiǎng — want to / would like to) introduce future intentions after `明年` (next year). `过`/`了` mark past aspect, `没`/`别` are negators, and `象征`/`纪念` mean symbolise/commemorate.",
        hints: [
          "Spot the future time phrase 明年端午节 (next Dragon Boat Festival).",
          "Choose verbs that express an intention or plan for the future.",
        ],
      },
      {
        id: "chinese-festivals-m5-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "festival-comparisons-writing",
        question: "What is the Mandarin name for **Gardens by the Bay**, a signature Singapore venue for Mid-Autumn lanterns?",
        options: [
          "牛车水 (Niúchēshuǐ)",
          "滨海湾花园 (Bīnhǎiwān Huāyuán)",
          "春到河畔 (Chūndào Hépàn)",
          "汨罗江 (Mìluójiāng)",
        ],
        answerIndex: 1,
        explanation:
          "`滨海湾花园` (Bīnhǎiwān Huāyuán — literally 'Marina Bay Garden') is Singapore's Gardens by the Bay. Do not confuse it with `牛车水` (Chinatown), `春到河畔` (River Hongbao), or `汨罗江` (the ancient Miluo River in the `屈原` story).",
        hints: [
          "Look for 滨海湾 (Marina Bay) + 花园 (garden).",
          "Eliminate 牛车水 (Chinatown) and 汨罗江 (a river in China).",
        ],
      },
      {
        id: "chinese-festivals-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Which sentence uses `得多` (de duō — 'much more') accurately inside a `比` festival comparison?",
        options: [
          "春节比端午节得多热闹。",
          "春节比端午节很热闹得多。",
          "春节比端午节热闹得多。",
          "春节比端午节非常热闹。",
        ],
        answerIndex: 2,
        explanation:
          "In a `比` comparison, `得多` ('much more') MUST go directly **after** the adjective (`A 比 B + Adjective + 得多`), with NO `很` or `非常` before the adjective: `春节比端午节热闹得多`. Placing `得多` before the adjective or keeping `很` breaks the pattern.",
        hints: [
          "Remember two rules for 比: never insert 很/非常, and put 得多 AFTER the adjective.",
          "Check the exact position of 热闹 relative to 得多.",
        ],
      },
      {
        id: "chinese-festivals-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "A student writes `*去年除夕，我们吃年夜饭在外婆家了*`. Which rewrite fixes the STPVO word order cleanly?",
        options: [
          "我们去年除夕吃了年夜饭在外婆家。",
          "去年除夕，我们在外婆家吃了年夜饭。",
          "在外婆家去年除夕我们吃年夜饭了。",
          "去年除夕，我们吃了在外婆家年夜饭。",
        ],
        answerIndex: 1,
        explanation:
          "`去年除夕，我们在外婆家吃了年夜饭` follows strict STPVO order: Time (`去年除夕`) + Subject (`我们`) + Place (`在外婆家`) + Verb + `了` + Object (`吃了年夜饭`). Placing `在外婆家` after the verb or splitting `吃了` from `年夜饭` copies English order incorrectly.",
        hints: [
          "In Mandarin, 在 + Place ALWAYS sits BEFORE the main verb (吃).",
          "Keep Verb + 了 + Object (吃了年夜饭) smoothly together at the end.",
        ],
      },
      {
        id: "chinese-festivals-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Which sentence accurately translates: **'I have never watched a dragon boat race at Marina Bay before.'**",
        options: [
          "我以前从来没在滨海湾看过龙舟比赛。",
          "我以前从来不看过龙舟比赛在滨海湾。",
          "我以前从来没在滨海湾看了龙舟比赛。",
          "我以前在滨海湾没看龙舟比赛了。",
        ],
        answerIndex: 0,
        explanation:
          "Negating past life experience uses `从来没(有) + [Place] + Verb + 过 + Object`: `我以前从来没在滨海湾看过龙舟比赛`. Unlike `了` (which drops after `没`), `过` STAYS in negative experiential sentences — and never use `不` before `看过` or stack `没…了`.",
        hints: [
          "Experiential negation uses 从来没(有) + Verb + 过 — never 不…过 or 没…了!",
          "Check that 在滨海湾 stays BEFORE the verb 看过.",
        ],
      },
      {
        id: "chinese-festivals-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Read: `端午节没有春节那么长，但是也很有意思。` What does the first clause mean?",
        options: [
          "Dragon Boat Festival is much longer than Spring Festival",
          "Spring Festival does not have as many customs as Dragon Boat",
          "Dragon Boat Festival has no meaning compared with Spring Festival",
          "Dragon Boat Festival is not as long as Spring Festival",
        ],
        answerIndex: 3,
        explanation:
          "`X 没有 Y (那么) + Adjective` means 'X is not as [adj] as Y': here `端午节` is not as long (`长`) as `春节`. Watch the trap of misreading `没有` literally as 'does not have' or reversing which festival is longer.",
        hints: [
          "Identify the first festival (端午节), the second festival (春节), and the adjective 长 (cháng — long).",
          "Translate X 没有 Y 那么 + adj as 'X is not as [adj] as Y'.",
        ],
      },
      {
        id: "chinese-festivals-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "A Year 9 student writes: `*虽然元宵节没有公共假期，所以我还是去公园看花灯了。*` Which single edit repairs the sentence?",
        options: [
          "Replace 还是 with 很 before 去公园",
          "Replace 虽然 with 一边 at the start",
          "Replace 所以 with 但是 to complete 虽然…但是…",
          "Replace 没有 with 不比 in the first clause",
        ],
        answerIndex: 2,
        explanation:
          "`虽然` (although) MUST pair with `但是` or `可是` (but/yet), NEVER with `所以` (therefore): `虽然元宵节没有公共假期，但是我还是去公园看花灯了`. Mixing `虽然…所以…` is a frequent connective error in IGCSE essays.",
        hints: [
          "Check the paired connective frame spanning both clauses: 虽然 (although) + ___.",
          "Which word means 'but / however' and pairs legally with 虽然?",
        ],
      },
      {
        id: "chinese-festivals-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Compare (1) `我以前吃过粽子` and (2) `去年端午节我吃了两个粽子`. What is the grammatical difference between `过` and `了`?",
        options: [
          "过 marks past life experience ('have ever tried'); 了 marks one specific completed occasion",
          "过 marks a future plan for next year; 了 marks a repeated weekly habit",
          "过 is used only in negative sentences; 了 is used only in questions",
          "过 and 了 are completely identical and can swap places with no change",
        ],
        answerIndex: 0,
        explanation:
          "`吃过粽子` with `以前` tells us the speaker has the life experience of trying zongzi at least once, whereas `去年端午节我吃了两个粽子` narrates a specific completed event and quantity (`两个`) on a named occasion. Treating `了` and `过` as interchangeable causes awkward phrasing.",
        hints: [
          "Look at the time cues: 以前 (previously/ever) vs 去年端午节 (last Dragon Boat Festival) + 两个 (two).",
          "Which particle means 'have ever experienced', and which narrates a specific completed action?",
        ],
      },
      {
        id: "chinese-festivals-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question: "Which sentence uses `先…然后…` accurately to put Spring Festival customs in authentic chronological order?",
        options: [
          "正月初一我们先吃年夜饭，然后除夕晚上大扫除。",
          "除夕晚上我们先去外婆家拜年，然后正月初一扫地。",
          "正月十五我们先贴春联，然后除夕那天猜灯谜。",
          "除夕之前我们先大扫除，然后除夕晚上吃年夜饭。",
        ],
        answerIndex: 3,
        explanation:
          "Families do thorough cleaning (`大扫除`) **before** New Year's Eve (`除夕之前`), and then gather for the reunion dinner (`吃年夜饭`) on `除夕晚上`. Sweeping on `正月初一` or putting `年夜饭` on Day 1 contradicts Chinese custom.",
        hints: [
          "Check BOTH cultural timing and the sequence markers 先 (first) → 然后 (then).",
          "Remember: 大扫除 must happen BEFORE 正月初一, and 年夜饭 is on 除夕!",
        ],
      },
      {
        id: "chinese-festivals-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Why is `*我喜欢春节比中秋节*` ungrammatical, and how do you say 'I prefer Spring Festival to Mid-Autumn Festival' naturally?",
        options: [
          "Drop 比 and write 我喜欢春节很中秋节",
          "Place the comparison first: 跟中秋节比起来，我更喜欢春节",
          "Add 很 after 比: 我喜欢春节比中秋节很喜欢",
          "Replace 喜欢 with 纪念: 我纪念春节比中秋节",
        ],
        answerIndex: 1,
        explanation:
          "Unlike English 'I like A more than B', Mandarin does not put a verb like `喜欢` before `比`. Put the comparison phrase first with `跟 B 比起来，我更喜欢 A` (Compared with B, I like A more). Students often fall into the English word-order trap `*喜欢 A 比 B*`.",
        hints: [
          "In Mandarin, comparison phrases precede the verb/adjective predicate.",
          "Look for 跟…比起来 + 更喜欢 (compared with…, I like… more).",
        ],
      },
      {
        id: "chinese-festivals-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question: "Which sentence arranges Time, Subject + Companion (`和家人`), Place (`在公园里`), and Verb (`赏月、提灯笼`) in natural Mandarin order?",
        options: [
          "每年中秋节晚上，我和家人在公园里一起赏月、提灯笼。",
          "每年中秋节晚上，我赏月、提灯笼在公园里和家人一起。",
          "在公园里每年中秋节晚上，我一起赏月、提灯笼和家人。",
          "每年中秋节晚上，我在公园里赏月、提灯笼和家人一起。",
        ],
        answerIndex: 0,
        explanation:
          "Mandarin places Time (`每年中秋节晚上`), Subject + Companion (`我和家人`), Place (`在公园里`), and Adverb (`一起`) **all before** the verb phrase (`赏月、提灯笼`). Putting `在公园里` or `和家人` after the verb is a classic English-order trap.",
        hints: [
          "Keep BOTH the companion (和家人) and the location (在公园里) BEFORE the verb.",
          "Check STPVO from left to right: Time → Subject/Companion → Place → Verb.",
        ],
      },
      {
        id: "chinese-festivals-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question: "What exact grammar mistake appears in `*去年中秋节，我没吃了冰皮月饼*`?",
        options: [
          "去年 cannot be used with a Chinese festival name",
          "没 should be changed to 不 before a past action",
          "了 must be dropped when negating a past action with 没",
          "冰皮月饼 can only be used with the particle 过",
        ],
        answerIndex: 2,
        explanation:
          "When negating a past action with `没(有)`, you MUST drop `了`: `去年中秋节，我没吃冰皮月饼`. Writing `*没吃了*` is explicitly listed in Exam Mistakes because `没` (did not happen) contradicts `了` (completed).",
        hints: [
          "Look closely at the two markers sitting around the verb 吃: 没 and 了.",
          "Can a single clause state that an action both did NOT happen (没) and WAS completed (了)?",
        ],
      },
      {
        id: "chinese-festivals-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question: "Which sentence uses `为了` (wèile — 'in order to') accurately to explain a festival's historical origin?",
        options: [
          "为了纪念嫦娥，人们在农历五月初五划龙舟、吃粽子。",
          "为了纪念屈原，人们在农历正月十五猜灯谜、吃汤圆。",
          "为了象征好运，人们在农历八月十五给长辈发红包。",
          "为了纪念爱国诗人屈原，人们在农历五月初五划龙舟、吃粽子。",
        ],
        answerIndex: 3,
        explanation:
          "`为了纪念爱国诗人屈原，人们在农历五月初五划龙舟、吃粽子` aligns the purpose (`为了纪念屈原`), lunar date (`五月初五`), and customs (`划龙舟、吃粽子`) accurately. The distractors scramble `嫦娥`, `正月十五`, and `发红包` across the wrong festivals.",
        hints: [
          "Check every single link: person commemorated, lunar date, and customs.",
          "Match 屈原 strictly with 五月初五, 划龙舟, and 粽子.",
        ],
      },
      {
        id: "chinese-festivals-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question: "Which sentence smoothly combines `不但…而且…` ('not only… but also…') with accurate cultural symbolism?",
        options: [
          "春节不但非常热闹，但是红色象征好运和快乐。",
          "春节不但非常热闹，而且红色和年糕都象征好运和进步。",
          "春节不但比端午节很热闹，而且红色纪念好运和快乐。",
          "春节虽然非常热闹，而且红色和年糕都象征好运。",
        ],
        answerIndex: 1,
        explanation:
          "`春节不但非常热闹，而且红色和年糕都象征好运和进步` pairs `不但` cleanly with `而且` and uses `象征` accurately for symbolic meanings. The distractors break the paired connective (`*不但…但是*`, `*虽然…而且*`), insert illegal `*比…很*`, or misuse `纪念` for colours.",
        hints: [
          "Verify the exact connective pair: 不但 MUST match with 而且.",
          "Check that symbolism uses 象征 (not 纪念) and there is no illegal *比…很*.",
        ],
      },
      {
        id: "chinese-festivals-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question: "How do you negate `去年元宵节，我去牛车水猜灯谜了` ('Last Lantern Festival I went to Chinatown to guess riddles') without ANY grammar error?",
        options: [
          "去年元宵节，我没去牛车水猜灯谜了。",
          "去年元宵节，我不去牛车水猜灯谜了。",
          "我没去牛车水猜灯谜去年元宵节。",
          "去年元宵节，我没去牛车水猜灯谜。",
        ],
        answerIndex: 3,
        explanation:
          "Negating a past event replaces `了` with `没` before the verb while keeping STPVO order: `去年元宵节，我没去牛车水猜灯谜`. Keeping `了` (`*没…了*`), switching to `不`, or moving `去年元宵节` to the end are all classic errors.",
        hints: [
          "Keep Time (去年元宵节) at the start, use 没 before 去, and DROP the past 了!",
          "Eliminate any option that keeps 了 or puts the time phrase at the very end.",
        ],
      },
      {
        id: "chinese-festivals-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question:
          "Read: `跟我弟弟比起来，我更喜欢中秋节，因为中秋节没有春节那么吵，全家人可以安静地赏月、聊天儿。` What does the writer convey?",
        options: [
          "Compared with their younger brother, the writer prefers quieter Mid-Autumn evenings",
          "The writer thinks Mid-Autumn Festival is much noisier than Spring Festival",
          "The younger brother refuses to eat mooncakes or chat with the family",
          "Neither sibling enjoys celebrating Chinese festivals in Singapore",
        ],
        answerIndex: 0,
        explanation:
          "`跟我弟弟比起来，我更喜欢中秋节` means 'Compared with my younger brother, I prefer Mid-Autumn Festival', justified by `没有春节那么吵` (not as noisy as Spring Festival) and `安静地赏月、聊天儿` (quietly admiring the moon and chatting). Notice `没有…那么吵` means LESS noisy, not noisier!",
        hints: [
          "Translate 没有春节那么吵 carefully: 吵 (chǎo) = noisy.",
          "Look at 安静地 (ānjìng de — quietly) to see what atmosphere the writer prefers.",
        ],
      },
      {
        id: "chinese-festivals-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question: "Which mini-paragraph combines ALL THREE IGCSE time frames (past, present opinion, future plan) with ZERO grammar errors?",
        options: [
          "去年中秋节我在公园赏了月；我觉得中秋节比春节很安静；明年打算看花灯。",
          "去年中秋节我在公园赏了月；我觉得中秋节很有意思；明年我打算去滨海湾花园看花灯。",
          "去年中秋节我打算在公园赏月；我觉得中秋节很有意思；明年我赏了月。",
          "去年中秋节我没赏了月在公园；我觉得中秋节很有意思；明年我吃过月饼。",
        ],
        answerIndex: 1,
        explanation:
          "Only `去年中秋节我在公园赏了月；我觉得中秋节很有意思；明年我打算去滨海湾花园看花灯` aligns all three frames cleanly (`去年…了` past, `我觉得…` present opinion, `明年…打算` future) with proper STPVO order. The others include `*比…很*`, swapped past/future markers, or `*没赏了月在公园*`.",
        hints: [
          "Audit all three clauses one by one: past (去年 + 了), present opinion, future (明年 + 打算).",
          "Watch closely for sneaky traps like *比…很*, *没…了*, or *明年…过*.",
        ],
      },
      {
        id: "chinese-festivals-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question: "A Year 9 student writes: `今年春节，我和朋友去牛车水买春联，还吃了年糕，因为年糕很甜。` Which addition MOST effectively upgrades this to Band A IGCSE quality?",
        options: [
          "Repeating 很甜 three times to emphasise how much they enjoy rice cake",
          "Removing 牛车水 so the sentence sounds more general and less local",
          "Adding a 象征 cultural explanation (如年糕象征年年高升) plus a future plan with 打算",
          "Adding 了 after 没 to show more complex grammar particles in the essay",
        ],
        answerIndex: 2,
        explanation:
          "IGCSE 0547 top-band writing rewards cultural awareness (`象征年年高升`), local detail (`牛车水`), and varied time frames (`明年打算…`). Repeating basic adjectives, cutting Singapore detail, or writing ungrammatical `*没…了*` lowers your score.",
        hints: [
          "Think about the 4-step IGCSE Festival Writing Blueprint from the guide.",
          "What turns a plain list of activities into a Band A cultural explanation?",
        ],
      },
    ],
  },
  {
    id: "chinese-festivals-m6",
    title: "MCQ Paper 6 — IGCSE Passages, Singapore Contexts & Cultural Reasoning",
    questions: [
      {
        id: "chinese-festivals-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "spring-festival",
        question:
          "Read the family message: `明天就是除夕了！别忘了帮爸爸在大门两边贴春联，还要把“福”字倒着贴。` What TWO doorway tasks are requested?",
        options: [
          "Paste couplets on both sides of the front door and stick 福 upside down",
          "Sweep the front doorway on Day 1 and hang mugwort leaves above it",
          "Hang glowing rabbit lanterns on the balcony and light firecrackers",
          "Leave a bowl of sticky rice balls outside the door before midnight",
        ],
        answerIndex: 0,
        explanation:
          "`在大门两边贴春联` means pasting Spring couplets on both sides of the front door, and `把“福”字倒着贴` means pasting the character `福` upside down (so `福倒了` puns with `福到了`). Do not confuse this with `端午节` mugwort (`挂艾草`) or `元宵节` rice balls.",
        hints: [
          "Focus on the two actions after 别忘了 (don't forget to): 贴春联 and 把“福”字倒着贴.",
          "倒着 (dàozhe) means 'upside down'.",
        ],
      },
      {
        id: "chinese-festivals-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dragon-boat-lantern",
        question:
          "Read the community poster: `新加坡龙舟赛！时间：农历五月初五上午九点；地点：滨海湾。欢迎大家免费观赛，现场还有免费粽子品尝！` Which statement is TRUE?",
        options: [
          "The race takes place in Chinatown at nine o'clock at night",
          "Spectators must buy tickets and receive free snow-skin mooncakes",
          "The race is at Marina Bay at 9 a.m. on lunar 5/5 with free zongzi",
          "The event celebrates Mid-Autumn Festival on the 15th lunar evening",
        ],
        answerIndex: 2,
        explanation:
          "Every detail matches the poster: `农历五月初五上午九点` (9 a.m. on lunar 5/5), `滨海湾` (Marina Bay), `免费观赛` (free admission), and `免费粽子品尝` (free zongzi tasting). Watch for traps flipping `上午` (a.m.) to night or swapping `滨海湾` with `牛车水`.",
        hints: [
          "Check all four details on the poster: date (五月初五), time (上午九点), place (滨海湾), and food (粽子).",
          "免费 (miǎnfèi) means 'free of charge'.",
        ],
      },
      {
        id: "chinese-festivals-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "mid-autumn-festival",
        question:
          "Read the dialogue: `小红：中秋节快到了，你买了什么月饼？ 小明：我买了一盒传统莲蓉月饼送给爷爷，又买了一盒冰皮月饼留给自己吃。` Who are the snow-skin mooncakes for?",
        options: [
          "Xiaoming's grandfather",
          "Xiaoming himself",
          "Xiaohong's family",
          "Their Mandarin teacher",
        ],
        answerIndex: 1,
        explanation:
          "Xiaoming bought traditional lotus-paste mooncakes (`传统莲蓉月饼`) to gift to his grandfather (`送给爷爷`), and snow-skin mooncakes (`冰皮月饼`) to keep for himself (`留给自己吃`). Reading quickly can easily mix up which box goes to Grandpa!",
        hints: [
          "Track both boxes carefully: 送给爷爷 (gift to Grandpa) vs 留给自己吃 (keep for oneself).",
          "Match 冰皮月饼 with the clause right after it.",
        ],
      },
      {
        id: "chinese-festivals-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "dragon-boat-lantern",
        question:
          "Read the cultural clue card: `这个节日是春节的最后一天。晚上街上挂满五颜六色的花灯，人们一边看灯，一边猜谜语，还会吃甜甜的糯米圆子。` Which festival is described?",
        options: [
          "除夕 (chúxī — New Year's Eve)",
          "端午节 (Duānwǔjié — Dragon Boat Festival)",
          "中秋节 (Zhōngqiūjié — Mid-Autumn Festival)",
          "元宵节 (Yuánxiāojié — Lantern Festival)",
        ],
        answerIndex: 3,
        explanation:
          "Every clue identifies `元宵节` (Lantern Festival): the final day of Spring Festival (`春节的最后一天`), colourful lantern displays (`花灯`), guessing riddles (`猜谜语` / `猜灯谜`), and sweet glutinous rice balls (`甜甜的糯米圆子` = `汤圆`). Students sometimes jump to `中秋节` upon seeing `花灯`—always check ALL clues!",
        hints: [
          "Notice the opening clue: 春节的最后一天 (the final day of Spring Festival).",
          "Sweet glutinous rice balls (糯米圆子) + riddles (猜谜语) point uniquely to one festival.",
        ],
      },
      {
        id: "chinese-festivals-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question:
          "Read: `正月初二，我们带着一对又大又甜的橘子去外婆家拜年。一进门，我和妹妹就对外婆说：“新年快乐，身体健康！”` Why did they bring a pair of oranges and offer that second blessing?",
        options: [
          "Oranges are required for making northern dumplings, and the greeting wishes exam success",
          "Oranges commemorate an ancient poet, and the greeting celebrates the autumn moon",
          "A pair of oranges puns with double luck (橘/吉), and 身体健康 respectfully wishes Grandma good health",
          "Two oranges replace giving red packets to elders, and 身体健康 wishes wealth",
        ],
        answerIndex: 2,
        explanation:
          "Bringing `一对橘子` (two mandarin oranges) when going to `拜年` symbolises double good fortune (`橘` puns with `吉` in `大吉大利`), and `身体健康` respectfully wishes older relatives good health. Watch out for distractors swapping `身体健康` with `恭喜发财` (wealth).",
        hints: [
          "Link 橘子 (júzi) to the auspicious homophone 吉 (jí — luck) and 大吉大利.",
          "Translate 身体健康 (shēntǐ jiànkāng) literally to verify what it wishes Grandma.",
        ],
      },
      {
        id: "chinese-festivals-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question:
          "Read: `妹妹最喜欢听嫦娥奔月的故事，特别是玉兔在月宫里陪着嫦娥的那一段。她问妈妈：“月亮上真的有兔子吗？”` Which part of the legend fascinates the younger sister most?",
        options: [
          "The Jade Rabbit keeping Chang'e company in the Moon Palace",
          "Hou Yi shooting down nine scorching suns across the sky",
          "Villagers tossing bamboo-wrapped rice dumplings into a river",
          "People setting off red firecrackers to scare away a monster",
        ],
        answerIndex: 0,
        explanation:
          "`特别是玉兔在月宫里陪着嫦娥的那一段` means 'especially the part where the Jade Rabbit (`玉兔`) accompanies (`陪着`) Chang'e in the Moon Palace (`月宫`)'. Students who spot `嫦娥奔月` without reading the second clause often pick Hou Yi shooting suns by mistake.",
        hints: [
          "Look closely at the clause starting with 特别是 (tèbié shì — especially).",
          "Identify 玉兔 (Yùtù), 月宫 (Moon Palace), and 陪着 (accompanying).",
        ],
      },
      {
        id: "chinese-festivals-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question:
          "Read: `在新加坡，我们家虽然是南方人，但是去年除夕妈妈第一次试着包北方饺子。虽然形状不太像元宝，但是味道好极了！` What happened last New Year's Eve?",
        options: [
          "The family refused to eat dumplings because they are southern Chinese",
          "Mum tried wrapping northern dumplings for the first time and they tasted delicious",
          "The dumplings looked exactly like gold ingots but tasted far too salty",
          "They bought ready-made rice cakes in Chinatown instead of cooking",
        ],
        answerIndex: 1,
        explanation:
          "Using two `虽然…但是…` contrasts, the writer explains that although their family has southern roots (`南方人`), Mum tried wrapping northern `饺子` for the first time (`第一次试着包`), and although the shape didn't quite look like gold ingots (`不太像元宝`), the taste was wonderful (`味道好极了`).",
        hints: [
          "Read the clauses AFTER both 但是 (dànshì) markers for the key facts.",
          "味道好极了 (wèidào hǎo jíle) means 'the flavour was terrific'!",
        ],
      },
      {
        id: "chinese-festivals-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question:
          "Read: `元宵节那天晚上，我在公园里猜对了三个灯谜，赢得了一盏小兔子花灯。虽然没有赢得大奖，但是我觉得非常有成就感！` What did the writer win at the park?",
        options: [
          "The top grand prize for guessing every riddle in the park",
          "Three boxes of sweet sesame tangyuan to share with classmates",
          "Free tickets to watch the Marina Bay dragon boat regatta",
          "A small rabbit-shaped lantern after solving three lantern riddles",
        ],
        answerIndex: 3,
        explanation:
          "`猜对了三个灯谜，赢得了一盏小兔子花灯` means they guessed three lantern riddles correctly and won one (`一盏`, note the lantern measure word `盏`!) small rabbit lantern — NOT the grand prize (`没有赢得大奖`).",
        hints: [
          "Check what follows 赢得了 (yíngdéle — won) and notice 没有赢得大奖 (did not win the grand prize).",
          "小兔子花灯 = small rabbit lantern.",
        ],
      },
      {
        id: "chinese-festivals-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question:
          "Read: `在新加坡，春节期间很多餐馆和商店在初一、初二都会关门休息，所以家里要提前买好年糕、橘子和鱼生材料。` Why do families shop ahead of time?",
        options: [
          "Because Chinatown only opens its markets during Dragon Boat Festival",
          "Because many restaurants and shops close on Days 1 and 2 of CNY",
          "Because selling mandarin oranges is prohibited after New Year's Eve",
          "Because families leave Singapore for two weeks every Lunar New Year",
        ],
        answerIndex: 1,
        explanation:
          "`很多餐馆和商店在初一、初二都会关门休息` means many restaurants and shops close to rest during the two-day `春节` public holiday (`初一、初二`), so families buy `年糕`, `橘子`, and `鱼生` ingredients in advance (`提前买好`).",
        hints: [
          "Find the reason clause before 所以 (suǒyǐ — therefore).",
          "关门休息 (guānmén xiūxi) means 'close doors and rest'.",
        ],
      },
      {
        id: "chinese-festivals-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question:
          "Read: `每年中秋节前两三个星期，新加坡的商场就已经摆满了各种月饼礼盒。很多人买月饼不只是为了自己吃，更是为了送给亲戚和朋友表达祝福。` What Singapore custom is highlighted here?",
        options: [
          "Eating mooncakes exclusively on the morning of 正月初一",
          "Wrapping mooncakes in bamboo leaves before steaming them",
          "Gifting mooncake boxes weeks early to send good wishes to others",
          "Waiting until after 八月十五 to buy discounted mooncake tins",
        ],
        answerIndex: 2,
        explanation:
          "`不只是为了自己吃，更是为了送给亲戚和朋友表达祝福` ('not only to eat oneself, even more to gift to relatives and friends to express good wishes') explains why Singapore malls display `月饼礼盒` (mooncake gift boxes) two to three weeks before Mid-Autumn.",
        hints: [
          "Look at the structure 不只是…更是… (not only… even more…).",
          "送给亲戚和朋友表达祝福 = gift to relatives and friends to convey blessings.",
        ],
      },
      {
        id: "chinese-festivals-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question:
          "Read: `舞狮表演开始了！锣鼓声响彻牛车水，两头红色和金色的狮子跳来跳去，大家拍手叫好，现场热热闹闹的。` What details create the festive atmosphere in this passage?",
        options: [
          "Loud gongs and drums, leaping red-and-gold lions, and cheering crowds in Chinatown",
          "Quiet moonlight over a calm lake while families sip hot green tea",
          "Rowers paddling colourful boats in unison along Bedok Reservoir",
          "Children sitting silently in a circle solving written paper riddles",
        ],
        answerIndex: 0,
        explanation:
          "The passage paints a vibrant `牛车水` (Chinatown) `舞狮表演` (lion dance): booming gongs and drums (`锣鼓声`), leaping red-and-gold lions (`跳来跳去`), and cheering crowds (`拍手叫好`, `热热闹闹`). Do not mix these cues with Mid-Autumn calm or Dragon Boat paddling.",
        hints: [
          "Spot the key words 舞狮 (lion dance), 锣鼓声 (gong and drum sounds), 牛车水 (Chinatown), and 热热闹闹 (lively).",
          "Eliminate scenes describing quiet tea drinking, rowing, or riddles.",
        ],
      },
      {
        id: "chinese-festivals-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "dragon-boat-lantern",
        question:
          "Read the dialogue: `安娜：你吃过咸肉粽子还是甜豆沙粽子？ 伟明：两种我都吃过！不过跟甜粽子比起来，我更喜欢加了蛋黄的咸粽子。` Which statement about Weiming is accurate?",
        options: [
          "He has never tried either savoury or sweet zongzi before",
          "He prefers sweet red-bean zongzi over savoury meat zongzi",
          "He dislikes salted egg yolk inside any traditional Chinese food",
          "He has tried both types and prefers savoury zongzi with egg yolk",
        ],
        answerIndex: 3,
        explanation:
          "Weiming says `两种我都吃过` (I have eaten both types!) and uses `跟甜粽子比起来，我更喜欢加了蛋黄的咸粽子` (compared with sweet zongzi, I prefer savoury zongzi with egg yolk added). Watch the trap of missing `更喜欢` and flipping his preference.",
        hints: [
          "Notice 两种我都吃过 (I have eaten both kinds).",
          "In 跟 A 比起来，我更喜欢 B, which item does the speaker prefer — A or B?",
        ],
      },
      {
        id: "chinese-festivals-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "spring-festival",
        question:
          "Read: `学校的中国文化周请来了书法老师教我们写春联。我写了一副“新年快乐，万事如意”，虽然毛笔字还不够漂亮，但是爸爸还是把它贴在了书房门口。` What did Dad do with the writer's couplet?",
        options: [
          "He returned it to the calligraphy teacher to be rewritten neatly",
          "He hung it upside down on the main front door like a 福 character",
          "He pasted it by the study room doorway even though the brushwork wasn't perfect",
          "He threw it away during the house clean before New Year's Eve",
        ],
        answerIndex: 2,
        explanation:
          "`虽然毛笔字还不够漂亮，但是爸爸还是把它贴在了书房门口` means although the brush calligraphy (`毛笔字`) wasn't very pretty yet, Dad still pasted (`贴在了`) it on the doorway of the study room (`书房门口`). Watch `书房门口` vs front door upside-down `福`!",
        hints: [
          "Read the clause after 但是 (dànshì) carefully: 爸爸还是把它贴在了书房门口.",
          "书房 (shūfáng) = study room; 贴 (tiē) = paste.",
        ],
      },
      {
        id: "chinese-festivals-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "festival-comparisons-writing",
        question:
          "Read: `新加坡的春节虽然不像中国北方那样下雪、很冷，但是牛车水的巨型生肖花灯和全家捞鱼生的热闹气氛，一点儿也不输给北方！` What is the writer's attitude towards Singapore's Spring Festival?",
        options: [
          "It feels dull and quiet without snowy winter weather",
          "Despite having no snow, its zodiac lanterns and yusheng make it just as lively",
          "Northern China has no lively Spring Festival customs compared with Singapore",
          "Chinatown only displays zodiac lanterns when temperatures drop",
        ],
        answerIndex: 1,
        explanation:
          "`一点儿也不输给北方` ('does not lose to the north at all — is every bit as lively!') shows pride in Singapore's tropical Spring Festival: Chinatown's giant zodiac lanterns (`巨型生肖花灯`) and family yusheng tossing (`全家捞鱼生`).",
        hints: [
          "Focus on the contrast in 虽然…但是…: the second half holds the writer's true opinion.",
          "一点儿也不输给 means 'is not outdone at all / is just as good as'.",
        ],
      },
      {
        id: "chinese-festivals-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mid-autumn-festival",
        question:
          "Evaluate this Year 9 paragraph: `中秋节在八月十五，元宵节在正月十五。两个节日晚上都能看到圆圆的月亮和漂亮的花灯，但是中秋节吃月饼，元宵节吃汤圆。` What makes it effective?",
        options: [
          "It accurately captures both shared full-moon features and the exact food contrast",
          "It explains how both lunar 15th festivals commemorate the poet 屈原",
          "It uses 比…更… to prove that Mid-Autumn is noisier than Lantern Festival",
          "It combines a past narration using 了 with a future plan using 打算",
        ],
        answerIndex: 0,
        explanation:
          "The paragraph cleanly nails the two lunar dates (`八月十五` vs `正月十五`), their shared features (`圆圆的月亮` and `花灯`), and their crucial food contrast (`月饼` vs `汤圆`). None of `屈原`, `比…更…`, `了`, or `打算` appear in this text!",
        hints: [
          "Read ONLY what is actually written in the Chinese text — avoid assuming extra details.",
          "Notice the structure: shared feature (两个节日…都能…) followed by contrast (但是…).",
        ],
      },
      {
        id: "chinese-festivals-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "spring-festival",
        question:
          "Read: `年夜饭的最后一道菜是清蒸鱼。外婆笑着提醒大家：“别把鱼全部吃完，留一点儿到明天！”` What cultural reasoning explains Grandma's reminder?",
        options: [
          "Leftover fish must be tossed into a river to honour 屈原",
          "Eating any fish on New Year's Eve is considered unlucky",
          "Grandma wanted to save the fish to stuff inside mooncakes",
          "Leaving a little fish (鱼) overnight symbolises carrying surplus (余) into the new year",
        ],
        answerIndex: 3,
        explanation:
          "Leaving a small portion of fish (`留一点儿到明天`) literally enacts the homophone blessing `年年有余` (`鱼` yú fish = `余` yú surplus), wishing the household leftover abundance carrying into the new year. Students sometimes confuse `鱼` here with the `屈原` river story.",
        hints: [
          "Connect 别把鱼全部吃完，留一点儿 (don't finish all the fish, leave a little) to a famous 4-character pun.",
          "Think about the homophone pair 鱼 (yú) and 余 (yú).",
        ],
      },
      {
        id: "chinese-festivals-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "dragon-boat-lantern",
        question:
          "Read: `今年端午节，学校组织我们去勿洛蓄水池看龙舟比赛。队员们跟着鼓声整齐地划着龙舟，岸上的观众大声加油，让我真正体会到了团结合作的精神。` Beyond history, what value impressed the writer?",
        options: [
          "The quiet solitude of admiring the autumn moon alone",
          "The spirit of unity and teamwork shown by rowers paddling in unison",
          "The excitement of staying awake past midnight on New Year's Eve",
          "The politeness of exchanging mandarin oranges with elders",
        ],
        answerIndex: 1,
        explanation:
          "`让我真正体会到了团结合作的精神` means 'made me truly appreciate the spirit of unity and teamwork (`团结合作`)' as teammates paddled in sync to the drums (`跟着鼓声整齐地划着龙舟`) while spectators cheered (`大声加油`).",
        hints: [
          "Focus on the final clause: 体会到了团结合作的精神.",
          "整齐地划着龙舟 = rowing dragon boats neatly in unison.",
        ],
      },
      {
        id: "chinese-festivals-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question:
          "Read the diary entry: `去年元宵节因为要准备考试，我没去牛车水看花灯，觉得很遗憾。明年元宵节，我一定先写完作业，然后跟同学一起去赏灯、猜灯谜、吃汤圆！` Which summary is 100% accurate?",
        options: [
          "They missed Chinatown's lanterns last year due to exams and plan to finish homework early next year",
          "They went to Chinatown last Lantern Festival and felt bored by the riddles",
          "They plan to skip next year's Lantern Festival in order to prepare for exams",
          "They failed their Chinese exam because they spent Lantern Festival eating tangyuan",
        ],
        answerIndex: 0,
        explanation:
          "Last year (`去年`), exam prep (`准备考试`) stopped the writer from going (`没去牛车水看花灯`), leaving them regretful (`很遗憾`). Next year (`明年`), they intend to finish homework first (`先写完作业`) and then join classmates to view lanterns, guess riddles, and eat `汤圆`.",
        hints: [
          "Track the two time frames carefully: 去年…没去…很遗憾 vs 明年…先写完作业，然后….",
          "遗憾 (yíhàn) means 'regretful / a pity'.",
        ],
      },
      {
        id: "chinese-festivals-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mid-autumn-festival",
        question:
          "Read: `虽然爸爸今年去北京出差，没能回新加坡过中秋节，但是我们在八月十五晚上同时看着同一轮明月，一边吃月饼一边视频聊天，感觉心还是紧紧连在一起的。` Which cultural theme does this passage illustrate?",
        options: [
          "Driving away bad luck with loud firecrackers and red couplets",
          "Commemorating a patriotic poet through competitive water sports",
          "Finishing thorough housecleaning before the lunar new year begins",
          "Family togetherness (团圆) transcending distance beneath the same full moon",
        ],
        answerIndex: 3,
        explanation:
          "Even though Dad is away in Beijing on a business trip (`去北京出差`), sharing the same full moon (`同一轮明月`), eating mooncakes, and video-chatting (`视频聊天`) keeps their hearts closely linked (`心还是紧紧连在一起的`) — the essence of Mid-Autumn `团圆`.",
        hints: [
          "Look at 同一轮明月 (the very same bright moon) and 心还是紧紧连在一起的 (hearts still closely connected).",
          "Which Mid-Autumn core concept represents family unity?",
        ],
      },
      {
        id: "chinese-festivals-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "festival-comparisons-writing",
        question:
          "An IGCSE examiner praises an essay ending: `中国传统节日不只是吃美食、放假的好机会，更让我们记住历史故事，珍惜和家人团聚的时光。` Why does this conclusion earn top marks?",
        options: [
          "It replaces Simplified characters with Traditional forms to look formal",
          "It focuses solely on listing snack flavours and public holiday dates",
          "It rises beyond food and holidays to reflect thoughtfully on heritage and family bonds",
          "It copies English sentence order word-for-word so it is easy to translate",
        ],
        answerIndex: 2,
        explanation:
          "Using `不只是…更…` ('not merely… even more…'), the conclusion elevates the essay from basic food/holiday listing to mature cultural reflection on historical stories (`记住历史故事`) and cherishing family reunion time (`珍惜和家人团聚的时光`), directly meeting top IGCSE 0547 evaluation descriptors.",
        hints: [
          "Translate 不只是吃美食、放假 (not just eating good food and having holidays) vs 更让我们… (even more lets us…).",
          "Think about what separates a Band A reflective conclusion from a simple list.",
        ],
      },
    ],
  },
];

import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  hook: "In Mandarin, the character for 'home' — **家 (jiā)** — literally shows a **pig (豕)** tucked safely under a **roof (宀)**! Every room word and position word in this topic hides a similar visual clue.",
  didYouKnow: [
    "**家 (jiā — home/family)** combines the roof radical **宀** on top with **豕 (shǐ — pig)** underneath. In ancient agricultural China, keeping livestock under your roof meant stability, wealth, and a settled family home!",
    "The room classifier **间 (jiān)** depicts the **sun (日)** shining through a **doorway (门)** — literally the space lit between two pillars of a room.",
    "Traditional Beijing **四合院 (sìhéyuàn — courtyard houses)** follow **坐北朝南 (zuò běi cháo nán)**: the main hall sits on the north side facing south so winter sunlight floods the living area while freezing north winds are blocked by a solid back wall.",
    "Singapore's **组屋 (zǔwū — HDB flats)** are famous globally for vertical neighbourhoods: close to 80% of residents live in high-rise HDB flats with shared gardens, void decks, and balconies (**阳台 yángtái**).",
    "In Chinese, **东西 (dōngxī)** with a neutral second syllable (**dōngxi**) means 'thing/object', literally combining **east (东)** and **west (西)** — one popular explanation is that ancient Tang Dynasty Chang'an had its two great shopping markets on the East and West sides of the city!",
  ],
  activities: [
    {
      title: "Draw & Narrate Your Tanglin Dream Bedroom",
      emoji: "📐",
      materials: ["A4 paper or iPad sketching app", "Coloured pens", "Your furniture classifier chart (张, 把, 台, 盏, 个)"],
      steps: [
        "Sketch a bird's-eye floorplan of your current bedroom OR dream bedroom with at least 6 pieces of furniture.",
        "Label every item in Simplified Chinese + tone-marked Pinyin WITH its exact measure word (e.g. 一张床, 一张书桌, 一把椅子, 一台电脑, 一个衣柜, 一盏台灯).",
        "Write 3 **有** existence sentences (`Place + 有 + Object`) and 3 **在** location sentences (`Object + 在 + Place`) describing the exact layout.",
        "Pair up with a classmate: read your 6 sentences aloud while they draw the room blind — then compare floorplans to check your **方位词** accuracy!",
      ],
      maths:
        "Switching seamlessly between **Place + 有 + Object** and **Object + 在 + Place** builds real-time spatial processing — the exact skill tested in IGCSE 0547 Listening, Reading, and Role-Play photo descriptions.",
    },
    {
      title: "Classifier Speed-Sort around Your Home",
      emoji: "🏷️",
      materials: ["Sticky notes", "Marker pen"],
      steps: [
        "Write 10 Mandarin furniture labels on sticky notes, putting the measure word in bold red: **一张**床, **一张**书桌, **一把**椅子, **一台**电脑, **一台**空调, **一盏**台灯, **一个**衣柜, **一个**书架, **一面**镜子, **一张**沙发.",
        "Stick each note onto the real item at home (ask your family first!).",
        "Every time you enter a room this week, say ONE full sentence aloud using a position word: e.g. **书桌上面有一盏台灯，椅子在书桌前面。**",
      ],
      maths:
        "Linking Mandarin classifiers (**张, 把, 台, 盏, 个, 面**) to physical objects in your real room exploits spatial memory so you never default to 个 in exams.",
    },
  ],
  bonusDiagrams: [
    {
      title: "3D Position Cube (方位词 10-Point Compass)",
      svg: `<svg viewBox="0 0 560 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="10-point Mandarin position words compass around a central desk">
  <rect x="0" y="0" width="560" height="250" rx="14" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/>
  <text x="280" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">方位词空间图 · 10 Core Position Words Around a Desk</text>
  <rect x="210" y="96" width="140" height="58" rx="10" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="280" y="122" text-anchor="middle" font-size="15" font-weight="800" fill="var(--brand)">书桌 (shūzhuō)</text>
  <text x="280" y="141" text-anchor="middle" font-size="11" fill="var(--ink)">里面 lǐmiàn · 中间 zhōngjiān</text>
  <text x="280" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">上面 shàngmiàn (on top)</text>
  <line x1="280" y1="62" x2="280" y2="92" stroke="var(--brand)" stroke-width="1.8"/>
  <text x="280" y="196" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)">下面 xiàmiàn (under)</text>
  <line x1="280" y1="158" x2="280" y2="180" stroke="var(--brand)" stroke-width="1.8"/>
  <text x="96" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="var(--good)">左边 zuǒbiān</text>
  <text x="96" y="136" text-anchor="middle" font-size="11" fill="var(--ink-2)">(left side)</text>
  <line x1="152" y1="125" x2="205" y2="125" stroke="var(--good)" stroke-width="1.8"/>
  <text x="464" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="var(--good)">右边 yòubiān</text>
  <text x="464" y="136" text-anchor="middle" font-size="11" fill="var(--ink-2)">&amp; 旁边 pángbiān</text>
  <line x1="355" y1="125" x2="404" y2="125" stroke="var(--good)" stroke-width="1.8"/>
  <text x="108" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">后面 hòumiàn (behind)</text>
  <text x="454" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">外面 wàimiàn (outside)</text>
  <text x="280" y="230" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bad)">前面 qiánmiàn (in front of) · Rule: Noun FIRST, Position Word SECOND!</text>
</svg>`,
      caption:
        "Anchor any noun in the centre box and attach one of the 10 position words right after it (书桌上面, 书桌旁边, 床和书桌中间).",
    },
    {
      title: "Chinese Home Character Roots (汉字字源)",
      svg: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simplified Chinese character etymology for 家, 间, 房, and 室">
  <rect x="0" y="0" width="560" height="220" rx="14" fill="var(--surface)" stroke="var(--line)" stroke-width="1.5"/>
  <text x="280" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="var(--ink)">汉字字源 · Visual Clues Inside House Characters</text>
  <rect x="20" y="46" width="120" height="154" rx="10" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.5"/>
  <text x="80" y="88" text-anchor="middle" font-size="34" font-weight="800" fill="var(--brand)">家</text>
  <text x="80" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">jiā · Home</text>
  <text x="80" y="138" text-anchor="middle" font-size="11" fill="var(--ink-2)">宀 roof</text>
  <text x="80" y="158" text-anchor="middle" font-size="11" fill="var(--ink-2)">+ 豕 pig</text>
  <text x="80" y="182" text-anchor="middle" font-size="10" fill="var(--ink-2)">settled household</text>
  <rect x="154" y="46" width="120" height="154" rx="10" fill="var(--surface-2)" stroke="var(--good)" stroke-width="1.5"/>
  <text x="214" y="88" text-anchor="middle" font-size="34" font-weight="800" fill="var(--good)">间</text>
  <text x="214" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">jiān · Room MW</text>
  <text x="214" y="138" text-anchor="middle" font-size="11" fill="var(--ink-2)">门 doorway</text>
  <text x="214" y="158" text-anchor="middle" font-size="11" fill="var(--ink-2)">+ 日 sunlight</text>
  <text x="214" y="182" text-anchor="middle" font-size="10" fill="var(--ink-2)">space between</text>
  <rect x="288" y="46" width="120" height="154" rx="10" fill="var(--surface-2)" stroke="var(--ink-2)" stroke-width="1.5"/>
  <text x="348" y="88" text-anchor="middle" font-size="34" font-weight="800" fill="var(--ink)">房</text>
  <text x="348" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">fáng · Room</text>
  <text x="348" y="138" text-anchor="middle" font-size="11" fill="var(--ink-2)">户 single door</text>
  <text x="348" y="158" text-anchor="middle" font-size="11" fill="var(--ink-2)">+ 方 sound fāng</text>
  <text x="348" y="182" text-anchor="middle" font-size="10" fill="var(--ink-2)">厨房 &amp; 书房</text>
  <rect x="422" y="46" width="120" height="154" rx="10" fill="var(--surface-2)" stroke="var(--bad)" stroke-width="1.5"/>
  <text x="482" y="88" text-anchor="middle" font-size="34" font-weight="800" fill="var(--bad)">室</text>
  <text x="482" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">shì · Chamber</text>
  <text x="482" y="138" text-anchor="middle" font-size="11" fill="var(--ink-2)">宀 roof</text>
  <text x="482" y="158" text-anchor="middle" font-size="11" fill="var(--ink-2)">+ 至 arrive/rest</text>
  <text x="482" y="182" text-anchor="middle" font-size="10" fill="var(--ink-2)">卧室 &amp; 教室</text>
</svg>`,
      caption:
        "Spotting the roof radical (宀) and door radicals (门 / 户) immediately signals that a character relates to buildings or rooms.",
    },
  ],
  history: {
    title: "From Beijing's Four-Sided Courtyards (四合院) to Singapore's Sky-Gardens",
    story:
      "For over 800 years, traditional Chinese family life revolved around the **四合院 (sìhéyuàn)** — four rectangular halls enclosing a private central **院子 (courtyard)**. Generations lived together around that courtyard: elders occupied the bright north hall facing south, younger relatives lived in the east and west wings, and the entrance sat on the southeast corner for harmony and airflow. Today in Singapore, families may live 20 storeys up in a modern **公寓 (apartment)** or **组屋 (HDB flat)**, yet the same cultural love of sunlight, cross-breezes, and shared family gathering rooms (**客厅**) shapes every home!",
  },
};

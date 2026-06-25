export type MaterialKind = "glass" | "metal" | "paper" | "film" | "plastic" | "poster";

export type WorkItem = {
  id: string;
  title: string;
  category: string;
  year: string;
  material: MaterialKind;
  accent: string;
  summary: string;
  imageHint: string;
};

export type FragmentItem = {
  text: string;
  partial?: string;
  className: string;
  drift: number;
};

export const siteContent = {
  spaceName: "对跖点",
  symbol: "跖",
  landingLines: ["这里什么都不是。", "你走错了，但也对。"],
  fragments: [
    {
      text: "今天的光像假的。",
      className: "fragment-a",
      drift: 0.35,
    },
    {
      text: "昨天看到一个井盖，图案很美。我停下来，后面的人差点撞上我。",
      partial: "昨天看到一个井盖，图案很美。",
      className: "fragment-b",
      drift: -0.28,
    },
    {
      text: "学了十五年设计，现在看不出一张海报好不好。只知道它累不累。",
      partial: "学了十五年设计，现在看不出一张海报好不好。",
      className: "fragment-c",
      drift: 0.22,
    },
    {
      text: "凌晨三点，风扇停转一秒。那一秒里，世界很安静。",
      partial: "凌晨三点，风扇停转一秒。",
      className: "fragment-d",
      drift: -0.42,
    },
    {
      text: "收集了上百张小票。从来没给人看过。就在这里给它们一个地方。",
      partial: "收集了上百张小票。",
      className: "fragment-e",
      drift: 0.18,
    },
    {
      text: "不想做有意义的事。只想把一个像素放在对的位置，然后关电脑。",
      partial: "不想做有意义的事。",
      className: "fragment-f",
      drift: -0.2,
    },
    {
      text: "美是巧合的副产品。",
      className: "fragment-g",
      drift: 0.46,
    },
    {
      text: "好看是一个有点暴力的词。",
      className: "fragment-h",
      drift: -0.34,
    },
    {
      text: "有时候分不清鼠标是手的一部分，还是手是鼠标的延伸。",
      partial: "有时候分不清鼠标是手的一部分。",
      className: "fragment-i",
      drift: 0.26,
    },
    {
      text: "这里没有答案。问题比答案干净。",
      className: "fragment-j",
      drift: -0.16,
    },
  ] satisfies FragmentItem[],
  memoLines: [
    "今天改了第17遍。客户说“再调整一下感觉”。",
    "已经忘了“感觉”是什么。",
    "但我还是在改第18遍的时候，把它调对了一点点。",
    "没有人会发现那个变化。",
    "这大概就是我还在这里的原因。",
  ],
  protocolTitle: "对跖点协议",
  protocolLines: [
    "这里不提供答案。",
    "混乱是故意的。",
    "美是意外，不是目的。",
    "你可以不喜欢这里。我没有在设计它。",
    "文字和图像用的是同一块肌肉。",
    "这里不更新。只生长。",
  ],
  remnantsTitle: "遗留物清单",
  remnants: [
    "一颗按了太多次已凹陷的键帽，Z键。",
    "一张写过又揉掉的便利贴：“别装了”。",
    "一根数据线，接口已经松动，只能在特定角度充电。",
    "三年前画的草图，现在看仍然没做出来。",
    "一段在梦里听到的旋律，醒来就忘了，只记得和弦走向。",
    "今天。",
  ],
  exitLines: [
    "看到这里了。",
    "这说明不了什么。",
    "只是你的某个下午，",
    "和我的某个晚上，",
    "在屏幕的两端轻轻碰了一下。",
    "这就够了。",
  ],

  designerName: "对跖点",
  roleLine: "一个被设计过的数字空间。",
  manifesto: "背景视频是空间，导览图和标签是坐标，文字是散落其中的意识碎片。",
  contactEmail: "hello@antipode.local",
  heroKeywords: ["误入", "游荡", "暴露", "轻微告别"],
  philosophy: [
    { label: "误入", text: "着陆点是误入。" },
    { label: "游荡", text: "无意义堆积是游荡。" },
    { label: "暴露", text: "备忘录是暴露。" },
    { label: "声明", text: "对跖点协议是自我声明。" },
  ],
  works: [
    {
      id: "w01",
      title: "井盖",
      category: "残片",
      year: "今天",
      material: "metal",
      accent: "#d8b15a",
      summary: "昨天看到一个井盖，图案很美。我停下来，后面的人差点撞上我。",
      imageHint: "图案很美",
    },
    {
      id: "w02",
      title: "风扇",
      category: "一秒",
      year: "凌晨三点",
      material: "film",
      accent: "#ff4d4d",
      summary: "凌晨三点，风扇停转一秒。那一秒里，世界很安静。",
      imageHint: "世界很安静",
    },
    {
      id: "w03",
      title: "小票",
      category: "收集",
      year: "上百张",
      material: "paper",
      accent: "#f5f0e7",
      summary: "收集了上百张小票。从来没给人看过。就在这里给它们一个地方。",
      imageHint: "给它们一个地方",
    },
    {
      id: "w04",
      title: "像素",
      category: "位置",
      year: "关电脑前",
      material: "glass",
      accent: "#6bdcff",
      summary: "不想做有意义的事。只想把一个像素放在对的位置，然后关电脑。",
      imageHint: "放在对的位置",
    },
    {
      id: "w05",
      title: "问题",
      category: "干净",
      year: "没有答案",
      material: "plastic",
      accent: "#9effc9",
      summary: "这里没有答案。问题比答案干净。",
      imageHint: "没有答案",
    },
    {
      id: "w06",
      title: "今天",
      category: "未完成",
      year: "现在",
      material: "poster",
      accent: "#4577ff",
      summary: "最后一项始终是今天。它更像一个未完成的时间点。",
      imageHint: "未完成的时间点",
    },
  ] satisfies WorkItem[],
  processItems: [
    "着陆点是误入。",
    "无意义堆积是游荡。",
    "备忘录是暴露。",
    "对跖点协议是自我声明。",
    "遗留物是生活残片。",
    "出口是轻微告别。",
  ],
  socials: [],
};

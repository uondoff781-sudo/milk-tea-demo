export type StatKey = 'cha' | 'mad' | 'pressure' | 'slack' | 'love' | 'social' | 'emo' | 'stable';

export type StatMap = Partial<Record<StatKey, number>>;

export type RelationId = 'friend' | 'enemy' | 'boss' | 'ex' | 'crush' | 'roommate';

export type Relation = {
  id: RelationId;
  name: string;
  image: string;
  monologue: string;
  tags: string[];
  theme: {
    bg: string;
    card: string;
    accent: string;
    text: string;
  };
};

export type TeaBaseId = 'milk' | 'coconut' | 'americano' | 'matcha' | 'soda' | 'sugar';

export type TeaBaseConfig = {
  id: TeaBaseId;
  name: string;
  texture: string;
  color: string;
  light: string;
  pour: string;
  stats: StatMap;
};

export type ToppingKind = 'pearl' | 'cream' | 'powder' | 'syrup' | 'jelly' | 'popping';

export type Topping = {
  id: string;
  name: string;
  caption: string;
  kind: ToppingKind;
  color: string;
  relation?: RelationId;
  stats: StatMap;
};

export type ResultCopy = {
  title: string;
  roast: string;
  danger: number;
};

export const statKeys: StatKey[] = ['cha', 'mad', 'pressure', 'slack', 'love', 'social', 'emo', 'stable'];

export const relations: Relation[] = [
  {
    id: 'friend',
    name: '朋友',
    image: 'friend.png',
    monologue: '说好一起努力，结果一起点外卖。',
    tags: ['损友', '摆烂', '嘴贫'],
    theme: { bg: '#F7A8B8', card: '#FFE4E8', accent: '#FF4D7D', text: '#351B2A' },
  },
  {
    id: 'enemy',
    name: '敌蜜',
    image: 'enemy.png',
    monologue: '宝，你今天这件衣服好显黑哦。',
    tags: ['茶味十足', '塑料双标', '朋友圈姐妹'],
    theme: { bg: '#D9A3FF', card: '#F2D7FF', accent: '#8B35FF', text: '#24113A' },
  },
  {
    id: 'boss',
    name: '老板',
    image: 'boss.png',
    monologue: '这个很简单，你下班前给我。',
    tags: ['画饼', '高压', '已读催命'],
    theme: { bg: '#FFB457', card: '#FFE2B8', accent: '#F05A28', text: '#3A1C10' },
  },
  {
    id: 'ex',
    name: '前任',
    image: 'ex.png',
    monologue: '最近还好吗？我只是突然想到你。',
    tags: ['拉扯', '深夜 emo', '回忆滤镜'],
    theme: { bg: '#8DA2FF', card: '#DCE3FF', accent: '#315BFF', text: '#101A3A' },
  },
  {
    id: 'crush',
    name: 'crush',
    image: 'crush.png',
    monologue: 'TA 回了一个嗯，我已经开始想奶茶名。',
    tags: ['暧昧', '上头', '截图分析'],
    theme: { bg: '#FF7DB2', card: '#FFD6E7', accent: '#F72585', text: '#351020' },
  },
  {
    id: 'roommate',
    name: '室友',
    image: 'roommate.png',
    monologue: '闹钟响了十遍，只有我被叫醒。',
    tags: ['拖延', '宿舍战争', '真实目击'],
    theme: { bg: '#6EE7B7', card: '#D8FCEB', accent: '#00A878', text: '#0B3024' },
  },
];

export const teaBases: TeaBaseConfig[] = [
  {
    id: 'milk',
    name: '鲜奶底',
    texture: '纯白醇厚，流动慢',
    color: '#F8F3E8',
    light: '#FFFFFF',
    pour: '#FFF6E6',
    stats: { stable: 15, social: 5 },
  },
  {
    id: 'coconut',
    name: '椰奶底',
    texture: '乳白半透，清透',
    color: '#EAFBF5',
    light: '#FFFFFF',
    pour: '#DDF8EF',
    stats: { social: 15, mad: 5 },
  },
  {
    id: 'americano',
    name: '冰美式底',
    texture: '深焦糖黑，流动快',
    color: '#3D2217',
    light: '#A86E3B',
    pour: '#20140F',
    stats: { pressure: 15, stable: 5 },
  },
  {
    id: 'matcha',
    name: '抹茶底',
    texture: '高饱和草绿，带粉感',
    color: '#43B14B',
    light: '#A9E65E',
    pour: '#5DD45D',
    stats: { emo: 15, mad: 5 },
  },
  {
    id: 'soda',
    name: '气泡底',
    texture: '天蓝透明，气泡上升',
    color: '#7DD3FC',
    light: '#E0F7FF',
    pour: '#60C9F8',
    stats: { mad: 15, social: 5 },
  },
  {
    id: 'sugar',
    name: '全糖奶茶',
    texture: '丝滑高光咖色，浓稠',
    color: '#B77445',
    light: '#FFD197',
    pour: '#D2915E',
    stats: { love: 15, emo: 5 },
  },
];

export const universalToppings: Topping[] = [
  {
    id: 'pearl',
    name: '珍珠',
    caption: '一颗颗跳进去，负责装乖。',
    kind: 'pearl',
    color: '#2C1711',
    stats: { stable: 10, social: 5 },
  },
  {
    id: 'cream',
    name: '奶盖',
    caption: '铺在表面，假装一切都很柔软。',
    kind: 'cream',
    color: '#FFF3D4',
    stats: { social: 10, love: 5 },
  },
];

export const relationToppings: Record<RelationId, Topping[]> = {
  friend: [
    { id: 'late_syrup', name: '爽约糖浆', caption: '马上到，实际刚出门。', kind: 'syrup', color: '#F97316', stats: { slack: 15 } },
    { id: 'free_pearl', name: '白嫖波波', caption: '你请客，我精神支持。', kind: 'popping', color: '#FBBF24', stats: { slack: 10, social: 5 } },
    { id: 'idle_jelly', name: '摸鱼椰果', caption: '看似在线，实际离线。', kind: 'jelly', color: '#86EFAC', stats: { slack: 15, mad: 5 } },
    { id: 'gossip_powder', name: '吃瓜冻冻', caption: '哪里热闹哪里有 TA。', kind: 'jelly', color: '#FB7185', stats: { social: 10, cha: 5 } },
  ],
  enemy: [
    { id: 'shade_powder', name: '阴阳怪气粉', caption: '宝，真的不是我说你。', kind: 'powder', color: '#C084FC', stats: { cha: 20, emo: 5 } },
    { id: 'double_syrup', name: '双标糖浆', caption: '我可以，你不行。', kind: 'syrup', color: '#A855F7', stats: { cha: 15, pressure: 5 } },
    { id: 'read_jelly', name: '已读不回冻冻', caption: '看见了，但不想给你看见。', kind: 'jelly', color: '#F472B6', stats: { cha: 10, emo: 10 } },
    { id: 'voice_boba', name: '小群语音波波', caption: '大群安静，小群开麦。', kind: 'popping', color: '#7C3AED', stats: { cha: 15, social: 5 } },
  ],
  boss: [
    { id: 'kpi', name: 'KPI浓缩液', caption: '这个指标我们再冲一下。', kind: 'syrup', color: '#DC2626', stats: { pressure: 20 } },
    { id: 'cake', name: '画饼糖浆', caption: '未来空间非常大。', kind: 'syrup', color: '#F97316', stats: { pressure: 15, cha: 5 } },
    { id: 'voice59', name: '59秒语音波波', caption: '刚好不满一分钟。', kind: 'popping', color: '#991B1B', stats: { pressure: 10, mad: 10 } },
    { id: 'weekend', name: '周末开会冻冻', caption: '大家周六简单同步一下。', kind: 'jelly', color: '#FBBF24', stats: { pressure: 15, emo: 10 } },
  ],
  ex: [
    { id: 'sea', name: '海王波波', caption: '每个人都是朋友。', kind: 'popping', color: '#38BDF8', stats: { cha: 10, social: 10 } },
    { id: 'memory', name: '回忆糖浆', caption: '突然想起以前。', kind: 'syrup', color: '#818CF8', stats: { emo: 15, love: 5 } },
    { id: 'midnight', name: '凌晨消息奶盖', caption: '睡了吗。', kind: 'cream', color: '#FDE68A', stats: { mad: 10, emo: 10 } },
    { id: 'again', name: '复合浓缩液', caption: '我们能不能重新开始。', kind: 'syrup', color: '#FB7185', stats: { love: 15, emo: 5 } },
  ],
  crush: [
    { id: 'reply', name: '秒回糖浆', caption: '手机刚好在手上。', kind: 'syrup', color: '#F472B6', stats: { love: 15, social: 5 } },
    { id: 'deer', name: '小鹿乱撞奶盖', caption: '一条消息心率起飞。', kind: 'cream', color: '#FFE4E6', stats: { love: 20 } },
    { id: 'peek', name: '偷看波波', caption: '不是故意点进主页。', kind: 'popping', color: '#F9A8D4', stats: { emo: 5, love: 10 } },
    { id: 'meet', name: '偶遇浓缩液', caption: '今天的偶遇有点刻意。', kind: 'syrup', color: '#FDA4AF', stats: { social: 10, love: 5 } },
  ],
  roommate: [
    { id: 'speaker', name: '外放闹钟波波', caption: '全寝共享 TA 的闹钟和歌单。', kind: 'popping', color: '#FACC15', stats: { mad: 15 } },
    { id: 'noodle', name: '半夜泡面酱', caption: '香味先醒，人才醒。', kind: 'syrup', color: '#F59E0B', stats: { mad: 10, slack: 5 } },
    { id: 'laundry', name: '不洗衣服奶盖', caption: '椅子才是真衣柜。', kind: 'cream', color: '#E5E7EB', stats: { slack: 15 } },
    { id: 'alarm', name: '起床闹钟浓缩液', caption: '闹钟吵醒全世界，除了本人。', kind: 'syrup', color: '#F97316', stats: { mad: 10, emo: 5 } },
  ],
};

export const resultCopies: Record<string, ResultCopy> = {
  CFPL: { title: '高压茶系上头液', roast: '嘴上宝宝，背后安排得明明白白。', danger: 5 },
  CFPA: { title: '高浓度茶系人格', roast: '嘴上宝宝，背后蛐蛐。', danger: 5 },
  CFBL: { title: '摆烂茶香恋爱脑', roast: 'TA 可以不开始，但不能没人哄。', danger: 4 },
  CFBA: { title: '互联网发疯圣体', roast: '精神状态领先世界三年。', danger: 5 },
  CEPL: { title: '冷泡控制系奶茶', roast: 'TA 不是冷淡，只是在心里排流程。', danger: 4 },
  CEPA: { title: '阴阳清醒浓缩液', roast: '每一句都很轻，但后劲很大。', danger: 4 },
  CEBL: { title: '茶味深夜拉扯茶', roast: '不说破，但每句话都在试探。', danger: 4 },
  CEBA: { title: '已读不回冷萃茶', roast: '看见了，想了一下，决定先不做人。', danger: 3 },
  SFPL: { title: '稳定外壳高压杯', roast: '看起来很好说话，其实边界写得很小。', danger: 3 },
  SFPA: { title: '快乐摆烂气氛组', roast: 'TA 不一定靠谱，但一定能把场子热起来。', danger: 2 },
  SFBL: { title: '全糖恋爱脑奶盖', roast: '一句晚安能回味到第二天中午。', danger: 3 },
  SFBA: { title: 'DDL拖延波波', roast: '不到最后一天绝不开始，开始后像开挂。', danger: 3 },
  SEPL: { title: '老实人高压珍珠', roast: '适合当饭搭子，但别让 TA 一直忍。', danger: 2 },
  SEPA: { title: '清醒社交盾牌', roast: '礼貌在线，热情限量供应。', danger: 2 },
  SEBL: { title: '老实人全糖奶茶', roast: '稳定、好哄、偶尔把委屈存在杯底。', danger: 1 },
  SEBA: { title: '慢热摆烂鲜奶茶', roast: '能量不高，但陪伴感很真。', danger: 1 },
};

export const specialResults = {
  noToppings: { code: 'WATER', title: '一杯白开水', roast: '什么都没加，说明 TA 的成分暂时不明，也可能你不敢说。', danger: 1 },
  manyScoops: { code: 'BOMB', title: '情绪核弹奶茶', roast: '加料已经超过建议剂量，建议发出前先深呼吸。', danger: 5 },
  wildShake: { code: 'MAX', title: '怨气MAX摇摇乐', roast: '不是在摇奶茶，是在摇出积攒很久的真实想法。', danger: 5 },
};

export function emptyStats(): Record<StatKey, number> {
  return statKeys.reduce((acc, key) => ({ ...acc, [key]: 0 }), {} as Record<StatKey, number>);
}

export function addStats(target: Record<StatKey, number>, stats: StatMap, multiplier = 1) {
  statKeys.forEach((key) => {
    target[key] += (stats[key] ?? 0) * multiplier;
  });
}

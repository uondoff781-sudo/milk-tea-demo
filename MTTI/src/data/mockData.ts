import type { ResultProfile, TargetOption, TeaBase, ToppingGroup } from '../types';

export const targetOptions: TargetOption[] = [
  { id: 'self', name: '自己', relation: '自测', prompt: '占位描述，后续替换。', chip: '可饮用' },
  { id: 'friend', name: '朋友', relation: '熟人', prompt: '占位描述，后续替换。', chip: '可分享' },
  { id: 'coworker', name: '同事', relation: '职场', prompt: '占位描述，后续替换。', chip: '可转发' },
  { id: 'crush', name: '心动对象', relation: '轻试探', prompt: '占位描述，后续替换。', chip: '轻口味' },
  { id: 'roommate', name: '室友', relation: '日常', prompt: '占位描述，后续替换。', chip: '熟人局' },
  { id: 'ex', name: '前任', relation: '高风险', prompt: '占位描述，后续替换。', chip: '谨慎' },
];

export const teaBases: TeaBase[] = [
  { id: 'milk', name: '奶茶底', note: '占位说明，后续替换。', color: 'from-[#E7B66F] to-[#9A603D]', badge: '基础', stats: [70, 45, 58] },
  { id: 'coffee', name: '咖啡底', note: '占位说明，后续替换。', color: 'from-[#2D2925] to-[#9C7A57]', badge: '醒神', stats: [40, 88, 72] },
  { id: 'taro', name: '芋泥底', note: '占位说明，后续替换。', color: 'from-[#8D7EC3] to-[#F0B5C9]', badge: '柔软', stats: [86, 52, 42] },
  { id: 'matcha', name: '抹茶底', note: '占位说明，后续替换。', color: 'from-[#5B8B63] to-[#D2DCA4]', badge: '清醒', stats: [54, 82, 64] },
  { id: 'fruit', name: '果茶底', note: '占位说明，后续替换。', color: 'from-[#E85C75] to-[#F6B85F]', badge: '明亮', stats: [78, 64, 66] },
];

export const toppingGroups: ToppingGroup[] = [
  {
    id: 'moment',
    title: '第一轮：事件',
    options: [
      { id: 'late', label: '迟到', story: '占位事件。', emoji: '01', dimension: '节奏', power: 18, tone: '轻' },
      { id: 'message', label: '消息', story: '占位事件。', emoji: '02', dimension: '社交', power: 22, tone: '中' },
      { id: 'work', label: '任务', story: '占位事件。', emoji: '03', dimension: '压力', power: 24, tone: '浓' },
      { id: 'blank', label: '发呆', story: '占位事件。', emoji: '04', dimension: '状态', power: 16, tone: '淡' },
    ],
  },
  {
    id: 'reaction',
    title: '第二轮：反应',
    options: [
      { id: 'smile', label: '微笑', story: '占位反应。', emoji: 'A', dimension: '外显', power: 18, tone: '甜' },
      { id: 'silent', label: '沉默', story: '占位反应。', emoji: 'B', dimension: '内心', power: 20, tone: '淡' },
      { id: 'reply', label: '秒回', story: '占位反应。', emoji: 'C', dimension: '行动', power: 23, tone: '快' },
      { id: 'escape', label: '离线', story: '占位反应。', emoji: 'D', dimension: '边界', power: 19, tone: '冷' },
    ],
  },
  {
    id: 'flavor',
    title: '第三轮：口味',
    options: [
      { id: 'sweet', label: '加甜', story: '占位口味。', emoji: '+S', dimension: '甜度', power: 21, tone: '甜' },
      { id: 'ice', label: '加冰', story: '占位口味。', emoji: '+I', dimension: '冷静', power: 18, tone: '冰' },
      { id: 'thick', label: '加厚', story: '占位口味。', emoji: '+T', dimension: '浓度', power: 24, tone: '浓' },
      { id: 'light', label: '少料', story: '占位口味。', emoji: '-L', dimension: '克制', power: 16, tone: '淡' },
    ],
  },
  {
    id: 'secret',
    title: '第四轮：隐藏',
    options: [
      { id: 'soft', label: '柔软', story: '占位隐藏项。', emoji: 'R', dimension: '修复', power: 20, tone: '软' },
      { id: 'sharp', label: '锋利', story: '占位隐藏项。', emoji: 'K', dimension: '攻击', power: 26, tone: '烈' },
      { id: 'tired', label: '疲惫', story: '占位隐藏项。', emoji: 'Z', dimension: '能量', power: 22, tone: '慢' },
      { id: 'free', label: '随意', story: '占位隐藏项。', emoji: 'F', dimension: '自由', power: 18, tone: '松' },
    ],
  },
];

export const resultProfiles: ResultProfile[] = [
  {
    personalityName: '样本人格 A',
    milkTeaName: '样本奶茶 A',
    slogan: '一句短结论。',
    roast: '占位锐评。',
    tags: ['标签一', '标签二', '标签三'],
    dimensions: [
      { label: '甜度', value: 76 },
      { label: '浓度', value: 68 },
      { label: '清醒', value: 52 },
      { label: '风险', value: 84 },
    ],
  },
];

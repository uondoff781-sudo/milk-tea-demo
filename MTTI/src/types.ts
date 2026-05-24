export type PageState =
  | 'start'
  | 'target'
  | 'permission'
  | 'chooseBase'
  | 'addToppings'
  | 'shakeGame'
  | 'brewing'
  | 'result';

export type PermissionState = 'unknown' | 'unsupported' | 'prompt' | 'granted' | 'denied';

export type TargetOption = {
  id: string;
  name: string;
  relation: string;
  prompt: string;
  chip: string;
};

export type TeaBase = {
  id: string;
  name: string;
  note: string;
  color: string;
  badge: string;
  stats: [number, number, number];
};

export type ToppingOption = {
  id: string;
  label: string;
  story: string;
  emoji: string;
  dimension: string;
  power: number;
  tone: string;
};

export type ToppingGroup = {
  id: string;
  title: string;
  options: ToppingOption[];
};

export type ResultProfile = {
  personalityName: string;
  milkTeaName: string;
  slogan: string;
  roast: string;
  dimensions: {
    label: string;
    value: number;
  }[];
  tags: string[];
};

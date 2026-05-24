import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { MobileFrame } from '../components/MobileFrame';
import { toppingGroups } from '../data/mockData';
import type { TargetOption, TeaBase, ToppingOption } from '../types';

type AddToppingsProps = {
  selected: Record<string, ToppingOption>;
  target?: TargetOption;
  base?: TeaBase;
  onSelect: (groupId: string, option: ToppingOption) => void;
  onComplete: () => void;
};

type FlyingTopping = {
  key: number;
  label: string;
  emoji: string;
  fromX: string;
  fromY: string;
};

export function AddToppings({ selected, target, base, onSelect, onComplete }: AddToppingsProps) {
  const selectedCount = Object.keys(selected).length;
  const activeIndex = Math.min(selectedCount, toppingGroups.length - 1);
  const activeGroup = toppingGroups[activeIndex];
  const [flying, setFlying] = useState<FlyingTopping[]>([]);
  const [locked, setLocked] = useState(false);
  const selectedItems = useMemo(() => Object.values(selected), [selected]);
  const totalPower = selectedItems.reduce((sum, item) => sum + item.power, 0);
  const progress = (selectedCount / toppingGroups.length) * 100;

  useEffect(() => {
    if (selectedCount === toppingGroups.length) {
      const timer = window.setTimeout(onComplete, 900);
      return () => window.clearTimeout(timer);
    }
  }, [onComplete, selectedCount]);

  function handleSelect(option: ToppingOption, optionIndex: number) {
    if (locked || selected[activeGroup.id]) {
      return;
    }

    setLocked(true);
    onSelect(activeGroup.id, option);

    const item = {
      key: Date.now(),
      label: option.label,
      emoji: option.emoji,
      fromX: `${(optionIndex % 2 === 0 ? -1 : 1) * 112}px`,
      fromY: `${optionIndex * 32 - 160}px`,
    };
    setFlying((items) => [...items, item]);
    window.setTimeout(() => {
      setFlying((items) => items.filter((entry) => entry.key !== item.key));
      setLocked(false);
    }, 640);
  }

  return (
    <MobileFrame eyebrow="Toppings">
      <section className="flex min-h-0 flex-1 flex-col">
        <div className="mb-3">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-tea/60">Step 04 · Real Moments</p>
          <h2 className="mt-2 text-3xl font-black text-ink">加入真实小料</h2>
          <p className="mt-2 text-sm font-semibold leading-6 text-ink/60">
            给{target?.name.replace('给', '') ?? 'TA'}的 {base?.name ?? '奶茶'} 加 4 个真实事件。
          </p>
        </div>

        <div className="relative mb-3 h-32 shrink-0 rounded-[2rem] border border-ink/10 bg-white/70 shadow-soft">
          <div className="absolute left-4 top-4 rounded-2xl bg-ink px-3 py-2 text-xs font-black text-white">
            {Math.min(selectedCount + 1, 4)} / 4
          </div>
          <div className="absolute right-4 top-4 rounded-2xl bg-berry/12 px-3 py-2 text-xs font-black text-berry">
            真实浓度 {totalPower}
          </div>

          <div className="absolute left-1/2 top-14 h-16 w-32 -translate-x-1/2 rounded-b-[1.5rem] rounded-t-lg border-[3px] border-ink/60 bg-white/60">
            <div className="absolute inset-x-2 bottom-2 flex flex-wrap justify-center gap-1">
              {selectedItems.map((item) => (
                <span key={item.id} className="grid h-6 min-w-6 place-items-center rounded-full bg-ink px-1 text-[10px] font-black text-white">
                  {item.emoji}
                </span>
              ))}
            </div>
          </div>

          {flying.map((item) => (
            <span
              key={item.key}
              className="absolute left-1/2 top-20 z-10 grid h-10 min-w-10 -translate-x-1/2 place-items-center rounded-full bg-ink px-2 text-xs font-black text-white animate-floatInCup"
              style={{ '--from-x': item.fromX, '--from-y': item.fromY } as CSSProperties}
              aria-label={item.label}
            >
              {item.emoji}
            </span>
          ))}
        </div>

        <div className="mb-3 h-2 rounded-full bg-white/80">
          <div className="h-full rounded-full bg-ink transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>

        <div className="mb-3 rounded-[1.5rem] bg-ink p-4 text-white shadow-soft">
          <div className="text-xs font-black uppercase tracking-[0.18em] text-white/45">Current Round</div>
          <div className="mt-1 text-lg font-black">{activeGroup.title}</div>
          <div className="mt-2 text-xs font-semibold text-white/60">选一个最像 TA 的真实瞬间，点完自动进入下一轮。</div>
        </div>

        <div className="grid min-h-0 flex-1 gap-3 overflow-y-auto pb-3">
          {activeGroup.options.map((option, optionIndex) => (
            <button
              key={option.id}
              className="rounded-[1.4rem] border border-white/80 bg-white/75 p-4 text-left shadow-soft transition active:scale-[0.98] disabled:opacity-55"
              type="button"
              disabled={locked}
              onClick={() => handleSelect(option, optionIndex)}
            >
              <div className="flex items-start gap-3">
                <span className="grid h-12 min-w-12 place-items-center rounded-2xl bg-ink px-2 text-xs font-black text-white">{option.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-base font-black text-ink">{option.label}</span>
                    <span className="shrink-0 rounded-full bg-berry/12 px-2 py-1 text-[10px] font-black text-berry">+{option.power}</span>
                  </span>
                  <span className="mt-2 block text-sm font-semibold leading-6 text-ink/60">{option.story}</span>
                  <span className="mt-3 inline-flex rounded-full bg-ink/5 px-2 py-1 text-[10px] font-black text-ink/50">
                    {option.dimension} · {option.tone}味
                  </span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </MobileFrame>
  );
}

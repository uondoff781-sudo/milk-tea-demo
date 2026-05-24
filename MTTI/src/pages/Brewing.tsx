import { useEffect } from 'react';
import { MobileFrame } from '../components/MobileFrame';
import type { TargetOption } from '../types';

type BrewingProps = {
  target?: TargetOption;
  onDone: () => void;
};

const steps = ['正在萃取精神状态', '正在识别嘴硬浓度', '正在匹配奶茶人格', '正在生成可转发结果'];

export function Brewing({ target, onDone }: BrewingProps) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 2000);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  return (
    <MobileFrame className="justify-center text-center" eyebrow="Brewing">
      <div className="rounded-[2rem] bg-ink p-6 text-white shadow-soft">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-white/45">Generating</p>
        <h2 className="mt-3 text-3xl font-black leading-tight">正在生成{target?.name.replace('给', '') ?? 'TA'}的真实奶茶</h2>
        <p className="mt-3 text-sm font-semibold leading-6 text-white/60">这 2 秒是为了让结果看起来更像真的。</p>
      </div>

      <div className="mt-5 grid gap-3">
        {steps.map((step, index) => (
          <div key={step} className="glass-panel flex items-center gap-3 rounded-2xl p-4 text-left">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs font-black text-white animate-pulseSoft">
              {index + 1}
            </span>
            <span className="text-sm font-black text-ink">{step}……</span>
          </div>
        ))}
      </div>
    </MobileFrame>
  );
}

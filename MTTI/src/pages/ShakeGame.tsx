import { useEffect, useMemo, useState } from 'react';
import { MobileFrame } from '../components/MobileFrame';
import { TeaCup } from '../components/TeaCup';
import type { TargetOption } from '../types';

type ShakeGameProps = {
  shakeScore: number;
  isShaking: boolean;
  permissionHint: string;
  recipePower: number;
  target?: TargetOption;
  onFinish: (finalScore: number) => void;
};

const GAME_SECONDS = 10;

export function ShakeGame({ shakeScore, isShaking, permissionHint, recipePower, target, onFinish }: ShakeGameProps) {
  const [remaining, setRemaining] = useState(GAME_SECONDS);
  const [manualScore, setManualScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [manualPulse, setManualPulse] = useState(false);
  const [lastTapAt, setLastTapAt] = useState(0);
  const totalScore = Math.min(100, shakeScore + manualScore);
  const activeShake = isShaking || manualPulse;

  const feedback = useMemo(() => {
    if (totalScore >= 88) return '真实浓度拉满，TA 可能会沉默。';
    if (totalScore >= 62) return '茶汤开始有点攻击性了。';
    if (totalScore >= 34) return '检测到一点点嘴硬。';
    return '先摇一摇，把梗摇匀。';
  }, [totalScore]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (remaining === 0) {
      onFinish(totalScore);
    }
  }, [onFinish, remaining, totalScore]);

  function handleManualShake() {
    const now = Date.now();
    const nextCombo = now - lastTapAt < 520 ? Math.min(combo + 1, 12) : 1;
    const boost = 5 + Math.min(nextCombo, 8);

    setLastTapAt(now);
    setCombo(nextCombo);
    setManualScore((score) => Math.min(100, score + boost));
    setManualPulse(true);

    if ('vibrate' in navigator) {
      navigator.vibrate(20);
    }

    window.setTimeout(() => setManualPulse(false), 190);
  }

  return (
    <MobileFrame eyebrow="Shake">
      <section className="flex flex-1 flex-col text-center">
        <div className="mb-3 rounded-[2rem] bg-ink p-4 text-white shadow-soft">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-white/45">Step 05 · Shake</p>
          <h2 className="mt-2 text-2xl font-black">摇出{target?.name.replace('给', '') ?? 'TA'}的真实浓度</h2>
          <p className="mt-2 text-xs font-semibold leading-5 text-white/60">{permissionHint}</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="glass-panel rounded-2xl p-3">
            <div className="text-[10px] font-black text-ink/40">倒计时</div>
            <div className="mt-1 text-2xl font-black">{remaining}</div>
          </div>
          <div className="glass-panel rounded-2xl p-3">
            <div className="text-[10px] font-black text-ink/40">连击</div>
            <div className="mt-1 text-2xl font-black">{combo}</div>
          </div>
          <div className="glass-panel rounded-2xl p-3">
            <div className="text-[10px] font-black text-ink/40">底分</div>
            <div className="mt-1 text-2xl font-black">{recipePower}</div>
          </div>
        </div>

        <button
          className={`relative my-auto block rounded-[2rem] py-5 transition active:scale-[0.98] ${activeShake ? 'bg-white/40' : ''}`}
          type="button"
          onClick={handleManualShake}
        >
          <div className="absolute left-6 top-8 rounded-full bg-ink px-3 py-1 text-xs font-black text-white shadow-soft">点杯子</div>
          <div className="absolute right-7 top-28 rounded-full bg-berry px-3 py-1 text-xs font-black text-white shadow-soft">摇手机</div>
          <TeaCup isShaking={activeShake} bubbleLevel={totalScore} className="scale-105" />
        </button>

        <div className="mb-2 rounded-2xl bg-white/70 px-4 py-3 text-sm font-black text-ink shadow-soft">{feedback}</div>
        <div className="mb-2 flex items-center justify-between text-sm font-black text-ink">
          <span>真实浓度</span>
          <span>{totalScore}%</span>
        </div>
        <div className="h-5 overflow-hidden rounded-full border border-ink/10 bg-white/80">
          <div className="relative h-full rounded-full bg-ink transition-all duration-200" style={{ width: `${totalScore}%` }}>
            <span className="absolute inset-y-0 left-0 w-24 bg-white/35 animate-shimmer" />
          </div>
        </div>
      </section>
    </MobileFrame>
  );
}

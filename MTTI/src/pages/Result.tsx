import { MobileFrame } from '../components/MobileFrame';
import type { ResultProfile, TargetOption, TeaBase, ToppingOption } from '../types';

type ResultProps = {
  profile: ResultProfile;
  score: number;
  target?: TargetOption;
  base?: TeaBase;
  toppings: ToppingOption[];
  onRestart: () => void;
  onChangeTarget: () => void;
};

export function Result({ profile, score, target, base, toppings, onRestart, onChangeTarget }: ResultProps) {
  return (
    <MobileFrame eyebrow="Result">
      <section className="flex min-h-0 flex-1 flex-col">
        <div className="mb-4 rounded-[2rem] bg-ink p-5 text-white shadow-soft">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-white/45">Share Card Preview</p>
          <h2 className="mt-3 text-3xl font-black leading-tight">
            {target?.name ?? '给 TA'}调出了
            <br />
            {profile.personalityName}
          </h2>
          <p className="mt-3 text-sm font-semibold leading-6 text-white/70">{profile.slogan}</p>
          <div className="mt-4 rounded-2xl bg-white/10 p-3 text-sm font-black text-white">{profile.roast}</div>
        </div>

        <div className="mb-3 grid grid-cols-[1fr_6.5rem] gap-3">
          <div className="glass-panel rounded-[1.6rem] p-4">
            <div className="text-xs font-black text-ink/45">本杯名称</div>
            <div className="mt-2 text-xl font-black leading-7 text-ink">{profile.milkTeaName}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-ink/5 px-2 py-1 text-[10px] font-black text-ink/55">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-panel rounded-[1.6rem] p-4 text-center">
            <div className="text-xs font-black text-ink/45">真实浓度</div>
            <div className="mt-3 text-4xl font-black text-berry">{score}</div>
          </div>
        </div>

        <div className="mb-3 rounded-[1.6rem] border border-dashed border-ink/18 bg-white/60 p-4">
          <div className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/40">Selected Moments</div>
          <div className="grid gap-2">
            {toppings.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white/75 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-ink">{item.label}</span>
                  <span className="rounded-full bg-ink px-2 py-1 text-[10px] font-black text-white">{item.emoji}</span>
                </div>
                <p className="mt-1 text-xs font-semibold leading-5 text-ink/60">{item.story}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid min-h-0 flex-1 gap-2 overflow-y-auto pb-3">
          {profile.dimensions.map((dimension) => (
            <div key={dimension.label} className="glass-panel rounded-2xl p-3">
              <div className="mb-2 flex items-center justify-between text-sm font-black">
                <span>{dimension.label}</span>
                <span>{dimension.value}</span>
              </div>
              <div className="h-3 rounded-full bg-ink/10">
                <div className="h-full rounded-full bg-ink transition-all duration-700" style={{ width: `${dimension.value}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 pb-3 pt-3">
          <div className="rounded-2xl bg-white/70 px-4 py-3 text-xs font-bold text-ink/60">
            基底：{base?.name ?? '隐藏基底'} · 结果卡可截图发给 TA
          </div>
          <button className="primary-button w-full" type="button">
            发给 TA 看
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button className="secondary-button w-full" type="button" onClick={onRestart}>
              再调一杯
            </button>
            <button className="secondary-button w-full" type="button" onClick={onChangeTarget}>
              换个对象
            </button>
          </div>
        </div>
      </section>
    </MobileFrame>
  );
}

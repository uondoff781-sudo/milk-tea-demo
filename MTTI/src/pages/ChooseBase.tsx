import { MobileFrame } from '../components/MobileFrame';
import { teaBases } from '../data/mockData';
import type { TargetOption, TeaBase } from '../types';

type ChooseBaseProps = {
  selectedBase?: TeaBase;
  target?: TargetOption;
  onChoose: (base: TeaBase) => void;
};

const statLabels = ['甜度', '清醒', '攻击'];

export function ChooseBase({ selectedBase, target, onChoose }: ChooseBaseProps) {
  return (
    <MobileFrame eyebrow="Base">
      <section className="flex min-h-0 flex-1 flex-col">
        <div className="mb-4">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-tea/60">Step 03 · Drink Core</p>
          <h2 className="mt-2 text-3xl font-black text-ink">给{target?.name.replace('给', '') ?? 'TA'}选人格基底</h2>
          <p className="mt-2 text-sm font-semibold leading-6 text-ink/60">这一步像选角色皮肤，决定整杯奶茶的底色和第一印象。</p>
        </div>

        <div className="grid min-h-0 flex-1 gap-3 overflow-y-auto pb-3">
          {teaBases.map((base) => {
            const selected = selectedBase?.id === base.id;
            return (
              <button
                key={base.id}
                className={`card-button ${selected ? 'border-ink bg-white ring-2 ring-ink/10' : ''}`}
                type="button"
                onClick={() => onChoose(base)}
              >
                <div className="flex gap-3">
                  <div className={`h-20 w-20 shrink-0 rounded-[1.25rem] bg-gradient-to-br ${base.color}`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-black text-ink">{base.name}</h3>
                      <span className="shrink-0 rounded-full bg-ink px-2 py-1 text-[10px] font-black text-white">{base.badge}</span>
                    </div>
                    <p className="mt-2 text-xs font-semibold leading-5 text-ink/60">{base.note}</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {base.stats.map((stat, index) => (
                    <div key={statLabels[index]} className="rounded-2xl bg-ink/5 p-2">
                      <div className="text-[10px] font-black text-ink/40">{statLabels[index]}</div>
                      <div className="mt-1 text-base font-black text-ink">{stat}</div>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </MobileFrame>
  );
}

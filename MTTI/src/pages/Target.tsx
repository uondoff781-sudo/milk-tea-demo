import { targetOptions } from '../data/mockData';
import type { TargetOption } from '../types';
import { MobileFrame } from '../components/MobileFrame';

type TargetProps = {
  selectedTarget?: TargetOption;
  onChoose: (target: TargetOption) => void;
};

export function Target({ selectedTarget, onChoose }: TargetProps) {
  return (
    <MobileFrame eyebrow="Target">
      <section className="flex min-h-0 flex-1 flex-col">
        <div className="mb-4 rounded-[2rem] bg-ink p-5 text-white shadow-soft">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-white/45">Step 01</p>
          <h2 className="mt-3 text-3xl font-black leading-tight">这杯真实奶茶要调给谁？</h2>
          <p className="mt-3 text-sm font-semibold leading-6 text-white/60">
            先选投喂对象，后面的梗会自动带上关系语境。
          </p>
        </div>

        <div className="grid min-h-0 flex-1 gap-3 overflow-y-auto pb-4">
          {targetOptions.map((target) => {
            const selected = selectedTarget?.id === target.id;
            return (
              <button
                key={target.id}
                className={`card-button grid grid-cols-[1fr_auto] items-start gap-3 ${
                  selected ? 'border-ink bg-white ring-2 ring-ink/10' : ''
                }`}
                type="button"
                onClick={() => onChoose(target)}
              >
                <span>
                  <span className="block text-xl font-black text-ink">{target.name}</span>
                  <span className="mt-1 inline-flex rounded-full bg-berry/12 px-2 py-1 text-[10px] font-black text-berry">
                    {target.relation}
                  </span>
                  <span className="mt-3 block text-sm font-semibold leading-6 text-ink/60">{target.prompt}</span>
                </span>
                <span className="rounded-2xl bg-ink px-3 py-2 text-xs font-black text-white">{target.chip}</span>
              </button>
            );
          })}
        </div>
      </section>
    </MobileFrame>
  );
}

import { MobileFrame } from '../components/MobileFrame';

type StartProps = {
  onStart: () => void;
};

export function Start({ onStart }: StartProps) {
  return (
    <MobileFrame className="justify-between">
      <header className="pt-8">
        <div className="mb-5 inline-flex rounded-full border border-ink/10 bg-white/75 px-4 py-2 text-xs font-black text-ink/60 shadow-soft">
          抖音黑客松 · 互动空间原型
        </div>
        <h1 className="text-[3.5rem] font-black leading-[0.95] text-ink">给 TA 调一杯真实奶茶</h1>
        <p className="mt-5 text-base font-semibold leading-7 text-ink/60">
          不是占卜，是把你们关系里的真实小料摇进杯子里。
        </p>
      </header>

      <section className="my-6 rounded-[2rem] border-2 border-dashed border-ink/18 bg-white/60 p-5 shadow-soft">
        <div className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-ink/40">Blank UI Preview</div>
        <div className="grid gap-3">
          {['选投喂对象', '选人格基底', '加入 4 个真实小料', '摇出人格浓度', '生成可转发结果卡'].map((item, index) => (
            <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/70 p-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs font-black text-white">{index + 1}</span>
              <span className="text-sm font-black text-ink">{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-5">
        <div className="mb-4 grid grid-cols-3 gap-2 text-center text-xs font-black">
          <div className="glass-panel rounded-2xl p-3">
            <div className="text-lg">30s</div>
            <div className="mt-1 text-ink/45">出杯</div>
          </div>
          <div className="glass-panel rounded-2xl p-3">
            <div className="text-lg">社交</div>
            <div className="mt-1 text-ink/45">投喂</div>
          </div>
          <div className="glass-panel rounded-2xl p-3">
            <div className="text-lg">梗图</div>
            <div className="mt-1 text-ink/45">分享</div>
          </div>
        </div>
        <button className="primary-button w-full" type="button" onClick={onStart}>
          开始调制
        </button>
      </section>
    </MobileFrame>
  );
}

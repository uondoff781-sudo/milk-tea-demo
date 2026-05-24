import { MobileFrame } from '../components/MobileFrame';
import type { PermissionState } from '../types';

type PermissionProps = {
  permissionState: PermissionState;
  onRequest: () => Promise<PermissionState | 'granted' | 'denied' | 'unsupported'>;
  onContinue: () => void;
};

const stateText: Record<PermissionState, string> = {
  unknown: '正在检查动作感应能力。',
  unsupported: '这台设备不支持动作感应，点击模式照样能玩。',
  prompt: '开启后可以用真实摇晃冲刺高分。',
  granted: '摇摇模式已开启，准备进店调制。',
  denied: '没有动作权限也没关系，点击模式已就绪。',
};

export function Permission({ permissionState, onRequest, onContinue }: PermissionProps) {
  async function handleRequest() {
    const result = await onRequest();
    if (result === 'granted' || result === 'unsupported') {
      onContinue();
    }
  }

  return (
    <MobileFrame eyebrow="Motion">
      <section className="flex flex-1 flex-col justify-between">
        <div className="rounded-[2rem] bg-ink p-5 text-white shadow-soft">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-white/50">Step 02 · Interaction</p>
          <h2 className="mt-3 text-3xl font-black">选择玩法入口</h2>
          <p className="mt-3 text-sm font-semibold leading-6 text-white/70">{stateText[permissionState]}</p>
        </div>

        <div className="my-6 grid gap-3">
          <div className="glass-panel rounded-[1.6rem] p-5">
            <div className="text-sm font-black text-ink/45">玩法 A</div>
            <div className="mt-2 text-2xl font-black text-ink">摇手机</div>
            <p className="mt-2 text-sm font-semibold leading-6 text-ink/60">像摇奶茶一样摇出“真实浓度”，适合现场演示。</p>
          </div>
          <div className="glass-panel rounded-[1.6rem] p-5">
            <div className="text-sm font-black text-ink/45">玩法 B</div>
            <div className="mt-2 text-2xl font-black text-ink">狂点杯子</div>
            <p className="mt-2 text-sm font-semibold leading-6 text-ink/60">兼容电脑和不支持传感器的设备，保证原型可玩。</p>
          </div>
        </div>

        <div className="grid gap-3 pb-3">
          <button className="primary-button w-full" type="button" onClick={handleRequest}>
            开启摇摇模式
          </button>
          <button className="secondary-button w-full" type="button" onClick={onContinue}>
            直接点击模式
          </button>
        </div>
      </section>
    </MobileFrame>
  );
}

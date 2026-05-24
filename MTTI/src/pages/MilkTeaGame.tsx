import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import {
  addStats,
  emptyStats,
  relationToppings,
  relations,
  resultCopies,
  specialResults,
  teaBases,
  universalToppings,
  type Relation,
  type StatKey,
  type TeaBaseConfig,
  type Topping,
} from '../data/gameData';
import { useRealShake, type ShakeMode } from '../hooks/useRealShake';

type GameStep = 'relation' | 'base' | 'topping' | 'shake' | 'result';

type DragState = {
  topping: Topping;
  startedAt: number;
  x: number;
  y: number;
};

type Toast = {
  id: number;
  text: string;
};

type FusionEffect = 'megaphone';

const spoonLabels = ['1勺', '2勺', '3勺'];

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function getSpoonCount(ms: number) {
  if (ms >= 1200) return 3;
  if (ms >= 600) return 2;
  return 1;
}

function getAllToppings(relation: Relation) {
  return [...relationToppings[relation.id], ...universalToppings];
}

function makeCode(stats: Record<StatKey, number>) {
  const first = stats.cha - stats.stable >= 0 ? 'C' : 'S';
  const second = stats.mad - stats.emo >= 0 ? 'F' : 'E';
  const third = stats.pressure - stats.slack >= 0 ? 'P' : 'B';
  const fourth = stats.love - stats.social >= 0 ? 'L' : 'A';
  return `${first}${second}${third}${fourth}`;
}

function stars(count: number) {
  return '★★★★★'.slice(0, count) + '☆☆☆☆☆'.slice(0, 5 - count);
}

function RoleArt({ role }: { role: Relation }) {
  const [failed, setFailed] = useState(false);
  const src = `/assets/roles/${role.image}`;

  return (
    <div className="role-art" style={{ '--role-accent': role.theme.accent } as CSSProperties}>
      {!failed ? <img src={src} alt={role.name} onError={() => setFailed(true)} /> : null}
      {failed ? (
        <div className="role-fallback">
          <span>{role.name.slice(0, 1)}</span>
          <i />
          <b />
        </div>
      ) : null}
    </div>
  );
}

function GameShell({ children, theme }: { children: React.ReactNode; theme?: Relation['theme'] }) {
  return (
    <main
      className="game-shell"
      style={
        {
          '--theme-bg': theme?.bg ?? '#F7A8B8',
          '--theme-card': theme?.card ?? '#FFE4E8',
          '--theme-accent': theme?.accent ?? '#FF4D7D',
          '--theme-text': theme?.text ?? '#351B2A',
        } as CSSProperties
      }
    >
      {children}
    </main>
  );
}

function StepHeader({ step, title, subtitle }: { step: string; title: string; subtitle: string }) {
  return (
    <header className="step-header">
      <span>{step}</span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  );
}

function RelationStep({
  index,
  onIndexChange,
  onNext,
}: {
  index: number;
  onIndexChange: (index: number) => void;
  onNext: () => void;
}) {
  const startX = useRef<number | null>(null);
  const role = relations[index];
  const total = relations.length;

  function move(delta: number) {
    onIndexChange((index + delta + total) % total);
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (startX.current === null) return;
    const diff = event.clientX - startX.current;
    if (Math.abs(diff) > 40) move(diff > 0 ? -1 : 1);
    startX.current = null;
  }

  return (
    <GameShell theme={role.theme}>
      <StepHeader step="STEP 1 / 5" title="给谁摇一杯？" subtitle="左右滑动抽一张关系卡" />

      <section
        className="role-carousel"
        onPointerDown={(event) => {
          startX.current = event.clientX;
        }}
        onPointerUp={handlePointerUp}
      >
        {relations.map((item, itemIndex) => {
          let offset = itemIndex - index;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
          const isActive = offset === 0;
          return (
            <article
              key={item.id}
              className={`role-card ${isActive ? 'active' : ''}`}
              style={
                {
                  '--x': `calc(-50% + ${offset * 88}px)`,
                  '--scale': isActive ? 1 : 0.82,
                  '--rot': `${offset * -5}deg`,
                  '--card-opacity': Math.abs(offset) > 1 ? 0 : isActive ? 1 : 0.68,
                  '--card-bg': item.theme.card,
                  '--card-accent': item.theme.accent,
                  '--card-text': item.theme.text,
                } as CSSProperties
              }
            >
              <div className="bubble">{item.monologue}</div>
              <RoleArt role={item} />
              <h2>{item.name}</h2>
              <div className="role-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          );
        })}
      </section>

      <div className="role-dots">
        {relations.map((item, itemIndex) => (
          <button key={item.id} className={itemIndex === index ? 'on' : ''} onClick={() => onIndexChange(itemIndex)} aria-label={item.name} />
        ))}
      </div>

      <button className="game-primary" onClick={onNext}>
        就摇这一位
      </button>
    </GameShell>
  );
}

function MilkTeaCup({
  base,
  isPouring,
  isGlowing,
  toppingSpoons,
  toppings,
  recentTopping,
  fusionEffects = [],
  compact = false,
}: {
  base?: TeaBaseConfig;
  isPouring?: boolean;
  isGlowing?: boolean;
  toppingSpoons?: Record<string, number>;
  toppings?: Topping[];
  recentTopping?: Topping | null;
  fusionEffects?: FusionEffect[];
  compact?: boolean;
}) {
  const liquidColor = base?.color ?? '#F5D8A8';
  const liquidLight = base?.light ?? '#FFF0C8';
  const entries = toppings?.filter((item) => (toppingSpoons?.[item.id] ?? 0) > 0) ?? [];
  const liquidTopping = recentTopping && ['cream', 'syrup', 'powder'].includes(recentTopping.kind) ? recentTopping : null;

  return (
    <div className={`milk-stage ${compact ? 'compact' : ''} ${isGlowing ? 'glow' : ''}`}>
      {isPouring ? (
        <>
          <div className="magic-teapot" style={{ '--tea-color': base?.pour ?? '#F5D8A8' } as CSSProperties}>
            <span />
          </div>
          <div className="pour-stream" style={{ background: base?.pour ?? '#F5D8A8' }} />
          <div className="flow-beads" style={{ '--tea-color': base?.pour ?? '#F5D8A8' } as CSSProperties}>
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="splash-drops">
            <i />
            <i />
            <i />
          </div>
        </>
      ) : null}

      <div className="milk-cup">
        <div
          className={`cup-liquid ${base?.id ?? ''}`}
          style={
            {
              '--liquid': liquidColor,
              '--liquid-light': liquidLight,
              '--blend-color': liquidTopping?.color ?? liquidColor,
              height: base ? (compact ? '68%' : '72%') : '18%',
            } as CSSProperties
          }
        >
          {liquidTopping ? <div className="blend-wash" /> : null}
          <div className="liquid-wave" />
          {base?.id === 'soda' ? <div className="cup-bubbles"><i /><i /><i /><i /></div> : null}
          {base?.id === 'matcha' ? <div className="matcha-specks"><i /><i /><i /><i /><i /></div> : null}
          {base?.id === 'sugar' ? <div className="sugar-shine" /> : null}
        </div>

        <div className="ingredient-layer">
          {liquidTopping ? (
            <span className={`additive-drop ${liquidTopping.kind}`} style={{ background: liquidTopping.color }}>
              <i />
            </span>
          ) : null}
          {recentTopping ? <span className="fusion-ripple" style={{ background: recentTopping.color }} /> : null}
          {fusionEffects.includes('megaphone') ? (
            <span className="combo-megaphone">
              <i />
              <b />
            </span>
          ) : null}
          {entries.map((item) => {
            const count = toppingSpoons?.[item.id] ?? 0;
            if (item.kind === 'cream') {
              return <div key={item.id} className="cream-layer" style={{ height: `${18 + count * 6}px`, background: item.color }} />;
            }
            if (item.kind === 'syrup') {
              return Array.from({ length: count }).map((_, idx) => (
                <span key={`${item.id}-${idx}`} className="syrup-line" style={{ left: `${26 + idx * 18}%`, background: item.color }} />
              ));
            }
            if (item.kind === 'powder') {
              return Array.from({ length: count * 5 }).map((_, idx) => (
                <span
                  key={`${item.id}-${idx}`}
                  className="powder-dot"
                  style={{ left: `${18 + ((idx * 13) % 62)}%`, top: `${18 + ((idx * 17) % 34)}%`, background: item.color }}
                />
              ));
            }
            return Array.from({ length: count * 5 }).map((_, idx) => (
              <span
                key={`${item.id}-${idx}`}
                className={`solid-topping ${item.kind}`}
                style={{
                  left: `${15 + ((idx * 15 + Math.floor(idx / 7) * 8) % 68)}%`,
                  bottom: `${6 + Math.floor(idx / 7) * 11 + (idx % 2) * 3}%`,
                  zIndex: 4 + Math.floor(idx / 7),
                  background: item.color,
                  animationDelay: `${idx * 60}ms`,
                }}
              />
            ));
          })}
        </div>
      </div>
    </div>
  );
}

function BaseStep({
  selected,
  onSelect,
  onNext,
}: {
  selected?: TeaBaseConfig;
  onSelect: (base: TeaBaseConfig) => void;
  onNext: () => void;
}) {
  const [pouringId, setPouringId] = useState<string | null>(null);

  function choose(base: TeaBaseConfig) {
    setPouringId(base.id);
    onSelect(base);
    window.setTimeout(() => setPouringId(null), 920);
  }

  return (
    <GameShell>
      <StepHeader step="STEP 2 / 5" title="选一个茶底" subtitle="不看数值，凭直觉倒进杯子" />

      <section className="base-cup-zone">
        <MilkTeaCup base={selected} isPouring={Boolean(pouringId)} />
      </section>

      <section className="bar-counter">
        <div className="counter-title">吧台茶底</div>
        <div className="base-cans">
          {teaBases.map((base) => (
            <button
              key={base.id}
              className={`base-can ${selected?.id === base.id ? 'selected' : ''} ${pouringId === base.id ? 'pouring' : ''}`}
              onClick={() => choose(base)}
            >
              <span className="can-color" style={{ background: `linear-gradient(180deg, ${base.light}, ${base.color})` }} />
              <b>{base.name}</b>
              <small>{base.texture}</small>
            </button>
          ))}
        </div>
      </section>

      <button className="game-primary" disabled={!selected || Boolean(pouringId)} onClick={onNext}>
        去加小料
      </button>
    </GameShell>
  );
}

function ToppingStep({
  relation,
  base,
  toppingSpoons,
  onChange,
  onNext,
}: {
  relation: Relation;
  base?: TeaBaseConfig;
  toppingSpoons: Record<string, number>;
  onChange: (next: Record<string, number>) => void;
  onNext: () => void;
}) {
  const cupRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [chargeMs, setChargeMs] = useState(0);
  const [toast, setToast] = useState<Toast | null>(null);
  const [recentTopping, setRecentTopping] = useState<Topping | null>(null);
  const toppings = useMemo(() => getAllToppings(relation), [relation]);
  const spoonCount = getSpoonCount(chargeMs);
  const fusionEffects = toppingSpoons.speaker && toppingSpoons.alarm ? (['megaphone'] as FusionEffect[]) : [];

  useEffect(() => {
    if (!drag) {
      setChargeMs(0);
      return;
    }
    const timer = window.setInterval(() => setChargeMs(Date.now() - drag.startedAt), 70);
    return () => window.clearInterval(timer);
  }, [drag]);

  function showToast(text: string) {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => setToast((current) => (current?.id === id ? null : current)), 1200);
  }

  function startDrag(event: ReactPointerEvent<HTMLButtonElement>, topping: Topping) {
    if ((toppingSpoons[topping.id] ?? 0) >= 3) {
      showToast(`${topping.name}最多 3 勺`);
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrag({ topping, startedAt: Date.now(), x: event.clientX, y: event.clientY });
  }

  function moveDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!drag) return;
    setDrag((current) => (current ? { ...current, x: event.clientX, y: event.clientY } : current));
  }

  function endDrag(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!drag) return;
    const rect = cupRef.current?.getBoundingClientRect();
    const inside = rect ? event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom : false;
    const current = toppingSpoons[drag.topping.id] ?? 0;
    const add = clamp(spoonCount, 1, 3 - current);

    if (inside && add > 0) {
      onChange({ ...toppingSpoons, [drag.topping.id]: current + add });
      setRecentTopping(drag.topping);
      window.setTimeout(() => setRecentTopping(null), 900);
      showToast(`+${add}勺 ${drag.topping.name}`);
      if ('vibrate' in navigator) navigator.vibrate(18);
    } else {
      showToast('没进杯口，弹回啦');
    }
    setDrag(null);
  }

  return (
    <GameShell theme={relation.theme}>
      <StepHeader step="STEP 3 / 5" title="拖动加料" subtitle="按住蓄力，拖到杯口松手" />

      <section className="topping-cup-zone">
        <div ref={cupRef} className="cup-drop-target">
          <MilkTeaCup
            base={base}
            isGlowing={Boolean(drag)}
            toppingSpoons={toppingSpoons}
            toppings={toppings}
            recentTopping={recentTopping}
            fusionEffects={fusionEffects}
            compact
          />
          <span className="cup-mouth-label">杯口区域</span>
        </div>
        {drag ? (
          <div className="charge-panel">
            <div className="charge-track">
              <span style={{ width: `${clamp((chargeMs / 1200) * 100, 8, 100)}%` }} />
            </div>
            <b>{spoonLabels[spoonCount - 1]}</b>
          </div>
        ) : null}
        {toast ? <div className="toast-pop">{toast.text}</div> : null}
      </section>

      <section className="bar-counter toppings-counter">
        <div className="counter-title">{relation.name}专属小料 + 通用小料</div>
        <div className="topping-grid">
          {toppings.map((topping) => {
            const count = toppingSpoons[topping.id] ?? 0;
            return (
              <button
                key={topping.id}
                className={`topping-tile ${count >= 3 ? 'maxed' : ''}`}
                onPointerDown={(event) => startDrag(event, topping)}
                onPointerMove={moveDrag}
                onPointerUp={endDrag}
                onPointerCancel={() => setDrag(null)}
              >
                <span className="topping-swatch" style={{ background: topping.color }} />
                <b>{topping.name}</b>
                <small>{topping.caption}</small>
                <i>{count}/3</i>
              </button>
            );
          })}
        </div>
      </section>

      {drag ? (
        <div className={`drag-ghost ${drag.topping.kind}`} style={{ transform: `translate(${drag.x - 32}px, ${drag.y - 32}px)` }}>
          <span style={{ background: drag.topping.color }} />
          <b>{drag.topping.kind === 'syrup' ? '挤' : drag.topping.kind === 'powder' ? '撒' : drag.topping.kind === 'cream' ? '抹' : '夹'}</b>
        </div>
      ) : null}

      <button className="game-primary" onClick={onNext}>
        去摇奶茶
      </button>
    </GameShell>
  );
}

function ShakeStep({
  relation,
  onFinish,
}: {
  relation: Relation;
  onFinish: (mode: ShakeMode, wildMs: number) => void;
}) {
  const { permission, progress, energy, mode, requestPermission } = useRealShake(true, onFinish);

  const statusText = {
    gentle: '轻轻摇：嘴上没事，其实忍了很久',
    rhythm: '节奏摇：边吐槽边觉得好玩',
    wild: '发疯狂摇中：积怨已久，恨不得摇爆',
  }[mode];

  return (
    <GameShell theme={relation.theme}>
      <section className="shake-screen">
        <StepHeader step="STEP 4 / 5" title="摇出茶汤情绪" subtitle="进度满格后自动出结果" />

        <div className="shake-stage">
          <div className={`shake-cup ${mode}`}>
            <MilkTeaCup base={teaBases[3]} compact />
          </div>
          <div className="afterimage one" />
          <div className="afterimage two" />
        </div>

        <div className="shake-status">{statusText}</div>

        <div className="progress-wrap">
          <div className="progress-label">
            <span>摇晃进度</span>
            <b>{Math.round(progress)}%</b>
          </div>
          <div className="progress-bar">
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="energy-meter">
            <span>当前摇动能量</span>
            <i style={{ width: `${energy}%` }} />
          </div>
        </div>

        {permission === 'prompt' ? (
          <button className="game-primary" onClick={requestPermission}>
            开启摇晃检测
          </button>
        ) : null}

        {permission === 'denied' || permission === 'unsupported' ? (
          <div className="sensor-tip">当前环境无法读取摇晃。请用支持陀螺仪的手机浏览器打开，核心进度只由真实摇动产生。</div>
        ) : null}

        <div className="real-shake-note">拿起手机，像摇奶茶一样连续晃动</div>
      </section>
    </GameShell>
  );
}

function ResultStep({
  relation,
  base,
  toppingSpoons,
  shakeMode,
  wildMs,
  onRestart,
}: {
  relation: Relation;
  base?: TeaBaseConfig;
  toppingSpoons: Record<string, number>;
  shakeMode: ShakeMode;
  wildMs: number;
  onRestart: () => void;
}) {
  const toppings = useMemo(() => getAllToppings(relation), [relation]);
  const [shareTip, setShareTip] = useState('');

  const result = useMemo(() => {
    const stats = emptyStats();
    if (base) addStats(stats, base.stats);
    toppings.forEach((topping) => {
      const spoons = toppingSpoons[topping.id] ?? 0;
      if (spoons > 0) addStats(stats, topping.stats, spoons);
    });

    if (shakeMode === 'gentle') addStats(stats, { stable: 10, emo: 5 });
    if (shakeMode === 'rhythm') addStats(stats, { social: 10 });
    if (shakeMode === 'wild') addStats(stats, { mad: 15, cha: 5 });

    const totalSpoons = Object.values(toppingSpoons).reduce((sum, value) => sum + value, 0);
    const code = makeCode(stats);
    const copy = resultCopies[code] ?? { title: `${code} 人格特调`, roast: '这杯有点复杂，建议边喝边观察。', danger: 3 };
    const special =
      wildMs >= 5000 ? specialResults.wildShake : totalSpoons >= 9 ? specialResults.manyScoops : totalSpoons === 0 ? specialResults.noToppings : null;

    const weights = [
      ...(base ? [{ name: base.name, weight: 3 }] : []),
      ...toppings
        .filter((topping) => (toppingSpoons[topping.id] ?? 0) > 0)
        .map((topping) => ({ name: topping.name, weight: toppingSpoons[topping.id] ?? 0 })),
    ];
    const totalWeight = weights.reduce((sum, item) => sum + item.weight, 0) || 1;
    const ingredients = weights.map((item) => ({ name: item.name, percent: Math.max(8, Math.round((item.weight / totalWeight) * 100)) }));

    return {
      code: special?.code ?? code,
      title: special?.title ?? copy.title,
      roast: special?.roast ?? copy.roast,
      danger: special?.danger ?? copy.danger,
      ingredients,
    };
  }, [base, shakeMode, toppingSpoons, toppings, wildMs]);

  async function share() {
    const text = `我给${relation.name}摇出了《${result.title}》：${result.roast}`;
    if ('share' in navigator) {
      try {
        await navigator.share({ title: '给TA摇一杯', text });
        return;
      } catch {
        // 用户取消分享时，走轻提示即可。
      }
    }
    setShareTip('分享文案已准备好，截图发给 TA 更有杀伤力');
    window.setTimeout(() => setShareTip(''), 1600);
  }

  return (
    <GameShell theme={relation.theme}>
      <section className="result-poster">
        <div className="poster-frame">
          <p className="poster-kicker">{relation.name}奶茶铺·大鉴定报告</p>
          <h1>《{result.title}》</h1>
          <div className="mbti-code">{result.code}</div>

          <section className="ingredient-report">
            <h2>成分表</h2>
            {result.ingredients.map((item) => (
              <div key={item.name} className="ingredient-row">
                <span>{item.name}</span>
                <div>
                  <i style={{ width: `${item.percent}%` }} />
                </div>
                <b>{item.percent}%</b>
              </div>
            ))}
          </section>

          <section className="roast-box">
            <span>系统锐评</span>
            <p>{result.roast}</p>
          </section>

          <div className="danger-line">
            <span>危险指数</span>
            <b>{stars(result.danger)}</b>
          </div>
        </div>

        {shareTip ? <div className="toast-pop result-toast">{shareTip}</div> : null}

        <div className="result-actions">
          <button className="game-secondary" onClick={onRestart}>
            再摇一杯
          </button>
          <button className="game-primary" onClick={share}>
            发给 TA 看，看 TA 敢不敢喝
          </button>
        </div>
      </section>
    </GameShell>
  );
}

export function MilkTeaGame() {
  const [step, setStep] = useState<GameStep>('relation');
  const [roleIndex, setRoleIndex] = useState(1);
  const [base, setBase] = useState<TeaBaseConfig | undefined>();
  const [toppingSpoons, setToppingSpoons] = useState<Record<string, number>>({});
  const [shakeMode, setShakeMode] = useState<ShakeMode>('gentle');
  const [wildMs, setWildMs] = useState(0);
  const relation = relations[roleIndex];

  function restart() {
    setStep('relation');
    setRoleIndex(1);
    setBase(undefined);
    setToppingSpoons({});
    setShakeMode('gentle');
    setWildMs(0);
  }

  if (step === 'relation') {
    return <RelationStep index={roleIndex} onIndexChange={setRoleIndex} onNext={() => setStep('base')} />;
  }

  if (step === 'base') {
    return <BaseStep selected={base} onSelect={setBase} onNext={() => setStep('topping')} />;
  }

  if (step === 'topping') {
    return <ToppingStep relation={relation} base={base} toppingSpoons={toppingSpoons} onChange={setToppingSpoons} onNext={() => setStep('shake')} />;
  }

  if (step === 'shake') {
    return (
      <ShakeStep
        relation={relation}
        onFinish={(mode, nextWildMs) => {
          setShakeMode(mode);
          setWildMs(nextWildMs);
          setStep('result');
        }}
      />
    );
  }

  return <ResultStep relation={relation} base={base} toppingSpoons={toppingSpoons} shakeMode={shakeMode} wildMs={wildMs} onRestart={restart} />;
}

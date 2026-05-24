type ScreenKind =
  | 'cover'
  | 'grid'
  | 'permission'
  | 'cards'
  | 'ratio'
  | 'shake'
  | 'loading'
  | 'result'
  | 'share';

type ScreenSpec = {
  id: string;
  label: string;
  title: string;
  note: string;
  kind: ScreenKind;
  items?: string[];
};

const screens: ScreenSpec[] = [
  {
    id: '00',
    label: '封面',
    title: '奶茶游戏',
    note: '入口和主视觉占位',
    kind: 'cover',
    items: ['主视觉', '开始按钮', '副入口'],
  },
  {
    id: '01',
    label: '对象',
    title: '选择对象',
    note: '决定后续语境',
    kind: 'grid',
    items: ['自己', '朋友', '同事', '室友', '心动', '前任'],
  },
  {
    id: '02',
    label: '授权',
    title: '玩法入口',
    note: '摇一摇或点击',
    kind: 'permission',
    items: ['摇手机', '点杯子'],
  },
  {
    id: '03',
    label: '茶底',
    title: '选择茶底',
    note: '决定基础风味',
    kind: 'cards',
    items: ['奶茶底', '咖啡底', '芋泥底', '抹茶底'],
  },
  {
    id: '04',
    label: '小料',
    title: '加入小料',
    note: '四轮选择',
    kind: 'cards',
    items: ['事件', '反应', '口味', '隐藏'],
  },
  {
    id: '05',
    label: '比例',
    title: '调整比例',
    note: '强度和风险',
    kind: 'ratio',
    items: ['少量', '正常', '爆量'],
  },
  {
    id: '06',
    label: '摇杯',
    title: '摇出浓度',
    note: '核心互动',
    kind: 'shake',
    items: ['倒计时', '浓度条', '杯子'],
  },
  {
    id: '07',
    label: '制作',
    title: '生成中',
    note: '过渡反馈',
    kind: 'loading',
    items: ['分析', '匹配', '出杯'],
  },
  {
    id: '08',
    label: '结果',
    title: '结果卡',
    note: '截图和分享',
    kind: 'result',
    items: ['人格名', '奶茶名', '指数', '成分'],
  },
  {
    id: '09',
    label: '分享',
    title: '分享面板',
    note: '二次传播入口',
    kind: 'share',
    items: ['保存', '发给 TA', '再来一杯'],
  },
];

function PhoneShell({ screen }: { screen: ScreenSpec }) {
  return (
    <div className="mx-auto w-full max-w-[292px] rounded-[1.8rem] border border-ink/12 bg-white p-3 shadow-soft">
      <div className="min-h-[390px] overflow-hidden rounded-[1.4rem] border border-ink/10 bg-[#F7F2EA] p-3">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-full bg-ink px-3 py-1 text-[10px] font-black text-white">{screen.id}</span>
          <span className="text-[10px] font-black text-ink/35">9:16</span>
        </div>
        <ScreenBody screen={screen} />
      </div>
    </div>
  );
}

function ScreenBody({ screen }: { screen: ScreenSpec }) {
  if (screen.kind === 'cover') {
    return (
      <div className="flex min-h-[330px] flex-col justify-between">
        <div>
          <div className="relative h-28 rounded-[1.25rem] border border-dashed border-ink/20 bg-white/70">
            <div className="absolute left-1/2 top-8 h-20 w-24 -translate-x-1/2 rounded-b-[2rem] rounded-t-xl border-[3px] border-ink/55 bg-[#D9B47E]" />
            <div className="absolute bottom-4 left-8 h-3 w-20 rounded-full bg-ink/10" />
            <div className="absolute bottom-4 right-8 h-3 w-14 rounded-full bg-ink/10" />
          </div>
          <h3 className="mt-4 text-3xl font-black leading-none text-ink">{screen.title}</h3>
          <p className="mt-3 text-sm font-bold text-ink/50">{screen.note}</p>
        </div>
        <div className="grid gap-3">
          <div className="h-12 rounded-full bg-ink" />
          <div className="mx-auto h-3 w-28 rounded-full bg-ink/12" />
        </div>
      </div>
    );
  }

  if (screen.kind === 'grid') {
    return (
      <div className="grid gap-3">
        <MiniHeader screen={screen} />
        <div className="grid grid-cols-2 gap-3">
          {screen.items?.map((item, index) => (
            <div key={item} className={`h-20 rounded-[1.15rem] border p-3 ${index === 0 ? 'border-ink bg-white' : 'border-ink/10 bg-white/65'}`}>
              <div className="h-8 w-8 rounded-full bg-ink/85" />
              <div className="mt-4 h-3 w-16 rounded-full bg-ink/20" />
              <div className="mt-2 h-2 w-10 rounded-full bg-ink/10" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (screen.kind === 'permission') {
    return (
      <div className="grid gap-4">
        <MiniHeader screen={screen} dark />
        {screen.items?.map((item, index) => (
          <div key={item} className="rounded-[1.35rem] bg-white/75 p-4">
            <div className="h-10 w-10 rounded-2xl bg-ink/85" />
            <div className="mt-4 h-4 w-24 rounded-full bg-ink/18" />
            <div className="mt-3 h-2 w-full rounded-full bg-ink/8" />
            <div className="mt-2 h-2 w-2/3 rounded-full bg-ink/8" />
            {index === 0 ? <div className="mt-4 h-10 rounded-full bg-ink" /> : null}
          </div>
        ))}
      </div>
    );
  }

  if (screen.kind === 'cards') {
    return (
      <div className="grid gap-3">
        <MiniHeader screen={screen} />
        {screen.items?.map((item, index) => (
          <div key={item} className={`rounded-[1.25rem] border p-3 ${index === 0 ? 'border-ink bg-white' : 'border-ink/10 bg-white/70'}`}>
            <div className="flex gap-3">
              <div className={`h-16 w-16 rounded-2xl ${index % 2 === 0 ? 'bg-[#D9B47E]' : 'bg-[#9DBA8E]'}`} />
              <div className="flex-1">
                <div className="h-4 w-24 rounded-full bg-ink/20" />
                <div className="mt-3 h-2 w-full rounded-full bg-ink/8" />
                <div className="mt-2 h-2 w-3/4 rounded-full bg-ink/8" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (screen.kind === 'ratio') {
    return (
      <div className="grid gap-5">
        <MiniHeader screen={screen} />
        <div className="rounded-[1.5rem] bg-white/70 p-4">
          <div className="mx-auto h-24 w-20 rounded-b-[2rem] rounded-t-xl border-[3px] border-ink/60 bg-[#D9B47E]" />
          <div className="mt-5 h-3 rounded-full bg-ink/10">
            <div className="h-full w-2/3 rounded-full bg-ink" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {screen.items?.map((item, index) => (
            <div key={item} className={`h-14 rounded-2xl ${index === 1 ? 'bg-ink' : 'bg-white/75'}`} />
          ))}
        </div>
      </div>
    );
  }

  if (screen.kind === 'shake') {
    return (
      <div className="flex min-h-[330px] flex-col">
        <MiniHeader screen={screen} />
        <div className="my-auto">
          <div className="mx-auto h-36 w-28 rounded-b-[2.5rem] rounded-t-xl border-4 border-ink/70 bg-[#D9B47E]" />
          <div className="mt-6 grid grid-cols-3 gap-2">
            <div className="h-16 rounded-2xl bg-white/75" />
            <div className="h-16 rounded-2xl bg-white/75" />
            <div className="h-16 rounded-2xl bg-white/75" />
          </div>
          <div className="mt-4 h-4 rounded-full bg-white">
            <div className="h-full w-3/4 rounded-full bg-ink" />
          </div>
        </div>
      </div>
    );
  }

  if (screen.kind === 'loading') {
    return (
      <div className="grid gap-4">
        <MiniHeader screen={screen} dark />
        {screen.items?.map((item, index) => (
          <div key={item} className="flex items-center gap-3 rounded-[1.25rem] bg-white/75 p-4">
            <div className="h-8 w-8 rounded-full bg-ink/80" />
            <div className="flex-1">
              <div className="h-3 w-28 rounded-full bg-ink/18" />
              <div className="mt-2 h-2 w-full rounded-full bg-ink/8" />
            </div>
            <div className={`h-3 w-3 rounded-full ${index === 2 ? 'bg-berry' : 'bg-ink/20'}`} />
          </div>
        ))}
      </div>
    );
  }

  if (screen.kind === 'result') {
    return (
      <div className="grid gap-3">
        <MiniHeader screen={screen} dark />
        <div className="grid grid-cols-[1fr_5rem] gap-3">
          <div className="rounded-[1.25rem] bg-white/75 p-4">
            <div className="h-5 w-28 rounded-full bg-ink/22" />
            <div className="mt-3 h-3 w-full rounded-full bg-ink/8" />
            <div className="mt-2 h-3 w-2/3 rounded-full bg-ink/8" />
          </div>
          <div className="rounded-[1.25rem] bg-white/75 p-4">
            <div className="mx-auto h-12 w-12 rounded-full bg-berry/75" />
          </div>
        </div>
        {screen.items?.map((item, index) => (
          <div key={item} className="rounded-2xl bg-white/70 p-3">
            <div className="flex items-center justify-between">
              <div className="h-3 w-20 rounded-full bg-ink/18" />
              <div className="h-3 w-8 rounded-full bg-ink/18" />
            </div>
            <div className="mt-3 h-2 rounded-full bg-ink/10">
              <div className="h-full rounded-full bg-ink" style={{ width: `${48 + index * 12}%` }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex min-h-[330px] flex-col">
      <MiniHeader screen={screen} />
      <div className="my-auto rounded-[1.5rem] border border-dashed border-ink/20 bg-white/70 p-4">
        <div className="h-36 rounded-[1.25rem] bg-[#E7D6BC]" />
        <div className="mt-4 h-4 w-32 rounded-full bg-ink/20" />
        <div className="mt-3 h-2 w-full rounded-full bg-ink/8" />
        <div className="mt-2 h-2 w-2/3 rounded-full bg-ink/8" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {screen.items?.map((item) => (
          <div key={item} className="h-12 rounded-full bg-ink/90" />
        ))}
      </div>
    </div>
  );
}

function MiniHeader({ screen, dark = false }: { screen: ScreenSpec; dark?: boolean }) {
  return (
    <div className={`rounded-[1.35rem] p-4 ${dark ? 'bg-ink text-white' : 'bg-white/70 text-ink'}`}>
      <div className={`h-3 w-16 rounded-full ${dark ? 'bg-white/35' : 'bg-ink/18'}`} />
      <h3 className="mt-3 text-2xl font-black leading-tight">{screen.title}</h3>
      <p className={`mt-2 text-xs font-bold ${dark ? 'text-white/50' : 'text-ink/45'}`}>{screen.note}</p>
    </div>
  );
}

function Slide({ screen, index }: { screen: ScreenSpec; index: number }) {
  return (
    <section className="grid h-[100dvh] snap-start grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-5 py-4">
      <header>
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-black text-ink shadow-sm">{screen.label}</span>
          <span className="text-xs font-black text-ink/35">{index + 1}/{screens.length}</span>
        </div>
        <h1 className="max-w-[9em] text-[2.35rem] font-black leading-none text-ink">{screen.title}</h1>
        <p className="mt-2 text-base font-black text-tea">{screen.note}</p>
      </header>

      <div className="grid place-items-center">
        <PhoneShell screen={screen} />
      </div>

      <footer className="rounded-2xl bg-ink px-4 py-3 text-white shadow-soft">
        <div className="text-xs font-black text-white/45">毛坯说明</div>
        <div className="mt-1 text-sm font-black">只定结构、层级、状态和入口，文案后续替换。</div>
      </footer>
    </section>
  );
}

export function Showcase() {
  return (
    <main className="mx-auto h-[100dvh] w-full max-w-[430px] snap-y snap-mandatory overflow-y-auto overflow-x-hidden scroll-smooth">
      {screens.map((screen, index) => (
        <Slide key={screen.id} screen={screen} index={index} />
      ))}
    </main>
  );
}

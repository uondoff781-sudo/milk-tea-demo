import type { PropsWithChildren } from 'react';

type MobileFrameProps = PropsWithChildren<{
  eyebrow?: string;
  className?: string;
}>;

export function MobileFrame({ eyebrow, className = '', children }: MobileFrameProps) {
  return (
    <main className={`phone-shell flex min-h-[100dvh] flex-col px-5 py-5 ${className}`}>
      {eyebrow ? (
        <div className="mb-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">
          <span>MTTI</span>
          <span>{eyebrow}</span>
        </div>
      ) : null}
      {children}
    </main>
  );
}

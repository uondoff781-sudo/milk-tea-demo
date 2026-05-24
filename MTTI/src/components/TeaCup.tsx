type TeaCupProps = {
  isShaking?: boolean;
  bubbleLevel?: number;
  className?: string;
};

const bubbles = Array.from({ length: 10 }, (_, index) => index);

export function TeaCup({ isShaking = false, bubbleLevel = 0, className = '' }: TeaCupProps) {
  const visibleBubbles = Math.max(2, Math.ceil((bubbleLevel / 100) * bubbles.length));

  return (
    <div className={`relative mx-auto h-56 w-44 ${className}`}>
      <div
        className={`absolute inset-x-5 top-1 h-9 rounded-t-[2rem] border-4 border-ink/75 bg-white/70 ${
          isShaking ? 'animate-tiltCup' : ''
        }`}
      />
      <div
        className={`absolute inset-x-3 top-8 h-44 overflow-hidden rounded-b-[2.5rem] rounded-t-xl border-4 border-ink/75 bg-white/45 shadow-soft ${
          isShaking ? 'animate-tiltCup' : ''
        }`}
      >
        <div className="absolute inset-x-1 bottom-1 h-[78%] rounded-b-[2rem] rounded-t-xl bg-gradient-to-b from-[#F0BF75] via-[#C98248] to-[#8E5739]">
          <div className="absolute inset-x-5 top-6 h-6 rounded-full bg-white/25" />
          <div className="absolute left-4 top-16 h-3 w-3 rounded-full bg-[#39241b]/70" />
          <div className="absolute left-14 top-28 h-4 w-4 rounded-full bg-[#39241b]/70" />
          <div className="absolute right-8 top-20 h-3 w-3 rounded-full bg-[#39241b]/70" />
        </div>

        {bubbles.slice(0, visibleBubbles).map((bubble) => (
          <span
            key={bubble}
            className={`absolute bottom-12 rounded-full bg-white/70 ${isShaking ? 'animate-bubbleUp' : 'opacity-50'}`}
            style={{
              left: `${14 + ((bubble * 17) % 76)}%`,
              width: `${6 + (bubble % 3) * 3}px`,
              height: `${6 + (bubble % 3) * 3}px`,
              animationDelay: `${bubble * 0.12}s`,
            }}
          />
        ))}
      </div>
      <div className="absolute -right-1 top-20 h-20 w-8 rounded-r-full border-4 border-l-0 border-ink/70" />
      <div className="absolute inset-x-12 bottom-0 h-4 rounded-full bg-ink/15" />
    </div>
  );
}

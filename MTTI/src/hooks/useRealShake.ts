import { useCallback, useEffect, useRef, useState } from 'react';

export type ShakeMode = 'gentle' | 'rhythm' | 'wild';
export type MotionPermission = 'unknown' | 'prompt' | 'granted' | 'denied' | 'unsupported';

type MotionSnapshot = {
  x: number;
  y: number;
  z: number;
  at: number;
};

const SHAKE_GATE = 10;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function classifyShake(diff: number): ShakeMode {
  if (diff > 45) return 'wild';
  if (diff > 24) return 'rhythm';
  return 'gentle';
}

export function useRealShake(active: boolean, onComplete: (mode: ShakeMode, wildMs: number) => void) {
  const [permission, setPermission] = useState<MotionPermission>('unknown');
  const [progress, setProgress] = useState(0);
  const [energy, setEnergy] = useState(0);
  const [mode, setMode] = useState<ShakeMode>('gentle');
  const previous = useRef<MotionSnapshot | null>(null);
  const lastVibrateAt = useRef(0);
  const wildMsRef = useRef(0);
  const finished = useRef(false);
  const milestoneRef = useRef(0);

  useEffect(() => {
    if (typeof DeviceMotionEvent === 'undefined') {
      setPermission('unsupported');
      return;
    }

    const request = (DeviceMotionEvent as DeviceMotionEventConstructor).requestPermission;
    setPermission(typeof request === 'function' ? 'prompt' : 'granted');
  }, []);

  const requestPermission = useCallback(async () => {
    if (typeof DeviceMotionEvent === 'undefined') {
      setPermission('unsupported');
      return;
    }

    const request = (DeviceMotionEvent as DeviceMotionEventConstructor).requestPermission;
    if (typeof request !== 'function') {
      setPermission('granted');
      return;
    }

    try {
      const result = await request();
      setPermission(result === 'granted' ? 'granted' : 'denied');
    } catch {
      setPermission('denied');
    }
  }, []);

  useEffect(() => {
    if (!active || permission !== 'granted') return;

    function handleMotion(event: DeviceMotionEvent) {
      const source = event.accelerationIncludingGravity ?? event.acceleration;
      if (!source) return;

      const current = { x: source.x ?? 0, y: source.y ?? 0, z: source.z ?? 0, at: Date.now() };
      if (!previous.current) {
        previous.current = current;
        return;
      }

      const elapsed = Math.max(current.at - previous.current.at, 16);
      const diff =
        (Math.abs(current.x - previous.current.x) + Math.abs(current.y - previous.current.y) + Math.abs(current.z - previous.current.z)) /
        elapsed *
        100;

      previous.current = current;
      setEnergy((value) => Math.max(value * 0.72, clamp(diff * 1.25, 0, 100)));
      if (diff < SHAKE_GATE) return;

      const nextMode = classifyShake(diff);
      setMode(nextMode);
      if (nextMode === 'wild') wildMsRef.current += Math.min(260, elapsed);

      setProgress((value) => {
        const next = clamp(value + (nextMode === 'wild' ? 5.4 : nextMode === 'rhythm' ? 3.8 : 2.1), 0, 100);
        const milestone = Math.floor(next / 25);
        if (milestone > milestoneRef.current && 'vibrate' in navigator) {
          navigator.vibrate(milestone >= 4 ? [40, 30, 70] : 32);
          milestoneRef.current = milestone;
        }
        return next;
      });

      const now = Date.now();
      if ('vibrate' in navigator && now - lastVibrateAt.current > 180) {
        navigator.vibrate(nextMode === 'wild' ? 28 : 14);
        lastVibrateAt.current = now;
      }
    }

    window.addEventListener('devicemotion', handleMotion);
    return () => {
      window.removeEventListener('devicemotion', handleMotion);
      previous.current = null;
    };
  }, [active, permission]);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    let last = performance.now();

    function tick(now: number) {
      const elapsed = now - last;
      last = now;
      setEnergy((value) => Math.max(0, value - elapsed * 0.035));
      setProgress((value) => Math.max(0, value - elapsed * 0.004));
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  useEffect(() => {
    if (!active || progress < 100 || finished.current) return;
    finished.current = true;
    if ('vibrate' in navigator) navigator.vibrate([40, 30, 70]);
    window.setTimeout(() => onComplete(mode, wildMsRef.current), 420);
  }, [active, mode, onComplete, progress]);

  return {
    permission,
    progress,
    energy,
    mode,
    requestPermission,
  };
}

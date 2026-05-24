import { useCallback, useEffect, useRef, useState } from 'react';
import type { PermissionState } from '../types';

type AccelerationSnapshot = {
  x: number;
  y: number;
  z: number;
  at: number;
};

const SHAKE_THRESHOLD = 15;
const SCORE_STEP = 7;

function supportsMotionPermission() {
  return typeof DeviceMotionEvent !== 'undefined' && typeof (DeviceMotionEvent as DeviceMotionEventConstructor).requestPermission === 'function';
}

export function useShakeDetector(active = true) {
  const [shakeScore, setShakeScore] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [permissionState, setPermissionState] = useState<PermissionState>(() => {
    if (typeof window === 'undefined' || typeof DeviceMotionEvent === 'undefined') {
      return 'unsupported';
    }

    return supportsMotionPermission() ? 'prompt' : 'granted';
  });

  const previous = useRef<AccelerationSnapshot | null>(null);
  const shakeTimeout = useRef<number | null>(null);

  const requestMotionPermission = useCallback(async () => {
    if (typeof window === 'undefined' || typeof DeviceMotionEvent === 'undefined') {
      setPermissionState('unsupported');
      return 'unsupported' as const;
    }

    if (!supportsMotionPermission()) {
      setPermissionState('granted');
      return 'granted' as const;
    }

    try {
      const response = await (DeviceMotionEvent as DeviceMotionEventConstructor).requestPermission!();
      setPermissionState(response);
      return response;
    } catch {
      setPermissionState('denied');
      return 'denied' as const;
    }
  }, []);

  const resetScore = useCallback(() => {
    setShakeScore(0);
    setIsShaking(false);
    previous.current = null;
  }, []);

  useEffect(() => {
    if (!active || permissionState !== 'granted') {
      return;
    }

    function handleMotion(event: DeviceMotionEvent) {
      const source = event.accelerationIncludingGravity ?? event.acceleration;
      if (!source) {
        return;
      }

      const current = {
        x: source.x ?? 0,
        y: source.y ?? 0,
        z: source.z ?? 0,
        at: Date.now(),
      };

      if (!previous.current) {
        previous.current = current;
        return;
      }

      const elapsed = Math.max(current.at - previous.current.at, 16);
      const diff =
        Math.abs(current.x + current.y + current.z - previous.current.x - previous.current.y - previous.current.z) /
        elapsed *
        100;

      previous.current = current;

      if (diff > SHAKE_THRESHOLD) {
        setIsShaking(true);
        setShakeScore((score) => Math.min(100, score + SCORE_STEP + Math.round(diff / 10)));

        if ('vibrate' in navigator) {
          navigator.vibrate(20);
        }

        if (shakeTimeout.current) {
          window.clearTimeout(shakeTimeout.current);
        }

        shakeTimeout.current = window.setTimeout(() => setIsShaking(false), 240);
      }
    }

    window.addEventListener('devicemotion', handleMotion);
    return () => {
      window.removeEventListener('devicemotion', handleMotion);
      if (shakeTimeout.current) {
        window.clearTimeout(shakeTimeout.current);
      }
    };
  }, [active, permissionState]);

  return {
    shakeScore,
    isShaking,
    permissionState,
    requestMotionPermission,
    resetScore,
  };
}

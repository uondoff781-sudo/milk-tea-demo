/// <reference types="vite/client" />

interface DeviceMotionEventConstructor {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

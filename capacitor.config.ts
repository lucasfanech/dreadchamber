import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.dreadchamber.app',
  appName: 'Dread Chamber',
  webDir: 'dist',
  backgroundColor: '#050b0c',
  android: {
    allowMixedContent: false,
    captureInput: true,
  },
};

export default config;

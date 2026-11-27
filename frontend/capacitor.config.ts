import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.midnightcafe.game',
  appName: 'کافه نیمه‌شب',
  webDir: 'dist',
  android: {
    backgroundColor: '#090D16',
    allowMixedContent: false
  },
  plugins: {
    SplashScreen: {
      backgroundColor: '#090D16',
      launchAutoHide: true,
      launchShowDuration: 1200
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#090D16'
    }
  }
};

export default config;

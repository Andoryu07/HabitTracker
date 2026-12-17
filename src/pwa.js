// Service worker for the web version: caches the whole app on first visit,
// so it keeps working with no connection and can be installed to the home
// screen. The Android app already ships every file inside the APK, so it
// does not need (or use) the service worker.

import { isNative } from './native.js';

export async function setupOffline() {
  if (isNative || !('serviceWorker' in navigator) || import.meta.env.DEV) return;
  try {
    const { registerSW } = await import('virtual:pwa-register');
    registerSW({ immediate: true });
  } catch (err) {
    console.warn('Offline mode unavailable', err);
  }
}

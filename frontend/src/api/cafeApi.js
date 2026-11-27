/**
 * Unified API Client for Midnight Cafe (کافه نیمه‌شب)
 *
 * - Web Dev & Windows Desktop (.exe): uses /api/* HTTP requests against embedded/local Express backend
 * - Android Native (Capacitor) & Offline Build (VITE_OFFLINE_ENGINE=true): routes cleanly to offlineCafeAdapter
 */

import { offlineCafeAdapter } from './offlineCafeAdapter.js';

const BASE_URL = '/api';
const REQUEST_TIMEOUT_MS = 10000;

export function isOfflineEngineActive() {
  const envFlag = typeof import.meta !== 'undefined' && import.meta.env?.VITE_OFFLINE_ENGINE === 'true';
  const isCapacitorNative =
    typeof window !== 'undefined' && window.Capacitor?.isNativePlatform?.() === true;
  return Boolean(envFlag || isCapacitorNative);
}

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutMs = Number.isFinite(Number(options.timeoutMs))
    ? Number(options.timeoutMs)
    : REQUEST_TIMEOUT_MS;
  let timeoutId = null;

  if (controller) {
    timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  }

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const config = {
    ...options,
    headers,
    ...(controller && !options.signal ? { signal: controller.signal } : {})
  };

  let response;
  try {
    response = await fetch(url, config);
  } catch (networkErr) {
    if (timeoutId) clearTimeout(timeoutId);
    if (networkErr?.name === 'AbortError') {
      const err = new Error('مهلت پاسخ‌گویی سرور به پایان رسید (تایم‌اوت ۱۰ ثانیه). لطفاً دوباره تلاش کنید.');
      err.status = 408;
      err.isTimeout = true;
      throw err;
    }
    const err = new Error('ارتباط با سرور کافه برقرار نشد. لطفاً از اجرای سرور مطمئن شوید.');
    err.status = 0;
    throw err;
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data?.success) {
    const errorMsg = data?.error || `خطا در ارتباط با سرور (${response.status})`;
    const err = new Error(errorMsg);
    err.status = response.status;
    throw err;
  }

  return data.data;
}

export const cafeApi = {
  getProfile() {
    if (isOfflineEngineActive()) return offlineCafeAdapter.getProfile();
    return request('/profile');
  },

  updateBaristaName(baristaName) {
    if (isOfflineEngineActive()) return offlineCafeAdapter.updateBaristaName(baristaName);
    return request('/profile/name', {
      method: 'POST',
      body: JSON.stringify({ baristaName })
    });
  },

  exportProfile() {
    if (isOfflineEngineActive()) return offlineCafeAdapter.exportProfile();
    return request('/profile/export');
  },

  importProfile(saveData) {
    if (isOfflineEngineActive()) return offlineCafeAdapter.importProfile(saveData);
    return request('/profile/import', {
      method: 'POST',
      body: JSON.stringify(saveData)
    });
  },

  startShift(nightOrOptions = 1) {
    if (isOfflineEngineActive()) return offlineCafeAdapter.startShift(nightOrOptions);
    const payload =
      typeof nightOrOptions === 'object' && nightOrOptions !== null
        ? nightOrOptions
        : { nightNumber: Number(nightOrOptions), mode: 'campaign' };
    return request('/shifts/start', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  endEndlessShift(shiftId) {
    if (isOfflineEngineActive()) return offlineCafeAdapter.endEndlessShift(shiftId);
    return request(`/shifts/${shiftId}/end-endless`, {
      method: 'POST'
    });
  },

  serveDrink(shiftId, { base, addIns = [], topping = null, remainingPatienceRatio = 0.5, customerIndex }) {
    if (isOfflineEngineActive()) {
      return offlineCafeAdapter.serveDrink(shiftId, {
        base,
        addIns,
        topping,
        remainingPatienceRatio,
        customerIndex
      });
    }
    return request(`/shifts/${shiftId}/serve`, {
      method: 'POST',
      body: JSON.stringify({
        base,
        addIns,
        topping,
        remainingPatienceRatio,
        customerIndex
      })
    });
  },

  timeoutCustomer(shiftId) {
    if (isOfflineEngineActive()) return offlineCafeAdapter.timeoutCustomer(shiftId);
    return request(`/shifts/${shiftId}/timeout`, {
      method: 'POST'
    });
  },

  buyUpgrade(upgradeId) {
    if (isOfflineEngineActive()) return offlineCafeAdapter.buyUpgrade(upgradeId);
    return request('/shop/buy', {
      method: 'POST',
      body: JSON.stringify({ upgradeId })
    });
  },

  toggleUpgrade(upgradeId) {
    if (isOfflineEngineActive()) return offlineCafeAdapter.toggleUpgrade(upgradeId);
    return request('/shop/toggle', {
      method: 'POST',
      body: JSON.stringify({ upgradeId })
    });
  },

  resetProfile() {
    if (isOfflineEngineActive()) return offlineCafeAdapter.resetProfile();
    return request('/profile/reset', {
      method: 'POST'
    });
  },

  updateStoryState({ introSeen, milestoneId, diaryReflection } = {}) {
    if (isOfflineEngineActive()) {
      return offlineCafeAdapter.updateStoryState({ introSeen, milestoneId, diaryReflection });
    }
    return request('/profile/story', {
      method: 'POST',
      body: JSON.stringify({ introSeen, milestoneId, diaryReflection })
    });
  },

  chatWithCustomer(shiftId, { optionId, customerIndex }) {
    if (isOfflineEngineActive()) return offlineCafeAdapter.chatWithCustomer(shiftId, { optionId, customerIndex });
    return request(`/shifts/${shiftId}/chat`, {
      method: 'POST',
      body: JSON.stringify({ optionId, customerIndex })
    });
  },

  giveWelcomeGift(shiftId, { giftId, customerIndex }) {
    if (isOfflineEngineActive()) return offlineCafeAdapter.giveWelcomeGift(shiftId, { giftId, customerIndex });
    return request(`/shifts/${shiftId}/gift`, {
      method: 'POST',
      body: JSON.stringify({ giftId, customerIndex })
    });
  }
};

export default cafeApi;

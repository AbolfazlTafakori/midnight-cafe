/**
 * Standalone Offline Game Engine Adapter for Midnight Cafe (کافه نیمه‌شب)
 *
 * Runs the authoritative GameEngineCore directly inside Capacitor / browser runtime
 * with zero HTTP server dependency while preserving 100% identical method signatures,
 * validation errors, and return payloads as cafeApi.js.
 */

import { GameEngine } from '../../../backend/src/services/gameEngineCore.js';
import {
  validateServeInput,
  validateShiftStartInput,
  validateShopBuyInput,
  validateShopToggleInput,
  validateChatInput,
  validateGiftInput,
  validateBaristaNameInput,
  validateImportSaveInput
} from '../../../backend/src/utils/validation.js';
import { offlineStorage, OfflineStorage } from './offlineStorage.js';

function clonePayload(data) {
  if (data === undefined || data === null) return data;
  return JSON.parse(JSON.stringify(data));
}

function createValidationError(message, status = 400) {
  const err = new Error(message);
  err.status = status;
  return err;
}

export function createOfflineCafeAdapter(storage = offlineStorage) {
  const engine = new GameEngine(storage);

  return {
    async getProfile() {
      const fullState = await engine.getFullState();
      return clonePayload(fullState);
    },

    async updateBaristaName(baristaName) {
      const validation = validateBaristaNameInput({ baristaName });
      if (!validation.valid) {
        throw createValidationError(validation.error, 400);
      }
      const updatedProfile = await engine.updateBaristaName(validation.baristaName);
      return { playerProfile: clonePayload(updatedProfile) };
    },

    async exportProfile() {
      const payload = await engine.exportSave();
      return clonePayload(payload);
    },

    async importProfile(saveData) {
      const validation = validateImportSaveInput(saveData);
      if (!validation.valid) {
        throw createValidationError(validation.error, 400);
      }
      const fullState = await engine.importSave(validation.saveData);
      return clonePayload(fullState);
    },

    async startShift(nightOrOptions = 1) {
      const payload =
        typeof nightOrOptions === 'object' && nightOrOptions !== null
          ? nightOrOptions
          : { nightNumber: Number(nightOrOptions), mode: 'campaign' };

      const validation = validateShiftStartInput(payload);
      if (!validation.valid) {
        throw createValidationError(validation.error, 400);
      }

      const shiftData = await engine.startShift({
        mode: validation.mode,
        nightNumber: validation.nightNumber,
        weatherTheme: validation.weatherTheme,
        forceEventId: validation.forceEventId
      });
      return clonePayload(shiftData);
    },

    async endEndlessShift(shiftId) {
      if (!shiftId) throw createValidationError('شناسه شیفت الزامی است.', 400);
      const result = await engine.endEndlessShift(shiftId);
      return clonePayload(result);
    },

    async serveDrink(shiftId, { base, addIns = [], topping = null, remainingPatienceRatio = 0.5, customerIndex } = {}) {
      if (!shiftId) throw createValidationError('شناسه شیفت الزامی است.', 400);
      const body = { base, addIns, topping, remainingPatienceRatio, customerIndex };
      const validation = validateServeInput(body);
      if (!validation.valid) {
        throw createValidationError(validation.error, 400);
      }

      const result = await engine.serveCustomer(shiftId, {
        base,
        addIns,
        topping,
        remainingPatienceRatio: Number(remainingPatienceRatio),
        customerIndex: customerIndex !== undefined ? Number(customerIndex) : undefined
      });
      return clonePayload(result);
    },

    async timeoutCustomer(shiftId) {
      if (!shiftId) throw createValidationError('شناسه شیفت الزامی است.', 400);
      const result = await engine.handleCustomerTimeout(shiftId);
      return clonePayload(result);
    },

    async buyUpgrade(upgradeId) {
      const validation = validateShopBuyInput({ upgradeId });
      if (!validation.valid) {
        throw createValidationError(validation.error, 400);
      }
      const updatedProfile = await engine.buyUpgrade(validation.upgradeId);
      const newlyUnlockedAchievements = updatedProfile?._newlyUnlockedAchievements || [];
      return {
        playerProfile: clonePayload(updatedProfile),
        newlyUnlockedAchievements: clonePayload(newlyUnlockedAchievements)
      };
    },

    async toggleUpgrade(upgradeId) {
      const validation = validateShopToggleInput({ upgradeId });
      if (!validation.valid) {
        throw createValidationError(validation.error, 400);
      }
      const updatedProfile = await engine.toggleEquipUpgrade(validation.upgradeId);
      return { playerProfile: clonePayload(updatedProfile) };
    },

    async resetProfile() {
      const fullState = await engine.resetSave();
      return clonePayload(fullState);
    },

    async updateStoryState({ introSeen, milestoneId, diaryReflection } = {}) {
      const updatedProfile = await engine.updateStoryState({
        introSeen,
        milestoneId,
        diaryReflection
      });
      return { playerProfile: clonePayload(updatedProfile) };
    },

    async chatWithCustomer(shiftId, { optionId, customerIndex } = {}) {
      if (!shiftId) throw createValidationError('شناسه شیفت الزامی است.', 400);
      const validation = validateChatInput({ optionId, customerIndex });
      if (!validation.valid) {
        throw createValidationError(validation.error, 400);
      }
      const result = await engine.chatWithCustomer(shiftId, {
        optionId: validation.optionId,
        customerIndex: validation.customerIndex
      });
      return clonePayload(result);
    },

    async giveWelcomeGift(shiftId, { giftId, customerIndex } = {}) {
      if (!shiftId) throw createValidationError('شناسه شیفت الزامی است.', 400);
      const validation = validateGiftInput({ giftId, customerIndex });
      if (!validation.valid) {
        throw createValidationError(validation.error, 400);
      }
      const result = await engine.giveWelcomeGift(shiftId, {
        giftId: validation.giftId,
        customerIndex: validation.customerIndex
      });
      return clonePayload(result);
    }
  };
}

export const offlineCafeAdapter = createOfflineCafeAdapter();
export { OfflineStorage };
export default offlineCafeAdapter;

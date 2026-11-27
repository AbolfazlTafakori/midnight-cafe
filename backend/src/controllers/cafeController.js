/**
 * Cafe API Controller for Midnight Cafe (کافه نیمه‌شب)
 */

import { gameEngine } from '../services/gameEngine.js';
import { storageService } from '../services/storageService.js';
import {
  validateServeInput,
  validateShiftStartInput,
  validateShopBuyInput,
  validateShopToggleInput,
  validateChatInput,
  validateGiftInput,
  validateBaristaNameInput,
  validateImportSaveInput
} from '../utils/validation.js';

export const getProfile = async (req, res, next) => {
  try {
    const fullState = await gameEngine.getFullState();
    res.json({
      success: true,
      data: fullState
    });
  } catch (err) {
    next(err);
  }
};

export const updateBaristaName = async (req, res) => {
  try {
    const validation = validateBaristaNameInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }
    const updatedProfile = await gameEngine.updateBaristaName(validation.baristaName);
    res.json({
      success: true,
      data: { playerProfile: updatedProfile }
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

export const exportProfile = async (req, res, next) => {
  try {
    const exportPayload = await gameEngine.exportSave();
    res.setHeader('Content-Disposition', 'attachment; filename="midnight-cafe-save.json"');
    res.json({
      success: true,
      data: exportPayload
    });
  } catch (err) {
    next(err);
  }
};

export const importProfile = async (req, res) => {
  try {
    const validation = validateImportSaveInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }
    const fullState = await gameEngine.importSave(validation.saveData);
    res.json({
      success: true,
      message: 'فایل ذخیره با موفقیت بازیابی و همگام‌سازی شد.',
      data: fullState
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

export const startShift = async (req, res, next) => {
  try {
    const validation = validateShiftStartInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }

    const shiftData = await gameEngine.startShift({
      mode: validation.mode,
      nightNumber: validation.nightNumber,
      weatherTheme: validation.weatherTheme,
      forceEventId: validation.forceEventId
    });
    res.json({
      success: true,
      data: shiftData
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

export const endEndlessShift = async (req, res) => {
  try {
    const shiftId = req.params.id;
    if (!shiftId) {
      return res.status(400).json({ success: false, error: 'شناسه شیفت الزامی است.' });
    }
    const result = await gameEngine.endEndlessShift(shiftId);
    res.json({
      success: true,
      data: result
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

export const serveDrink = async (req, res, next) => {
  try {
    const shiftId = req.params.id;
    if (!shiftId) {
      return res.status(400).json({ success: false, error: 'شناسه شیفت الزامی است.' });
    }

    const validation = validateServeInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }

    const { base, addIns = [], topping = null, remainingPatienceRatio = 0.5, customerIndex } = req.body;

    const result = await gameEngine.serveCustomer(shiftId, {
      base,
      addIns,
      topping,
      remainingPatienceRatio: Number(remainingPatienceRatio),
      customerIndex: customerIndex !== undefined ? Number(customerIndex) : undefined
    });

    res.json({
      success: true,
      data: result
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

export const timeoutCustomer = async (req, res, next) => {
  try {
    const shiftId = req.params.id;
    if (!shiftId) {
      return res.status(400).json({ success: false, error: 'شناسه شیفت الزامی است.' });
    }

    const result = await gameEngine.handleCustomerTimeout(shiftId);
    res.json({
      success: true,
      data: result
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

export const buyUpgrade = async (req, res, next) => {
  try {
    const validation = validateShopBuyInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }

    const updatedProfile = await gameEngine.buyUpgrade(validation.upgradeId);
    const newlyUnlockedAchievements = updatedProfile?._newlyUnlockedAchievements || [];
    res.json({
      success: true,
      data: { playerProfile: updatedProfile, newlyUnlockedAchievements }
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

export const toggleUpgrade = async (req, res, next) => {
  try {
    const validation = validateShopToggleInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }

    const updatedProfile = await gameEngine.toggleEquipUpgrade(validation.upgradeId);
    res.json({
      success: true,
      data: { playerProfile: updatedProfile }
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

export const resetProfile = async (req, res, next) => {
  try {
    await storageService.resetDb();
    const fullState = await gameEngine.getFullState();
    res.json({
      success: true,
      message: 'اطلاعات کافه با موفقیت بازنشانی شد.',
      data: fullState
    });
  } catch (err) {
    next(err);
  }
};

export const updateStoryState = async (req, res) => {
  try {
    const { introSeen, milestoneId, diaryReflection } = req.body || {};
    const updatedProfile = await gameEngine.updateStoryState({ introSeen, milestoneId, diaryReflection });
    res.json({
      success: true,
      data: { playerProfile: updatedProfile }
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

export const chatCustomer = async (req, res) => {
  try {
    const shiftId = req.params.id;
    if (!shiftId) {
      return res.status(400).json({ success: false, error: 'شناسه شیفت الزامی است.' });
    }

    const validation = validateChatInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }

    const result = await gameEngine.chatWithCustomer(shiftId, {
      optionId: validation.optionId,
      customerIndex: validation.customerIndex
    });

    res.json({
      success: true,
      data: result
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

export const giveWelcomeGift = async (req, res) => {
  try {
    const shiftId = req.params.id;
    if (!shiftId) {
      return res.status(400).json({ success: false, error: 'شناسه شیفت الزامی است.' });
    }

    const validation = validateGiftInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ success: false, error: validation.error });
    }

    const result = await gameEngine.giveWelcomeGift(shiftId, {
      giftId: validation.giftId,
      customerIndex: validation.customerIndex
    });

    res.json({
      success: true,
      data: result
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ success: false, error: err.message });
  }
};

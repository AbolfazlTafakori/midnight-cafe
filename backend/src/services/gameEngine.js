/**
 * Node Backend Game Engine Wrapper for Midnight Cafe (کافه نیمه‌شب)
 *
 * Binds the pure platform-agnostic GameEngineCore to Windows-safe disk storageService.
 */

import { GameEngine as CoreGameEngine, LEVEL_RANKS, getRankForXp } from './gameEngineCore.js';
import { storageService } from './storageService.js';

class GameEngine extends CoreGameEngine {
  constructor(storage = storageService) {
    super(storage);
  }
}

export const gameEngine = new GameEngine();
export { GameEngine, LEVEL_RANKS, getRankForXp };

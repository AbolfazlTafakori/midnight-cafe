/**
 * Dialogue Service for Midnight Cafe (کافه نیمه‌شب)
 * Manages character speech, mood reactions, and bond secrets
 */

import { CHARACTERS } from '../data/characters.js';
import { AMBIENT_BARISTA_THOUGHTS } from '../data/dialogues.js';

export class DialogueService {
  /**
   * Get random entrance dialogue for a character
   */
  getEntranceDialogue(characterId) {
    const char = CHARACTERS[characterId];
    if (!char || !char.entranceDialogues || char.entranceDialogues.length === 0) {
      return 'سلام باریستا! امشب هوا عالیه برای یه نوشیدنی خوب.';
    }
    const list = char.entranceDialogues;
    return list[Math.floor(Math.random() * list.length)];
  }

  /**
   * Get reaction dialogue based on serve outcome and character
   */
  getReactionDialogue(characterId, outcome) {
    const char = CHARACTERS[characterId];
    if (!char) {
      return outcome === 'perfect' ? 'عالی بود!' : outcome === 'close' ? 'بد نبود.' : 'این سفارش من نبود!';
    }

    if (outcome === 'perfect') {
      const list = char.perfectReactions || char.delightedResponses || ['عالی بود! دستت طلا باریستا.'];
      return list[Math.floor(Math.random() * list.length)];
    }

    if (outcome === 'close') {
      const list = char.closeReactions || char.closeResponses || ['طعمش نزدیک بود، ولی کمی فرق داشت.'];
      return list[Math.floor(Math.random() * list.length)];
    }

    const list = char.wrongReactions || char.angryResponses || ['این سفارش من نبود!'];
    return list[Math.floor(Math.random() * list.length)];
  }

  /**
   * Get timeout dialogue when customer patience runs out
   */
  getTimeoutDialogue(characterId) {
    const char = CHARACTERS[characterId];
    if (!char || !char.timeoutDialogues || char.timeoutDialogues.length === 0) {
      return `${char?.nameFa || 'مشتری'} با ناراحتی کافه را ترک کرد: «وقت من ارزش داشت... شب بخیر!»`;
    }
    const list = char.timeoutDialogues;
    return list[Math.floor(Math.random() * list.length)];
  }

  /**
   * Get dialogue for customer bond level (1 to 5)
   */
  getBondDialogue(characterId, bondLevel) {
    const char = CHARACTERS[characterId];
    if (!char || !char.bondDialogues) return '';
    const idx = Math.max(0, Math.min(4, (bondLevel || 1) - 1));
    return char.bondDialogues[idx] || char.bondDialogues[0] || '';
  }

  /**
   * Get secret memory unlocked at specific bond level
   */
  getBondSecret(characterId, bondLevel) {
    const char = CHARACTERS[characterId];
    if (!char || !char.bondSecrets) return '';
    return char.bondSecrets[bondLevel] || '';
  }

  /**
   * Random ambient thought for the barista
   */
  getAmbientBaristaThought() {
    return AMBIENT_BARISTA_THOUGHTS[Math.floor(Math.random() * AMBIENT_BARISTA_THOUGHTS.length)];
  }
}

export const dialogueService = new DialogueService();

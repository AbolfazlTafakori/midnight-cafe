/**
 * Unified 50-Character Registry Index for Midnight Cafe V5.5 (کافه نیمه‌شب)
 */

import { CHAPTER_1_CHARACTERS } from './chapter1.js';
import { CHAPTER_2_CHARACTERS } from './chapter2.js';
import { CHAPTER_3_CHARACTERS } from './chapter3.js';
import { CHAPTER_4_CHARACTERS } from './chapter4.js';
import { CHAPTER_5_CHARACTERS } from './chapter5.js';
import { TEMPERAMENTS, TEMPERAMENT_KEYS, CHARACTER_PERSONALITIES } from '../personalities.js';

export {
  CHAPTER_1_CHARACTERS,
  CHAPTER_2_CHARACTERS,
  CHAPTER_3_CHARACTERS,
  CHAPTER_4_CHARACTERS,
  CHAPTER_5_CHARACTERS,
  TEMPERAMENTS,
  TEMPERAMENT_KEYS,
  CHARACTER_PERSONALITIES
};

export const CHARACTERS = {
  ...CHAPTER_1_CHARACTERS,
  ...CHAPTER_2_CHARACTERS,
  ...CHAPTER_3_CHARACTERS,
  ...CHAPTER_4_CHARACTERS,
  ...CHAPTER_5_CHARACTERS
};

export const CHARACTER_LIST = Object.values(CHARACTERS);
export const CHARACTER_IDS = Object.keys(CHARACTERS);

export function getCharactersForChapter(chapterNumber) {
  return CHARACTER_LIST.filter((ch) => ch.chapter === Number(chapterNumber));
}

export function getEligibleCharactersForNight(nightNumber) {
  return CHARACTER_LIST.filter((ch) => (ch.unlockNight || 1) <= Number(nightNumber));
}

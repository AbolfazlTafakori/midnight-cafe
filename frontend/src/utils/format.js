/**
 * Formatting Utilities for Persian Typography in Midnight Cafe
 */

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/**
 * Convert English digits to Persian numerals
 */
export function toPersianDigits(num) {
  if (num === null || num === undefined) return '';
  return String(num).replace(/\d/g, (d) => PERSIAN_DIGITS[parseInt(d, 10)]);
}

/**
 * Format coin numbers with Persian digits and separator
 */
export function formatCoins(amount) {
  if (amount === null || amount === undefined) return '۰';
  const formatted = Number(amount).toLocaleString('en-US');
  return toPersianDigits(formatted).replace(/,/g, '٬');
}

/**
 * Format remaining seconds as 00:00 with Persian numerals
 */
export function formatSeconds(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return toPersianDigits(`${mm}:${ss}`);
}

/**
 * Format percentage
 */
export function formatPercent(ratio) {
  const percent = Math.round(Math.max(0, Math.min(1, ratio)) * 100);
  return `${toPersianDigits(percent)}٪`;
}

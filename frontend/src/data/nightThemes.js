/**
 * 12 Night Atmosphere Themes (Dark Mode + Artistic Light Mode Sky Palettes)
 * Midnight Cafe (کافه نیمه‌شب)
 */

export const NIGHT_THEME_PALETTES = {
  twilight_dusk: {
    labelFa: 'غروب ارغوانی',
    dark: { skyTop: '#3B1D5E', skyMid: '#7E2E68', skyBottom: '#C2594E', cityFill: '#1B1128', lampGlow: '#F59E0B' },
    light: { skyTop: '#93C5FD', skyMid: '#FDBA74', skyBottom: '#FCA5A5', cityFill: '#6D4C6E', lampGlow: '#F59E0B' }
  },
  autumn_rain: {
    labelFa: 'بارانِ پاییزی',
    dark: { skyTop: '#0F172A', skyMid: '#1E293B', skyBottom: '#334155', cityFill: '#080D1A', lampGlow: '#38BDF8' },
    light: { skyTop: '#94A3B8', skyMid: '#CBD5E1', skyBottom: '#E2E8F0', cityFill: '#475569', lampGlow: '#0284C7' }
  },
  neon_fog: {
    labelFa: 'مهِ نئونی',
    dark: { skyTop: '#0B132B', skyMid: '#162A45', skyBottom: '#1F2041', cityFill: '#070B18', lampGlow: '#2DD4BF' },
    light: { skyTop: '#A5F3FC', skyMid: '#E0E7FF', skyBottom: '#FAE8FF', cityFill: '#4C5675', lampGlow: '#0D9488' }
  },
  thunderstorm: {
    labelFa: 'طوفان و تندر',
    dark: { skyTop: '#090D16', skyMid: '#1E2538', skyBottom: '#2A3042', cityFill: '#05070D', lampGlow: '#60A5FA' },
    light: { skyTop: '#64748B', skyMid: '#94A3B8', skyBottom: '#CBD5E1', cityFill: '#334155', lampGlow: '#2563EB' }
  },
  firefly_moon: {
    labelFa: 'مهتاب و شب‌تاب',
    dark: { skyTop: '#041C24', skyMid: '#0A3138', skyBottom: '#12413C', cityFill: '#031217', lampGlow: '#FDE047' },
    light: { skyTop: '#A7F3D0', skyMid: '#D1FAE5', skyBottom: '#FEF3C7', cityFill: '#2E5A4F', lampGlow: '#D97706' }
  },
  windy_leaves: {
    labelFa: 'باد و برگریزان',
    dark: { skyTop: '#1F1635', skyMid: '#4A2535', skyBottom: '#6E352C', cityFill: '#140C1C', lampGlow: '#FB923C' },
    light: { skyTop: '#FED7AA', skyMid: '#FDE68A', skyBottom: '#FCA5A5', cityFill: '#7C4D3B', lampGlow: '#EA580C' }
  },
  cozy_snow: {
    labelFa: 'برفِ آرام زمستانی',
    dark: { skyTop: '#10213A', skyMid: '#1E3A5F', skyBottom: '#335275', cityFill: '#0A1628', lampGlow: '#93C5FD' },
    light: { skyTop: '#DBEAFE', skyMid: '#EFF6FF', skyBottom: '#F8FAFC', cityFill: '#64748B', lampGlow: '#3B82F6' }
  },
  icy_blizzard: {
    labelFa: 'بوران نیمه‌شب',
    dark: { skyTop: '#081826', skyMid: '#16324A', skyBottom: '#2C516C', cityFill: '#050F1A', lampGlow: '#67E8F9' },
    light: { skyTop: '#BAE6FD', skyMid: '#E0F2FE', skyBottom: '#F0F9FF', cityFill: '#475569', lampGlow: '#0284C7' }
  },
  aurora_night: {
    labelFa: 'شفق قطبی',
    dark: { skyTop: '#040F1C', skyMid: '#092B36', skyBottom: '#1B1A40', cityFill: '#030812', lampGlow: '#34D399' },
    light: { skyTop: '#99F6E4', skyMid: '#C4B5FD', skyBottom: '#E0E7FF', cityFill: '#3B4269', lampGlow: '#059669' }
  },
  meteor_shower: {
    labelFa: 'بارش شهابی',
    dark: { skyTop: '#050814', skyMid: '#0F172A', skyBottom: '#1E1B4B', cityFill: '#03050C', lampGlow: '#FBBF24' },
    light: { skyTop: '#C7D2FE', skyMid: '#E0E7FF', skyBottom: '#FEF3C7', cityFill: '#4338CA', lampGlow: '#D97706' }
  },
  lantern_festival: {
    labelFa: 'فانوس‌های آسمان',
    dark: { skyTop: '#1E1035', skyMid: '#3B1954', skyBottom: '#59234B', cityFill: '#110821', lampGlow: '#FB923C' },
    light: { skyTop: '#FDE68A', skyMid: '#FDBA74', skyBottom: '#FECACA', cityFill: '#6B3F5E', lampGlow: '#EA580C' }
  },
  midnight_fireworks: {
    labelFa: 'آتش‌بازی نیمه‌شب',
    dark: { skyTop: '#09091E', skyMid: '#1E1645', skyBottom: '#32194D', cityFill: '#050512', lampGlow: '#F472B6' },
    light: { skyTop: '#F5D0FE', skyMid: '#DDD6FE', skyBottom: '#FEF08A', cityFill: '#4C336E', lampGlow: '#DB2777' }
  }
};

export function resolveNightThemeKey(theme, weather = 'clear') {
  if (theme && NIGHT_THEME_PALETTES[theme]) return theme;
  const legacyMap = {
    clear: 'twilight_dusk',
    rain: 'autumn_rain',
    fog: 'neon_fog',
    thunderstorm: 'thunderstorm',
    snow: 'cozy_snow',
    starfall: 'meteor_shower'
  };
  return legacyMap[weather] || 'twilight_dusk';
}

export function getNightConfig(nights, nightNumber) {
  if (!nights || nightNumber == null) return null;
  if (Array.isArray(nights)) {
    return nights.find((n) => Number(n?.id ?? n?.nightNumber) === Number(nightNumber)) || nights[0] || null;
  }
  return nights[nightNumber] || nights[String(nightNumber)] || Object.values(nights)[0] || null;
}

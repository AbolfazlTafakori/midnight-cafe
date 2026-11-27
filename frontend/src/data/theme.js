/**
 * Design Tokens & Theme Palettes for Midnight Cafe (کافه نیمه‌شب)
 * High-craft Obsidian & Warm Daylight color systems
 */

export const THEMES = {
  dark: {
    id: 'dark',
    nameFa: 'کافه نیمه‌شب (آبسیدین)',
    canvas: '#090D16',
    surface: '#121826',
    surfaceElevated: '#1A2336',
    counter: '#1E1714',
    borderSoft: '#2B3952',
    borderStrong: '#394C6B',
    textPrimary: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#94A3B8',
    accent: '#F59E0B',
    accentStrong: '#FBBF24',
    success: '#34D399',
    danger: '#F87171',
    info: '#60A5FA',
    shadowSoft: '0 10px 30px rgba(0, 0, 0, 0.35)',
    shadowStrong: '0 20px 60px rgba(0, 0, 0, 0.55)'
  },
  light: {
    id: 'light',
    nameFa: 'اسپرسوی روزانه (روشن و گرم)',
    canvas: '#F2ECE4',
    surface: '#FFFFFF',
    surfaceElevated: '#FAF6F0',
    counter: '#D5BEAA',
    borderSoft: '#D1C4B4',
    borderStrong: '#BCA995',
    textPrimary: '#1C1917',
    textSecondary: '#44403C',
    textMuted: '#78716C',
    accent: '#D97706',
    accentStrong: '#B45309',
    success: '#059669',
    danger: '#DC2626',
    info: '#2563EB',
    shadowSoft: '0 10px 30px rgba(120, 85, 55, 0.12)',
    shadowStrong: '0 20px 60px rgba(120, 85, 55, 0.20)'
  }
};

export const LIQUID_COLORS = {
  espresso: {
    pure: '#361D12',
    highlight: '#4A2A1A',
    milky: '#78472E'
  },
  tea: {
    pure: '#92400E',
    highlight: '#B45309',
    milky: '#A16207'
  },
  cocoa: {
    pure: '#45230D',
    highlight: '#5C3317',
    milky: '#633B20'
  },
  matcha: {
    pure: '#3F6212',
    highlight: '#65A30D',
    milky: '#84CC16'
  },
  hibiscus: {
    pure: '#9F1239',
    highlight: '#E11D48',
    milky: '#FB7185'
  },
  saffron_brew: {
    pure: '#CA8A04',
    highlight: '#FACC15',
    milky: '#FDE047'
  }
};

export const INGREDIENT_COLORS = {
  // Bases (6)
  espresso: '#3E2216',
  tea: '#B45309',
  cocoa: '#5C3317',
  matcha: '#4D7C0F',
  hibiscus: '#BE123C',
  saffron_brew: '#EAB308',

  // Add-ins (10)
  steamed_milk: '#F5EFE6',
  oat_milk: '#E7DCCB',
  ice: '#BAE6FD',
  caramel: '#D97706',
  vanilla: '#FDE68A',
  hazelnut: '#92400E',
  cinnamon: '#9A3412',
  mint: '#10B981',
  cardamom: '#65A30D',
  rosewater: '#FDA4AF',

  // Toppings (6)
  milk_foam: '#FFFFFF',
  whipped_cream: '#FEF3C7',
  cocoa_dust: '#78350F',
  caramel_drizzle: '#D97706',
  berry_garnish: '#BE123C',
  pistachio_crush: '#84CC16'
};

export const CHARACTER_ACCENTS = {
  // Chapter 1 (10)
  arash: '#3B82F6',
  farhad: '#6366F1',
  goli: '#EC4899',
  zippo: '#F59E0B',
  tara: '#8B5CF6',
  mehdi: '#F59E0B',
  negar: '#EC4899',
  hossein: '#92400E',
  shirin: '#A855F7',
  ali_r: '#0EA5E9',

  // Chapter 2 (10)
  nima: '#10B981',
  sara: '#14B8A6',
  behzad: '#D97706',
  leila: '#E11D48',
  navid: '#059669',
  elham: '#38BDF8',
  pouya: '#FBBF24',
  marjan: '#10B981',
  soheil: '#06B6D4',
  farnaz: '#8B5CF6',

  // Chapter 3 (10)
  kamran: '#EAB308',
  parisa: '#D946EF',
  kaveh: '#9F1239',
  mahsa: '#0284C7',
  mina: '#38BDF8',
  babak: '#64748B',
  setareh: '#F472B6',
  reza: '#EF4444',
  yasamin: '#F59E0B',
  hamid: '#475569',

  // Chapter 4 (10)
  roya: '#EC4899',
  sina: '#06B6D4',
  ashkan: '#A855F7',
  donya: '#0284C7',
  omid: '#3B82F6',
  ghazal: '#14B8A6',
  peyman: '#B45309',
  niloufar: '#F59E0B',
  shahram: '#D97706',
  ava: '#EC4899',

  // Chapter 5 (10)
  dariush: '#A16207',
  kian: '#6366F1',
  melika: '#3B82F6',
  farzad: '#64748B',
  tina: '#10B981',
  siavash: '#78716C',
  bahar: '#16A34A',
  arman: '#06B6D4',
  simin: '#FBBF24',
  mysterious_guest: '#A855F7'
};

/**
 * Layout Tokens & 2.5D Layer Depths for Midnight Cafe (کافه نیمه‌شب)
 */

export const LAYER_DEPTHS = {
  sky: { zIndex: 1, parallaxFactor: 0.015, blur: '0px' },
  distantCity: { zIndex: 2, parallaxFactor: 0.035, blur: '0.5px' },
  weather: { zIndex: 3, parallaxFactor: 0.05, blur: '0px' },
  windowFrame: { zIndex: 4, parallaxFactor: 0.07, blur: '0px' },
  interiorWall: { zIndex: 5, parallaxFactor: 0.09, blur: '0px' },
  decorProps: { zIndex: 6, parallaxFactor: 0.12, blur: '0px' },
  customer: { zIndex: 7, parallaxFactor: 0.15, blur: '0px' },
  counterDesk: { zIndex: 8, parallaxFactor: 0.20, blur: '0px' },
  craftingCup: { zIndex: 9, parallaxFactor: 0.24, blur: '0px' },
  lights: { zIndex: 10, parallaxFactor: 0.18, blur: '0px' },
  foregroundVignette: { zIndex: 11, parallaxFactor: 0.28, blur: '0px' }
};

export const BREAKPOINTS = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
  wide: 1280
};

export const ARENA_PROPORTIONS = {
  desktop: {
    stageCols: 'lg:col-span-7',
    craftingCols: 'lg:col-span-5'
  }
};

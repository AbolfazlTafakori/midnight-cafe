/**
 * Backend-Driven Ingredient Selectors for Midnight Cafe (کافه نیمه‌شب)
 * Zero hardcoded duplicate Persian label maps in frontend — reads 100% from backend `ingredients`.
 */

export const BASE_ORDER = ['espresso', 'tea', 'cocoa', 'matcha', 'hibiscus', 'saffron_brew'];
export const ADD_IN_ORDER = ['steamed_milk', 'oat_milk', 'ice', 'caramel', 'vanilla', 'hazelnut', 'cinnamon', 'mint', 'cardamom', 'rosewater'];
export const TOPPING_ORDER = ['milk_foam', 'whipped_cream', 'cocoa_dust', 'caramel_drizzle', 'berry_garnish', 'pistachio_crush'];

function collectOrderedByType(ingredients = {}, preferredOrder = [], type) {
  const entries = Object.values(ingredients || {}).filter((item) => item && item.type === type);
  const byId = new Map(entries.map((item) => [item.id, item]));
  const ordered = [];

  for (const id of preferredOrder) {
    if (byId.has(id)) {
      ordered.push(byId.get(id));
      byId.delete(id);
    }
  }

  for (const remaining of byId.values()) {
    ordered.push(remaining);
  }

  return ordered;
}

export function getShelfBases(ingredients = {}) {
  return collectOrderedByType(ingredients, BASE_ORDER, 'base');
}

export function getShelfAddIns(ingredients = {}) {
  return collectOrderedByType(ingredients, ADD_IN_ORDER, 'add_in');
}

export function getShelfToppings(ingredients = {}) {
  return collectOrderedByType(ingredients, TOPPING_ORDER, 'topping');
}

export function getIngredientName(id, ingredients = {}) {
  if (!id) return '';
  return ingredients?.[id]?.nameFa || id;
}

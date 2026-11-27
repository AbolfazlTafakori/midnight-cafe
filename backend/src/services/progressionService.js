/**
 * Progression Service for Midnight Cafe (کافه نیمه‌شب)
 * Manages Barista XP, Levels, Star Ratings, and Customer Friendship Bonds
 */

export const LEVEL_RANKS = [
  { level: 1, minXp: 0, titleFa: 'کارآموز کافه' },
  { level: 2, minXp: 150, titleFa: 'باریستای تازه‌کار' },
  { level: 3, minXp: 380, titleFa: 'باریستای نیمه‌شب' },
  { level: 4, minXp: 700, titleFa: 'استاد لاته و عطر' },
  { level: 5, minXp: 1100, titleFa: 'افسانه‌ی کافه نیمه‌شب' }
];

export class ProgressionService {
  /**
   * Determine rank and level for a given amount of XP
   */
  getRankForXp(xp) {
    let rank = LEVEL_RANKS[0];
    for (const r of LEVEL_RANKS) {
      if (xp >= r.minXp) {
        rank = r;
      }
    }
    return rank;
  }

  /**
   * Calculate 1 to 3 stars at shift completion
   * - 1 Star: At least 50% successful serves
   * - 2 Stars: At least 75% perfect serves OR reached target coins
   * - 3 Stars: At least 85% perfect serves AND zero timeouts
   */
  calculateStarRating({ totalCustomers, perfectCount, closeCount, timeoutCount, coinsEarned, targetCoins = 100 }) {
    if (totalCustomers <= 0) return 0;

    const successfulServes = perfectCount + closeCount;
    const successRatio = successfulServes / totalCustomers;
    const perfectRatio = perfectCount / totalCustomers;

    // Minimum requirement for 1 star
    if (successRatio < 0.5) {
      return 0;
    }

    let stars = 1;

    // 2 Stars condition: >= 75% perfect OR reached target coins
    if (perfectRatio >= 0.75 || coinsEarned >= targetCoins) {
      stars = 2;
    }

    // 3 Stars condition: >= 85% perfect AND zero timeouts
    if (perfectRatio >= 0.85 && timeoutCount === 0) {
      stars = 3;
    }

    return stars;
  }

  /**
   * Update customer bond points and calculate level
   */
  updateBond(bondData = { points: 0, level: 1 }) {
    const points = (bondData.points || 0) + 1;
    const currentLevel = bondData.level || 1;
    const newLevel = Math.min(5, 1 + Math.floor(points / 2));
    const leveledUp = newLevel > currentLevel;

    return {
      points,
      level: newLevel,
      leveledUp
    };
  }

  /**
   * Calculate coins, tips, combos and XP for a served drink
   */
  calculateDrinkRewards({
    recipe,
    outcome,
    remainingPatienceRatio = 0.5,
    currentStreak = 0,
    unlockedUpgrades = [],
    bondLevel = 1,
    nightConfig = {}
  }) {
    const hasEspressoPro = unlockedUpgrades.includes('espresso_pro');
    const hasGoldenCup = unlockedUpgrades.includes('golden_cup');
    const hasHangingPlants = unlockedUpgrades.includes('hanging_plants');
    const hasNeonSign = unlockedUpgrades.includes('neon_sign');

    if (outcome === 'perfect') {
      // 1. Base Price with night bonus & espresso_pro
      let baseReward = recipe.basePrice || 20;
      const nightBonusFactor = 1 + (nightConfig.coinBonusPercent || 0) / 100;
      baseReward = Math.round(baseReward * nightBonusFactor);

      if (hasEspressoPro && recipe.base === 'espresso') {
        baseReward = Math.round(baseReward * 1.25);
      }

      // 2. Patience / Speed Tip
      let speedTip = 0;
      let reactionMood = 'delighted';
      const ratio = Math.max(0, Math.min(1, remainingPatienceRatio));

      if (ratio > 0.6) {
        speedTip = 15;
      } else if (ratio >= 0.25) {
        speedTip = 8;
      } else {
        speedTip = 2;
        reactionMood = 'impatient';
      }

      // Bond bonus (+5% tip per bond level beyond 1)
      const bondBonusFactor = 1 + (bondLevel - 1) * 0.05;
      speedTip = Math.round(speedTip * bondBonusFactor);

      // Hanging plants upgrade (+10% tip)
      if (hasHangingPlants) {
        speedTip = Math.round(speedTip * 1.10);
      }

      // Golden cup upgrade (+15 extra coins on perfect)
      if (hasGoldenCup) {
        speedTip += 15;
      }

      // 3. Combo Bonus
      const newStreak = currentStreak + 1;
      const comboBonus = Math.max(0, (newStreak - 1) * 5);

      const totalCoins = baseReward + speedTip + comboBonus;

      // 4. XP Calculation: +25 XP + 10 XP per combo step
      let xpGained = 25 + Math.max(0, (newStreak - 1) * 10);
      if (hasNeonSign) {
        xpGained = Math.round(xpGained * 1.15);
      }

      return {
        coinsGained: totalCoins,
        baseReward,
        speedTip,
        comboBonus,
        xpGained,
        newStreak,
        reactionMood
      };
    }

    if (outcome === 'close') {
      const totalCoins = Math.round((recipe.basePrice || 20) * 0.5);
      let xpGained = 10;
      if (hasNeonSign) {
        xpGained = Math.round(xpGained * 1.15);
      }

      return {
        coinsGained: totalCoins,
        baseReward: totalCoins,
        speedTip: 0,
        comboBonus: 0,
        xpGained,
        newStreak: 0,
        reactionMood: 'neutral'
      };
    }

    // Wrong drink
    return {
      coinsGained: 0,
      baseReward: 0,
      speedTip: 0,
      comboBonus: 0,
      xpGained: 0,
      newStreak: 0,
      reactionMood: 'angry'
    };
  }
}

export const progressionService = new ProgressionService();
export const getRankForXp = (xp) => progressionService.getRankForXp(xp);

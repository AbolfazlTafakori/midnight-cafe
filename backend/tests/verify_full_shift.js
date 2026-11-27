/**
 * Live End-to-End Shift Verification Script for Midnight Cafe
 * Verifies serving every single customer in Night 1 sequentially:
 * - 0 -> 1 -> 2 -> 3 (or 4)
 * - Asserts nextCustomer & incremented nextCustomerIndex for intermediate customers
 * - Asserts isShiftComplete: true and valid endOfNightSummary for final customer
 */

import assert from 'node:assert/strict';
import { gameEngine } from '../src/services/gameEngine.js';
import { RECIPES } from '../src/data/recipes.js';

async function verifyFullShift() {
  console.log('=== Starting Full Shift Verification (Night 1) ===');

  const shift = await gameEngine.startShift(1);
  const totalCustomers = shift.totalCustomers;
  console.log(`✓ Shift started (${shift.shiftId}) with ${totalCustomers} customers.`);

  assert.equal(shift.currentCustomerIndex, 0);
  assert.ok(shift.currentCustomer);

  for (let i = 0; i < totalCustomers; i++) {
    const currentCust = shift.currentCustomer;
    console.log(`\n--- Serving Customer Slot ${i} (${currentCust.characterNameFa} - wants: ${currentCust.targetRecipeNameFa}) ---`);

    const recipe = RECIPES[currentCust.targetRecipeId];
    assert.ok(recipe, `Recipe ${currentCust.targetRecipeId} must exist`);

    const serveRes = await gameEngine.serveCustomer(shift.shiftId, {
      base: recipe.base,
      addIns: [...(recipe.addIns || [])],
      topping: recipe.topping || null,
      remainingPatienceRatio: 0.85
    });

    console.log(`✓ Slot ${i} served! Outcome: ${serveRes.outcome} (+${serveRes.coinsGained} coins, +${serveRes.xpGained} XP)`);
    assert.equal(serveRes.outcome, 'perfect', `Expected customer ${i} to receive perfect drink`);

    if (i < totalCustomers - 1) {
      assert.equal(serveRes.isShiftComplete, false, `Expected slot ${i} to NOT complete shift`);
      assert.equal(serveRes.nextCustomerIndex, i + 1, `Expected nextCustomerIndex to be ${i + 1}`);
      assert.ok(serveRes.nextCustomer, `Expected nextCustomer to exist for slot ${i}`);
      assert.equal(typeof serveRes.nextCustomer.id, 'string');
      // Update local reference to next customer
      shift.currentCustomer = serveRes.nextCustomer;
      console.log(`✓ Advanced cleanly to Customer Slot ${i + 1} (${serveRes.nextCustomer.characterNameFa})`);
    } else {
      // Final customer
      assert.equal(serveRes.isShiftComplete, true, 'Expected final customer to complete shift');
      assert.equal(serveRes.nextCustomerIndex, null);
      assert.equal(serveRes.nextCustomer, null);
      assert.ok(serveRes.endOfNightSummary, 'Expected endOfNightSummary to be populated');
      assert.ok(serveRes.endOfNightSummary.stars >= 1, `Expected star rating >= 1, got ${serveRes.endOfNightSummary.stars}`);
      console.log(`✓ Shift completed cleanly! Stars earned: ${serveRes.endOfNightSummary.stars} ⭐`);
      console.log(`  Coins earned: ${serveRes.endOfNightSummary.totalCoinsEarned}`);
      console.log(`  XP earned: ${serveRes.endOfNightSummary.totalXpEarned}`);
      console.log(`  Perfect count: ${serveRes.endOfNightSummary.perfectCount} / ${serveRes.endOfNightSummary.totalCustomers}`);
    }
  }

  console.log('\n=== Full Shift Verification (Night 1) PASSED 100% ===');
}

verifyFullShift().catch((err) => {
  console.error('FAILED Full Shift Verification:', err);
  process.exit(1);
});

/**
 * Live API Smoke Test 2.0
 */

import http from 'node:http';
import { app } from '../src/index.js';
import { storageService } from '../src/services/storageService.js';
import assert from 'node:assert/strict';

async function runSmokeTest() {
  console.log('--- Starting API 2.0 Smoke Test ---');
  await storageService.init();

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(5098, resolve));
  const baseUrl = 'http://localhost:5098';

  try {
    // 1. GET /api/profile
    console.log('1. Testing GET /api/profile...');
    const profileRes = await fetch(`${baseUrl}/api/profile`);
    assert.equal(profileRes.status, 200);
    const profileJson = await profileRes.json();
    assert.ok(profileJson.success);

    const p = profileJson.data.playerProfile;
    assert.equal(p.baristaName, 'باریستای نیمه‌شب');
    assert.ok(p.level >= 1);
    assert.ok(p.rankTitle);
    assert.ok(p.unlockedNight >= 1);
    assert.ok(p.nightStars);
    assert.ok(p.customerBonds);
    assert.equal(Object.keys(profileJson.data.nights).length, 12);
    assert.equal(Object.keys(profileJson.data.upgrades).length, 8);
    assert.equal(Object.keys(profileJson.data.characters).length, 15);
    assert.equal(Object.keys(profileJson.data.recipes).length, 18);
    console.log('   ✓ Profile 3.0 returned with Level:', p.level, '| Rank:', p.rankTitle, '| 12 Nights, 15 Characters, 18 Recipes, 8 Upgrades.');

    // 2. POST /api/shifts/start
    console.log('2. Testing POST /api/shifts/start (Night 1)...');
    const shiftRes = await fetch(`${baseUrl}/api/shifts/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nightNumber: 1 })
    });
    assert.equal(shiftRes.status, 200);
    const shiftJson = await shiftRes.json();
    assert.ok(shiftJson.success);
    const shiftId = shiftJson.data.shiftId;
    const targetRecipe = profileJson.data.recipes[shiftJson.data.currentCustomer.targetRecipeId];
    console.log(`   ✓ Night 1 started (Shift: ${shiftId}), Weather: ${shiftJson.data.weather}, Mission: "${shiftJson.data.mission?.titleFa}"`);

    // 3. POST /api/shifts/:id/serve
    console.log(`3. Testing POST /api/shifts/${shiftId}/serve (Serving exact target)...`);
    const serveRes = await fetch(`${baseUrl}/api/shifts/${shiftId}/serve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        base: targetRecipe.base,
        addIns: targetRecipe.addIns,
        topping: targetRecipe.topping,
        remainingPatienceRatio: 0.9
      })
    });
    assert.equal(serveRes.status, 200);
    const serveJson = await serveRes.json();
    assert.ok(serveJson.success);
    assert.equal(serveJson.data.outcome, 'perfect');
    assert.ok(serveJson.data.coinsGained > 0);
    assert.ok(serveJson.data.xpGained >= 25);
    console.log(`   ✓ Drink served! Outcome: ${serveJson.data.outcome}, Coins: +${serveJson.data.coinsGained}, XP: +${serveJson.data.xpGained}, Customer: "${serveJson.data.reactionText}"`);

    // 4. Test POST /api/shop/buy
    console.log('4. Testing POST /api/shop/buy...');
    // Give player enough coins first and ensure 'neon_sign' is unowned for test
    await storageService.updateDb((draft) => {
      draft.playerProfile.coins += 500;
      draft.playerProfile.unlockedUpgrades = (draft.playerProfile.unlockedUpgrades || []).filter(
        (id) => id !== 'neon_sign'
      );
      return draft;
    });

    const buyRes = await fetch(`${baseUrl}/api/shop/buy`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ upgradeId: 'neon_sign' })
    });
    assert.equal(buyRes.status, 200);
    const buyJson = await buyRes.json();
    assert.ok(buyJson.success);
    assert.ok(buyJson.data.playerProfile.unlockedUpgrades.includes('neon_sign'));
    console.log('   ✓ Upgrade "neon_sign" purchased and visible decor unlocked!');

    console.log('--- API 2.0 Smoke Test Passed Successfully! ---');
  } finally {
    server.close();
  }
}

runSmokeTest().catch((err) => {
  console.error('Smoke test failed:', err);
  process.exit(1);
});

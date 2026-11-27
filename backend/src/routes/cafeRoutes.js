/**
 * Cafe API Routes
 */

import { Router } from 'express';
import {
  getProfile,
  updateBaristaName,
  exportProfile,
  importProfile,
  startShift,
  endEndlessShift,
  serveDrink,
  timeoutCustomer,
  chatCustomer,
  giveWelcomeGift,
  buyUpgrade,
  toggleUpgrade,
  resetProfile,
  updateStoryState
} from '../controllers/cafeController.js';

const router = Router();

router.get('/profile', getProfile);
router.post('/profile/name', updateBaristaName);
router.get('/profile/export', exportProfile);
router.post('/profile/import', importProfile);
router.post('/profile/story', updateStoryState);
router.post('/shifts/start', startShift);
router.post('/shifts/:id/end-endless', endEndlessShift);
router.post('/shifts/:id/serve', serveDrink);
router.post('/shifts/:id/timeout', timeoutCustomer);
router.post('/shifts/:id/chat', chatCustomer);
router.post('/shifts/:id/gift', giveWelcomeGift);
router.post('/shop/buy', buyUpgrade);
router.post('/shop/toggle', toggleUpgrade);
router.post('/profile/reset', resetProfile);

export default router;

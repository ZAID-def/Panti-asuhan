import express from 'express';
import { getDonations, createDonation, getDonationStats } from '../controllers/donationController.js';

const router = express.Router();

router.get('/', getDonations);
router.get('/stats', getDonationStats);
router.post('/', createDonation);

export default router;

const express = require('express');
const router = express.Router();
const donationController = require('../controllers/donationController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, donationController.createDonation);
router.get('/', authMiddleware, donationController.listDonations);
router.get('/:id', authMiddleware, donationController.getDonation);
router.put('/:id/status', authMiddleware, donationController.updateStatus);

module.exports = router;

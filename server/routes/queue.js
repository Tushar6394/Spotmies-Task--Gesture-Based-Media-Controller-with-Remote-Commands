const express = require('express');
const { queueController, getQueueController } = require('../controllers/queueController');
const router = express.Router();

router.post('/', queueController);
router.get('/', getQueueController);

module.exports = router;

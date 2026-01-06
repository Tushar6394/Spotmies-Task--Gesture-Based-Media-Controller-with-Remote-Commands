const express = require('express');
const { skipController } = require('../controllers/skipController');
const router = express.Router();

router.post('/', skipController);

module.exports = router;

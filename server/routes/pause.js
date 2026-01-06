const express = require('express');
const { pauseController } = require('../controllers/pauseController');
const router = express.Router();

router.post('/', pauseController);

module.exports = router;

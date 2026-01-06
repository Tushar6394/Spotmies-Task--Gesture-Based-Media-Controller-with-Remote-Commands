const express = require('express');
const { playController } = require('../controllers/playController');
const router = express.Router();

router.post('/', playController);

module.exports = router;

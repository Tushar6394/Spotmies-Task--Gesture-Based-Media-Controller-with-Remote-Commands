const { getQueue } = require('./playController');

exports.pauseController = (req, res) => {
  getQueue().push({ command: 'pause' });
  res.json({ status: 'ok', command: 'pause' });
};

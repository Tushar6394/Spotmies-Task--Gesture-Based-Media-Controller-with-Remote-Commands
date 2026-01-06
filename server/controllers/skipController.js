const { getQueue } = require('./playController');

exports.skipController = (req, res) => {
  const { direction } = req.body;
  getQueue().push({ command: 'skip', direction });
  res.json({ status: 'ok', command: 'skip', direction });
};

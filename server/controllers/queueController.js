const { getQueue } = require('./playController');

exports.queueController = (req, res) => {
  // Optionally add a command to the queue
  const { command, ...rest } = req.body;
  if (command) getQueue().push({ command, ...rest });
  res.json({ status: 'ok' });
};

exports.getQueueController = (req, res) => {
  res.json({ queue: getQueue() });
};

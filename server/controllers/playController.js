// In-memory command queue
const commandQueue = [];

exports.playController = (req, res) => {
  const { trackId } = req.body;
  commandQueue.push({ command: 'play', trackId });
  res.json({ status: 'ok', command: 'play', trackId });
};

exports.getQueue = () => commandQueue;

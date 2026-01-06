const express = require('express');
const cors = require('cors');
const playRoute = require('./routes/play');
const pauseRoute = require('./routes/pause');
const skipRoute = require('./routes/skip');
const queueRoute = require('./routes/queue');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/play', playRoute);
app.use('/pause', pauseRoute);
app.use('/skip', skipRoute);
app.use('/queue', queueRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

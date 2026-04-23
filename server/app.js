const express = require('express');
const cors = require('cors');
const resepRoutes = require('./routes/resepRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/resepUMKM', resepRoutes);

app.get('/', (req, res) => {
  res.json({ message: '🍜 Resep Nusantara API is running!' });
});

module.exports = app;
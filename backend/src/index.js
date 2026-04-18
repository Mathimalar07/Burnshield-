require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const metricRoutes = require('./routes/metricRoutes');

connectDB();

const app = express();
const path = require('path');

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/metrics', metricRoutes);

// Serve frontend
const frontendPath = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendPath));

app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

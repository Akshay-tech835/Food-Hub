// index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Normalize duplicate slashes in URL
app.use((req, res, next) => {
  req.url = req.url.replace(/\/{2,}/g, '/');
  next();
});

app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);

// Connect to DB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('Error connecting DB:', err));

mongoose.connection.once('open', () => {
  console.log('Connected to MongoDB database:', mongoose.connection.name);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

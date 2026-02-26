const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

// Para unir el backend con el frontend de React
app.use(express.static(path.join(__dirname, 'frontend/dist')));
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'frontend/dist', 'index.html'));
});

if (process.env.NODE_ENV !== 'test') {
    mongoose.connect(process.env.MONGO_URI).then(() => console.log('MongoDB Conectado')).catch(console.error);
}

module.exports = app;
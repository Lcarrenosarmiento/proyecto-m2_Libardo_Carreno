const express = require('express');
const authorsRoutes = require('./routes/authorsRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Bienvenido a MiniBlog' });
});

app.use('/authors', authorsRoutes);

module.exports = app;
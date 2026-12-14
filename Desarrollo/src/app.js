const express = require('express');
const pool = require('./db/config');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Bienvenido a MiniBlog' });
});

app.get('/authors', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM authors');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ message: 'Error al consultar autores' });
    }
});

module.exports = app;
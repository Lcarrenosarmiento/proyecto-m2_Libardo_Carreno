const express = require('express');
const authorsRoutes = require('./routes/authorsRoutes');
const postsRoutes = require('./routes/postsRoutes');
const commentsRoutes = require('./routes/commentsRoutes');
const errorHandler = require('./middlewares/error');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Bienvenido a MiniBlog' });
});

app.use('/authors', authorsRoutes);
app.use('/posts', postsRoutes);
app.use('/comments', commentsRoutes);
app.use(errorHandler);

module.exports = app;
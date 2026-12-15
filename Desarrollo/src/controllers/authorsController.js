const authorsService = require('../services/authorsService');

const {
    isValidId,
    isValidText,
    isValidEmail
} = require('../utils/validators');

async function getAuthors(req, res, next) {
    try {
        const authors = await authorsService.getAuthors();
        res.status(200).json(authors);
    } catch (error) {
        next(error);
    }
}

async function getAuthorById(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
            return res.status(400).json({
                message: 'ID invalido'
            });
        }

        const author = await authorsService.getAuthorById(id);

        if (!author) {
            return res.status(404).json({
                message: 'Autor no encontrado'
            });
        }

        res.status(200).json(author);
    } catch (error) {
        next(error);
    }
}

async function createAuthor(req, res, next) {
    try {
        const { name, email, bio } = req.body || {};

        if (!isValidText(name, 100)) {
            return res.status(400).json({
                message: 'El nombre es obligatorio y debe tener maximo 100 caracteres'
            });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({
                message: 'Correo electronico invalido'
            });
        }

        if (bio !== undefined && bio !== null && typeof bio !== 'string') {
            return res.status(400).json({
                message: 'La biografia debe ser un texto'
            });
        }

        const author = await authorsService.createAuthor(
            name.trim(),
            email.trim(),
            bio == null ? null : bio.trim()
        );

        res.status(201).json(author);
    } catch (error) {
        next(error);
    }
}

async function updateAuthor(req, res, next) {
    try {
        const id = Number(req.params.id);
        const { name, email, bio } = req.body || {};

        if (!isValidId(id)) {
            return res.status(400).json({
                message: 'ID invalido'
            });
        }

        if (!isValidText(name, 100)) {
            return res.status(400).json({
                message: 'El nombre es obligatorio y debe tener maximo 100 caracteres'
            });
        }

        if (!isValidEmail(email)) {
            return res.status(400).json({
                message: 'Correo electronico invalido'
            });
        }

        if (bio !== undefined && bio !== null && typeof bio !== 'string') {
            return res.status(400).json({
                message: 'La biografia debe ser un texto'
            });
        }

        const author = await authorsService.updateAuthor(
            id,
            name.trim(),
            email.trim(),
            bio == null ? null : bio.trim()
        );

        if (!author) {
            return res.status(404).json({
                message: 'Autor no encontrado'
            });
        }

        res.status(200).json(author);
    } catch (error) {
        next(error);
    }
}

async function deleteAuthor(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
            return res.status(400).json({
                message: 'ID invalido'
            });
        }

        const author = await authorsService.deleteAuthor(id);

        if (!author) {
            return res.status(404).json({
                message: 'Autor no encontrado'
            });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};
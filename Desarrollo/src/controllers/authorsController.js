const authorsService = require('../services/authorsService');

async function getAuthors(req, res) {
    try {
        const authors = await authorsService.getAuthors();
        res.status(200).json(authors);
    } catch (error) {
        res.status(500).json({
            message: 'Error al consultar autores'
        });
    }
}

async function getAuthorById(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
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
        res.status(500).json({
            message: 'Error al consultar autor'
        });
    }
}

async function createAuthor(req, res) {
    try {
        const { name, email, bio } = req.body || {};

        if (!name || !email) {
            return res.status(400).json({
                message: 'El nombre y el correo son obligatorios'
            });
        }

        const author = await authorsService.createAuthor(
            name, email, bio
        );

        res.status(201).json(author);
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'El correo ya existe'
            });
        }

        res.status(500).json({
            message: 'Error al crear autor'
        });
    }
}

async function updateAuthor(req, res) {
    try {
        const id = Number(req.params.id);
        const { name, email, bio } = req.body || {};

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'ID invalido'
            });
        }

        if (!name || !email) {
            return res.status(400).json({
                message: 'El nombre y el correo son obligatorios'
            });
        }

        const author = await authorsService.updateAuthor(
            id, name, email, bio
        );

        if (!author) {
            return res.status(404).json({
                message: 'Autor no encontrado'
            });
        }

        res.status(200).json(author);
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'El correo ya existe'
            });
        }

        res.status(500).json({
            message: 'Error al actualizar autor'
        });
    }
}

async function deleteAuthor(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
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
        res.status(500).json({
            message: 'Error al eliminar autor'
        });
    }
}

module.exports = {
    getAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};
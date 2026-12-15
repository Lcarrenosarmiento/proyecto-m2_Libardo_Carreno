const postsService = require('../services/postsService');
const authorsService = require('../services/authorsService');

async function getPosts(req, res) {
    try {
        const posts = await postsService.getPosts();
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({
            message: 'Error al consultar publicaciones'
        });
    }
}

async function getPostById(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'ID invalido'
            });
        }

        const post = await postsService.getPostById(id);

        if (!post) {
            return res.status(404).json({
                message: 'Publicacion no encontrada'
            });
        }

        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({
            message: 'Error al consultar publicacion'
        });
    }
}

async function createPost(req, res) {
    try {
        const { title, content, author_id, published = false } = req.body || {};

        if (!title || !content || !author_id) {
            return res.status(400).json({
                message: 'El titulo, contenido y autor son obligatorios'
            });
        }

        if (!Number.isInteger(author_id) || author_id <= 0) {
            return res.status(400).json({
                message: 'ID del autor invalido'
            });
        }

        if (typeof published !== 'boolean') {
            return res.status(400).json({
                message: 'Published debe ser true o false'
            });
        }

        const author = await authorsService.getAuthorById(author_id);

        if (!author) {
            return res.status(404).json({
                message: 'Autor no encontrado'
            });
        }

        const post = await postsService.createPost(
            title, content, author_id, published
        );

        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({
            message: 'Error al crear publicacion'
        });
    }
}

async function updatePost(req, res) {
    try {
        const id = Number(req.params.id);
        const { title, content, author_id, published } = req.body || {};

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'ID invalido'
            });
        }

        if (!title || !content || !author_id) {
            return res.status(400).json({
                message: 'El titulo, contenido y autor son obligatorios'
            });
        }

        if (!Number.isInteger(author_id) || author_id <= 0) {
            return res.status(400).json({
                message: 'ID del autor invalido'
            });
        }

        if (typeof published !== 'boolean') {
            return res.status(400).json({
                message: 'Published debe ser true o false'
            });
        }

        const author = await authorsService.getAuthorById(author_id);

        if (!author) {
            return res.status(404).json({
                message: 'Autor no encontrado'
            });
        }

        const post = await postsService.updatePost(
            id, title, content, author_id, published
        );

        if (!post) {
            return res.status(404).json({
                message: 'Publicacion no encontrada'
            });
        }

        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar publicacion'
        });
    }
}

async function deletePost(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'ID invalido'
            });
        }

        const post = await postsService.deletePost(id);

        if (!post) {
            return res.status(404).json({
                message: 'Publicacion no encontrada'
            });
        }

        res.status(204).send();
    } catch (error) {
        res.status(500).json({
            message: 'Error al eliminar publicacion'
        });
    }
}

async function getPostsByAuthor(req, res) {
    try {
        const authorId = Number(req.params.authorId);

        if (!Number.isInteger(authorId) || authorId <= 0) {
            return res.status(400).json({
                message: 'ID del autor invalido'
            });
        }

        const author = await authorsService.getAuthorById(authorId);

        if (!author) {
            return res.status(404).json({
                message: 'Autor no encontrado'
            });
        }

        const posts = await postsService.getPostsByAuthor(authorId);

        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({
            message: 'Error al consultar publicaciones por autor'
        });
    }
}

module.exports = {
    getPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    getPostsByAuthor
};
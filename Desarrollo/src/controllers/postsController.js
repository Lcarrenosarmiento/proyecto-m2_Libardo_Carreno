const postsService = require('../services/postsService');
const authorsService = require('../services/authorsService');

const {
    isValidId,
    isValidText,
    isValidBoolean
} = require('../utils/validators');

async function getPosts(req, res, next) {
    try {
        const posts = await postsService.getPosts();
        res.status(200).json(posts);
    } catch (error) {
        next(error);
    }
}

async function getPostById(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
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
        next(error);
    }
}

async function createPost(req, res, next) {
    try {
        const {
            title,
            content,
            author_id,
            published = false
        } = req.body || {};

        if (!isValidText(title, 200)) {
            return res.status(400).json({
                message: 'El titulo es obligatorio y debe tener maximo 200 caracteres'
            });
        }

        if (!isValidText(content)) {
            return res.status(400).json({
                message: 'El contenido es obligatorio'
            });
        }

        if (!isValidId(author_id)) {
            return res.status(400).json({
                message: 'ID del autor invalido'
            });
        }

        if (!isValidBoolean(published)) {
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
            title.trim(),
            content.trim(),
            author_id,
            published
        );

        res.status(201).json(post);
    } catch (error) {
        next(error);
    }
}

async function updatePost(req, res, next) {
    try {
        const id = Number(req.params.id);
        const { title, content, author_id, published } = req.body || {};

        if (!isValidId(id)) {
            return res.status(400).json({
                message: 'ID invalido'
            });
        }

        if (!isValidText(title, 200)) {
            return res.status(400).json({
                message: 'El titulo es obligatorio y debe tener maximo 200 caracteres'
            });
        }

        if (!isValidText(content)) {
            return res.status(400).json({
                message: 'El contenido es obligatorio'
            });
        }

        if (!isValidId(author_id)) {
            return res.status(400).json({
                message: 'ID del autor invalido'
            });
        }

        if (!isValidBoolean(published)) {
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
            id,
            title.trim(),
            content.trim(),
            author_id,
            published
        );

        if (!post) {
            return res.status(404).json({
                message: 'Publicacion no encontrada'
            });
        }

        res.status(200).json(post);
    } catch (error) {
        next(error);
    }
}

async function deletePost(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!isValidId(id)) {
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
        next(error);
    }
}

async function getPostsByAuthor(req, res, next) {
    try {
        const authorId = Number(req.params.authorId);

        if (!isValidId(authorId)) {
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
        next(error);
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
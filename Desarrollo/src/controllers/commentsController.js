const commentsService = require('../services/commentsService');
const authorsService = require('../services/authorsService');
const postsService = require('../services/postsService');

const {
    isValidId,
    isValidText
} = require('../utils/validators');

async function getComments(req, res, next) {
    try {
        const comments = await commentsService.getComments();
        res.status(200).json(comments);
    } catch (error) {
        next(error);
    }
}

async function createComment(req, res, next) {
    try {
        const { content, post_id, author_id } = req.body || {};

        if (!isValidText(content)) {
            return res.status(400).json({
                message: 'El contenido es obligatorio'
            });
        }

        if (!isValidId(post_id)) {
            return res.status(400).json({
                message: 'ID de la publicacion invalido'
            });
        }

        if (!isValidId(author_id)) {
            return res.status(400).json({
                message: 'ID del autor invalido'
            });
        }

        const post = await postsService.getPostById(post_id);

        if (!post) {
            return res.status(404).json({
                message: 'Publicacion no encontrada'
            });
        }

        const author = await authorsService.getAuthorById(author_id);

        if (!author) {
            return res.status(404).json({
                message: 'Autor no encontrado'
            });
        }

        const comment = await commentsService.createComment(
            content.trim(),
            post_id,
            author_id
        );

        res.status(201).json(comment);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getComments,
    createComment
};
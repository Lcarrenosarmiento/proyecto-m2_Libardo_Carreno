const commentsService = require('../services/commentsService');
const authorsService = require('../services/authorsService');
const postsService = require('../services/postsService');

async function getComments(req, res) {
    try {
        const comments = await commentsService.getComments();
        res.status(200).json(comments);
    } catch (error) {
        res.status(500).json({
            message: 'Error al consultar comentarios'
        });
    }
}

async function createComment(req, res) {
    try {
        const { content, post_id, author_id } = req.body || {};

        if (!content || !post_id || !author_id) {
            return res.status(400).json({
                message: 'El contenido, la publicacion y el autor son obligatorios'
            });
        }

        if (!Number.isInteger(post_id) || post_id <= 0) {
            return res.status(400).json({
                message: 'ID de la publicacion invalido'
            });
        }

        if (!Number.isInteger(author_id) || author_id <= 0) {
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
            content, post_id, author_id
        );

        res.status(201).json(comment);

    } catch (error) {
        res.status(500).json({
            message: 'Error al crear comentario'
        });
    }
}

module.exports = {
    getComments,
    createComment
};
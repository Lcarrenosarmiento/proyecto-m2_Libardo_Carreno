const pool = require('../db/config');

async function getComments() {
    const result = await pool.query(
        `SELECT comments.*, authors.name AS author_name,
                posts.title AS post_title
         FROM comments
         INNER JOIN authors ON comments.author_id = authors.id
         INNER JOIN posts ON comments.post_id = posts.id
         ORDER BY comments.id`
    );

    return result.rows;
}

async function createComment(content, post_id, author_id) {
    const result = await pool.query(
        `INSERT INTO comments (content, post_id, author_id)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [content, post_id, author_id]
    );

    return result.rows[0];
}

module.exports = {
    getComments,
    createComment
};
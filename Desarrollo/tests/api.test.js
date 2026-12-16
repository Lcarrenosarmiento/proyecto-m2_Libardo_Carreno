import {
    describe,
    it,
    expect,
    beforeAll,
    afterAll
} from 'vitest';

import dotenv from 'dotenv';
import request from 'supertest';

dotenv.config({ path: '.env.test', override: true });

const pool = require('../src/db/config');
const app = require('../src/app');

let authorId;
let postId;
let databaseVerified = false;

beforeAll(async () => {
    const result = await pool.query(
        'SELECT current_database()'
    );

    if (result.rows[0].current_database !== 'miniblog_pruebas') {
        throw new Error('Base de datos de pruebas incorrecta');
    }

    databaseVerified = true;

    await pool.query(
        'TRUNCATE comments, posts, authors RESTART IDENTITY CASCADE'
    );

    const author = await pool.query(
        'INSERT INTO authors (name, email) VALUES ($1, $2) RETURNING id',
        ['Autor de prueba', 'prueba@example.com']
    );

    authorId = author.rows[0].id;

    const post = await pool.query(
        `INSERT INTO posts (title, content, author_id)
         VALUES ($1, $2, $3) RETURNING id`,
        ['Publicacion de prueba', 'Contenido de prueba', authorId]
    );

    postId = post.rows[0].id;
});

describe('Pruebas de integracion de la API', () => {

    it('Lista los autores correctamente', async () => {
        const response = await request(app).get('/authors');

        expect(response.status).toBe(200);
        expect(response.body.length).toBe(1);
    });

    it('Crea un autor correctamente', async () => {
        const response = await request(app)
            .post('/authors')
            .send({
                name: 'Laura Gomez',
                email: 'laura@example.com',
                bio: 'Estudiante de software'
            });

        expect(response.status).toBe(201);
        expect(response.body.name).toBe('Laura Gomez');
    });

    it('Rechaza un correo duplicado', async () => {
        const response = await request(app)
            .post('/authors')
            .send({
                name: 'Autor duplicado',
                email: 'prueba@example.com'
            });

        expect(response.status).toBe(409);
    });

    it('Rechaza un identificador invalido', async () => {
        const response = await request(app)
            .get('/authors/abc');

        expect(response.status).toBe(400);
    });

    it('Devuelve 404 cuando el autor no existe', async () => {
        const response = await request(app)
            .get('/authors/999');

        expect(response.status).toBe(404);
    });

    it('Lista las publicaciones correctamente', async () => {
        const response = await request(app).get('/posts');

        expect(response.status).toBe(200);
        expect(response.body.length).toBe(1);
    });

    it('Crea una publicacion correctamente', async () => {
        const response = await request(app)
            .post('/posts')
            .send({
                title: 'Nueva publicacion',
                content: 'Contenido de prueba',
                author_id: authorId,
                published: true
            });

        expect(response.status).toBe(201);
        expect(response.body.published).toBe(true);
    });

    it('Rechaza una publicacion sin titulo', async () => {
        const response = await request(app)
            .post('/posts')
            .send({
                content: 'Contenido de prueba',
                author_id: authorId
            });

        expect(response.status).toBe(400);
    });

    it('Consulta las publicaciones por autor', async () => {
        const response = await request(app)
            .get(`/posts/author/${authorId}`);

        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });

    it('Crea un comentario correctamente', async () => {
        const response = await request(app)
            .post('/comments')
            .send({
                content: 'Comentario de prueba',
                post_id: postId,
                author_id: authorId
            });

        expect(response.status).toBe(201);
        expect(response.body.content).toBe('Comentario de prueba');
    });

    it('Lista los comentarios correctamente', async () => {
        const response = await request(app).get('/comments');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('Rechaza un comentario sin contenido', async () => {
        const response = await request(app)
            .post('/comments')
            .send({
                post_id: postId,
                author_id: authorId
            });

        expect(response.status).toBe(400);
    });

    it('Rechaza un JSON invalido', async () => {
        const response = await request(app)
            .post('/authors')
            .set('Content-Type', 'application/json')
            .send('{"name": "Prueba",}');

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('JSON invalido');
    });

});

afterAll(async () => {
    try {
        if (databaseVerified) {
            await pool.query(
                'TRUNCATE comments, posts, authors RESTART IDENTITY CASCADE'
            );
        }
    } finally {
        await pool.end();
    }
});
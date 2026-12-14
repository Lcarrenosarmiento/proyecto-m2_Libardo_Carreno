require('dotenv').config();

const pool = require('./config');

async function testConnection() {
    try {
        const result = await pool.query('SELECT current_database()');
        console.log('Conexion exitosa a PostgreSQL');
        console.log(result.rows[0]);
    } catch (error) {
        console.error('Error de conexion:', error.message);
    } finally {
        await pool.end();
    }
}

testConnection();
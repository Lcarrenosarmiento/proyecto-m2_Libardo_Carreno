# MiniBlog

Proyecto Integrador - Nivel 2

## Descripción

API REST para la gestión de autores, publicaciones y comentarios, utilizando Node.js, Express y PostgreSQL.

## Herramientas de desarrollo

- Visual Studio Code
- Node.js v26.10.0
- npm 11.19.1
- PostgreSQL 17.12
- pgAdmin 4
- Git

## Base de datos

Se creó la base de datos `miniblog_db` con tres tablas:

- authors: almacena los autores.
- posts: almacena las publicaciones.
- comments: almacena los comentarios.

Los scripts SQL se encuentran en `Desarrollo/src/db/`:

- setup.sql: creación de tablas y relaciones.
- seed.sql: inserción de datos iniciales.

Se verificó la inserción de 3 autores, 5 publicaciones y 4 comentarios.

## Configuración del servidor

Se configuró el servidor con Express y dotenv para el manejo de variables de entorno.

Para iniciar el servidor:

```bash
cd Desarrollo
npm install
npm run dev
```

El servidor funciona en http://localhost:3000.

## Conexión con PostgreSQL

Se utilizó la librería pg y Pool para establecer la conexión con la base de datos.

Las variables de conexión se configuran en el archivo .env, tomando como referencia el archivo .env.example.

Para comprobar la conexión:

```bash
node src/db/test-connection.js
```

## Evidencias

### Verificación del entorno

![Entorno](Documentacion/01_Verificacion_entorno.png)

### Creación de tablas

![Tablas](Documentacion/02_Creacion_tablas.png)

### Consulta de publicaciones y autores

![Consulta JOIN](Documentacion/03_Consulta_publicaciones_autores.png)

### Repositorio en GitHub

![GitHub](Documentacion/04_Repositorio_GitHub.png)

### Servidor Express

![Express](Documentacion/05_Servidor_Express.png)

### Conexión con PostgreSQL

![PostgreSQL](Documentacion/06_Conexion_PostgreSQL.png)
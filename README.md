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

## Evidencias

### Verificación del entorno

![Entorno](Documentacion/01_Verificacion_entorno.png)

### Creación de tablas

![Tablas](Documentacion/02_Creacion_tablas.png)

### Consulta de publicaciones y autores

![Consulta JOIN](Documentacion/03_Consulta_publicaciones_autores.png)
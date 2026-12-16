# MiniBlog

Proyecto Integrador - Nivel 2

## Descripción

API REST para la gestión de autores, publicaciones y comentarios, utilizando Node.js, Express y PostgreSQL.


## Acceso al proyecto en Railway

La API MiniBlog se encuentra desplegada en Railway y puede consultarse mediante los siguientes enlaces:

- [Acceder a la API MiniBlog](https://proyecto-m2libardocarreno-production.up.railway.app)
- [Acceder a la documentacion Swagger](https://proyecto-m2libardocarreno-production.up.railway.app/api-docs)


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
## CRUD de autores

Se implementaron las operaciones de creación, consulta, actualización y eliminación de autores, utilizando una estructura organizada en rutas, controladores y servicios.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /authors | Listar autores |
| GET | /authors/:id | Consultar un autor |
| POST | /authors | Crear un autor |
| PUT | /authors/:id | Actualizar un autor |
| DELETE | /authors/:id | Eliminar un autor |

Las pruebas se realizaron mediante Postman, verificando las operaciones del CRUD y las respuestas correspondientes a registros inexistentes, identificadores inválidos, campos obligatorios y correos duplicados.

Las consultas a PostgreSQL se realizan mediante parámetros para prevenir la inyección SQL.

## CRUD de publicaciones

Se implementaron las operaciones de creación, consulta,
actualización y eliminación de publicaciones, manteniendo
la estructura de rutas, controladores y servicios.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /posts | Listar publicaciones |
| GET | /posts/:id | Consultar una publicación |
| POST | /posts | Crear una publicación |
| PUT | /posts/:id | Actualizar una publicación |
| DELETE | /posts/:id | Eliminar una publicación |
| GET | /posts/author/:authorId | Consultar publicaciones por autor |

Se utilizaron consultas parametrizadas para realizar las
operaciones en PostgreSQL y una consulta INNER JOIN para
obtener las publicaciones junto con el nombre del autor.

Las pruebas se realizaron mediante Postman, verificando
las operaciones del CRUD, los campos obligatorios, los
identificadores inválidos, los autores inexistentes y
el estado de publicación.

## Gestión de comentarios

Se implementaron las operaciones de consulta y creación
de comentarios, utilizando la estructura de rutas,
controladores y servicios.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /comments | Listar comentarios |
| POST | /comments | Crear un comentario |

Se utilizaron consultas parametrizadas y consultas
INNER JOIN para obtener los comentarios junto con
el nombre del autor y el título de la publicación.

Las pruebas se realizaron mediante Postman, verificando
la creación y consulta de comentarios, los campos
obligatorios, los identificadores inválidos y la
existencia de autores y publicaciones.

## Evidencias

### Verificación del entorno

![Entorno](Documentacion/01_verificacion_entorno.png)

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

### Listar autores en Postman

![Listar autores](Documentacion/07_Postman_Listar_Autores.png)

### Crear autor en Postman

![Crear autor](Documentacion/08_Postman_Crear_Autor.png)

### Actualizar autor en Postman

![Actualizar autor](Documentacion/09_Postman_Actualizar_Autor.png)

### Eliminar autor en Postman

![Eliminar autor](Documentacion/10_Postman_Eliminar_Autor.png)

### Listar publicaciones en Postman

![Listar publicaciones](Documentacion/11_Postman_Listar_Publicaciones.png)

### Crear publicación en Postman

![Crear publicación](Documentacion/12_Postman_Crear_Publicacion.png)

### Actualizar publicación en Postman

![Actualizar publicación](Documentacion/13_Postman_Actualizar_Publicacion.png)

### Eliminar publicación en Postman

![Eliminar publicación](Documentacion/14_Postman_Eliminar_Publicacion.png)

### Consultar publicaciones por autor

![Publicaciones por autor](Documentacion/15_Postman_Publicaciones_Por_Autor.png)

### 16. Consulta de comentarios en Postman

![Listar comentarios](Documentacion/16_Postman_Listar_Comentarios.png)

### 17. Creación de comentarios en Postman

![Crear comentario](Documentacion/17_Postman_Crear_Comentario.png)

## Validaciones y manejo de errores

Se implementaron funciones de validacion reutilizables en el archivo
`src/utils/validators.js`, con el fin de verificar los datos recibidos
antes de realizar operaciones en la base de datos.

Las validaciones implementadas son:

- Identificadores enteros positivos.
- Campos de texto obligatorios y longitud maxima.
- Formato de correo electronico.
- Tipos de datos booleanos.
- Existencia de autores y publicaciones relacionadas.

Tambien se implemento un middleware para centralizar el manejo
de errores en el archivo `src/middlewares/error.js`.

### Codigos de respuesta HTTP

| Codigo | Descripcion |
|--------|-------------|
| 200 | Solicitud exitosa |
| 201 | Registro creado correctamente |
| 204 | Registro eliminado correctamente |
| 400 | Datos invalidos o JSON incorrecto |
| 404 | Recurso no encontrado |
| 409 | Correo electronico duplicado |
| 500 | Error interno del servidor |

### Evidencias de validaciones

#### Validacion de correo electronico

![Validacion de correo](Documentacion/18_Postman_Validacion_Correo.png)

#### Correo electronico duplicado

![Correo duplicado](Documentacion/19_Postman_Error_Correo_Duplicado.png)

#### Manejo de JSON invalido

![JSON invalido](Documentacion/20_Postman_Error_JSON_Invalido.png)

#### Validacion de publicaciones

![Validacion de publicaciones](Documentacion/21_Postman_Validacion_Publicacion.png)

#### Validacion de comentarios

![Validacion de comentarios](Documentacion/22_Postman_Validacion_Comentario.png)

## Pruebas automatizadas

Se implementaron pruebas unitarias con Vitest y pruebas de
integracion con Supertest para verificar el funcionamiento
de las validaciones y los endpoints de la API.

### Base de datos de pruebas

Para evitar modificaciones en la base de datos principal,
se creo una base de datos independiente llamada
`miniblog_pruebas`.

Para configurar el entorno de pruebas:

1. Crear la base de datos `miniblog_pruebas` en PostgreSQL.
2. Ejecutar el script `src/db/setup.sql` en esta base de datos.
3. Crear el archivo `.env.test` dentro de la carpeta Desarrollo.
4. Configurar las variables de conexion correspondientes,
   utilizando `DB_NAME=miniblog_pruebas`.

Las pruebas verifican el nombre de la base de datos antes
de eliminar registros. Al finalizar, se eliminan los datos
temporales y se cierra la conexion con PostgreSQL.

### Ejecucion de las pruebas

Desde la carpeta Desarrollo, ejecutar:

    npm install
    npm test

### Resultados obtenidos

| Tipo de prueba | Cantidad | Resultado |
|----------------|----------|-----------|
| Pruebas unitarias | 9 | Exitosas |
| Pruebas de integracion | 13 | Exitosas |
| Total | 22 | Exitosas |

Las pruebas unitarias verifican identificadores, textos,
correos electronicos y valores booleanos.

Las pruebas de integracion verifican operaciones de consulta
y creacion de autores, publicaciones y comentarios, asi como
el manejo de solicitudes invalidas y errores.

Las operaciones de actualizacion y eliminacion fueron
verificadas manualmente mediante Postman.

### Evidencias de pruebas automatizadas

#### Pruebas unitarias con Vitest

![Pruebas unitarias](Documentacion/23_Pruebas_Unitarias_Vitest.png)

#### Pruebas de integracion con Supertest

![Pruebas de integracion](Documentacion/24_Pruebas_Integracion_Supertest.png)

#### Verificacion de la base de datos de pruebas

![Base de datos de pruebas](Documentacion/25_Verificacion_Base_Datos_Pruebas.png)

## Documentacion de la API con Swagger

Se implemento la documentacion de la API utilizando OpenAPI 3.0.3,
Swagger UI y YAMLJS.

La documentacion permite consultar los endpoints, conocer los datos
requeridos y ejecutar solicitudes desde el navegador.

Para acceder a Swagger, se debe iniciar el servidor con:

npm run dev

Luego ingresar a:

http://localhost:3000/api-docs

### Endpoints documentados

| Modulo | Cantidad de endpoints |
|---|---:|
| Autores | 5 |
| Publicaciones | 6 |
| Comentarios | 2 |
| Total | 13 |

### Pruebas realizadas desde Swagger

| Prueba | Codigo esperado | Resultado |
|---|---|---|
| Listar autores | 200 | Correcto |
| Listar publicaciones | 200 | Correcto |
| Listar comentarios | 200 | Correcto |
| Consultar autor por ID | 200 | Correcto |
| Consultar autor inexistente | 404 | Correcto |

### Evidencias

**Documentacion de los endpoints en Swagger**

![Documentacion Swagger](Documentacion/26_Documentacion_Swagger.png)

**Consulta exitosa desde Swagger**

![Consulta exitosa](Documentacion/27_Swagger_Consulta_Exitosa.png)

**Verificacion del manejo de errores**

![Manejo de errores](Documentacion/28_Swagger_Manejo_Errores.png)


## Despliegue en Railway

Se realizo el despliegue de la API MiniBlog en Railway, utilizando el repositorio de GitHub y una base de datos PostgreSQL.

Para el despliegue se realizaron las siguientes actividades:

- Creacion de la base de datos PostgreSQL en Railway.
- Ejecucion de los scripts setup.sql y seed.sql.
- Configuracion de la conexion mediante la variable DATABASE_URL.
- Configuracion del directorio Desarrollo y del comando npm start.
- Despliegue de la API desde la rama main de GitHub.
- Verificacion del funcionamiento de los endpoints y Swagger.

### Evidencias del despliegue

**Base de datos PostgreSQL en Railway**

![Base de datos Railway](Documentacion/29_Base_Datos_Railway.png)

**Servidor Express en Railway**

![Servidor Express Railway](Documentacion/30_Servidor_Express_Railway.png)

**Consulta de autores**

![Autores Railway](Documentacion/31_Consulta_Autores_Railway.png)

**Consulta de publicaciones**

![Publicaciones Railway](Documentacion/32_Consulta_Publicaciones_Railway.png)

**Consulta de comentarios**

![Comentarios Railway](Documentacion/33_Consulta_Comentarios_Railway.png)

**Documentacion Swagger en Railway**

![Swagger Railway](Documentacion/34_Swagger_Railway.png)

### Consideraciones

El proyecto tiene fines academicos y no cuenta con autenticacion de usuarios. La disponibilidad del despliegue depende del periodo de prueba y los creditos disponibles en Railway.

Durante la revision de dependencias con npm audit se identificaron dos vulnerabilidades moderadas asociadas a las dependencias de yamljs. Se mantuvo esta libreria para conservar la compatibilidad con la documentacion Swagger. Las vulnerabilidades quedan pendientes de solucion.

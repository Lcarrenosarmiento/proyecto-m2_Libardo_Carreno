function errorHandler(error, req, res, next) {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'JSON invalido'
        });
    }

    if (error.code === '23505') {
        return res.status(409).json({
            message: 'El correo ya existe'
        });
    }

    console.error(error.message);

    res.status(500).json({
        message: 'Error interno del servidor'
    });
}

module.exports = errorHandler;
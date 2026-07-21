// Middleware de manejo de errores centralizado. Captura cualquier error
// no controlado que llegue hasta aquí (rutas inexistentes, fallos internos).

function notFound(req, res) {
  res.status(404).json({ success: false, message: `Ruta no encontrada: ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Error interno del servidor',
  });
}

module.exports = { notFound, errorHandler };

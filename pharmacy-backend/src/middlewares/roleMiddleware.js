/**
 * Middleware de autorización por rol. Debe usarse SIEMPRE después de
 * `authenticate`, ya que depende de req.user.nombre_rol.
 */
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'No autenticado.' });
    }
    if (!allowedRoles.includes(req.user.nombre_rol)) {
      return res.status(403).json({
        success: false,
        message: `Tu rol (${req.user.nombre_rol}) no tiene permiso para realizar esta acción.`,
      });
    }
    return next();
  };
}

module.exports = authorize;
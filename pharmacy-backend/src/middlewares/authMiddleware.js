const jwt = require('jsonwebtoken');

/**
 * Verifica el JWT enviado en el header "Authorization: Bearer <token>".
 * Si es válido, adjunta el usuario decodificado en req.user y continúa.
 */
function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ success: false, message: 'No se proporcionó un token de autenticación.' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    return next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Token inválido o expirado.' });
  }
}

module.exports = authenticate;
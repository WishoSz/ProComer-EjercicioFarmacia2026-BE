const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { Usuario, Rol } = require('../models');

async function login(req, res) {
  try {
    const { usuario, password } = req.body;

    if (!usuario || !password) {
      return res.status(400).json({ success: false, message: 'Usuario y contraseña son requeridos.' });
    }

    // Se usa el scope "withPassword" porque el modelo excluye la contraseña por defecto.
    const user = await Usuario.scope('withPassword').findOne({
      where: { usuario },
      include: [{ model: Rol, as: 'rol' }],
    });

    if (!user || !user.estado_usuario) {
      return res.status(401).json({ success: false, message: 'Usuario o contraseña incorrectos.' });
    }

    const passwordOk = await bcrypt.compare(password, user.password);
    if (!passwordOk) {
      return res.status(401).json({ success: false, message: 'Usuario o contraseña incorrectos.' });
    }

    const payload = {
      id_usuario: user.id_usuario,
      usuario: user.usuario,
      nombre_usuario: user.nombre_usuario,
      id_rol: user.id_rol,
      nombre_rol: user.rol?.nombre_rol,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '8h',
    });

    return res.json({ success: true, data: { token, user: payload } });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Error al iniciar sesión', error: error.message });
  }
}

// Permite al frontend validar/restaurar la sesión (ej. al recargar la página).
async function me(req, res) {
  return res.json({ success: true, data: req.user });
}

module.exports = { login, me };
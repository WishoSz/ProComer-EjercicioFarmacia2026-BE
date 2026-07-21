const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

const Usuario = sequelize.define('usuarios', {
  id_usuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  usuario: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  nombre_usuario: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  telefono_usuario: {
    type: DataTypes.STRING(20),
  },
  correo_usuario: {
    type: DataTypes.STRING(150),
  },
  dpi_usuario: {
    type: DataTypes.STRING(20),
  },
  estado_usuario: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
  id_rol: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  defaultScope: {
    attributes: { exclude: ['password'] },
  },
  scopes: {
    withPassword: {
      attributes: { include: ['password'] },
    },
  },
  hooks: {
    // La contraseña nunca se guarda en texto plano: se hashea automáticamente
    // antes de crear o actualizar el registro de usuario.
    beforeCreate: async (usuario) => {
      if (usuario.password) {
        usuario.password = await bcrypt.hash(usuario.password, 10);
      }
    },
    beforeUpdate: async (usuario) => {
      if (usuario.changed('password') && usuario.password) {
        usuario.password = await bcrypt.hash(usuario.password, 10);
      }
    },
  },
});

module.exports = Usuario;

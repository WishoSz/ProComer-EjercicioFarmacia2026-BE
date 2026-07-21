const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Proveedor = sequelize.define('proveedor', {
  id_proveedor: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre_proveedor: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  estado_proveedor: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
  telefono_proveedor: {
    type: DataTypes.STRING(20),
  },
  direccion_proveedor: {
    type: DataTypes.STRING(255),
  },
  correo_proveedor: {
    type: DataTypes.STRING(150),
  },
  total_adquirido_proveedor: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0,
  },
  cantidad_adquirido_proveedor: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  id_casa_medica: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = Proveedor;

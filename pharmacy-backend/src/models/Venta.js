const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Venta = sequelize.define('venta', {
  id_venta: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  fecha_venta: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  estado_venta: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
  total_venta: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0,
  },
  id_usuario: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  id_cliente: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = Venta;

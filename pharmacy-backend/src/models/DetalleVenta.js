const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DetalleVenta = sequelize.define('detalle_venta', {
  id_detalle_venta: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  cantidad_detalle_venta: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  subtotal_detalle_venta: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0,
  },
  estado_detalle_venta: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
  id_medicamento: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  id_venta: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = DetalleVenta;

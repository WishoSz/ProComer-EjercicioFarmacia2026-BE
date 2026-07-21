const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Lote = sequelize.define('lote', {
  id_lote: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  fecha_vencimiento: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  fecha_produccion: {
    type: DataTypes.DATEONLY,
  },
  precio_lote: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
  },
  estado_lote: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
  existencia_lote: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  id_medicamento: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = Lote;

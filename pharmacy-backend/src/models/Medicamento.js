const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Medicamento = sequelize.define('medicamento', {
  id_medicamento: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  codigo_barras_medicamento: {
    type: DataTypes.STRING(50),
    unique: true,
  },
  nombre_medicamento: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  cantidad_por_paquete: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
  precio_mayorista: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
  },
  precio_minimo: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
  },
  precio_venta: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
  },
  componente_activo: {
    type: DataTypes.STRING(150),
  },
  estado_medicamento: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
  venta_libre: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
  existencia_total_medicamento: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  id_presentacion: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = Medicamento;

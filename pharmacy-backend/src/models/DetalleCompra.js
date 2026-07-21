const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DetalleCompra = sequelize.define('detalle_compra', {
  id_detalle_compra: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  // NOTA: en el diagrama original no aparecía id_compra dentro de los campos
  // de DetalleCompra, pero la flecha que sale de "Compras" hacia "DetalleCompra"
  // exige esta llave foránea para poder relacionar cada detalle con su compra
  // (una compra tiene muchos detalles). Se agrega aquí para respetar la
  // cardinalidad 1:M indicada en el diagrama.
  id_compra: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  id_proveedor: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  id_medicamento: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  cantidad_compra: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  subtotal_compra: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0,
  },
  estado_compra: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
});

module.exports = DetalleCompra;

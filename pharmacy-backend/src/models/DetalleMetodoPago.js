const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const DetalleMetodoPago = sequelize.define('detalle_metodos_pago', {
  id_detalle_metodos_pago: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  cantidad_detalle_metodos_pago: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
  },
  estado_detalle_metodos_pago: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
  // NOTA: al igual que en DetalleCompra, el diagrama no listaba explícitamente
  // id_venta e id_metodo_pago dentro de los campos de DetalleMetodosPago, pero
  // las flechas Venta -> DetalleMetodosPago y MetodosPago -> DetalleMetodosPago
  // requieren estas llaves foráneas para sostener la relación 1:M.
  id_venta: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  id_metodo_pago: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = DetalleMetodoPago;

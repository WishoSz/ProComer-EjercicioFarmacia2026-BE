const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const MetodoPago = sequelize.define('metodos_pago', {
  id_metodo_pago: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre_metodo_pago: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  cuenta_metodo_pago: {
    type: DataTypes.STRING(100),
  },
  estado_metodo_pago: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
});

module.exports = MetodoPago;

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Descuento = sequelize.define('descuento', {
  id_descuento: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre_descuento: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  tipo_descuento: {
    type: DataTypes.ENUM('porcentaje', 'monto_fijo'),
    allowNull: false,
  },
  valor_descuento: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  // NULL = promoción GLOBAL (aplica a todos los medicamentos activos).
  // Con valor = promoción específica de ese medicamento (tiene prioridad).
  id_medicamento: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  fecha_inicio: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  fecha_fin: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  estado_descuento: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
});

module.exports = Descuento;
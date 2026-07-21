const { DetalleVenta, Venta, Medicamento } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(DetalleVenta, {
  entityLabel: 'Detalle de venta',
  include: [
    { model: Venta, as: 'venta' },
    { model: Medicamento, as: 'medicamento' },
  ],
});

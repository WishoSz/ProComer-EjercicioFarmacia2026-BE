const { DetalleMetodoPago, Venta, MetodoPago } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(DetalleMetodoPago, {
  entityLabel: 'Detalle de método de pago',
  include: [
    { model: Venta, as: 'venta' },
    { model: MetodoPago, as: 'metodoPago' },
  ],
});

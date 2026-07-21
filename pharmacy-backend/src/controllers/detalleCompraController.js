const { DetalleCompra, Compra, Proveedor, Medicamento } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(DetalleCompra, {
  entityLabel: 'Detalle de compra',
  include: [
    { model: Compra, as: 'compra' },
    { model: Proveedor, as: 'proveedor' },
    { model: Medicamento, as: 'medicamento' },
  ],
});

const { Compra, Proveedor } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(Compra, {
  entityLabel: 'Compra',
  include: [{ model: Proveedor, as: 'proveedor' }],
});

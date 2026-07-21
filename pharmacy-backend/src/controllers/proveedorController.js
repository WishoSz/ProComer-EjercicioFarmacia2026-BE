const { Proveedor, CasaMedica } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(Proveedor, {
  entityLabel: 'Proveedor',
  include: [{ model: CasaMedica, as: 'casaMedica' }],
});

const { Descuento, Medicamento } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(Descuento, {
  entityLabel: 'Descuento',
  include: [{ model: Medicamento, as: 'medicamento' }],
});
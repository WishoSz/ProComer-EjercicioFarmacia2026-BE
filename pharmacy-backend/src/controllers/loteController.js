const { Lote, Medicamento } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(Lote, {
  entityLabel: 'Lote',
  include: [{ model: Medicamento, as: 'medicamento' }],
});

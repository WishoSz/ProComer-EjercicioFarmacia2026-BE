const { Medicamento, Presentacion } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(Medicamento, {
  entityLabel: 'Medicamento',
  include: [{ model: Presentacion, as: 'presentacion' }],
});

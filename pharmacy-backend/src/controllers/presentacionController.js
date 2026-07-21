const { Presentacion } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(Presentacion, { entityLabel: 'Presentación' });

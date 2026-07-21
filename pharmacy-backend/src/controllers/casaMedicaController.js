const { CasaMedica } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(CasaMedica, { entityLabel: 'Casa médica' });

const { Cliente } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(Cliente, { entityLabel: 'Cliente' });

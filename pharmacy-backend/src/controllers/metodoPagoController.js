const { MetodoPago } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(MetodoPago, { entityLabel: 'Método de pago' });

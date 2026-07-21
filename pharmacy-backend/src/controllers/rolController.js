const { Rol } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(Rol, { entityLabel: 'Rol' });

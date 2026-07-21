const { Usuario, Rol } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(Usuario, {
  entityLabel: 'Usuario',
  include: [{ model: Rol, as: 'rol' }],
});

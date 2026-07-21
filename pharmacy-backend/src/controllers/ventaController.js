const { Venta, Usuario, Cliente } = require('../models');
const crudFactory = require('./crudFactory');

module.exports = crudFactory(Venta, {
  entityLabel: 'Venta',
  include: [
    { model: Usuario, as: 'usuario' },
    { model: Cliente, as: 'cliente' },
  ],
});

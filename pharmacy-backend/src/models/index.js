const sequelize = require('../config/database');

const Descuento = require('./Descuento');
const CasaMedica = require('./CasaMedica');
const Proveedor = require('./Proveedor');
const Presentacion = require('./Presentacion');
const Medicamento = require('./Medicamento');
const Lote = require('./Lote');
const Compra = require('./Compra');
const DetalleCompra = require('./DetalleCompra');
const Cliente = require('./Cliente');
const Rol = require('./Rol');
const Usuario = require('./Usuario');
const Venta = require('./Venta');
const DetalleVenta = require('./DetalleVenta');
const MetodoPago = require('./MetodoPago');
const DetalleMetodoPago = require('./DetalleMetodoPago');

/* ============================================================
   ASOCIACIONES 1:M (padre hasMany hijo / hijo belongsTo padre)
   Se sigue exactamente la dirección de las flechas del diagrama.
   ============================================================ */

// Casa médica -> Proveedor
CasaMedica.hasMany(Proveedor, { foreignKey: 'id_casa_medica', as: 'proveedores' });
Proveedor.belongsTo(CasaMedica, { foreignKey: 'id_casa_medica', as: 'casaMedica' });

// Proveedor -> Compra
Proveedor.hasMany(Compra, { foreignKey: 'id_proveedor', as: 'compras' });
Compra.belongsTo(Proveedor, { foreignKey: 'id_proveedor', as: 'proveedor' });

// Proveedor -> DetalleCompra
Proveedor.hasMany(DetalleCompra, { foreignKey: 'id_proveedor', as: 'detalleCompras' });
DetalleCompra.belongsTo(Proveedor, { foreignKey: 'id_proveedor', as: 'proveedor' });

// Compra -> DetalleCompra
Compra.hasMany(DetalleCompra, { foreignKey: 'id_compra', as: 'detalles' });
DetalleCompra.belongsTo(Compra, { foreignKey: 'id_compra', as: 'compra' });

// Presentación -> Medicamento
Presentacion.hasMany(Medicamento, { foreignKey: 'id_presentacion', as: 'medicamentos' });
Medicamento.belongsTo(Presentacion, { foreignKey: 'id_presentacion', as: 'presentacion' });

// Medicamento -> Lote
Medicamento.hasMany(Lote, { foreignKey: 'id_medicamento', as: 'lotes' });
Lote.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

// Medicamento -> DetalleCompra
Medicamento.hasMany(DetalleCompra, { foreignKey: 'id_medicamento', as: 'detalleCompras' });
DetalleCompra.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

// Medicamento -> DetalleVenta
Medicamento.hasMany(DetalleVenta, { foreignKey: 'id_medicamento', as: 'detalleVentas' });
DetalleVenta.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

// Rol -> Usuario
Rol.hasMany(Usuario, { foreignKey: 'id_rol', as: 'usuarios' });
Usuario.belongsTo(Rol, { foreignKey: 'id_rol', as: 'rol' });

// Usuario -> Venta
Usuario.hasMany(Venta, { foreignKey: 'id_usuario', as: 'ventas' });
Venta.belongsTo(Usuario, { foreignKey: 'id_usuario', as: 'usuario' });

// Cliente -> Venta
Cliente.hasMany(Venta, { foreignKey: 'id_cliente', as: 'ventas' });
Venta.belongsTo(Cliente, { foreignKey: 'id_cliente', as: 'cliente' });

// Venta -> DetalleVenta
Venta.hasMany(DetalleVenta, { foreignKey: 'id_venta', as: 'detalles' });
DetalleVenta.belongsTo(Venta, { foreignKey: 'id_venta', as: 'venta' });

// Venta -> DetalleMetodosPago
Venta.hasMany(DetalleMetodoPago, { foreignKey: 'id_venta', as: 'detalleMetodosPago' });
DetalleMetodoPago.belongsTo(Venta, { foreignKey: 'id_venta', as: 'venta' });

// MetodosPago -> DetalleMetodosPago
MetodoPago.hasMany(DetalleMetodoPago, { foreignKey: 'id_metodo_pago', as: 'detalles' });
DetalleMetodoPago.belongsTo(MetodoPago, { foreignKey: 'id_metodo_pago', as: 'metodoPago' });

// Medicamento -> Descuento (id_medicamento puede ser NULL = descuento global)
Medicamento.hasMany(Descuento, { foreignKey: 'id_medicamento', as: 'descuentos' });
Descuento.belongsTo(Medicamento, { foreignKey: 'id_medicamento', as: 'medicamento' });

module.exports = {
  sequelize,
  CasaMedica,
  Proveedor,
  Presentacion,
  Medicamento,
  Lote,
  Compra,
  DetalleCompra,
  Cliente,
  Rol,
  Usuario,
  Venta,
  DetalleVenta,
  MetodoPago,
  DetalleMetodoPago,
  Descuento,
};

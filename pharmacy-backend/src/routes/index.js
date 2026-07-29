const { Router } = require('express');
const genericRouter = require('./genericRouter');
const authRoutes = require('./authRoutes');

const casaMedicaController = require('../controllers/casaMedicaController');
const proveedorController = require('../controllers/proveedorController');
const presentacionController = require('../controllers/presentacionController');
const medicamentoController = require('../controllers/medicamentoController');
const loteController = require('../controllers/loteController');
const compraController = require('../controllers/compraController');
const detalleCompraController = require('../controllers/detalleCompraController');
const clienteController = require('../controllers/clienteController');
const rolController = require('../controllers/rolController');
const usuarioController = require('../controllers/usuarioController');
const ventaController = require('../controllers/ventaController');
const detalleVentaController = require('../controllers/detalleVentaController');
const metodoPagoController = require('../controllers/metodoPagoController');
const detalleMetodoPagoController = require('../controllers/detalleMetodoPagoController');

const router = Router();

// Nombres de rol EXACTOS como están sembrados en la tabla `roles` (database.sql).
const ADMIN = 'Administrador';
const VENDEDOR = 'Vendedor';
const BODEGUERO = 'Bodeguero';

// Rutas públicas de autenticación (no requieren token)
router.use('/auth', authRoutes);

// ---- Catálogos (solo Administrador) ----
router.use('/casas-medicas', genericRouter(casaMedicaController, {
  readRoles: [ADMIN], writeRoles: [ADMIN],
}));
router.use('/roles', genericRouter(rolController, {
  readRoles: [ADMIN], writeRoles: [ADMIN],
}));
router.use('/usuarios', genericRouter(usuarioController, {
  readRoles: [ADMIN], writeRoles: [ADMIN],
}));

// Presentaciones: Bodeguero necesita leerlas para crear medicamentos
router.use('/presentaciones', genericRouter(presentacionController, {
  readRoles: [ADMIN, BODEGUERO], writeRoles: [ADMIN],
}));

// Métodos de pago: Vendedor necesita leerlos para registrar el pago de una venta
router.use('/metodos-pago', genericRouter(metodoPagoController, {
  readRoles: [ADMIN, VENDEDOR], writeRoles: [ADMIN],
}));

// ---- Inventario (Administrador + Bodeguero escriben; Vendedor solo lee) ----
router.use('/medicamentos', genericRouter(medicamentoController, {
  readRoles: [ADMIN, BODEGUERO, VENDEDOR], writeRoles: [ADMIN, BODEGUERO],
}));
router.use('/lotes', genericRouter(loteController, {
  readRoles: [ADMIN, BODEGUERO, VENDEDOR], writeRoles: [ADMIN, BODEGUERO],
}));

// ---- Compras (Administrador + Bodeguero) ----
router.use('/proveedores', genericRouter(proveedorController, {
  readRoles: [ADMIN, BODEGUERO], writeRoles: [ADMIN, BODEGUERO],
}));
router.use('/compras', genericRouter(compraController, {
  readRoles: [ADMIN, BODEGUERO], writeRoles: [ADMIN, BODEGUERO],
}));
router.use('/detalle-compras', genericRouter(detalleCompraController, {
  readRoles: [ADMIN, BODEGUERO], writeRoles: [ADMIN, BODEGUERO],
}));

// ---- Clientes y ventas (Administrador + Vendedor) ----
router.use('/clientes', genericRouter(clienteController, {
  readRoles: [ADMIN, VENDEDOR], writeRoles: [ADMIN, VENDEDOR],
}));
router.use('/ventas', genericRouter(ventaController, {
  readRoles: [ADMIN, VENDEDOR], writeRoles: [ADMIN, VENDEDOR],
}));
router.use('/detalle-ventas', genericRouter(detalleVentaController, {
  readRoles: [ADMIN, VENDEDOR], writeRoles: [ADMIN, VENDEDOR],
}));
router.use('/detalle-metodos-pago', genericRouter(detalleMetodoPagoController, {
  readRoles: [ADMIN, VENDEDOR], writeRoles: [ADMIN, VENDEDOR],
}));

module.exports = router;
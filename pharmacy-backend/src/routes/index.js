const { Router } = require('express');
const genericRouter = require('./genericRouter');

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

router.use('/casas-medicas', genericRouter(casaMedicaController));
router.use('/proveedores', genericRouter(proveedorController));
router.use('/presentaciones', genericRouter(presentacionController));
router.use('/medicamentos', genericRouter(medicamentoController));
router.use('/lotes', genericRouter(loteController));
router.use('/compras', genericRouter(compraController));
router.use('/detalle-compras', genericRouter(detalleCompraController));
router.use('/clientes', genericRouter(clienteController));
router.use('/roles', genericRouter(rolController));
router.use('/usuarios', genericRouter(usuarioController));
router.use('/ventas', genericRouter(ventaController));
router.use('/detalle-ventas', genericRouter(detalleVentaController));
router.use('/metodos-pago', genericRouter(metodoPagoController));
router.use('/detalle-metodos-pago', genericRouter(detalleMetodoPagoController));

module.exports = router;

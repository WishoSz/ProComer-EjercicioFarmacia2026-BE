const { Router } = require('express');
const genericRouter = require('./genericRouter');
const authRoutes = require('./authRoutes');
const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');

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
const descuentoController = require('../controllers/descuentoController');

const router = Router();

const ADMIN = 'Administrador';
const VENDEDOR = 'Vendedor';
const BODEGUERO = 'Bodeguero';

router.use('/auth', authRoutes);

router.use('/casas-medicas', genericRouter(casaMedicaController, { readRoles: [ADMIN], writeRoles: [ADMIN] }));
router.use('/roles', genericRouter(rolController, { readRoles: [ADMIN], writeRoles: [ADMIN] }));
router.use('/usuarios', genericRouter(usuarioController, { readRoles: [ADMIN], writeRoles: [ADMIN] }));
router.use('/presentaciones', genericRouter(presentacionController, { readRoles: [ADMIN, BODEGUERO], writeRoles: [ADMIN] }));
router.use('/metodos-pago', genericRouter(metodoPagoController, { readRoles: [ADMIN, VENDEDOR], writeRoles: [ADMIN] }));
router.use('/descuentos', genericRouter(descuentoController, { readRoles: [ADMIN, VENDEDOR], writeRoles: [ADMIN] }));

router.use('/medicamentos', genericRouter(medicamentoController, { readRoles: [ADMIN, BODEGUERO, VENDEDOR], writeRoles: [ADMIN, BODEGUERO] }));
router.use('/lotes', genericRouter(loteController, { readRoles: [ADMIN, BODEGUERO, VENDEDOR], writeRoles: [ADMIN, BODEGUERO] }));

router.use('/proveedores', genericRouter(proveedorController, { readRoles: [ADMIN, BODEGUERO], writeRoles: [ADMIN, BODEGUERO] }));
router.use('/compras', genericRouter(compraController, { readRoles: [ADMIN, BODEGUERO], writeRoles: [ADMIN, BODEGUERO] }));
router.use('/detalle-compras', genericRouter(detalleCompraController, { readRoles: [ADMIN, BODEGUERO], writeRoles: [ADMIN, BODEGUERO] }));

router.use('/clientes', genericRouter(clienteController, { readRoles: [ADMIN, VENDEDOR], writeRoles: [ADMIN, VENDEDOR] }));
router.use('/ventas', (() => {
  const ventaRouter = Router();
  const vRead = [authenticate, authorize(ADMIN, VENDEDOR)];
  const vWrite = [authenticate, authorize(ADMIN, VENDEDOR)];
  ventaRouter.get('/', ...vRead, ventaController.getAll);
  ventaRouter.get('/:id/detalle-completo', ...vRead, ventaController.getDetalleCompleto);
  ventaRouter.get('/:id', ...vRead, ventaController.getOne);
  ventaRouter.post('/', ...vWrite, ventaController.create);
  ventaRouter.put('/:id', ...vWrite, ventaController.update);
  ventaRouter.delete('/:id', ...vWrite, ventaController.remove);
  return ventaRouter;
})());

// Detalle de ventas: router a mano porque necesita la ruta extra
// GET /calcular-precio, que DEBE ir antes de GET /:id.
const detalleVentaRouter = Router();
const dvRead = [authenticate, authorize(ADMIN, VENDEDOR)];
const dvWrite = [authenticate, authorize(ADMIN, VENDEDOR)];
detalleVentaRouter.get('/calcular-precio', ...dvRead, detalleVentaController.calcularPrecio);
detalleVentaRouter.get('/', ...dvRead, detalleVentaController.getAll);
detalleVentaRouter.get('/:id', ...dvRead, detalleVentaController.getOne);
detalleVentaRouter.post('/', ...dvWrite, detalleVentaController.create);
detalleVentaRouter.put('/:id', ...dvWrite, detalleVentaController.update);
detalleVentaRouter.delete('/:id', ...dvWrite, detalleVentaController.remove);
router.use('/detalle-ventas', detalleVentaRouter);

router.use('/detalle-metodos-pago', genericRouter(detalleMetodoPagoController, { readRoles: [ADMIN, VENDEDOR], writeRoles: [ADMIN, VENDEDOR] }));

module.exports = router;
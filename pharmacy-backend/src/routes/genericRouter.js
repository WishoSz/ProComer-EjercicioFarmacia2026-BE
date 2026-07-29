const { Router } = require('express');
const authenticate = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');

/**
 * Crea un router estándar REST para un controlador CRUD, protegido por
 * autenticación y, opcionalmente, por rol.
 *
 * Si no se pasan readRoles/writeRoles, solo se exige estar autenticado
 * (cualquier rol), sin restricción adicional.
 */
function genericRouter(controller, { readRoles = null, writeRoles = null } = {}) {
  const router = Router();

  const readGuard = readRoles ? [authenticate, authorize(...readRoles)] : [authenticate];
  const writeGuard = writeRoles ? [authenticate, authorize(...writeRoles)] : [authenticate];

  router.get('/', ...readGuard, controller.getAll);
  router.get('/:id', ...readGuard, controller.getOne);
  router.post('/', ...writeGuard, controller.create);
  router.put('/:id', ...writeGuard, controller.update);
  router.delete('/:id', ...writeGuard, controller.remove);

  return router;
}

module.exports = genericRouter;
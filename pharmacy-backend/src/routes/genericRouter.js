const { Router } = require('express');

/**
 * Crea un router estándar REST para un controlador CRUD:
 *   GET    /            -> getAll
 *   GET    /:id         -> getOne
 *   POST   /            -> create
 *   PUT    /:id         -> update
 *   DELETE /:id         -> remove
 */
function genericRouter(controller) {
  const router = Router();
  router.get('/', controller.getAll);
  router.get('/:id', controller.getOne);
  router.post('/', controller.create);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}

module.exports = genericRouter;

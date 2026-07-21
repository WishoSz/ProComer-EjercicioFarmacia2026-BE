/**
 * Fábrica de controladores CRUD.
 * Cada controlador específico (uno por entidad) usa esta fábrica para no
 * repetir la misma lógica de getAll / getOne / create / update / remove,
 * y puede pasar un arreglo `include` de Sequelize para traer datos
 * relacionados (ej. traer el nombre del proveedor dentro de una compra).
 */
function crudFactory(Model, { include = [], entityLabel = 'Registro' } = {}) {
  return {
    async getAll(req, res) {
      try {
        const rows = await Model.findAll({ include, order: [[Model.primaryKeyAttribute, 'ASC']] });
        return res.json({ success: true, data: rows });
      } catch (error) {
        return res.status(500).json({ success: false, message: `Error al listar ${entityLabel}`, error: error.message });
      }
    },

    async getOne(req, res) {
      try {
        const row = await Model.findByPk(req.params.id, { include });
        if (!row) {
          return res.status(404).json({ success: false, message: `${entityLabel} no encontrado` });
        }
        return res.json({ success: true, data: row });
      } catch (error) {
        return res.status(500).json({ success: false, message: `Error al obtener ${entityLabel}`, error: error.message });
      }
    },

    async create(req, res) {
      try {
        const row = await Model.create(req.body);
        return res.status(201).json({ success: true, data: row });
      } catch (error) {
        return res.status(400).json({ success: false, message: `Error al crear ${entityLabel}`, error: error.message });
      }
    },

    async update(req, res) {
      try {
        const row = await Model.findByPk(req.params.id);
        if (!row) {
          return res.status(404).json({ success: false, message: `${entityLabel} no encontrado` });
        }
        await row.update(req.body);
        return res.json({ success: true, data: row });
      } catch (error) {
        return res.status(400).json({ success: false, message: `Error al actualizar ${entityLabel}`, error: error.message });
      }
    },

    async remove(req, res) {
      try {
        const row = await Model.findByPk(req.params.id);
        if (!row) {
          return res.status(404).json({ success: false, message: `${entityLabel} no encontrado` });
        }
        await row.destroy();
        return res.json({ success: true, message: `${entityLabel} eliminado correctamente` });
      } catch (error) {
        return res.status(400).json({ success: false, message: `Error al eliminar ${entityLabel}`, error: error.message });
      }
    },
  };
}

module.exports = crudFactory;

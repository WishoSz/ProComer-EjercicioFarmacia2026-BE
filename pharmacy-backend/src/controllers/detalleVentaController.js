const { DetalleVenta, Venta, Medicamento } = require('../models');
const crudFactory = require('./crudFactory');
const { calcularDetalleVenta } = require('../services/pricingService');
const { recalcularTotalVenta } = require('../services/ventaTotalsService');

const base = crudFactory(DetalleVenta, {
  entityLabel: 'Detalle de venta',
  include: [
    { model: Venta, as: 'venta' },
    { model: Medicamento, as: 'medicamento' },
  ],
});

/**
 * GET /api/detalle-ventas/calcular-precio?id_medicamento=&cantidad=
 * Endpoint auxiliar que el frontend usa para mostrar precio/descuento/subtotal
 * EN VIVO mientras el usuario arma el detalle de venta, antes de guardar.
 */
async function calcularPrecio(req, res) {
  try {
    const { id_medicamento, cantidad } = req.query;
    if (!id_medicamento || !cantidad) {
      return res.status(400).json({ success: false, message: 'id_medicamento y cantidad son requeridos.' });
    }

    const medicamento = await Medicamento.findByPk(id_medicamento);
    if (!medicamento) {
      return res.status(404).json({ success: false, message: 'Medicamento no encontrado.' });
    }

    const resultado = await calcularDetalleVenta(medicamento, Number(cantidad));
    return res.json({ success: true, data: resultado });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Error al calcular el precio', error: error.message });
  }
}

// El subtotal SIEMPRE se calcula en el servidor. Cualquier subtotal que
// envíe el cliente se ignora, para que no se pueda manipular desde el frontend.
async function create(req, res) {
  try {
    const medicamento = await Medicamento.findByPk(req.body.id_medicamento);
    if (!medicamento) {
      return res.status(404).json({ success: false, message: 'Medicamento no encontrado.' });
    }

    const { subtotal_detalle_venta, precio_unitario_final } = await calcularDetalleVenta(
      medicamento,
      req.body.cantidad_detalle_venta
    );

    const row = await DetalleVenta.create({ ...req.body, subtotal_detalle_venta });
    await recalcularTotalVenta(row.id_venta);

    return res.status(201).json({ success: true, data: row, meta: { precio_unitario_final } });
  } catch (error) {
    return res.status(400).json({ success: false, message: 'Error al crear el detalle de venta', error: error.message });
  }
}

async function update(req, res) {
  try {
    const row = await DetalleVenta.findByPk(req.params.id);
    if (!row) {
      return res.status(404).json({ success: false, message: 'Detalle de venta no encontrado.' });
    }

    const id_medicamento = req.body.id_medicamento || row.id_medicamento;
    const cantidad = req.body.cantidad_detalle_venta ?? row.cantidad_detalle_venta;

    const medicamento = await Medicamento.findByPk(id_medicamento);
    if (!medicamento) {
      return res.status(404).json({ success: false, message: 'Medicamento no encontrado.' });
    }

    const { subtotal_detalle_venta } = await calcularDetalleVenta(medicamento, cantidad);

    const id_venta_anterior = row.id_venta;
    await row.update({ ...req.body, subtotal_detalle_venta });

    // Si el detalle se movió a otra venta, se recalculan AMBAS ventas.
    await recalcularTotalVenta(row.id_venta);
    if (id_venta_anterior !== row.id_venta) {
      await recalcularTotalVenta(id_venta_anterior);
    }

    return res.json({ success: true, data: row });
  } catch (error) {
    return res.status(400).json({ success: false, message: 'Error al actualizar el detalle de venta', error: error.message });
  }
}

async function remove(req, res) {
  try {
    const row = await DetalleVenta.findByPk(req.params.id);
    if (!row) {
      return res.status(404).json({ success: false, message: 'Detalle de venta no encontrado.' });
    }

    const id_venta = row.id_venta;
    await row.destroy();
    await recalcularTotalVenta(id_venta);

    return res.json({ success: true, message: 'Detalle de venta eliminado correctamente' });
  } catch (error) {
    return res.status(400).json({ success: false, message: 'Error al eliminar el detalle de venta', error: error.message });
  }
}

module.exports = { ...base, create, update, remove, calcularPrecio };
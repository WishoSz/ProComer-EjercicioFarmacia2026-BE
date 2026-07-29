const { Venta, Usuario, Cliente, DetalleVenta, Medicamento, DetalleMetodoPago, MetodoPago } = require('../models');
const crudFactory = require('./crudFactory');

const base = crudFactory(Venta, {
  entityLabel: 'Venta',
  include: [
    { model: Usuario, as: 'usuario' },
    { model: Cliente, as: 'cliente' },
  ],
});

// GET /api/ventas/:id/detalle-completo
// Trae la venta con TODOS sus detalles de producto y TODOS sus métodos de
// pago en una sola llamada, para la pantalla de "ver venta completa".
async function getDetalleCompleto(req, res) {
  try {
    const venta = await Venta.findByPk(req.params.id, {
      include: [
        { model: Usuario, as: 'usuario' },
        { model: Cliente, as: 'cliente' },
        { model: DetalleVenta, as: 'detalles', include: [{ model: Medicamento, as: 'medicamento' }] },
        { model: DetalleMetodoPago, as: 'detalleMetodosPago', include: [{ model: MetodoPago, as: 'metodoPago' }] },
      ],
    });
    if (!venta) {
      return res.status(404).json({ success: false, message: 'Venta no encontrada' });
    }
    return res.json({ success: true, data: venta });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Error al obtener el detalle de la venta', error: error.message });
  }
}

module.exports = { ...base, getDetalleCompleto };
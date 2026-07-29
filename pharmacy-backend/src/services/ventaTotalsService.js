const { DetalleVenta, Venta } = require('../models');

/**
 * Recalcula total_venta como la suma de los subtotales de todos los
 * detalles ACTIVOS de esa venta. Se llama automáticamente cada vez que se
 * crea, edita o elimina un DetalleVenta asociado a la venta.
 */
async function recalcularTotalVenta(id_venta) {
  const detalles = await DetalleVenta.findAll({
    where: { id_venta, estado_detalle_venta: true },
  });

  const total = detalles.reduce((sum, d) => sum + Number(d.subtotal_detalle_venta), 0);
  const totalRedondeado = Number(total.toFixed(2));

  await Venta.update({ total_venta: totalRedondeado }, { where: { id_venta } });
  return totalRedondeado;
}

module.exports = { recalcularTotalVenta };
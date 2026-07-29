const { Op } = require('sequelize');
const { Descuento } = require('../models');

/**
 * Busca el descuento activo aplicable a un medicamento en la fecha dada.
 * Prioridad: descuento específico del medicamento > descuento global.
 * Si hay varios aplicables en el mismo nivel, se usa el de mayor valor.
 */
async function obtenerDescuentoAplicable(id_medicamento, fecha = new Date()) {
  const hoy = fecha.toISOString().slice(0, 10);

  const filtroFecha = {
    estado_descuento: true,
    fecha_inicio: { [Op.lte]: hoy },
    fecha_fin: { [Op.gte]: hoy },
  };

  const especifico = await Descuento.findOne({
    where: { ...filtroFecha, id_medicamento },
    order: [['valor_descuento', 'DESC']],
  });
  if (especifico) return especifico;

  const global = await Descuento.findOne({
    where: { ...filtroFecha, id_medicamento: null },
    order: [['valor_descuento', 'DESC']],
  });
  return global || null;
}

/**
 * Aplica el descuento al precio de venta, sin nunca bajar del precio_minimo
 * configurado para el medicamento.
 */
function calcularPrecioUnitario(medicamento, descuento) {
  const precioVenta = Number(medicamento.precio_venta);
  const precioMinimo = Number(medicamento.precio_minimo);

  if (!descuento) {
    return { precioUnitario: precioVenta, descuentoAplicado: null };
  }

  const descuentoMonto = descuento.tipo_descuento === 'porcentaje'
    ? precioVenta * (Number(descuento.valor_descuento) / 100)
    : Number(descuento.valor_descuento);

  let precioFinal = precioVenta - descuentoMonto;
  if (precioFinal < precioMinimo) {
    precioFinal = precioMinimo; // nunca vender por debajo del precio mínimo
  }
  precioFinal = Number(precioFinal.toFixed(2));

  return {
    precioUnitario: precioFinal,
    descuentoAplicado: {
      id_descuento: descuento.id_descuento,
      nombre_descuento: descuento.nombre_descuento,
      tipo_descuento: descuento.tipo_descuento,
      valor_descuento: Number(descuento.valor_descuento),
    },
  };
}

/**
 * Calcula toda la info de precio/descuento/subtotal para un detalle de venta.
 */
async function calcularDetalleVenta(medicamento, cantidad) {
  const descuento = await obtenerDescuentoAplicable(medicamento.id_medicamento);
  const { precioUnitario, descuentoAplicado } = calcularPrecioUnitario(medicamento, descuento);
  const subtotal = Number((precioUnitario * Number(cantidad)).toFixed(2));

  return {
    precio_venta: Number(medicamento.precio_venta),
    precio_minimo: Number(medicamento.precio_minimo),
    precio_unitario_final: precioUnitario,
    descuento_aplicado: descuentoAplicado,
    subtotal_detalle_venta: subtotal,
  };
}

module.exports = { obtenerDescuentoAplicable, calcularPrecioUnitario, calcularDetalleVenta };
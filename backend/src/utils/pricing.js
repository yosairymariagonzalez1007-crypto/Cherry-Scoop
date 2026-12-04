const SIZE = [120, 160, 210];
const PRES = [0, 20];

//calcular el precio del producto personalizado
exports.customPrice = (o) =>
  SIZE[o.size] +
  PRES[o.pres] +
  o.extra * 60 +
  (o.toppings || []).length * 30 +
  (o.sauces || []).length * 25;

//validar las opciones seleccionadas
exports.valid = (o) =>
  SIZE[o?.size] !== undefined &&
  PRES[o?.pres] !== undefined &&
  [0, 1, 2].includes(o?.extra);

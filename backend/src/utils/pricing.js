// Misma tabla que el personalizador del frontend. El servidor siempre recalcula el precio.
const SIZE = [120, 160, 210], PRES = [0, 20];
exports.customPrice = (o) =>
  SIZE[o.size] + PRES[o.pres] + o.extra * 60 + (o.toppings || []).length * 30 + (o.sauces || []).length * 25;
exports.valid = (o) => SIZE[o?.size] !== undefined && PRES[o?.pres] !== undefined && [0, 1, 2].includes(o?.extra);

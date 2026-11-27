export const money = (n) => 'RD$ ' + Number(n).toLocaleString('es-DO');
export const unit = (p) => +(p.price * (1 - (p.discount || 0) / 100)).toFixed(2);
// Misma tabla de precios que backend/src/utils/pricing.js
export const SIZE = [['Pequeño', 120], ['Mediano', 160], ['Grande', 210]];
export const PRES = [['Cono', 0], ['Vaso', 20]];

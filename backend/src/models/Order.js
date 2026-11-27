const { Schema, model } = require('mongoose');
const STATUS = ['Pendiente', 'Confirmado', 'En preparación', 'Listo para recoger', 'En camino', 'Entregado', 'Cancelado'];
const order = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ product: { type: Schema.Types.ObjectId, ref: 'Product' }, name: String, desc: String, price: Number, qty: Number, _id: false }],
  subtotal: Number, total: Number,
  delivery: { mode: { type: String, enum: ['Recoger en tienda', 'Entrega a domicilio'] }, name: String, phone: String, address: String },
  status: { type: String, enum: STATUS, default: 'Pendiente' },
}, { timestamps: true });
module.exports = model('Order', order);
module.exports.STATUS = STATUS;

const Order = require('../models/Order'), Product = require('../models/Product'), w = require('../utils/wrap'), err = require('../utils/httpError');
const { customPrice, valid } = require('../utils/pricing');
exports.create = w(async (q, r) => {
  const { items, delivery } = q.body;
  if (!Array.isArray(items) || !items.length) throw err(400, 'El carrito está vacío');
  if (!delivery?.name || !delivery?.phone) throw err(400, 'Falta el nombre o el teléfono');
  if (delivery.mode === 'Entrega a domicilio' && !delivery.address) throw err(400, 'Escribe la dirección de entrega');
  const out = [];
  for (const i of items) {
    const qty = Math.max(1, Math.min(50, Math.floor(i.qty) || 1));
    if (i.custom) {
      if (!valid(i.custom)) throw err(400, 'Personalización inválida');
      out.push({ name: 'Helado personalizado', desc: String(i.desc || '').slice(0, 300), price: customPrice(i.custom), qty });
    } else {
      const p = await Product.findById(i.product);
      if (!p || !p.available) throw err(400, `${i.name || 'Un producto'} ya no está disponible`);
      const extra = p.sizes.find((s) => s.name === i.size)?.extra || 0;
      out.push({ product: p._id, name: p.name, desc: i.size || '', price: +(p.price * (1 - p.discount / 100) + extra).toFixed(2), qty });
    }
  }
  const subtotal = out.reduce((a, x) => a + x.price * x.qty, 0);
  r.status(201).json(await Order.create({ user: q.user._id, items: out, subtotal, total: subtotal, delivery }));
});
exports.mine = w(async (q, r) => r.json(await Order.find({ user: q.user._id }).sort('-createdAt')));
exports.all = w(async (q, r) => r.json(await Order.find().populate('user', 'name email').sort('-createdAt')));
exports.setStatus = w(async (q, r) => {
  if (!Order.STATUS.includes(q.body.status)) throw err(400, 'Estado inválido');
  const o = await Order.findByIdAndUpdate(q.params.id, { status: q.body.status }, { new: true });
  if (!o) throw err(404, 'Pedido no encontrado'); r.json(o);
});

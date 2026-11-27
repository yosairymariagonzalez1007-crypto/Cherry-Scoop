const r = require('express').Router(), Product = require('../models/Product'), { protect, admin } = require('../middlewares/auth');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const c = require('../controllers/crud')(Product, { pop: 'category', filter: (q) => {
  const f = {};
  if (q.query.category) f.category = q.query.category;
  if (q.query.q) f.name = new RegExp(esc(String(q.query.q)), 'i');
  if (q.query.promo) f.discount = { $gt: 0 };
  return f;
} });
r.get('/', c.list); r.get('/:id', c.get);
r.post('/', protect, admin, c.create); r.put('/:id', protect, admin, c.update); r.delete('/:id', protect, admin, c.remove);
module.exports = r;

const w = require('../utils/wrap'), err = require('../utils/httpError');
// CRUD genérico para Mongoose. filter(q) arma el filtro del listado.
module.exports = (M, { pop = '', filter = () => ({}), sort = '-createdAt' } = {}) => ({
  list: w(async (q, r) => r.json(await M.find(filter(q)).populate(pop).sort(sort))),
  get: w(async (q, r) => { const d = await M.findById(q.params.id).populate(pop); if (!d) throw err(404, 'No encontrado'); r.json(d); }),
  create: w(async (q, r) => r.status(201).json(await M.create(q.body))),
  update: w(async (q, r) => { const d = await M.findByIdAndUpdate(q.params.id, q.body, { new: true, runValidators: true }); if (!d) throw err(404, 'No encontrado'); r.json(d); }),
  remove: w(async (q, r) => { const d = await M.findByIdAndDelete(q.params.id); if (!d) throw err(404, 'No encontrado'); r.json({ ok: true }); }),
});

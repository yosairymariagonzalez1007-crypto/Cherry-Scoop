const w = require('../utils/wrap');
const err = require('../utils/httpError');

//crud generico para mongoose
module.exports = (M, {
  pop = '',
  filter = () => ({}),
  sort = '-createdAt'
} = {}) => ({

  //listar los registros
  list: w(async (q, r) =>
    r.json(await M.find(filter(q)).populate(pop).sort(sort))
  ),

  //buscar un registro por su id
  get: w(async (q, r) => {
    const d = await M.findById(q.params.id).populate(pop);

    if (!d) throw err(404, 'No encontrado');

    r.json(d);
  }),

  //crear un nuevo registro
  create: w(async (q, r) =>
    r.status(201).json(await M.create(q.body))
  ),

  //actualizar un registro
  update: w(async (q, r) => {
    const d = await M.findByIdAndUpdate(
      q.params.id,
      q.body,
      { new: true, runValidators: true }
    );

    if (!d) throw err(404, 'No encontrado');

    r.json(d);
  }),

  //eliminar un registro
  remove: w(async (q, r) => {
    const d = await M.findByIdAndDelete(q.params.id);

    if (!d) throw err(404, 'No encontrado');

    r.json({ ok: true });
  })

});

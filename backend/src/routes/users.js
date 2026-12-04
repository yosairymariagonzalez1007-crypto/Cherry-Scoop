const r = require('express').Router();
const User = require('../models/User');
const w = require('../utils/wrap');
const { protect, admin } = require('../middlewares/auth');

//proteger las rutas para que solo accedan los administradores
r.use(protect, admin);

//listar todos los usuarios
r.get(
  '/',
  w(async (q, r2) =>
    r2.json(await User.find().sort('-registeredAt'))
  )
);

//cambiar el rol de un usuario
r.patch(
  '/:id/role',
  w(async (q, r2) =>
    r2.json(
      await User.findByIdAndUpdate(
        q.params.id,
        {
          role: q.body.role === 'admin' ? 'admin' : 'user'
        },
        { new: true }
      )
    )
  )
);

module.exports = r;

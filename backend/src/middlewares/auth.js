const jwt = require('jsonwebtoken');
const User = require('../models/User');
const err = require('../utils/httpError');
const w = require('../utils/wrap');

//verificar si el usuario ha iniciado sesion
exports.protect = w(async (q, r, n) => {

  //obtener el token enviado en la solicitud
  const t = (q.headers.authorization || '').replace('Bearer ', '');
  if (!t) {
    throw err(401, 'Inicia sesión para continuar');
  }

  //verificar que el token sea valido
  let d;
  
  try {
    d = jwt.verify(t, process.env.JWT_SECRET);
  } catch {
    throw err(401, 'Tu sesión venció. Inicia sesión de nuevo');
  }

  //buscar el usuario que inicio sesion
  q.user = await User.findById(d.id);

  if (!q.user) {
    throw err(401, 'Usuario no encontrado');
  }

  n();
});

//verificar si el usuario es administrador
exports.admin = (q, r, n) => (
  q.user?.role === 'admin'
    ? n()
    : n(err(403, 'Solo para administradores'))
);

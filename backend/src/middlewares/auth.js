const jwt = require('jsonwebtoken'), User = require('../models/User'), err = require('../utils/httpError'), w = require('../utils/wrap');
exports.protect = w(async (q, r, n) => {
  const t = (q.headers.authorization || '').replace('Bearer ', '');
  if (!t) throw err(401, 'Inicia sesión para continuar');
  let d; try { d = jwt.verify(t, process.env.JWT_SECRET); } catch { throw err(401, 'Tu sesión venció. Inicia sesión de nuevo'); }
  q.user = await User.findById(d.id);
  if (!q.user) throw err(401, 'Usuario no encontrado');
  n();
});
exports.admin = (q, r, n) => (q.user?.role === 'admin' ? n() : n(err(403, 'Solo para administradores')));

const bcrypt = require('bcryptjs'), jwt = require('jsonwebtoken'), User = require('../models/User'), w = require('../utils/wrap'), err = require('../utils/httpError');
const out = (u) => ({ token: jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' }), user: { id: u._id, name: u.name, email: u.email, role: u.role } });
exports.register = w(async (q, r) => {
  const { name, email, password } = q.body;
  if (!name || !email || !password) throw err(400, 'Completa nombre, correo y contraseña');
  if (password.length < 8) throw err(400, 'La contraseña debe tener al menos 8 caracteres');
  if (await User.findOne({ email })) throw err(409, 'Ese correo ya tiene una cuenta');
  r.status(201).json(out(await User.create({ name, email, password: await bcrypt.hash(password, 10) })));
});
exports.login = w(async (q, r) => {
  const u = await User.findOne({ email: (q.body.email || '').toLowerCase() }).select('+password');
  if (!u || !(await bcrypt.compare(q.body.password || '', u.password))) throw err(401, 'Correo o contraseña incorrectos');
  r.json(out(u));
});
exports.me = (q, r) => r.json({ id: q.user._id, name: q.user.name, email: q.user.email, role: q.user.role });

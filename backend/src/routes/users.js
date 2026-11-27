const r = require('express').Router(), User = require('../models/User'), w = require('../utils/wrap'), { protect, admin } = require('../middlewares/auth');
r.use(protect, admin);
r.get('/', w(async (q, r2) => r2.json(await User.find().sort('-registeredAt'))));
r.patch('/:id/role', w(async (q, r2) => r2.json(await User.findByIdAndUpdate(q.params.id, { role: q.body.role === 'admin' ? 'admin' : 'user' }, { new: true }))));
module.exports = r;

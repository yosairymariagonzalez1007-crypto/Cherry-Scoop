const r = require('express').Router(), c = require('../controllers/crud')(require('../models/Category'), { sort: 'name' }), { protect, admin } = require('../middlewares/auth');
r.get('/', c.list); r.get('/:id', c.get);
r.post('/', protect, admin, c.create); r.put('/:id', protect, admin, c.update); r.delete('/:id', protect, admin, c.remove);
module.exports = r;

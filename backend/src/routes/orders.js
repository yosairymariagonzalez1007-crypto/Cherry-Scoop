const r = require('express').Router(), c = require('../controllers/orders'), { protect, admin } = require('../middlewares/auth');
r.post('/', protect, c.create); r.get('/mine', protect, c.mine);
r.get('/', protect, admin, c.all); r.patch('/:id/status', protect, admin, c.setStatus);
module.exports = r;

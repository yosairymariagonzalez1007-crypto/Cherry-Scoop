const r = require('express').Router(), c = require('../controllers/auth'), { protect } = require('../middlewares/auth');
r.post('/register', c.register); r.post('/login', c.login); r.get('/me', protect, c.me);
module.exports = r;

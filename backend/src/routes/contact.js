const r = require('express').Router(), Message = require('../models/Message'), w = require('../utils/wrap'), err = require('../utils/httpError');
r.post('/', w(async (q, r2) => { if (!q.body.text?.trim()) throw err(400, 'Escribe tu mensaje'); await Message.create(q.body); r2.status(201).json({ ok: true }); }));
module.exports = r;

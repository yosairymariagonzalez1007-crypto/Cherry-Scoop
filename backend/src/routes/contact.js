const r = require('express').Router();
const Message = require('../models/Message');
const w = require('../utils/wrap');
const err = require('../utils/httpError');

//ruta para recibir mensajes de contacto
r.post(
  '/',
  w(async (q, r2) => {

    //verificar que el mensaje no este vacio
    if (!q.body.text?.trim()) {
      throw err(400, 'Escribe tu mensaje');
    }

    //guardar el mensaje en la base de datos
    await Message.create(q.body);

    r2.status(201).json({ ok: true });
  })
);

module.exports = r;

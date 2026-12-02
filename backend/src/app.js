const express = require('express'), cors = require('cors'), app = express();
app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json());
app.get('/api/health', (q, r) => r.json({ ok: true }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/users'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api', (q, r) => r.status(404).json({ message: 'Ruta no encontrada' }));

app.use((e, q, r, _next) => {

  if (e.name === 'ValidationError' || e.name === 'CastError') return r.status(400).json({ message: e.message });
  if (e.code === 11000) return r.status(409).json({ message: 'Ya existe un registro con esos datos' });
  if (!e.status) console.error(e);
  r.status(e.status || 500).json({ message: e.status ? e.message : 'Error del servidor' });
});

module.exports = app;

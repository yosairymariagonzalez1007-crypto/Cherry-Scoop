
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

const allowedOrigins = [
  process.env.CLIENT_URL,
  ...(process.env.NODE_ENV !== 'production'
    ? ['http://localhost:5173']
    : [])
].filter(Boolean);

// Configuración CORS
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    callback(new Error('Origen no permitido por CORS'));
  }
}));

app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Cherry Scoop API funcionando 🍒',
    status: 'OK'
  });
});

// Healthcheck
app.get('/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;

  return res.status(connected ? 200 : 503).json({
    ok: connected,
    database: connected ? 'connected' : 'disconnected'
  });
});

// Compatibilidad con ruta anterior
app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;

  return res.status(connected ? 200 : 503).json({
    ok: connected,
    database: connected ? 'connected' : 'disconnected'
  });
});

// Rutas de la API
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/users'));
app.use('/api/contact', require('./routes/contact'));

// Ruta no encontrada
app.use((req, res) => {
  return res.status(404).json({
    message: 'Ruta no encontrada'
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error('Error en Cherry Scoop API:', err);

  if (res.headersSent) {
    return next(err);
  }

  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({
      message: err.message
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      message: 'Ya existe un registro con esos datos'
    });
  }

  if (err.message === 'Origen no permitido por CORS') {
    return res.status(403).json({
      message: err.message
    });
  }

  return res.status(err.status || 500).json({
    message: err.status ? err.message : 'Error del servidor'
  });
});

module.exports = app;

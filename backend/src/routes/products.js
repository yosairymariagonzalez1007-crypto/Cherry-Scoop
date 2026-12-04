const express = require('express');
const Product = require('../models/Product');
const { protect, admin } = require('../middlewares/auth');
const createCrud = require('../controllers/crud');
const router = express.Router();

// Evitar que los caracteres especiales alteren la búsqueda
const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Configurar las operaciones CRUD de productos
const productController = createCrud(Product, {
  pop: 'category',

  filter: (req) => {
    const filters = {};

    // Filtrar por categoría
    if (req.query.category) {
      filters.category = req.query.category;
    }

    // Buscar productos por nombre
    if (req.query.q) {
      filters.name = new RegExp(
        escapeRegex(String(req.query.q)),
        'i'
      );
    }

    // Mostrar productos en promoción
    if (req.query.promo) {
      filters.discount = { $gt: 0 };
    }

    return filters;
  },
});

router.get('/', productController.list);
router.get('/:id', productController.get);

// Rutas protegidas: solo administradores
router.post('/', protect, admin, productController.create);
router.put('/:id', protect, admin, productController.update);
router.delete('/:id', protect, admin, productController.remove);

module.exports = router;

const express = require('express');
const Category = require('../models/Category');
const { protect, admin } = require('../middlewares/auth');
const createCrud = require('../controllers/crud');
const router = express.Router();

// Configurar las operaciones CRUD de categorías
const categoryController = createCrud(Category, {
  sort: 'name',
});

router.get('/', categoryController.list);
router.get('/:id', categoryController.get);

// Rutas protegidas: solo administradores
router.post('/', protect, admin, categoryController.create);
router.put('/:id', protect, admin, categoryController.update);
router.delete('/:id', protect, admin, categoryController.remove);

module.exports = router;

const express = require('express');
const orderController = require('../controllers/orders');
const { protect, admin } = require('../middlewares/auth');
const router = express.Router();

// Rutas para los usuarios autenticados
router.post('/', protect, orderController.create);
router.get('/mine', protect, orderController.mine);

// Rutas exclusivas para administradores
router.get('/', protect, admin, orderController.all);
router.patch(
  '/:id/status',
  protect,
  admin,
  orderController.setStatus
);

module.exports = router;

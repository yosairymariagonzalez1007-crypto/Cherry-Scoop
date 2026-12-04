const Order = require('../models/Order');
const Product = require('../models/Product');
const wrap = require('../utils/wrap');
const httpError = require('../utils/httpError');
const { customPrice, valid } = require('../utils/pricing');

// Crear un pedido
exports.create = wrap(async (req, res) => {
  const { items, delivery } = req.body;

  // Validar los productos del carrito
  if (!Array.isArray(items) || !items.length) {
    throw httpError(400, 'El carrito está vacío');
  }

  // Validar los datos de entrega
  if (!delivery?.name || !delivery?.phone) {
    throw httpError(400, 'Falta el nombre o el teléfono');
  }

  if (
    delivery.mode === 'Entrega a domicilio' &&
    !delivery.address
  ) {
    throw httpError(400, 'Escribe la dirección de entrega');
  }

  const orderItems = [];

  // Procesar cada producto del pedido
  for (const item of items) {
    const qty = Math.max(
      1,
      Math.min(50, Math.floor(item.qty) || 1)
    );

    // Procesar helados personalizados
    if (item.custom) {
      if (!valid(item.custom)) {
        throw httpError(400, 'Personalización inválida');
      }

      orderItems.push({
        name: 'Helado personalizado',
        desc: String(item.desc || '').slice(0, 300),
        price: customPrice(item.custom),
        qty,
      });

      continue;
    }

    // Buscar y verificar el producto
    const product = await Product.findById(item.product);

    if (!product || !product.available) {
      throw httpError(
        400,
        `${item.name || 'Un producto'} ya no está disponible`
      );
    }

    // Calcular el precio según el tamaño seleccionado
    const extra =
      product.sizes.find((size) => size.name === item.size)?.extra || 0;
    const price = +(
      product.price * (1 - product.discount / 100) + extra
    ).toFixed(2);

    orderItems.push({
      product: product._id,
      name: product.name,
      desc: item.size || '',
      price,
      qty,
    });
  }

  // Calcular el total del pedido
  const subtotal = orderItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  // Guardar el pedido en la base de datos
  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    subtotal,
    total: subtotal,
    delivery,
  });

  res.status(201).json(order);
});

// Obtener los pedidos del usuario autenticado
exports.mine = wrap(async (req, res) => {
  const orders = await Order.find({
    user: req.user._id,
  }).sort('-createdAt');

  res.json(orders);
});

// Obtener todos los pedidos (administrador)
exports.all = wrap(async (req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email')
    .sort('-createdAt');

  res.json(orders);
});

// Actualizar el estado de un pedido
exports.setStatus = wrap(async (req, res) => {
  if (!Order.STATUS.includes(req.body.status)) {
    throw httpError(400, 'Estado inválido');
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  if (!order) {
    throw httpError(404, 'Pedido no encontrado');
  }

  res.json(order);
});

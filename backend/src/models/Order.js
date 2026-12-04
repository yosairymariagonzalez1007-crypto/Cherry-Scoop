
const { Schema, model } = require('mongoose');

// Estados disponibles para los pedidos
const STATUS = [
    'Pendiente',
    'Confirmado',
    'En preparación',
    'Listo para recoger',
    'En camino',
    'Entregado',
    'Cancelado',
];

// Estructura de los pedidos
const orderSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    items: [
      {
        product: {
          type: Schema.Types.ObjectId,
          ref: 'Product',
        },
        name: String,
        desc: String,
        price: Number,
        qty: Number,
        _id: false,
      },
    ],

    subtotal: Number,
    total: Number,

    delivery: {
      mode: {
        type: String,
        enum: ['Recoger en tienda', 'Entrega a domicilio'],
      },
      name: String,
      phone: String,
      address: String,
    },

    status: {
      type: String,
      enum: STATUS,
      default: 'Pendiente',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = model('Order', orderSchema);

// Exportar los estados disponibles
module.exports.STATUS = STATUS;

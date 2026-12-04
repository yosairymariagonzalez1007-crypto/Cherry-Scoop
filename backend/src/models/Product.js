const { Schema, model } = require('mongoose');

//modelo para guardar los productos de la tienda
const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true
    },

    description: {
      type: String,
      default: ''
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 90
    },

    image: String,

    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true
    },

    ingredients: [String],

    allergens: [String],

    //tamaños disponibles y precio adicional
    sizes: {
      type: [
        {
          name: String,
          extra: Number,
          _id: false
        }
      ],
      default: [
        { name: 'Pequeño', extra: 0 },
        { name: 'Mediano', extra: 40 },
        { name: 'Grande', extra: 90 }
      ]
    },

    available: {
      type: Boolean,
      default: true
    },

    popular: {
      type: Boolean,
      default: false
    },

    isNew: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true,
    suppressReservedKeysWarning: true
  }
);

module.exports = model('Product', productSchema);

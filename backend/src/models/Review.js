const { Schema, model } = require('mongoose');
module.exports = model('Review', new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  rating: { type: Number, min: 1, max: 5, required: true }, comment: String,
}, { timestamps: true }));

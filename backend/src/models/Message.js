const { Schema, model } = require('mongoose');
module.exports = model('Message', new Schema({ name: String, email: String, text: { type: String, required: true } }, { timestamps: true }));

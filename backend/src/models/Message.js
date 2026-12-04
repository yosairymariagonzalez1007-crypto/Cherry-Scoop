const { Schema, model } = require('mongoose');

//modelo para guardar los mensajes de contacto
const messageSchema = new Schema(
  {
    name: String,
    email: String,
    text: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = model('Message', messageSchema);

const { Schema, model } = require('mongoose');

module.exports = model('Category', new Schema({
  name: { 
    type: String, 
    required: true, 
    unique: true },

  description: String, 
  image: String, 
  active: {
     type: 
     Boolean, 
     default: true },
}, { 
  
  timestamps: true

 }));

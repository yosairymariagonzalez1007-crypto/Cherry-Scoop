require('dotenv').config();
const bcrypt = require('bcryptjs'), connect = require('./config/db');
const User = require('./models/User'), Category = require('./models/Category'), Product = require('./models/Product');
const CATS = ['Helados clásicos', 'Sabores frutales', 'Helados de chocolate', 'Sabores especiales', 'Sundaes', 'Milkshakes', 'Postres helados'];
// [nombre, slug de imagen, descripción, precio, categoría(índice), popular, nuevo, descuento]
const P = [
  ['Vainilla Clásica', 'vainilla-clasica', 'Vainilla de vaina con crema suave.', 110, 0, 1, 0, 0],
  ['Fresa y Cereza', 'fresa-cereza', 'Fresas maduras y cerezas en una bola rosada.', 120, 1, 0, 1, 0],
  ['Chocolate Fudge', 'chocolate-fudge', 'Cacao intenso con vetas de fudge.', 130, 2, 1, 0, 0],
  ['Menta Chip', 'menta-chip', 'Menta fresca con chispas de chocolate.', 130, 3, 0, 0, 0],
  ['Mango Tropical', 'mango-tropical', 'Mango maduro, ligero y cítrico.', 120, 1, 0, 0, 0],
  ['Cherry Sundae', 'cherry-sundae', 'Vainilla, salsa de cereza y crema batida.', 220, 4, 1, 0, 15],
  ['Banana Split', 'banana-split', 'Plátano, tres sabores y salsas.', 260, 4, 0, 0, 0],
  ['Batida de Vainilla', 'batida-vainilla', 'Milkshake espeso y cremoso.', 200, 5, 0, 0, 0],
  ['Batida de Chocolate', 'batida-chocolate', 'Milkshake de cacao y fudge.', 210, 5, 0, 1, 0],
  ['Brownie Helado', 'brownie-helado', 'Brownie tibio con una bola encima.', 240, 6, 1, 0, 0],
  ['Galleta y Crema', 'galleta-crema', 'Helado con trozos de galleta.', 140, 3, 0, 0, 0],
  ['Limón Cremoso', 'limon-cremoso', 'Limón dulce y ácido.', 115, 1, 0, 0, 10],
];
(async () => {
  await connect();
  await Promise.all([Category.deleteMany(), Product.deleteMany()]);
  const cats = await Category.insertMany(CATS.map((name) => ({ name })));
  await Product.insertMany(P.map(([name, slug, description, price, c, popular, isNew, discount]) => ({
    name, description, price, discount, popular: !!popular, isNew: !!isNew, category: cats[c]._id, image: `/images/${slug}.jpg`,
  })));
  const email = process.env.ADMIN_EMAIL || 'admin@cherryscoop.com';
  if (!(await User.findOne({ email }))) await User.create({ name: 'Admin', email, role: 'admin', password: await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin1234!', 10) });
  console.log('Seed listo: categorías, productos y usuario admin');
  process.exit(0);
})();

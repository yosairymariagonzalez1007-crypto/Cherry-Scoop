
require('dotenv').config();

const app = require('./app');
const connect = require('./config/db');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const port = process.env.PORT || 3000;

// Crear o actualizar el administrador
async function createAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error('Faltan ADMIN_EMAIL o ADMIN_PASSWORD');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const existingAdmin = await User.findOne({ email });

  if (existingAdmin) {
    await User.updateOne(
      { _id: existingAdmin._id },
      {
        $set: {
          role: 'admin',
          password: hashedPassword,
        },
      }
    );

    console.log('Administrador actualizado correctamente');
    return;
  }

  await User.create({
    name: 'Administrador',
    email,
    password: hashedPassword,
    role: 'admin',
  });

  console.log('Administrador creado correctamente');
}

// Verificar configuración e iniciar servidor
async function startServer() {
  if (!process.env.JWT_SECRET) {
    throw new Error('Falta JWT_SECRET en el entorno');
  }

  await connect();
  await createAdmin();

  app.listen(port, () => {
    console.log(`API Cherry Scoop en :${port}`);
  });
}

startServer().catch((error) => {
  console.error('Error al iniciar el servidor:', error);
  process.exit(1);
});

require('dotenv').config();

const requiredEnv = [
  'MONGO_URI',
  'JWT_SECRET',
  'ADMIN_EMAIL',
  'ADMIN_PASSWORD',
];

const missingEnv = requiredEnv.filter(
  (key) => !process.env[key]?.trim()
);

if (missingEnv.length > 0) {
  console.error(JSON.stringify({
    level: 'error',
    message: 'Faltan variables de entorno obligatorias',
    missing: missingEnv,
  }));

  process.exit(1);
}

const app = require('./app');
const connect = require('./config/db');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const port = process.env.PORT || 3000;

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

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

    console.log(JSON.stringify({
      level: 'info',
      message: 'Administrador actualizado correctamente',
    }));
    return;
  }

  await User.create({
    name: 'Administrador',
    email,
    password: hashedPassword,
    role: 'admin',
  });

  console.log(JSON.stringify({
    level: 'info',
    message: 'Administrador creado correctamente',
  }));
}

async function startServer() {
  await connect();
  await createAdmin();

  app.listen(port, () => {
    console.log(JSON.stringify({
      level: 'info',
      message: 'API Cherry Scoop iniciada',
      port,
    }));
  });
}

startServer().catch((error) => {
  console.error(JSON.stringify({
    level: 'error',
    message: 'Error al iniciar el servidor',
    error: error.message,
  }));

  process.exit(1);
});

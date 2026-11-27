require('dotenv').config();

const app = require('./app'),
  connect = require('./config/db'),
  port = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  console.error('Falta JWT_SECRET en el entorno');
  process.exit(1);
}

connect()
  .then(() => app.listen(port, () => console.log(`API Cherry Scoop en :${port}`)))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
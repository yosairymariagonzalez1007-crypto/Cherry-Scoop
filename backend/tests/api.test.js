process.env.JWT_SECRET = 'test-secret';
const request = require('supertest'), mongoose = require('mongoose'), app = require('../src/app'), connect = require('../src/config/db');
const email = `t${Date.now()}@test.com`;
beforeAll(() => connect(process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/cherryscoop_test'));
afterAll(async () => { await mongoose.connection.dropDatabase(); await mongoose.disconnect(); });

describe('Auth', () => {
  let token;
  test('registra un usuario', async () => {
    const r = await request(app).post('/api/auth/register').send({ name: 'Ana', email, password: 'secreto123' });
    expect(r.status).toBe(201); expect(r.body.token).toBeDefined(); token = r.body.token;
  });
  test('rechaza correo duplicado', async () => {
    expect((await request(app).post('/api/auth/register').send({ name: 'Ana', email, password: 'secreto123' })).status).toBe(409);
  });
  test('login correcto e incorrecto', async () => {
    expect((await request(app).post('/api/auth/login').send({ email, password: 'secreto123' })).status).toBe(200);
    expect((await request(app).post('/api/auth/login').send({ email, password: 'mala' })).status).toBe(401);
  });
  test('ruta protegida pide token', async () => {
    expect((await request(app).get('/api/auth/me')).status).toBe(401);
    expect((await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`)).status).toBe(200);
  });
  test('usuario normal no crea productos', async () => {
    expect((await request(app).post('/api/products').set('Authorization', `Bearer ${token}`).send({ name: 'X', price: 1 })).status).toBe(403);
  });
});
describe('Catálogo', () => {
  test('lista productos y categorías', async () => {
    expect((await request(app).get('/api/products')).status).toBe(200);
    expect(Array.isArray((await request(app).get('/api/categories')).body)).toBe(true);
  });
});

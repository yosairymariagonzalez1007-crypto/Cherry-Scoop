const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const wrap = require('../utils/wrap');
const httpError = require('../utils/httpError');

const generateToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET no está configurado');
  }

  return jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

const sendAuthResponse = (user) => ({
  token: generateToken(user),
  user: formatUser(user)
});

exports.register = wrap(async (req, res) => {
  const { name, email, password } = req.body || {};

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !name.trim() ||
    !email.trim() ||
    !password
  ) {
    throw httpError(400, 'Completa nombre, correo y contraseña');
  }

  if (password.length < 8) {
    throw httpError(400, 'La contraseña debe tener al menos 8 caracteres');
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({
    email: normalizedEmail
  });

  if (existingUser) {
    throw httpError(409, 'Ese correo ya tiene una cuenta');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword
  });

  res.status(201).json(sendAuthResponse(user));
});

exports.login = wrap(async (req, res) => {
  const { email, password } = req.body || {};

  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !email.trim() ||
    !password
  ) {
    throw httpError(400, 'Ingresa tu correo y contraseña');
  }

  const user = await User.findOne({
    email: email.trim().toLowerCase()
  }).select('+password');

  if (
    !user ||
    !(await bcrypt.compare(password, user.password))
  ) {
    throw httpError(401, 'Correo o contraseña incorrectos');
  }

  res.json(sendAuthResponse(user));
});

exports.me = (req, res) => {
  res.json(formatUser(req.user));
};

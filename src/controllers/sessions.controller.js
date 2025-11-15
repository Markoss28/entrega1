const User = require('../models/User');
const { generateToken } = require('../utils/jwt');

// Registro de usuario
const register = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, role } = req.body;

    // Validar campos requeridos
    if (!first_name || !last_name || !email || !age || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Todos los campos son obligatorios'
      });
    }

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        status: 'error',
        message: 'El email ya está registrado'
      });
    }

    // Crear nuevo usuario (la contraseña se encriptará automáticamente por el pre-save hook)
    const newUser = new User({
      first_name,
      last_name,
      email,
      age,
      password, // Se encriptará automáticamente
      role: role || 'user'
    });

    await newUser.save();

    // Generar token JWT
    const token = generateToken(newUser._id);

    res.status(201).json({
      status: 'success',
      message: 'Usuario registrado exitosamente',
      token,
      user: {
        id: newUser._id,
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
        age: newUser.age,
        role: newUser.role,
        cart: newUser.cart
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al registrar usuario',
      error: error.message
    });
  }
};

// Login de usuario
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar campos requeridos
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email y contraseña son obligatorios'
      });
    }

    // Buscar usuario por email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Credenciales inválidas'
      });
    }

    // Verificar contraseña
    const isPasswordValid = user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: 'error',
        message: 'Credenciales inválidas'
      });
    }

    // Generar token JWT
    const token = generateToken(user._id);

    res.json({
      status: 'success',
      message: 'Login exitoso',
      token,
      user: {
        id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        age: user.age,
        role: user.role,
        cart: user.cart
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al realizar login',
      error: error.message
    });
  }
};

// Obtener usuario actual (requiere autenticación)
const getCurrentUser = async (req, res) => {
  try {
    // El usuario ya está disponible en req.user gracias al middleware de Passport
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'No autorizado'
      });
    }

    res.json({
      status: 'success',
      user: {
        id: req.user._id,
        first_name: req.user.first_name,
        last_name: req.user.last_name,
        email: req.user.email,
        age: req.user.age,
        role: req.user.role,
        cart: req.user.cart
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Error al obtener usuario actual',
      error: error.message
    });
  }
};

module.exports = {
  register,
  login,
  getCurrentUser
};



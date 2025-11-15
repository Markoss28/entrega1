const express = require('express');
const router = express.Router();
const passport = require('../config/passport.config');
const {
  register,
  login,
  getCurrentUser
} = require('../controllers/sessions.controller');

// Ruta de registro
router.post('/register', register);

// Ruta de login
router.post('/login', login);

// Ruta para obtener usuario actual (requiere autenticación con estrategia "current")
router.get(
  '/current',
  (req, res, next) => {
    passport.authenticate('current', { session: false }, (err, user, info) => {
      if (err) {
        return res.status(401).json({
          status: 'error',
          message: 'Error al validar el token',
          error: err.message || 'Token inválido'
        });
      }
      if (!user) {
        return res.status(401).json({
          status: 'error',
          message: 'Token inválido o usuario no encontrado',
          error: info?.message || 'No autorizado'
        });
      }
      req.user = user;
      next();
    })(req, res, next);
  },
  getCurrentUser
);

module.exports = router;



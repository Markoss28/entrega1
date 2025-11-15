const passport = require('../config/passport.config');

// Middleware para autenticar usando JWT
const authenticate = passport.authenticate('jwt', { session: false });

// Middleware para verificar rol de usuario
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'No autorizado'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'No tienes permisos para realizar esta acción'
      });
    }

    next();
  };
};

module.exports = {
  authenticate,
  authorize
};



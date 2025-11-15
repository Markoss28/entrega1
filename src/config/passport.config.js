const passport = require('passport');
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const User = require('../models/User');

// Configuración de opciones para la estrategia JWT
const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromExtractors([
    ExtractJwt.fromAuthHeaderAsBearerToken(), // Buscar token en el header Authorization
    ExtractJwt.fromUrlQueryParameter('token'), // Buscar token en query parameter
    (req) => {
      // También buscar en las cookies si está disponible
      if (req && req.cookies && req.cookies.token) {
        return req.cookies.token;
      }
      return null;
    }
  ]),
  secretOrKey: process.env.JWT_SECRET || 'tu_secreto_jwt_super_seguro_cambiar_en_produccion'
};

// Estrategia JWT para autenticación
passport.use('jwt', new JwtStrategy(jwtOptions, async (payload, done) => {
  try {
    const user = await User.findById(payload.userId);
    
    if (user) {
      return done(null, user);
    } else {
      return done(null, false);
    }
  } catch (error) {
    return done(error, false);
  }
}));

// Estrategia "current" para validar usuario logueado
passport.use('current', new JwtStrategy(jwtOptions, async (payload, done) => {
  try {
    const user = await User.findById(payload.userId).select('-password');
    
    if (user) {
      return done(null, user);
    } else {
      return done(null, false, { message: 'Usuario no encontrado' });
    }
  } catch (error) {
    return done(error, false, { message: 'Error al validar el token' });
  }
}));

// Serialización y deserialización de usuario
passport.serializeUser((user, done) => {
  done(null, user._id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;



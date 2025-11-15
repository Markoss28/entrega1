# Verificación de Criterios de Entrega

## ✅ 1. Modelo de Usuario y Encriptación de Contraseña

### Modelo User (`src/models/User.js`)
- ✅ `first_name`: String (requerido)
- ✅ `last_name`: String (requerido)
- ✅ `email`: String (requerido, único)
- ✅ `age`: Number (requerido)
- ✅ `password`: String (requerido, encriptado)
- ✅ `cart`: ObjectId (referencia a Carts)
- ✅ `role`: String (default: 'user')

### Encriptación
- ✅ Utiliza `bcrypt.hashSync()` en el hook `pre('save')` del modelo
- ✅ La contraseña se encripta automáticamente antes de guardar
- ✅ Se utiliza `saltRounds = 10` para la encriptación

**Ubicación:** `src/models/User.js` líneas 45-59

## ✅ 2. Estrategias de Passport para Autorización y Autenticación

### Estrategia JWT (`jwt`)
- ✅ Configurada para autenticación general
- ✅ Extrae tokens de:
  - Header `Authorization: Bearer <token>`
  - Query parameter `?token=<token>`
  - Cookies (si está disponible)

### Estrategia Current (`current`)
- ✅ Configurada específicamente para validar usuario logueado
- ✅ Extrae datos del usuario sin incluir la contraseña
- ✅ Devuelve errores apropiados cuando el token es inválido o el usuario no existe

**Ubicación:** `src/config/passport.config.js`

## ✅ 3. Sistema de Login y Generación de Token JWT

### Endpoint de Login (`POST /api/sessions/login`)
- ✅ Valida email y contraseña
- ✅ Verifica credenciales usando `bcrypt.compareSync()`
- ✅ Genera token JWT válido al autenticarse exitosamente
- ✅ Retorna token y datos del usuario (sin contraseña)

### Endpoint de Registro (`POST /api/sessions/register`)
- ✅ Crea nuevo usuario
- ✅ Encripta contraseña automáticamente
- ✅ Genera token JWT al registrar
- ✅ Valida que el email sea único

**Ubicación:** `src/controllers/sessions.controller.js`

## ✅ 4. Estrategia "Current" y Endpoint /api/sessions/current

### Endpoint (`GET /api/sessions/current`)
- ✅ Usa la estrategia `current` de Passport
- ✅ Valida el token JWT del usuario logueado
- ✅ Extrae y devuelve los datos del usuario asociado al token
- ✅ Manejo de errores apropiado:
  - Token inválido o no proporcionado → 401
  - Usuario no encontrado → 401
  - Errores de validación → 401 con mensaje descriptivo

**Ubicación:** `src/routes/sessions.routes.js` líneas 28-52

## 📝 Estructura Completa del Proyecto

```
entrega 1/
├── src/
│   ├── config/
│   │   ├── database.js              # Conexión MongoDB (sin warnings)
│   │   └── passport.config.js       # Estrategias JWT y current
│   ├── controllers/
│   │   └── sessions.controller.js   # Login, registro, current
│   ├── middleware/
│   │   └── auth.middleware.js       # Middlewares de auth
│   ├── models/
│   │   └── User.js                  # Modelo con bcrypt.hashSync
│   ├── routes/
│   │   └── sessions.routes.js       # Rutas /api/sessions/*
│   └── utils/
│       └── jwt.js                   # Utilidades JWT
├── server.js                        # Servidor principal
├── package.json                     # Dependencias
├── .env                             # Variables de entorno
├── .env.example                     # Ejemplo de variables
├── .gitignore                       # Excluye node_modules
├── README.md                        # Documentación completa
└── VERIFICACION.md                  # Este archivo
```

## 🔧 Configuración

### Variables de Entorno (.env)
- `MONGODB_URI`: Conexión a MongoDB
- `JWT_SECRET`: Secreto para firmar tokens JWT
- `JWT_EXPIRES_IN`: Tiempo de expiración del token (default: 24h)
- `PORT`: Puerto del servidor (default: 3000)

## 🧪 Pruebas Recomendadas

### 1. Registrar Usuario
```bash
POST http://localhost:3000/api/sessions/register
Content-Type: application/json

{
  "first_name": "Juan",
  "last_name": "Pérez",
  "email": "juan@test.com",
  "age": 25,
  "password": "password123"
}
```

### 2. Login
```bash
POST http://localhost:3000/api/sessions/login
Content-Type: application/json

{
  "email": "juan@test.com",
  "password": "password123"
}
```

### 3. Obtener Usuario Actual (con token)
```bash
GET http://localhost:3000/api/sessions/current
Authorization: Bearer <token_jwt>
```

### 4. Obtener Usuario Actual (sin token - debe fallar)
```bash
GET http://localhost:3000/api/sessions/current
```

## ✅ Todos los Criterios Cumplidos

- ✅ Modelo de Usuario completo con todos los campos
- ✅ Encriptación de contraseña con bcrypt.hashSync
- ✅ Estrategias de Passport (JWT y current) implementadas
- ✅ Sistema de login con generación de token JWT
- ✅ Endpoint /api/sessions/current funcionando correctamente
- ✅ Manejo de errores apropiado para tokens inválidos
- ✅ Sin warnings de deprecación en MongoDB

## 📦 Listo para Entrega

El proyecto está completo y cumple con todos los criterios de la consigna.


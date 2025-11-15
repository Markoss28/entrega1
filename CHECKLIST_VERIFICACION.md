# ✅ Checklist de Verificación - Entrega N° 1

## 📋 Criterios de la Consigna

### 1. ✅ Modelo de Usuario
**Ubicación:** `src/models/User.js`

- [x] `first_name`: String (requerido, trim)
- [x] `last_name`: String (requerido, trim)
- [x] `email`: String (requerido, único, lowercase, trim)
- [x] `age`: Number (requerido, min: 0)
- [x] `password`: String (requerido)
- [x] `cart`: ObjectId (referencia a 'Carts', default: null)
- [x] `role`: String (default: 'user', enum: ['user', 'admin', 'premium'])

**Líneas:** 4-43

---

### 2. ✅ Encriptación de Contraseña
**Ubicación:** `src/models/User.js`

- [x] Utiliza `bcrypt.hashSync()` para encriptar contraseñas
- [x] Implementado en hook `pre('save')`
- [x] Solo encripta si la contraseña ha sido modificada
- [x] Usa `saltRounds = 10`
- [x] Método `comparePassword()` para verificar contraseñas

**Líneas:** 45-65

**Código:**
```55:55:src/models/User.js
    this.password = bcrypt.hashSync(this.password, saltRounds);
```

---

### 3. ✅ Estrategias de Passport
**Ubicación:** `src/config/passport.config.js`

#### Estrategia JWT (`jwt`)
- [x] Configurada correctamente
- [x] Extrae token de múltiples fuentes:
  - Header `Authorization: Bearer <token>`
  - Query parameter `?token=<token>`
  - Cookies (si está disponible)
- [x] Busca usuario por `payload.userId`

**Líneas:** 23-35

#### Estrategia Current (`current`)
- [x] Configurada específicamente para validar usuario logueado
- [x] Extrae usuario sin incluir contraseña (`.select('-password')`)
- [x] Retorna errores apropiados:
  - Usuario no encontrado
  - Error al validar token

**Líneas:** 38-50

---

### 4. ✅ Sistema de Login con JWT
**Ubicación:** `src/controllers/sessions.controller.js`

#### Endpoint: `POST /api/sessions/login`
- [x] Valida email y contraseña (campos requeridos)
- [x] Busca usuario por email
- [x] Verifica contraseña usando `comparePassword()`
- [x] Genera token JWT válido con `generateToken()`
- [x] Retorna token y datos del usuario (sin contraseña)

**Líneas:** 64-119

**Código:**
```96:96:src/controllers/sessions.controller.js
    const token = generateToken(user._id);
```

#### Endpoint: `POST /api/sessions/register`
- [x] Crea nuevo usuario
- [x] Contraseña se encripta automáticamente (pre-save hook)
- [x] Genera token JWT al registrar
- [x] Valida email único

**Líneas:** 4-62

---

### 5. ✅ Ruta `/api/sessions/current`
**Ubicación:** `src/routes/sessions.routes.js`

- [x] Implementada como `GET /api/sessions/current`
- [x] Usa estrategia `current` de Passport
- [x] Valida usuario logueado
- [x] Extrae datos del usuario del token JWT
- [x] Manejo de errores apropiado:
  - Token inválido → 401
  - Usuario no encontrado → 401
  - Error de validación → 401
- [x] Retorna datos del usuario (sin contraseña)

**Líneas:** 17-40

**Controlador:** `src/controllers/sessions.controller.js` líneas 121-151

---

## 🔧 Configuración y Estructura

### ✅ Archivos de Configuración
- [x] `package.json` - Dependencias correctas
- [x] `.env` - Variables de entorno configuradas
- [x] `.env.example` - Ejemplo de variables
- [x] `.gitignore` - Excluye `node_modules/`

### ✅ Estructura del Proyecto
```
src/
├── config/
│   ├── database.js          ✅ Sin warnings de deprecación
│   └── passport.config.js   ✅ Estrategias jwt y current
├── controllers/
│   └── sessions.controller.js ✅ register, login, getCurrentUser
├── middleware/
│   └── auth.middleware.js   ✅ Middlewares de autenticación
├── models/
│   └── User.js              ✅ Modelo completo con bcrypt.hashSync
├── routes/
│   └── sessions.routes.js   ✅ /api/sessions/*
└── utils/
    └── jwt.js               ✅ generateToken, verifyToken
```

### ✅ Servidor
- [x] `server.js` - Servidor Express configurado
- [x] Conexión a MongoDB
- [x] Passport inicializado
- [x] Rutas configuradas en `/api/sessions`
- [x] Manejo de errores implementado

---

## 🧪 Funcionalidades Implementadas

### Endpoints Disponibles

1. **POST** `/api/sessions/register`
   - Registra nuevo usuario
   - Genera token JWT
   - Encripta contraseña automáticamente

2. **POST** `/api/sessions/login`
   - Autentica usuario
   - Genera token JWT
   - Verifica credenciales

3. **GET** `/api/sessions/current`
   - Requiere token JWT
   - Retorna datos del usuario autenticado
   - Usa estrategia `current` de Passport

---

## ✅ Verificaciones Finales

- [x] **Sin errores de linting**
- [x] **Sin warnings de deprecación en MongoDB** (corregido en `database.js`)
- [x] **Manejo de errores apropiado** en todas las rutas
- [x] **Seguridad**: Contraseñas encriptadas, nunca expuestas en respuestas
- [x] **Validación**: Campos requeridos validados
- [x] **Documentación**: README.md completo

---

## 📊 Resumen

| Criterio | Estado | Ubicación |
|----------|--------|-----------|
| Modelo User completo | ✅ | `src/models/User.js` |
| Encriptación bcrypt.hashSync | ✅ | `src/models/User.js:55` |
| Estrategia JWT | ✅ | `src/config/passport.config.js:23` |
| Estrategia Current | ✅ | `src/config/passport.config.js:38` |
| Sistema Login + JWT | ✅ | `src/controllers/sessions.controller.js:65` |
| Ruta /api/sessions/current | ✅ | `src/routes/sessions.routes.js:17` |
| Manejo de errores | ✅ | Implementado en todas las rutas |

---

## ✅ **PROYECTO COMPLETO Y LISTO PARA ENTREGA**

Todos los criterios de la consigna han sido cumplidos correctamente.


# Ecommerce - Sistema de Usuarios y Autenticación

Este proyecto implementa un sistema completo de CRUD de usuarios con autenticación y autorización utilizando JWT y Passport.

## Características

- ✅ Modelo de Usuario con todos los campos requeridos
- ✅ Encriptación de contraseñas con bcrypt
- ✅ Estrategias de Passport (JWT y current)
- ✅ Sistema de login con generación de tokens JWT
- ✅ Endpoint `/api/sessions/current` para validar usuario logueado

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```

Editar el archivo `.env` con tus configuraciones:
- `MONGODB_URI`: URI de conexión a MongoDB
- `JWT_SECRET`: Secreto para firmar tokens JWT
- `PORT`: Puerto del servidor (por defecto 3000)

3. Asegúrate de tener MongoDB corriendo

4. Iniciar el servidor:
```bash
npm start
```

Para desarrollo con nodemon:
```bash
npm run dev
```

## Estructura del Proyecto

```
.
├── src/
│   ├── config/
│   │   ├── database.js          # Configuración de MongoDB
│   │   └── passport.config.js   # Configuración de Passport (estrategias JWT y current)
│   ├── controllers/
│   │   └── sessions.controller.js  # Controladores para login, registro y current
│   ├── middleware/
│   │   └── auth.middleware.js   # Middlewares de autenticación y autorización
│   ├── models/
│   │   └── User.js              # Modelo de Usuario con encriptación de contraseña
│   ├── routes/
│   │   └── sessions.routes.js   # Rutas de sesiones
│   └── utils/
│       └── jwt.js               # Utilidades para JWT
├── server.js                    # Servidor principal
├── package.json
└── README.md
```

## Modelo de Usuario

El modelo `User` incluye los siguientes campos:
- `first_name`: String (requerido)
- `last_name`: String (requerido)
- `email`: String (requerido, único)
- `age`: Number (requerido)
- `password`: String (requerido, encriptado con bcrypt)
- `cart`: ObjectId (referencia a Carts)
- `role`: String (default: 'user', valores: 'user', 'admin', 'premium')

La contraseña se encripta automáticamente antes de guardar usando `bcrypt.hashSync`.

## API Endpoints

### POST `/api/sessions/register`
Registra un nuevo usuario.

**Body:**
```json
{
  "first_name": "Juan",
  "last_name": "Pérez",
  "email": "juan@example.com",
  "age": 25,
  "password": "password123",
  "role": "user" // opcional, default: "user"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Usuario registrado exitosamente",
  "token": "jwt_token_aqui",
  "user": {
    "id": "user_id",
    "first_name": "Juan",
    "last_name": "Pérez",
    "email": "juan@example.com",
    "age": 25,
    "role": "user",
    "cart": null
  }
}
```

### POST `/api/sessions/login`
Inicia sesión y genera un token JWT.

**Body:**
```json
{
  "email": "juan@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Login exitoso",
  "token": "jwt_token_aqui",
  "user": {
    "id": "user_id",
    "first_name": "Juan",
    "last_name": "Pérez",
    "email": "juan@example.com",
    "age": 25,
    "role": "user",
    "cart": null
  }
}
```

### GET `/api/sessions/current`
Obtiene los datos del usuario autenticado. Requiere token JWT.

**Headers:**
```
Authorization: Bearer jwt_token_aqui
```

O como query parameter:
```
GET /api/sessions/current?token=jwt_token_aqui
```

**Response:**
```json
{
  "status": "success",
  "user": {
    "id": "user_id",
    "first_name": "Juan",
    "last_name": "Pérez",
    "email": "juan@example.com",
    "age": 25,
    "role": "user",
    "cart": null
  }
}
```

## Estrategias de Passport

### 1. Estrategia JWT (`jwt`)
Usada para autenticación general. Extrae el token JWT del header `Authorization` o de query parameters.

### 2. Estrategia Current (`current`)
Usada específicamente para el endpoint `/api/sessions/current`. Valida el usuario logueado y extrae sus datos del token JWT.

## Seguridad

- Las contraseñas se encriptan usando `bcrypt.hashSync` antes de almacenarse
- Los tokens JWT se firman con un secreto configurable
- La contraseña nunca se incluye en las respuestas JSON
- Validación de campos requeridos en registro y login

## Notas

- Asegúrate de cambiar `JWT_SECRET` en producción por un valor seguro y aleatorio
- El modelo requiere una colección `Carts` existente para la referencia (puede ser null)
- Los tokens JWT expiran después de 24 horas por defecto (configurable en `.env`)



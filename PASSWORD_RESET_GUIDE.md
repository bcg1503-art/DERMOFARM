# 🔐 GUÍA DE RESTABLECIMIENTO DE CONTRASEÑA

## 📋 Descripción

Sistema completo de restablecimiento de contraseña con autenticación por email. El usuario puede:
1. Hacer clic en "¿Olvidaste tu contraseña?" en la página de login
2. Ingresar su email registrado
3. Recibir un email con un link de restablecimiento
4. Hacer clic en el link y establecer una nueva contraseña

---

## 🗂️ ARCHIVOS CREADOS/MODIFICADOS

### Nuevos:
- `src/components/ForgotPasswordModal.jsx` - Modal para solicitar restablecimiento
- `src/pages/ResetPassword.jsx` - Página para establecer nueva contraseña
- `.env.example` - Template de variables de entorno
- `.env` - Variables de entorno para desarrollo
- `PASSWORD_RESET_GUIDE.md` - Este archivo

### Modificados:
- `src/pages/Login.jsx` - Integración del modal
- `src/App.jsx` - Nueva ruta para reset-password
- `index.js` - Endpoint `/api/send-reset-email`
- `DATABASE_GUIDE.md` - Documentación actualizada
- `package.json` - Dependencias: nodemailer, dotenv

---

## 🔧 CONFIGURACIÓN

### 1. Instalar dependencias
```bash
npm install nodemailer dotenv --save --legacy-peer-deps
```

### 2. Configurar variables de entorno

Copia el archivo `.env.example` a `.env`:
```bash
cp .env.example .env
```

Edita `.env` con tus credenciales:
```
MAILTRAP_HOST=sandbox.smtp.mailtrap.io
MAILTRAP_PORT=587
MAILTRAP_USER=tu_usuario
MAILTRAP_PASS=tu_contraseña
NODE_ENV=development
```

### 3. Opciones de servicios de email

#### **Mailtrap (Recomendado para desarrollo)**
- URL: https://mailtrap.io
- Gratis hasta 500 emails/mes
- No requiere dominio propio
- Permite ver emails sin enviar de verdad

```env
MAILTRAP_HOST=sandbox.smtp.mailtrap.io
MAILTRAP_PORT=587
MAILTRAP_USER=abc123def456
MAILTRAP_PASS=xyz789abc123
```

#### **Gmail**
```env
GMAIL_USER=tu_email@gmail.com
GMAIL_PASS=tu_contraseña_de_aplicación
```

Cambiar en `index.js`:
```javascript
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS
  }
});
```

#### **SendGrid (Producción)**
```env
SENDGRID_API_KEY=SG.tu_clave_api
```

Cambiar en `index.js`:
```javascript
const transporter = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  port: 587,
  auth: {
    user: 'apikey',
    pass: process.env.SENDGRID_API_KEY
  }
});
```

---

## 🔄 FLUJO TÉCNICO

### Paso 1: Usuario solicita reset
```
Login.jsx → Click "¿Olvidaste tu contraseña?"
         → Se abre ForgotPasswordModal
         → Usuario ingresa email
         → Se valida que el email exista en la BD
```

### Paso 2: Generar token y guardar
```
ForgotPasswordModal.jsx:
  - Genera token aleatorio: Math.random().toString(36).substr(2, 9)
  - Calcula expiración: Date.now() + 1 hora
  - Guarda en BD: db.updateUser(email, { resetToken, resetTokenExpiry })
  - Envía POST a /api/send-reset-email
```

### Paso 3: Email enviado
```
index.js (/api/send-reset-email):
  - Crea transporte de email (Nodemailer)
  - Construye HTML profesional
  - Inserta link: /reset-password?token=ABC123&email=user@example.com
  - Envía via Mailtrap/Gmail/SendGrid
```

### Paso 4: Usuario abre link
```
ResetPassword.jsx:
  - Lee parámetros de URL (token, email)
  - Valida que el usuario exista
  - Valida que el token sea correcto
  - Valida que el token no haya expirado
  - Muestra formulario para nueva contraseña
```

### Paso 5: Actualizar contraseña
```
ResetPassword.jsx (onSubmit):
  - Valida que las contraseñas coincidan
  - Valida longitud mínima (8 caracteres)
  - Actualiza en BD: db.updateUser(email, { password, resetToken: null })
  - Limpia el token de reset
  - Redirige a /login
```

---

## 📝 ESTRUCTURA DE DATOS

### Usuario con reset token:
```javascript
{
  _id: "user:juan@email.com",
  type: "user",
  nombre: "Juan García",
  email: "juan@email.com",
  password: "contraseña_actual",
  
  // Campos de reset:
  resetToken: "ABC123DEF456",              // Token único
  resetTokenExpiry: "2024-04-14T11:00:00Z" // ISO 8601
}
```

---

## 🧪 PRUEBAS

### Test 1: Flujo completo
```
1. Ir a http://localhost:3000/login
2. Click en "¿Olvidaste tu contraseña?"
3. Ingresar email registrado
4. Ver que el email fue "enviado" (Mailtrap)
5. Copiar el link del email
6. Pegarlo en navegador
7. Cambiar contraseña
8. Intentar login con nueva contraseña
```

### Test 2: Token expirado
```
1. Cambiar la hora del sistema hacia adelante 1+ hora
2. Intentar acceder al link de reset
3. Debe mostrar: "El link de restablecimiento ha expirado"
```

### Test 3: Token inválido
```
1. Modificar manualmente el token en la URL
2. Debe mostrar: "Token inválido o expirado"
```

### Test 4: Email no registrado
```
1. Abrir modal de reset
2. Ingresar email que no existe
3. Debe mostrar: "Email no registrado"
```

---

## 🔒 SEGURIDAD

### ✅ Implementado:
- Validación de email (existe en BD)
- Token único y aleatorio
- Expiración de 1 hora
- HTTPS ready (cambiar en producción)
- Validación de contraseña (mín 8 caracteres)

### ⚠️ A implementar en producción:

```javascript
// 1. Hashear contraseñas con bcrypt
const bcrypt = require('bcrypt');
const hashedPassword = await bcrypt.hash(password, 10);

// 2. Rate limiting (evitar ataques)
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5 // máximo 5 intentos
});
app.post('/api/send-reset-email', limiter, ...);

// 3. Validación de CSRF
const csrf = require('csurf');

// 4. HTTPS obligatorio
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https') {
    res.redirect(`https://${req.header('host')}${req.url}`);
  } else {
    next();
  }
});
```

---

## 📱 COMPONENTES

### ForgotPasswordModal.jsx
Modal que aparece cuando el usuario hace clic en "¿Olvidaste tu contraseña?"

**Props:**
- `onClose()` - Función para cerrar el modal

**Funcionalidad:**
- Validar email
- Generar token
- Llamar a `/api/send-reset-email`
- Mostrar mensajes de éxito/error

**Estado:**
- `email` - Email del usuario
- `message` - Mensaje de éxito
- `error` - Mensaje de error
- `loading` - Estado de envío

### ResetPassword.jsx
Página completa para cambiar la contraseña

**Parámetros de URL:**
- `token` - Token único generado
- `email` - Email del usuario

**Validaciones:**
- Token válido
- Token no expirado
- Email existe
- Contraseña mínimo 8 caracteres
- Contraseñas coinciden

---

## 📊 DIAGRAMA DE FLUJO

```
┌─────────────────────────────────────────────────────────────┐
│  Página Login                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ ¿Olvidaste tu contraseña? [LINK]                      │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────────┐
│  ForgotPasswordModal                                         │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ Email: [              ]                                 │ │
│  │ [📧 Enviar Link de Restablecimiento]                   │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────────┐
│  Backend (index.js)                                         │
│  POST /api/send-reset-email                                 │
│  ├─ Validar email                                          │
│  ├─ Generar token                                          │
│  ├─ Guardar en BD                                          │
│  └─ Enviar email via Nodemailer                            │
└─────────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────────┐
│  Email recibido                                             │
│  "Haz clic aquí para restablecer tu contraseña"            │
│  Link: /reset-password?token=ABC&email=user@example.com    │
└─────────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────────┐
│  ResetPassword.jsx                                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ Validar token...                                       │ │
│  │ Nueva Contraseña: [              ]                     │ │
│  │ Confirmar: [              ]                             │ │
│  │ [✅ Actualizar Contraseña]                             │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────────┐
│  Backend actualiza BD                                       │
│  - Actualiza password                                       │
│  - Limpia resetToken y resetTokenExpiry                     │
└─────────────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────────────┐
│  Redirige a /login                                          │
│  Usuario puede ingresar con nueva contraseña                │
└─────────────────────────────────────────────────────────────┘
```

---

## 🐛 Solución de problemas

### El email no se envía
- ✓ Verificar credenciales en `.env`
- ✓ Verificar que el servidor esté corriendo (`npm run start`)
- ✓ Revisar logs en terminal
- ✓ En Mailtrap, ver si aparece en bandeja "Spam"

### Token expirado inmediatamente
- ✓ Verificar que la hora del sistema sea correcta
- ✓ Cambiar duración en ForgotPasswordModal: `Date.now() + 2 * 60 * 60 * 1000` (2 horas)

### Link no funciona
- ✓ Verificar que los parámetros de URL sean correctos
- ✓ Abrir consola del navegador (F12) para ver errores
- ✓ Verificar que el usuario exista en la BD

### Contraseña no actualiza
- ✓ Verificar que la nueva contraseña tenga al menos 8 caracteres
- ✓ Verificar que las dos contraseñas coincidan
- ✓ Revisar console.log en DevTools

---

## 📞 Soporte

Para más información:
- Documentación de Nodemailer: https://nodemailer.com/
- Documentación de Mailtrap: https://mailtrap.io/inboxes
- React Router: https://reactrouter.com/

---

**¡El sistema de reset de contraseña está listo! 🔐**

# 🗄️ GUÍA DE USO - BASE DE DATOS DERMOFARM

## 📌 Descripción General

Se ha creado un **simulador de Base de Datos tipo CouchDB** integrado completamente con la aplicación React. Funciona con **localStorage** para persistencia en navegador, perfectamente adecuado para desarrollo.

---

## 📂 ARCHIVOS CREADOS

```
src/
└── database/
    ├── DermofarmDB.js      # Clase principal de la base de datos
    └── DBExamples.js       # Ejemplos de uso
```

---

## 🚀 CÓMO USAR

### 1️⃣ IMPORTAR LA BASE DE DATOS

```javascript
import DermofarmDB from './database/DermofarmDB';

// Crear instancia
const db = new DermofarmDB();
```

### 2️⃣ OPERACIONES BÁSICAS

#### **Crear Usuario**
```javascript
const usuario = db.createUser({
  nombre: 'Juan García',
  email: 'juan@email.com',
  telefono: '+34912345678',
  rol: 'cliente',
  empresa: 'Mi Empresa',
  direccion: 'Calle Principal 123, Barcelona'
});

// Resultado:
// {
//   _id: "user:juan@email.com",
//   type: "user",
//   nombre: "Juan García",
//   email: "juan@email.com",
//   ...
// }
```

#### **Obtener Usuario**
```javascript
const usuario = db.getUser('juan@email.com');
console.log(usuario); // Devuelve el usuario o undefined
```

#### **Actualizar Usuario**
```javascript
db.updateUser('juan@email.com', {
  telefono: '+34987654321',
  rol: 'admin'
});
```

#### **Obtener Todos los Usuarios**
```javascript
const usuarios = db.getAllUsers();
console.log(usuarios.length); // Número total de usuarios
```

---

### 3️⃣ OPERACIONES CON PEDIDOS

#### **Crear Pedido**
```javascript
const pedido = db.createOrder({
  usuarioId: 'user:juan@email.com',
  nombreCliente: 'Juan García',
  email: 'juan@email.com',
  productos: [
    {
      id: 'sensilis:001',
      nombre: 'Sensilis Antiedad Intensivo',
      marca: 'Sensilis',
      cantidad: 2,
      precioUnitario: 32.50,
      subtotal: 65.00
    }
  ],
  subtotal: 65.00,
  impuesto: 10.92,
  total: 75.92,
  envio: {
    direccion: 'Calle Principal 123',
    ciudad: 'Barcelona',
    codigoPostal: '08002',
    pais: 'España'
  },
  metodoPago: 'tarjeta'
});
```

#### **Obtener Pedidos de un Usuario**
```javascript
const pedidos = db.getUserOrders('user:juan@email.com');
console.log(pedidos); // Array de pedidos del usuario
```

#### **Cambiar Estado del Pedido**
```javascript
db.updateOrder(orderId, {
  estado: 'completado',
  numeroSeguimiento: 'ES123456789'
});
```

---

### 4️⃣ OPERACIONES CON TICKETS

#### **Crear Ticket de Soporte**
```javascript
const ticket = db.createTicket({
  usuarioId: 'user:juan@email.com',
  nombreCliente: 'Juan García',
  email: 'juan@email.com',
  telefono: '+34912345678',
  asunto: 'Producto dañado en la entrega',
  categoria: 'devolucion',
  prioridad: 'alta',
  descripcion: 'El producto llegó con el empaque roto',
  ordenId: 'order:2024-001',
  etiquetas: ['urgente', 'producto-dañado']
});
```

#### **Obtener Tickets Abiertos**
```javascript
const abiertos = db.getOpenTickets();
console.log(abiertos); // Solo tickets con estado "abierto"
```

#### **Obtener Tickets de un Usuario**
```javascript
const tickets = db.getUserTickets('user:juan@email.com');
console.log(tickets);
```

#### **Actualizar Estado del Ticket**
```javascript
db.updateTicket(ticketId, {
  estado: 'resuelto',
  prioridad: 'baja'
});
```

---

### 5️⃣ OPERACIONES CON MENSAJES

#### **Crear Mensaje**
```javascript
const mensaje = db.createMessage({
  ticketId: 'ticket:SUPPORT-2024-001',
  usuarioId: 'user:juan@email.com',
  nombreUsuario: 'Juan García',
  tipoUsuario: 'cliente',
  contenido: '¿Cuál es el proceso de devolución?'
});
```

#### **Obtener Mensajes de un Ticket**
```javascript
const mensajes = db.getTicketMessages('ticket:SUPPORT-2024-001');
console.log(mensajes); // Array de mensajes
```

---

### 6️⃣ OPERACIONES CON PRODUCTOS

#### **Crear Producto**
```javascript
const producto = db.createProduct({
  codigo: 'sensilis:001',
  nombre: 'Sensilis Antiedad Intensivo',
  marca: 'Sensilis',
  categoria: 'Cremas',
  descripcion: 'Crema intensiva antiedad',
  precio: 32.50,
  stock: 150,
  caracteristicas: ['Ingredientes naturales', 'Ecológico']
});
```

#### **Obtener Productos de una Marca**
```javascript
const productos = db.getProductsByMarca('Sensilis');
console.log(productos); // Array de productos
```

---

### 7️⃣ ESTADÍSTICAS

```javascript
const stats = db.getStats();
// Devuelve:
// {
//   usuarios: 5,
//   pedidos: 12,
//   tickets: 3,
//   mensajes: 8,
//   productos: 25,
//   marcas: 6,
//   contactos: 2
// }
```

---

## 📊 CASO DE USO COMPLETO

```javascript
import DermofarmDB from './database/DermofarmDB';

export function ejemploCompleto() {
  const db = new DermofarmDB();

  // 1. Crear usuario
  const usuario = db.createUser({
    nombre: 'María López',
    email: 'maria@email.com',
    rol: 'cliente'
  });

  // 2. Crear pedido
  const pedido = db.createOrder({
    usuarioId: usuario._id,
    nombreCliente: usuario.nombre,
    email: usuario.email,
    productos: [
      {
        id: 'rilastil:001',
        nombre: 'Rilastil Premium',
        cantidad: 1,
        precioUnitario: 45.00,
        subtotal: 45.00
      }
    ],
    total: 52.50
  });

  // 3. Crear ticket si hay problema
  const ticket = db.createTicket({
    usuarioId: usuario._id,
    nombreCliente: usuario.nombre,
    email: usuario.email,
    asunto: 'Consulta sobre entrega',
    descripcion: '¿Cuándo llegará mi pedido?',
    ordenId: pedido._id
  });

  // 4. Agregar mensaje
  db.createMessage({
    ticketId: ticket._id,
    usuarioId: usuario._id,
    nombreUsuario: usuario.nombre,
    contenido: 'Necesito respuesta urgente'
  });

  // 5. Ver todo
  console.log('Estadísticas:', db.getStats());
  console.log('Usuario:', usuario);
  console.log('Pedido:', pedido);
  console.log('Ticket:', ticket);
  console.log('Mensajes:', db.getTicketMessages(ticket._id));
}
```

---

## 💾 PERSISTENCIA DE DATOS

Los datos se guardan automáticamente en **localStorage** del navegador.

```javascript
// Ver datos almacenados en consola del navegador:
// localStorage.getItem('dermofarm_db')

// Exportar todos los datos
const datosJSON = db.exportData();
console.log(datosJSON);

// Limpiar toda la BD (¡cuidado!)
db.clearAll();
```

---

## 🔑 MÉTODOS DISPONIBLES

### Usuarios
- `createUser(userData)` - Crear nuevo usuario
- `getUser(email)` - Obtener usuario por email
- `getAllUsers()` - Obtener todos los usuarios
- `updateUser(email, updates)` - Actualizar usuario (incluyendo resetToken y resetTokenExpiry)
- `deleteUser(email)` - Eliminar usuario

### Pedidos
- `createOrder(orderData)` - Crear nuevo pedido
- `getOrder(orderId)` - Obtener pedido por ID
- `getUserOrders(usuarioId)` - Obtener pedidos de usuario
- `getAllOrders()` - Obtener todos los pedidos
- `updateOrder(orderId, updates)` - Actualizar pedido

### Tickets
- `createTicket(ticketData)` - Crear ticket de soporte
- `getTicket(ticketId)` - Obtener ticket por ID
- `getUserTickets(usuarioId)` - Obtener tickets de usuario
- `getOpenTickets()` - Obtener tickets abiertos
- `getAllTickets()` - Obtener todos los tickets
- `updateTicket(ticketId, updates)` - Actualizar ticket

### Mensajes
- `createMessage(messageData)` - Crear mensaje
- `getTicketMessages(ticketId)` - Obtener mensajes de ticket
- `getAllMessages()` - Obtener todos los mensajes

### Productos
- `createProduct(productData)` - Crear producto
- `getProduct(codigo)` - Obtener producto por código
- `getProductsByMarca(marca)` - Obtener productos de marca
- `getAllProducts()` - Obtener todos los productos

### Marcas
- `createBrand(brandData)` - Crear marca
- `getBrand(nombre)` - Obtener marca por nombre
- `getAllBrands()` - Obtener todas las marcas

### Contactos
- `createContact(contactData)` - Crear contacto
- `getAllContacts()` - Obtener todos los contactos

### Utilidades
- `getStats()` - Obtener estadísticas
- `exportData()` - Exportar todos los datos en JSON
- `clearAll()` - Limpiar toda la base de datos

---

## 🔄 RELACIONES IMPLEMENTADAS

✅ **Un Usuario → Muchos Pedidos**
```javascript
const pedidos = db.getUserOrders('user:juan@email.com');
```

✅ **Un Usuario → Muchos Tickets**
```javascript
const tickets = db.getUserTickets('user:juan@email.com');
```

✅ **Un Ticket → Muchos Mensajes**
```javascript
const mensajes = db.getTicketMessages('ticket:SUPPORT-2024-001');
```

✅ **Una Marca → Muchos Productos**
```javascript
const productos = db.getProductsByMarca('Sensilis');
```

---

## 🔐 SISTEMA DE RESTABLECIMIENTO DE CONTRASEÑA

### Flujo Completo:

1. **Usuario olvida su contraseña**
   - Click en "¿Olvidaste tu contraseña?" en la página de login
   - Ingresa su email registrado
   - ForgotPasswordModal genera un token único

2. **Token generado y enviado por email**
   ```javascript
   // En ForgotPasswordModal.jsx
   const resetToken = Math.random().toString(36).substr(2, 9).toUpperCase();
   const resetExpiry = new Date(Date.now() + 1 * 60 * 60 * 1000); // 1 hora
   
   db.updateUser(email, {
     resetToken: resetToken,
     resetTokenExpiry: resetExpiry.toISOString()
   });
   ```

3. **Email enviado via Nodemailer**
   - Backend (index.js) recibe solicitud POST en `/api/send-reset-email`
   - Construye HTML profesional con link de reset
   - Envía via Mailtrap (desarrollo) o SendGrid/Gmail (producción)

4. **Usuario abre link de reset**
   - Accede a `/reset-password?token=ABC123&email=user@example.com`
   - ResetPassword.jsx valida el token y la expiración
   - Usuario ingresa nueva contraseña

5. **Contraseña actualizada**
   - Token se limpia de la BD
   - Usuario puede loginear con nueva contraseña

### Configuración de Email:

**Variables de entorno (.env)**
```
MAILTRAP_HOST=sandbox.smtp.mailtrap.io
MAILTRAP_PORT=587
MAILTRAP_USER=tu_usuario
MAILTRAP_PASS=tu_contraseña
```

**Opciones de servicio:**
- **Desarrollo**: Mailtrap (free sandbox)
- **Producción**: SendGrid, AWS SES, Gmail, Mailgun

**Cambiar proveedor en index.js:**
```javascript
// Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS
  }
});

// SendGrid
const transporter = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  port: 587,
  auth: {
    user: 'apikey',
    pass: process.env.SENDGRID_API_KEY
  }
});
```

### Seguridad:

⚠️ **IMPORTANTE**: Antes de usar en producción:
- Usar bcrypt para hashear contraseñas en lugar de guardarlas en texto plano
- Implementar rate limiting para prevenir ataques de fuerza bruta
- Usar HTTPS obligatoriamente
- Validar emails con verificación en dos pasos
- Implementar CSRF tokens

---

## 📝 NOTAS IMPORTANTES

1. **localStorage tiene límite** (~5-10MB) - Para datos mayores usar CouchDB real
2. **Los datos persisten** entre recargas de página
3. **No requiere servidor** - Todo funciona en el navegador
4. **Datos cifrados**: Usar bcrypt para contraseñas en producción
5. **Timestamps automáticos**: ISO 8601 UTC
6. **Tokens de reset**: Expiran en 1 hora por defecto

---

## 🚀 PRÓXIMOS PASOS

Para pasar a **CouchDB en producción**:

1. Instalar CouchDB localmente o en servidor
2. Reemplazar `DermofarmDB.js` con cliente CouchDB real
3. Usar PouchDB para sincronización cliente-servidor
4. Implementar autenticación segura
5. Usar bcrypt para hasheo de contraseñas
6. Implementar rate limiting

---

**¡La base de datos está lista para usar! 🎉**

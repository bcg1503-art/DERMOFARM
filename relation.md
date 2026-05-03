# 📌 ESTRUCTURA DE BASE DE DATOS - DERMOFARM

## 🎯 Objetivo
Gestionar toda la información del proyecto DERMOFARM (usuarios, pedidos, tickets, mensajes) usando CouchDB con documentos JSON.

---

## 📊 COLECCIONES (TABLAS)

### 1️⃣ **USUARIOS** (`users`)
Almacena información de clientes, administradores y personal.

**Estructura JSON:**
```json
{
  "_id": "user:admin@dermofarm.com",
  "type": "user",
  "nombre": "Admin Dermofarm",
  "email": "admin@dermofarm.com",
  "password": "hashed_password_here",
  "telefono": "+34912345678",
  "rol": "admin",
  "empresa": "DERMOFARM S.A.U",
  "direccion": "Rubí, Barcelona, España",
  "activo": true,
  "fechaRegistro": "2024-01-15T10:30:00Z",
  "ultimaConexion": "2024-04-14T10:20:00Z",
  "preferencias": {
    "idioma": "es",
    "notificaciones": true,
    "newsletter": true
  }
}
```

**Roles disponibles:**
- `admin` - Administrador completo
- `vendedor` - Puede gestionar pedidos
- `soporte` - Personal de atención al cliente
- `cliente` - Usuario regular

---

### 2️⃣ **PEDIDOS** (`orders`)
Almacena información de compras y pedidos de clientes.

**Estructura JSON:**
```json
{
  "_id": "order:2024-001-USER123",
  "type": "order",
  "usuarioId": "user:cliente@email.com",
  "nombreCliente": "Juan García",
  "email": "cliente@email.com",
  "fechaPedido": "2024-04-14T10:15:00Z",
  "estado": "completado",
  "subtotal": 150.50,
  "impuesto": 25.00,
  "total": 175.50,
  "moneda": "EUR",
  "productos": [
    {
      "id": "sensilis:001",
      "nombre": "Sensilis Antiedad Intensivo",
      "marca": "Sensilis",
      "cantidad": 2,
      "precioUnitario": 32.50,
      "subtotal": 65.00
    },
    {
      "id": "rilastil:002",
      "nombre": "Rilastil Premium",
      "marca": "Rilastil",
      "cantidad": 1,
      "precioUnitario": 45.00,
      "subtotal": 45.00
    }
  ],
  "envio": {
    "direccion": "Calle Principal 123",
    "ciudad": "Barcelona",
    "codigoPostal": "08002",
    "pais": "España",
    "numeroSeguimiento": "ES123456789"
  },
  "metodoPago": "tarjeta",
  "notas": "Entrega con firma",
  "activo": true
}
```

**Estados posibles:**
- `pendiente` - Esperando procesamiento
- `confirmado` - Confirmado por admin
- `enviado` - En tránsito
- `completado` - Entregado
- `cancelado` - Cancelado

---

### 3️⃣ **TICKETS DE SOPORTE** (`tickets`)
Sistema de gestión de consultas y problemas de clientes.

**Estructura JSON:**
```json
{
  "_id": "ticket:SUPPORT-2024-001",
  "type": "ticket",
  "usuarioId": "user:cliente@email.com",
  "nombreCliente": "María López",
  "email": "cliente@email.com",
  "telefono": "+34912345678",
  "asunto": "Producto dañado en la entrega",
  "categoria": "devolucion",
  "prioridad": "alta",
  "estado": "abierto",
  "descripcion": "El producto llegó con el empaque roto y el contenido dañado",
  "fechaCreacion": "2024-04-14T08:30:00Z",
  "fechaActualizacion": "2024-04-14T10:15:00Z",
  "ordenId": "order:2024-001-USER456",
  "productoId": "cumlaude:003",
  "asignadoA": "user:soporte@dermofarm.com",
  "tiempoRespuesta": "30 minutos",
  "resolucion": "pendiente",
  "respuestas": 2,
  "etiquetas": ["urgente", "producto-dañado", "reembolso"]
}
```

**Categorías:**
- `producto-defectuoso` - Producto con defectos
- `no-recibido` - Pedido no recibido
- `devolucion` - Solicitud de devolución
- `consulta-general` - Pregunta general
- `reclamo` - Reclamación formal

**Prioridades:**
- `baja` - Puede esperar
- `media` - Importante
- `alta` - Urgente

---

### 4️⃣ **MENSAJES** (`messages`)
Conversaciones entre usuarios y soporte.

**Estructura JSON:**
```json
{
  "_id": "message:msg-2024-001",
  "type": "message",
  "ticketId": "ticket:SUPPORT-2024-001",
  "usuarioId": "user:cliente@email.com",
  "nombreUsuario": "María López",
  "tipoUsuario": "cliente",
  "contenido": "¿Cuál es la política de devoluciones para productos dañados?",
  "archivo": null,
  "urlArchivo": null,
  "leido": true,
  "fechaCreacion": "2024-04-14T08:35:00Z",
  "respuestaPor": "user:soporte@dermofarm.com",
  "estado": "respondido"
}
```

**Tipos de usuario:**
- `cliente` - Cliente final
- `soporte` - Personal de soporte
- `admin` - Administrador

---

### 5️⃣ **PRODUCTOS** (`products`)
Catálogo de productos disponibles.

**Estructura JSON:**
```json
{
  "_id": "product:sensilis:001",
  "type": "product",
  "codigo": "sensilis:001",
  "nombre": "Sensilis Antiedad Intensivo",
  "marca": "Sensilis",
  "categoria": "Cremas",
  "descripcion": "Crema intensiva antiedad con ingredientes naturales",
  "precio": 32.50,
  "moneda": "EUR",
  "stock": 150,
  "stockMinimo": 10,
  "imagen": "sensilis-crema-antiedad.jpg",
  "activo": true,
  "caracteristicas": [
    "Ingredientes naturales",
    "Ecológico",
    "Cruelty-free",
    "Dermatológicamente testado"
  ],
  "fabricante": "DERMOFARM S.A.U",
  "procedenciaId": "brand:sensilis",
  "fechaAnadido": "2024-01-01T00:00:00Z"
}
```

---

### 6️⃣ **MARCAS** (`brands`)
Información detallada de las marcas DERMOFARM.

**Estructura JSON:**
```json
{
  "_id": "brand:sensilis",
  "type": "brand",
  "nombre": "Sensilis",
  "descripcion": "Cosmética natural y ecológica",
  "historia": "Sensilis es nuestra línea insignia de cosmética natural...",
  "categoria": "Cosmética Natural",
  "color": "#4a9b6d",
  "imagen": "sensilis-brand.jpg",
  "paginaWeb": "https://www.sensilis.com",
  "activa": true,
  "productosPrincipales": 25,
  "paisOrigen": "España",
  "certificaciones": ["ECO", "Cruelty-free", "Dermatológicamente testado"],
  "contacto": {
    "email": "info@sensilis.com",
    "telefono": "+34933000000"
  }
}
```

---

### 7️⃣ **CONTACTOS** (`contacts`)
Mensajes desde el formulario de contacto general.

**Estructura JSON:**
```json
{
  "_id": "contact:contact-2024-001",
  "type": "contact",
  "nombre": "Carlos Rodríguez",
  "email": "carlos@empresa.com",
  "telefono": "+34912345678",
  "asunto": "Consulta sobre distribución",
  "mensaje": "Somos una farmacia interesada en distribuir sus productos...",
  "tipo": "distribuidor",
  "estado": "nuevo",
  "fechaCreacion": "2024-04-14T09:45:00Z",
  "fechaRespuesta": null,
  "respondidoPor": null,
  "notas": "Seguimiento en 48 horas"
}
```

---

## 🔗 RELACIONES ENTRE DATOS

```
USUARIO (1) ──── (N) PEDIDOS
  │
  └──── (N) TICKETS
         │
         └──── (N) MENSAJES

MARCA (1) ──── (N) PRODUCTOS

PEDIDO (1) ──── (N) ITEMS_PEDIDO
  │
  └──── (1) CLIENTE (Usuario)

TICKET (1) ──── (N) MENSAJES
  │
  └──── (1) SOLICITANTE (Usuario)
  └──── (1) ASIGNADO_A (Usuario)
  └──── (1) PEDIDO (Opcional)
```

### Explicación de relaciones:

**Un Usuario puede tener:**
- Múltiples PEDIDOS (1:N)
- Múltiples TICKETS de soporte (1:N)
- Múltiples MENSAJES (1:N)

**Un PEDIDO puede tener:**
- Múltiples PRODUCTOS (1:N)
- Pertenece a UN USUARIO (N:1)

**Un TICKET puede tener:**
- Múltiples MENSAJES (1:N)
- Pertenece a UN USUARIO solicitante (N:1)
- Asignado a UN personal de soporte (N:1)
- Asociado a UN PEDIDO (opcional) (N:1)

**Una MARCA puede tener:**
- Múltiples PRODUCTOS (1:N)

---

## 📋 ÍNDICES RECOMENDADOS

Para optimizar búsquedas, crear índices en CouchDB:

```json
{
  "type": "user",
  "email": true
}

{
  "type": "order",
  "usuarioId": true,
  "estado": true
}

{
  "type": "ticket",
  "usuarioId": true,
  "estado": true,
  "prioridad": true
}

{
  "type": "message",
  "ticketId": true,
  "usuarioId": true
}

{
  "type": "product",
  "codigo": true,
  "marca": true
}
```

---

## 🔐 SEGURIDAD

- Contraseñas: **Hasheadas con bcrypt**
- Emails: **Únicos** en la colección usuarios
- Ids: Formato `tipo:identificador` para evitar conflictos
- Timestamps: ISO 8601 UTC

---

## 📊 CONSULTAS COMUNES

### Obtener todos los pedidos de un usuario:
```
SELECT * FROM orders WHERE usuarioId = "user:cliente@email.com"
```

### Obtener tickets abiertos con prioridad alta:
```
SELECT * FROM tickets WHERE estado = "abierto" AND prioridad = "alta"
```

### Obtener mensajes de un ticket:
```
SELECT * FROM messages WHERE ticketId = "ticket:SUPPORT-2024-001"
```

### Obtener productos de una marca:
```
SELECT * FROM products WHERE marca = "Sensilis"
```

---

## 🚀 PRÓXIMOS PASOS

1. Instalar CouchDB
2. Crear base de datos `dermofarm`
3. Crear vistas/índices
4. Integrar con la aplicación React
5. Implementar CRUD operations

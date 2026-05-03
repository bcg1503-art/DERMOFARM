// Ejemplos de uso de la Base de Datos DERMOFARM
// Importar y usar: import DermofarmDB from './database/DermofarmDB';

import DermofarmDB from '../database/DermofarmDB';

export const dbExamples = {
  
  // ========================
  // EJEMPLOS USUARIOS
  // ========================
  
  crearUsuario: () => {
    const db = new DermofarmDB();
    const nuevoUsuario = db.createUser({
      nombre: 'Juan García',
      email: 'juan@email.com',
      telefono: '+34912345678',
      rol: 'cliente',
      empresa: 'Mi Empresa',
      direccion: 'Calle Principal 123, Barcelona'
    });
    console.log('Usuario creado:', nuevoUsuario);
    return nuevoUsuario;
  },

  obtenerUsuario: () => {
    const db = new DermofarmDB();
    const usuario = db.getUser('juan@email.com');
    console.log('Usuario encontrado:', usuario);
    return usuario;
  },

  todosLosUsuarios: () => {
    const db = new DermofarmDB();
    const usuarios = db.getAllUsers();
    console.log('Total de usuarios:', usuarios.length);
    return usuarios;
  },

  // ========================
  // EJEMPLOS PEDIDOS
  // ========================

  crearPedido: () => {
    const db = new DermofarmDB();
    const nuevoPedido = db.createOrder({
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
    console.log('Pedido creado:', nuevoPedido);
    return nuevoPedido;
  },

  pedidosPorUsuario: () => {
    const db = new DermofarmDB();
    const pedidos = db.getUserOrders('user:juan@email.com');
    console.log('Pedidos del usuario:', pedidos.length);
    return pedidos;
  },

  // ========================
  // EJEMPLOS TICKETS
  // ========================

  crearTicket: () => {
    const db = new DermofarmDB();
    const nuevoTicket = db.createTicket({
      usuarioId: 'user:juan@email.com',
      nombreCliente: 'Juan García',
      email: 'juan@email.com',
      telefono: '+34912345678',
      asunto: 'Producto dañado en la entrega',
      categoria: 'devolucion',
      prioridad: 'alta',
      descripcion: 'El producto llegó con el empaque roto y el contenido dañado',
      ordenId: 'order:2024-001',
      etiquetas: ['urgente', 'producto-dañado']
    });
    console.log('Ticket creado:', nuevoTicket);
    return nuevoTicket;
  },

  ticketsPorUsuario: () => {
    const db = new DermofarmDB();
    const tickets = db.getUserTickets('user:juan@email.com');
    console.log('Tickets del usuario:', tickets.length);
    return tickets;
  },

  ticketsAbiertos: () => {
    const db = new DermofarmDB();
    const tickets = db.getOpenTickets();
    console.log('Tickets abiertos:', tickets.length);
    return tickets;
  },

  // ========================
  // EJEMPLOS MENSAJES
  // ========================

  crearMensaje: () => {
    const db = new DermofarmDB();
    const nuevoMensaje = db.createMessage({
      ticketId: 'ticket:SUPPORT-2024-001',
      usuarioId: 'user:juan@email.com',
      nombreUsuario: 'Juan García',
      tipoUsuario: 'cliente',
      contenido: '¿Cuál es la política de devoluciones?'
    });
    console.log('Mensaje creado:', nuevoMensaje);
    return nuevoMensaje;
  },

  mensajesDelTicket: () => {
    const db = new DermofarmDB();
    const mensajes = db.getTicketMessages('ticket:SUPPORT-2024-001');
    console.log('Mensajes en el ticket:', mensajes.length);
    return mensajes;
  },

  // ========================
  // EJEMPLOS PRODUCTOS
  // ========================

  crearProducto: () => {
    const db = new DermofarmDB();
    const nuevoProducto = db.createProduct({
      codigo: 'sensilis:001',
      nombre: 'Sensilis Antiedad Intensivo',
      marca: 'Sensilis',
      categoria: 'Cremas',
      descripcion: 'Crema intensiva antiedad con ingredientes naturales',
      precio: 32.50,
      stock: 150,
      caracteristicas: ['Ingredientes naturales', 'Ecológico', 'Cruelty-free']
    });
    console.log('Producto creado:', nuevoProducto);
    return nuevoProducto;
  },

  productosPorMarca: () => {
    const db = new DermofarmDB();
    const productos = db.getProductsByMarca('Sensilis');
    console.log('Productos de Sensilis:', productos.length);
    return productos;
  },

  // ========================
  // EJEMPLOS MARCAS
  // ========================

  crearMarca: () => {
    const db = new DermofarmDB();
    const nuevaMarca = db.createBrand({
      nombre: 'Sensilis',
      descripcion: 'Cosmética natural y ecológica',
      categoria: 'Cosmética Natural',
      contacto: {
        email: 'info@sensilis.com',
        telefono: '+34933000000'
      }
    });
    console.log('Marca creada:', nuevaMarca);
    return nuevaMarca;
  },

  // ========================
  // EJEMPLOS CONTACTOS
  // ========================

  crearContacto: () => {
    const db = new DermofarmDB();
    const nuevoContacto = db.createContact({
      nombre: 'Carlos Rodríguez',
      email: 'carlos@empresa.com',
      telefono: '+34912345678',
      asunto: 'Consulta sobre distribución',
      mensaje: 'Somos una farmacia interesada en distribuir sus productos',
      tipo: 'distribuidor'
    });
    console.log('Contacto creado:', nuevoContacto);
    return nuevoContacto;
  },

  // ========================
  // ESTADÍSTICAS
  // ========================

  estadisticas: () => {
    const db = new DermofarmDB();
    const stats = db.getStats();
    console.log('Estadísticas:', stats);
    return stats;
  },

  // ========================
  // EXPORTAR DATOS
  // ========================

  exportarDatos: () => {
    const db = new DermofarmDB();
    const datos = db.exportData();
    console.log('Datos exportados:', datos);
    return datos;
  },

  // ========================
  // CASO DE USO COMPLETO
  // ========================

  casoDeUsoCompleto: () => {
    const db = new DermofarmDB();

    // 1. Crear usuario
    const usuario = db.createUser({
      nombre: 'María López',
      email: 'maria@email.com',
      telefono: '+34987654321',
      rol: 'cliente'
    });
    console.log('1. Usuario creado:', usuario.nombre);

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
      subtotal: 45.00,
      impuesto: 7.50,
      total: 52.50
    });
    console.log('2. Pedido creado:', pedido._id);

    // 3. Crear ticket
    const ticket = db.createTicket({
      usuarioId: usuario._id,
      nombreCliente: usuario.nombre,
      email: usuario.email,
      asunto: 'Consulta sobre entrega',
      categoria: 'consulta-general',
      prioridad: 'media',
      descripcion: '¿Cuándo llegará mi pedido?',
      ordenId: pedido._id
    });
    console.log('3. Ticket creado:', ticket._id);

    // 4. Añadir mensaje
    const mensaje = db.createMessage({
      ticketId: ticket._id,
      usuarioId: usuario._id,
      nombreUsuario: usuario.nombre,
      tipoUsuario: 'cliente',
      contenido: 'He realizado un seguimiento y quiero conocer más detalles'
    });
    console.log('4. Mensaje agregado al ticket');

    // 5. Ver estadísticas
    const stats = db.getStats();
    console.log('5. Estadísticas finales:', stats);

    return { usuario, pedido, ticket, mensaje, stats };
  }
};

// Uso en componentes React:
// import { dbExamples } from './database/DBExamples';
// dbExamples.crearUsuario();
// dbExamples.estadisticas();

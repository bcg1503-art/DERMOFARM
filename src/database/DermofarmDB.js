// Simulador de Base de Datos tipo CouchDB
// Para desarrollo local sin instalar CouchDB

class DermofarmDB {
  constructor() {
    // Usar localStorage o en memoria
    this.storage = typeof window !== 'undefined' ? 
      window.localStorage : 
      new Map();
    this.collections = {
      users: [],
      orders: [],
      tickets: [],
      messages: [],
      products: [],
      brands: [],
      contacts: []
    };
    this.loadFromStorage();
  }

  // =====================
  // USUARIOS
  // =====================
  
  createUser(userData) {
    const user = {
      _id: `user:${userData.email}`,
      type: 'user',
      nombre: userData.nombre,
      email: userData.email,
      password: userData.password || '',
      telefono: userData.telefono || '',
      rol: userData.rol || 'cliente',
      empresa: userData.empresa || '',
      direccion: userData.direccion || '',
      activo: true,
      fechaRegistro: new Date().toISOString(),
      ultimaConexion: new Date().toISOString(),
      preferencias: {
        idioma: 'es',
        notificaciones: true,
        newsletter: true
      }
    };
    
    this.collections.users.push(user);
    this.saveToStorage();
    return user;
  }

  getUser(email) {
    return this.collections.users.find(u => u.email === email);
  }

  getAllUsers() {
    return this.collections.users;
  }

  updateUser(email, updates) {
    const user = this.getUser(email);
    if (user) {
      Object.assign(user, updates);
      user.ultimaConexion = new Date().toISOString();
      this.saveToStorage();
    }
    return user;
  }

  deleteUser(email) {
    this.collections.users = this.collections.users.filter(u => u.email !== email);
    this.saveToStorage();
  }

  // =====================
  // PEDIDOS
  // =====================

  createOrder(orderData) {
    const order = {
      _id: `order:${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: 'order',
      usuarioId: orderData.usuarioId,
      nombreCliente: orderData.nombreCliente,
      email: orderData.email,
      fechaPedido: new Date().toISOString(),
      estado: 'pendiente',
      productos: orderData.productos || [],
      subtotal: orderData.subtotal || 0,
      impuesto: orderData.impuesto || 0,
      total: orderData.total || 0,
      moneda: 'EUR',
      envio: orderData.envio || {},
      metodoPago: orderData.metodoPago || 'tarjeta',
      notas: orderData.notas || '',
      activo: true
    };

    this.collections.orders.push(order);
    this.saveToStorage();
    return order;
  }

  getOrder(orderId) {
    return this.collections.orders.find(o => o._id === orderId);
  }

  getUserOrders(usuarioId) {
    return this.collections.orders.filter(o => o.usuarioId === usuarioId);
  }

  getAllOrders() {
    return this.collections.orders;
  }

  updateOrder(orderId, updates) {
    const order = this.getOrder(orderId);
    if (order) {
      Object.assign(order, updates);
      this.saveToStorage();
    }
    return order;
  }

  // =====================
  // TICKETS DE SOPORTE
  // =====================

  createTicket(ticketData) {
    const ticket = {
      _id: `ticket:SUPPORT-${Date.now()}`,
      type: 'ticket',
      usuarioId: ticketData.usuarioId,
      nombreCliente: ticketData.nombreCliente,
      email: ticketData.email,
      telefono: ticketData.telefono || '',
      asunto: ticketData.asunto,
      categoria: ticketData.categoria || 'consulta-general',
      prioridad: ticketData.prioridad || 'media',
      estado: 'abierto',
      descripcion: ticketData.descripcion,
      fechaCreacion: new Date().toISOString(),
      fechaActualizacion: new Date().toISOString(),
      ordenId: ticketData.ordenId || null,
      respuestas: 0,
      etiquetas: ticketData.etiquetas || []
    };

    this.collections.tickets.push(ticket);
    this.saveToStorage();
    return ticket;
  }

  getTicket(ticketId) {
    return this.collections.tickets.find(t => t._id === ticketId);
  }

  getUserTickets(usuarioId) {
    return this.collections.tickets.filter(t => t.usuarioId === usuarioId);
  }

  getOpenTickets() {
    return this.collections.tickets.filter(t => t.estado === 'abierto');
  }

  getAllTickets() {
    return this.collections.tickets;
  }

  updateTicket(ticketId, updates) {
    const ticket = this.getTicket(ticketId);
    if (ticket) {
      Object.assign(ticket, updates);
      ticket.fechaActualizacion = new Date().toISOString();
      this.saveToStorage();
    }
    return ticket;
  }

  // =====================
  // MENSAJES
  // =====================

  createMessage(messageData) {
    const message = {
      _id: `message:msg-${Date.now()}`,
      type: 'message',
      ticketId: messageData.ticketId,
      usuarioId: messageData.usuarioId,
      nombreUsuario: messageData.nombreUsuario,
      tipoUsuario: messageData.tipoUsuario || 'cliente',
      contenido: messageData.contenido,
      leido: false,
      fechaCreacion: new Date().toISOString()
    };

    this.collections.messages.push(message);
    
    // Actualizar contador de respuestas en ticket
    const ticket = this.getTicket(messageData.ticketId);
    if (ticket) {
      ticket.respuestas = (ticket.respuestas || 0) + 1;
    }

    this.saveToStorage();
    return message;
  }

  getTicketMessages(ticketId) {
    return this.collections.messages.filter(m => m.ticketId === ticketId);
  }

  getAllMessages() {
    return this.collections.messages;
  }

  // =====================
  // PRODUCTOS
  // =====================

  createProduct(productData) {
    const product = {
      _id: `product:${productData.codigo}`,
      type: 'product',
      codigo: productData.codigo,
      nombre: productData.nombre,
      marca: productData.marca,
      categoria: productData.categoria,
      descripcion: productData.descripcion,
      precio: productData.precio,
      stock: productData.stock || 100,
      activo: true,
      caracteristicas: productData.caracteristicas || [],
      fechaAnadido: new Date().toISOString()
    };

    this.collections.products.push(product);
    this.saveToStorage();
    return product;
  }

  getProduct(codigo) {
    return this.collections.products.find(p => p.codigo === codigo);
  }

  getProductsByMarca(marca) {
    return this.collections.products.filter(p => p.marca === marca);
  }

  getAllProducts() {
    return this.collections.products;
  }

  // =====================
  // MARCAS
  // =====================

  createBrand(brandData) {
    const brand = {
      _id: `brand:${brandData.nombre.toLowerCase()}`,
      type: 'brand',
      nombre: brandData.nombre,
      descripcion: brandData.descripcion,
      categoria: brandData.categoria,
      activa: true,
      contacto: brandData.contacto || {}
    };

    this.collections.brands.push(brand);
    this.saveToStorage();
    return brand;
  }

  getBrand(nombre) {
    return this.collections.brands.find(b => b.nombre === nombre);
  }

  getAllBrands() {
    return this.collections.brands;
  }

  // =====================
  // CONTACTOS
  // =====================

  createContact(contactData) {
    const contact = {
      _id: `contact:contact-${Date.now()}`,
      type: 'contact',
      nombre: contactData.nombre,
      email: contactData.email,
      telefono: contactData.telefono || '',
      asunto: contactData.asunto,
      mensaje: contactData.mensaje,
      tipo: contactData.tipo || 'general',
      estado: 'nuevo',
      fechaCreacion: new Date().toISOString(),
      notas: ''
    };

    this.collections.contacts.push(contact);
    this.saveToStorage();
    return contact;
  }

  getAllContacts() {
    return this.collections.contacts;
  }

  // =====================
  // ALMACENAMIENTO
  // =====================

  saveToStorage() {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('dermofarm_db', JSON.stringify(this.collections));
      } catch (error) {
        console.log('LocalStorage full, using in-memory storage');
      }
    }
  }

  loadFromStorage() {
    if (typeof window !== 'undefined') {
      try {
        const data = localStorage.getItem('dermofarm_db');
        if (data) {
          this.collections = JSON.parse(data);
        }
      } catch (error) {
        console.log('Using empty database');
      }
    }
  }

  // =====================
  // UTILIDADES
  // =====================

  getStats() {
    return {
      usuarios: this.collections.users.length,
      pedidos: this.collections.orders.length,
      tickets: this.collections.tickets.length,
      mensajes: this.collections.messages.length,
      productos: this.collections.products.length,
      marcas: this.collections.brands.length,
      contactos: this.collections.contacts.length
    };
  }

  exportData() {
    return JSON.stringify(this.collections, null, 2);
  }

  clearAll() {
    this.collections = {
      users: [],
      orders: [],
      tickets: [],
      messages: [],
      products: [],
      brands: [],
      contacts: []
    };
    this.saveToStorage();
  }
}

// Instancia global
const db = new DermofarmDB();

// Exportar para uso en módulos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DermofarmDB;
}

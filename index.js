// server.js

const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs').promises;

// Cargar variables de entorno
dotenv.config();

const app = express();
const port = 3002;

app.use(cors());

// Middleware para habilitar el manejo de JSON y datos de formulario
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configurar transporte de email con Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS
  }
});

// Endpoint para enviar email de restablecimiento de contraseña
app.post('/api/send-reset-email', async (req, res) => {
  try {
    const { email, nombre, resetToken, resetLink } = req.body;

    if (!email || !resetToken || !resetLink) {
      return res.status(400).json({ error: 'Faltan parámetros requeridos' });
    }

    console.log('📧 Email reset solicitado para:', email);
    console.log('🔗 Reset link:', resetLink);
    console.log('🔐 Token:', resetToken);

    // Verificar si tenemos credenciales de Gmail
    const hasGmailCreds = process.env.GMAIL_USER && process.env.GMAIL_PASS;

    if (!hasGmailCreds) {
      console.log('⚠️  No hay credenciales de Gmail. Simulando envío...');
      return res.status(200).json({ 
        success: true, 
        message: 'Email enviado exitosamente (simulado - sin credenciales)',
        link: resetLink 
      });
    }

    // Enviar email real con Gmail
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: email,
      subject: '🔐 Restablece tu contraseña - DERMOFARM',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #1e40af 0%, #0d9488 100%); padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0;">🔐 DERMOFARM</h1>
            <p style="color: rgba(255,255,255,0.9); margin: 5px 0 0 0;">Restablecer Contraseña</p>
          </div>
          
          <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px;">
            <p style="color: #374151; font-size: 16px;">Hola <strong>${nombre || 'Usuario'}</strong>,</p>
            
            <p style="color: #374151; line-height: 1.6;">
              Hemos recibido una solicitud para restablecer tu contraseña de DERMOFARM. 
              Si no fue por ti, ignora este email.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetLink}" style="
                background: linear-gradient(135deg, #1e40af 0%, #0d9488 100%);
                color: white;
                padding: 12px 40px;
                text-decoration: none;
                border-radius: 6px;
                font-weight: bold;
                display: inline-block;
              ">
                ✅ Restablecer Contraseña
              </a>
            </div>
            
            <p style="color: #6b7280; font-size: 12px; text-align: center;">
              O copia este link en tu navegador:<br/>
              <code style="background: #e5e7eb; padding: 8px 12px; border-radius: 4px; word-break: break-all;">
                ${resetLink}
              </code>
            </p>
            
            <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 4px;">
              <p style="color: #92400e; margin: 0; font-size: 14px;">
                <strong>⏰ Importante:</strong> Este link expira en <strong>1 hora</strong>.
              </p>
            </div>
            
            <p style="color: #6b7280; font-size: 13px; border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 20px;">
              Si tienes problemas, contacta a nuestro equipo de soporte en support@dermofarm.com
            </p>
          </div>
          
          <div style="background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; font-size: 12px; border-radius: 0 0 8px 8px;">
            <p style="margin: 0;">© 2024 DERMOFARM S.A.U. Todos los derechos reservados.</p>
            <p style="margin: 5px 0 0 0;">Rubí, España</p>
          </div>
        </div>
      `
    };

    console.log('🚀 Enviando email real con Gmail...');
    await transporter.sendMail(mailOptions);
    console.log('✅ Email enviado exitosamente a:', email);

    res.status(200).json({ 
      success: true, 
      message: 'Email enviado exitosamente' 
    });
  } catch (error) {
    console.error('❌ Error al enviar email:', error.message);
    res.status(500).json({ 
      error: 'Error al enviar el email: ' + error.message,
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Controlador para leer el contenido del archivo
app.post('/api/test/', async (req, res) => {
    try {
        const { jsx, css, js } = req.body;

        const jsxContent = await readFileContent(jsx);
        const cssContent = await readFileContent(css);
        const jsContent = await readFileContent(js);
    
        const result = {
          jsx: jsxContent,
          css: cssContent,
          js: jsContent,
        };
    
        res.status(200).json(result);
      } catch (error) {
        console.error('Error al leer los archivos:', error);
        res.status(500).send('Error interno del servidor');
      }
});

async function readFileContent(filePath) {
    try {
    // Ruta al archivo en el servidor
    const ini = './src/editor/test'

      const fullPath = path.resolve(__dirname, ini + filePath);
      const content = await fs.readFile(fullPath, 'utf-8');
      return content;
    } catch (error) {
      console.error(`Error al leer el archivo ${filePath}:`, error);
      return null;
    }
  }
  

// Controlador para modificar el contenido del archivo
app.put('/api/test', async (req, res) => {
    try {
      const { paths, content } = req.body;

      // Verificar que paths y content estén presentes en la solicitud
      if (!paths || !content) {
        res.status(400).send('Solicitud malformada: se requieren paths y contenido');
        return;
      }
  
      // Iterar sobre cada par de path y contenido y realizar la escritura
      const writePromises = paths.map(async (filePath, index) => {
        const fullPath = path.resolve(__dirname, `./src/editor/test/${filePath}`);
        await fs.writeFile(fullPath, content[index], 'utf-8');
      });
  
      // Esperar a que todas las escrituras se completen antes de responder
      await Promise.all(writePromises);
  
      res.status(200).send('Cambios guardados con éxito');
    } catch (error) {
      console.error('Error al modificar el archivo:', error);
      res.status(500).send('Error interno del servidor');
    }
  });




// Inicia el servidor
app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
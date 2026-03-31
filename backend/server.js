import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toLocaleTimeString()} - ${req.method} ${req.path}`);
  next();
});

// ============================================
// API Routes (Backend)
// ============================================

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV
  });
});

// Contact Form Handler
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Validación básica
  if (!name || !email || !message) {
    return res.status(400).json({
      status: 'error',
      message: 'Todos los campos son requeridos'
    });
  }

  // Validación email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      status: 'error',
      message: 'Email inválido'
    });
  }

  // Validación mensaje
  if (message.trim().length < 10) {
    return res.status(400).json({
      status: 'error',
      message: 'El mensaje debe tener al menos 10 caracteres'
    });
  }

  // Log del mensaje (en producción, guardarías en base de datos)
  console.log('📧 Nuevo mensaje recibido:');
  console.log(`   Nombre: ${name}`);
  console.log(`   Email: ${email}`);
  console.log(`   Mensaje: ${message}`);

  // Respuesta exitosa
  res.json({
    status: 'success',
    message: '¡Mensaje enviado exitosamente!',
    data: {
      name,
      email,
      receivedAt: new Date().toISOString()
    }
  });
});

// Portfolio Data API (ejemplo de datos)
app.get('/api/portfolio', (req, res) => {
  res.json({
    name: 'Mi Portafolio',
    title: 'Desarrollador Full Stack',
    description: 'Portfolio profesional narrativo',
    skills: ['React', 'JavaScript', 'CSS3', 'Node.js', 'Git'],
    projects: [
      {
        id: 1,
        title: 'E-Commerce Dashboard',
        description: 'Panel administrativo interactivo',
        technologies: ['React', 'JavaScript', 'CSS', 'Node.js']
      },
      {
        id: 2,
        title: 'Blog Colaborativo',
        description: 'Plataforma de publicación',
        technologies: ['React', 'CSS', 'Git']
      }
    ]
  });
});

// ============================================
// Frontend Static Files (Desarrollo + Producción)
// ============================================

if (NODE_ENV === 'production') {
  // En producción, sirve archivos compilados
  const distPath = path.join(__dirname, '../dist');
  app.use(express.static(distPath));

  // SPA fallback - redirige a index.html para rutas no encontradas
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  // En desarrollo, sirve desde Vite (proxy)
  // El frontend corre en puerto 5173
  app.get('/', (req, res) => {
    res.json({
      message: '🚀 Backend corriendo en desarrollo',
      frontend: 'http://localhost:5173',
      api: 'http://localhost:3000/api',
      note: 'Frontend se está sirviendo desde Vite en puerto 5173'
    });
  });

  // Ruta de debug para desarrollo
  app.get('/api/debug', (req, res) => {
    res.json({
      environment: 'development',
      port: PORT,
      frontend_url: 'http://localhost:5173',
      backend_url: `http://localhost:${PORT}/api`,
      available_endpoints: [
        'GET  /api/health',
        'GET  /api/portfolio',
        'POST /api/contact',
        'GET  /api/debug'
      ]
    });
  });
}

// ============================================
// Error Handling
// ============================================

// 404 - Not Found
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Ruta no encontrada: ${req.method} ${req.path}`,
    available_routes: [
      'GET  /api/health',
      'GET  /api/portfolio',
      'POST /api/contact',
      NODE_ENV === 'development' ? 'GET  /api/debug' : null
    ].filter(Boolean)
  });
});

// Error general
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(500).json({
    status: 'error',
    message: NODE_ENV === 'development' ? err.message : 'Error interno del servidor'
  });
});

// ============================================
// Server Startup
// ============================================

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   🚀 PORTFOLIO BACKEND - CORRIENDO     ║
╠════════════════════════════════════════╣
║ Backend:  http://localhost:${PORT}         ║
║ Frontend: http://localhost:5173        ║
║ Ambiente: ${NODE_ENV.toUpperCase()}                        ║
╠════════════════════════════════════════╣
║ Endpoints disponibles:                 ║
║ • GET  /api/health                     ║
║ • GET  /api/portfolio                  ║
║ • POST /api/contact                    ║
${NODE_ENV === 'development' ? '║ • GET  /api/debug                      ║' : ''}
╚════════════════════════════════════════╝
  `);
});

export default app;

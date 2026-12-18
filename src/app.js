const express = require('express');
const logger = require('./middlewares/logger');
const incidenciasRoutes = require('./routes/incidenciasRoutes');

const app = express();

// Middlewares globales
app.use(express.json());
app.use(logger);

// Endpoint de salud
app.get('/api/health', (req, res) => {
  res.status(200).json({
    servicio: 'incidencias-api',
    estado: 'OK',
    timestamp: new Date().toISOString()
  });
});

// Rutas del recurso
app.use('/api/incidencias', incidenciasRoutes);

// Manejador para rutas inexistentes (404 en JSON)
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    ruta: req.originalUrl
  });
});

module.exports = app;
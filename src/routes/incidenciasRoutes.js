const express = require('express');
const router = express.Router();
const {
  listarIncidencias,
  obtenerIncidenciaPorId,
  crearIncidencia,
  actualizarIncidencia
} = require('../controllers/incidenciasController');

router.get('/', listarIncidencias);
router.get('/:id', obtenerIncidenciaPorId);
router.post('/', crearIncidencia);
router.put('/:id', actualizarIncidencia);

module.exports = router;
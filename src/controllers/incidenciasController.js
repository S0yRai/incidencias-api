const {
  incidencias,
  CATEGORIAS_VALIDAS,
  PRIORIDADES_VALIDAS,
  ESTADOS_VALIDOS
} = require('../data/incidenciasData');

// GET /api/incidencias (con filtro opcional ?estado= o ?categoria=)
const listarIncidencias = (req, res) => {
  const { estado, categoria } = req.query;
  let resultado = [...incidencias];

  if (estado) {
    resultado = resultado.filter(
      (inc) => inc.estado.toLowerCase() === estado.toLowerCase()
    );
  }

  if (categoria) {
    resultado = resultado.filter(
      (inc) => inc.categoria.toLowerCase() === categoria.toLowerCase()
    );
  }

  res.status(200).json(resultado);
};

// GET /api/incidencias/:id
const obtenerIncidenciaPorId = (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'El ID debe ser numérico' });
  }

  const incidencia = incidencias.find((inc) => inc.id === id);

  if (!incidencia) {
    return res.status(404).json({ error: `Incidencia con ID ${id} no encontrada` });
  }

  res.status(200).json(incidencia);
};

// POST /api/incidencias
const crearIncidencia = (req, res) => {
  const { titulo, categoria, prioridad } = req.body;
  const errores = [];

  if (!titulo || typeof titulo !== 'string' || titulo.trim().length < 5) {
    errores.push('El título es obligatorio y debe tener al menos 5 caracteres.');
  }

  if (!categoria || !CATEGORIAS_VALIDAS.includes(categoria)) {
    errores.push(`Categoría inválida. Valores permitidos: ${CATEGORIAS_VALIDAS.join(', ')}.`);
  }

  if (!prioridad || !PRIORIDADES_VALIDAS.includes(prioridad)) {
    errores.push(`Prioridad inválida. Valores permitidos: ${PRIORIDADES_VALIDAS.join(', ')}.`);
  }

  if (errores.length > 0) {
    return res.status(400).json({
      error: 'Error de validación en los datos enviados',
      detalles: errores
    });
  }

  const nuevoId = incidencias.length > 0
    ? incidencias[incidencias.length - 1].id + 1
    : 1;

  const nuevaIncidencia = {
    id: nuevoId,
    codigo: `INC-${String(nuevoId).padStart(3, '0')}`,
    titulo: titulo.trim(),
    categoria,
    prioridad,
    estado: 'abierta', // Siempre inicia como "abierta" según el requerimiento
    fechaRegistro: new Date().toISOString()
  };

  incidencias.push(nuevaIncidencia);
  res.status(201).json(nuevaIncidencia);
};

// PUT /api/incidencias/:id
const actualizarIncidencia = (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'El ID debe ser numérico' });
  }

  const index = incidencias.findIndex((inc) => inc.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Incidencia con ID ${id} no encontrada` });
  }

  const { prioridad, estado } = req.body;
  const errores = [];

  if (prioridad === undefined && estado === undefined) {
    return res.status(400).json({
      error: 'Debes enviar al menos prioridad o estado para actualizar.'
    });
  }

  if (prioridad !== undefined && !PRIORIDADES_VALIDAS.includes(prioridad)) {
    errores.push(`Prioridad inválida. Valores permitidos: ${PRIORIDADES_VALIDAS.join(', ')}.`);
  }

  if (estado !== undefined && !ESTADOS_VALIDOS.includes(estado)) {
    errores.push(`Estado inválido. Valores permitidos: ${ESTADOS_VALIDOS.join(', ')}.`);
  }

  if (errores.length > 0) {
    return res.status(400).json({
      error: 'Error de validación en la actualización',
      detalles: errores
    });
  }

  if (prioridad !== undefined) {
    incidencias[index].prioridad = prioridad;
  }

  if (estado !== undefined) {
    incidencias[index].estado = estado;
  }

  res.status(200).json(incidencias[index]);
};

module.exports = {
  listarIncidencias,
  obtenerIncidenciaPorId,
  crearIncidencia,
  actualizarIncidencia
};
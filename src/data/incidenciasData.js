const CATEGORIAS_VALIDAS = ['red', 'software', 'hardware'];
const PRIORIDADES_VALIDAS = ['baja', 'media', 'alta'];
const ESTADOS_VALIDOS = ['abierta', 'resuelta'];

let incidencias = [
  {
    id: 1,
    codigo: 'INC-001',
    titulo: 'Caida de red en el laboratorio 2',
    categoria: 'red',
    prioridad: 'alta',
    estado: 'abierta',
    fechaRegistro: '2026-12-18T08:30:00.000Z'
  },
  {
    id: 2,
    codigo: 'INC-002',
    titulo: 'No abre el programa de diseño',
    categoria: 'software',
    prioridad: 'media',
    estado: 'resuelta',
    fechaRegistro: '2026-12-18T09:00:00.000Z'
  }
];

module.exports = {
  incidencias,
  CATEGORIAS_VALIDAS,
  PRIORIDADES_VALIDAS,
  ESTADOS_VALIDOS
};
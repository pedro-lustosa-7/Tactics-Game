// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const fighter = {};

/// Propriedades iniciais
Object.defineProperties( fighter, {
  // Desarmado
  unarmed: {
    value: 5, writable: true, enumerable: true
  },
  // Espadas
  swords: {
    value: 2, writable: true, enumerable: true
  },
  // Clavas
  clubs: {
    value: 4, writable: true, enumerable: true
  },
  // Machados
  axes: {
    value: 3, writable: true, enumerable: true
  },
  // Lanças
  spears: {
    value: 4, writable: true, enumerable: true
  },
  // Escudos
  shields: {
    value: 3, writable: true, enumerable: true
  },
  // Fundas
  slings: {
    value: 1, writable: true, enumerable: true
  },
  // Arcos
  bows: {
    value: 2, writable: true, enumerable: true
  },
  // Bestas
  crossbows: {
    value: 4, writable: true, enumerable: true
  }
} );

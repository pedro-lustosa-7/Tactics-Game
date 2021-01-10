// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const fighter = {};

/// Propriedades iniciais
Object.defineProperties( fighter, {
  // Armas
  weapons: {
    value: {
      melee: {
        unarmed: 5, swords: 2, clubs: 4, axes: 3, spears: 4, shields: 3
      },
      ranged: {
        slings: 1, bows: 2, crossbows: 4
      }
    },
    enumerable: true
  }
} );

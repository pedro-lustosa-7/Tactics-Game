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
        unarmed: 5, club: 4, sword: 2, axe: 3, spear: 4, shield: 3
      },
      ranged: {
        sling: 1, bow: 2, crossbow: 4
      }
    },
    enumerable: true
  }
} );

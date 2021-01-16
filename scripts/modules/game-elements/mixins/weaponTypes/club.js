// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const club = {};

/// Propriedades iniciais
Object.defineProperties( club, {
  // Ataques
  attacks: {
    value: {
      bash: {
        source: 'club', damageType: 'contusion'
      },
    },
    enumerable: true
  }
} );

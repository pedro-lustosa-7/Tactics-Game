// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const channeler = {};

/// Propriedades iniciais
Object.defineProperties( channeler, {
  // Arcanos
  arcana: {
    value: {
      metoth: 0, enoth: 0, powth: 0, voth: 0, faoth: 0
    },
    writable: true, enumerable: true
  },
  // Mana
  mana: {
    value: {
      base: {}, current: {}
    },
    writable: true, enumerable: true
  },
  // Define configurações iniciais de canalizadores
  init: {
    value: function () {
      // Identificadores
      var [ arcana, mana, totalMana ] = [ this.arcana, this.mana, 0 ];

      // Determinação do mana original
      for( let arcanaName in arcana ) {
        mana.base[ arcanaName ] = mana.current[ arcanaName ] = Math.abs( arcana[ arcanaName ] ) * 4;
        totalMana = Math.max( totalMana, mana.base[ arcanaName ] );
      }

      mana.base.total = mana.current.total = totalMana;
    },
    writable: true, enumerable: true
  }
} );

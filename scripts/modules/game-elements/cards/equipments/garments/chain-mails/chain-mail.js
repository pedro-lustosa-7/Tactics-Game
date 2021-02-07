// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ChainMail = function ( config ) {
  // Superconstrutor
  m.Garment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( ChainMail, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.Garment.init( garment );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( garment instanceof ChainMail );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = garment.content.typeset;

      /// Peso
      typeset.weight = 'medium';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      garment.content.stats.effectivity.current = {
        // Defesas
        defenses: [ {
          name: 'cover',
          modifier: 4
        } ],
        // Resistências
        resistances: {
          concussion: 0, piercing: 2, slashing: 4
        }
      }
    }
  }
} );

/// Propriedades do protótipo
ChainMail.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: ChainMail }
} );

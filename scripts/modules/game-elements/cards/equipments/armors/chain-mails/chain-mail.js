// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ChainMail = function ( config ) {
  // Superconstrutor
  m.Armor.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( ChainMail, {
  // Iniciação de propriedades
  init: {
    value: function ( armor ) {
      // Chama 'init' ascendente
      m.Armor.init( armor );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( armor instanceof ChainMail );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = armor.content.typeset;

      /// Peso
      typeset.weight = 'medium';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      armor.content.stats.effectivity.current = {
        // Defesas
        defenses: [ {
          name: 'cover',
          modifier: 4
        } ],
        // Resistências
        resistances: {
          concussion: 0, piercing: 2, slashing: 5
        }
      }
    }
  }
} );

/// Propriedades do protótipo
ChainMail.prototype = Object.create( m.Armor.prototype, {
  // Construtor
  constructor: { value: ChainMail }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Gambeson = function ( config ) {
  // Superconstrutor
  m.Armor.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Gambeson, {
  // Iniciação de propriedades
  init: {
    value: function ( armor ) {
      // Chama 'init' ascendente
      m.Armor.init( armor );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( armor instanceof Gambeson );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = armor.content.typeset;

      /// Peso
      typeset.weight = 'light';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      armor.content.stats.effectivity.current = {
        // Defesas
        defenses: [ {
          name: 'cover',
          modifier: 6
        } ],
        // Resistências
        resistances: {
          concussion: 3, piercing: 1, slashing: 2
        }
      }
    }
  }
} );

/// Propriedades do protótipo
Gambeson.prototype = Object.create( m.Armor.prototype, {
  // Construtor
  constructor: { value: Gambeson }
} );

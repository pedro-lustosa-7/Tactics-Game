// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Brigandine = function ( config ) {
  // Superconstrutor
  m.Armor.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Brigandine, {
  // Iniciação de propriedades
  init: {
    value: function ( armor ) {
      // Chama 'init' ascendente
      m.Armor.init( armor );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( armor instanceof Brigandine );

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
          concussion: 2, piercing: 4, slashing: 5
        }
      }
    }
  }
} );

/// Propriedades do protótipo
Brigandine.prototype = Object.create( m.Armor.prototype, {
  // Construtor
  constructor: { value: Brigandine }
} );

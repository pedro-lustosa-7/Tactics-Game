// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ScaleArmor = function ( config ) {
  // Superconstrutor
  m.Armor.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( ScaleArmor, {
  // Iniciação de propriedades
  init: {
    value: function ( armor ) {
      // Chama 'init' ascendente
      m.Armor.init( armor );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( armor instanceof ScaleArmor );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = armor.content.typeset;

      /// Peso
      typeset.weight = 'medium';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      armor.content.stats.effectivity.current = {
        // Defesas
        defenses: [ {
          name: 'cover',
          modifier: 5
        } ],
        // Resistências
        resistances: {
          concussion: 1, piercing: 3, slashing: 5
        }
      }
    }
  }
} );

/// Propriedades do protótipo
ScaleArmor.prototype = Object.create( m.Armor.prototype, {
  // Construtor
  constructor: { value: ScaleArmor }
} );

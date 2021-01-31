// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const PlateArmor = function ( config ) {
  // Superconstrutor
  m.Armor.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( PlateArmor, {
  // Iniciação de propriedades
  init: {
    value: function ( armor ) {
      // Chama 'init' ascendente
      m.Armor.init( armor );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( armor instanceof PlateArmor );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = armor.content.typeset;

      /// Peso
      typeset.weight = 'heavy';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      armor.content.stats.effectivity.current = {
        // Defesas
        defenses: [ {
          name: 'cover',
          modifier: 8
        } ],
        // Resistências
        resistances: {
          concussion: 2, piercing: 5, slashing: 7
        }
      }
    }
  }
} );

/// Propriedades do protótipo
PlateArmor.prototype = Object.create( m.Armor.prototype, {
  // Construtor
  constructor: { value: PlateArmor }
} );

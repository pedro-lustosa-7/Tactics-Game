// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ScaleArmor = function ( config ) {
  // Superconstrutor
  m.Garment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( ScaleArmor, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.Garment.init( garment );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( garment instanceof ScaleArmor );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = garment.content.typeset;

      /// Peso
      typeset.weight = 'medium';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      garment.content.stats.effectivity.current = {
        // Defesas
        defenses: [ {
          name: 'cover',
          modifier: 5
        } ],
        // Resistências
        resistances: {
          concussion: 1, piercing: 3, slashing: 4
        }
      }
    }
  }
} );

/// Propriedades do protótipo
ScaleArmor.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: ScaleArmor }
} );

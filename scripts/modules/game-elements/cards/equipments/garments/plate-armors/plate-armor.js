// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const PlateArmor = function ( config ) {
  // Superconstrutor
  m.Garment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( PlateArmor, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.Garment.init( garment );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( garment instanceof PlateArmor );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = garment.content.typeset;

      /// Peso
      typeset.weight = 'heavy';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      garment.content.stats.effectivity.current = {
        // Defesas
        defenses: [ {
          name: 'cover',
          modifier: 8
        } ],
        // Resistências
        resistances: {
          concussion: 2, piercing: 5, slashing: 6
        }
      }
    }
  }
} );

/// Propriedades do protótipo
PlateArmor.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: PlateArmor }
} );

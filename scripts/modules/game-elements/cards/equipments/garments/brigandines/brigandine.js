// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Brigandine = function ( config ) {
  // Superconstrutor
  m.Garment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Brigandine, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.Garment.init( garment );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( garment instanceof Brigandine );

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
          concussion: 2, piercing: 4, slashing: 5
        }
      }
    }
  }
} );

/// Propriedades do protótipo
Brigandine.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: Brigandine }
} );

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
        // Cobertura
        coverage: 6,
        // Resistências
        resistances: {
          // Físicas
          concussion: 0, pierce: 2, slash: 4,
          // Energéticas
          fire: 0, shock: 0, mana: 0,
          // Astrais
          ether: 0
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

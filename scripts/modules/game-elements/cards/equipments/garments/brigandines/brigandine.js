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
      if( m.app.isInDevelopment ) m.oAssert( garment instanceof Brigandine );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = garment.content.typeset;

      /// Peso
      typeset.weight = 'medium';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      garment.content.stats.effectivity.current = {
        // Cobertura
        coverage: 4,
        // Condutividade
        conductivity: 1,
        // Resistências
        resistances: {
          // Físicas
          concussion: 2, pierce: 4, slash: 5,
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
Brigandine.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: Brigandine }
} );

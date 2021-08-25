// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Gambeson = function ( config ) {
  // Superconstrutor
  m.Garment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Gambeson, {
  // Iniciação de propriedades
  init: {
    value: function ( garment ) {
      // Chama 'init' ascendente
      m.Garment.init( garment );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( garment instanceof Gambeson );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = garment.content.typeset;

      /// Peso
      typeset.weight = 'light';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      garment.content.stats.effectivity.current = {
        // Cobertura
        coverage: 6,
        // Condutividade
        conductivity: 0,
        // Resistências
        resistances: {
          // Físicas
          concussion: 3, pierce: 1, slash: 2,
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
Gambeson.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: Gambeson }
} );

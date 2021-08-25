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
      if( m.app.isInDevelopment ) m.oAssert( garment instanceof ScaleArmor );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = garment.content.typeset;

      /// Peso
      typeset.weight = 'medium';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      garment.content.stats.effectivity.current = {
        // Cobertura
        coverage: 5,
        // Condutividade
        conductivity: 1,
        // Resistências
        resistances: {
          // Físicas
          concussion: 1, pierce: 3, slash: 4,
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
ScaleArmor.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: ScaleArmor }
} );

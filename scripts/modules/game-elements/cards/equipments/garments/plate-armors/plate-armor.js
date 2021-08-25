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
      if( m.app.isInDevelopment ) m.oAssert( garment instanceof PlateArmor );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = garment.content.typeset;

      /// Peso
      typeset.weight = 'heavy';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      garment.content.stats.effectivity.current = {
        // Cobertura
        coverage: 8,
        // Condutividade
        conductivity: 2,
        // Resistências
        resistances: {
          // Físicas
          concussion: 2, pierce: 5, slash: 6,
          // Energéticas
          fire: 0, shock: 2, mana: 0,
          // Astrais
          ether: 0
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

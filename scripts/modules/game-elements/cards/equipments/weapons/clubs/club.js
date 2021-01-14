// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Club = function ( config ) {
  // Identificadores


  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo


  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do protótipo
Object.oCreate( Club, m.Weapon );

/// Propriedades de 'content.stats.effectivity.attacks'
Object.defineProperties( Club.prototype.content.stats.effectivity.attacks, {
  // Bater
  bash: {
    value: {
      source: 'club', damageType: 'contusion'
    },
    writable: true, enumerable: true
  }
} );

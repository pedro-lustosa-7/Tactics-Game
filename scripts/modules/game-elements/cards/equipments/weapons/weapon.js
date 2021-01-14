// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Weapon = function ( config ) {
  // Identificadores
  var [ content, typeset ] = [ this.content, this.content.typeset ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ 'no-handed', 'one-handed', 'two-handed', 'multi-handed' ].includes( typeset.wielding ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  // Superconstrutor
  m.Equipment.call( this, config );
}

/// Propriedades do protótipo
Object.oCreate( Weapon, m.Equipment );

/// Propriedades de 'content.typeset'
Object.defineProperties( Weapon.prototype.content.typeset, {
  // Empunhadura
  wielding: {
    value: '', writable: true, enumerable: true
  },
  // Uso
  usage: {
    value: 'weapon', writable: true, enumerable: true
  },
  // Vinculamento
  attachability: {
    value: [ 'humanoid' ], writable: true, enumerable: true
  },
  // Vigência
  availability: {
    value: 'dynamic', enumerable: true
  }
} );

/// Propriedades de 'content.stats.effectivity'
Object.defineProperties( Weapon.prototype.content.stats.effectivity, {
  // Ataques
  attacks: {
    value: {}, writable: true, enumerable: true
  },
  // Defesas
  defenses: {
    value: {}, writable: true, enumerable: true
  }
} );

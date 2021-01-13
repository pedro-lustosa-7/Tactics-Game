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
    m.oAssert( [ 'sword', 'club', 'axe', 'spear', 'shield', 'sling', 'bow', 'crossbow' ].includes( typeset.role.name ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Tipagem
  { let role = typeset.role;

    // Tipo da função
    role.type =
      ( function () {
        switch( role.name ) {
          case 'sword':
          case 'club':
          case 'axe':
          case 'spear':
            return 'melee';
          case 'sling':
          case 'bow':
          case 'crossbow':
            return 'ranged';
        }
      } )();
  }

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
  // Função
  role: {
    value: {}, writable: true, enumerable: true
  },
  // Aparato
  equipage: {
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

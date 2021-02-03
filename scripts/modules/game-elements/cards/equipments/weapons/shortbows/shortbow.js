// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Shortbow = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Shortbow, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Shortbow );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'two-handed';

      /// Peso
      typeset.weight = 'light';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'bow';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 10;

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'shoot',
          modifier: 0,
          damage: {
            piercing: 1
          },
          penetration: 0,
          recovery: 5,
          range: 'R0'
        }, {
          name: 'bash',
          modifier: 0,
          damage: {
            concussion: 1
          },
          penetration: 0,
          recovery: 0,
          range: 'M0'
        } ],
        // Defesas
        defenses: [ {
          name: 'block',
          modifier: -1,
          recovery: 0
        }, {
          name: 'repel',
          modifier: -1,
          recovery: 0
        } ],
        // Resistências
        resistances: {}
      }
    }
  }
} );

/// Propriedades do protótipo
Shortbow.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Shortbow }
} );

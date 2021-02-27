// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Gladius = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Gladius, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Gladius );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'light';

      /// Empunhadura
      typeset.wielding = 'one-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'sword';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 21;

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'cut',
          modifier: 2,
          damage: {
            slashing: 3
          },
          penetration: 0,
          recovery: 4,
          range: 'M1'
        }, {
          name: 'thrust',
          modifier: 1,
          damage: {
            piercing: 2
          },
          penetration: 0,
          recovery: 5,
          range: 'M1'
        } ],
        // Defesas
        defenses: [ {
          name: 'block',
          modifier: 2,
          recovery: 0
        }, {
          name: 'repel',
          modifier: 1,
          recovery: 0
        } ],
        // Resistências
        resistances: {}
      }
    }
  }
} );

/// Propriedades do protótipo
Gladius.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Gladius }
} );

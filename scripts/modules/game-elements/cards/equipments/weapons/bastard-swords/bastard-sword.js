// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const BastardSword = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( BastardSword, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof BastardSword );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'light';

      /// Empunhadura
      typeset.wielding = 'multi-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'sword';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 32;

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'cut',
          modifier: 1,
          damage: {
            slashing: 5
          },
          penetration: 0,
          recovery: 3,
          range: 'M2'
        }, {
          name: 'thrust',
          modifier: 0,
          damage: {
            piercing: 3
          },
          penetration: 0,
          recovery: 4,
          range: 'M2'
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
BastardSword.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: BastardSword }
} );

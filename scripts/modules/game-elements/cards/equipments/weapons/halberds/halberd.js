// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Halberd = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Halberd, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Halberd );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'two-handed';

      /// Peso
      typeset.weight = 'medium';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'spear';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 24;

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'thrust',
          modifier: 0,
          damage: {
            piercing: 4
          },
          penetration: 0,
          recovery: 3,
          range: 'M4'
        }, {
          name: 'cut',
          modifier: 1,
          damage: {
            slashing: 4
          },
          penetration: 2,
          recovery: 3,
          range: 'M4'
        } ],
        // Defesas
        defenses: [ {
          name: 'block',
          modifier: 0,
          recovery: 0
        }, {
          name: 'repel',
          modifier: 0,
          recovery: 0
        } ],
        // Resistências
        resistances: {}
      }
    }
  }
} );

/// Propriedades do protótipo
Halberd.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Halberd }
} );

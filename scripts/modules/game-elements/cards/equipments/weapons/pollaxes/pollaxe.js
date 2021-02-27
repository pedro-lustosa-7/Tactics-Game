// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Pollaxe = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Pollaxe, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Pollaxe );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'medium';

      /// Empunhadura
      typeset.wielding = 'multi-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'axe';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 21;

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'cut',
          modifier: 0,
          damage: {
            slashing: 4
          },
          penetration: 1,
          recovery: 3,
          range: 'M3'
        }, {
          name: 'thrust',
          modifier: 0,
          damage: {
            piercing: 3
          },
          penetration: 0,
          recovery: 3,
          range: 'M3'
        }, {
          name: 'bash',
          modifier: 0,
          damage: {
            concussion: 3
          },
          penetration: 0,
          recovery: 3,
          range: 'M3'
        } ],
        // Defesas
        defenses: [ {
          name: 'block',
          modifier: 1,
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
Pollaxe.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Pollaxe }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Pike = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Pike, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Pike );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'two-handed';

      /// Peso
      typeset.weight = 'heavy';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'spear';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 15;

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'thrust',
          modifier: -1,
          damage: {
            piercing: 5
          },
          penetration: 0,
          recovery: 2,
          range: 'M5'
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
Pike.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Pike }
} );

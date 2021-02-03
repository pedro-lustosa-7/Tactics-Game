// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const BattleAxe = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( BattleAxe, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof BattleAxe );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'one-handed';

      /// Peso
      typeset.weight = 'light';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'axe';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 10;

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'cut',
          modifier: 2,
          damage: {
            slashing: 5
          },
          penetration: 1,
          recovery: 1,
          range: 'M1'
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
BattleAxe.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: BattleAxe }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Aspis = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Aspis, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Aspis );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'one-handed';

      /// Peso
      typeset.weight = 'heavy';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'shield';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 30;

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'bash',
          modifier: 0,
          damage: {
            concussion: 2
          },
          penetration: 0,
          recovery: 1,
          range: 'M0'
        } ],
        // Defesas
        defenses: [ {
          name: 'block',
          modifier: 2,
          recovery: 0
        }, {
          name: 'repel',
          modifier: 2,
          recovery: 0
        }, {
          name: 'cover',
          modifier: 2,
          recovery: 0
        } ],
        // Resistências
        resistances: {}
      }
    }
  }
} );

/// Propriedades do protótipo
Aspis.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Aspis }
} );

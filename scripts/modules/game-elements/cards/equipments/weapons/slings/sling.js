// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Sling = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Sling, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Sling );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'two-handed';

      /// Peso
      typeset.weight = 'light';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'sling';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 1;

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'shoot',
          modifier: 0,
          damage: {
            concussion: 2
          },
          penetration: 1,
          recovery: 4,
          range: 'R1'
        } ],
        // Defesas
        defenses: [],
        // Resistências
        resistances: {}
      }
    }
  }
} );

/// Propriedades do protótipo
Sling.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Sling }
} );

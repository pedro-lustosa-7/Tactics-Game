// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Spear = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Spear, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof Spear );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'light';

      /// Empunhadura
      typeset.wielding = 'multi-handed';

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
          modifier: 0,
          damage: {
            pierce: 4
          },
          penetration: 0,
          recovery: 4,
          range: 'M4'
        }, {
          name: 'bash',
          modifier: 1,
          damage: {
            concussion: 2
          },
          penetration: 0,
          recovery: 3,
          range: 'M4'
        }, {
          name: 'throw',
          modifier: -1,
          damage: {
            pierce: 4
          },
          penetration: 0,
          recovery: 0,
          range: 'R0'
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

      // Atribuição de propriedades de 'content.effects'
      let effects = weapon.content.effects;

      /// Descrição
      effects.description =
        'Ataque "arremessar" afasta arma se não eliminar alvo ou se, caso alvo seja um ente inimigo, houver outro ente inimigo na zona de engajamento em que ataque foi feito.';
    }
  }
} );

/// Propriedades do protótipo
Spear.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Spear }
} );

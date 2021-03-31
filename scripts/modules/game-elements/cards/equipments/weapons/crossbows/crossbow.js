// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Crossbow = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Crossbow, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof Crossbow );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'medium';

      /// Empunhadura
      typeset.wielding = 'two-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'crossbow';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 20;

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'shoot',
          modifier: 0,
          damage: {
            pierce: 2
          },
          penetration: 2,
          recovery: 0,
          range: 'R2'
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
        'Ataque "disparar" incapaz de desferir ataques de oportunidade.';
    }
  }
} );

/// Propriedades do protótipo
Crossbow.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Crossbow }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Flail = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Flail, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof Flail );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'light';

      /// Empunhadura
      typeset.wielding = 'two-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'club';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = '15';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'bash',
          modifier: -2,
          damage: {
            concussion: 2,
            pierce: 1
          },
          penetration: 0,
          recovery: 5,
          range: 'M4'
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
        'Ataque "bater" não pode ser defendido com "bloquear".';
    }
  }
} );

/// Propriedades do protótipo
Flail.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Flail }
} );

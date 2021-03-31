// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Gada = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Gada, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof Gada );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'heavy';

      /// Empunhadura
      typeset.wielding = 'two-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'club';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = '40';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'bash',
          modifier: 0,
          damage: {
            concussion: 5
          },
          penetration: 0,
          recovery: 0,
          range: 'M2'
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

      // Atribuição de propriedades de 'content.effects'
      let effects = weapon.content.effects;

      /// Descrição
      effects.description =
        'Sempre atordoa alvo que for atingido por ataque "bater".';
    }
  }
} );

/// Propriedades do protótipo
Gada.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Gada }
} );

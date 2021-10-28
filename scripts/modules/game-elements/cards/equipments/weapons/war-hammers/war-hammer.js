// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WarHammer = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( WarHammer, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WarHammer );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'light';

      /// Empunhadura
      typeset.wielding = 'multi-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'club';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = '20';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'bash',
          modifier: 1,
          damage: {
            concussion: 4
          },
          penetration: 2,
          recovery: 1,
          range: 'M1'
        }, {
          name: 'thrust',
          modifier: 0,
          damage: {
            pierce: 2
          },
          penetration: 5,
          recovery: 0,
          range: 'M1'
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
        'Penetração de ataque "bater" não afeta trajes de peso leve.\n\n' +
        'Esta arma é afastada se ataque "estocar" for bem-sucedido mas não eliminar o alvo.';
    }
  }
} );

/// Propriedades do protótipo
WarHammer.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: WarHammer }
} );

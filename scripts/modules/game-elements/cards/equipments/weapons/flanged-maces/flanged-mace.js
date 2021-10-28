// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlangedMace = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( FlangedMace, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof FlangedMace );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'light';

      /// Empunhadura
      typeset.wielding = 'one-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'club';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = '18';

      // Atribuição de propriedades de 'content.stats.effectivity.current'
      weapon.content.stats.effectivity.current = {
        // Ataques
        attacks: [ {
          name: 'bash',
          modifier: 2,
          damage: {
            concussion: 3
          },
          penetration: 2,
          recovery: 2,
          range: 'M1'
        } ],
        // Defesas
        defenses: [ {
          name: 'block',
          modifier: 0,
          recovery: 0
        }, {
          name: 'repel',
          modifier: 1,
          recovery: 0
        } ],
        // Resistências
        resistances: {}
      }

      // Atribuição de propriedades de 'content.effects'
      let effects = weapon.content.effects;

      /// Descrição
      effects.description =
        'Penetração de ataque "bater" não afeta trajes de peso leve.';
    }
  }
} );

/// Propriedades do protótipo
FlangedMace.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: FlangedMace }
} );

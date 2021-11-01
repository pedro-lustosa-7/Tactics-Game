// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Scutum = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Scutum, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof Scutum );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'heavy';

      /// Empunhadura
      typeset.wielding = 'one-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'shield';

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
          recovery: 2,
          range: 'M0'
        } ],
        // Defesas
        defenses: [ {
          name: 'block',
          modifier: 3,
          recovery: 0
        }, {
          name: 'repel',
          modifier: 3,
          recovery: 0
        }, {
          name: 'cover',
          modifier: 3,
          recovery: 0
        } ]
      }

      // Atribuição de propriedades de 'content.effects'
      let effects = weapon.content.effects;

      /// Descrição
      effects.description =
        'Esta arma é afastada após defesa "bloquear" prevenir, ao longo de um ou mais usos, um total de 50 pontos de dano vezes seu tamanho, enquanto convertido em 1 para pequeno, 2 para médio e 3 para grande.';
    }
  }
} );

/// Propriedades do protótipo
Scutum.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Scutum }
} );

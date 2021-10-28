// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Ranseur = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Ranseur, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof Ranseur );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'medium';

      /// Empunhadura
      typeset.wielding = 'multi-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'spear';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 21;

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
        } ],
        // Defesas
        defenses: [ {
          name: 'block',
          modifier: 2,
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
        'Se defesa "repelir" for bem-sucedida com sobra de 3 ou mais e contra uma arma, esta é afastada.';
    }
  }
} );

/// Propriedades do protótipo
Ranseur.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Ranseur }
} );

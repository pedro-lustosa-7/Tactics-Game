// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Pike = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Pike, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( weapon instanceof Pike );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Peso
      typeset.weight = 'heavy';

      /// Empunhadura
      typeset.wielding = 'two-handed';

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
          modifier: -1,
          damage: {
            pierce: 5
          },
          penetration: 0,
          recovery: 2,
          range: 'M5'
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
        'Seu portador ganha 1 ataque de oportunidade para cada ataque inimigo que for declarado em sua zona de engajamento e que não o tenha como alvo. ' +
        'Esse ataque de oportunidade deverá ter como alvo aquele que tiver o acionado, e deverá usar esta arma.';
    }
  }
} );

/// Propriedades do protótipo
Pike.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Pike }
} );

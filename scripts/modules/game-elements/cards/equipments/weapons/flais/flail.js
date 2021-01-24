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
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Flail );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'two-handed';

      /// Peso
      typeset.weight = 'light';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'club';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = '15';

      // Atribuição de propriedades de 'content.stats.effectivity'
      let [ attacks, defenses ] = [ weapon.content.stats.effectivity.attacks, weapon.content.stats.effectivity.defenses ];

      /// Ataques
      attacks.push( {
        name: 'bash',
        modifier: -2,
        damage: {
          concussion: 2,
          piercing: 1
        },
        recovery: 5,
        range: 'M4'
      } );

      /// Defesas
      defenses.push( {
        name: 'block',
        modifier: 1,
        recovery: 0
      }, {
        name: 'repel',
        modifier: 0,
        recovery: 0
      } );
    }
  }
} );

/// Propriedades do protótipo
Flail.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Flail }
} );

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
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Spear );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'multi-handed';

      /// Peso
      typeset.weight = 'light';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'spear';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 15;

      // Atribuição de propriedades de 'content.stats.effectivity'
      let [ attacks, defenses ] = [ weapon.content.stats.effectivity.attacks, weapon.content.stats.effectivity.defenses ];

      /// Ataques
      attacks.push( {
        name: 'thrust',
        modifier: 0,
        damage: {
          piercing: 4
        },
        recovery: 4,
        range: 'M4'
      }, {
        name: 'bash',
        modifier: 1,
        damage: {
          concussion: 2
        },
        recovery: 3,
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
Spear.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Spear }
} );

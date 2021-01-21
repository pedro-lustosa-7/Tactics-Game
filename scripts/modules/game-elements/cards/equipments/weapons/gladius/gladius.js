// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Gladius = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Gladius, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Gladius );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'one-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'sword';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 21;
      attributes.current.recovery = 7;

      // Atribuição de propriedades de 'content.stats.effectivity'
      let [ attacks, defenses ] = [ weapon.content.stats.effectivity.attacks, weapon.content.stats.effectivity.defenses ];

      /// Ataques
      attacks.push( {
        name: 'cut',
        damage: {
          slashing: 3
        },
        range: 'M2'
      }, {
        name: 'thrust',
        modifier: 1,
        damage: {
          piercing: 2
        },
        range: 'M2'
      } );

      /// Defesas
      defenses.push( {
        name: 'repel'
      } );
    }
  }
} );

/// Propriedades do protótipo
Gladius.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Gladius }
} );

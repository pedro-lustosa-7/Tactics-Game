// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Longsword = function ( config ) {
  // Superconstrutor
  m.Weapon.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Longsword, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Weapon.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Longsword );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'two-handed';

      /// Peso
      typeset.weight = 'light';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'sword';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = 38;

      // Atribuição de propriedades de 'content.stats.effectivity'
      let [ attacks, defenses ] = [ weapon.content.stats.effectivity.attacks, weapon.content.stats.effectivity.defenses ];

      /// Ataques
      attacks.push( {
        name: 'cut',
        modifier: 1,
        damage: {
          slashing: 6
        },
        recovery: 3,
        range: 'M3'
      } );

      /// Defesas
      defenses.push( {
        name: 'block',
        modifier: 2,
        recovery: 0
      }, {
        name: 'repel',
        modifier: 1,
        recovery: 0
      } );
    }
  }
} );

/// Propriedades do protótipo
Longsword.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: Longsword }
} );

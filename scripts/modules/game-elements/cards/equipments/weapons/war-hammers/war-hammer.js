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
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof WarHammer );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      typeset.wielding = 'multi-handed';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = typeset.role;

      /// Nome
      role.name = 'club';

      // Atribuição de propriedades de 'content.stats.attributes'
      let attributes = weapon.content.stats.attributes;

      /// Atributos
      attributes.current.health = '22';
      attributes.current.recovery = 4;

      // Atribuição de propriedades de 'content.stats.effectivity'
      let [ attacks, defenses ] = [ weapon.content.stats.effectivity.attacks, weapon.content.stats.effectivity.defenses ];

      /// Ataques
      attacks.push( {
        name: 'bash',
        modifier: 1,
        damage: {
          concussion: 4
        },
        range: 'M2'
      }, {
        name: 'thrust',
        damage: {
          piercing: 2
        },
        range: 'M2'
      } );

      /// Defesas
      defenses.push( {
        name: 'block'
      }, {
        name: 'repel'
      } );
    }
  }
} );

/// Propriedades do protótipo
WarHammer.prototype = Object.create( m.Weapon.prototype, {
  // Construtor
  constructor: { value: WarHammer }
} );

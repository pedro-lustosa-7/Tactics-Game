// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Weapon = function ( config ) {
  // Identificadores
  var [ content, typeset ] = [ this.content, this.content.typeset ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ 'no-handed', 'one-handed', 'two-handed', 'multi-handed' ].includes( typeset.wielding ) );
  }

  // Superconstrutor
  m.Equipment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Weapon, {
  // Iniciação de propriedades
  init: {
    value: function ( weapon ) {
      // Chama 'init' ascendente
      m.Equipment.init( weapon );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( weapon instanceof Weapon );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = weapon.content.typeset;

      /// Empunhadura
      wielding = '',

      /// Uso
      usage = 'weapon';

      /// Vinculamento
      attachability = [ 'humanoid' ];

      /// Vigência
      availability = 'dynamic';

      // Atribuição de propriedades de 'content.stats.effectivity'
      let effectivity = weapon.content.stats.effectivity;

      /// Ataques
      effectivity.attacks = {};

      /// Defesas
      effectivity.defenses = {};
    }
  }
} );

/// Propriedades do protótipo
Weapon.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Weapon }
} );

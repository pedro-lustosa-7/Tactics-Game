// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Implement = function ( config ) {
  // Identificadores
  var [ content, typeset ] = [ this.content, this.content.typeset ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ 'no-handed', 'one-handed', 'two-handed', 'multi-handed' ].includes( typeset.wielding ) );
    m.oAssert( typeset.usage != 'static' || typeset.wielding == 'no-handed' );
    m.oAssert( typeset.wielding == 'no-handed' || typeset.attachability.every( constructor => constructor == m.Humanoid ) );
  }

  // Superconstrutor
  m.Equipment.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Implement, {
  // Iniciação de propriedades
  init: {
    value: function ( implement ) {
      // Chama 'init' ascendente
      m.Equipment.init( implement );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( implement instanceof Implement );

      // Atribuição de propriedades iniciais

      /// Usa apetrecho
      implement.use = function() {
        // Identificadores
        var attacher = this.attacher,
            wielding = this.content.typeset.wielding;

        // Validação
        if( m.gameWindow.developmentEnv ) m.oAssert( this.activity == 'active' );

        // Encerra função caso equipamento seja amanual
        if( wielding == 'no-handed' ) return this;

        // Adiciona equipamento a mãos do vinculante
        { let attacherEffectivity = this.attacher.content.stats.effectivity,
              rank = !attacherEffectivity.primary.source && attacherEffectivity.secondary.source ? 'primary' : 'secondary';

          return attacher.hands.put( this, rank );
        }
      }

      /// Desusa apetrecho
      implement.disuse = function() {
        // Identificadores
        var attacher = this.attacher,
            wielding = this.content.typeset.wielding;

        // Encerra função caso equipamento seja amanual
        if( wielding == 'no-handed' ) return this;

        // Remove equipamento de mãos do vinculante
        return attacher.hands.release( this );
      }

      // Atribuição de propriedades de 'content'
      let content = implement.content;

      /// Equipagem do equipamento para renderização
      content.displayEquipage = 'Apetrecho';

      // Atribuição de propriedades de 'content.titleIcon'
      let titleIcon = content.titleIcon;

      /// Nome do ícone
      titleIcon.name = 'dummy-icon';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Equipagem
      typeset.equipage = 'implement';

      /// Empunhadura
      typeset.wielding = '';
    }
  }
} );

/// Propriedades do protótipo
Implement.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Implement }
} );

// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Implement = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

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

        // A implementar as outras formas de usar apetrechos
        if( wielding == 'no-handed' ) return true;

        // Uso para apetrechos manuais
        { let attacherEffectivity = this.attacher.content.stats.effectivity,
              rank = !attacherEffectivity.primary.source && attacherEffectivity.secondary.source ? 'primary' : 'secondary';

          // Adiciona equipamento às mãos do vinculante
          return attacher.hands.put( this, rank );
        }
      }

      /// Desusa apetrecho
      implement.disuse = function() {
        // Identificadores
        var attacher = this.attacher,
            wielding = this.content.typeset.wielding;

        // A implementar as outras formas de desusar apetrechos
        if( wielding == 'no-handed' ) return true;

        // Uso para apetrechos manuais

        /// Remove equipamento das mãos do vinculante
        return attacher.hands.release( this );
      }

      // Atribuição de propriedades de 'content.typeset'
      let typeset = implement.content.typeset;

      /// Empunhadura
      typeset.wielding = '';

      /// Equipagem
      typeset.equipage = 'implement';
    }
  }
} );

/// Propriedades do protótipo
Implement.prototype = Object.create( m.Equipment.prototype, {
  // Construtor
  constructor: { value: Implement }
} );

// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Equipment = function ( config ) {
  // Identificadores
  var [ content, typeset ] = [ this.content, this.content.typeset ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ 'weapon', 'armor', 'gear' ].includes( typeset.usage ) );
    m.oAssert( [ 'small', 'medium', 'large' ].includes( typeset.size ) );
    m.oAssert( [ 'light', 'medium', 'heavy' ].includes( typeset.weight ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = content.displayUsage();

  // Superconstrutor
  m.Card.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Vinculatividade
  this.attacherType = 'equipment';
}

/// Propriedades do construtor
Object.defineProperties( Equipment, {
  // Iniciação de propriedades
  init: {
    value: function ( equipment ) {
      // Chama 'init' ascendente
      m.Card.init( equipment );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( equipment instanceof Equipment );

      // Atribuição de propriedades de 'content'
      let content = equipment.content;

      /// Exibe uso do equipamento em formato para renderização
      content.displayUsage = function () {
        switch( this.typeset.usage ) {
          case 'weapon':
            return 'Arma';
          case 'armor':
            return 'Armadura';
          case 'gear':
            return 'Apetrecho';
        }
      }

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Uso
      typeset.usage = '';

      /// Tamanho
      typeset.size = '';

      /// Peso
      typeset.weight = '';

      /// Ambiente
      typeset.environment = 'physical';

      /// Ativação
      typeset.activation = 'equippable';

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Efetividade
      stats.effectivity = {};
    }
  }
} );

/// Propriedades do protótipo
Equipment.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Equipment }
} );

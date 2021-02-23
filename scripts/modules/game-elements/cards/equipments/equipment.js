// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Equipment = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ 'weapon', 'garment', 'implement' ].includes( typeset.equipage ) );
    m.oAssert( [ 'light', 'medium', 'heavy' ].includes( typeset.weight ) );
    m.oAssert( [ 'normal', 'masterpiece', 'magical', 'artifact' ].includes( typeset.status ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = content.getDisplayEquipage();

  //// Tipagem

  ///// Raridade
  typeset.rarity = typeset.rarity();

  // Superconstrutor
  m.Card.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let [ attributes, effectivity ] = [ stats.attributes, stats.effectivity ];

    // Atributos

    /// Definição dos atributos originais da carta
    if( attributes ) Object.oAssign( attributes.base, attributes.current );

    // Efetividade

    /// Definição da efetividade original da carta
    if( effectivity ) Object.oAssign( effectivity.base, effectivity.current );
  }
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

      // Atribuição de propriedades iniciais

      /// Indica se equipamento é um vinculado embutido
      equipment.isEmbedded = false;

      // Atribuição de propriedades de 'content'
      let content = equipment.content;

      /// Exibe equipagem do equipamento em formato para renderização
      content.getDisplayEquipage = function () {
        switch( this.typeset.equipage ) {
          case 'weapon':
            return 'Arma';
          case 'garment':
            return 'Traje';
          case 'implement':
            return 'Apetrecho';
        }
      }

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Equipagem
      typeset.equipage = '';

      /// Tamanho
      typeset.size = null;

      /// Peso
      typeset.weight = '';

      /// Condição
      typeset.status = '';

      /// Ambiente
      typeset.environment = 'physical';

      /// Raridade
      typeset.rarity = function () {
        switch( this.status ) {
          case 'normal':
            return 'common';
          case 'masterpiece':
            return 'uncommon';
          case 'magical':
            return 'rare';
          case 'artifact':
            return 'unique';
        }
      };

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Atributos
      if( [ m.Weapon ].some( constructor => equipment instanceof constructor ) ) stats.attributes = {};

      /// Efetividade
      if( [ m.Weapon, m.Garment ].some( constructor => equipment instanceof constructor ) ) stats.effectivity = {};

      // Atribuição de propriedades de 'content.stats.attributes'
      if( stats.attributes ) Object.oAssign( stats.attributes, m.attributes );

      // Atribuição de propriedades de 'content.stats.effectivity'
      if( stats.effectivity ) {
        let effectivity = stats.effectivity;

        /// Original
        effectivity.base = {};

        /// Atual
        effectivity.current = {};
      }
    }
  }
} );

/// Propriedades do protótipo
Equipment.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Equipment }
} );

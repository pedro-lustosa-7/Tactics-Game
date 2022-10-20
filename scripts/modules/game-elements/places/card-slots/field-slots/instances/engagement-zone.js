// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const EngagementZone = function ( config = {} ) {
  // Iniciação de propriedades
  EngagementZone.init( this );

  // Identificadores
  var { owner } = config;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( owner === null );

  // Superconstrutor
  m.FieldSlot.call( this, config );

  // Configurações pós-superconstrutor

  /// Medidas
  [ this.width, this.height ] = [ EngagementZone.width, EngagementZone.height ];

  /// Dimensionamento do plano de fundo
  for( let size of [ 'width', 'height' ] ) this.background[ size ] = this[ size ];

  /// Inserção do plano de fundo
  this.addChild( this.background );
}

/// Propriedades do construtor
defineProperties: {
  // Limite de cartas em uma casa, por jogador
  EngagementZone.maxCards = 12;

  // Largura de casas
  EngagementZone.width = m.Card.sizes.fieldSlot.width;

  // Altura de casas
  EngagementZone.height = 158;

  // Iniciação de propriedades
  EngagementZone.init = function ( slot ) {
    // Chama 'init' ascendente
    m.FieldSlot.init( slot );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( slot instanceof EngagementZone );

    // Atribuição de propriedades iniciais

    /// Plano de fundo
    slot.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'engagement-zone' ] );

    /// Cartas em casa
    slot.cards = [];

    // Atribuição de propriedades de 'cards'
    let cards = slot.cards;

    /// Cartas ímpares
    cards.odd = [];

    /// Cartas pares
    cards.even = [];
  }
}

/// Propriedades do protótipo
EngagementZone.prototype = Object.create( m.FieldSlot.prototype, {
  // Construtor
  constructor: { value: EngagementZone }
} );

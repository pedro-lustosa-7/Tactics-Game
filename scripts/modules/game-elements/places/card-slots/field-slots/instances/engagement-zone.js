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
  EngagementZone.maxCards = 6;

  // Largura de casas
  EngagementZone.width = m.Card.sizes.fieldSlot.width;

  // Altura de casas
  EngagementZone.height = 160;

  // Margem entre as áreas dos jogadores
  EngagementZone.innerMargin = 10;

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

    /// Desloca entes físicos na vanguarda para a zona de engajamento, se ainda não ocupada por nenhum ente de seu jogador
    slot.pullBeings = function () {
      // Identificadores
      var adjacentGridSlots = this.getAdjacentSlots().filter( slot => slot instanceof m.FieldGridSlot );

      // Itera por paridades
      for( let parity of [ 'odd', 'even' ] ) {
        // Filtra jogadores com 1 ou mais entes na zona de engajamento
        if( this.cards[ parity ].length ) continue;

        // Identificadores
        let targetBeing = adjacentGridSlots.find( slot => slot.owner.parity == parity ).card;

        // Caso jogador alvo tenha um ente físico adjacente à zona de engajamento, desloca-o para ela
        if( targetBeing instanceof m.PhysicalBeing ) targetBeing.activate( this.name );
      }
    }

    /// Atualiza posição e tamanho de cartas em zona de engajamento
    slot.updateCards = function ( ...parities ) {
      // Identificadores
      var parities = parities.length ? parities : [ 'odd', 'even' ],
          areaWidth = EngagementZone.width,
          areaHeight = ( EngagementZone.height - EngagementZone.innerMargin ) / 2,
          startY = {
            odd: 0, even: EngagementZone.height / 2 + EngagementZone.innerMargin / 2
          },
          putAt = {
            startX: ( symbol ) => 0,
            centerX: ( symbol ) => areaWidth * .5 - symbol.width * .5,
            endX: ( symbol ) => areaWidth - symbol.width,
            closeY: ( symbol, parity ) => parity == 'odd' ? areaHeight - symbol.height + startY[ parity ] : startY[ parity ],
            centerY: ( symbol, parity ) => areaHeight * .5 - symbol.height * .5 + startY[ parity ],
            farY: ( symbol, parity ) => parity == 'odd' ? startY[ parity ] : areaHeight - symbol.height + startY[ parity ]
          },
          adjustsByLength = {
            1: {
              scaleValue: 1,
              setPosition: ( symbol, parity, index ) => symbol.position.set(
                putAt.centerX( symbol ),
                putAt.centerY( symbol, parity )
              )
            },
            2: {
              scaleValue: .8,
              setPosition: ( symbol, parity, index ) => symbol.position.set(
                index == 0 ? putAt.startX( symbol ) : putAt.endX( symbol ),
                putAt.centerY( symbol, parity )
              )
            },
            3: {
              scaleValue: .7,
              setPosition: ( symbol, parity, index ) => symbol.position.set(
                index == 0 ? putAt.startX( symbol ) : index == 1 ? putAt.endX( symbol ) : putAt.centerX( symbol ),
                index == 2 ? putAt.closeY( symbol, parity ) : putAt.farY( symbol, parity )
              )
            },
            4: {
              scaleValue: .6,
              setPosition: ( symbol, parity, index ) => symbol.position.set(
                !( index % 2 ) ? putAt.startX( symbol ) : putAt.endX( symbol ),
                index < 2 ? putAt.farY( symbol, parity ) : putAt.closeY( symbol, parity )
              )
            },
            5: {
              scaleValue: .6,
              setPosition: ( symbol, parity, index ) => symbol.position.set(
                index == 4 ? putAt.centerX( symbol ) : !( index % 2 ) ? putAt.startX( symbol ) : putAt.endX( symbol ),
                index == 4 ? putAt.centerY( symbol, parity ) : index < 2 ? putAt.farY( symbol, parity ) : putAt.closeY( symbol, parity )
              )
            },
            6: {
              scaleValue: .58,
              setPosition: ( symbol, parity, index ) => symbol.position.set(
                [ 0, 3 ].includes( index ) ? putAt.startX( symbol ) : [ 1, 4 ].includes( index ) ? putAt.centerX( symbol ) : putAt.endX( symbol ),
                index < 3 ? putAt.farY( symbol, parity ) : putAt.closeY( symbol, parity )
              )
            }
          };

      // Validação
      if( m.app.isInDevelopment ) parities.every( parity => [ 'odd', 'even' ].includes( parity ) );

      // Itera por paridades
      for( let parity of parities ) {
        // Captura símbolos do jogador alvo na zona de engajamento alvo
        let targetSymbols = this.cards[ parity ].map( card => card.body.symbol );

        // Itera por símbolos
        for( let i = 0; i < targetSymbols.length; i++ ) {
          // Identificadores
          let symbol = targetSymbols[ i ];

          // Ajusta dimensões do símbolo alvo
          symbol.scale.set( adjustsByLength[ targetSymbols.length ].scaleValue );

          // Ajusta posicionamento do símbolo alvo
          adjustsByLength[ targetSymbols.length ].setPosition( symbol, parity, i );
        }
      }

      // Retorna zona de engajamento
      return this;
    }

    /// Retorna jogador que atualmente controla zona de engajamento
    slot.getController = function () {
      // Identificadores
      var { players: matchPlayers } = m.GameMatch.current,
          oddCards = this.cards.odd.length,
          evenCards = this.cards.even.length;

      // Retorna controlador atual da zona de engajamento
      return oddCards > evenCards ? matchPlayers.odd : evenCards > oddCards ? matchPlayers.even : null;
    }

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

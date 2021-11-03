// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const GameDeckBuildingScreen = function ( config ) {
  // Iniciação de propriedades
  GameDeckBuildingScreen.init( this );

  // Identificadores
  var { cardsFilterBar, cardsList } = this;

  // Superconstrutor
  m.GameScreen.call( this );

  // Configurações pós-superconstrutor

  /// Inserção de barras de filtro
  for( let filterType in cardsFilterBar ) {
    // Captura barra atual
    let filterBar = cardsFilterBar[ filterType ];

    // Por padrão, oculta barra
    filterBar.visible = false;

    // Inseri barra na tela
    this.addChild( filterBar );

    // Posiciona barra na tela
    filterBar.position.set( 0, 0 );
  }

  /// Revela barra de filtro inicial
  cardsFilterBar.command.visible = true;

  /// Depuração
  window.deckBuildingScreen = this;
  window.cardsFilterBar = this.cardsFilterBar;
  window.cardsList = this.cardsList;
}

/// Propriedades do construtor
Object.defineProperties( GameDeckBuildingScreen, {
  // Inicia objeto
  init: {
    value: function( deckBuildingScreen ) {
      // Chama 'init' ascendente
      m.GameScreen.init( deckBuildingScreen );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( deckBuildingScreen instanceof GameDeckBuildingScreen );

      // Atribuição de propriedades iniciais

      /// Nome
      deckBuildingScreen.name = 'deck-building-screen';

      /// Barra do filtro de cartas
      deckBuildingScreen.cardsFilterBar = {};

      /// Lista de cartas
      deckBuildingScreen.cardsList = new m.CardsList();

      // Propriedades de 'cardsFilterBar'
      let cardsFilterBar = deckBuildingScreen.cardsFilterBar;

      /// Comando
      cardsFilterBar.command = new m.CardsFilter( { type: 'command' } );

      /// Criaturas
      cardsFilterBar.creatures = new m.CardsFilter( { type: 'creature' } );

      /// Equipamentos
      cardsFilterBar.equipments = new m.CardsFilter( { type: 'equipment' } );

      /// Magias
      cardsFilterBar.magics = new m.CardsFilter( { type: 'magic' } );
    }
  }
} );

/// Propriedades do protótipo
GameDeckBuildingScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: GameDeckBuildingScreen }
} );

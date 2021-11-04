// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const GameDeckBuildingScreen = function ( config ) {
  // Iniciação de propriedades
  GameDeckBuildingScreen.init( this );

  // Identificadores
  var { cardsFilter, cardsList } = this;

  // Superconstrutor
  m.GameScreen.call( this );

  // Configurações pós-superconstrutor

  /// Configurações de barras de filtro
  configFilterBars: {
    // Inserção de barras de filtro
    for( let barName in cardsFilter.bars ) {
      // Captura barra atual
      let filterBar = cardsFilter.bars[ barName ];

      // Por padrão, oculta barra
      filterBar.visible = false;

      // Inseri barra na tela
      this.addChild( filterBar );

      // Posiciona barra na tela
      filterBar.position.set( 0, 0 );
    }

    // Revela barra de filtro inicial
    cardsFilter.bars.creatures.visible = true;
  }

  /// Configurações do menu das barras com filtro
  configFilterMenu: {
    // Identificadores
    let { sectionPaddingX, sectionPaddingY } = cardsFilter.menu,
        sectionNames = Object.keys( cardsFilter.menu.sections ),
        largestFilterBarWidth = Object.values( cardsFilter.bars ).reduce(
          ( accumulator, current ) => accumulator.sections.heading.width < current.sections.heading.width ? current : accumulator
        ).sections.heading.width;

    // Itera por seções do menu
    for( let i = 0; i < sectionNames.length; i++ ) {
      // Captura seção atual, e a barra de filtro lhe atinente
      let [ menuSection, filterBar ] = [ cardsFilter.menu.sections[ sectionNames[ i ] ], cardsFilter.bars[ sectionNames[ i ] ] ],
          lastSection = cardsFilter.menu.sections[ sectionNames[ i - 1 ] ];

      // Gera texto da seção
      menuSection.caption = menuSection.addChild( new PIXI.BitmapText(
        filterBar.sections.heading.caption.text, { fontName: m.assets.fonts.sourceSansPro.large.name, fontSize: -16 }
      ) );

      // Adiciona preenchimento à seção
      [ menuSection.width, menuSection.height ] = [ menuSection.width + sectionPaddingX * 2, menuSection.height + sectionPaddingY * 2 ];

      // Posicionamentos

      /// Texto da seção
      menuSection.caption.position.set( menuSection.width * .5 - menuSection.caption.width * .5, menuSection.height * .5 - menuSection.caption.height * .5 );

      /// Seção
      menuSection.y = lastSection ? lastSection.y + lastSection.height : 0;

      // Interatividade
      menuSection.buttonMode = menuSection.interactive = true;

      // Eventos

      /// Para revelação do menu
      filterBar.sections.heading.addListener( 'click', cardsFilter.menu.toggle );

      /// Para mudança da barra de filtro
      menuSection.addListener( 'click', () => cardsFilter.changeBar( filterBar ) );

      // Reatualiza renderização da barra de filtros, se aplicável
      if( filterBar.sections.heading.width != largestFilterBarWidth ) filterBar.draw( largestFilterBarWidth, filterBar.height );
    }

    // Renderização do menu
    cardsFilter.menu.draw( largestFilterBarWidth );

    // Ocultamento do menu
    cardsFilter.menu.visible = false;

    // Inserção do menu na tela
    this.addChild( cardsFilter.menu );

    // Posicionamento do menu
    cardsFilter.menu.position.set( 0, cardsFilter.bars.command.height );
  }

  /// Depuração
  window.deckBuildingScreen = this;
  window.cardsFilter = this.cardsFilter;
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

      /// Filtro de cartas
      deckBuildingScreen.cardsFilter = {};

      /// Lista de cartas
      deckBuildingScreen.cardsList = new m.CardsList();

      // Propriedades de 'cardsFilter'
      let cardsFilter = deckBuildingScreen.cardsFilter;

      /// Barras do filtro de cartas
      cardsFilter.bars = {};

      /// Menu de escolha da barra ativa do filtro de cartas
      cardsFilter.menu = new PIXI.Graphics();

      /// Altera barra visível do filtro de cartas
      cardsFilter.changeBar = function( newBar ) {
        // Identificadores
        var currentBar = Object.values( cardsFilter.bars ).find( bar => bar.visible );

        // Apenas executa função caso a barra alvo não seja a visível
        if( currentBar == newBar ) return false;

        // Emite som para indicar mudança do menu
        m.assets.audios.soundEffects[ 'click-next' ].play();

        // Oculta menu de escolha de barras
        cardsFilter.menu.visible = false;

        // Revela nova barra
        newBar.visible = true;

        // Oculta barra antiga
        currentBar.visible = false;
      }

      // Propriedades de 'cardsFilter.bars'
      let cardsFilterBars = cardsFilter.bars;

      /// Comando
      cardsFilterBars.command = new m.CardsFilter( { type: 'command' } );

      /// Criaturas
      cardsFilterBars.creatures = new m.CardsFilter( { type: 'creature' } );

      /// Equipamentos
      cardsFilterBars.equipments = new m.CardsFilter( { type: 'equipment' } );

      /// Magias
      cardsFilterBars.magics = new m.CardsFilter( { type: 'magic' } );

      // Propriedades de 'cardsFilter.menu'
      let cardsFilterMenu = cardsFilter.menu;

      /// Seções
      cardsFilterMenu.sections = {};

      /// Preenchimento horizontal das seções do menu
      cardsFilterMenu.sectionPaddingX = 6;

      /// Preenchimento vertical das seções do menu
      cardsFilterMenu.sectionPaddingY = 4;

      /// Renderiza menu
      cardsFilterMenu.draw = function ( menuWidth = cardsFilterMenu.width ) {
        // Renderização

        /// Confecção
        cardsFilterMenu.beginFill( m.data.colors.semiblack1 );

        /// Corporificação
        cardsFilterMenu.drawRect( 0, 0, menuWidth, cardsFilterMenu.height + cardsFilterMenu.sectionPaddingY * 2 );

        /// Encerramento
        cardsFilterMenu.endFill();
      }

      /// Alterna exibição do menu
      cardsFilterMenu.toggle = function () {
        // Alternação da exibição
        return cardsFilterMenu.visible = !cardsFilterMenu.visible;
      }

      // Propriedades de 'cardsFilter.menu.sections'
      let filterMenuSections = cardsFilterMenu.sections;

      /// Criaturas
      filterMenuSections.creatures = cardsFilterMenu.addChild( new PIXI.Container() );

      /// Equipamentos
      filterMenuSections.equipments = cardsFilterMenu.addChild( new PIXI.Container() );

      /// Magias
      filterMenuSections.magics = cardsFilterMenu.addChild( new PIXI.Container() );
    }
  }
} );

/// Propriedades do protótipo
GameDeckBuildingScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: GameDeckBuildingScreen }
} );

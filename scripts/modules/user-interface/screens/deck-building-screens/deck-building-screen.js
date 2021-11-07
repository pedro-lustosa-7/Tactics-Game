// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const DeckBuildingScreen = function ( config ) {
  // Iniciação de propriedades
  DeckBuildingScreen.init( this );

  // Identificadores
  var { cardsFilter, cardsList } = this;

  // Superconstrutor
  m.GameScreen.call( this );

  // Configurações pós-superconstrutor

  /// Configurações das barras de filtro
  configFilterBars: {
    // Itera por barras de filtro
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
    cardsFilter.bars.command.visible = true;
  }

  /// Configurações do menu das barras de filtro
  configFilterMenu: {
    // Identificadores
    let { sectionPaddingX, sectionPaddingY } = cardsFilter.menu,
        sectionNames = Object.keys( cardsFilter.menu.sections ),
        largestFilterBarWidth = Object.values( cardsFilter.bars ).reduce(
          ( accumulator, current ) => accumulator.sections.heading.width < current.sections.heading.width ? current : accumulator
        ).sections.heading.width;

    // Itera por seções do menu
    for( let i = 0; i < sectionNames.length; i++ ) {
      // Identificadores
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
      if( filterBar.sections.heading.width != largestFilterBarWidth ) filterBar.draw( largestFilterBarWidth );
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

  /// Configurações da lista de cartas
  configCardsList: {
    // // Identificadores
    // let listSections = cardsList.sections,
    //     { previousArrow, nextArrow } = cardsList.navigation;
    //
    // // Adiciona componentes à tela
    // this.addChild( listSections.command, previousArrow, nextArrow );
    //
    // // Configura setas
    // for( let arrow of [ previousArrow, nextArrow ] ) {
    //   // Tamanho
    //   arrow.scale.set( .4 );
    //
    //   // Âncoras
    //   arrow.anchor.set( .5 );
    //
    //   // Interatividade
    //   arrow.buttonMode = arrow.interactive = true;
    // }
    //
    // // Rotaciona seta de navegação posterior
    // nextArrow.angle = 180;
    //
    // // Posicionamentos
    //
    // /// Vertical da lista de cartas de comandantes
    // listSections.command.y = ( m.app.pixi.screen.height - cardsFilter.bars.command.height - listSections.command.height -  ) / 2;
  }

  /// Depuração
  window.deckBuildingScreen = this;
  window.cardsFilter = this.cardsFilter;
  window.cardsList = this.cardsList;
}

/// Propriedades do construtor
Object.defineProperties( DeckBuildingScreen, {
  // Inicia objeto
  init: {
    value: function( deckBuildingScreen ) {
      // Chama 'init' ascendente
      m.GameScreen.init( deckBuildingScreen );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( deckBuildingScreen instanceof DeckBuildingScreen );

      // Atribuição de propriedades iniciais

      /// Nome
      deckBuildingScreen.name = 'deck-building-screen';

      /// Filtro de cartas
      deckBuildingScreen.cardsFilter = {};

      /// Lista de cartas
      deckBuildingScreen.cardsList = {};

      /// Contedor de informações
      deckBuildingScreen.infoContainer = new PIXI.Container();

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

      // Propriedades de 'cardsList'
      let cardsList = deckBuildingScreen.cardsList;

      /// Seções
      cardsList.sections = {};

      /// Navegação
      cardsList.navigation = {};

      // Propriedades de 'cardsList.sections'
      let cardsListSections = cardsList.sections;

      /// Comando
      cardsListSections.command = new m.CardsList( { type: 'command' } );

      /// Criaturas
      cardsListSections.creatures = null;

      /// Equipamentos
      cardsListSections.equipments = null;

      /// Magias
      cardsListSections.magics = null;

      // Propriedades de 'cardsList.navigation'
      let listNavigation = cardsList.navigation;

      /// Seta para navegação anterior
      listNavigation.previousArrow = new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] );

      /// Seta para navegação posterior
      listNavigation.nextArrow = new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.arrow ] );

      // Propriedades de 'infoContainer'
      let infoContainer = deckBuildingScreen.infoContainer;

      /// Seções
      infoContainer.sections = {};

      // Propriedades de 'infoContainer.sections'
      let infoContainerSections = infoContainer.sections;

      /// Moldura esquerda
      infoContainerSections.leftFrame = new m.GameFrame( {
        name: 'frame-1',
        parent: infoContainer,
        height: 359,
        y: m.app.pixi.screen.height - 359
      } );

      /// Moldura central
      infoContainerSections.middleFrame = new m.GameFrame( {
        name: 'frame-2',
        parent: infoContainer,
        height: 359,
        y: m.app.pixi.screen.height - 359
      } );

      /// Moldura direita
      infoContainerSections.rightFrame = new m.GameFrame( {
        name: 'frame-3',
        parent: infoContainer,
        height: 359,
        y: m.app.pixi.screen.height - 359
      } );
    }
  }
} );

/// Propriedades do protótipo
DeckBuildingScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: DeckBuildingScreen }
} );

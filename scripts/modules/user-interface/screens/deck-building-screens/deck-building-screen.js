// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const DeckBuildingScreen = function ( config ) {
  // Iniciação de propriedades
  DeckBuildingScreen.init( this );

  // Superconstrutor
  m.GameScreen.call( this );

  // Configurações pós-superconstrutor

  /// Eventos

  //// Para configurar entrada da tela
  m.events.screenChangeEnd.enter.add( this, setupScreenEntering );

  //// Para configurar saída da tela
  m.events.screenChangeStart.leave.add( this, setupScreenLeaving );
}

/// Propriedades do construtor
defineProperties: {
  // Modo de layout padrão da tela
  DeckBuildingScreen.layoutMode = screen.availWidth >= m.GameFrame.sizes.fieldFrame.width * 3 ? 1 : 2;

  // Iniciação de propriedades
  DeckBuildingScreen.init = function ( deckBuildingScreen ) {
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
    cardsFilter.menu = new PIXI.Container();

    /// Altera barra visível do filtro de cartas
    cardsFilter.changeBar = function( newBar, menuSection ) {
      // Identificadores
      var currentBar = Object.values( cardsFilter.bars ).find( bar => bar.visible );

      // Para caso barra atual seja igual à nova
      if( currentBar == newBar ) {
        // Emite som de ação negada
        m.assets.audios.soundEffects[ 'click-deny' ].play();

        // Encerra função
        return false;
      }

      // Emite som para indicar mudança de barra
      m.assets.audios.soundEffects[ 'click-next' ].play();

      // Oculta menu de escolha de barras
      cardsFilter.menu.visible = false;

      // Limpa formatação da seção do menu atinente à nova barra
      this.menu.drawSection( menuSection );

      // Revela nova barra, e oculta a antiga
      [ newBar.visible, currentBar.visible ] = [ true, false ];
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

    /// Renderiza todo o menu
    cardsFilterMenu.draw = function () {
      // Identificadores
      let sections = Object.values( this.sections );

      // Renderiza cada seção do menu
      for( let section of sections ) this.drawSection( section );
    }

    /// Renderiza uma seção do menu
    cardsFilterMenu.drawSection = function ( targetSection, isHighlighted = false ) {
      // Identificadores
      var backgroundColor = isHighlighted ? m.data.colors.semiwhite1 : m.data.colors.semiblack1,
          textTint = isHighlighted ? m.data.colors.black : m.data.colors.white;

      // Renderização da seção

      /// Confecção
      targetSection.beginFill( backgroundColor );

      /// Corporificação
      targetSection.drawRect( 0, 0, targetSection.width, targetSection.height );

      /// Encerramento
      targetSection.endFill();

      // Ajuste de cor de seu texto
      targetSection.caption.tint = textTint;
    }

    /// Alterna exibição do menu
    cardsFilterMenu.toggle = function () {
      // Alternação da exibição
      return cardsFilterMenu.visible = !cardsFilterMenu.visible;
    }

    // Propriedades de 'cardsFilter.menu.sections'
    let filterMenuSections = cardsFilterMenu.sections;

    /// Criaturas
    filterMenuSections.creatures = cardsFilterMenu.addChild( new PIXI.Graphics() );

    /// Equipamentos
    filterMenuSections.equipments = cardsFilterMenu.addChild( new PIXI.Graphics() );

    /// Magias
    filterMenuSections.magics = cardsFilterMenu.addChild( new PIXI.Graphics() );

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

    /// Navega para cartas anteriores da lista visível
    listNavigation.toPrevious = function () {
      // Identificadores
      var targetList = Object.values( cardsList.sections ).find( list => list?.visible ),
          targetIndex = targetList.cards.findIndex( card => !card.x ) - 1;

      // Ajusta índice, para caso a primeira carta da lista seja a atualmente na primeira posição
      if( targetIndex == -1 ) targetIndex = targetList.cards.length - 1;

      // Reposiciona cartas da lista alvo
      return targetList.cards.arrange( targetIndex );
    }

    /// Navega para cartas posteriores da lista visível
    listNavigation.toNext = function () {
      // Identificadores
      var targetList = Object.values( cardsList.sections ).find( list => list?.visible ),
          targetIndex = targetList.cards.findIndex( card => !card.x ) + 1;

      // Ajusta índice, para caso a última carta da lista seja a atualmente na primeira posição
      if( targetIndex == targetList.cards.length ) targetIndex = 0;

      // Reposiciona cartas da lista alvo
      return targetList.cards.arrange( targetIndex );
    }

    // Propriedades de 'infoContainer'
    let infoContainer = deckBuildingScreen.infoContainer;

    /// Seções
    infoContainer.sections = {};

    /// Indica qual será a próxima moldura a exibir uma carta
    infoContainer.nextDisplayFrame = null;

    /// Ajusta seus componentes
    infoContainer.fitComponents = function () {
      // Identificadores
      var { middleFrame, rightFrame } = this.sections;

      // Redefine largura da moldura central com base no tamanho da tela
      middleFrame.draw( m.app.pixi.screen.width - ( this.width - middleFrame.width ) );

      // Reposiciona moldura direita, se aplicável
      if( rightFrame ) rightFrame.x = middleFrame.x + middleFrame.width;
    }

    // Propriedades de 'infoContainer.sections'
    let infoContainerSections = infoContainer.sections;

    /// Moldura esquerda
    infoContainerSections.leftFrame = null;

    /// Moldura central
    infoContainerSections.middleFrame = null;

    /// Moldura direita
    infoContainerSections.rightFrame = null;
  }

  // Atribui layout a ser usado pela tela
  DeckBuildingScreen.setLayout = function ( layoutMode = 1 ) {
    // Não executa função caso novo modo de layout já seja o atual
    if( DeckBuildingScreen.layoutMode == layoutMode ) return false;

    // Identificadores
    var infoContainer = m.GameScreen.current.infoContainer,
        infoSections = m.GameScreen.current.infoContainer.sections;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( [ 1, 2 ].includes( layoutMode ) );

    // Identifica novo modo de layout
    switch( layoutMode ) {
      case 1:
        // Cria moldura direita
        infoContainer.addChild( infoSections.rightFrame = new m.GameFrame( {
          name: 'frame-3', type: 'fieldFrame', x: infoSections.middleFrame.x + infoSections.middleFrame.width
        } ) );

        // Caso moldura esquerda já esteja com conteúdo, define próxima moldura a exibir conteúdo de cartas como a direita
        if( infoSections.leftFrame.content.card ) infoContainer.nextDisplayFrame = infoSections.rightFrame;

        // Atualiza bordas da moldura do meio
        infoSections.middleFrame.borders = 'top-bottom';

        // Ajusta componentes do contedor de informações
        infoContainer.fitComponents();
        break;
      case 2: {
        // Identificadores
        let focusedFrame = m.GameScreen.current.frames.find( frame => frame.isInFocus );

        // Desfaz foco de molduras, se aplicável
        if( focusedFrame ) m.GameFrame.setFocusedFrame( focusedFrame );

        // Define próxima moldura a exibir conteúdo de cartas como a esquerda
        infoContainer.nextDisplayFrame = infoSections.leftFrame;

        // Remove moldura direita da tela
        infoContainer.removeChild( infoSections.rightFrame );

        // Destrói moldura direita
        infoSections.rightFrame.destroy( { children: true } );

        // Desvincula moldura direita do contedor de informações
        infoSections.rightFrame = null;

        // Atualiza bordas da moldura do meio
        infoSections.middleFrame.borders = 'top-bottom-right';

        // Ajusta componentes do contedor de informações
        infoContainer.fitComponents();
      }
    }

    // Salva novo modo de layout
    return DeckBuildingScreen.layoutMode = layoutMode;
  }
}

/// Propriedades do protótipo
DeckBuildingScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: DeckBuildingScreen }
} );

// Funções

/// Configura entrada da tela
function setupScreenEntering() {
  // Identificadores
  var { cardsFilter, cardsList, infoContainer } = this;

  // Configurações das barras de filtro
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

  // Configurações do menu das barras de filtro
  configFilterMenu: {
    // Identificadores
    let [ sectionPaddingX, sectionPaddingY ] = [ 6, 4 ],
        textStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -19 },
        sectionNames = Object.keys( cardsFilter.menu.sections ),
        largestFilterBarWidth = Object.values( cardsFilter.bars ).reduce(
          ( accumulator, current ) => accumulator.sections.heading.width < current.sections.heading.width ? current : accumulator
        ).sections.heading.width;

    // Itera por seções do menu
    for( let i = 0; i < sectionNames.length; i++ ) {
      // Identificadores
      let [ menuSection, filterBar ] = [ cardsFilter.menu.sections[ sectionNames[ i ] ], cardsFilter.bars[ sectionNames[ i ] ] ],
          previousSection = cardsFilter.menu.sections[ sectionNames[ i - 1 ] ];

      // Reatualiza renderização da barra de filtros, se aplicável
      if( filterBar.sections.heading.width != largestFilterBarWidth ) filterBar.draw( largestFilterBarWidth );

      // Anula formatações de medidas da seção do menu
      Object.defineProperties( menuSection, {
        // Largura
        width: { value: 0, writable: true, enumerable: true },
        // Altura
        height: { value: 0, writable: true, enumerable: true }
      } );

      // Define medidas do menu
      [ menuSection.width, menuSection.height ] = [ largestFilterBarWidth, Math.abs( textStyle.fontSize ) + sectionPaddingY * 2 ];

      // Gera texto da seção
      menuSection.caption = menuSection.addChild( new PIXI.BitmapText( filterBar.sections.heading.caption.text, textStyle ) );

      // Posicionamentos

      /// Texto da seção
      menuSection.caption.position.set( sectionPaddingX, menuSection.height * .5 - menuSection.caption.height * .5 );

      /// Seção
      menuSection.y = previousSection ? previousSection.y + previousSection.height : 0;

      // Interatividade
      menuSection.buttonMode = menuSection.interactive = true;

      // Eventos

      /// Para alternar exibição do menu, ao se clicar no cabeçalho de uma de suas barras de filtros
      filterBar.sections.heading.addListener( 'click', cardsFilter.menu.toggle );

      /// Para mudar barra de filtros para a clicada
      menuSection.addListener( 'click', () => cardsFilter.changeBar( filterBar, menuSection ) );

      /// Para destacar seção do menu, ao pairar mouse sobre ela
      menuSection.addListener( 'mouseover', () => cardsFilter.menu.drawSection( menuSection, true ) );

      /// Para retirar destaque da seção do menu
      menuSection.addListener( 'mouseout', () => cardsFilter.menu.drawSection( menuSection ) );
    }

    // Evento para ocultar menu de seções, caso se tenha clicado em um objeto fora de si
    this.addListener( 'click', hideFilterMenuOnBlur, this.cardsFilter );

    // Renderização do menu
    cardsFilter.menu.draw();

    // Ocultamento do menu
    cardsFilter.menu.visible = false;

    // Inserção do menu na tela
    this.addChild( cardsFilter.menu );

    // Posicionamento do menu
    cardsFilter.menu.position.set( 0, cardsFilter.bars.command.height );
  }

  // Configurações do contedor de informações
  configInfoContainer: {
    // Identificadores
    let sections = infoContainer.sections,
        { leftFrame, middleFrame, rightFrame } = sections,
        middleFrameBorders = 'top-bottom' + ( DeckBuildingScreen.layoutMode == 1 ? '' : '-right' );

    // Geração das molduras

    /// Esquerda
    leftFrame = infoContainer.addChild( infoContainer.nextDisplayFrame = sections.leftFrame = new m.GameFrame( {
      name: 'frame-1', type: 'fieldFrame', x: 0
    } ) );

    /// Central
    middleFrame = infoContainer.addChild( sections.middleFrame = new m.GameFrame( {
      name: 'frame-2', type: 'fieldFrame', x: sections.leftFrame.x + sections.leftFrame.width, borders: middleFrameBorders
    } ) );

    /// Direita
    if( DeckBuildingScreen.layoutMode == 1 ) rightFrame = infoContainer.addChild( sections.rightFrame = new m.GameFrame( {
      name: 'frame-3', type: 'fieldFrame', x: sections.middleFrame.x + sections.middleFrame.width
    } ) );

    // Ajusta componentes do contedor de informações
    infoContainer.fitComponents();

    // Inserções

    /// De título sobre escolha do comandante na moldura central
    buildCommanderCaption( middleFrame );

    /// De botão de voltar na moldura central
    buildBackButton( middleFrame, () => m.GameScreen.change( new m.OpeningScreen() ) );

    /// Do contedor de informações na tela
    this.addChild( infoContainer );

    // Posicionamento do contedor de informações
    infoContainer.position.set( m.app.pixi.screen.width * .5 - infoContainer.width * .5, m.app.pixi.screen.height - infoContainer.height );
  }

  // Configurações da lista de cartas
  configCardsList: {
    // Identificadores
    let listSections = cardsList.sections,
        { previousArrow, nextArrow } = cardsList.navigation,
        commandBar = cardsFilter.bars.command;

    // Adiciona componentes à tela
    this.addChild( listSections.command, previousArrow, nextArrow );

    // Configura setas
    for( let arrow of [ previousArrow, nextArrow ] ) {
      // Tamanho
      arrow.scale.set( .4 );

      // Âncoras
      arrow.anchor.set( .5 );

      // Interatividade
      arrow.buttonMode = arrow.interactive = true;
    }

    // Rotaciona seta de navegação posterior
    nextArrow.angle = 180;

    // Posicionamentos

    /// Da lista de cartas de comandantes
    listSections.command.position.set(
      ( m.app.pixi.screen.width - listSections.command.displayOffset ) / 2,
      commandBar.height + ( m.app.pixi.screen.height - commandBar.height - infoContainer.height ) * .5 - listSections.command.height * .5
    );

    /// Horizontal da seta para navegação anterior
    previousArrow.x = listSections.command.x * .5;

    /// Horizontal da seta para navegação posterior
    nextArrow.x = m.app.pixi.screen.width - previousArrow.x;

    /// Vertical das setas de navegação
    for( let arrow of [ previousArrow, nextArrow ] ) arrow.y = listSections.command.y + listSections.command.height * .5;

    // Eventos

    /// Para emissão do som de retroceder
    previousArrow.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-previous' ].play() );

    /// Para navegação para carta anterior da lista visível
    previousArrow.addListener( 'click', cardsList.navigation.toPrevious, cardsList.navigation );

    /// Para emissão do som de avançar
    nextArrow.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-next' ].play() );

    /// Para navegação para carta posterior da lista visível
    nextArrow.addListener( 'click', cardsList.navigation.toNext, cardsList.navigation );
  }

  // Eventos

  /// Adiciona evento de definição da moldura em foco
  window.addEventListener( 'keydown', setFocusedFrame );

  /// Adiciona evento de mudança do componente visível na área de informações de molduras
  window.addEventListener( 'keydown', changeFrameInfoComponent );

  /// Adiciona evento de alternamento da exibição das seções de cartas
  window.addEventListener( 'keydown', toggleCardSections );

  /// Adiciona evento de alternamento do modo de layout
  window.addEventListener( 'keydown', changeLayoutMode );

  // Depuração
  window.deckBuildingScreen = this;
  window.cardsFilter = this.cardsFilter;
  window.cardsList = this.cardsList;
}

/// Configura saída da tela
function setupScreenLeaving() {
  // Remove eventos 'keydown'
  for( let eventHandler of [ setFocusedFrame, changeFrameInfoComponent, toggleCardSections, changeLayoutMode ] )
    window.removeEventListener( 'keydown', eventHandler );
}

/// Oculta menu de filtros caso tenha se clicado fora de si
function hideFilterMenuOnBlur() {
  // Apenas executa função se menu estiver visível
  if( !this.menu.visible ) return;

  // Identificadores
  var target = m.app.pixi.renderer.plugins.interaction.eventData.target,
      filterHeadings = Object.values( this.bars ).map( bar => bar.sections.heading );

  // Itera por alvos clicados
  while( target ) {
    // Caso objeto clicado esteja no menu ou seja um cabeçalho da barra de filtros, encerra função
    if( target == this.menu || filterHeadings.includes( target ) ) return;

    // Atualiza alvo atual
    target = target.parent;
  }

  // Oculta menu
  this.menu.visible = false;
}

/// Monta título sobre escolha de comandante
function buildCommanderCaption( targetFrame ) {
  // Identificadores
  var caption = targetFrame.caption = targetFrame.addChild( new PIXI.Container() );

  // Geração do título
  caption.heading = caption.addChild( new PIXI.BitmapText(
    'Escolhe o Comandante', { fontName: m.assets.fonts.sourceSansPro.large.name, fontSize: -22 }
  ) );

  // Geração do subtítulo
  caption.subheading = caption.addChild( new PIXI.BitmapText(
    'com um duplo clique', { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -16 }
  ) );

  // Posicionamento horizontal dos componentes do título
  for( let headingType of [ 'heading', 'subheading' ] ) caption[ headingType ].x = caption.width * .5 - caption[ headingType ].width * .5;

  /// Posicionamento vertical do subtítulo
  caption.subheading.y = caption.heading.y + caption.heading.height;

  // Posicionamento do título
  caption.position.set( targetFrame.width * .5 - caption.width * .5, 24 );

  // Retorna título
  return caption;
}

/// Monta botão de voltar
function buildBackButton( targetFrame, action ) {
  // Identificadores
  var button = targetFrame.button = targetFrame.addChild( new PIXI.Graphics() );

  // Geração do texto
  button.bitmap = button.addChild( new PIXI.BitmapText(
    'Voltar', { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -19 }
  ) );

  // Renderização do botão

  /// Preenchimento
  button.beginFill( m.data.colors.darkRed );

  /// Confecção
  button.drawRoundedRect( 0, 0, button.width + 60, button.height + 4, 25 );

  /// Finalização
  button.endFill();

  // Posicionamento do texto
  button.bitmap.position.set( button.width * .5 - button.bitmap.width * .5, button.height * .5 - button.bitmap.height * .5 );

  // Posicionamento do botão
  button.position.set( targetFrame.width * .5 - button.width * .5, targetFrame.height - button.height - 18 );

  // Interatividade
  button.buttonMode = button.interactive = true;

  // Eventos

  /// Emissão do som de retroceder
  button.addListener( 'click', () => m.assets.audios.soundEffects[ 'click-previous' ].play() );

  /// Execução da ação passada
  button.addListener( 'click', action );

  // Retorna botão
  return button;
}

/// Define moldura em foco
function setFocusedFrame( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( ![ 'Digit1', 'Digit2' ].includes( event.code ) || event.ctrlKey || !event.shiftKey || !event.altKey ) return;

  // Apenas executa função caso a moldura direita exista
  if( !m.GameScreen.current.infoContainer.sections.rightFrame ) return;

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  event.preventDefault();

  // Alteração da moldura em foco
  switch( event.code ) {
    case 'Digit1':
      return m.GameFrame.setFocusedFrame( m.GameScreen.current.infoContainer.sections.leftFrame );
    case 'Digit2':
      return m.GameFrame.setFocusedFrame( m.GameScreen.current.infoContainer.sections.rightFrame );
  }
}

/// Altera componente visível na área de informações de molduras
function changeFrameInfoComponent( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( ![ 'Digit1', 'Digit2' ].includes( event.code ) || event.altKey || [ event.shiftKey, event.ctrlKey ].every( key => !key ) ) return;

  // Captura conteúdo da moldura alvo
  var targetFrameContent = ( function () {
    switch( event.code ) {
      case 'Digit1':
        return m.GameScreen.current.infoContainer.sections.leftFrame.content;
      case 'Digit2':
        return m.GameScreen.current.infoContainer.sections.rightFrame?.content;
    }
  } )();

  // Identifica conteúdo alvo
  var targetComponent =
    event.shiftKey && event.ctrlKey ? targetFrameContent?.card?.info.cardCommand :
    event.shiftKey                  ? targetFrameContent?.card?.info.cardStats :
    event.ctrlKey                   ? targetFrameContent?.card?.info.cardEffects : null;

  // Alteração do componente visível na área de informações
  if( targetComponent ) targetFrameContent.toggleVisibleComponent( targetComponent );

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Alterna exibição das seções de cartas
function toggleCardSections( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( event.code != 'Digit9' ) return;

  // Captura escopos alvos
  var scopes =
    event.ctrlKey  ? [ 'list', 'frame' ] :
    event.shiftKey ? [ 'frame' ] :  [ 'list' ];

  // Define se seções dos escopos devem ser exibidas ou não
  var scopesBoolean = !m.Card.sectionsVisibility[ scopes[0] ];

  // Itera por escopos alvos
  for( let scope of scopes ) {
    // Atualiza exibição das seções em escopo atual
    m.Card.sectionsVisibility[ scope ] = scopesBoolean;

    // Atualiza exibição das seções em cartas do escopo atual
    switch( scope ) {
      case 'list':
        for( let listName in m.GameScreen.current.cardsList.sections ) {
          // Identificadores
          let listCards = m.GameScreen.current.cardsList.sections[ listName ]?.cards;

          // Filtra listas inexistentes
          if( !listCards ) continue;

          // Atualiza visibilidade de seções de cartas da lista alvo
          for( let card of listCards ) card.body.updateSectionsVisibility( scope );
        }
        break;
      case 'frame':
        for( let frame of m.GameScreen.current.frames ) frame.content.card?.body.updateSectionsVisibility( scope );
    }
  }

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Alterna modo de layout
function changeLayoutMode( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( event.code != 'Digit0' ) return;

  // Alterna modo de layout
  if( event.ctrlKey ) {
    // Alternação do modo de layout
    DeckBuildingScreen.setLayout( DeckBuildingScreen.layoutMode == 1 ? 2 : 1 );
  }

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

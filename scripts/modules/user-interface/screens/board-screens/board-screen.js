// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const BoardScreen = function ( config = {} ) {
  // Iniciação de propriedades
  BoardScreen.init( this );

  // Superconstrutor
  m.GameScreen.call( this, config );

  // Configurações pós-superconstrutor

  /// Eventos

  //// Para configurar entrada da tela
  m.events.screenChangeEnd.enter.add( this, setupScreenEntering );

  //// Para configurar saída da tela
  m.events.screenChangeStart.leave.add( this, setupScreenLeaving );
};

/// Propriedades do construtor
defineProperties: {
  // Modo de layout padrão da tela
  BoardScreen.layoutMode = 1;

  // Iniciação de propriedades
  BoardScreen.init = function ( boardScreen ) {
    // Chama 'init' ascendente
    m.GameScreen.init( boardScreen );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( boardScreen instanceof BoardScreen );

    // Atribuição de propriedades iniciais

    /// Nome
    boardScreen.name = 'board-screen';

    /// Barra de informações
    boardScreen.infoBar = new PIXI.Graphics();

    /// Partida
    boardScreen.match = null;

    /// Menu de contexto
    boardScreen.contextMenu = null;

    // Atribuição de propriedades de 'infoBar'
    let infoBar = boardScreen.infoBar;

    /// Seções
    infoBar.sections = {};

    /// Renderiza barra de informações
    infoBar.draw = function () {
      // Identificadores
      var { general: generalSection, odd: oddSection, even: evenSection } = this.sections,
          [ barHeight, sectionsMarginX ] = [ this.height, 32 ];

      // Limpa renderização atual
      this.clear();

      // Renderização do botão

      /// Preenchimento
      this.beginFill( m.data.colors.semiblack4 );

      /// Confecção
      this.drawRect( 0, 0, m.app.pixi.screen.width, barHeight );

      /// Finalização
      this.endFill();

      // Posicionamento dos contedores

      /// Contedor da seção geral
      generalSection.position.set( this.width * .5 - generalSection.width * .5, barHeight * .5 - generalSection.height * .5 );

      /// Contedor da seção ímpar
      oddSection.position.set( sectionsMarginX, 0 );

      /// Contedor da seção par
      evenSection.position.set( this.width - evenSection.width - sectionsMarginX, 0 );

      // Força altura da barra de informações a continuar igual ao valor original
      this.height = barHeight;
    }

    /// Atualiza seção de dados dos baralhos do jogo
    infoBar.updateDeckData = function ( eventData ) {
      // Identificadores
      var { eventTarget: card, formerActivity } = eventData,
          activitySections = this.sections[ card.deck.owner.parity ].sections.deckData.sections,
          [ formerSection, newSection ] = [ activitySections[ formerActivity ], activitySections[ card.activity ] ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( card instanceof m.Card );
        m.oAssert( formerActivity == 'unlinked' || formerSection );
        m.oAssert( card.activity == 'unlinked' || newSection );
      }

      // Decrementa em um quantidade de cartas da atividade original da carta alvo, se aplicável
      if( formerSection ) formerSection.bitmap.text = ( Number( formerSection.bitmap.text ) - 1 ).toString();

      // Incrementa em um quantidade de cartas da atividade nova da carta alvo, se aplicável
      if( newSection ) newSection.bitmap.text = ( Number( newSection.bitmap.text ) + 1 ).toString();
    }

    /// Atualiza seção de pontos de destino
    infoBar.updateFateData = function ( eventData ) {
      // Identificadores
      var { eventTarget: player } = eventData,
          { fateData } = this.sections[ player.parity ].sections;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( player instanceof m.Player );

      // Atualiza texto sobre pontos de destino do jogador alvo
      fateData.bitmap.text = Object.values( player.fatePoints.current ).reduce( ( accumulator, current ) => accumulator + current ).toString();
    }

    // Atribuição de propriedades de 'infoBar.sections'
    let infoBarSections = infoBar.sections;

    /// Seção geral
    infoBarSections.general = infoBar.addChild( new PIXI.Container() );

    /// Seção ímpar
    infoBarSections.odd = infoBar.addChild( new PIXI.Container() );

    /// Seção par
    infoBarSections.even = infoBar.addChild( new PIXI.Container() );
  }

  // Atribui layout a ser usado pela tela
  BoardScreen.setLayout = function ( layoutMode = 1 ) {
    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( m.GameScreen.current instanceof BoardScreen );
      m.oAssert( [ 1, 2 ].includes( layoutMode ) );
    }

    // Não executa função caso novo modo de layout já seja o atual
    if( BoardScreen.layoutMode == layoutMode ) return false;

    // Atualiza tamanho do canvas segundo seu novo modo de layout
    switch( layoutMode ) {
      case 1:
        [ m.app.view.width, m.app.view.height ] = [ m.app.defaultViewSize.width, m.app.defaultViewSize.height ];
        break;
      case 2:
        [ m.app.view.width, m.app.view.height ] = [ 1800, 900 ];
    }

    // Redimensiona tela do jogo
    for( let size of [ 'width', 'height' ] ) m.app.pixi.screen[ size ] = m.app.view[ size ];

    // Ajusta tamanho do canvas
    m.app.adjustViewSize();

    // Salva novo modo de layout
    return BoardScreen.layoutMode = layoutMode;
  }
}

/// Propriedades do protótipo
BoardScreen.prototype = Object.create( m.GameScreen.prototype, {
  // Construtor
  constructor: { value: BoardScreen }
} );

// Funções

/// Configura entrada da tela
function setupScreenEntering() {
  // Identificadores
  var gameMatch = this.match = m.GameMatch.current = new m.GameMatch( {
        decks: { odd: m.GameUser.current.decks[ 0 ], even: m.GameUser.current.decks[ 1 ] }
      } ),
      { decks: gameDecks, players: gamePlayers } = gameMatch,
      { field, pools } = gameMatch.environments;

  // Molduras da tela

  /// Do rol ímpar
  pools.odd.addChild( new m.GameFrame( {
    name: 'frame-1', type: 'poolFrame', substitute: pools.odd.reserve, y: pools.odd.reserve.y - m.Pool.paddingY * .5
  } ) );

  /// Do rol par
  pools.even.addChild( new m.GameFrame( {
    name: 'frame-2', type: 'poolFrame', substitute: pools.even.reserve, y: pools.even.reserve.y - m.Pool.paddingY * .5
  } ) );

  /// Da grade ímpar do campo
  field.addChild( new m.GameFrame( {
    name: 'frame-3', type: 'fieldFrame', substitute: field.grids.odd, y: field.grids.odd.y - m.Field.paddingY * .5
  } ) );

  /// Da grade par do campo
  field.addChild( new m.GameFrame( {
    name: 'frame-4', type: 'fieldFrame', substitute: field.grids.even, y: field.grids.even.y - m.Field.paddingY * .5
  } ) );

  // Monta barra de informações
  buildInfoBar: {
    // Identificadores
    let { infoBar } = this,
        { general: generalSection, odd: oddSection, even: evenSection } = infoBar.sections,
        { displayName: userName, image: userImage } = m.GameUser.current.account,
        textStyle = { fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -19 },
        [ barHeight, outerMarginX ] = [ 40, 36 ];

    // Montagem dos contedores

    /// Geral
    generalSection: {
      generalSection.addChild( new PIXI.BitmapText( 'Etapa do Arranjo', textStyle ) );
    }

    /// De paridades
    paritiesSection: {
      // Itera por paridades
      for( let parity of [ 'odd', 'even' ] ) {
        // Identificadores
        let barSection = infoBar.sections[ parity ],
            componentSections = barSection.sections = {},
            accountData = componentSections.accountData = barSection.addChild( new PIXI.Container() ),
            deckData = componentSections.deckData = barSection.addChild( new PIXI.Container() ),
            deckSections = deckData.sections = {},
            fateData = componentSections.fateData = barSection.addChild( new PIXI.Container() ),
            componentSectionsArray = parity == 'odd' ? [ accountData, deckData, fateData ] : [ fateData, deckData, accountData ],
            marginX = 4;

        // Conteúdo da subseção de dados da conta
        accountDataContent: {
          // Geração do nome do jogador
          accountData.playerName = accountData.addChild( new PIXI.BitmapText( userName, textStyle ) );

          // Geração da imagem do jogador
          accountData.playerImage = accountData.addChild( new PIXI.Sprite.from( userImage ) );

          // Redimensionamento da imagem
          [ accountData.playerImage.width, accountData.playerImage.height ] =  [ barHeight, barHeight ];
        }

        // Conteúdo da subseção de dados do baralho
        deckDataContent: {
          // Itera por atividades
          for( let activity of [ 'active', 'suspended', 'withdrawn', 'ended' ] ) {
            // Identificadores
            let activityContainer = deckSections[ activity ] = deckData.addChild( new PIXI.Container() ),
                activityIcon = activityContainer.icon = activityContainer.addChild(
                  new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.activities[ activity ] ] )
                ),
                activityText = activityContainer.bitmap = activityContainer.addChild( new PIXI.BitmapText( '0', textStyle ) );

            // Redimensiona ícone
            activityIcon.scale.set( .28 );

            // Posiciona componentes

            /// Ícone
            activityIcon.position.set( 0, activityContainer.height * .5 - activityIcon.height * .5 );

            /// Texto
            activityText.position.set( activityIcon.width + marginX, activityContainer.height * .5 - activityText.height * .5 );

            // Interatividade
            activityIcon.interactive = true;

            // Texto suspenso

            /// Definição
            activityIcon.hoverText =
              'Cartas ' + m.displayTexts.getParity( parity, { plural: true } ).toLowerCase() + ' ' +
              m.displayTexts.getActivity( activity, { plural: true, feminine: true } ).toLowerCase();

            /// Nomeação
            activityIcon.hoverTextName = `info-bar-hover-text`;

            /// Adição de evento para exibição de texto suspenso
            activityIcon.addListener( 'mouseover', m.app.showHoverText );
          }
        }

        // Conteúdo da subseção de pontos de destino
        fateDataContent: {
          // Geração do ícone
          fateData.icon = fateData.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.fatePoints ] ) );

          // Geração do texto
          fateData.bitmap = fateData.addChild( new PIXI.BitmapText( '0', textStyle ) );

          // Redimensionamento do ícone
          fateData.icon.scale.set( .28 );

          // Posicionamento dos componentes

          /// Ícone
          fateData.icon.position.set( 0, fateData.height * .5 - fateData.icon.height * .5 );

          /// Texto
          fateData.bitmap.position.set( fateData.icon.width + marginX, fateData.height * .5 - fateData.bitmap.height * .5 );

          // Interatividade
          fateData.icon.interactive = true;

          // Texto suspenso

          /// Definição
          fateData.icon.hoverText =
            m.displayTexts.getMisc( 'fatePoints', { plural: true } ) + ' ' + m.displayTexts.getParity( parity, { plural: true } ).toLowerCase();

          /// Nomeação
          fateData.icon.hoverTextName = `info-bar-hover-text`;

          /// Adição de evento para exibição de texto suspenso
          fateData.icon.addListener( 'mouseover', m.app.showHoverText );
        }

        // Iteração por subseções
        for( let x = 0; x < componentSectionsArray.length; x++ ) {
          // Identificadores
          let subSection = componentSectionsArray[ x ],
              previousSection = componentSectionsArray[ x - 1 ],
              componentsArray = parity == 'odd' && subSection != fateData ? subSection.children.slice().reverse() : subSection.children,
              innerMarginX = subSection == deckData ? 16 : 8;

          // Posicionamento da subseção
          if( previousSection ) subSection.x = previousSection.x + previousSection.width + outerMarginX;

          // Iteração por componentes
          for( let y = 0; y < componentsArray.length; y++ ) {
            // Identificadores
            let [ currentComponent, previousComponent ] = [ componentsArray[ y ], componentsArray[ y - 1 ] ];

            // Posicionamento do componente alvo

            /// Horizontal
            if( previousComponent ) currentComponent.x = previousComponent.x + previousComponent.width + innerMarginX;

            /// Vertical
            currentComponent.y = barHeight * .5 - currentComponent.height * .5;
          }
        }
      }
    }

    // Força altura da barra de informações a ser igual ao valor previsto
    infoBar.height = barHeight;

    // Renderiza barra de informações
    infoBar.draw();

    // Inseri barra de informações na tela
    this.addChild( infoBar );
  }

  // Inicia partida
  gameMatch.begin();

  // Gera e inseri menu de contexto da tela
  this.addChild( this.contextMenu = new m.GameContextMenu() );

  // Eventos

  /// Adiciona evento de definição da moldura em foco
  window.addEventListener( 'keydown', setFocusedFrame );

  /// Adiciona evento de exibição das molduras da tela
  window.addEventListener( 'keydown', toggleFrame );

  /// Adiciona evento de mudança do componente visível na área de informações de molduras
  window.addEventListener( 'keydown', changeFrameContentComponent );

  /// Adiciona evento para filtrar exibição de cartas segundo sua atividade
  window.addEventListener( 'keydown', showCardsByActivity );

  /// Adiciona evento para filtrar exibição de cartas segundo propriedades da carta alvo
  window.addEventListener( 'keydown', showCardsByTargetCardProperties );

  /// Adiciona evento para desfazer filtros de exibição de cartas
  window.addEventListener( 'keyup', showAllCards );

  /// Adiciona evento de alternamento da exibição das seções de cartas
  window.addEventListener( 'keydown', toggleCardSections );

  /// Adiciona evento de alternamento do modo de layout
  window.addEventListener( 'keydown', changeLayoutMode );

  // Disposição de cartas no campo para amostra, se baralhos do jogo forem os de amostra
  setupField: {
    // Identificadores
    let matchDecks = Object.values( gameDecks ),
        sampleDeck1 = matchDecks.find( deck => deck.name == 'first-sample-main-deck' ),
        sampleDeck2 = matchDecks.find( deck => deck.name == 'second-sample-main-deck' );

    // Para caso baralho de amostra 1 exista
    if( sampleDeck1 ) {
      // Identificadores
      let orcWarlock = sampleDeck1.cards.find( card => card instanceof m.OrcWarlock ),
          orcAxeman = sampleDeck1.cards.find( card => card instanceof m.OrcAxeman );

      // Ativa orque bruxo
      orcWarlock.activate( 'A1' );

      // Afasta orque machadeiro
      orcAxeman.inactivate( 'withdrawn' );

      // Conjura espírito
      orcWarlock.summon( new m.Spirit( { summoner: orcWarlock } ) , 'B1' );

      // Conjura demônio
      orcWarlock.summon( new m.Demon( { summoner: orcWarlock } ) , 'B2' );

      // Ativa morto-vivo
      new m.Undead( { caller: orcWarlock, being: orcAxeman } ).activate( 'B3' );

      // Ativa golem
      new m.Golem( { caller: orcWarlock } ).activate( 'B4' );

      // Ativa urso
      new m.Bear( { caller: orcWarlock } ).activate( 'A2' );

      // Ativa lobo
      new m.Wolf( { caller: orcWarlock } ).activate( 'A3' );

      // Ativa enxame
      new m.Swarm( { caller: orcWarlock } ).activate( 'A4' );
    }

    // Para caso baralho de amostra 2 exista
    if( sampleDeck2 ) {
      // Identificadores
      let humanWarlock = sampleDeck2.cards.find( card => card instanceof m.HumanWarlock ),
          gnomeTheurgist = sampleDeck2.cards.find( card => card instanceof m.GnomeTheurgist ),
          commanderDofro = sampleDeck2.cards.commander,
          mediumWeapon = sampleDeck2.cards.find( card => card instanceof m.Weapon && card.content.typeset.size == 'medium' ),
          mediumGarment = sampleDeck2.cards.find( card => card instanceof m.Garment && card.content.typeset.size == 'medium' );

      // Ativa humano bruxo
      humanWarlock.activate( 'A1' );

      // Vicula equipamentos a humano

      /// Arma
      mediumWeapon.activate( humanWarlock );

      /// Traje
      mediumGarment.activate( humanWarlock );

      // Conjura salamandra dourada
      humanWarlock.summon( new m.GoldenSalamander( { summoner: humanWarlock } ) , 'B1' );

      // Conjura salamandra anilada
      humanWarlock.summon( new m.IndigoSalamander( { summoner: humanWarlock } ) , 'B2' );

      // Ativa gnomo teurgo
      gnomeTheurgist.activate( 'A4' );

      // Conjura tulpa
      gnomeTheurgist.summon( new m.Tulpa( { summoner: gnomeTheurgist } ) , 'B3' );

      // Conjura anjo
      gnomeTheurgist.summon( new m.Angel( { summoner: gnomeTheurgist } ) , 'B4' );

      // Ativa comandante
      commanderDofro.activate( 'A3' );
    }
  }

  // Variáveis globais, para depuração
  if( m.app.isInDevelopment ) {
    // Variáveis da partida
    [ window.gameMatch, window.gamePlayers, window.gameDecks, window.field, window.pools ] = [ gameMatch, gamePlayers, gameDecks, field, pools ];

    // Outras variáveis
    [ window.infoBar, window.contextMenu ] = [ this.infoBar, this.contextMenu ];
  }
}

/// Configura saída da tela
function setupScreenLeaving() {
  // Remove eventos 'keydown'
  for( let handler of [ setFocusedFrame, toggleFrame, changeFrameContentComponent, showCardsByActivity, showCardsByTargetCardProperties, toggleCardSections ] )
    window.removeEventListener( 'keydown', handler );

  // Remove eventos 'keyup'
  for( let handler of [ showAllCards ] ) window.removeEventListener( 'keyup', handler );

  // Remove variáveis globais, se em ambiente de desenvolvimento
  if( m.app.isInDevelopment )
    for( let key of [ 'gameMatch', 'gamePlayers', 'gameDecks', 'field', 'pools', 'infoBar', 'contextMenu' ] ) window[ key ] = null;
}

/// Define moldura em foco
function setFocusedFrame( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( ![ 'Digit1', 'Digit2', 'Digit3', 'Digit4' ].includes( event.code ) || event.ctrlKey || !event.shiftKey || !event.altKey ) return;

  // Alteração da moldura em foco
  m.GameFrame.setFocusedFrame( m.GameScreen.current.frames[ event.code.slice( 'Digit'.length ) - 1 ] );

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Controla exibição das molduras da tela
function toggleFrame( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( ![ 'Digit1', 'Digit2', 'Digit3', 'Digit4' ].includes( event.code ) ) return;

  // Identifica moldura alvo
  var targetFrame = m.GameScreen.current.frames[ event.code.slice( 'Digit'.length ) - 1 ];

  // Se moldura alvo estiver em foco ou uma tecla de controle foi pressionada, sempre mostra moldura; do contrário, alterna sua exibição
  targetFrame.isInFocus || [ event.shiftKey, event.ctrlKey, event.altKey ].some( key => key ) ? targetFrame.show() : targetFrame.toggle();

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Altera componente visível do conteúdo em molduras
function changeFrameContentComponent( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( ![ 'Digit1', 'Digit2', 'Digit3', 'Digit4' ].includes( event.code ) || event.altKey || [ event.shiftKey, event.ctrlKey ].every( key => !key ) ) return;

  // Identificadores
  var targetFrameContent = m.GameScreen.current.frames[ event.code.slice( 'Digit'.length ) - 1 ].content,
      targetComponent =
        event.shiftKey && event.ctrlKey ? targetFrameContent.container?.info.cardCommand :
        event.shiftKey                  ? targetFrameContent.container?.info.cardStats :
        event.ctrlKey                   ? targetFrameContent.container?.info.cardEffects : null;

  // Alteração do componente visível na moldura
  if( targetComponent ) targetFrameContent.toggleVisibleComponent( targetComponent );

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Filtra exibição de cartas segundo sua atividade
function showCardsByActivity( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( event.code != 'Digit5' ) return;

  // Identifica atividade alvo
  var targetActivity =
    event.shiftKey && event.ctrlKey ? [ 'ended' ] :
    event.shiftKey                  ? [ 'withdrawn' ] :
    event.ctrlKey                   ? [ 'active' ] : [ 'suspended' ];

  // Itera por baralhos da partida
  for( let deck of [ 'odd', 'even' ] ) {
    // No baralho do jogo, apenas deixa visível cartas da atividade alvo
    m.GameMatch.current.decks[ deck ].cards.forEach( card => card.visible = card.activity == targetActivity ? true : false );

    // Se aplicável, oculta todas as cartas do baralho coadjuvante
    m.GameMatch.current.decks[ deck ].sideDeck?.cards.forEach( card => card.visible = false );
  }

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Filtra exibição de cartas segundo propriedades da carta alvo
function showCardsByTargetCardProperties( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( event.code != 'Digit6' ) return;

  // Captura carta alvo
  var targetCard = ( function () {
    // Captura posição atual do mouse
    var mousePositions = m.app.pixi.renderer.plugins.interaction.mouse.global;

    // Itera por baralhos principais
    for( let deck of [ 'odd', 'even' ] ) {
      // Se aplicável, encontra carta em que mouse está pairado
      let targetCard = m.GameMatch.current.decks[ deck ].cards.find( function ( card ) {
        // Captura medidas da carta
        var cardBounds = card.getBounds();

        // Identifica se mouse está sobre carta
        return ( mousePositions.x >= cardBounds.x && mousePositions.x <= cardBounds.x + cardBounds.width ) &&
               ( mousePositions.y >= cardBounds.y && mousePositions.y <= cardBounds.y + cardBounds.height );
      } );

      // Caso uma carta alvo tenha sido encontrada, retorna-a
      if( targetCard ) return targetCard;
    }
  } )();

  // Encerra função caso não haja uma carta alvo
  if( !targetCard ) return;

  // Captura escopo alvo
  var scope =
    event.shiftKey ? 'inUse' :
    event.ctrlKey  ? 'owned' : 'attachments';

  // Executa filtro segundo escopo
  switch( scope ) {
    // Para cartas vinculadas à ativa
    case 'attachments':
      applyFilter( function ( card ) {
        // Para entes
        if( card instanceof m.Being ) return false;

        // Para demais casos
        for( let attachment of targetCard.attachments.external ) {
          // Verifica se vinculado direto é igual carta alvo
          if( attachment == card ) return true;

          // Verifica se um dos vinculados de vinculado é igual carta alvo
          if( attachment.attachments.external.includes( card ) ) return true;
        }
        return false;
      } );
      break;
    // Para cartas pertencentes à ativa
    case 'owned':
      applyFilter( function ( card ) {
        // Para entes
        if( card instanceof m.Being ) return false;

        // Para equipamentos
        if( card instanceof m.Equipment ) {
          for( let attachment of targetCard.attachments.external ) {
            // Verifica se vinculado direto é igual carta alvo
            if( attachment == card ) return true;

            // Verifica se um dos vinculados de vinculado é igual carta alvo
            if( attachment.attachments.external.includes( card ) ) return true;
          }
          return false;
        }

        // Para magias
        if( card instanceof m.Magic ) return card.channeler == targetCard;
      } );
      break;
    // Para cartas em uso pela ativa
    case 'inUse':
      applyFilter( function ( card ) {
        // Para cartas que não estão em uso e entes
        if( !card.isInUse || card instanceof m.Being ) return false;

        // Para equipamentos
        if( card instanceof m.Equipment ) {
          for( let attachment of targetCard.attachments.external ) {
            // Verifica se vinculado direto é igual carta alvo
            if( attachment == card ) return true;

            // Verifica se um dos vinculados de vinculado é igual carta alvo
            if( attachment.attachments.external.includes( card ) ) return true;
          }
          return false;
        }

        // Para magias
        if( card instanceof m.Magic ) return card.channeler == targetCard;
      } );
  }

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();

  // Funções

  /// Aplica filtro de visibilidade das cartas
  function applyFilter( filterCallback ) {
    // Itera por baralhos da partida
    for( let deck of [ 'odd', 'even' ] ) {
      // No baralho do jogo, apenas deixa visível cartas que atenderem ao filtro
      m.GameMatch.current.decks[ deck ].cards.forEach( ( card ) => card.visible = card == targetCard || filterCallback( card ) ? true : false );

      // Se aplicável, oculta todas as cartas do baralho coadjuvante
      m.GameMatch.current.decks[ deck ].sideDeck?.cards.forEach( card => card.visible = false );
    }
  }
}

/// Desfaz filtros de exibição de cartas, de modo a mostrar todas
function showAllCards( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( ![ 'Digit5', 'Digit6' ].includes( event.code ) ) return;

  // Itera por baralhos da partida
  for( let deck of [ 'odd', 'even' ] ) {
    // Revela todas as cartas do baralho do jogo
    m.GameMatch.current.decks[ deck ].cards.forEach( card => card.visible = true );

    // Se aplicável, revela todas as cartas do baralho coadjuvante
    m.GameMatch.current.decks[ deck ].sideDeck?.cards.forEach( card => card.visible = true );
  }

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
    event.shiftKey && event.ctrlKey ? [ 'field', 'frame', 'pool' ] :
    event.shiftKey                  ? [ 'frame' ]  :
    event.ctrlKey                   ? [ 'field' ] : [ 'pool' ];

  // Define se seções dos escopos devem ser exibidas ou não
  var scopesBoolean = !m.Card.sectionsVisibility[ scopes[0] ];

  // Itera por escopos alvos
  for( let scope of scopes ) {
    // Atualiza exibição das seções em escopo atual
    m.Card.sectionsVisibility[ scope ] = scopesBoolean;

    // Atualiza exibição das seções em cartas do escopo atual
    switch( scope ) {
      case 'field':
        for( let grid of [ 'odd', 'even' ] ) m.GameMatch.current.environments.field.grids[ grid ].cards.forEach(
          card => card.body.updateSectionsVisibility( scope )
        );
        break;
      case 'pool':
        for( let pool of [ 'odd', 'even' ] ) {
          for( let environment of [ 'table', 'reserve' ] ) m.GameMatch.current.environments.pools[ pool ][ environment ].grid.cards.forEach(
            card => card.body.updateSectionsVisibility( scope )
          )
        }
        break;
      case 'frame':
        for( let frame of m.GameScreen.current.frames ) frame.content.container?.body.updateSectionsVisibility( scope );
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
    BoardScreen.setLayout( BoardScreen.layoutMode == 1 ? 2 : 1 );

    // Ajuste de ambientes da partida
    m.GameMatch.current.environments.arrange();
  }
  // Modifica layout de modo atual
  else {
    // Comando apenas aplicável ao modo de layout 2
    if( BoardScreen.layoutMode != 2 ) return;

    // Alterna visibilidade dos róis
    for( let pool of [ 'odd', 'even' ] ) m.GameMatch.current.environments.pools[ pool ].visible = !m.GameMatch.current.environments.pools[ pool ].visible;
  }

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Or

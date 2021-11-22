// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const BoardScreen = function () {
  // Iniciação de propriedades
  BoardScreen.init( this );

  // Superconstrutor
  m.GameScreen.call( this );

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
  }

  // Atribui layout a ser usado pela tela
  BoardScreen.setLayout = function ( layoutMode = 1 ) {
    // Não executa função caso novo modo de layout já seja o atual
    if( BoardScreen.layoutMode == layoutMode ) return false;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( [ 1, 2 ].includes( layoutMode ) );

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
  // Criação da partida
  var gameMatch = m.GameMatch.current = new m.GameMatch( {
    players: {
      odd: new m.Player( { name: 'odd-player' } ), even: new m.Player( { name: 'even-player' } )
    },
    gameDecks: {
      odd: new m.MainDeck( { name: 'odd-main-deck' } ), even: new m.MainDeck( { name: 'even-main-deck' } )
    }
  } );

  // Abreviações da partida
  var oddPlayer = gameMatch.players.odd,
      evenPlayer = gameMatch.players.even,
      oddDeck = gameMatch.decks.odd,
      evenDeck = gameMatch.decks.even,
      field = gameMatch.environments.field,
      oddPool = gameMatch.environments.pools.odd,
      evenPool = gameMatch.environments.pools.even;

  // Molduras da partida

  /// Do rol ímpar
  oddPool.addChild( new m.GameFrame( {
    name: 'frame-1', type: 'poolFrame', substitute: oddPool.reserve, y: oddPool.reserve.y - m.Pool.paddingY / 2
  } ) );

  /// Do rol par
  evenPool.addChild( new m.GameFrame( {
    name: 'frame-2', type: 'poolFrame', substitute: evenPool.reserve, y: evenPool.reserve.y - m.Pool.paddingY / 2
  } ) );

  /// Da grade ímpar do campo
  field.addChild( new m.GameFrame( {
    name: 'frame-3', type: 'fieldFrame', substitute: field.grids.odd, y: field.grids.odd.y - m.Field.paddingY / 2
  } ) );

  /// Moldura da grade par do campo
  field.addChild( new m.GameFrame( {
    name: 'frame-4', type: 'fieldFrame', substitute: field.grids.even, y: field.grids.even.y - m.Field.paddingY / 2
  } ) );

  // Montagem dos baralhos

  /// Ímpar
  oddDeck: {
    // Principal
    oddDeck.add(
      new m.CommanderTheMagnate(),
      new m.HumanTheurgist( { level: 1 } ),
      new m.MagicStrengthness(),
      new m.MagicWeakness(),
      new m.MagicRegeneration(),
      new m.MagicDecay(),
      new m.MagicPainTwist(),
      new m.MagicBarkskin(),
      new m.MagicIronskin(),
      new m.MagicStoneskin(),
      new m.MagicGrowth(),
      new m.MagicShrinkage(),
      new m.MagicRestoration(),
      new m.MagicRuination(),
      new m.MagicBodyCleansing(),
      new m.MagicHeartstop(),
      new m.MagicFierceShot(),
      new m.MagicWitheringSlash(),
      new m.MagicSanctuary(),
      new m.MagicAbiosphere(),
      new m.MagicHypergravity(),
      new m.MagicHypogravity(),
      new m.MagicTheSeeker(),
      new m.MagicTheIdol()
    );

    // Coadjuvante
    oddDeck.sideDeck = new m.SideDeck( { name: 'odd-side-deck', owner: oddPlayer } );

    oddDeck.sideDeck.add(
      new m.HumanSlinger(),
      new m.OrcAxeman(),
      new m.ElfBowman(),
      new m.HumanWizard(),
      new m.OrcWarlock(),
      new m.HalfingTheurgist(),
      new m.MundaneBardiche(),
      new m.MundaneClub(),
      new m.MundaneFlail(),
      new m.MundaneHalberd()
    );
  }

  /// Par
  evenDeck: {
    // Principal
    evenDeck.add(
      new m.CommanderDofro(),
      new m.MagicFireRing(),
      new m.MagicVoltaicOutburst(),
      new m.DwarfAxeman(),
      new m.MagicChargedAura(),
      new m.MundanePlateArmor(),
      new m.GnomeWizard(),
      new m.Horn( { size: 'small' } ),
      new m.OgreWizard(),
      new m.HalfingBowman(),
      new m.MundaneSpikedClub(),
      new m.MundaneFlangedMace( { grade: 'masterpiece', size: 'large' } ),
      new m.MundaneLongbow(),
      new m.MundaneRanseur( { grade: 'normal', size: 'small' } ),
      new m.MundaneRanseur( { grade: 'masterpiece', size: 'large' } ),
      new m.MundaneScutum(),
      new m.MundaneSling(),
      new m.MundaneWarHammer(),
      new m.MundaneChainMail( { size: 'large' } ),
      new m.MundaneBrigandine(),
      new m.Pitch(),
      new m.MundaneBastardSword(),
      //new m.ElfTheurgist(),
      new m.ElfBowman( { level: 4 } ),
      new m.MagicMageArmor(),
      new m.MagicManaDisruption(),
      new m.HalfingCrossbowman(),
      new m.GnomeSpearman(),
      new m.HumanAxeman(),
      new m.GoblinMaceman(),
      new m.OrcSpearman()
      // new m.DwarfSpearman(),
      // new m.ElfWarlock(),
      // new m.MundaneGambeson(),
      // new m.ElfSwordman(),
      //new m.OgreSlinger(),
      //new m.HumanWarlock(),
      //new m.OgreAxeman(),
      //new m.HumanBowman()
    );

    // Coadjuvante
    evenDeck.sideDeck = new m.SideDeck( { name: 'even-side-deck', owner: evenPlayer } );

    evenDeck.sideDeck.add(
      new m.HumanMaceman(),
      new m.OrcMaceman(),
      new m.DwarfCrossbowman(),
      new m.HumanTheurgist(),
      new m.OrcSorcerer(),
      new m.HalfingSorcerer(),
      new m.MundaneBattleAxe(),
      new m.MundaneCrossbow(),
      new m.MundaneGada(),
      new m.MundanePike()
    );
  }

  // Inicia partida
  m.GameMatch.current.begin();

  // Gera e inseri menu de contexto da tela
  this.addChild( this.contextMenu = new m.GameContextMenu() );

  // Eventos

  /// Adiciona evento de definição da moldura em foco
  window.addEventListener( 'keydown', setFocusedFrame );

  /// Adiciona evento de exibição das molduras da tela
  window.addEventListener( 'keydown', toggleFrame );

  /// Adiciona evento de mudança do componente visível na área de informações de molduras
  window.addEventListener( 'keydown', changeFrameInfoComponent );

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

  // Variáveis globais, para depuração
  if( m.app.isInDevelopment ) {
    window.gameMatch = gameMatch;

    window.oddPlayer = oddPlayer;
    window.evenPlayer = evenPlayer;

    window.oddDeck = oddDeck;
    window.evenDeck = evenDeck;

    window.field = field;
    window.oddPool = oddPool;
    window.evenPool = evenPool;

    window.boardScreen = m.GameScreen.current;
    window.boardFrames = m.GameScreen.current.frames;
  }
}

/// Configura saída da tela
function setupScreenLeaving() {
  // Remove eventos 'keydown'
  for( let eventHandler of [
    setFocusedFrame, toggleFrame, changeFrameInfoComponent, showCardsByActivity, showCardsByTargetCardProperties, toggleCardSections
  ] )
    window.removeEventListener( 'keydown', eventHandler );

  // Remove eventos 'keyup'
  for( let eventHandler of [ showAllCards ] ) window.removeEventListener( 'keyup', eventHandler );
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

/// Altera componente visível na área de informações de molduras
function changeFrameInfoComponent( event ) {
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

  // Alteração do componente visível na área de informações
  if( targetComponent ) targetFrameContent.toggleVisibleCardComponent( targetComponent );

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
function showCardsByTargetCardProperties() {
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
      // Se aplicável, encontra carta em que mouse está pairando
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

  // Aplica filtro de visibilidade das cartas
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

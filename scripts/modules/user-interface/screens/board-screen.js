// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const boardScreen = new m.GameScreen();

/// Propriedades iniciais
Object.defineProperties( boardScreen, {
  name: {
    value: 'board-screen', enumerable: true
  },
  init: {
    value: function () {
      // Partida
      var gameMatch = m.GameMatch.current = new m.GameMatch( {
        players: {
          odd: new m.Player( { name: 'odd-player' } ), even: new m.Player( { name: 'even-player' } )
        },
        gameDecks: {
          odd: new m.MainDeck( { name: 'odd-game-deck' } ), even: new m.MainDeck( { name: 'even-game-deck' } )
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
      var frames = this.frames = [
        new m.GameFrame( {
          name: 'frame-1',
          parent: oddPool,
          substitute: oddPool.reserve,
          height: oddPool.reserve.height + m.Pool.paddingY,
          y: oddPool.reserve.y - m.Pool.paddingY / 2
        } ),
        new m.GameFrame( {
          name: 'frame-2',
          parent: evenPool,
          substitute: evenPool.reserve,
          height: evenPool.reserve.height + m.Pool.paddingY,
          y: evenPool.reserve.y - m.Pool.paddingY / 2
        } ),
        new m.GameFrame( {
          name: 'frame-3',
          parent: field,
          substitute: field.grids.odd,
          height: field.grids.odd.height + m.Field.paddingY,
          y: field.grids.odd.y - m.Field.paddingY / 2
        } ),
        new m.GameFrame( {
          name: 'frame-4',
          parent: field,
          substitute: field.grids.even,
          height: field.grids.even.height + m.Field.paddingY,
          y: field.grids.even.y - m.Field.paddingY / 2
        } )
      ];

      // Montagem dos baralhos

      /// Ímpar

      //// Principal
      oddDeck.add(
        new m.CommanderTheMagnate(),
        new m.HumanTheurgist( { level: 1 } ),
        new m.MagicTelepathy,
        new m.MagicLiveliness,
        new m.MagicUnliveliness,
        new m.MagicBravery,
        new m.MagicRage,
        new m.MagicAwe,
        new m.MagicFear,
        new m.MagicInspiration,
        new m.MagicSubmission,
        new m.MagicAstralProjection,
        new m.MagicAkashicBorrowing,
        new m.MagicCosmoenergy,
        new m.MagicPhysicalTakeover
      );

      //// Coadjuvante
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

      /// Par

      //// Principal
      evenDeck.add(
        new m.CommanderDollo(),
        new m.MagicFireRing(),
        new m.MagicVoltaicOutburst(),
        new m.MagicRockBurst(),
        new m.MagicChargedAura(),
        new m.DwarfAxeman(),
        new m.MundanePlateArmor(),
        new m.GnomeWizard(),
        new m.Horn(),
        new m.Horn( { size: 'large' } ),
        new m.Horn( { size: 'small' } ),
        new m.OgreWizard(),
        new m.HalfingBowman(),
        new m.MundaneSpikedClub(),
        new m.MundaneFlangedMace( { status: 'masterpiece', size: 'large' } ),
        new m.MundaneFlangedMace( { status: 'masterpiece', size: 'small' } ),
        new m.MundaneFlangedMace( { status: 'normal', size: 'small' } ),
        new m.MundaneFlangedMace( { status: 'normal', size: 'medium' } ),
        new m.MundaneLongbow(),
        new m.MundaneRanseur( { status: 'normal', size: 'small' } ),
        new m.MundaneRanseur( { status: 'normal', size: 'large' } ),
        new m.MundaneRanseur( { status: 'masterpiece', size: 'medium' } ),
        new m.MundaneRanseur( { status: 'masterpiece', size: 'large' } ),
        new m.MundaneScutum(),
        new m.MundaneSling(),
        new m.MundaneWarHammer(),
        new m.MundaneChainMail( { size: 'large' } ),
        new m.MundaneChainMail(),
        new m.MundaneBrigandine(),
        new m.Pitch()
        // new m.MundaneBastardSword(),
        // new m.ElfTheurgist(),
        // new m.ElfSlinger(),
        //new m.MagicMageArmor(),
        //new m.MagicManaDisruption(),
        //new m.HalfingCrossbowman(),
        //new m.GnomeSpearman(),
        //new m.HumanAxeman(),
        //new m.OrcSpearman(),
        // new m.DwarfSpearman(),
        // new m.ElfWarlock(),
        // new m.MundaneGambeson(),
        // new m.ElfSwordman(),
        //new m.GoblinMaceman(),
        //new m.OgreSlinger(),
        //new m.HumanWarlock(),
        //new m.OgreAxeman(),
        //new m.HumanBowman()
      );

      //// Coadjuvante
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

      // Depuração
      window.gameMatch = gameMatch;

      window.oddPlayer = oddPlayer;
      window.evenPlayer = evenPlayer;

      window.oddDeck = oddDeck;
      window.evenDeck = evenDeck;

      window.field = field;
      window.oddPool = oddPool;
      window.evenPool = evenPool;

      window.angel = new m.Angel( { summoner: new m.HumanTheurgist( { level: 3, deck: oddDeck } ) } );
      window.demon = new m.Demon( { summoner: new m.HumanWarlock( { level: 3, deck: oddDeck } ) } );
      window.spirit = new m.Spirit( { summoner: new m.HumanWarlock( { level: 3, deck: oddDeck } ) } );
      window.tulpa = new m.Tulpa( { summoner: new m.HumanWarlock( { level: 3, deck: oddDeck } ) } );

      // Chama homônimo do protótipo
      m.GameScreen.prototype.init.call( this );
    },
    enumerable: true
  },
  enter: {
    value: function () {
      // Inicia partida
      gameMatch.begin();

      // Gera e inseri menu de contexto da tela
      this.addChild( this.contextMenu = new m.GameContextMenu() );

      // Eventos

      /// Adiciona evento de exibição das molduras da tela
      window.addEventListener( 'keydown', toggleFrame );

      /// Adiciona evento de alteração da moldura ativa
      window.addEventListener( 'keydown', changeActiveFrame );

      /// Adiciona evento de mudança do componente visível na área de informações da moldura ativa
      window.addEventListener( 'keydown', changeActiveFrameInfoComponent );

      /// Adiciona evento para filtrar exibição de cartas segundo propriedades da carta na moldura ativa
      window.addEventListener( 'keydown', showCardsByActiveFrameCardProperties );

      /// Adiciona evento para filtrar exibição de cartas segundo sua atividade
      window.addEventListener( 'keydown', showCardsByActivity );

      /// Adiciona evento para desfazer filtros de exibição de cartas
      window.addEventListener( 'keyup', showAllCards );

      /// Adiciona evento de alternamento da exibição das seções de cartas
      window.addEventListener( 'keydown', toggleCardSections );

      /// Adiciona evento de alternamento do modo de layout
      window.addEventListener( 'keydown', changeLayoutMode );

      // Chama homônimo do protótipo
      m.GameScreen.prototype.enter.call( this );

      // Depuração
      window.boardScreen = m.GameScreen.current;
      window.boardFrames = m.GameScreen.current.frames;
    },
    enumerable: true
  },
  leave: {
    value: function () {
      // Remove menu de contexto
      this.contextMenu.destroy( true );

      // Remove eventos 'keydown'
      for( let eventHandler of [
        toggleFrame, changeActiveFrame, changeActiveFrameInfoComponent, showCardsByActiveFrameCardProperties, showCardsByActivity, toggleCardSections
      ] )
        window.removeEventListener( 'keydown', eventHandler );

      // Remove eventos 'keyup'
      for( let eventHandler of [ showAllCards ] )
        window.removeEventListener( 'keyup', eventHandler );

      // Redefine modo de layout
      m.app.setLayout();

      // Chama homônimo do protótipo
      m.GameScreen.prototype.leave.call( this );
    },
    enumerable: true
  },
  // Atribui layout a ser usado pela tela
  setLayout: {
    value: function ( layoutMode = 1 ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( [ 1, 2 ].includes( layoutMode ) );

      // Atribuição do modo de layout
      m.app.layoutMode = layoutMode;

      // Atualiza tamanho do canvas segundo seu modo de layout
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
    },
    enumerable: true
  }
} );

// Funções

/// Controla exibição das molduras da tela
function toggleFrame( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( event.ctrlKey || ![ 'Digit1', 'Digit2', 'Digit3', 'Digit4' ].includes( event.code ) ) return;

  // Alterna exibição da moldura alvo
  boardScreen.frames[ event.code.slice( 'Digit'.length ) - 1 ].toggle();

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Altera moldura ativa
function changeActiveFrame( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( !event.ctrlKey || ![ 'Digit1', 'Digit2', 'Digit3', 'Digit4' ].includes( event.code ) ) return;

  // Alteração da moldura ativa
  m.GameFrame.changeActiveFrame( boardScreen.frames[ event.code.slice( 'Digit'.length ) - 1 ] );

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Altera componente visível na área de informações da moldura ativa
function changeActiveFrameInfoComponent( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( event.code != 'Digit5' ) return;

  // Identificadores
  var activeFrameContent = boardScreen.frames.find( frame => frame.isActive ).content,
      targetComponent =
        event.shiftKey && event.ctrlKey  ? activeFrameContent.card?.info.cardFlavor :
        event.shiftKey                   ? activeFrameContent.card?.info.cardEffects :
        event.ctrlKey                    ? activeFrameContent.card?.info.cardCommand : activeFrameContent.card?.info.cardStats;

  // Alteração do componente visível na área de informações
  activeFrameContent.toggleVisibleComponent( targetComponent );

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Filtra exibição de cartas segundo propriedades da carta na moldura ativa
function showCardsByActiveFrameCardProperties() {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( event.code != 'Digit6' ) return;

  // Captura carta ativa
  var activeCard = boardScreen.frames.find( frame => frame.isActive ).content.card?.source;

  // Encerra função caso não exista uma carta em moldura ativa
  if( !activeCard ) return;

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
        for( let attachment of activeCard.attachments.external ) {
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
          for( let attachment of activeCard.attachments.external ) {
            // Verifica se vinculado direto é igual carta alvo
            if( attachment == card ) return true;

            // Verifica se um dos vinculados de vinculado é igual carta alvo
            if( attachment.attachments.external.includes( card ) ) return true;
          }
          return false;
        }

        // Para magias
        if( card instanceof m.Magic ) return card.channeler == activeCard;
      } );
      break;
    // Para cartas em uso pela ativa
    case 'inUse':
      applyFilter( function ( card ) {
        // Para cartas que não estão em uso e entes
        if( !card.isInUse || card instanceof m.Being ) return false;

        // Para equipamentos
        if( card instanceof m.Equipment ) {
          for( let attachment of activeCard.attachments.external ) {
            // Verifica se vinculado direto é igual carta alvo
            if( attachment == card ) return true;

            // Verifica se um dos vinculados de vinculado é igual carta alvo
            if( attachment.attachments.external.includes( card ) ) return true;
          }
          return false;
        }

        // Para magias
        if( card instanceof m.Magic ) return card.channeler == activeCard;
      } );
  }

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();

  // Aplica filtro de visibilidade das cartas
  function applyFilter( filterCallback ) {
    // Itera por baralhos da partida
    for( let deck of [ 'odd', 'even' ] ) {
      // No baralho do jogo, apenas deixa visível cartas que atenderem ao filtro
      m.GameMatch.current.decks[ deck ].cards.forEach( ( card ) => card.visible = card == activeCard || filterCallback( card ) ? true : false );

      // Se aplicável, oculta todas as cartas do baralho coadjuvante
      m.GameMatch.current.decks[ deck ].sideDeck?.cards.forEach( card => card.visible = false );
    }
  }
}

/// Filtra exibição de cartas segundo sua atividade
function showCardsByActivity( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( event.code != 'Digit7' ) return;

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

/// Desfaz filtros de exibição de cartas, de modo a mostrar todas
function showAllCards( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( ![ 'Digit6', 'Digit7' ].includes( event.code ) ) return;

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
  var scopesBoolean = !m.app.showCardSections[ scopes[0] ];

  // Itera por escopos alvos
  for( let scope of scopes ) {
    // Atualiza exibição das seções em escopo atual
    m.app.showCardSections[ scope ] = scopesBoolean;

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
        for( let frame of boardScreen.frames ) frame.content.card?.body.updateSectionsVisibility( scope );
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
    boardScreen.setLayout( m.app.layoutMode == 1 ? 2 : 1 );

    // Ajuste do ambientes da partida
    m.GameMatch.current.environments.arrange()
  }
  // Modifica layout de modo atual
  else {
    // Comando apenas aplicável ao modo de layout 2
    if( m.app.layoutMode != 2 ) return;

    // Alterna visibilidade dos róis
    for( let pool of [ 'odd', 'even' ] ) m.GameMatch.current.environments.pools[ pool ].visible = !m.GameMatch.current.environments.pools[ pool ].visible;
  }

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

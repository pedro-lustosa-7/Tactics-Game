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
          name: '1', parent: oddPool, substitute: oddPool.reserve, height: oddPool.reserve.height + m.Pool.paddingY
        } ),
        new m.GameFrame( {
          name: '2', parent: evenPool, substitute: evenPool.reserve, height: evenPool.reserve.height + m.Pool.paddingY
        } ),
        new m.GameFrame( {
          name: '3', parent: field, substitute: field.grids.odd, y: field.y, height: field.grids.odd.height + m.Field.paddingY
        } ),
        new m.GameFrame( {
          name: '4', parent: field, substitute: field.grids.even, height: field.grids.even.height + m.Field.paddingY
        } )
      ];

      // Montagem dos baralhos

      /// Ímpar

      //// Principal
      oddDeck.add(
        new m.CommanderTheMagnate(),
        // new m.HumanSwordman(),
        new m.OrcBowman(),
        new m.ElfSpearman(),
        new m.DwarfMaceman(),
        new m.HalfingSwordman(),
        new m.GnomeSlinger(),
        new m.GoblinAxeman(),
        new m.OgreMaceman(),
        new m.HumanSorcerer(),
        new m.ElfWizard(),
        new m.GnomeTheurgist(),
        new m.GoblinSorcerer(),
        new m.HalfingSpearman(),
        new m.MundaneAspis(),
        new m.MundaneBuckler(),
        new m.MundaneFalchion(),
        new m.MundaneGladius(),
        new m.MundanePollaxe(),
        new m.MundaneRondache(),
        new m.MundaneShortbow(),
        new m.MundaneSpear(),
        new m.MundaneGambeson(),
        new m.MundaneScaleArmor(),
        new m.MundanePlateArmor(),
        new m.Pavise(),
        new m.Poison(),
        new m.DwarfAxeman(),
        new m.GnomeWarlock(),
        new m.GoblinCrossbowman(),
        new m.GnomeCrossbowman()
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
        new m.HumanAxeman(),
        new m.OrcSpearman(),
        new m.ElfSlinger(),
        new m.DwarfSwordman(),
        new m.HalfingCrossbowman(),
        new m.GnomeSpearman(),
        new m.GoblinMaceman(),
        new m.OgreSlinger(),
        new m.HumanWarlock(),
        new m.ElfTheurgist(),
        new m.GnomeWizard(),
        new m.OgreWizard(),
        new m.HalfingBowman(),
        new m.MundaneBastardSword(),
        new m.MundaneSpikedClub(),
        new m.MundaneFlangedMace(),
        new m.MundaneLongbow(),
        new m.MundaneRanseur(),
        new m.MundaneScutum(),
        new m.MundaneSling(),
        new m.MundaneWarHammer(),
        new m.MundaneChainMail(),
        new m.MundaneBrigandine(),
        new m.Horn(),
        new m.Pitch(),
        new m.DwarfSpearman(),
        new m.ElfWarlock(),
        new m.ElfSwordman(),
        //new m.OgreAxeman(),
        new m.HumanBowman()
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

      // Posicionamento do campo
      field.position.set( m.app.screen.width * .5 - field.width * .5, m.app.screen.height * .5 - field.height * .5 );

      // Posicionamento dos róis
      oddPool.position.set( 0, m.app.screen.height * .5 - oddPool.height * .5 );
      evenPool.position.set( m.app.screen.width - ( evenPool.width ), m.app.screen.height * .5 - evenPool.height * .5 );

      // Inclusão dos ambientes
      this.addChild( field, oddPool, evenPool );

      // Disposição de baralhos nos róis
      gameMatch.begin();

      // Depuração
      window.gameMatch = gameMatch;

      window.oddPlayer = oddPlayer;
      window.evenPlayer = evenPlayer;

      window.oddDeck = oddDeck;
      window.evenDeck = evenDeck;

      window.field = field;
      window.oddPool = oddPool;
      window.evenPool = evenPool;

      // Chama homônimo do protótipo
      m.GameScreen.prototype.init.call( this );
    },
    enumerable: true
  },
  enter: {
    value: function () {
      // Gera e inseri menu de contexto da tela
      this.addChild( this.contextMenu = new m.GameContextMenu() );

      // Eventos

      /// Adiciona evento de exibição das molduras da tela
      window.addEventListener( 'keydown', toggleFrame );

      /// Adiciona evento de alteração da moldura ativa
      window.addEventListener( 'keydown', changeActiveFrame );

      /// Adiciona evento de mudança do componente visível na área de informações da moldura ativa
      window.addEventListener( 'keydown', changeActiveFrameInfoComponent );

      /// Adiciona evento de alternamento da exibição das seções de cartas
      window.addEventListener( 'keydown', toggleCardSections );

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
      for( let eventHandler of [ toggleFrame, changeActiveFrame, changeActiveFrameInfoComponent, toggleCardSections ] )
        window.removeEventListener( 'keydown', eventHandler );

      // Chama homônimo do protótipo
      m.GameScreen.prototype.leave.call( this );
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
  if( event.ctrlKey || ![ '1', '2', '3', '4' ].includes( event.key ) ) return;

  // Alterna exibição da moldura alvo
  boardScreen.frames[ event.key - 1 ].toggle();

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Altera moldura ativa
function changeActiveFrame( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( !event.ctrlKey || ![ '1', '2', '3', '4' ].includes( event.key ) ) return;

  // Alteração da moldura ativa
  m.GameFrame.changeActiveFrame( boardScreen.frames[ event.key - 1 ] );

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Altera componente visível na área de informações da moldura ativa
function changeActiveFrameInfoComponent( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( event.key != '8' ) return;

  // Identificadores
  var activeFrame = boardScreen.frames.find( frame => frame.isActive ),
      componentName =
        event.ctrlKey && event.altKey ? 'cardFlavor' :
        event.ctrlKey ? 'cardCommand' :
        event.altKey ? 'cardEffects' : 'cardStats';

  // Alteração do componente visível na área de informações
  activeFrame.content.toggleVisibleComponent( componentName );

  // Impede que teclas do evento acionem funcionalidades próprias do navegador
  return event.preventDefault();
}

/// Alterna exibição das seções de cartas
function toggleCardSections( event ) {
  // Desreleva eventos decorrentes de teclas a continuarem a ser pressionadas
  if( event.repeat ) return;

  // Apenas executa função caso teclas pressionadas sejam válidas
  if( event.key != '9' ) return;

  // Captura escopos alvos
  var scopes =
    event.ctrlKey && event.altKey ? [ 'field', 'frame', 'pool' ] :
    event.ctrlKey ? [ 'field' ] :
    event.altKey ? [ 'frame' ] : [ 'pool' ];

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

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
      var gameMatch = m.gameWindow.currentMatch = new m.GameMatch( {
        players: {
          odd: new m.Player( { name: 'odd-player' } ), even: new m.Player( { name: 'even-player' } )
        },
        mainDecks: {
          odd: new m.MainDeck(), even: new m.MainDeck()
        },
        sideDecks: {
          odd: new m.SideDeck(), even: new m.SideDeck()
        }
      } );

      // Abreviações da partida
      var oddPlayer = gameMatch.players.odd,
          evenPlayer = gameMatch.players.even,
          oddDeck = gameMatch.decks.odd[0],
          evenDeck = gameMatch.decks.even[0],
          oddSideDeck = gameMatch.decks.odd[1],
          evenSideDeck = gameMatch.decks.even[1],
          field = gameMatch.environments.field,
          oddPool = gameMatch.environments.pools.odd,
          evenPool = gameMatch.environments.pools.even;

      // Outros elementos da partida
      var frames = this.frames = {
        1: new m.GameFrame( {
          name: '1', y: oddPool.reserve.y, height: oddPool.reserve.height + m.Pool.paddingY, parent: oddPool, substitute: oddPool.reserve
        } ),
        2: new m.GameFrame( {
          name: '2', y: evenPool.reserve.y, height: evenPool.reserve.height + m.Pool.paddingY, parent: evenPool, substitute: evenPool.reserve
        } ),
        3: new m.GameFrame( {
          name: '3', y: field.y, height: field.grids.odd.height + m.Field.paddingY, parent: field, substitute: field.grids.odd
        } ),
        4: new m.GameFrame( {
          name: '4', y: field.grids.even.y, height: field.grids.even.height + m.Field.paddingY, parent: field, substitute: field.grids.even
        } )
      };

      // Montagem dos baralhos

      /// Ímpar
      oddDeck.add(
        new m.OrcMaceman( { level: 2 } ),
        new m.HumanTheurgist( { level: 1 } ),
        new m.MundaneGladius( { status: 'masterpiece' } ),
        new m.MundaneGada( { status: 'masterpiece' } ),
        new m.HalfingSpearman( { level: 4 } ),
        new m.HumanTheurgist( { level: 4 } ),
        new m.MundaneFlail( { size: 'small' } ),
        new m.ElfSlinger( { level: 1 } ),
        new m.OgreWizard( { level: 3 } ),
        new m.GnomeWarlock(),
        new m.OrcAxeman( { level: 1 } ),
        new m.MundaneSling(),
        new m.OrcWarlock( { level: 1 } ),
        new m.MundaneHalberd( { status: 'masterpiece' } ),
        new m.ElfSwordman( { level: 2 } ),
        new m.DwarfAxeman( { level: 1 } ),
        new m.MundaneClub(),
        new m.HalfingSwordman( { level: 2 } ),
        new m.DwarfSwordman( { level: 2 } ),
        new m.HumanTheurgist( { level: 3 } ),
        new m.GoblinAxeman( { level: 1 } ),
        new m.GnomeSlinger( { level: 1 } ),
        new m.MundaneBastardSword( { size: 'small' } ),
        new m.OgreSlinger( { level: 4 } ),
        new m.GoblinCrossbowman( { level: 4 } ),
        new m.MundanePike(),
        new m.OgreAxeman( { level: 3 } ),
        new m.MundaneGladius( { status: 'masterpiece', size: 'small' } ),
        new m.MundaneCrossbow(),
        new m.GnomeSpearman( { level: 4 } )
      );

      oddSideDeck.add(
        new m.MundaneGambeson( { size: 'large' } ),
        new m.MundaneGambeson( { size: 'small' } ),
        new m.MundaneChainMail(),
        new m.MundaneScaleArmor(),
        new m.Horn(),
        new m.Pitch(),
        new m.Pavise(),
        new m.Poison()
      );

      /// Par
      evenDeck.add(
        new m.OgreMaceman( { level: 2 } ),
        new m.HumanTheurgist(),
        new m.OrcSorcerer(),
        new m.ElfTheurgist(),
        new m.HalfingTheurgist( { level: 4 } ),
        new m.HumanSpearman( { level: 4 } ),
        new m.HalfingSorcerer( { level: 2 } ),
        new m.HumanAxeman( { level: 3 } ),
        new m.GnomeTheurgist( { level: 2 } ),
        new m.HumanSwordman(),
        new m.ElfBowman( { level: 4 } ),
        new m.HumanMaceman( { level: 2 } ),
        new m.OrcSpearman( { level: 4 } ),
        new m.HumanBowman( { level: 2 } ),
        new m.OrcBowman( { level: 3 } ),
        new m.HumanSlinger( { level: 1 } ),
        new m.ElfSpearman( { level: 4 } ),
        new m.HumanSwordman( { level: 4 } ),
        new m.DwarfSpearman( { level: 4 } ),
        new m.ElfWizard( { level: 3 } ),
        new m.HumanCrossbowman( { level: 3 } ),
        new m.DwarfMaceman( { level: 4} ),
        new m.HalfingSlinger( { level: 1 } ),
        new m.HumanTheurgist( { level: 2 } ),
        new m.DwarfCrossbowman( { level: 4 } ),
        new m.GoblinSorcerer( { level: 4 } ),
        new m.HalfingCrossbowman( { level: 4 } ),
        new m.GnomeCrossbowman( { level: 4 } ),
        new m.GoblinMaceman( { level: 4 } ),
        new m.HalfingBowman( { level: 4 } )
      );

      evenSideDeck.add(
        new m.MundaneGladius(),
        new m.MundaneFalchion(),
        new m.MundaneSpikedClub(),
        new m.MundanePike( { status: 'masterpiece' } ),
        new m.MundaneFlangedMace(),
        new m.MundaneWarHammer(),
        new m.MundaneGambeson(),
        new m.MundanePlateArmor(),
        new m.MundaneBrigandine( { size: 'small' } ),
        new m.Pavise()
      );

      // Posicionamento do campo
      field.position.set( m.app.screen.width * .5 - field.width * .5, m.app.screen.height * .5 - field.height * .5 );

      // Posicionamento dos róis
      oddPool.position.set( 0, m.app.screen.height * .5 - oddPool.height * .5 );
      evenPool.position.set( m.app.screen.width - ( evenPool.width ), m.app.screen.height * .5 - evenPool.height * .5 );

      // Inclusão dos ambientes
      this.addChild( field, oddPool, evenPool );

      // Disposição de baralhos nos róis
      gameMatch.decks.arrange();

      // Depuração
      window.gameMatch = gameMatch;

      window.oddPlayer = oddPlayer;
      window.evenPlayer = evenPlayer;

      window.oddDeck = oddDeck;
      window.oddSideDeck = oddSideDeck;
      window.evenDeck = evenDeck;
      window.evenSideDeck = evenSideDeck;

      window.field = field;
      window.oddPool = oddPool;
      window.evenPool = evenPool;

      window.orcBowman = new m.OrcBowman( { level: 3 } );
      window.ogreMaceman = new m.OgreMaceman( { level: 2 } );
      window.warHammer = new m.MundaneWarHammer();

      // Chama homônimo do protótipo
      m.GameScreen.prototype.init.call( this );
    },
    enumerable: true
  },
  enter: {
    value: function () {
      // Eventos
      window.addEventListener( 'keydown', toggleFrame );

      // Chama homônimo do protótipo
      m.GameScreen.prototype.enter.call( this );
    },
    enumerable: true
  },
  leave: {
    value: function () {
      // Eventos
      window.removeEventListener( 'keydown', toggleFrame );

      // Chama homônimo do protótipo
      m.GameScreen.prototype.leave.call( this );
    },
    enumerable: true
  }
} );

// Funções

/// Controla exibição dos frames da tela
function toggleFrame( event ) {
  if( event.repeat ) return;
  if( !event.ctrlKey || ![ '1', '2', '3', '4' ].includes( event.key ) ) return;

  var targetFrame = boardScreen.frames[ event.key ];

  targetFrame.visible ? targetFrame.hide() : targetFrame.show();

  event.preventDefault();
}

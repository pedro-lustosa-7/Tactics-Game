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

      oddSideDeck.add(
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

      evenSideDeck.add(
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
      window.oddSideDeck = oddSideDeck;
      window.evenDeck = evenDeck;
      window.evenSideDeck = evenSideDeck;

      window.field = field;
      window.oddPool = oddPool;
      window.evenPool = evenPool;

      window.gameRound = gameMatch.flow.round;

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

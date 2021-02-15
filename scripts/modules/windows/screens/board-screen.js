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
        }
      } );

      // Abreviações da partida
      var oddPlayer = gameMatch.players.odd,
          evenPlayer = gameMatch.players.even,
          oddDeck = gameMatch.decks.odd[0],
          evenDeck = gameMatch.decks.even[0],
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
        new m.HumanTheurgist( { level: 1 } ),
        new m.HumanTheurgist( { level: 3 } ),
        new m.HumanTheurgist( { level: 4 } ),
        new m.OrcWarlock( { level: 1 } ),
        new m.OgreWizard( { level: 3 } ),
        new m.GnomeWarlock(),
        new m.OrcAxeman( { level: 1 } ),
        new m.OrcMaceman( { level: 2 } ),
        new m.ElfSlinger( { level: 1 } ),
        new m.ElfSwordman( { level: 2 } ),
        new m.DwarfAxeman( { level: 1 } ),
        new m.DwarfSwordman( { level: 2 } ),
        new m.HalfingSwordman( { level: 2 } ),
        new m.HalfingSpearman( { level: 4 } ),
        new m.GnomeSpearman( { level: 4 } ),
        new m.GnomeSlinger( { level: 1 } ),
        new m.GoblinAxeman( { level: 1 } ),
        new m.GoblinCrossbowman( { level: 4 } ),
        new m.OgreAxeman( { level: 3 } ),
        new m.OgreSlinger( { level: 4 } ),
        new m.MundaneGladius( { status: 'masterpiece' } ),
        new m.MundaneGladius( { status: 'masterpiece', size: 'small' } ),
        new m.MundaneBastardSword( { size: 'small' } ),
        new m.MundaneClub(),
        new m.MundaneFlail( { size: 'small' } ),
        new m.MundaneGada( { status: 'masterpiece' } ),
        new m.MundanePike(),
        new m.MundaneHalberd( { status: 'masterpiece' } ),
        new m.MundaneSling(),
        new m.MundaneCrossbow(),
        // new m.MundaneGambeson( { size: 'large' } ),
        // new m.MundaneGambeson( { size: 'small' } ),
        // new m.MundaneChainMail(),
        // new m.MundaneScaleArmor(),
        // new m.Horn(),
        // new m.Pitch(),
        // new m.Pavise()
      );

      /// Par
      evenDeck.add(
        new m.HumanTheurgist( { level: 2 } ),
        new m.HumanTheurgist(),
        new m.OrcSorcerer(),
        new m.ElfTheurgist(),
        new m.ElfWizard( { level: 3 } ),
        new m.HalfingTheurgist( { level: 4 } ),
        new m.HalfingSorcerer( { level: 2 } ),
        new m.GnomeTheurgist( { level: 2 } ),
        new m.GoblinSorcerer( { level: 4 } ),
        new m.HumanSwordman( { level: 4 } ),
        new m.HumanSwordman(),
        new m.HumanAxeman( { level: 3 } ),
        new m.HumanMaceman( { level: 2 } ),
        new m.HumanSpearman( { level: 4 } ),
        new m.HumanSlinger( { level: 1 } ),
        new m.HumanBowman( { level: 2 } ),
        new m.HumanCrossbowman( { level: 3 } ),
        new m.OrcSpearman( { level: 4 } ),
        new m.OrcBowman( { level: 3 } ),
        new m.ElfSpearman( { level: 4 } ),
        new m.ElfBowman( { level: 4 } ),
        new m.DwarfSpearman( { level: 4 } ),
        new m.DwarfCrossbowman( { level: 4 } ),
        new m.DwarfMaceman( { level: 4} ),
        new m.HalfingSlinger( { level: 1 } ),
        new m.HalfingBowman( { level: 4 } ),
        new m.HalfingCrossbowman( { level: 4 } ),
        new m.GnomeCrossbowman( { level: 4 } ),
        new m.GoblinMaceman( { level: 4 } ),
        new m.OgreMaceman( { level: 2 } ),
        // new m.MundaneGladius(),
        // new m.MundaneFalchion(),
        // new m.MundaneSpikedClub(),
        // new m.MundanePike( { status: 'masterpiece' } ),
        // new m.MundaneFlangedMace(),
        // new m.MundaneWarHammer(),
        // new m.MundaneGambeson(),
        // new m.MundanePlateArmor(),
        // new m.MundaneBrigandine( { size: 'small' } ),
        // new m.Poison(),
        // new m.Pavise()
      );

      // Posicionamento do campo
      field.position.set( m.app.screen.width * .5 - field.width * .5, m.app.screen.height * .5 - field.height * .5 );

      // Posicionamento dos róis
      oddPool.position.set( 0, m.app.screen.height * .5 - oddPool.height * .5 );
      evenPool.position.set( m.app.screen.width - ( evenPool.width ), m.app.screen.height * .5 - evenPool.height * .5 );

      // Inclusão dos ambientes
      this.addChild( field, oddPool, evenPool );

      // humanNoviceTheurgist.activate( 'A1' );
      // humanDiscipleTheurgist.activate( 'B1' );
      // humanDiscipleTheurgist2.activate( 'B2' );
      // humanAdeptTheurgist.inactivate();
      // humanMasterTheurgist.inactivate();

      // Depuração
      window.gameMatch = gameMatch;

      window.oddPlayer = oddPlayer;
      window.evenPlayer = evenPlayer;

      window.oddDeck = oddDeck;
      window.evenDeck = evenDeck;

      window.field = field;
      window.oddPool = oddPool;
      window.evenPool = evenPool;

      // window.humanNoviceTheurgist = humanNoviceTheurgist;
      // window.humanDiscipleTheurgist = humanDiscipleTheurgist;
      // window.humanDiscipleTheurgist2 = humanDiscipleTheurgist2;
      // window.humanAdeptTheurgist = humanAdeptTheurgist;
      // window.humanMasterTheurgist = humanMasterTheurgist;
      //
      // window.elfDiscipleTheurgist = elfDiscipleTheurgist;
      // window.halfingDiscipleSorcerer = halfingDiscipleSorcerer;
      // window.ogreAdeptWizard = ogreAdeptWizard;
      //
      // window.humanSwordman = humanSwordman;
      // window.humanSwordman2 = humanSwordman2;
      // window.humanCrossbowman = humanCrossbowman;
      // window.elfBowman = elfBowman;
      //
      // window.sling = sling;
      // window.crossbow = crossbow;
      // window.gladius = gladius;
      // window.gladius2 = gladius2;
      // window.gada = gada;
      // window.pike = pike;
      // window.pike2 = pike2;
      // window.halberd = halberd;
      // window.club = club;
      // window.spikedClub = spikedClub;
      // window.flangedMace = flangedMace;
      //
      // window.gambeson = gambeson;
      // window.gambeson2 = gambeson2;
      // window.gambeson3 = gambeson3;
      // window.plateArmor = plateArmor;
      // window.chainMail = chainMail;
      // window.scaleArmor = scaleArmor;
      // window.brigandine = brigandine;
      //
      // window.horn = horn;
      // window.poison = poison;
      // window.pavise = pavise;
      // window.pavise2 = pavise2;
      // window.pitch = pitch;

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

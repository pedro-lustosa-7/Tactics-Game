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
      // Componentes da tela
      var oddPlayer = this.oddPlayer = new m.Player( { name: 'odd-player', parity: 'odd' } ),
          evenPlayer = this.evenPlayer = new m.Player( { name: 'even-player', parity: 'even' } ),
          field = this.field = new m.Field( { owners: {
            odd: oddPlayer, even: evenPlayer
          } } ),
          oddPool = this.oddPool = new m.Pool( { owner: oddPlayer } ),
          evenPool = this.evenPool = new m.Pool( { owner: evenPlayer } ),
          humanNoviceTheurgist = new m.HumanTheurgist( { level: 1, owner: evenPlayer } ),
          humanDiscipleTheurgist = new m.HumanTheurgist( { level: 2, owner: oddPlayer } ),
          humanDiscipleTheurgist2 = new m.HumanTheurgist( { owner: evenPlayer } ),
          humanAdeptTheurgist = new m.HumanTheurgist( { level: 3, owner: oddPlayer } ),
          humanMasterTheurgist = new m.HumanTheurgist( { level: 4, owner: evenPlayer } ),
          orcNoviceWarlock = new m.OrcWarlock( { level: 1, owner: evenPlayer } ),
          orcDiscipleSorcerer = new m.OrcSorcerer( { level: 2, owner: oddPlayer } ),
          elfDiscipleTheurgist = new m.ElfTheurgist( { owner: evenPlayer } ),
          elfAdeptWizard = new m.ElfWizard( { level: 3, owner: oddPlayer } ),
          halfingMasterTheurgist = new m.HalfingTheurgist( { level: 4, owner: evenPlayer } ),
          halfingDiscipleSorcerer = new m.HalfingSorcerer( { level: 2, owner: evenPlayer } ),
          gnomeDiscipleTheurgist = new m.GnomeTheurgist( { level: 2, owner: oddPlayer } ),
          gnomeDiscipleWarlock = new m.GnomeWarlock( { owner: evenPlayer } ),
          ogreAdeptWizard = new m.OgreWizard( { level: 3, owner: oddPlayer } ),
          goblinMasterSorcerer = new m.GoblinSorcerer( { level: 4, owner: evenPlayer } ),
          humanSwordman = new m.HumanSwordman( { level: 4, owner: evenPlayer } ),
          humanSwordman2 = new m.HumanSwordman( { owner: oddPlayer } ),
          humanAxeman = new m.HumanAxeman( { level: 3, owner: oddPlayer } ),
          humanMaceman = new m.HumanMaceman( { level: 2, owner: evenPlayer } ),
          humanSpearman = new m.HumanSpearman( { level: 4, owner: evenPlayer } ),
          humanSlinger = new m.HumanSlinger( { level: 1, owner: oddPlayer } ),
          humanBowman = new m.HumanBowman( { level: 2, owner: oddPlayer } ),
          humanCrossbowman = new m.HumanCrossbowman( { level: 3, owner: evenPlayer } ),
          orcAxeman = new m.OrcAxeman( { level: 1, owner: oddPlayer } ),
          orcMaceman = new m.OrcMaceman( { level: 2, owner: evenPlayer } ),
          orcSpearman = new m.OrcSpearman( { level: 4, owner: evenPlayer } ),
          orcBowman = new m.OrcBowman( { level: 3, owner: oddPlayer } ),
          elfSlinger = new m.ElfSlinger( { level: 1, owner: oddPlayer } ),
          elfSwordman = new m.ElfSwordman( { level: 2, owner: evenPlayer } ),
          elfSpearman = new m.ElfSpearman( { level: 4, owner: evenPlayer } ),
          elfBowman = new m.ElfBowman( { level: 4, owner: oddPlayer } ),
          dwarfAxeman = new m.DwarfAxeman( { level: 1, owner: oddPlayer } ),
          dwarfSwordman = new m.DwarfSwordman( { level: 2, owner: evenPlayer } ),
          dwarfSpearman = new m.DwarfSpearman( { level: 4, owner: evenPlayer } ),
          dwarfCrossbowman = new m.DwarfCrossbowman( { level: 4, owner: oddPlayer } ),
          dwarfMaceman = new m.DwarfMaceman( { level: 4, owner: oddPlayer } ),
          halfingSwordman = new m.HalfingSwordman( { level: 2, owner: evenPlayer } ),
          halfingSpearman = new m.HalfingSpearman( { level: 4, owner: evenPlayer } ),
          halfingSlinger = new m.HalfingSlinger( { level: 1, owner: oddPlayer } ),
          halfingBowman = new m.HalfingBowman( { level: 4, owner: oddPlayer } ),
          halfingCrossbowman = new m.HalfingCrossbowman( { level: 4, owner: oddPlayer } ),
          gnomeSpearman = new m.GnomeSpearman( { level: 4, owner: oddPlayer } ),
          gnomeSlinger = new m.GnomeSlinger( { level: 1, owner: oddPlayer } ),
          gnomeCrossbowman = new m.GnomeCrossbowman( { level: 4, owner: oddPlayer } ),
          goblinMaceman = new m.GoblinMaceman( { level: 4, owner: oddPlayer } ),
          goblinAxeman = new m.GoblinAxeman( { level: 1, owner: oddPlayer } ),
          goblinCrossbowman = new m.GoblinCrossbowman( { level: 4, owner: oddPlayer } ),
          ogreMaceman = new m.OgreMaceman( { level: 2, owner: oddPlayer } ),
          ogreAxeman = new m.OgreAxeman( { level: 3, owner: oddPlayer } ),
          ogreSlinger = new m.OgreSlinger( { level: 4, owner: oddPlayer } ),
          gladius = new m.MundaneGladius( { owner: evenPlayer } ),
          gladius2 = new m.MundaneGladius( { owner: oddPlayer, status: 'masterpiece' } ),
          gladius3 = new m.MundaneGladius( { owner: oddPlayer, status: 'masterpiece', size: 'small' } ),
          falchion = new m.MundaneFalchion( { owner: evenPlayer } ),
          bastardSword = new m.MundaneBastardSword( { owner: evenPlayer, size: 'small' } ),
          club = new m.MundaneClub( { owner: oddPlayer } ),
          spikedClub = new m.MundaneSpikedClub( { owner: evenPlayer } ),
          flail = new m.MundaneFlail( { owner: evenPlayer, size: 'small' } ),
          gada = new m.MundaneGada( { owner: oddPlayer, status: 'masterpiece' } ),
          pike = new m.MundanePike( { owner: oddPlayer, status: 'masterpiece' } ),
          pike2 = new m.MundanePike( { owner: oddPlayer } ),
          halberd = new m.MundaneHalberd( { owner: oddPlayer, status: 'masterpiece' } ),
          flangedMace = new m.MundaneFlangedMace( { owner: oddPlayer } ),
          warHammer = new m.MundaneWarHammer( { owner: evenPlayer } ),
          sling = new m.MundaneSling( { owner: evenPlayer } ),
          crossbow = new m.MundaneCrossbow( { owner: oddPlayer } ),
          gambeson = new m.MundaneGambeson( { owner: oddPlayer } ),
          gambeson2 = new m.MundaneGambeson( { owner: oddPlayer, size: 'large' } ),
          gambeson3 = new m.MundaneGambeson( { owner: oddPlayer, size: 'small' } ),
          plateArmor = new m.MundanePlateArmor( { owner: oddPlayer } ),
          chainMail = new m.MundaneChainMail( { owner: oddPlayer } ),
          scaleArmor = new m.MundaneScaleArmor( { owner: oddPlayer } ),
          brigandine = new m.MundaneBrigandine( { owner: oddPlayer, size: 'small' } ),
          horn = new m.Horn( { owner: oddPlayer } ),
          pitch = new m.Pitch( { owner: oddPlayer } ),
          poison = new m.Poison( { owner: oddPlayer } ),
          pavise = new m.Pavise( { owner: oddPlayer } ),
          pavise2 = new m.Pavise( { owner: oddPlayer } ),
          frames = this.frames = {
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

      // Posicionamento do campo
      field.position.set( m.app.screen.width * .5 - field.width * .5, m.app.screen.height * .5 - field.height * .5 );

      // Posicionamento dos róis
      oddPool.position.set( 0, m.app.screen.height * .5 - oddPool.height * .5 );
      evenPool.position.set( m.app.screen.width - ( evenPool.width ), m.app.screen.height * .5 - evenPool.height * .5 );

      // Inclusão dos ambientes
      this.addChild( field, oddPool, evenPool );

      humanNoviceTheurgist.activate( 'A1' );
      humanDiscipleTheurgist.activate( 'B1' );
      humanDiscipleTheurgist2.activate( 'B2' );
      humanAdeptTheurgist.inactivate();
      humanMasterTheurgist.inactivate();

      // Depuração
      window.oddPlayer = oddPlayer;
      window.evenPlayer = evenPlayer;

      window.field = field;
      window.oddPool = oddPool;
      window.evenPool = evenPool;

      window.humanNoviceTheurgist = humanNoviceTheurgist;
      window.humanDiscipleTheurgist = humanDiscipleTheurgist;
      window.humanDiscipleTheurgist2 = humanDiscipleTheurgist2;
      window.humanAdeptTheurgist = humanAdeptTheurgist;
      window.humanMasterTheurgist = humanMasterTheurgist;

      window.elfDiscipleTheurgist = elfDiscipleTheurgist;
      window.halfingDiscipleSorcerer = halfingDiscipleSorcerer;
      window.ogreAdeptWizard = ogreAdeptWizard;

      window.humanSwordman = humanSwordman;
      window.humanSwordman2 = humanSwordman2;
      window.humanCrossbowman = humanCrossbowman;
      window.elfBowman = elfBowman;

      window.sling = sling;
      window.crossbow = crossbow;
      window.gladius = gladius;
      window.gladius2 = gladius2;
      window.gada = gada;
      window.pike = pike;
      window.pike2 = pike2;
      window.halberd = halberd;
      window.club = club;
      window.spikedClub = spikedClub;
      window.flangedMace = flangedMace;

      window.gambeson = gambeson;
      window.gambeson2 = gambeson2;
      window.gambeson3 = gambeson3;
      window.plateArmor = plateArmor;
      window.chainMail = chainMail;
      window.scaleArmor = scaleArmor;
      window.brigandine = brigandine;

      window.horn = horn;
      window.poison = poison;
      window.pavise = pavise;
      window.pavise2 = pavise2;
      window.pitch = pitch;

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

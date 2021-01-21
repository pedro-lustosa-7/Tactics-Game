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
          humanNoviceSorcerer = new m.HumanNoviceSorcerer( { owner: evenPlayer } ),
          humanDiscipleSorcerer = new m.HumanDiscipleSorcerer( { owner: evenPlayer } ),
          humanDiscipleSorcerer2 = new m.HumanDiscipleSorcerer( { owner: evenPlayer } ),
          humanAdeptSorcerer = new m.HumanAdeptSorcerer( { owner: evenPlayer } ),
          humanMasterSorcerer = new m.HumanMasterSorcerer( { owner: evenPlayer } ),
          ogreNoviceWizard = new m.OgreNoviceWizard( { owner: oddPlayer } ),
          ogreNoviceWizard2 = new m.OgreNoviceWizard( { owner: oddPlayer } ),
          ogreDiscipleWizard = new m.OgreDiscipleWizard( { owner: oddPlayer } ),
          ogreDiscipleWizard2 = new m.OgreDiscipleWizard( { owner: oddPlayer } ),
          ogreAdeptWizard = new m.OgreAdeptWizard( { owner: oddPlayer } ),
          ogreAdeptWizard2 = new m.OgreAdeptWizard( { owner: oddPlayer } ),
          ogreMasterWizard = new m.OgreMasterWizard( { owner: oddPlayer } ),
          ogreMasterWizard2 = new m.OgreMasterWizard( { owner: oddPlayer } ),
          gnomeNoviceTheurgist = new m.GnomeNoviceTheurgist( { owner: evenPlayer } ),
          gnomeNoviceTheurgist2 = new m.GnomeNoviceTheurgist( { owner: evenPlayer } ),
          gnomeDiscipleTheurgist = new m.GnomeDiscipleTheurgist( { owner: evenPlayer } ),
          gnomeAdeptTheurgist = new m.GnomeAdeptTheurgist( { owner: evenPlayer } ),
          gnomeMasterTheurgist = new m.GnomeMasterTheurgist( { owner: evenPlayer } ),
          gnomeNoviceWizard = new m.GnomeNoviceWizard( { owner: oddPlayer } ),
          gnomeDiscipleWarlock = new m.GnomeDiscipleWarlock( { owner: oddPlayer } ),
          gladius = new m.MundaneGladius( { owner: evenPlayer } ),
          gladius2 = new m.MundaneGladius( { owner: oddPlayer, status: 'masterpiece' } ),
          gladius3 = new m.MundaneGladius( { owner: oddPlayer, status: 'normal', size: 'large' } ),
          gladius4 = new m.MundaneGladius( { owner: oddPlayer, status: 'masterpiece', size: 'small' } ),
          falchion = new m.MundaneFalchion( { owner: evenPlayer } ),
          bastardSword = new m.MundaneBastardSword( { owner: evenPlayer, size: 'small' } ),
          longsword = new m.MundaneLongsword( { owner: oddPlayer, status: 'masterpiece', size: 'large' } ),
          club = new m.MundaneClub( { owner: oddPlayer } ),
          spikedClub = new m.MundaneSpikedClub( { owner: evenPlayer } ),
          flail = new m.MundaneFlail( { owner: evenPlayer, size: 'small' } ),
          gada = new m.MundaneGada( { owner: oddPlayer, status: 'masterpiece', size: 'large' } ),
          flangedMace = new m.MundaneFlangedMace( { owner: oddPlayer } ),
          warHammer = new m.MundaneWarHammer( { owner: evenPlayer } ),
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
      field.put( ogreNoviceWizard, 'A1' );
      field.put( ogreNoviceWizard2, 'B1' );
      field.put( ogreDiscipleWizard, 'A2' );
      field.put( ogreAdeptWizard, 'A3' );
      field.put( ogreMasterWizard, 'A4' );

      field.put( humanNoviceSorcerer, 'A1' );
      field.put( humanDiscipleSorcerer, 'A2' );
      field.put( humanAdeptSorcerer, 'A3' );
      field.put( humanMasterSorcerer, 'A4' );

      field.put( gnomeNoviceTheurgist, 'B3' );
      field.put( gnomeNoviceTheurgist2, 'B4' );
      evenPool.put( gnomeDiscipleTheurgist );
      evenPool.put( gnomeAdeptTheurgist );
      evenPool.put( gnomeMasterTheurgist );

      oddPool.put( gnomeNoviceWizard, 'table' );
      oddPool.put( gnomeDiscipleWarlock, 'reserve' );

      this.addChild( field, oddPool, evenPool );

      // Depuração
      window.ogreNoviceWizard = ogreNoviceWizard;
      window.ogreNoviceWizard2 = ogreNoviceWizard2;
      window.ogreDiscipleWizard = ogreDiscipleWizard;
      window.ogreDiscipleWizard2 = ogreDiscipleWizard2;
      window.ogreAdeptWizard = ogreAdeptWizard;
      window.ogreAdeptWizard2 = ogreAdeptWizard2;
      window.ogreMasterWizard = ogreMasterWizard;
      window.ogreMasterWizard2 = ogreMasterWizard2;

      window.humanNoviceSorcerer = humanNoviceSorcerer;
      window.humanDiscipleSorcerer = humanDiscipleSorcerer;
      window.humanDiscipleSorcerer2 = humanDiscipleSorcerer2;
      window.humanAdeptSorcerer = humanAdeptSorcerer;
      window.humanMasterSorcerer = humanMasterSorcerer;

      window.gnomeNoviceTheurgist = gnomeNoviceTheurgist;
      window.gnomeNoviceTheurgist2 = gnomeNoviceTheurgist2;
      window.gnomeDiscipleTheurgist = gnomeDiscipleTheurgist;
      window.gnomeAdeptTheurgist = gnomeAdeptTheurgist;
      window.gnomeMasterTheurgist = gnomeMasterTheurgist;

      window.field = field;
      window.oddPool = oddPool;
      window.evenPool = evenPool;

      window.gladius = gladius;
      window.gladius2 = gladius2;
      window.gladius3 = gladius3;
      window.gladius4 = gladius4;
      window.falchion = falchion;
      window.bastardSword = bastardSword;
      window.longsword = longsword;

      window.club = club;
      window.spikedClub = spikedClub;
      window.flail = flail;
      window.gada = gada;
      window.flangedMace = flangedMace;
      window.warHammer = warHammer;

      window.oddPlayer = oddPlayer;
      window.evenPlayer = evenPlayer;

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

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
          elfNoviceWarlock = new m.ElfNoviceWarlock( { owner: evenPlayer } ),
          elfDiscipleWarlock = new m.ElfDiscipleWarlock( { owner: evenPlayer } ),
          elfAdeptWarlock = new m.ElfAdeptWarlock( { owner: evenPlayer } ),
          elfMasterWarlock = new m.ElfMasterWarlock( { owner: evenPlayer } ),
          elfNoviceWizard = new m.ElfNoviceWizard( { owner: oddPlayer } ),
          elfDiscipleWizard = new m.ElfDiscipleWizard( { owner: oddPlayer } ),
          elfAdeptWizard = new m.ElfAdeptWizard( { owner: oddPlayer } ),
          elfMasterWizard = new m.ElfMasterWizard( { owner: oddPlayer } ),
          halfingNoviceTheurgist = new m.HalfingNoviceTheurgist( { owner: oddPlayer } ),
          halfingDiscipleTheurgist = new m.HalfingDiscipleTheurgist( { owner: oddPlayer } ),
          halfingAdeptTheurgist = new m.HalfingAdeptTheurgist( { owner: oddPlayer } ),
          halfingMasterTheurgist = new m.HalfingMasterTheurgist( { owner: oddPlayer } ),
          goblinNoviceSorcerer = new m.GoblinNoviceSorcerer( { owner: evenPlayer } ),
          goblinDiscipleSorcerer = new m.GoblinDiscipleSorcerer( { owner: evenPlayer } ),
          goblinAdeptSorcerer = new m.GoblinAdeptSorcerer( { owner: evenPlayer } ),
          goblinMasterSorcerer = new m.GoblinMasterSorcerer( { owner: evenPlayer } ),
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
      field.put( halfingNoviceTheurgist, 'B1' );
      field.put( halfingDiscipleTheurgist, 'B2' );
      field.put( halfingAdeptTheurgist, 'B3' );
      field.put( halfingMasterTheurgist, 'B4' );

      field.put( elfNoviceWizard, 'A1' );
      field.put( elfDiscipleWizard, 'A2' );
      field.put( elfAdeptWizard, 'A3' );
      field.put( elfMasterWizard, 'A4' );

      field.put( elfNoviceWarlock, 'A1' );
      field.put( elfDiscipleWarlock, 'A2' );
      field.put( elfAdeptWarlock, 'A3' );
      field.put( elfMasterWarlock, 'A4' );

      field.put( goblinNoviceSorcerer, 'B1' );
      field.put( goblinDiscipleSorcerer, 'B2' );
      field.put( goblinAdeptSorcerer, 'B3' );
      field.put( goblinMasterSorcerer, 'B4' );

      evenPool.put( goblinNoviceSorcerer );
      evenPool.put( goblinDiscipleSorcerer );
      evenPool.put( goblinAdeptSorcerer );
      evenPool.put( goblinMasterSorcerer );

      oddPool.put( elfAdeptWizard, 'R' );
      oddPool.put( elfMasterWizard, 'R' );

      this.addChild( field, oddPool, evenPool );

      // Depuração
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

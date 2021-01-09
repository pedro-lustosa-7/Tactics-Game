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
          humanNoviceTheurgist = new m.HumanNoviceTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanDiscipleTheurgist = new m.HumanDiscipleTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanAdeptTheurgist = new m.HumanAdeptTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanMasterTheurgist = new m.HumanMasterTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanNoviceWarlock = new m.HumanNoviceWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanDiscipleWarlock = new m.HumanDiscipleWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanAdeptWarlock = new m.HumanAdeptWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanMasterWarlock = new m.HumanMasterWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanNoviceWizard = new m.HumanNoviceWizard( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanDiscipleWizard = new m.HumanDiscipleWizard( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanAdeptWizard = new m.HumanAdeptWizard( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanMasterWizard = new m.HumanMasterWizard( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanNoviceSorcerer = new m.HumanNoviceSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanDiscipleSorcerer = new m.HumanDiscipleSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanAdeptSorcerer = new m.HumanAdeptSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          humanMasterSorcerer = new m.HumanMasterSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          orcNoviceWarlock = new m.OrcNoviceWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          orcDiscipleWarlock = new m.OrcDiscipleWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          orcAdeptWarlock = new m.OrcAdeptWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          orcMasterWarlock = new m.OrcMasterWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          orcNoviceSorcerer = new m.OrcNoviceSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          orcDiscipleSorcerer = new m.OrcDiscipleSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          orcAdeptSorcerer = new m.OrcAdeptSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          orcMasterSorcerer = new m.OrcMasterSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfNoviceTheurgist = new m.ElfNoviceTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfDiscipleTheurgist = new m.ElfDiscipleTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfAdeptTheurgist = new m.ElfAdeptTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfMasterTheurgist = new m.ElfMasterTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfNoviceWarlock = new m.ElfNoviceWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfDiscipleWarlock = new m.ElfDiscipleWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfAdeptWarlock = new m.ElfAdeptWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfMasterWarlock = new m.ElfMasterWarlock( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfNoviceWizard = new m.ElfNoviceWizard( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfDiscipleWizard = new m.ElfDiscipleWizard( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfAdeptWizard = new m.ElfAdeptWizard( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          elfMasterWizard = new m.ElfMasterWizard( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          halfingNoviceTheurgist = new m.HalfingNoviceTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          halfingDiscipleTheurgist = new m.HalfingDiscipleTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          halfingAdeptTheurgist = new m.HalfingAdeptTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          halfingMasterTheurgist = new m.HalfingMasterTheurgist( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          halfingNoviceSorcerer = new m.HalfingNoviceSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          halfingDiscipleSorcerer = new m.HalfingDiscipleSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          halfingAdeptSorcerer = new m.HalfingAdeptSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          halfingMasterSorcerer = new m.HalfingMasterSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          goblinNoviceSorcerer = new m.GoblinNoviceSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          goblinDiscipleSorcerer = new m.GoblinDiscipleSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          goblinAdeptSorcerer = new m.GoblinAdeptSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
          goblinMasterSorcerer = new m.GoblinMasterSorcerer( { cardWidth: m.Field.slotWidth, cardHeight: m.Field.slotHeight } ),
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
      field.grids.odd.slots[0].addChild( halfingNoviceTheurgist );
      field.grids.odd.slots[1].addChild( halfingDiscipleTheurgist );
      field.grids.odd.slots[2].addChild( halfingAdeptTheurgist );
      field.grids.odd.slots[3].addChild( halfingMasterTheurgist );
      field.grids.odd.slots[4].addChild( elfNoviceWizard );
      field.grids.odd.slots[5].addChild( elfDiscipleWizard );
      field.grids.odd.slots[6].addChild( elfAdeptWizard );
      field.grids.odd.slots[7].addChild( elfMasterWizard );
      field.grids.even.slots[0].addChild( elfNoviceWarlock );
      field.grids.even.slots[1].addChild( elfDiscipleWarlock );
      field.grids.even.slots[2].addChild( elfAdeptWarlock );
      field.grids.even.slots[3].addChild( elfMasterWarlock );
      field.grids.even.slots[4].addChild( goblinNoviceSorcerer );
      field.grids.even.slots[5].addChild( goblinDiscipleSorcerer );
      field.grids.even.slots[6].addChild( goblinAdeptSorcerer );
      field.grids.even.slots[7].addChild( goblinMasterSorcerer );
      this.addChild( field, oddPool, evenPool );

      // Depuração
      window.orcNoviceWarlock = orcNoviceWarlock;
      window.orcDiscipleWarlock = orcDiscipleWarlock;
      window.orcAdeptWarlock = orcAdeptWarlock;
      window.orcMasterWarlock = orcMasterWarlock;
      window.elfNoviceTheurgist = elfNoviceTheurgist;
      window.elfDiscipleTheurgist = elfDiscipleTheurgist;
      window.elfAdeptTheurgist = elfAdeptTheurgist;
      window.elfMasterTheurgist = elfMasterTheurgist;
      window.elfNoviceWizard = elfNoviceWizard;
      window.elfDiscipleWizard = elfDiscipleWizard;
      window.elfAdeptWizard = elfAdeptWizard;
      window.elfMasterWizard = elfMasterWizard;
      window.halfingNoviceTheurgist = halfingNoviceTheurgist;
      window.halfingDiscipleTheurgist = halfingDiscipleTheurgist;
      window.halfingAdeptTheurgist = halfingAdeptTheurgist;
      window.halfingMasterTheurgist = halfingMasterTheurgist;
      window.goblinNoviceSorcerer = goblinNoviceSorcerer;
      window.goblinDiscipleSorcerer = goblinDiscipleSorcerer;
      window.goblinAdeptSorcerer = goblinAdeptSorcerer;
      window.goblinMasterSorcerer = goblinMasterSorcerer;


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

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
      field.grids.odd.slots[0].addChild( humanNoviceTheurgist );
      field.grids.odd.slots[1].addChild( humanDiscipleTheurgist );
      field.grids.odd.slots[2].addChild( humanAdeptTheurgist );
      field.grids.odd.slots[3].addChild( humanMasterTheurgist );
      field.grids.odd.slots[4].addChild( humanNoviceWarlock );
      field.grids.odd.slots[5].addChild( humanDiscipleWarlock );
      field.grids.odd.slots[6].addChild( humanAdeptWarlock );
      field.grids.odd.slots[7].addChild( humanMasterWarlock );
      field.grids.even.slots[0].addChild( orcNoviceWarlock );
      field.grids.even.slots[1].addChild( orcDiscipleWarlock );
      field.grids.even.slots[2].addChild( orcAdeptWarlock );
      field.grids.even.slots[3].addChild( orcMasterWarlock );
      field.grids.even.slots[4].addChild( orcNoviceSorcerer );
      field.grids.even.slots[5].addChild( orcDiscipleSorcerer );
      field.grids.even.slots[6].addChild( orcAdeptSorcerer );
      field.grids.even.slots[7].addChild( orcMasterSorcerer );
      this.addChild( field, oddPool, evenPool );

      // Depuração
      window.orcNoviceWarlock = orcNoviceWarlock;
      window.orcDiscipleWarlock = orcDiscipleWarlock;
      window.orcAdeptWarlock = orcAdeptWarlock;
      window.orcMasterWarlock = orcMasterWarlock;
      window.orcNoviceSorcerer = orcNoviceSorcerer;
      window.orcDiscipleSorcerer = orcDiscipleSorcerer;
      window.orcAdeptSorcerer = orcAdeptSorcerer;
      window.orcMasterSorcerer = orcMasterSorcerer;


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

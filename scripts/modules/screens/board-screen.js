// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const boardScreen = new m.GameScreen( { name: 'board-screen' } );

/// Propriedades iniciais
Object.defineProperties( boardScreen, {
  init: {
    value: function () {
      // Componentes da tela
      var oddPlayer = this.oddPlayer = new m.Player( { name: 'odd-player', parity: 'odd' } ),
          evenPlayer = this.evenPlayer = new m.Player( { name: 'even-player', parity: 'even' } ),
          field = this.field = new m.Field( { owners: {
            odd: oddPlayer, even: evenPlayer
          } } ),
          oddPool = this.oddPool = new m.Pool( { owner: oddPlayer } ),
          evenPool = this.evenPool = new m.Pool( { owner: evenPlayer } );

      // Posicionamento do campo
      field.position.set( m.app.screen.width * .5 - field.width * .5, m.app.screen.height * .5 - field.height * .5 );

      // Posicionamento dos róis
      oddPool.position.set( 0, m.app.screen.height * .5 - oddPool.height * .5 );
      evenPool.position.set( m.app.screen.width - ( evenPool.width ), m.app.screen.height * .5 - evenPool.height * .5 );

      // Inclusão dos ambientes
      this.addChild( field, oddPool, evenPool );
    },
    enumerable: true
  }
} );

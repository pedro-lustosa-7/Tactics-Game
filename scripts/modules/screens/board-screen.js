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
      var field = this.field = new m.Field(),
          oddPool = this.oddPool = new m.Pool( { parity: 'odd' } ),
          evenPool = this.evenPool = new m.Pool( { parity: 'even' } );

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

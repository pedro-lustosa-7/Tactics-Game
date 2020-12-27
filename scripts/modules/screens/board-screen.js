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
      var field = this.field = new m.Field();

      // Configurações do campo
      field.position.set( m.app.screen.width * .5 - field.width * .5, m.app.screen.height * .5 - field.height * .5 );
      this.addChild( field );
    },
    enumerable: true
  }
} );

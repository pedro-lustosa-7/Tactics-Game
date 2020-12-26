/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base do módulo
export const boardScreen = new m.GameScreen( { name: 'board-screen' } );

// Propriedades iniciais
Object.defineProperties( boardScreen, {
  init: {
    value: function () {
      // Componentes da tela
      var background = this.background = m.assets.sprites.find( sprite => sprite.name == 'the-field' ),
          oddGrid = this.oddGrid = new m.FieldGrid( { name: 'odd-grid', parity: 'odd' } ),
          evenGrid = this.evenGrid = new m.FieldGrid( { name: 'even-grid', parity: 'even' } );

      // Configurações do plano de fundo
      background.position.set( m.app.screen.width / 2 - background.width / 2, m.app.screen.height / 2 - background.height / 2 );
      this.addChild( background );
    },
    enumerable: true
  }
} );

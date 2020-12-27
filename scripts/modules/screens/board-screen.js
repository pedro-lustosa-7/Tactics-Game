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
      var background = this.background = new PIXI.Sprite( PIXI.utils.TextureCache[ 'the-field' ] ),
          oddGrid = this.oddGrid = new m.FieldGrid( { name: 'odd-grid', parity: 'odd' } ),
          evenGrid = this.evenGrid = new m.FieldGrid( { name: 'even-grid', parity: 'even' } );

      // Configurações do plano de fundo
      background.position.set( m.app.screen.width * .5 - background.width * .5, m.app.screen.height * .5 - background.height * .5 );
      oddGrid.position.set( background.width * .5 - oddGrid.width * .5, 30 );
      evenGrid.position.set( background.width * .5 - evenGrid.width * .5, background.height - ( evenGrid.height + 30 ) );
      background.addChild( oddGrid, evenGrid );
      this.addChild( background );
    },
    enumerable: true
  }
} );

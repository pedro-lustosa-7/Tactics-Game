/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

export var OpeningScreen = me.Stage.extend( {
  // Iniciação do estado
  init: function() {
    // Invoca superconstrutor
    this._super( me.Stage, 'init' );

    // Atribui valores a identificadores
    this.background = m.images.setOpeningBackground();
    this.font = new me.BitmapText( 0, 0, { font: 'source-sans-pro-38r', fillStyle: 'white' } );
  },
  // Transição para dentro do estado
  onResetEvent: function() {
    // Adição do plano de fundo
    me.game.world.addChild( this.background, -1 );

    // Adição do texto do menu
    this.font.draw( me.video.renderer, 'Tutorial', 40, 250 );
    this.font.draw( me.video.renderer, 'Jogar', 40, 300 );
    this.font.draw( me.video.renderer, 'Baralhos', 40, 350 );
    this.font.draw( me.video.renderer, 'Configurações', 40, 400 );

    // Adição da música
    m.audio.playOpeningTrack();
  },
  draw: function() {
  },
  // Transição para fora do estado
  onDestroyEvent: function() {
    m.audio.stopOpeningTrack();
  }
} );

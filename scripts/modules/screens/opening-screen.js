/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

export var OpeningScreen = me.Stage.extend( {
  // Iniciação do estado
  onResetEvent: function() {
    this.assignValues();
    me.game.world.addChild( m.images.openingBackground, -1 );
    var font = new me.BitmapText( me.game.viewport.width / 2, me.game.viewport.height / 2, { font: 'source-sans-pro-38r', size: 1, fillStyle: 'white', text: 'Teste' } );
    me.game.world.addChild( font );
    //m.audio.playOpeningTrack();
  },
  // Define valores de identificadores
  assignValues: function() {
    m.images.assignValues();
  },
  // Encerramento do estado
  onDestroyEvent: function() {
    m.audio.stopOpeningTrack();
  }
} );

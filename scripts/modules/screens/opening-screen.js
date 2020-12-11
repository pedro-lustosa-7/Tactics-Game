/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

export var OpeningScreen = me.Stage.extend( {
  onResetEvent: function() {
    me.game.world.addChild( m.images.openingBackground, -1 );
    m.audio.playOpeningTrack();
  },
  onDestroyEvent: function() {
    m.audio.stopOpeningTrack();
  }
} );

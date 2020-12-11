/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

export var screenOpening = me.Stage.extend( {
  onResetEvent: function() {
    m.audio.playOpeningTrack();
  },
  onDestroyEvent: function() {
    m.audio.stopOpeningTrack();
  }
} );

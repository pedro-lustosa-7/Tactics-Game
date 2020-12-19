/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Base
export var uri = {
  game: { root: `${location.protocol}//${location.hostname}/game/` }
};

// Game
Object.defineProperties( uri.game, {
  textureAtlases: {
    value: uri.game.root + 'assets/images/sprite-sheets/',
    enumerable: true
  }
} );

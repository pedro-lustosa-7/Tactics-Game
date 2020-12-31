// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const uri = {};

/// Propriedades iniciais
Object.defineProperties( uri, {
  game: {
    value: { root: `${location.protocol}//${location.hostname}/game/` }, enumerable: true
  }
} );

/// Propriedades de 'game'
Object.defineProperties( uri.game, {
  textureAtlases: {
    value: uri.game.root + 'assets/images/sprite-sheets/', enumerable: true
  },
  fonts: {
    value: uri.game.root + 'assets/fonts/bitmap/', enumerable: true
  }
} );

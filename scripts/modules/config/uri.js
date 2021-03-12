// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const uri = {};

/// Propriedades iniciais
Object.defineProperties( uri, {
  // Diretórios do jogo
  game: {
    value: {
      // Diretório raiz
      root: `${location.protocol}//${location.hostname}/game/`
    },
    enumerable: true
  }
} );

/// Propriedades de 'game'
Object.defineProperties( uri.game, {
  // Diretório de atlas de texturas
  textureAtlases: {
    value: uri.game.root + 'assets/images/sprite-sheets/', enumerable: true
  },
  // Diretório de fontes
  fonts: {
    value: uri.game.root + 'assets/fonts/bitmap/', enumerable: true
  }
} );

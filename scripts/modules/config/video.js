/*** Módulos ***/

import * as m from '../../modules.js';

/*** Identificadores ***/

// Configurações da tela de renderização
export var config = {
  parent: 'game-screen', renderer: me.video.WEBGL, scale: 'auto', scaleMethod: 'fill-min', consoleHeader: false
}

/*** Funções ***/

// Carrega tela de renderização
export function init() {
  // Inicialização e validação do vídeo
  if( !me.video.init( 1920, 1080, config ) ) {
    alert( 'To play this game, you must be in a browser that supports WebGL.' );
    throw new Error( 'User-agent lacks support for WebGL.' );
  }
}

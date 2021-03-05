// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const app = {};

/// Propriedades iniciais
Object.defineProperties( app, {
  // Canvas do jogo
  view: {
    value: document.getElementById( 'game-screen' ), enumerable: true
  },
  // Inicia Pixi do jogo
  init: {
    value: function () {
      // Validação para execução do jogo
      if( !PIXI.utils.isWebGLSupported() ) {
        alert( 'Para jogar este jogo, é preciso o acessar por um navegador que suporte WebGL.' );
        throw new Error( 'User-agent lacks support for WebGL.' );
      }

      // Impede que mensagem sobre as configurações do Pixi seja exibida no console
      PIXI.utils.skipHello();

      // Inicia o Pixi
      var pixiApp = new PIXI.Application( config );

      // Captura propriedades do Pixi
      Object.defineProperty( app, 'stage', { value: pixiApp.stage, enumerable: true } );
      Object.defineProperty( app, 'ticker', { value: pixiApp.ticker, enumerable: true } );
      Object.defineProperty( app, 'screen', { value: pixiApp.screen, enumerable: true } );

      // Concede acesso ao Pixi do jogo em ambiente de desenvolvimento
      if( m.gameWindow.developmentEnv ) window.app = pixiApp;
    },
    enumerable: true
  }
} );

/// Configurações da tela de renderização
const config = {
  width: 1920, height: 1080, view: app.view, resizeTo: window, antialias: true, resolution: window.devicePixelRatio
}

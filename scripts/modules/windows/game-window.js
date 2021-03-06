// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const gameWindow = {};

/// Propriedades iniciais
Object.defineProperties( gameWindow, {
  // Retorna se código está em ambiente de desenvolvimento
  developmentEnv: {
    value: ( function () {
      return true;
    } )(),
    enumerable: true
  },
  // Controla exibição do menu de contexto do navegador
  disableBrowserContextMenu: {
    value: false, writable: true, enumerable: true
  },
  // Controla exibição das seções de cartas
  showCardSections: {
    value: {
      field: true, pool: true, frame: false
    },
    enumerable: true
  }
} );

// Eventos globais
window.addEventListener( 'contextmenu', disableContextMenu );

// Funções

/// Desabilita exibição do menu de contexto do navegador em momentos pedidos pelo jogo
function disableContextMenu( event ) {
  if( !gameWindow.disableBrowserContextMenu ) return;

  gameWindow.disableBrowserContextMenu = false;
  event.preventDefault();
};

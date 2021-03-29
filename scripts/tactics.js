// Módulos
import * as m from './modules.js';

// Identificadores
var [ gameCanvas, canvasSize ] = [ m.app.view, m.app.canvasSize ],
    gameContainer = gameCanvas.closest( '.game-container' ),
    canvasAspectRatio = canvasSize.width / canvasSize.height;

// Ações iniciais

/// Ajusta medidas máximas do canvas
[ gameCanvas.style.maxWidth, gameCanvas.style.maxHeight ] = [ canvasSize.width * 1.25 + 'px', canvasSize.height * 1.25 + 'px' ];

/// Ajusta layout do canvas
adjustCanvasLayout();

/// Inicia jogo
m.app.init();

// Eventos

/// Para atualizar layout do canvas ante mudanças de tamanho da janela
window.addEventListener( 'resize', adjustCanvasLayout );

// Funções

/// Ajusta layout do canvas em função de tamanho da janela
function adjustCanvasLayout() {
  // A partir da relação entre a proporção da janela e do canvas, determina uma medida deste para ser igual a da janela e ajusta sua outra proporcionalmente.
  [ gameCanvas.style.width, gameCanvas.style.height ] =
    ( window.innerWidth / window.innerHeight > canvasAspectRatio ) ? [ 'auto', '100vh' ] : [ '100vw', 'auto' ];
}

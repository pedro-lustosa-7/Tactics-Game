// Módulos
import * as m from '../../../../modules.js';

// Adição de método 'oCheckCursorOver' a 'DisplayObject.prototype'
Object.defineProperty( PIXI.DisplayObject.prototype, 'oCheckCursorOver', {
  // Verifica se cursor está sobre o elemento alvo
  value: function () {
    // Identificadores
    var mousePositions = m.app.pixi.renderer.plugins.interaction.mouse.global,
        elementBounds = this.getBounds();

    // Identifica se cursor está sobre o elemento alvo
    return ( mousePositions.x >= elementBounds.x && mousePositions.x <= elementBounds.x + elementBounds.width ) &&
           ( mousePositions.y >= elementBounds.y && mousePositions.y <= elementBounds.y + elementBounds.height );
  }
} );

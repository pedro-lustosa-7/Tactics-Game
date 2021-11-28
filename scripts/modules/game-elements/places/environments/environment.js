// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Environment = function ( config = {} ) {
  // Superconstrutor
  PIXI.Container.call( this );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Environment.init = function ( environment ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( environment instanceof Environment );

    // Atribuição de propriedades iniciais

    /// Nome
    environment.name = '';
  }
}

/// Propriedades do protótipo
Environment.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: Environment }
} );

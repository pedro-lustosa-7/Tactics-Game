// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Environment = function ( config ) {
  // Superconstrutor
  PIXI.Container.call( this );
}

/// Propriedades do construtor
Object.defineProperties( Environment, {
  // Iniciação de propriedades
  init: {
    value: function ( environment ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( environment instanceof Environment );

      // Atribuição de propriedades iniciais

      /// Nome
      environment.name = '';
    }
  }
} );

/// Propriedades do protótipo
Environment.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: Environment }
} );

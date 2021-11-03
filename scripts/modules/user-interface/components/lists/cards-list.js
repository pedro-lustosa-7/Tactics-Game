// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const CardsList = function ( config ) {
  // Iniciação de propriedades
  CardsList.init( this );

  // Superconstrutor
  PIXI.Container.call( this );
}

/// Propriedades do construtor
Object.defineProperties( CardsList, {
  // Inicia objeto
  init: {
    value: function( component ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( component instanceof CardsList );

      // Atribuição de propriedades iniciais

      /// Nome
      component.name = m.GameScreen.current.name + '-list';
    }
  }
} );

/// Propriedades do protótipo
CardsList.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: CardsList }
} );

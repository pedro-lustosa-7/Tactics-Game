// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const CardsList = function ( config ) {
  // Iniciação de propriedades
  CardsList.init( this );

  // Identificadores
  var { type } = config;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'command', 'creature', 'equipment', 'magic' ].includes( type ) );

  // Superconstrutor
  PIXI.Container.call( this );

  // Configurações pós-superconstrutor

  /// Adição do tipo ao nome
  this.name = type + '-' + this.name;

  /// Atribuição do tipo
  this.type = type;

  /// Geração das cartas segundo tipo de lista
  switch( type ) {
    case 'command':

      break;
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CardsList.init = function ( component ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( component instanceof CardsList );

    // Atribuição de propriedades iniciais

    /// Nome
    component.name = 'cards-list';

    /// Tipo
    component.type = '';

    /// Cartas
    component.cards = [];
  }
}

/// Propriedades do protótipo
CardsList.prototype = Object.create( PIXI.Container.prototype, {
  // Construtor
  constructor: { value: CardsList }
} );

// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowMove = function ( config = {} ) {
  // Iniciação de propriedades
  FlowMove.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( config.parent instanceof m.FlowParity );
    m.oAssert( !this.children.length );
  }

  // Superconstrutor
  m.FlowUnit.call( this, config );

  // Definição de propriedades pós-superconstrutor

  /// Origem, obrigatoriedade
  for( let property of [ 'source', 'isRequired' ] ) this[ property ] = config[ property ] || this[ property ];
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  FlowMove.init = function ( move ) {
    // Chama 'init' ascendente
    m.FlowUnit.init( move );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( move instanceof FlowMove );

    // Atribuição de propriedades iniciais

    /// Nome
    move.name = 'move';

    /// Nome de exibição
    move.displayName = 'Jogada';

    /// Tipo de fluxo
    move.flowType = 'move';

    /// Origem
    move.source = null;

    /// Indica se jogada está aberta
    move.isOpen = false;

    /// Indica grau de desenvolvimento da jogada
    move.development = 0;

    /// Indica se jogada é obrigatória
    move.isRequired = false;
  }
}

/// Propriedades do protótipo
FlowMove.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowMove }
} );

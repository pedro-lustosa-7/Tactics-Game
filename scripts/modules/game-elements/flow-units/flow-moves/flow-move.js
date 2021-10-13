// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowMove = function ( config ) {
  // Iniciação de propriedades
  FlowMove.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ m.FlowSegment, m.FlowParity ].some( flowUnit => config.parent instanceof flowUnit ) );
    m.oAssert( !this.children.length );
  }

  // Superconstrutor
  m.FlowUnit.call( this, config );

  // Definição de propriedades pós-superconstrutor

  /// Dono, obrigatoriedade
  for( let property of [ 'owner', 'isPostponable' ] ) this[ property ] = config[ property ] || this[ property ];
}

/// Propriedades do construtor
Object.defineProperties( FlowMove, {
  // Iniciação de propriedades
  init: {
    value: function ( move ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( move );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( move instanceof FlowMove );

      // Atribuição de propriedades iniciais

      /// Nome
      move.name = 'move';

      /// Nome para renderização
      move.displayName = 'Jogada';

      /// Tipo de fluxo
      move.flowType = 'move';

      /// Dono
      move.owner = null;

      /// Opções
      move.options = [];

      /// Indica se jogada pode ser feita
      move.isDoable = false;

      /// Indica se jogada foi feita
      move.isDone = false;

      /// Indica se jogada está adiantada
      move.isPreponed = false;

      /// Indica se jogada pode ser adiada
      move.isPostponable = false;

      /// Indica se jogada está adiada
      move.isPostponed = false;

      /// Vinculatividade
      Object.oAssign( move, m.attachable.call( move ) );
    }
  }
} );

/// Propriedades do protótipo
FlowMove.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowMove }
} );

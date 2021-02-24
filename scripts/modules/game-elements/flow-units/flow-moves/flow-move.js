// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowMove = function ( config ) {
  // Iniciação de propriedades
  FlowMove.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) {
    m.oAssert( [ m.FlowSegment, m.FlowParity ].some( flowUnit => config.parent instanceof flowUnit ) );
    m.oAssert( !this.children.length );
  }

  // Superconstrutor
  m.FlowUnit.call( this, config );

  // Definição de propriedades pós-superconstrutor

  /// Obrigatoriedade
  this.isRequired = config.isRequired || this.isRequired;
}

/// Propriedades do construtor
Object.defineProperties( FlowMove, {
  // Iniciação de propriedades
  init: {
    value: function ( move ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( move );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( move instanceof FlowMove );

      // Atribuição de propriedades iniciais

      /// Nome
      move.name = 'move';

      /// Nome para renderização
      move.displayName = 'Jogada';

      /// Opções
      move.options = [];

      /// Indica se jogada é obrigatória
      move.isRequired = false;

      /// Indica se jogada foi feita
      move.isDone = false;

      /// Vinculatividade
      Object.oAssign( move, m.attacher );

      /// Remove jogada
      move.remove = function () {
        // Identificadores
        var parentMoves = this.parent.children;

        // Retira si mesmo da lista de jogadas do estágio ascendente
        parentMoves.splice( parentMoves.indexOf( this ), 1 );
      }
    }
  }
} );

/// Propriedades do protótipo
FlowMove.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowMove }
} );

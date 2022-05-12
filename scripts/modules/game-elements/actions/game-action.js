// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameAction = function ( config = {} ) {
  // Identificadores
  var { commitment } = this;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( this.name );
    m.oAssert( config.trigger instanceof m.Card );
    m.oAssert(
      commitment.type == 'proactive' && [ 'full', 'parcial', 'free' ].includes( commitment.subtype ) || commitment.type == 'reactive' && !commitment.subtype
    );
    m.oAssert( commitment.type == 'proactive' && config.move instanceof m.FlowMove || commitment.type == 'reactive' && !config.move );
    m.oAssert( !this.iterativity || [ 'singular', 'iterative' ].includes( this.iterativity ) );
  }

  // Atribuição de propriedades

  /// Acionante, jogada, superação
  for( let property of [ 'trigger', 'move', 'superAction' ] ) this[ property ] = config[ property ] ?? this[ property ];

  /// Grau de cometimento
  commitment.degree = commitment.subtype == 'full' ? 1 : commitment.subtype == 'parcial' ? .5 : 0;

  /// Iteratividade
  this.iterativity ??= commitment.subtype == 'free' ? 'singular' : 'iterative';
}

/// Propriedades do construtor
defineProperties: {
  // Ações atuais
  GameAction.currents = [];

  // Iniciação de propriedades
  GameAction.init = function ( action ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof GameAction );

    // Atribuição de propriedades iniciais

    /// Nome
    action.name = '';

    /// Acionante
    action.trigger = null;

    /// Alvo
    action.target = null;

    /// Jogada
    action.move = null;

    /// Cometimento
    action.commitment = {};

    /// Iteratividade
    action.iterativity = '';

    /// Custo de fluxo
    action.flowCost = 0;

    /// Identifica se esta ação é uma superação
    action.isSuperAction = false;

    /// Superação desta ação
    action.superAction = null;

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de cometimento
    commitment.type = '';

    /// Subtipo de cometimento
    commitment.subtype = '';

    /// Grau de cometimento
    commitment.degree = 0;
  }

  // Seleciona alvo para a ação atual mais anterior
  GameAction.selectTarget = function ( eventData ) {
    // Identificadores
    var { target: card } = eventData;

    // Não executa função caso não haja ações atuais
    if( !GameAction.currents.length ) return;

    // Valida alvo da ação atual mais posterior
    return GameAction.currents[ 0 ].validateTarget( card );
  }
}

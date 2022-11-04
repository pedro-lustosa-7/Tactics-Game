// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionSustain = function ( config = {} ) {
  // Iniciação de propriedades
  ActionSustain.init( this );

  // Identificadores
  var { committer, target } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Being );
    m.oAssert( committer.content.stats.combativeness.channeling );
    m.oAssert( committer.activity == 'active' );
    m.oAssert( target instanceof m.Spell );
    m.oAssert( target.content.typeset.duration == 'sustained' );
    m.oAssert( target.content.stats.current.flowCost.toSustain > 0 );
  }

  // Superconstrutor
  m.GameAction.call( this, config );

  // Configurações pós-superconstrutor

  /// Atribuição do alvo da ação
  this.target = target;

  /// Atribuição do custo de fluxo da ação
  this.flowCost = target.content.stats.current.flowCost.toSustain;

  // Eventos

  /// Para desusar magias cuja sustentação foi concluída
  m.events.actionChangeEnd.finish.add( this, eventData => eventData.actionTarget.disuse() );

  /// Para desusar magias cuja sustentação foi encerrada antes de seu tempo máximo
  m.events.actionChangeEnd.interrupt.add( this, eventData => eventData.actionTarget.disuse() );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionSustain.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionSustain );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-sustain';

    /// Palcos do fluxo
    action.targetStages = [ m.CombatPeriod ];

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { committer, target } = this;

      // Adiciona esta ação ao arranjo de ações em andamento
      m.GameAction.currents.unshift( this );

      // Aciona ação
      return this.commit();
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de acionamento
    commitment.type = 'free';
  }
}

/// Propriedades do protótipo
ActionSustain.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionSustain }
} );

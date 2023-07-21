// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ConditionEnraged = function ( config = {} ) {
  // Iniciação de propriedades
  ConditionEnraged.init( this );

  // Superconstrutor
  m.GradedCondition.call( this, config );

  // Eventos

  /// Para atualizar custo de fluxo de eventual ação 'canalizar' em andamento do alvo
  m.events.conditionChangeEnd.markers.add( this, this.updateSpellFlowCost );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ConditionEnraged.init = function ( condition ) {
    // Chama 'init' ascendente
    m.GradedCondition.init( condition );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof ConditionEnraged );

    // Atribuição de propriedades iniciais

    /// Nome
    condition.name = 'condition-enraged';

    /// Nome do estágio limite para remoção da condição
    condition.maxExpireStageName = 'pre-combat-break-period';

    /// Tipo de alvo a que condição se aplica
    condition.targetType = m.BioticBeing;

    /// Quantidade máxima de marcadores
    condition.maxMarkers = 5;

    /// Retorna penalidade de defesa da condição
    condition.getDefensePenalty = function ( markers = this.markers ) {
      // Retorna penalidade segundo quantidade atual de marcadores da condição
      for( let i = 5, penalty = -3; penalty; i -= 2, penalty++ )
        if( i <= markers ) return penalty;

      // Retorna ausência de penalidade
      return 0;
    }

    /// Retorna penalidade de custo de fluxo de magias
    condition.getFlowCostPenalty = function ( markers = this.markers ) {
      // Retorna penalidade segundo quantidade atual de marcadores da condição
      for( let i = 4, penalty = 2; penalty; i -= 2, penalty-- )
        if( i <= markers ) return penalty;

      // Retorna ausência de penalidade
      return 0;
    }

    /// Atualiza custo de fluxo de eventual ação 'canalizar' do acionante
    condition.updateSpellFlowCost = function ( eventData = {} ) {
      // Não executa função caso alvo da condição não seja um canalizador
      if( !this.target?.content.stats.combativeness.channeling ) return false;

      // Identificadores
      var { eventCategory, eventType, markers } = eventData,
          channelAction = m.GameAction.currents.find( action => action.committer == this.target && action instanceof m.ActionChannel ),
          signedMarkers = eventType == 'increase' ? markers : -markers,
          flowCostModifier = this.getFlowCostPenalty() - this.getFlowCostPenalty( this.markers - signedMarkers );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'condition-change' && [ 'increase', 'decrease' ].includes( eventType ) && markers > 0 );

      // Não executa função caso não haja uma ação 'canalizar' em andamento
      if( !channelAction ) return false;

      // Atualiza custo de fluxo da magia em andamento
      channelAction.flowCost += flowCostModifier;
    }
  }
}

/// Propriedades do protótipo
ConditionEnraged.prototype = Object.create( m.GradedCondition.prototype, {
  // Construtor
  constructor: { value: ConditionEnraged }
} );

// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ConditionIncapacitated = function ( config = {} ) {
  // Iniciação de propriedades
  ConditionIncapacitated.init( this );

  // Superconstrutor
  m.BinaryCondition.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ConditionIncapacitated.init = function ( condition ) {
    // Chama 'init' ascendente
    m.BinaryCondition.init( condition );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof ConditionIncapacitated );

    // Atribuição de propriedades iniciais

    /// Nome
    condition.name = 'condition-incapacited';

    /// Inicia efeitos da condição
    condition.begin = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, conditionTarget: target } = eventData,
          combatPeriod = m.GameMatch.current.flow.period,
          currentAction;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( eventCategory == 'condition-change' && eventType == 'apply' && target instanceof m.Being );
        m.oAssert( combatPeriod instanceof m.CombatPeriod );
      }

      // Impede ações em andamento do ente
      while( currentAction = m.GameAction.currents.find( action => action.committer == target ) ) currentAction.complete( 'prevent' );

      // Adiciona condição ao arranjo de efeitos que tornam o ente ocupado
      target.readiness.relatedEffects.occupied.unshift( this );

      // Atualiza disponibilidade do ente
      target.readiness.update();

      // Adiciona evento para remoção padrão da condição
      m.events.flowChangeEnd.finish.add( combatPeriod, this.drop, { context: this, once: true } );

      // Retorna condição
      return this;
    }

    /// Encerra efeitos da condição
    condition.finish = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, conditionTarget: target } = eventData,
          conditionIndex = target.readiness.relatedEffects.occupied.indexOf( this );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( eventCategory == 'condition-change' && eventType == 'drop' && target instanceof m.Being );
        m.oAssert( conditionIndex > -1 );
      }

      // Remove condição do arranjo de efeitos que tornam ente ocupado
      target.readiness.relatedEffects.occupied.splice( conditionIndex, 1 );

      // Caso ente ainda esteja ocupado, atualiza sua disponibilidade
      if( target.readiness.status == 'occupied' ) target.readiness.update();

      // Retorna condição
      return this;
    }
  }
}

/// Propriedades do protótipo
ConditionIncapacitated.prototype = Object.create( m.BinaryCondition.prototype, {
  // Construtor
  constructor: { value: ConditionIncapacitated }
} );

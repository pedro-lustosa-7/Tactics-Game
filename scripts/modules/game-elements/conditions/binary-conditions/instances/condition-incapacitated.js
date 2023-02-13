// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ConditionIncapacited = function ( config = {} ) {
  // Iniciação de propriedades
  ConditionIncapacited.init( this );

  // Superconstrutor
  m.BinaryCondition.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ConditionIncapacited.init = function ( condition ) {
    // Chama 'init' ascendente
    m.BinaryCondition.init( condition );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof ConditionIncapacited );

    // Atribuição de propriedades iniciais

    /// Nome
    condition.name = 'condition-incapacited';

    /// Inicia efeitos da condição
    condition.begin = function ( eventData = {} ) {
      // Identificadores
      var { target } = this,
          combatPeriod = m.GameMatch.current.flow.period,
          currentAction;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( combatPeriod instanceof m.CombatPeriod );
        m.oAssert( eventCategory == 'condition-change' );
        m.oAssert( eventType == 'apply' );
      }

      // Impede ações em andamento do ente
      while( currentAction = m.GameAction.currents.find( action => action.committer == target ) ) currentAction.complete( 'prevent' );

      // Torna ente ocupado
      target.readiness.change( 'occupied' );

      // Adiciona condição ao arranjo de efeitos que tornam ente ocupado
      target.readiness.relatedEffects.occupied.unshift( this );

      // Adiciona evento para remoção padrão da condição
      m.events.flowChangeStart.finish.add( combatPeriod, this.drop, { context: this } );

      // Retorna condição
      return this;
    }

    /// Encerra efeitos da condição
    condition.end = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, conditionTarget: target } = eventData,
          combatPeriod = m.GameMatch.current.flow.period,
          conditionIndex = target.readiness.relatedEffects.occupied.indexOf( this );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( eventCategory == 'condition-change' && eventType == 'drop' && conditionTarget instanceof m.Being );
        m.oAssert( combatPeriod instanceof m.CombatPeriod );
        m.oAssert( conditionIndex > -1 );
      }

      // Remove condição do arranjo de efeitos que tornam ente ocupado
      target.readiness.relatedEffects.occupied.splice( conditionIndex, 1 );

      // Atualiza disponibilidade do ente alvo da condição
      target.readiness.update();

      // Remove evento para remoção padrão da condição
      m.events.flowChangeStart.finish.remove( combatPeriod, this.drop, { context: this } );

      // Retorna condição
      return this;
    }
  }
}

/// Propriedades do protótipo
ConditionIncapacited.prototype = Object.create( m.BinaryCondition.prototype, {
  // Construtor
  constructor: { value: ConditionIncapacited }
} );

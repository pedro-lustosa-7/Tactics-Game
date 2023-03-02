// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ConditionEnraged = function ( config = {} ) {
  // Iniciação de propriedades
  ConditionEnraged.init( this );

  // Superconstrutor
  m.GradualCondition.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ConditionEnraged.init = function ( condition ) {
    // Chama 'init' ascendente
    m.GradualCondition.init( condition );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof ConditionEnraged );

    // Atribuição de propriedades iniciais

    /// Nome
    condition.name = 'condition-enraged';

    /// Quantidade máxima de marcadores
    condition.maxMarkers = 5;

    /// Inicia efeitos da condição
    condition.begin = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, conditionTarget: target } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'condition-change' && eventType == 'apply' && target instanceof m.BioticBeing );

      // Retorna condição
      return this;
    }

    /// Encerra efeitos da condição
    condition.finish = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, conditionTarget: target } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'condition-change' && eventType == 'drop' && target instanceof m.BioticBeing );

      // Retorna condição
      return this;
    }

    /// Retorna penalidade de defesa da condição
    condition.getDefensePenalty = function () {
      // Retorna penalidade segundo quantidade atual de marcadores da condição
      for( let i = 5, penalty = -3; penalty; i -= 2, penalty++ )
        if( i <= this.markers ) return penalty;

      // Retorna ausência de penalidade
      return 0;
    }
  }
}

/// Propriedades do protótipo
ConditionEnraged.prototype = Object.create( m.GradualCondition.prototype, {
  // Construtor
  constructor: { value: ConditionEnraged }
} );

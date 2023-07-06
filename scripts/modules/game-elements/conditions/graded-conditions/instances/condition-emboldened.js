// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ConditionEmboldened = function ( config = {} ) {
  // Iniciação de propriedades
  ConditionEmboldened.init( this );

  // Superconstrutor
  m.GradedCondition.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ConditionEmboldened.init = function ( condition ) {
    // Chama 'init' ascendente
    m.GradedCondition.init( condition );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof ConditionEmboldened );

    // Atribuição de propriedades iniciais

    /// Nome
    condition.name = 'condition-emboldened';

    /// Nome do estágio limite para remoção da condição
    condition.maxExpireStageName = 'pre-combat-break-period';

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

    /// Retorna bônus de ataque da condição
    condition.getAttackBonus = function ( markers = this.markers ) {
      // Retorna bônus segundo quantidade atual de marcadores da condição
      for( let i = 5, bonus = 3; bonus; i -= 2, bonus-- )
        if( i <= markers ) return bonus;

      // Retorna ausência de bônus
      return 0;
    }
  }
}

/// Propriedades do protótipo
ConditionEmboldened.prototype = Object.create( m.GradedCondition.prototype, {
  // Construtor
  constructor: { value: ConditionEmboldened }
} );

// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const BattleStep = function ( config = {} ) {
  // Iniciação de propriedades
  BattleStep.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( config.parent instanceof m.BattlePhase );

  // Superconstrutor
  m.FlowStep.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  BattleStep.init = function ( step ) {
    // Chama 'init' ascendente
    m.FlowStep.init( step );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( step instanceof BattleStep );

    // Atribuição de propriedades iniciais

    /// Nome
    step.name = 'battle-step';

    /// Nome de exibição
    step.displayName = m.languages.keywords.getFlow( step.name );

    /// Estágios descendentes
    step.children.push(
      new m.BattleTurn( { parent: step } )
    );

    /// Verifica condições para o fim da etapa
    step.checkEndConditions = function ( eventData = {} ) {
    }
  }
}

/// Propriedades do protótipo
BattleStep.prototype = Object.create( m.FlowStep.prototype, {
  // Construtor
  constructor: { value: BattleStep }
} );

// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const BattleTurn = function ( config ) {
  // Iniciação de propriedades
  BattleTurn.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.BattleStep );

  // Superconstrutor
  m.FlowTurn.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( BattleTurn, {
  // Iniciação de propriedades
  init: {
    value: function ( turn ) {
      // Chama 'init' ascendente
      m.FlowTurn.init( turn );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( turn instanceof BattleTurn );

      // Atribuição de propriedades iniciais

      /// Nome
      turn.name = 'battle-turn';

      /// Estágios descendentes
      turn.children.push(
        new m.BreakPeriod( { name: 'precombat', displayName: 'Período Intersticial do Pré-combate', parent: turn } ),
        new m.CombatPeriod( { parent: turn } ),
        new m.BreakPeriod( { name: 'postcombat', displayName: 'Período Intersticial do Pós-combate', parent: turn } ),
        new m.RedeploymentPeriod( { parent: turn } )
      );

      // Retorna paridades do turno
      turn.getParities = function () {
        // Identificadores
        var paritiesArray = [],
            combatPeriod = this.children.find( period => period instanceof m.CombatPeriod ),
            redeploymentPeriod = this.children.find( period => period instanceof m.RedeploymentPeriod );

        // Captura das paridades do período do combate
        for( let block of combatPeriod.children ) {
          for( let segment of block.children ) {
            paritiesArray.push( segment.children );
          }
        }

        // Captura das paridades do período da mobilização
        paritiesArray.push( redeploymentPeriod.children );

        // Retorna arranjo com as paridades
        return paritiesArray;
      }
    }
  }
} );

/// Propriedades do protótipo
BattleTurn.prototype = Object.create( m.FlowTurn.prototype, {
  // Construtor
  constructor: { value: BattleTurn }
} );

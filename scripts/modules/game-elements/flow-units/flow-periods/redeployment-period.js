// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const RedeploymentPeriod = function ( config ) {
  // Iniciação de propriedades
  RedeploymentPeriod.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.BattleTurn );

  // Superconstrutor
  m.FlowPeriod.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( RedeploymentPeriod, {
  // Iniciação de propriedades
  init: {
    value: function ( period ) {
      // Chama 'init' ascendente
      m.FlowPeriod.init( period );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( period instanceof RedeploymentPeriod );

      // Atribuição de propriedades iniciais

      /// Nome
      period.name = 'redeployment-period';

      /// Nome para renderização
      period.displayName = 'Período da Remobilização';

      /// Estágios descendentes
      period.children.push(
        new m.FlowParity( { parent: period, parity: 'odd' } ),
        new m.FlowParity( { parent: period, parity: 'even' } )
      )

      /// Gera as jogadas do palco
      period.setMoves = function () {
        // Identificadores
        var [ parities, gameFlow ] = [ this.children, m.gameWindow.currentMatch.flow ];

        // Geração e captura das jogadas
        for( let parity of parities ) {
          // Gera jogadas
          let moves = [
            new m.FlowMove( { parent: parity, owner: m.gameWindow.currentMatch.players[ parity.parity ], isPostponable: true } ),
            new m.FlowMove( { parent: parity, owner: m.gameWindow.currentMatch.players[ parity.parity ], isPostponable: true } )
          ];

          // Inseri jogadas em arranjos pertinentes
          for( let movesArray of [ parity.children, gameFlow.moves, gameFlow.moves[ parity.parity ] ] ) movesArray.push( ...moves );
        }

        // Retorna período
        return this;
      }

      /// Remove as jogadas do palco, quando concluído
      period.unsetMoves = function () {
        // Identificadores
        var [ parities, gameFlow ] = [ this.children, m.gameWindow.currentMatch.flow ];

        // Remove jogadas de seus arranjos
        for( let parity of parities ) {
          for( let movesArray of [ parity.children, gameFlow.moves, gameFlow.moves[ parity.parity ] ] )
            while( movesArray.length ) movesArray.shift();
        }

        // Retorna período
        return this;
      }
    }
  }
} );

/// Propriedades do protótipo
RedeploymentPeriod.prototype = Object.create( m.FlowPeriod.prototype, {
  // Construtor
  constructor: { value: RedeploymentPeriod }
} );

// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const RedeploymentPeriod = function ( config = {} ) {
  // Iniciação de propriedades
  RedeploymentPeriod.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( config.parent instanceof m.BattleTurn );

  // Superconstrutor
  m.FlowPeriod.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  RedeploymentPeriod.init = function ( period ) {
    // Chama 'init' ascendente
    m.FlowPeriod.init( period );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( period instanceof RedeploymentPeriod );

    // Atribuição de propriedades iniciais

    /// Nome
    period.name = 'redeployment-period';

    /// Nome de exibição
    period.displayName = m.languages.keywords.getFlow( period.name );

    /// Evento relacionado
    period.flowEvent = 'redeploymentPeriod';

    /// Estágios descendentes
    period.children.push(
      new m.FlowParity( { parent: period, parity: 'odd' } ),
      new m.FlowParity( { parent: period, parity: 'even' } )
    );

    /// Gera as jogadas do palco
    period.setMoves = function () {
      // Identificadores
      var [ parities, gameFlow ] = [ this.children, m.GameMatch.current.flow ];

      // Geração e captura das jogadas
      for( let parity of parities ) {
        // Gera jogadas
        let currentPlayer = m.GameMatch.current.players[ parity.parity ],
            moves = [
              new m.FlowMove( { parent: parity, source: currentPlayer } ),
              new m.FlowMove( { parent: parity, source: currentPlayer } )
            ];

        // Caso jogador atual tenha ao menos 1 ponto de destino, gera 1 jogada adicional
        if( currentPlayer.fatePoints.current.get() ) moves.push( new m.FlowMove( { parent: parity, source: currentPlayer } ) );

        // Inseri jogadas em arranjos pertinentes
        for( let movesArray of [ parity.children, gameFlow.moves, gameFlow.moves[ parity.parity ] ] ) movesArray.push( ...moves );
      }

      // Retorna período
      return this;
    }

    /// Remove as jogadas do palco, quando concluído
    period.unsetMoves = function () {
      // Identificadores
      var [ parities, gameFlow ] = [ this.children, m.GameMatch.current.flow ];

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

/// Propriedades do protótipo
RedeploymentPeriod.prototype = Object.create( m.FlowPeriod.prototype, {
  // Construtor
  constructor: { value: RedeploymentPeriod }
} );

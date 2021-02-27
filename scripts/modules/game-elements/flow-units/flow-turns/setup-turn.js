// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const SetupTurn = function ( config ) {
  // Iniciação de propriedades
  SetupTurn.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( [ m.ArrangementStep, m.DeploymentStep, m.AllocationStep ].some( flowUnit => config.parent instanceof flowUnit ) );

  // Superconstrutor
  m.FlowTurn.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( SetupTurn, {
  // Iniciação de propriedades
  init: {
    value: function ( turn ) {
      // Chama 'init' ascendente
      m.FlowTurn.init( turn );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( turn instanceof SetupTurn );

      // Atribuição de propriedades iniciais

      /// Nome
      turn.name = 'setup-turn';

      /// Indica que turno é um palco do fluxo
      turn.isFlowStaging = true;

      /// Estágios descendentes
      turn.children.push(
        new m.FlowParity( { parent: turn, parity: 'odd' } ),
        new m.FlowParity( { parent: turn, parity: 'even' } )
      )

      /// Retorna paridades do turno
      turn.getParities = function () {
        // Retorna arranjo com as paridades
        return [ this.children ];
      }

      /// Gera as jogadas do palco
      turn.setMoves = function () {
        // Identificadores
        var [ parities, gameFlow ] = [ this.children, m.gameWindow.currentMatch.flow ];

        // Geração e captura das jogadas
        for( let parity of parities ) {
          // Gera jogada
          let move = new m.FlowMove( { parent: parity, owner: m.gameWindow.currentMatch.players[ parity.parity ] } );

          // Inseri jogada em arranjos pertinentes
          for( let movesArray of [ parity.children, gameFlow.moves, gameFlow.moves[ parity.parity ] ] ) movesArray.push( move );
        }

        // Retorna turno
        return this;
      }

      /// Remove as jogadas do palco, quando concluído
      turn.unsetMoves = function () {
        // Identificadores
        var [ parities, gameFlow ] = [ this.children, m.gameWindow.currentMatch.flow ];

        // Remove jogadas de seus arranjos
        for( let parity of parities ) {
          for( let movesArray of [ parity.children, gameFlow.moves, gameFlow.moves[ parity.parity ] ] )
            while( movesArray.length ) movesArray.shift();
        }

        // Retorna turno
        return this;
      }
    }
  }
} );

/// Propriedades do protótipo
SetupTurn.prototype = Object.create( m.FlowTurn.prototype, {
  // Construtor
  constructor: { value: SetupTurn }
} );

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

      // Retorna paridades do turno
      turn.getParities = function () {
        // Retorna arranjo com as paridades
        return [ this.children ];
      }

      // Gera as jogadas de um novo turno
      turn.setMoves = function () {
        // Identificadores
        var [ parities, gameFlow ] = [ this.children, m.gameWindow.currentMatch.flow ];

        // Geração e captura das jogadas
        for( let parity of parities ) {
          let move = new m.FlowMove( { parent: parity, owner: m.gameWindow.currentMatch.players[ parity.parity ], isRequired: true } );

          // Inseri jogada em sua paridade
          parity.children.push( move );

          // Inseri jogada na lista de jogadas do palco
          gameFlow.moves.push( move );

          // Inseri jogada na lista de jogadas de seu jogador
          gameFlow.moves[ parity.parity ].push( move );
        }
      }

      // Remove as jogadas de um turno concluído
      turn.unsetMoves = function () {
        // Identificadores
        var [ parities, gameFlow ] = [ this.children, m.gameWindow.currentMatch.flow ];

        // Remove jogadas de suas relações
        for( let parity of parities ) {
          // Remove jogadas de seu ascendente
          while( parity.children.length ) parity.children.shift();

          // Remove jogadas da lista de jogadas do palco
          while( gameFlow.moves.length ) gameFlow.moves.shift();

          // Remove jogadas da lista de jogadas de seu jogador
          while( gameFlow.moves[ parity.parity ].length ) gameFlow.moves[ parity.parity ].shift();
        }
      }
    }
  }
} );

/// Propriedades do protótipo
SetupTurn.prototype = Object.create( m.FlowTurn.prototype, {
  // Construtor
  constructor: { value: SetupTurn }
} );

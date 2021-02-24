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
        var parities = this.children;

        // Geração das jogadas
        for( let parity of parities ) parity.children.push( new m.FlowMove( { parent: parity, isRequired: true } ) );
      }
    }
  }
} );

/// Propriedades do protótipo
SetupTurn.prototype = Object.create( m.FlowTurn.prototype, {
  // Construtor
  constructor: { value: SetupTurn }
} );

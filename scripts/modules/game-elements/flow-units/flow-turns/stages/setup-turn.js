// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SetupTurn = function ( config = {} ) {
  // Iniciação de propriedades
  SetupTurn.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ m.ArrangementStep, m.DeploymentStep, m.AllocationStep ].some( flowUnit => config.parent instanceof flowUnit ) );

  // Definição de propriedades pré-superconstrutor

  /// Nome
  this.name = config.parent.name.replace( /-.+/g, '' ) + '-' + this.name;

  // Superconstrutor
  m.FlowTurn.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SetupTurn.init = function ( turn ) {
    // Chama 'init' ascendente
    m.FlowTurn.init( turn );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( turn instanceof SetupTurn );

    // Atribuição de propriedades iniciais

    /// Nome
    turn.name = 'setup-turn';

    /// Evento relacionado
    turn.flowEvent = 'setupTurn';

    /// Indica que turno é um palco do fluxo
    turn.isRostrum = true;

    /// Estágios descendentes
    turn.children.push(
      new m.FlowParity( { parent: turn, parity: 'odd' } ),
      new m.FlowParity( { parent: turn, parity: 'even' } )
    );

    /// Retorna paridades do turno
    turn.getParities = function () {
      // Retorna arranjo com as paridades
      return [ this.children ];
    }

    /// Gera as jogadas do palco
    turn.setMoves = function () {
      // Identificadores
      var [ parities, gameFlow ] = [ this.children, m.GameMatch.current.flow ],
          isRequired = this.parent instanceof m.DeploymentStep && this.counter == 1,
          requiredMessage = isRequired ? m.languages.notices.getNoticeBarText( 'must-deploy-commander' ) : '';

      // Gera jogada por paridade, e a adiciona ao palco atual
      for( let parityStage of parities )
        new m.FlowMove( {
          parent: parityStage,
          source: m.GameMatch.current.players[ parityStage.parity ],
          isRequired: isRequired,
          requiredMessage: requiredMessage
        } ).add();

      // Retorna turno
      return this;
    }

    /// Remove as jogadas do palco, quando concluído
    turn.unsetMoves = function () {
      // Identificadores
      var gameFlow = m.GameMatch.current.flow;

      // Remoção das jogadas
      while( gameFlow.moves.length ) gameFlow.moves[0].remove();

      // Retorna turno
      return this;
    }
  }
}

/// Propriedades do protótipo
SetupTurn.prototype = Object.create( m.FlowTurn.prototype, {
  // Construtor
  constructor: { value: SetupTurn }
} );

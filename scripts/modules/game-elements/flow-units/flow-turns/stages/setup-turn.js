// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SetupTurn = function ( config = {} ) {
  // Iniciação de propriedades
  SetupTurn.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ m.ArrangementStep, m.DeploymentStep, m.AllocationStep ].some( flowUnit => config.parent instanceof flowUnit ) );

  // Configurações pré-superconstrutor

  /// Atribuição do nome
  this.name = config.parent.name.replace( /-.+/g, '' ) + '-' + this.name;

  // Superconstrutor
  m.FlowTurn.call( this, config );

  // Eventos

  /// Para geração de ações
  m.events.flowChangeStart.begin.add( this, this.setActions );

  /// Para remoção de ações
  m.events.flowChangeEnd.finish.add( this, this.unsetActions );

  /// Para ajuste aos nomes de jogadas vinculadas a jogadores
  m.events.flowChangeEnd.begin.add( this, m.FlowMove.adjustPlayerMoveNames, { context: m.FlowMove } );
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

    /// Estágios descendentes
    turn.children.push(
      new m.FlowParity( { parent: turn, parity: 'odd' } ),
      new m.FlowParity( { parent: turn, parity: 'even' } )
    );

    /// Gera as jogadas do turno
    turn.setMoves = function ( eventData = {} ) {
      // Identificadores
      var parities = this.children,
          isRequired = this.parent instanceof m.DeploymentStep && this.counter == 1,
          requiredMessage = isRequired ? m.languages.notices.getFlowText( 'must-deploy-commander' ) : '',
          { eventCategory, eventType } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'flow-change' && eventType == 'begin' );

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

    /// Remove as jogadas do turno, quando concluído
    turn.unsetMoves = function ( eventData = {} ) {
      // Identificadores
      var matchFlow = m.GameMatch.current.flow,
          { eventCategory, eventType } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'flow-change' && eventType == 'finish' );

      // Remoção das jogadas
      while( matchFlow.moves.length ) matchFlow.moves[0].remove();

      // Retorna turno
      return this;
    }

    /// Gera as ações do turno, segundo sua etapa
    turn.setActions = function ( eventData = {} ) {
      // Identificadores
      var currentStep = this.getParent( 'step' ),
          { eventCategory, eventType, targetCards } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( currentStep instanceof m.FlowStep );
        m.oAssert( !eventCategory || eventCategory == 'flow-change' && eventType == 'begin' );
        m.oAssert( !targetCards || Array.isArray( targetCards ) );
      }

      // Delega configuração das ações para a etapa atual
      currentStep.setActions( targetCards );

      // Retorna turno
      return this;
    }

    /// Remove as ações do turno, segundo sua etapa
    turn.unsetActions = function ( eventData = {} ) {
      // Identificadores
      var currentStep = this.getParent( 'step' ),
          { eventCategory, eventType, targetCards } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( currentStep instanceof m.FlowStep );
        m.oAssert( !eventCategory || eventCategory == 'flow-change' && eventType == 'finish' );
        m.oAssert( !targetCards || Array.isArray( targetCards ) );
      }

      // Delega configuração das ações para a etapa atual
      currentStep.unsetActions( targetCards );

      // Retorna turno
      return this;
    }

    /// Retorna paridades do turno
    turn.getParities = function () {
      // Retorna arranjo com as paridades
      return [ this.children ];
    }
  }
}

/// Propriedades do protótipo
SetupTurn.prototype = Object.create( m.FlowTurn.prototype, {
  // Construtor
  constructor: { value: SetupTurn }
} );

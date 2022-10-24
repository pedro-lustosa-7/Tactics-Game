// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameAction = function ( config = {} ) {
  // Identificadores
  var { commitment } = this,
      gameFlow = m.GameMatch.current?.flow;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( this.name && typeof this.name == 'string' );
    m.oAssert( config.committer instanceof m.Card );
    m.oAssert( this.targetStages.length );
    m.oAssert( this.targetStages.every( stage => [ m.FlowStep, m.FlowPeriod ].some( constructor => stage.prototype instanceof constructor ) ) );
    m.oAssert(
      commitment.type == 'dedicated' && [ 'full', 'partial' ].includes( commitment.subtype ) || commitment.type == 'free' && !commitment.subtype
    );
    m.oAssert( !this.iterativity || [ 'single', 'iterative' ].includes( this.iterativity ) );
    m.oAssert( [ 'execute', 'validateTarget' ].every( property => typeof this[ property ] == 'function' ) );
  }

  // Atribuição de propriedades

  /// Acionante
  this.committer = config.committer ?? this.committer;

  /// Grau de acionamento
  commitment.degree = ( function () {
    switch( commitment.subtype ) {
      case 'full':
        return 1;
      case 'partial':
        return .5;
      default:
        return 0;
    }
  } )();

  /// Iteratividade
  this.iterativity ||= commitment.type == 'dedicated' || gameFlow?.period instanceof m.CombatPeriod ? 'iterative' : 'single';
}

/// Propriedades do construtor
defineProperties: {
  // Ações atuais
  GameAction.currents = [];

  // Iniciação de propriedades
  GameAction.init = function ( action ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof GameAction );

    // Atribuição de propriedades iniciais

    /// Nome
    action.name = '';

    /// Acionante
    action.committer = null;

    /// Alvo
    action.target = null;

    /// Estágios alvos
    action.targetStages = [];

    /// Execução atual de 'action.execute'
    action.currentExecution = null;

    /// Acionamento
    action.commitment = {};

    /// Iteratividade
    action.iterativity = '';

    /// Custo de fluxo
    action.flowCost = 0;

    /// Identifica nome da superação
    action.superActionName = '';

    /// Aciona ação
    action.commit = function () {
      // Identificadores
      var gameMatch = m.GameMatch.current;

      // Encerra execução da ação
      this.dispose();

      // Para caso ação seja singular
      if( this.iterativity == 'single' ) {
        // Captura índice da ação alvo no arranjo de ações do acionante
        let actionIndex = this.committer.actions.indexOf( this );

        // Caso ação ainda exista no arranjo de ações do acionante, remove-a de lá
        if( actionIndex != -1 ) this.committer.actions.splice( actionIndex, 1 );

        // Inclui construtor da ação no arranjo de ações singulares acionadas de seu acionante
        this.committer.actions.singleCommitments.push( this.constructor );
      }

      // Para caso etapa atual seja a da alocação, atualiza o custo de fluxo já gasto de seu acionante
      if( gameMatch.flow.step instanceof m.AllocationStep ) this.committer.actions.spentFlowCost += this.flowCost;

      // Para caso ação seja dedicada
      if( this.commitment.type == 'dedicated' ) {
        // Captura jogada aberta do controlador do fluxo
        let targetMove = gameMatch.flow.period instanceof m.CombatPeriod ?
              gameMatch.flow.moves.find( move => move.source == this.committer && move.isOpen ) :
              gameMatch.flow.moves.find( move => move.source == ( this.committer.deck?.owner ?? this.committer.summoner.deck.owner ) && move.isOpen );

        // Desenvolve jogada alvo
        targetMove.develop( this );
      }

      // Retorna ação
      return this;
    }

    /// Encerra execução da ação
    action.dispose = function ( eventData = {} ) {
      // Identificadores
      var actionIndex = GameAction.currents.indexOf( this ),
          targetBar = m.GameScreen.current.children.find( child => child.name == this.name + '-removable-bar' );

      // Remove barra de alvo, caso exista
      targetBar?.remove();

      // Remove ação do arranjo de ações atuais, se existente
      if( actionIndex != -1 ) GameAction.currents.splice( actionIndex, 1 );

      // Indica que execução atual da ação foi encerrada, e nulifica seu alvo
      this.currentExecution = this.target = null;

      // Retorna ação
      return this;
    }

    /// Cancela execução da ação
    action.cancel = function () {
      // Não executa função caso ação não esteja sendo executada
      if( !this.currentExecution ) return false;

      // Identificadores
      var eventTargets = [].concat( this.committer ?? [], this.target ?? [] );

      // Sinaliza início do cancelamento da ação
      for( let eventTarget of eventTargets ) m.events.actionChangeStart.cancel.emit( eventTarget, { action: this } );

      // Encerra execução da ação
      this.dispose();

      // Sinaliza fim do cancelamento da ação
      for( let eventTarget of eventTargets ) m.events.actionChangeEnd.cancel.emit( eventTarget, { action: this } );

      // Retorna ação
      return this;
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de acionamento
    commitment.type = '';

    /// Subtipo de acionamento
    commitment.subtype = '';

    /// Grau de acionamento
    commitment.degree = 0;
  }

  // Seleciona alvo para a ação atual mais anterior
  GameAction.selectTarget = function ( eventData ) {
    // Identificadores
    var { currentTarget } = eventData;

    // Não executa função caso não haja ações atuais
    if( !GameAction.currents.length ) return;

    // Valida alvo da ação atual mais anterior, e captura resultado
    let validationResult = GameAction.currents[ 0 ].validateTarget( currentTarget );

    // Caso resultado da validação não seja nulo, emite som de desfecho da validação
    if( validationResult !== null )
      validationResult ? m.assets.audios.soundEffects[ 'click-next' ].play() : m.assets.audios.soundEffects[ 'click-deny' ].play();
  }
}

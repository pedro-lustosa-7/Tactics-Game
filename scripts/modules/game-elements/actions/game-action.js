// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameAction = function ( config = {} ) {
  // Identificadores
  var { commitment } = this;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( this.name );
    m.oAssert( config.trigger instanceof m.Card );
    m.oAssert( this.targetStages.length );
    m.oAssert( this.targetStages.every( stage => [ m.FlowStep, m.FlowPeriod ].some( constructor => stage.prototype instanceof constructor ) ) );
    m.oAssert(
      commitment.type == 'proactive' && [ 'full', 'partial', 'free' ].includes( commitment.subtype ) || commitment.type == 'reactive' && !commitment.subtype
    );
    m.oAssert( !this.iterativity || [ 'single', 'iterative' ].includes( this.iterativity ) );
  }

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Acionante
  this.trigger = config.trigger ?? this.trigger;

  /// Grau de cometimento
  commitment.degree = ( function () {
    switch( commitment.subtype ) {
      case 'full':
        return 1;
      case 'partial':
        return .5;
      case 'free':
        return .01;
      default:
        return 0;
    }
  } )();

  /// Iteratividade
  this.iterativity ||= commitment.subtype == 'free' ? 'single' : 'iterative';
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
    action.trigger = null;

    /// Alvo
    action.target = null;

    /// Estágios alvos
    action.targetStages = [];

    /// Execução atual da ação
    action.currentExecution = null;

    /// Cometimento
    action.commitment = {};

    /// Iteratividade
    action.iterativity = '';

    /// Custo de fluxo
    action.flowCost = 0;

    /// Identifica nome da superação
    action.superActionName = '';

    /// Comete ação
    action.commit = function () {
      // Encerra execução da ação
      this.dispose();

      // Para caso ação seja singular
      if( this.iterativity == 'single' ) {
        // Captura índice da ação alvo no arranjo de ações do acionante
        let actionIndex = this.trigger.actions.indexOf( this );

        // Caso ação ainda exista no arranjo de ações do acionante, remove-a de lá
        if( actionIndex != -1 ) this.trigger.actions.splice( actionIndex, 1 );

        // Inclui construtor da ação no arranjo de ações singulares cometidas de seu acionante
        this.trigger.actions.singleCommitments.push( this.constructor );
      }

      // Para caso etapa atual seja a da alocação, atualiza o custo de fluxo já gasto de seu acionante
      if( m.GameMatch.current.flow.step instanceof m.AllocationStep ) this.trigger.actions.spentFlowCost += this.flowCost;

      // Desenvolve jogada da ação, quando aplicável
      this.developMove();

      // Retorna ação
      return this;
    }

    /// Desenvolve jogada relativa à ação, quando aplicável
    action.developMove = function () {
      // Apenas executa função caso jogada seja uma proativa
      if( this.commitment.type != 'proactive' ) return false;

      // Identificadores
      var gameMatch = m.GameMatch.current,
          { commitment } = this,
          targetMove = gameMatch.flow.period instanceof m.CombatPeriod ?
            gameMatch.flow.moves.find( move => move.source == this.trigger && move.isOpen ) :
            gameMatch.flow.moves.find( move => move.source == ( this.trigger.deck?.owner ?? this.trigger.summoner.deck.owner ) && move.isOpen );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( targetMove instanceof m.FlowMove );

      // Desenvolve jogada
      targetMove.development += Math.min( targetMove.development + commitment.degree, 1 );

      // Caso desenvolvimento da jogada seja [igual a/maior que] 1, indica que ela está fechada
      if( targetMove.development >= 1 ) targetMove.isOpen = false;

      // Caso não haja mais jogadas abertas do jogador da paridade alvo, avança fluxo
      if( gameMatch.flow.moves[ gameMatch.flow.parity.parity ].every( move => !move.isOpen ) ) gameMatch.flow.progress();

      // Retorna jogada desenvolvida
      return targetMove;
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
      var eventTargets = [ this ].concat( this.trigger ?? [], this.target ?? [] );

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

    /// Tipo de cometimento
    commitment.type = '';

    /// Subtipo de cometimento
    commitment.subtype = '';

    /// Grau de cometimento
    commitment.degree = 0;
  }

  // Seleciona alvo para a ação atual mais anterior
  GameAction.selectTarget = function ( eventData ) {
    // Identificadores
    var { currentTarget } = eventData;

    // Não executa função caso não haja ações atuais
    if( !GameAction.currents.length ) return;

    // Valida alvo da ação atual mais posterior, e captura resultado
    let validationResult = GameAction.currents[ 0 ].validateTarget( currentTarget );

    // Caso resultado da validação não seja nulo, emite som de desfecho da validação
    if( validationResult !== null )
      validationResult ? m.assets.audios.soundEffects[ 'click-next' ].play() : m.assets.audios.soundEffects[ 'click-deny' ].play();
  }
}

/// Propriedades do protótipo
GameAction.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: GameAction }
} );

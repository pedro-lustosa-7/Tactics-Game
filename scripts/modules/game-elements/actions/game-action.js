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
    m.oAssert( this.name && typeof this.name == 'string' && this.name.startsWith( 'action-' ) );
    m.oAssert( config.committer instanceof m.Card );
    m.oAssert( this.targetStages.length );
    m.oAssert( this.targetStages.every( stage => [ m.FlowStep, m.FlowPeriod ].some( constructor => stage.prototype instanceof constructor ) ) );
    m.oAssert(
      commitment.type == 'dedicated' && [ 'full', 'partial' ].includes( commitment.subtype ) || commitment.type == 'free' && !commitment.subtype
    );
    m.oAssert( !this.iterativity || [ 'single', 'iterative' ].includes( this.iterativity ) );
    m.oAssert( typeof this.execute == 'function' );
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
  // Ações em andamento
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
      var gameMatch = m.GameMatch.current,
          isToProgress = this.flowCost && gameMatch.flow.period instanceof m.CombatPeriod,
          eventTargets = [].concat( this.committer ?? [], this.target ?? [] );

      // Para caso ação deva progredir pelo fluxo da partida
      if( isToProgress ) {
        // Remove barra sobre a ação, caso exista
        m.GameScreen.current.children.find( child => child.name == this.name + '-removable-bar' )?.remove();

        // Altera disponibilidade do acionante para ocupado
        this.committer.readiness.change( 'occupied' );

        // Adiciona evento para progredir ação
        m.events.flowChangeEnd.parity.add( gameMatch, this.progress, { context: this } );
      }

      // Para caso ação deva ser concluída imediatamente
      else {
        // Sinaliza início da conclusão da ação
        for( let eventTarget of eventTargets ) m.events.actionChangeStart.finish.emit( eventTarget, { action: this } );

        // Encerra execução da ação
        this.dispose();
      }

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

      // Caso ação deva ser concluída imediatamente, sinaliza fim de sua conclusão
      if( !isToProgress )
        for( let eventTarget of eventTargets ) m.events.actionChangeEnd.finish.emit( eventTarget, { action: this } );

      // Para caso ação seja dedicada
      if( this.commitment.type == 'dedicated' ) {
        // Captura jogada aberta do controlador do fluxo
        let targetMove = gameMatch.flow.period instanceof m.CombatPeriod ?
              gameMatch.flow.moves.find( move => move.source == this.committer && move.isOpen ) :
              gameMatch.flow.moves.find( move => move.source == ( this.committer.deck ?? this.committer.summoner.deck ).owner && move.isOpen );

        // Desenvolve jogada alvo
        targetMove.develop( this );
      }

      // Retorna ação
      return this;
    }

    // Progride execução da ação
    action.progress = function ( eventData = {} ) {
      // Apenas executa função ao início do estágio alvo
      if( eventData.method != 'start' ) return false;

      // Apenas executa função ao início da mesma paridade do acionante
      if( ( this.committer.deck ?? this.committer.summoner.deck ).owner.parity != eventData.stage.parity ) return false;

      // Identificadores
      var { committer } = this,
          gameFlow = m.GameMatch.current.flow;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( GameAction.currents.includes( this ) );
        m.oAssert( this.currentExecution );
        m.oAssert( committer.readiness.status == 'occupied' );
        m.oAssert( gameFlow.period instanceof m.CombatPeriod );
        m.oAssert( eventData.stage instanceof m.FlowParity );
      }

      // Incrementa em 1 custo de fluxo já gasto do acionante com ação alvo
      committer.actions.spentFlowCost++;

      // Caso custo de fluxo já gasto do acionante com ação alvo seja menor que o da ação, encerra função
      if( committer.actions.spentFlowCost < this.flowCost ) return;

      // Zera custo de fluxo gasto do acionante com ação alvo
      committer.actions.spentFlowCost = 0;

      // Continua execução da ação, e realiza novos processos caso ela seja então concluída
      if( this.currentExecution.next().done ) {
        // Identificadores
        let eventTargets = [].concat( this.committer ?? [], this.target ?? [] );

        // Sinaliza início da conclusão da ação
        for( let eventTarget of eventTargets ) m.events.actionChangeStart.finish.emit( eventTarget, { action: this } );

        // Encerra execução da ação
        this.dispose();

        // Sinaliza fim da conclusão da ação
        for( let eventTarget of eventTargets ) m.events.actionChangeEnd.finish.emit( eventTarget, { action: this } );

        // Altera disponibilidade do acionante, em função de se ele ainda tem jogadas abertas
        committer.readiness.change( gameFlow.moves.some( move => move.source == committer && move.isOpen ) ? 'prepared' : 'exhausted' );
      }
    }

    // Aborta execução da ação
    action.abort = function () {
      // Não executa função caso ação não esteja sendo executada
      if( !this.currentExecution ) return false;

      // Identificadores
      var gameFlow = m.GameMatch.current.flow,
          { committer } = this,
          eventTargets = [].concat( committer ?? [], this.target ?? [] );

      // Sinaliza início do abortamento da ação
      for( let eventTarget of eventTargets ) m.events.actionChangeStart.abort.emit( eventTarget, { action: this } );

      // Zera custo de fluxo gasto do acionante com ação alvo
      committer.actions.spentFlowCost = 0;

      // Encerra execução da ação
      this.dispose();

      // Sinaliza fim do abortamento da ação
      for( let eventTarget of eventTargets ) m.events.actionChangeEnd.abort.emit( eventTarget, { action: this } );

      // Altera disponibilidade do acionante, em função de se ele ainda tem jogadas abertas
      committer.readiness.change( gameFlow.moves.some( move => move.source == committer && move.isOpen ) ? 'prepared' : 'exhausted' );

      // Retorna ação
      return this;
    }

    /// Encerra execução da ação
    action.dispose = function ( eventData = {} ) {
      // Identificadores
      var actionIndex = GameAction.currents.indexOf( this ),
          actionBar = m.GameScreen.current.children.find( child => child.name == this.name + '-removable-bar' );

      // Remove barra sobre a ação, quando existir
      actionBar?.remove();

      // Remove ação do arranjo de ações atuais, se existente
      if( actionIndex != -1 ) GameAction.currents.splice( actionIndex, 1 );

      // Indica que execução atual da ação foi encerrada, e nulifica seu alvo
      this.currentExecution = this.target = null;

      // Remove evento para progredir ação, quando existir
      m.events.flowChangeEnd.parity.remove( m.GameMatch.current, this.progress, { context: this } );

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

  // Seleciona alvo para a ação em andamento mais anterior
  GameAction.selectTarget = function ( eventData ) {
    // Identificadores
    var { currentTarget } = eventData;

    // Não executa função caso não haja uma barra sobre ações sendo exibida
    if( !m.GameScreen.current.children.some( child => child.name?.startsWith( 'action-' ) && child.name.endsWith( '-removable-bar' ) ) ) return;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( GameAction.currents.length );

    // Se tecla 'Ctrl' não estiver pressionada, filtra casas
    if( !m.app.keysPressed.ctrl && currentTarget instanceof m.CardSlot ) return;

    // Se tecla 'Ctrl' estiver pressionada, filtra cartas
    if( m.app.keysPressed.ctrl && currentTarget instanceof m.Card ) return;

    // Valida alvo da ação em andamento mais anterior, e captura resultado
    let validationResult = GameAction.currents[ 0 ].validateTarget( currentTarget );

    // Caso resultado da validação não seja nulo, emite som de desfecho da validação
    if( validationResult !== null )
      validationResult ? m.assets.audios.soundEffects[ 'click-next' ].play() : m.assets.audios.soundEffects[ 'click-deny' ].play();
  }

  // Valida se alvo está dentro do alcance passado, e retorna alcance efetivo
  GameAction.validateRange = function ( sourceSlot, targetSlot, maxRange ) {
    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( [ sourceSlot, targetSlot ].every(
        slot => slot instanceof m.CardSlot && [ m.Field, m.Table ].some( constructor => slot.environment instanceof constructor )
      ) );
      m.oAssert( [ /^M[0-8]$/, /^R[0-5]$/, /^G[0-2]$/ ].some( regex => regex.test( maxRange ) ) );
    }

    // Para origens que não sejam uma casa do campo, invalida alcance
    if( !( sourceSlot instanceof m.FieldSlot ) ) return false;

    // Para um alcance do escopo próximo, valida-o em função de se casa de origem e de destino são as mesmas
    if( maxRange.startsWith( 'M' ) ) return sourceSlot == targetSlot ? maxRange : false;

    // Para um alcance do escopo global
    if( maxRange.startsWith( 'G' ) ) {
      // Para 'G0', sempre retorna que alcance é inválido
      if( maxRange.endsWith( '0' ) ) return false;

      // Para 'G1', retorna que alcance é válido se a casa de destino estiver no campo
      if( maxRange.endsWith( '1' ) ) return targetSlot instanceof m.FieldSlot ? maxRange : false;

      // Para 'G2', retorna alcance efetivo em função de ambiente da casa de destino
      if( maxRange.endsWith( '2' ) ) return targetSlot instanceof m.FieldSlot ? 'G1' : 'G2';
    }

    // Para alcances de escopo distante
    rangedScope: {
      // Para destinos que não sejam uma casa do campo, invalida alcance
      if( !( targetSlot instanceof m.FieldSlot ) ) return false;

      // Identificadores
      let field = sourceSlot.environment,
          fieldSlots = [ ...field.grids.odd.slots, ...field.divider.slots, ...field.grids.even.slots ],
          fieldRows = fieldSlots.oChunk( value => value.name.endsWith( '1' ) ),
          sourceRowIndex = fieldRows.findIndex( row => row.includes( sourceSlot ) ),
          targetRowIndex = fieldRows.findIndex( row => row.includes( targetSlot ) ),
          sourceColumnIndex = fieldRows[ sourceRowIndex ].findIndex( slot => slot == sourceSlot ),
          targetColumnIndex = fieldRows[ targetRowIndex ].findIndex( slot => slot == targetSlot ),
          maxExtension = Number( maxRange.slice( maxRange.search( /\d/ ) ) ),
          effectiveExtension = 0;

      // Acrescenta à extensão efetiva do alcance a quantidade de casas que separam verticalmente a origem do destino
      effectiveExtension += Math.abs( sourceRowIndex - targetRowIndex );

      // Acrescenta à extensão efetiva do alcance a quantidade de casas que separam horizontalmente a origem do destino
      effectiveExtension += Math.abs( sourceColumnIndex - targetColumnIndex );

      // Caso extensão efetiva seja maior que o alcance máximo, invalida-o
      if( effectiveExtension > maxExtension ) return false;

      // Retorna alcance efetivo
      return 'R' + effectiveExtension;
    }
  }

  // Valida se custo de fluxo alvo pode ser pago
  GameAction.validateFlowCost = function ( committer, flowCost ) {
    // Identificadores
    var gameFlow = m.GameMatch.current.flow;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( committer instanceof m.Being );
      m.oAssert( flowCost >= 0 && Number.isInteger( flowCost ) );
    }

    // Validação do custo de fluxo para a etapa da alocação
    if( gameFlow.step instanceof m.AllocationStep && committer.actions.spentFlowCost + flowCost > 5 )
      return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'allocation-step-invalid-flow-cost' ) );

    // Validação do custo de fluxo para a etapa da batalha
    if( gameFlow.block?.name == 'block-1' && Number( gameFlow.segment.name.slice( gameFlow.segment.name.search( /\d/ ) ) ) - flowCost <= 0 )
      return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'combat-period-invalid-flow-cost' ) );

    // Indica que custo de fluxo é válido
    return true;
  }
}

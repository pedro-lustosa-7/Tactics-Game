// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const sockets = {};

/// Propriedades iniciais
defineProperties: {
  // Socket para conexão com o jogo
  sockets.current = null;

  // Cria e configura socket de conexão do usuário com o jogo
  sockets.create = function () {
    // Criação do socket
    this.current = io( '/game' );

    // Evento para emitir mensagens de notificação acionadas pelo servidor
    this.current.addEventListener( 'notify-user', ( messageName, messageConfig = {}, classNames = [] ) =>
      m.noticeBar.show( m.languages.notices.getInvalidationText( messageName, messageConfig ), ...classNames )
    );

    // Evento para se gerar uma partida após o encontro de um oponente adequado
    this.current.addEventListener( 'match-created', sockets.createMatch );

    // Evento para se acionar uma ação propagada
    this.current.addEventListener( 'execute-action', sockets.executeAction );

    // Evento para se controlar o fluxo de uma partida
    this.current.addEventListener( 'control-flow-progress', sockets.controlFlowProgress );

    // Evento para desbloquear o fluxo de uma partida, após sincronização de todos seus participantes
    this.current.addEventListener( 'resume-flow', sockets.resumeFlow );

    // Evento para progressão de um ataque livre
    this.current.addEventListener( 'progress-free-attack', sockets.progressFreeAttack );
  }

  // Vincula ao socket do servidor dados diversos
  sockets.setData = async function ( dataObject = {} ) {
    await this.current.emitWithAck( 'set-data', dataObject );
  }

  // Entra na criação de partidas
  sockets.enterMatchmaking = function () {
    // Indica que jogador alvo aguarda criação de uma partida
    this.current.emit( 'enter-matchmaking' );
  }

  // Gera uma nova partida
  sockets.createMatch = function ( matchName, usersData ) {
    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( matchName && typeof matchName == 'string' );
      m.oAssert( Array.isArray( usersData ) && usersData.length == 2 );
      m.oAssert( usersData.every( userData => userData.constructor == Object ) );
    }

    // Identificadores
    var matchUsers = usersData.map( userData => userData.name == m.GameUser.current.name ? m.GameUser.current : new m.GameUser( { userData: userData } ) );

    // Navega para a tela de partidas
    return m.GameScreen.change( new m.MatchScreen( {
      matchName: matchName,
      matchUsers: matchUsers,
      matchDecks: [ matchUsers[ 0 ].decks[ 0 ], matchUsers[ 1 ].decks[ 0 ] ]
    } ) );
  }

  // Propaga uma ação para o oponente de uma partida
  sockets.propagateAction = function ( eventData = {} ) {
    // Não executa função caso ação já seja uma propagada
    if( eventData.eventTarget.isPropagated ) return;

    // Identificadores pré-validação
    var { eventCategory, eventType, eventTarget: action, actionCommitter, actionTarget } = eventData;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( eventCategory == 'action-change' && eventType == 'commit' );
      m.oAssert( action instanceof m.GameAction );
    }

    // Identificadores pós-validação
    var gameMatch = m.GameMatch.current,
        actionObject = action.toObject(),
        flowChain = gameMatch.flow.toChain();

    // Emite evento para propagação da ação
    this.current.emit( 'propagate-action', { matchName: gameMatch.name, flowChain: flowChain, actionObject: actionObject } );
  }

  // Executa uma ação propagada
  sockets.executeAction = function ( config = {} ) {
    // Apenas executa função caso ainda exista uma partida
    if( !m.GameMatch.current ) return;

    // Identificadores pré-validação
    var { flowChain, actionObject } = config,
        { constructorName, committer: committerId, target: targetId = '' } = actionObject;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( actionObject.constructor == Object );
      m.oAssert( [ constructorName, committerId ].every( value => value && typeof value == 'string' ) );
    }

    // Identificadores pós-validação
    var { executionQueue } = m.GameAction,
        actionConstructor = m.data.actions.find( action => action.name == constructorName ),
        actionParameters = {},
        lastQueuedAction = m.GameAction.progressQueue.oCycle( -1 ) ?? null,
        topmostAction = m.GameAction.currents[ 0 ],
        delayExecution = () => setTimeout( sockets.executeAction.bind( sockets, config ), 0 );

    // Caso ainda não esteja lá, adiciona objeto da ação ao arranjo de ações a serem executadas
    if( executionQueue.indexOf( actionObject ) == -1 ) executionQueue.push( actionObject );

    // Caso ainda haja ações de início do estágio sendo executadas, reprograma execução desta função para depois do fim da execução da última ação lá
    if( lastQueuedAction ) return m.events.actionChangeEnd.postExecution.add( lastQueuedAction, delayExecution, { once: true } );

    // Caso já haja uma ação propagada sendo acionada, programa execução da ação passada para depois da atual
    if( topmostAction?.isPropagated && !topmostAction.isCommitted ) return m.events.actionChangeEnd.commit.add( topmostAction, delayExecution, { once: true } );

    // Captura acionante da ação
    actionParameters.committer = m.data.getFromMatchId( committerId );

    // Se existente, captura alvo da ação
    if( targetId ) actionParameters.target = m.data.getFromMatchId( targetId );

    // Indica que ação é uma propagada
    actionParameters.isPropagated = true;

    // Gera ação
    let action = new actionConstructor( actionParameters );

    // Quando aplicável, ajusta ação segundo operações que variam por ação
    action.prepareExecution?.( actionObject );

    // Adiciona evento para realizar ajustes à ação após o fim de seu acionamento
    m.events.actionChangeEnd.commit.add( action, adjustExecutionEnd, { context: sockets, once: true } );

    // Aciona ação
    return ( action.currentExecution = action.execute() ).next();

    // Funções

    /// Ajustes para o fim do acionamento da ação propagada
    function adjustExecutionEnd() {
      // Caso objeto da ação esteja no arranjo de ações a serem executadas, retira-o de lá
      if( executionQueue.indexOf( actionObject ) != -1 ) executionQueue.splice( executionQueue.indexOf( actionObject ), 1 );
    }
  }

  // Controla o fluxo de uma partida
  sockets.controlFlowProgress = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return false;

    // Identificadores pré-validação
    var { flowChain, method } = config;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( flowChain && typeof flowChain == 'string' );
      m.oAssert( [ 'progress', 'suspend' ].includes( method ) );
    }

    // Desconsidera comandos de cadeias de fluxo desatualizadas
    if( m.GameMatch.current.flow.toChain() != flowChain ) return false;

    // Identificadores pós-validação
    var intermissionBar = m.GameScreen.current.children.find( child => child.name == 'intermission-static-bar' );

    // Remove barra de intermissão, quando existente
    intermissionBar?.remove();

    // Tenta controlar o fluxo da partida, e em caso de fracasso torna a executar esta função após certo tempo
    if( !m.GameMatch.current.flow[ method ]() )
      setTimeout( sockets.controlFlowProgress.bind( sockets, config ), 500 );
  }

  // Desbloqueia o fluxo da partida atual
  sockets.resumeFlow = function () {
    // Identificadores
    var matchFlow = m.GameMatch.current.flow,
        synchronizingBar = m.GameScreen.current.children.find( child => child.name == 'synchronizing-flow-static-bar' );

    // Remove barra de sincronização do fluxo, quando existente
    synchronizingBar?.remove();

    // Avança fluxo da partida
    matchFlow.advance();
  }

  /// Progride um ataque livre
  sockets.progressFreeAttack = function ( config = {} ) {
    // Identificadores
    var { argumentsArray } = config;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( m.ActionAttack.freeAttackExecution );
      m.oAssert( Array.isArray( argumentsArray ) );
    }

    // Progride ataque livre em andamento
    m.ActionAttack.freeAttackExecution.next( ...argumentsArray );
  }
}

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

    // Evento para encerrar atividades em caso de desligamento do servidor
    this.current.addEventListener( 'shut-down', sockets.shutDown );

    // Evento para exibir mensagens de notificação acionadas pelo servidor
    this.current.addEventListener( 'notify-user', sockets.notifyUser );

    // Evento para se gerar uma partida após o encontro de um oponente adequado
    this.current.addEventListener( 'match-created', sockets.createMatch );

    // Evento para concluir uma partida, por força da desistência de um jogador
    this.current.addEventListener( 'concede-match', sockets.concedeMatch );

    // Evento para abortar uma partida, por força da desconexão de um jogador
    this.current.addEventListener( 'abort-match', sockets.abortMatch );

    // Evento para se acionar uma ação propagada
    this.current.addEventListener( 'execute-action', sockets.executeAction );

    // Evento para a progressão de uma ação
    this.current.addEventListener( 'progress-action', sockets.progressAction );

    // Evento para o cancelamento de uma ação
    this.current.addEventListener( 'cancel-action', sockets.cancelAction );

    // Evento para se controlar o fluxo de uma partida
    this.current.addEventListener( 'control-flow-progress', sockets.controlFlowProgress );

    // Evento para avançar o fluxo de uma partida, após sincronização de todos seus participantes
    this.current.addEventListener( 'progress-flow', sockets.progressFlow );

    // Evento para a progressão de uma parada de ataque livre
    this.current.addEventListener( 'progress-free-attack-break', sockets.progressFreeAttackBreak );

    // Evento para a progressão das etapas principais de uma parada de combate
    this.current.addEventListener( 'progress-combat-break-body', sockets.progressCombatBreakBody );

    // Evento para a progressão da delonga de uma parada de combate
    this.current.addEventListener( 'progress-combat-break-overtime', sockets.progressCombatBreakOvertime );

    // Evento para o cancelamento de uma parada de combate
    this.current.addEventListener( 'cancel-combat-break', sockets.cancelCombatBreak );

    // Evento para a progressão de uma parada de destino
    this.current.addEventListener( 'progress-fate-break', sockets.progressFateBreak );
  }

  // Encerra atividades em caso de desligamento do servidor
  sockets.shutDown = function ( shutDownReason = 'error' ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( [ 'manual', 'error' ].includes( shutDownReason ) );

    // Notifica a usuário sobre encerramento das atividades, e recarrega a tela após seu consentimento
    new m.AlertModal( {
      text: m.languages.notices.getMiscText( `server-shut-down-${ shutDownReason }` ),
      action: () => location.reload()
    } ).replace();
  }

  // Exibe mensagens de notificação acionadas pelo servidor
  sockets.notifyUser = function ( messageName, messageConfig = {}, classNames = [] ) {
    // Exibição da mensagem
    return m.noticeBar.show( m.languages.notices.getInvalidationText( messageName, messageConfig ), ...classNames );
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

  // Conclui uma partida, por força da desistência de um jogador
  sockets.concedeMatch = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores pré-validação
    var { data = {} } = config,
        { playerParity } = data;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( [ 'odd', 'even' ].includes( playerParity ) );

    // Identificadores pós-validação
    var loser = m.GameMatch.current.players[ playerParity ],
        winner = m.GameMatch.current.players[ playerParity == 'odd' ? 'even' : 'odd' ],
        modalText = 'win-by-concession-' + ( m.GamePlayer.current ? 'player' : 'other' );

    // Indica que jogador que desistiu da partida deve perder
    loser.isToWin = false;

    // Indica que jogador que permaneceu na partida deve ganhar
    winner.isToWin = true;

    // Indica que partida foi concluída
    m.GameMatch.current.stats.isFinished = true;

    // Notifica usuário sobre conclusão da partida por desistência de um jogador
    return new m.AlertModal( {
      text: m.languages.notices.getModalText( modalText, { winner: winner, loser: loser } ),
      action: () => m.GameScreen.change( new m.OpeningScreen() )
    } ).replace();
  }

  // Aborta uma partida, por força da desconexão de um jogador
  sockets.abortMatch = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores pré-validação
    var { data = {} } = config,
        { playerParity } = data;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( [ 'odd', 'even' ].includes( playerParity ) );

    // Identificadores pós-validação
    var aborter = m.GameMatch.current.players[ playerParity ],
        modalText = 'abort-match-by-disconnect-' + ( m.GamePlayer.current ? 'player' : 'other' );

    // Caso usuário seja o jogador restante, atualiza no servidor dados da partida
    if( m.GamePlayer.current ) m.GameMatch.current.updateServer();

    // Notifica usuário sobre encerramento da partida por desconexão de um jogador
    return new m.AlertModal( {
      text: m.languages.notices.getModalText( modalText, { aborter: aborter } ),
      action: () => m.GameScreen.change( new m.OpeningScreen() )
    } ).replace();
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
    // Não executa função caso não exista mais uma partida ativa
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
        delayExecution = () => setTimeout( sockets.executeAction.bind( sockets, config ), 15 );

    // Caso ainda não esteja lá, adiciona objeto da ação ao arranjo de ações a serem executadas
    if( executionQueue.indexOf( actionObject ) == -1 ) executionQueue.push( actionObject );

    // Caso ainda haja ações de início do estágio sendo executadas, reprograma execução desta função para depois do fim da execução da última ação lá
    if( lastQueuedAction ) return m.events.actionChangeEnd.postExecution.add( lastQueuedAction, delayExecution, { once: true } );

    // Caso já haja uma ação propagada sendo acionada, reprograma execução desta função para depois do acionamento desta ação
    if( topmostAction?.isPropagated && !topmostAction.isCommitted ) return m.events.actionChangeEnd.commit.add( topmostAction, delayExecution, { once: true } );

    // Caso partida esteja em uma parada, reprograma execução desta função para depois da resolução da parada
    if( m.GameMatch.getActiveBreaks().length ) return m.events.breakEnd.any.add( m.GameMatch.current, delayExecution, { once: true } );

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

    // Adiciona evento para realizar ajustes à ação após o fim de seu acionamento ou cancelamento
    for( let eventName of [ 'commit', 'cancel' ] ) m.events.actionChangeEnd[ eventName ].add( action, adjustExecutionEnd, { context: sockets, once: true } );

    // Aciona ação
    return ( action.currentExecution = action.execute() ).next();

    // Funções

    /// Ajustes para o fim do acionamento da ação propagada
    function adjustExecutionEnd() {
      // Caso objeto da ação esteja no arranjo de ações a serem executadas, retira-o de lá
      if( executionQueue.indexOf( actionObject ) != -1 ) executionQueue.splice( executionQueue.indexOf( actionObject ), 1 );
    }
  }

  // Progride uma ação
  sockets.progressAction = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores pré-validação
    var { data = {} } = config,
        { actionName, actionCommitterId, actionIndex, value, isMatchId = false } = data;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( [ actionName, actionCommitterId ].every( value => value && typeof value == 'string' ) );
      m.oAssert( Number.isInteger( actionIndex ) && actionIndex >= 0 );
      m.oAssert( !isMatchId || value && typeof value == 'string' );
    }

    // Identificadores pós-validação
    var action = m.GameAction.currents[ actionIndex ];

    // Caso ação capturada não seja a esperada, executa esta função novamente após certo tempo
    if( action?.name != actionName || action?.committer != m.Card.getFromMatchId( actionCommitterId ) )
      return setTimeout( sockets.progressAction.bind( sockets, config ), 500 );

    // Caso valor a ser passado para a progressão da ação seja um Id da partida, converte-o para seu respectivo componente
    if( isMatchId ) value = m.data.getFromMatchId( value );

    // Progride ação
    action.currentExecution.next( value );
  }

  // Cancela uma ação
  sockets.cancelAction = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores pré-validação
    var { data = {} } = config,
        { playerParity, actionName, actionCommitterId, actionIndex } = data;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( [ 'odd', 'even' ].includes( playerParity ) );
      m.oAssert( [ actionName, actionCommitterId ].every( value => value && typeof value == 'string' ) );
      m.oAssert( Number.isInteger( actionIndex ) && actionIndex >= 0 );
    }

    // Identificadores pós-validação
    var action = m.GameAction.currents[ actionIndex ];

    // Caso ação capturada não seja a esperada, executa esta função novamente após certo tempo
    if( action?.name != actionName || action?.committer != m.Card.getFromMatchId( actionCommitterId ) )
      return setTimeout( sockets.cancelAction.bind( sockets, config ), 500 );

    // Notifica usuário sobre cancelamento da ação
    m.noticeBar.show( m.languages.notices.getChoiceText( 'canceling-action', {
      playerParity: playerParity,
      action: action
    } ) );

    // Cancela ação
    action.cancel();
  }

  // Controla o fluxo de uma partida
  sockets.controlFlowProgress = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores pré-validação
    var { data = {} } = config,
        { flowChain, method } = data;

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

  // Avança o fluxo de uma partida, após sincronização de todos seus participantes
  sockets.progressFlow = function () {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores
    var synchronizingBar = m.GameScreen.current.children.find( child => child.name == 'synchronizing-flow-static-bar' );

    // Remove barra de sincronização do fluxo, quando existente
    synchronizingBar?.remove();

    // Avança fluxo da partida
    m.GameMatch.current.flow.advance();
  }

  // Progride uma parada de ataque livre
  sockets.progressFreeAttackBreak = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores
    var { data = {} } = config,
        { freeAttackName, value } = data;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( freeAttackName && typeof freeAttackName == 'string' );

    // Caso não haja uma parada de ataque livre com o mesmo nome da passada, re-executa função quando uma nova parada de ataque livre for gerada
    if( m.ActionAttack.freeAttackExecution?.name != freeAttackName )
      return m.events.breakStart.freeAttack.add( m.GameMatch.current, () =>
        setTimeout( sockets.progressFreeAttackBreak.bind( sockets, config ), 0 ),
      { once: true } );

    // Progride parada de ataque livre
    m.ActionAttack.freeAttackExecution.next( value );
  }

  // Progride as etapas principais de uma parada de combate
  sockets.progressCombatBreakBody = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores pré-validação
    var { data = {} } = config,
        { combatBreakName = '', assignedPoints: newAssignedPoints } = data,
        combatBreak = m.app.pixi.stage.getChildByName( combatBreakName, 2 );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( combatBreakName && typeof combatBreakName == 'string' );

    // Caso ainda não haja uma parada de combate com o nome passado, re-executa função quando uma nova parada de combate for gerada
    if( !combatBreak )
      return m.events.breakStart.combat.add( m.GameMatch.current, () =>
        setTimeout( sockets.progressCombatBreakBody.bind( sockets, config ), 0 ),
      { once: true } );

    // Identificadores pós-validação
    var currentSection = Object.values( combatBreak.body.sections ).find( section => section.isActive ),
        sectionTitle = currentSection.title,
        currentAssignedPoints = Number( currentSection.body.assignedPoints.text ),
        pointsToAssign = newAssignedPoints - currentAssignedPoints;

    // Habilita temporariamente seção alvo
    currentSection.isEnabled = true;

    // Atribui pontos passados à seção alvo
    for( let i = 0; i < Math.abs( pointsToAssign ); i++ )
      pointsToAssign > 0 ? combatBreak.body.addPoint( currentSection ) : combatBreak.body.removePoint( currentSection );

    // Atualiza visualizador de dano visível
    combatBreak.updateDamagePreview( currentSection );

    // Se aplicável, atualiza texto suspenso do título da seção
    if( currentSection.updateTitleHoverText ) sectionTitle.hoverText = currentSection.updateTitleHoverText();

    // Desabilita seção alvo
    currentSection.isEnabled = false;

    // Progride parada de combate
    combatBreak.currentExecution.next();
  }

  // Progride a delonga de uma parada de combate
  sockets.progressCombatBreakOvertime = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores pré-validação
    var { data = {} } = config,
        { combatBreakName = '' } = data,
        combatBreak = m.app.pixi.stage.getChildByName( combatBreakName, 2 );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( combatBreakName && typeof combatBreakName == 'string' );

    // Caso ainda não haja uma parada de combate com o nome passado, re-executa função quando uma nova parada de combate for gerada
    if( !combatBreak )
      return m.events.breakStart.combat.add( m.GameMatch.current, () =>
        setTimeout( sockets.progressCombatBreakOvertime.bind( sockets, config ), 0 ),
      { once: true } );

    // Identificadores pós-validação
    var { fateIcons } = combatBreak.footer,
        overtimeBar = m.app.pixi.stage.children.find( child => child.name == 'combat-break-overtime-awaiting-static-bar' );

    // Remove barra sobre espera na delonga, caso exista
    overtimeBar?.remove();

    // Reabilita rodapé da parada de combate
    combatBreak.footer.isEnabled = true;

    // Itera por paridades
    for( let parity of [ 'odd', 'even' ] ) {
      // Identificadores
      let isToUseFatePoint = Boolean( data[ parity ] ),
          fateIcon = fateIcons[ parity ];

      // Se aplicável, atualiza indicador de se jogador alvo deve ou não usar pontos de destino
      if( isToUseFatePoint != fateIcon.isToUseFatePoint ) combatBreak.toggleFatePointUsage( fateIcon, true );
    }

    // Progride parada de combate
    combatBreak.currentExecution.next();
  }

  // Cancela uma parada de combate
  sockets.cancelCombatBreak = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores pré-validação
    var { data = {} } = config,
        { combatBreakName = '', playerParity, actionIndex } = data,
        combatBreak = m.app.pixi.stage.getChildByName( combatBreakName, 2 );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( combatBreakName && typeof combatBreakName == 'string' );
      m.oAssert( [ 'odd', 'even' ].includes( playerParity ) );
      m.oAssert( Number.isInteger( actionIndex ) && actionIndex >= 0 );
    }

    // Caso ainda não haja uma parada de combate com o nome passado, re-executa função quando uma nova parada de combate for gerada
    if( !combatBreak )
      return m.events.breakStart.combat.add( m.GameMatch.current, () =>
        setTimeout( sockets.cancelCombatBreak.bind( sockets, config ), 0 ),
      { once: true } );

    // Identificadores pós-validação
    var attackAction = m.GameAction.currents[ actionIndex ];

    // Notifica usuário sobre decisão de cancelar o ataque
    m.noticeBar.show( m.languages.notices.getChoiceText( 'canceling-action', {
      playerParity: playerParity,
      action: attackAction
    } ) );

    // Remove parada de combate
    combatBreak.remove();

    // Cancela ataque
    attackAction.cancel();
  }

  // Progride uma parada de destino
  sockets.progressFateBreak = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores
    var { data = {} } = config,
        { fateBreakName, value } = data;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( fateBreakName && typeof fateBreakName == 'string' );

    // Caso não haja uma parada de destino com o mesmo nome da passada, re-executa função quando uma nova parada de destino for gerada
    if( m.GameMatch.fateBreakExecution?.name != fateBreakName )
      return m.events.breakStart.fate.add( m.GameMatch.current, () =>
        setTimeout( sockets.progressFateBreak.bind( sockets, config ), 0 ),
      { once: true } );

    // Progride parada de destino
    m.GameMatch.fateBreakExecution.next( value );
  }
}

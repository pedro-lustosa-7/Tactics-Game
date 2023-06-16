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

    // Evento para avançar o fluxo de uma partida, após sincronização de todos seus participantes
    this.current.addEventListener( 'progress-flow', sockets.progressFlow );

    // Evento para progressão de um ataque
    this.current.addEventListener( 'progress-attack', sockets.progressAttack );

    // Evento para progressão de uma parada de combate
    this.current.addEventListener( 'progress-combat-break', sockets.progressCombatBreak );

    // Evento para cancelamento de uma parada de combate
    this.current.addEventListener( 'cancel-combat-break', sockets.progressCombatBreak );

    // Evento para progressão da delonga de uma parada de combate
    this.current.addEventListener( 'progress-overtime', sockets.progressOvertime );

    // Evento para progressão de uma parada de ataque livre
    this.current.addEventListener( 'progress-free-attack-break', sockets.progressFreeAttackBreak );

    // Evento para progressão de uma parada de destino
    this.current.addEventListener( 'progress-fate-break', sockets.progressFateBreak );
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
    if( !m.GameMatch.current ) return;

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

  // Avança o fluxo de uma partida, após sincronização de todos seus participantes
  sockets.progressFlow = function () {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores
    var matchFlow = m.GameMatch.current.flow,
        synchronizingBar = m.GameScreen.current.children.find( child => child.name == 'synchronizing-flow-static-bar' );

    // Remove barra de sincronização do fluxo, quando existente
    synchronizingBar?.remove();

    // Avança fluxo da partida
    matchFlow.advance();
  }

  /// Progride um ataque
  sockets.progressAttack = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores
    var { flowChain, data } = config,
        topmostAction = m.GameAction.currents[ 0 ];

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( data.constructor == Object );
      m.oAssert( Object.keys( data ).length == 1 );
      m.oAssert( Object.keys( data ).every( key => [ 'defenderId', 'defenseIndex' ].includes( key ) ) );
      m.oAssert( flowChain && typeof flowChain == 'string' );
    }

    // Desconsidera comandos de cadeias de fluxo desatualizadas
    if( m.GameMatch.current.flow.toChain() != flowChain ) return false;

    // Caso ação mais anterior no arranjo de ações não seja um ataque, executa esta função novamente após certo tempo
    if( !( topmostAction instanceof m.ActionAttack ) ) return setTimeout( sockets.progressAttack.bind( sockets, config ), 500 );

    // Define valor a ser passado para progressão do ataque, tomando como referência chave passada
    let dataKey = Object.keys( data )[ 0 ],
        value = ( function () {
          switch( dataKey ) {
            case 'defenderId':
              return m.Card.getFromMatchId( data.defenderId );
            case 'defenseIndex':
              return data.defenseIndex;
          }
        } )();

    // Progride ataque sendo atualmente executado
    topmostAction.currentExecution.next( value );
  }

  /// Progride uma parada de combate
  sockets.progressCombatBreak = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores
    var { flowChain, data } = config,
        combatBreak = m.app.pixi.stage.getChildByName( 'combat-break-element', 2 );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( flowChain && typeof flowChain == 'string' );

    // Desconsidera comandos de cadeias de fluxo desatualizadas
    if( m.GameMatch.current.flow.toChain() != flowChain ) return false;

    // Caso ainda não haja uma parada de combate, executa esta função novamente após sua geração
    if( !combatBreak )
      return m.events.breakStart.combat.add( m.GameMatch.current, () => setTimeout( sockets.progressCombatBreak.bind( sockets, config ), 0 ), { once: true } );

    // Identificadores relativos à seção atual
    let { assignedPoints: newAssignedPoints } = data,
        currentSection = Object.values( combatBreak.body.sections ).find( section => section.isActive ),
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
    if( currentSection.updateTitleHoverText ) sectionTitle.hoverText = currentSection.updateTitleHoverText()

    // Desabilita seção alvo
    currentSection.isEnabled = false;

    // Progride parada de combate
    combatBreak.currentExecution.next();
  }

  /// Cancela uma parada de combate
  sockets.cancelCombatBreak = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores
    var { flowChain, data } = config,
        { playerParity } = data,
        combatBreakModal = m.app.pixi.stage.children.find( child => child.name == 'combat-break-modal' ),
        attackAction = m.GameAction.currents[ 0 ];

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( flowChain && typeof flowChain == 'string' );
      m.oAssert( [ 'odd', 'even' ].includes( playerParity ) );
      m.oAssert( attackAction instanceof m.ActionAttack );
    }

    // Desconsidera comandos de cadeias de fluxo desatualizadas
    if( m.GameMatch.current.flow.toChain() != flowChain ) return false;

    // Notifica sobre decisão de cancelar o ataque
    m.noticeBar.show( m.languages.notices.getMiscText( 'canceling-attack', {
      player: m.GameMatch.current.players[ playerParity ]
    } ) );

    // Remove modal da parada de combate, quando já existente
    combatBreakModal?.remove();

    // Cancela ataque
    attackAction.cancel();
  }

  /// Progride a delonga de uma parada de combate
  sockets.progressOvertime = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores
    var { flowChain, data } = config,
        combatBreak = m.app.pixi.stage.getChildByName( 'combat-break-element', 2 ),
        { fateIcons } = combatBreak.footer,
        overtimeBar = m.app.pixi.stage.children.find( child => child.name == 'combat-break-overtime-awaiting-static-bar' );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( flowChain && typeof flowChain == 'string' );

    // Desconsidera comandos de cadeias de fluxo desatualizadas
    if( m.GameMatch.current.flow.toChain() != flowChain ) return false;

    // Remove barra sobre espera na delonga, caso exista
    overtimeBar?.remove();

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

  /// Progride uma parada de ataque livre
  sockets.progressFreeAttackBreak = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores
    var { flowChain, data } = config;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( data.constructor == Object );
      m.oAssert( Object.keys( data ).length == 1 );
      m.oAssert( Object.keys( data ).every( key => [ 'isToProgress', 'attackIndex' ].includes( key ) ) );
      m.oAssert( flowChain && typeof flowChain == 'string' );
    }

    // Desconsidera comandos de cadeias de fluxo desatualizadas
    if( m.GameMatch.current.flow.toChain() != flowChain ) return false;

    // Caso haja uma parada de ataque livre, progride-a; do contrário, re-executa função quando essa parada for gerada
    m.ActionAttack.freeAttackExecution ?
      m.ActionAttack.freeAttackExecution.next( Object.values( data ).pop() ) :
      m.events.breakStart.freeAttack.add( m.GameMatch.current, () => setTimeout( sockets.progressFreeAttackBreak.bind( sockets, config ), 0 ), { once: true } );
  }

  /// Progride uma parada de destino
  sockets.progressFateBreak = function ( config = {} ) {
    // Não executa função caso não exista mais uma partida ativa
    if( !m.GameMatch.current ) return;

    // Identificadores
    var { flowChain, data } = config;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( typeof data == 'boolean' );
      m.oAssert( flowChain && typeof flowChain == 'string' );
    }

    // Desconsidera comandos de cadeias de fluxo desatualizadas
    if( m.GameMatch.current.flow.toChain() != flowChain ) return false;

    // Casa haja uma parada de destino, progride-a; do contrário, re-executa função quando essa parada for gerada
    m.GameMatch.fateBreakExecution ?
      m.GameMatch.fateBreakExecution.next( data ) :
      m.events.breakStart.fate.add( m.GameMatch.current, () => setTimeout( sockets.progressFateBreak.bind( sockets, config ), 0 ), { once: true } );
  }
}

// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowRound = function ( config = {} ) {
  // Iniciação de propriedades
  FlowRound.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( !config.parent );

  // Superconstrutor
  m.FlowUnit.call( this, config );

  // Eventos

  /// Para limpeza dos pontos de destino
  m.events.flowChangeEnd.finish.add( this, eventData => m.GameMatch.current.players.clearFatePoints( eventData ) );

  /// Para determinar vencedor da rodada
  m.events.flowChangeEnd.finish.add( this, this.setWinner );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  FlowRound.init = function ( round ) {
    // Chama 'init' ascendente
    m.FlowUnit.init( round );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( round instanceof FlowRound );

    // Atribuição de propriedades iniciais

    /// Nome
    round.name = 'round';

    /// Nome de exibição
    round.displayName = m.languages.keywords.getFlow( round.name );

    /// Tipo de fluxo
    round.flowType = 'round';

    /// Contador de rodadas
    round.counter = 0;

    /// Estágios descendentes
    round.children.push(
      new m.SetupPhase( { parent: round } ),
      new m.BattlePhase( { parent: round } )
    );

    /// Atualiza contagem da rodada
    round.incrementCounter = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'flow-change' && eventType == 'begin' );

      // Incremento do contador, e atualização do nome
      return this.displayName = `${ m.languages.keywords.getFlow( this.flowType ) } ${ ++this.counter }`;
    }

    /// Determina vencedor da rodada
    round.setWinner = function ( eventData = {} ) {
      // Não executa função caso usuário alvo não seja um dos jogadores da partida, ou o jogador atual seja uma inteligência artificial
      if( !m.GamePlayer.current || m.GamePlayer.current.isAi ) return;

      // Identificadores
      var { eventCategory, eventType } = eventData,
          match = m.GameMatch.current,
          matchPlayers = [ 'odd', 'even' ].map( parity => match.players[ parity ] ),
          winResult = 0;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'flow-change' && eventType == 'finish' );

      // Registra conclusão da partida
      match.stats.isFinished = true;

      // Itera por jogadores
      for( let player of matchPlayers ) {
        // Identificadores
        let userDeck = player.user.decks.find( deck => deck.name == player.gameDeck.name );

        // Caso partida atual não seja uma simulação e jogador alvo não seja uma inteligência artificial, computa partida como concluída
        if( !match.isSimulation && !player.isAi ) player.user.matches.unfinished--, userDeck.matches.unfinished--;

        // Caso um dos jogadores deva vencer, ajusta resultado da vitória
        if( player.isToWin ) player.parity == 'odd' ? winResult++ : winResult--;

        // Redefine indicador de se jogador alvo deve vencer
        player.isToWin = false;
      }

      // Executa operações segundo resultado da vitória
      return winResult ? setWin() : setDraw();

      // Define vitória
      function setWin() {
        // Identificadores
        var winner = m.GameMatch.current.players[ winResult == 1 ? 'odd' : 'even' ],
            loser = m.GameMatch.current.players[ winResult == 1 ? 'even' : 'odd' ];

        // Registra na partida nome do usuário que a venceu
        match.stats.winner = winner.user.name;

        // Atualiza dados sobre jogadores
        updatePlayerStats: {
          // Apenas executa bloco caso partida não seja uma simulação
          if( match.isSimulation ) break updatePlayerStats;

          // Para caso vencedor não seja uma inteligência artificial
          if( !winner.isAi ) {
            // Computa vitória do vencedor
            winner.user.matches.wins++;

            // Computa vitória no baralho usado do vencedor
            winner.user.decks.find( deck => deck.name == winner.gameDeck.name ).matches.wins++;
          }

          // Para caso perdedor não seja uma inteligência artificial
          if( !loser.isAi ) {
            // Computa derrota do perdedor
            loser.user.matches.losses++;

            // Computa derrota no baralho usado do perdedor
            loser.user.decks.find( deck => deck.name == loser.gameDeck.name ).matches.losses++;
          }
        }

        // Atualiza resultado da partida no servidor
        match.updateServer();

        // Notifica jogadores sobre vencedor da partida
        return new m.AlertModal( {
          text: m.languages.notices.getModalText( 'notify-round-winner', { winner: winner } ),
          action: () => m.GameScreen.change( new m.OpeningScreen() )
        } ).insert();
      }

      // Define empate
      function setDraw() {
        // Atualiza dados sobre jogadores
        updatePlayerStats: {
          // Apenas executa bloco caso partida não seja uma simulação
          if( match.isSimulation ) break updatePlayerStats;

          // Itera por jogadores
          for( let player of matchPlayers ) {
            // Filtra jogadores que forem uma inteligência artificial
            if( player.isAi ) continue;

            // Computa empate para o jogador alvo
            player.user.matches.draws++;

            // Computa empate no baralho usado do jogador alvo
            player.user.decks.find( deck => deck.name == player.gameDeck.name ).matches.draws++;
          }
        }

        // Atualiza resultado da partida no servidor
        match.updateServer();

        // Notifica jogadores sobre empate
        return new m.AlertModal( {
          text: m.languages.notices.getModalText( 'notify-round-draw' ),
          action: () => m.GameScreen.change( new m.OpeningScreen() )
        } ).insert();
      }
    }
  }
}

/// Propriedades do protótipo
FlowRound.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowRound }
} );

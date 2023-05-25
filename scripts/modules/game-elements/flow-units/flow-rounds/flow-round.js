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
      // Identificadores
      var { eventCategory, eventType } = eventData,
          { isSimulation, players: matchPlayers } = m.GameMatch.current,
          winResult = 0;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'flow-change' && eventType == 'finish' );

      // Itera por paridades
      for( let parity of [ 'odd', 'even' ] ) {
        // Identificadores
        let currentPlayer = matchPlayers[ parity ],
            userDeck = currentPlayer.user.decks.find( deck => deck.name == currentPlayer.gameDeck.name );

        // Caso partida atual não seja uma simulação, computa-a como inconcluída para inteligências artificiais, que podem estar substituindo abandonadores
        if( !isSimulation && currentPlayer.isAi ) currentPlayer.user.matches.unfinished++, userDeck.matches.unfinished++;

        // Caso um dos jogadores deva vencer, ajusta resultado da vitória
        if( currentPlayer.isToWin ) parity == 'odd' ? winResult++ : winResult--;

        // Redefine indicador de se jogador alvo deve vencer
        currentPlayer.isToWin = false;
      }

      // Executa operações segundo resultado da vitória
      return winResult ? setWin() : setDraw();

      // Define vitória
      function setWin() {
        // Identificadores
        var winner = matchPlayers[ winResult == 1 ? 'odd' : 'even' ],
            loser = matchPlayers[ winResult == 1 ? 'even' : 'odd' ];

        // Atualiza dados sobre partidas
        updateMatchStats: {
          // Apenas executa bloco caso partida não seja uma simulação
          if( isSimulation ) break updateMatchStats;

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

        // Notifica jogadores sobre vencedor da partida
        return new m.AlertModal( {
          text: m.languages.notices.getModalText( 'notify-round-winner', { winner: winner } ),
          action: () => m.GameScreen.change( new m.OpeningScreen() )
        } ).insert();
      }

      // Define empate
      function setDraw() {
        // Atualiza dados sobre partidas
        updateMatchStats: {
          // Apenas executa bloco caso partida não seja uma simulação
          if( isSimulation ) break updateMatchStats;

          // Itera por paridades
          for( let parity of [ 'odd', 'even' ] ) {
            // Identificadores
            let currentPlayer = matchPlayers[ parity ];

            // Filtra jogadores que forem uma inteligência artificial
            if( currentPlayer.isAi ) continue;

            // Computa empate para o jogador alvo
            currentPlayer.user.matches.draws++;

            // Computa empate no baralho usado do jogador alvo
            currentPlayer.user.decks.find( deck => deck.name == currentPlayer.gameDeck.name ).matches.draws++;
          }
        }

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

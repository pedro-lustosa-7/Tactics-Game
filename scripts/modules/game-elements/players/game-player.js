// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GamePlayer = function ( config = {} ) {
  // Iniciação de propriedades
  GamePlayer.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ 'odd', 'even' ].includes( config.parity ) );
    m.oAssert( config.user instanceof m.GameUser );
  }

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );

  // Configurações pós-superconstrutor

  /// Atribuição do nome
  this.name = config.parity + '-player';

  /// Atribuição da paridade e do usuário
  for( let property of [ 'parity', 'user' ] ) this[ property ] = config[ property ];
}

/// Propriedades do construtor
defineProperties: {
  // Jogador atual
  GamePlayer.current = null;

  // Iniciação de propriedades
  GamePlayer.init = function ( player ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( player instanceof GamePlayer );

    // Atribuição de propriedades iniciais

    /// Nome
    player.name = '';

    /// Paridade
    player.parity = '';

    /// Indica se jogador é uma inteligência artificial
    player.isAi = false;

    /// Indica se jogador atendeu uma condição de vitória ou não
    player.isToWin = false;

    /// Pontos de destino
    player.fatePoints = {};

    /// Usuário
    player.user = null;

    /// Baralho do jogo
    player.gameDeck = null;

    /// Grade do campo
    player.fieldGrid = null;

    /// Rol
    player.pool = null;

    /// Indica se jogador tem a carta passada
    player.hasCard = function ( card ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( card instanceof m.Card );

      // Identificadores
      var playerCards = this.gameDeck.cards.concat(
            this.gameDeck.cards.flatMap( playerCard => playerCard.summons ?? [] ), this.gameDeck.sideDeck?.cards ?? []
          );

      // Retorna se uma das cartas atuais do jogador é a passada
      return playerCards.some( playerCard => playerCard == card );
    }

    // Atribuição de propriedades de 'fatePoints'
    let fatePoints = player.fatePoints;

    /// Pontos de destino atuais
    fatePoints.current = {};

    /// Pontos de destino máximos
    fatePoints.max = 9;

    /// Concede ao jogador pontos de destino
    fatePoints.increase = function ( number, type = 'intransitive' ) {
      // Identificadores
      var currentFatePoints = this.current.get(),
          currentNumber = number;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( Number.isInteger( number ) && number >= 0 );
        m.oAssert( [ 'intransitive', 'transitive' ].includes( type ) );
      }

      // Não executa função caso não haja pontos de destino adicionáveis
      if( !number || currentFatePoints >= this.max ) return this.current;

      // Sinaliza início do aumento de pontos de destino
      m.events.fatePointsChangeStart.increase.emit( player, { number: number, type: type } );

      // Adição dos pontos de destino
      do {
        // Incrementa pontos de destino atuais
        this.current[ type ]++;

        // Decrementa pontos de destino a serem adicionados
        currentNumber--;
      } while( currentNumber && this.max > ++currentFatePoints )

      // Sinaliza fim do aumento de pontos de destino
      m.events.fatePointsChangeEnd.increase.emit( player, { number: number, type: type } );

      // Retorna pontos de destino atuais
      return this.current;
    }

    /// Reduz do jogador pontos de destino
    fatePoints.decrease = function ( number ) {
      // Identificadores
      var currentNumber = number;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( Number.isInteger( number ) && number >= 0 );

      // Não executa função caso não haja pontos de destino reduzíveis
      if( !number || !this.current.get() ) return this.current;

      // Sinaliza início da redução de pontos de destino
      m.events.fatePointsChangeStart.decrease.emit( player, { number: number } );

      // Itera por tipos de pontos de destino alvos da redução
      for( let type of [ 'intransitive', 'transitive' ] ) {
        // Redução dos pontos de destino
        while( currentNumber && this.current[ type ] ) {
          // Decrementa pontos de destino atuais
          this.current[ type ]--;

          // Decrementa pontos de destino a serem reduzidos
          currentNumber--;
        }
      }

      // Sinaliza fim da redução de pontos de destino
      m.events.fatePointsChangeEnd.decrease.emit( player, { number: number } );

      // Retorna pontos de destino atuais
      return this.current;
    }

    // Atribuição de propriedades de 'fatePoints.current'
    let currentFatePoints = fatePoints.current;

    /// Pontos de destino intransitivos
    currentFatePoints.intransitive = 0;

    /// Pontos de destino transitivos
    currentFatePoints.transitive = 0;

    /// Pontos de destino totais
    currentFatePoints.get = function () {
      return this.intransitive + this.transitive;
    }
  }
}

/// Propriedades do protótipo
GamePlayer.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: GamePlayer }
} );

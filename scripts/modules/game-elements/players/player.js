// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Player = function ( config = {} ) {
  // Iniciação de propriedades
  Player.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( [ 'odd', 'even' ].includes( config.parity ) );
    m.oAssert( config.user instanceof m.GameUser );
  }

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Nome
  this.name = config.parity + '-player';

  /// Paridade, usuário
  for( let property of [ 'parity', 'user' ] ) this[ property ] = config[ property ];
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Player.init = function ( player ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( player instanceof Player );

    // Atribuição de propriedades iniciais

    /// Nome
    player.name = '';

    /// Paridade
    player.parity = '';

    /// Indica prontidão de jogador para realizar ações
    player.readiness = {};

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

    // Atribuição de propriedades de 'readiness'
    let readiness = player.readiness;

    /// Indica o quanto jogador ainda pode realizar ações
    readiness.degree = 0;

    /// Indica se jogador pode ou não realizar ações
    readiness.isReady = false;

    // Atribuição de propriedades de 'fatePoints'
    let fatePoints = player.fatePoints;

    /// Pontos de destino atuais
    fatePoints.current = {};

    /// Pontos de destino máximos
    fatePoints.max = 9;

    /// Confere ao jogador pontos de destino
    fatePoints.increase = function ( amount, type = 'intransitive' ) {
      // Identificadores
      var currentFatePoints = Object.values( this.current ).reduce( ( accumulator, current ) => accumulator + current );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( amount >= 0 );
        m.oAssert( Object.keys( this.current ).includes( type ) );
      }

      // Não executa função caso não haja pontos de destino adicionáveis
      if( !amount || currentFatePoints >= this.max ) return this.current;

      // Sinaliza início do aumento de pontos de destino
      m.events.fatePointsChangeStart.increase.emit( player, { amount: amount, type: type } );

      // Adição dos pontos de destino
      while( amount && this.max >= ++currentFatePoints ) {
        // Incrementa pontos de destino atuais
        this.current[ type ]++;

        // Decrementa pontos de destino a serem adicionados
        amount--;
      }

      // Sinaliza fim do aumento de pontos de destino
      m.events.fatePointsChangeEnd.increase.emit( player );

      // Retorna pontos de destino atuais
      return this.current;
    }

    /// Reduz do jogador pontos de destino
    fatePoints.decrease = function ( amount = Infinity, type = 'intransitive' ) {
      // Identificadores
      var targetTypes = type == 'all' ? Object.keys( this.current ) : [ type ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( amount >= 0 );
        m.oAssert( [ 'all' ].concat( Object.keys( this.current ) ).includes( type ) );
      }

      // Não executa função caso não haja pontos de destino reduzíveis
      if( !amount || targetTypes.every( type => !this.current[ type ] ) ) return this.current;

      // Sinaliza início da redução de pontos de destino
      m.events.fatePointsChangeStart.decrease.emit( player, { amount: amount, type: type } );

      // Itera por tipos de pontos de destino alvos da redução
      for( let type of targetTypes ) {
        // Redução dos pontos de destino
        while( amount && this.current[ type ] ) {
          // Decrementa pontos de destino atuais
          this.current[ type ]--;

          // Decrementa pontos de destino a serem reduzidos
          amount--;
        }
      }

      // Sinaliza fim da redução de pontos de destino
      m.events.fatePointsChangeEnd.decrease.emit( player );

      // Retorna pontos de destino atuais
      return this.current;
    }

    // Atribuição de propriedades de 'fatePoints.current'
    let currentFatePoints = fatePoints.current;

    /// Pontos de destino intransitivos
    currentFatePoints.intransitive = 0;

    /// Pontos de destino transitivos
    currentFatePoints.transitive = 0;
  }
}

/// Propriedades do protótipo
Player.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: Player }
} );

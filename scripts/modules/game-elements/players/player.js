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

  // Atribuição de propriedades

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

    /// Usuário
    player.user = null;

    /// Baralho do jogo
    player.gameDeck = null;

    /// Grade do campo
    player.fieldGrid = null;

    /// Rol
    player.pool = null;

    /// Pontos de destino
    player.fatePoints = {};

    // Atribuição de propriedades de 'fatePoints'
    let fatePoints = player.fatePoints;

    /// Pontos de destino atuais
    fatePoints.current = {};

    /// Pontos de destino máximos
    fatePoints.max = 9;

    /// Confere ao jogador pontos de destino
    fatePoints.add = function ( amount, type = 'intransitive' ) {
      // Identificadores
      var currentFatePoints = Object.values( this.current ).reduce( ( accumulator, current ) => accumulator + current );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( amount >= 0 );
        m.oAssert( Object.keys( this.current ).includes( type ) );
      }

      // Adição dos pontos de destino
      while( amount ) {
        // Encerra adição caso novo incremento exceda quantidade máxima de pontos de destino
        if( this.max < ++currentFatePoints ) break;

        // Incrementa pontos de destino atuais
        this.current[ type ]++;

        // Decrementa pontos de destino a serem adicionados
        amount--;
      }

      // Retorna pontos de destino atuais
      return this.current;
    };

    /// Reduz do jogador pontos de destino
    fatePoints.reduce = function ( amount = Infinity, type = 'intransitive' ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( amount >= 0 );
        m.oAssert( Object.keys( this.current ).includes( type ) );
      }

      // Redução dos pontos de destino
      this.current[ type ] = Math.max( 0, this.current[ type ] - amount );

      // Retorna pontos de destino atuais
      return this.current;
    };

    // Atribuição de propriedades de 'fatePoints.current'
    let currentFatePoints = fatePoints.current;

    /// Pontos de destino intransitivos
    currentFatePoints.intransitive = 0;

    /// Pontos de destino transitivos
    currentFatePoints.transitive = 0;
  }
}

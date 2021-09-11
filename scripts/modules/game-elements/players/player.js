// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const Player = function ( config ) {
  // Iniciação de propriedades
  Player.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( config.name );
    m.oAssert( !config.parity || [ 'odd', 'even' ].includes( config.parity ) );
  }

  // Atribuição de propriedades

  /// Nome, paridade
  for( let configName of [ 'name', 'parity' ] ) this[ configName ] = config[ configName ] || this[ configName ];
}

/// Propriedades do construtor
Object.defineProperties( Player, {
  // Iniciação de propriedades
  init: {
    value: function ( player ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( player instanceof Player );

      // Atribuição de propriedades iniciais

      /// Nome
      player.name = '';

      /// Paridade
      player.parity = '';

      /// Baralhos
      player.decks = {};

      /// Grade do campo
      player.fieldGrid = null;

      /// Rol
      player.pool = null;

      /// Pontos de destino
      player.fatePoints = {}

      // Atribuição de propriedades de 'decks'
      let decks = player.decks;

      /// Baralhos principais
      decks.main = [];

      /// Baralhos coadjuvantes
      decks.side = [];

      /// Baralho do jogo
      decks.gameDeck = null;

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
} );

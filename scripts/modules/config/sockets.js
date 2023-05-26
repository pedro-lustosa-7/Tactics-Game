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
  }

  // Vincula ao socket do servidor dados diversos
  sockets.setData = function ( dataObject = {} ) {
    return this.current.emit( 'set-data', dataObject );
  }

  // Entra na criação de partidas
  sockets.enterMatchmaking = function () {
    // Indica que jogador alvo aguarda criação de uma partida
    return this.current.emit( 'enter-matchmaking' );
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
}

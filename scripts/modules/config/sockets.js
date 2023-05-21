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
  }

  // Vincula ao socket do servidor dados diversos
  sockets.setData = function ( dataObject = {} ) {
    return this.current.emit( 'set-data', dataObject );
  }

  // Cria partida multijogador
  sockets.createMatch = function () {
    // Identificadores
    var gameSocket = this.current;

    // Indica que jogador alvo aguarda criação de uma partida
    gameSocket.emit( 'enter-matchmaking' );
  }
}

// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const languages = {};

/// Propriedades iniciais
defineProperties: {
  // Línguas suportadas pelo jogo
  languages.all = [ 'en', 'pt' ];

  // Língua atual do jogo
  languages.current = languages.all.includes( document.documentElement.lang ) ? document.documentElement.lang : 'en';

  // Texto padrão a ser exibido caso texto desejado não tenha sido encontrado
  languages.defaultFallback = '?';

  // Métodos não configuráveis de 'languages'
  Object.defineProperties( languages, {
    // Altera língua do jogo
    change: {
      value: function ( language = '' ) {
        // Não executa função caso língua passada não seja suportada pelo jogo
        if( !languages.all.includes( language ) ) return false;

        // Não executa função caso língua passada seja igual à atual
        if( languages.current == language ) return false;

        // Identificadores
        var request = new XMLHttpRequest(),
            requestData = {
              language: language
            };

        // Abre requisição
        request.open( 'PUT', `/actions/change-site-lang${ location.search }` );

        // Especifica tipo do conteúdo da requisição como JSON
        request.setRequestHeader( 'content-type', 'application/json' );

        // Especifica que requisição deve ser autenticada
        request.setRequestHeader( 'requires-auth', '1' );

        // Notifica usuário caso um erro tenha ocorrido na requisição
        request.addEventListener( 'error', () => m.noticeBar.show(
          languages.notices.getMiscText( 'failed-request' ), 'lifted'
        ) );

        // Após conclusão da requisição, recarrega página
        request.addEventListener( 'load', () => location.reload() );

        // Envia requisição
        request.send( JSON.stringify( requestData ) );

        // Indica que língua será alterada
        return true;
      }
    }
  } );
}

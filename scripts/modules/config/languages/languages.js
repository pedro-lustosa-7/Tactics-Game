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
            requestData = new FormData();

        // Abre requisição
        request.open( 'POST', '/config/actions/change-site-lang.php' );

        // Atribui à requisição nova língua do jogo
        requestData.set( 'lang', language );

        // Notifica usuário caso um erro tenha ocorrido na requisição
        request.addEventListener( 'error', () => m.noticeBar.show(
          'Por favor, verifique sua conexão com a Internet ou tente novamente mais tarde.', 'red'
        ) );

        // Após conclusão da requisição, recarrega página
        request.addEventListener( 'load', () => location.reload() );

        // Envia requisição
        request.send( requestData );

        // Indica que língua será alterada
        return true;
      }
    }
  } );
}

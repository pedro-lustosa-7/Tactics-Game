// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const noticeBar = document.getElementById( 'notice-bar' );

/// Propriedades iniciais
defineProperties: {
  // Etiqueta de texto da barra de notificações
  noticeBar.textTag = noticeBar.querySelector( '.text' );

  // Indica se existe alguma operação programada para ocultar barra de notificações
  noticeBar.hidingTimeout = null;

  // Indica classes aplicáveis para adição à barra de notificações
  noticeBar.allowedClasses = [ 'warning' ];

  // Configurações iniciais da barra de notificações
  noticeBar.init = function () {
    // Adiciona evento para cancelar uma eventual operação programada para ocultar barra de notificações
    noticeBar.addEventListener( 'animationstart', noticeBar.cancelHidingAnimation );

    // Adiciona evento para remover animação da barra de notificações após ela ter ocorrido
    noticeBar.addEventListener( 'animationend', noticeBar.removeAnimation );

    // Adiciona evento para programar ocultamento da barra de notificações
    noticeBar.addEventListener( 'animationend', noticeBar.scheduleHidingAnimation );

    // Adiciona evento para limpar classes aplicáveis ao mostrar a barra de notificações
    noticeBar.addEventListener( 'animationend', noticeBar.clearAllowedClasses );
  }

  // Mostra barra de notificações
  noticeBar.show = function ( text, ...classNames ) {
    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( typeof text == 'string' );
      m.oAssert( classNames.every( className => noticeBar.allowedClasses.includes( className ) ) );
    }

    // Encerra animação que possa estar em curso
    noticeBar.classList.remove( 'fade-in' );

    // Redefine opacidade da barra
    noticeBar.style.opacity = '0';

    // Redefine direção da próxima animação
    noticeBar.style.animationDirection = 'normal';

    // Atribui à barra texto passado
    noticeBar.textTag.textContent = text;

    // Atribui à barra classes passadas
    noticeBar.classList.add( ...classNames );

    // Força eventual reinício da animação
    void noticeBar.offsetWidth;

    // Executa animação
    noticeBar.classList.add( 'fade-in' );
  }

  // Oculta barra de notificações
  noticeBar.hide = function () {
    // Não executa função caso barra já esteja oculta
    if( window.getComputedStyle( noticeBar ).opacity == 0 ) return false;

    // Define direção da próxima animação
    noticeBar.style.animationDirection = 'reverse';

    // Executa animação
    noticeBar.classList.add( 'fade-in' );
  }

  // Limpa classes aplicáveis para adição à barra de notificações
  noticeBar.clearAllowedClasses = function () {
    // Apenas executa função caso barra esteja oculta
    if( window.getComputedStyle( noticeBar ).opacity > 0 ) return false;

    // Remove classes aplicáveis à barra
    noticeBar.classList.remove( ...noticeBar.allowedClasses );
  }

  // Após certo período, oculta barra de notificações
  noticeBar.scheduleHidingAnimation = function () {
    // Não executa função caso barra já esteja oculta
    if( window.getComputedStyle( noticeBar ).opacity == 0 ) return false;

    // Programa ocultamento da barra
    return noticeBar.hidingTimeout = setTimeout( noticeBar.hide, 3000 );
  }

  // Cancela operação programada para ocultar barra de notificações
  noticeBar.cancelHidingAnimation = function () {
    // Apenas executa função caso exista uma operação de ocultamento programada
    if( !noticeBar.hidingTimeout ) return;

    // Cancela operação programada
    clearTimeout( noticeBar.hidingTimeout );

    // Nulifica operação programada
    noticeBar.hidingTimeout = null;
  }

  // Remove animação da barra de notificações
  noticeBar.removeAnimation = function () {
    // Salva opacidade acarretada pela animação
    noticeBar.style.opacity = window.getComputedStyle( noticeBar ).opacity;

    // Remove classe de animação
    noticeBar.classList.remove( 'fade-in' );
  }
}

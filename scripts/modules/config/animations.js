// Módulos
import * as m from '../../modules.js';

// Identificadores

/// Base do módulo
export const animations = {};

/// Propriedades iniciais
defineProperties: {
  // Indica quantas animações estão atualmente em andamento
  animations.animatingCount = 0;

  // Destaca momentaneamente carta passada
  animations.highlightCard = function ( card, config = {} ) {
    // Identificadores pré-validação
    var { color: highlightColor = m.data.colors.white } = config;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( card instanceof m.Card );

    // Indica que há uma animação a mais em andamento
    animations.animatingCount++;

    // Retorna promessa a ser cumprida com a conclusão da animação
    return new Promise( function ( resolve, reject ) {
      // Identificadores
      var cardSizes = card.getLocalBounds(),
          highlightEffect = card.addChild( new PIXI.Graphics() );

      // Confecção do objeto para animação

      /// Cor de preenchimento
      highlightEffect.beginFill( highlightColor );

      /// Renderização
      highlightEffect.drawRect( 0, 0, cardSizes.width, cardSizes.height );

      /// Encerramento
      highlightEffect.endFill();

      // Animação do objeto
      gsap.from( highlightEffect, { pixi: { alpha: 0 }, duration: 1, repeat: 1, yoyo: true, ease: "power1.inOut", onComplete: completeAnimation } );

      // Funções

      /// Operações a serem executadas após conclusão da animação
      function completeAnimation() {
        // Destrói objeto de animação
        card.removeChild( highlightEffect ).destroy( { children: true } );

        // Indica que há uma animação a menos em andamento
        animations.animatingCount--;

        // Indica que promessa foi concluída
        return resolve();
      }
    } );
  }
}

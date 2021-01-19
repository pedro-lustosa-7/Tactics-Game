// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const attacher = {};

/// Propriedades iniciais
Object.defineProperties( attacher, {
  // Vinculante do alvo
  attacher: {
    value: undefined, writable: true, numerable: true
  },
  // Vinculados do alvo
  attachments: {
    value: {
      embedded: [], external: []
    },
    writable: true, enumerable: true
  },
  // Vincula 'attachment' a alvo
  attach: {
    value: function ( attachment, attachmentType = 'external' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attachment instanceof m.Card );
        m.oAssert( attachment.content.typeset.attachability.some( value => this instanceof value ) );
      }

      // Vinculamento
      attachment.attacher = this;

      return !this.attachments[ attachmentType ].includes( attachment ) ? this.attachments[ attachmentType ].push( attachment ) : false;
    },
    enumerable: true
  },
  // Desvincula 'attachment' de alvo
  detach: {
    value: function ( attachment, attachmentType = 'external' ) {
      // Identificadores
      var targetIndex = this.attachments[ attachmentType ].indexOf( attachment );

      // Validação
      if( targetIndex == -1 ) return false;

      // Desvinculamento
      attachment.attacher = undefined;

      return this.attachments[ attachmentType ].splice( targetIndex, 1 );
    },
    enumerable: true
  }
} );

// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const attacher = {};

/// Propriedades iniciais
Object.defineProperties( attacher, {
  // Tipo do vinculante
  attacherType: {
    value: '', writable: true, numerable: true
  },
  // Vinculados
  attachments: {
    value: {
      embedded: [], external: []
    },
    writable: true, enumerable: true
  },
  // Vincula 'attachment' a vinculante
  attach: {
    value: function ( attachment, attachmentType = 'external' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attachment instanceof m.Card );
        m.oAssert( attachment.content.typeset.attachability.includes( this.attacherType ) );
      }

      // Vinculamento
      return !this.attachments[ attachmentType ].includes( attachment ) ? this.attachments[ attachmentType ].push( attachment ) : false;
    },
    enumerable: true
  },
  // Desvincula 'attachment' de vinculante
  detach: {
    value: function ( attachment, attachmentType = 'external' ) {
      // Identificadores
      var targetIndex = this.attachments[ attachmentType ].indexOf( attachment );

      // Validação
      if( targetIndex == -1 ) return false;

      // Desvinculamento
      return this.attachments[ attachmentType ].splice( targetIndex, 1 );
    },
    enumerable: true
  }
} );

// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const attachable = {};

/// Propriedades iniciais
Object.defineProperties( attachable, {
  // Vinculante do alvo
  attacher: {
    value: null, writable: true, numerable: true
  },
  // Vinculados do alvo
  attachments: {
    value: {
      embedded: [], external: []
    },
    writable: true, enumerable: true
  },
  // Limite de vinculados
  maxAttachments: {
    value: {
      weapon: 0, garment: 0, implement: 0, magic: 0
    },
    writable: true, enumerable: true
  },
  // Vincula vinculado a alvo
  attach: {
    value: function ( attachment, attachmentType = 'external' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attachmentType in this.attachments );
        m.oAssert( [ m.Card, m.FlowMove ].some( constructor => attachment instanceof constructor ) );

        // Caso vinculado seja uma carta
        if( attachment instanceof m.Card ) m.oAssert( attachment.content.typeset.attachability.some( constructor => this instanceof constructor ) )

        // Caso vinculado seja uma jogada
        else {
          m.oAssert( attachmentType == 'external' );
          m.oAssert( this instanceof m.Being );
        }
      }

      // Se vinculado já estiver em alvo, encerra função
      if( this.attachments[ attachmentType ].includes( attachment ) ) return false;

      // Relaciona vinculado a alvo
      attachment.attacher = this;

      // Adiciona vinculado a alvo
      this.attachments[ attachmentType ].push( attachment );

      // Sinaliza mudança de vinculado
      m.events.cardChange.attachmentIn.emit( this, attachment );

      // Propaga evento de mudança de vinculado por vinculantes do alvo
      for( let eventTarget = this.attacher; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardChange.attachmentIn.emit( eventTarget, attachment );

      // Retorna alvo
      return this;
    },
    writable: true, enumerable: true
  },
  // Desvincula vinculado de alvo
  detach: {
    value: function ( attachment, attachmentType = 'external' ) {
      // Identificadores
      var targetIndex = this.attachments[ attachmentType ].indexOf( attachment );

      // Encerra função caso vinculado não esteja em alvo
      if( targetIndex == -1 ) return false;

      // Desrelaciona vinculado de alvo
      attachment.attacher = null;

      // Remove vinculado de alvo
      this.attachments[ attachmentType ].splice( targetIndex, 1 );

      // Sinaliza mudança de vinculado
      m.events.cardChange.attachmentOut.emit( this, attachment );

      // Propaga evento de mudança de vinculado por vinculantes do alvo
      for( let eventTarget = this.attacher; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardChange.attachmentOut.emit( eventTarget, attachment );

      // Retorna alvo
      return this;
    },
    writable: true, enumerable: true
  }
} );

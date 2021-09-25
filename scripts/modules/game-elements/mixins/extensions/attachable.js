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
      // Identificadores
      var formerAttacher = attachment.attacher;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attachmentType in this.attachments );
        m.oAssert( [ m.Card, m.FlowMove ].some( constructor => attachment instanceof constructor ) );

        // Caso vinculado seja uma carta
        if( attachment instanceof m.Card ) m.oAssert( this instanceof attachment.content.typeset.attachability );

        // Caso vinculado seja uma jogada
        else if( attachment instanceof m.FlowMove ) {
          m.oAssert( attachmentType == 'external' );
          m.oAssert( this instanceof m.Being );
        }
      }

      // Se vinculado já estiver em alvo, encerra função
      if( this.attachments[ attachmentType ].includes( attachment ) ) return false;

      // Sinaliza início da mudança de vinculante
      m.events.cardAttachabilityStart.attacherIn.emit( attachment, { newAttacher: this } );

      // Sinaliza início da mudança de vinculado
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardAttachabilityStart.attachmentIn.emit( eventTarget, { attacher: this, attachment: attachment } );

      // Relaciona vinculado a alvo
      attachment.attacher = this;

      // Adiciona vinculado a alvo
      this.attachments[ attachmentType ].push( attachment );

      // Sinaliza fim da mudança de vinculante
      m.events.cardAttachabilityEnd.attacherIn.emit( attachment, { formerAttacher: formerAttacher } );

      // Sinaliza fim da mudança de vinculado
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardAttachabilityEnd.attachmentIn.emit( eventTarget, { attacher: this, attachment: attachment } );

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

      // Sinaliza início da mudança de vinculante
      m.events.cardAttachabilityStart.attacherOut.emit( attachment );

      // Sinaliza início da mudança de vinculado
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardAttachabilityStart.attachmentOut.emit( eventTarget, { attacher: this, attachment: attachment } );

      // Desrelaciona vinculado de alvo
      attachment.attacher = null;

      // Remove vinculado de alvo
      this.attachments[ attachmentType ].splice( targetIndex, 1 );

      // Sinaliza fim da mudança de vinculante
      m.events.cardAttachabilityEnd.attacherOut.emit( attachment, { formerAttacher: this } );

      // Sinaliza fim da mudança de vinculado
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardAttachabilityEnd.attachmentOut.emit( eventTarget, { attacher: this, attachment: attachment } );

      // Retorna alvo
      return this;
    },
    writable: true, enumerable: true
  }
} );

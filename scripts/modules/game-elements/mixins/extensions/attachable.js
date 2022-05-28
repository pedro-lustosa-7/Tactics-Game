// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const attachable = function () {
  // Captura componente alvo
  var sourceCard = this;

  // Objeto da mistura
  return {
    // Vinculante do componente
    attacher: null,
    // Vinculados do componente
    attachments: {
      embedded: [], external: []
    },
    // Limite de vinculados do componente
    maxAttachments: {
      weapon: 0, garment: 0, implement: 0, magic: 0
    },
    // Vincula vinculado ao componente
    attach: function ( attachment, attachmentType = 'external' ) {
      // Identificadores
      var formerAttacher = attachment.attacher;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attachment instanceof m.Card );
        m.oAssert( attachmentType in this.attachments );
        m.oAssert( this instanceof attachment.content.typeset.attachability );
      }

      // Se vinculado já estiver no componente, encerra função
      if( this.attachments[ attachmentType ].includes( attachment ) ) return false;

      // Sinaliza início da mudança de vinculante
      m.events.attachabilityChangeStart.attacherIn.emit( attachment, { newAttacher: this } );

      // Sinaliza início da mudança de vinculado
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.attachabilityChangeStart.attachmentIn.emit( eventTarget, { attacher: this, attachment: attachment } );

      // Relaciona vinculado ao componente
      attachment.attacher = this;

      // Adiciona vinculado ao componente
      this.attachments[ attachmentType ].push( attachment );

      // Sinaliza fim da mudança de vinculante
      m.events.attachabilityChangeEnd.attacherIn.emit( attachment, { formerAttacher: formerAttacher } );

      // Sinaliza fim da mudança de vinculado
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.attachabilityChangeEnd.attachmentIn.emit( eventTarget, { attacher: this, attachment: attachment } );

      // Retorna componente
      return this;
    },
    // Desvincula vinculado do componente
    detach: function ( attachment, attachmentType = 'external' ) {
      // Identificadores
      var targetIndex = this.attachments[ attachmentType ].indexOf( attachment );

      // Encerra função caso vinculado não esteja no componente
      if( targetIndex == -1 ) return false;

      // Sinaliza início da mudança de vinculante
      m.events.attachabilityChangeStart.attacherOut.emit( attachment );

      // Sinaliza início da mudança de vinculado
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.attachabilityChangeStart.attachmentOut.emit( eventTarget, { attacher: this, attachment: attachment } );

      // Desrelaciona vinculado do componente
      attachment.attacher = null;

      // Remove vinculado do componente
      this.attachments[ attachmentType ].splice( targetIndex, 1 );

      // Sinaliza fim da mudança de vinculante
      m.events.attachabilityChangeEnd.attacherOut.emit( attachment, { formerAttacher: this } );

      // Sinaliza fim da mudança de vinculado
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.attachabilityChangeEnd.attachmentOut.emit( eventTarget, { attacher: this, attachment: attachment } );

      // Retorna componente
      return this;
    },
    // Retorna todos os vinculados do componente, diretos ou não
    getAllAttachments: function ( attachmentType = 'all' ) {
      // Identificadores
      var attachmentsArray = [],
          attachmentTypes = attachmentType == 'embedded' ? [ 'embedded' ] : [ 'embedded', 'external' ];

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( [ 'all', 'embedded', 'external' ].includes( attachmentType ) );

      // Itera por tipos de vinculação
      for( let type of attachmentTypes ) {
        // Itera por vinculados do tipo de vinculação alvo
        for( let attachment of this.attachments[ type ] ) {
          // Adiciona vinculado ao arranjo de vinculados, quando aplicável
          switch( attachmentType ) {
            case 'embedded':
              if( attachment.isEmbedded ) attachmentsArray.push( attachment );
              break;
            case 'external':
              if( !attachment.isEmbedded ) attachmentsArray.push( attachment );
              break;
            default:
              attachmentsArray.push( attachment );
          }

          // Adiciona ao arranjo de vinculados os vinculados do vinculado alvo, quando aplicável
          attachmentsArray = attachmentsArray.concat( attachment.getAllAttachments?.( attachmentType ) ?? [] );
        }
      }

      // Retorna arranjo de vinculados
      return attachmentsArray;
    },
    // Identifica vinculados válidos para a função de validação passada
    getValidAttachments: function ( validate ) {
      // Identificadores
      var formerIsVerbose = m.app.isVerbose,
          validAttachments;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( typeof validate == 'function' );

      // Força para desativada configuração 'isVerbose'
      m.app.isVerbose = false;

      // Define vinculados válidos como os que se validaram na função de validação passada
      validAttachments = this.getAllAttachments().filter( attachment => validate( attachment ) );

      // Restaura configuração 'isVerbose' para seu valor original
      m.app.isVerbose = formerIsVerbose;

      // Retorna vinculados válidos
      return validAttachments;
    },
    // Atualiza estado de vinculados do componente
    updateAttachments: function () {
      // Identificadores
      var updateEquipment = ( function () {
        // Identificadores
        let component = this;

        // Define função de atualização em função de atividade do componente
        switch( component.activity ) {
          case 'unlinked':
            return ( attachment ) => attachment.unlink();
          case 'active':
            return ( attachment ) => attachment.activate( component );
          default:
            return ( attachment ) => attachment.inactivate( component.activity );
        }
      } ).call( this );

      // Itera por tipos de vinculação do componente
      for( let attachmentType in this.attachments ) {
        // Cria arranjo de cartas atualmente vinculadas ao componente
        let attachments = this.attachments[ attachmentType ].slice();

        // Itera por vinculados
        for( let attachment of attachments ) {
          // Para caso vinculado seja um equipamento
          if( attachment instanceof m.Equipment ) {
            // Atualiza estado do equipamento
            updateEquipment( attachment );

            // Encerra operação para vinculado alvo
            continue;
          }

          // Filtra vinculados cujo vinculante esteja ativo
          if( this.activity == 'active' ) continue;

          // Para caso vinculado seja uma magia
          if( attachment instanceof m.Magic ) {
            // Atualiza estado da magia, desde que atividade do vinculante não seja a suspensa ou que a duração da magia não seja a permanente
            if( this.activity != 'suspended' || attachment.content.typeset.duration != 'permanent' ) attachment.disuse();

            // Encerra operação para vinculado alvo
            continue;
          }
        }
      }
    }
  }
};

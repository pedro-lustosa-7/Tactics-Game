// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const equipable = function () {
  // Captura carta alvo
  var sourceCard = this;

  // Objeto da mistura
  return {
    // Equipa alvo
    equip: function ( item, attachmentType = 'embedded' ) {
      // Identificadores
      var [ itemSize, itemWeight ] = [ item.content.typeset.size, item.content.typeset.weight ],
          weightScore = m.Item.getWeightScore( item ),
          targetBeing = ( function () {
            // Identificadores
            var targetBeing = this;

            // Busca ente a que pertence o equipamento
            while( targetBeing && !( targetBeing instanceof m.Being ) ) targetBeing = targetBeing.attacher;

            // Caso ente vinculante atual tenha um convocante, altera seu alvo para esse convocante
            targetBeing &&= targetBeing.summoner ?? targetBeing;

            // Retorna convocante
            return targetBeing;
          } ).call( this );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( item instanceof m.Item );
        m.oAssert( !item.isEmbedded );
        m.oAssert( attachmentType in this.attachments );
        m.oAssert( targetBeing );

        // Para vinculados externos
        if( attachmentType == 'external' ) {
          m.oAssert( this.activity == 'active' );
          m.oAssert( ( this.deck ?? this.summoner.deck ) == item.deck );
        }

        // Para vinculados embutidos
        else if( attachmentType == 'embedded' ) {
          m.oAssert( item.activity == 'unlinked' );
          m.oAssert( !item.deck );
        }
      }

      // Apenas equipa vinculante se ele já não estiver com mesmo equipamento
      if( this.attachments[ attachmentType ].includes( item ) )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'item-already-attached' ), 'red', 'lowered' );

      // Apenas equipa vinculante se seu tamanho corresponder ao do equipamento
      if( itemSize && this.content.typeset.size != itemSize )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'item-size-must-match' ), 'red', 'lowered' );

      // Apenas equipa vinculante se sua contagem de peso permitir
      if( this.weightCount && this.weightCount.current + weightScore > this.weightCount.max )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'item-over-weight-count' ), 'red', 'lowered' );

      // Validação segundo equipagem
      equipageValidation: {
        let equipage = item.content.typeset.equipage,
            currentItems = [];

        // Captura equipamentos de mesma equipagem atualmente em alvo
        for( let attachmentType in this.attachments )
          currentItems = currentItems.concat(
            this.attachments[ attachmentType ].filter( attachment => attachment.content?.typeset.equipage == equipage
          ) );

        // Impede que equipamento seja equipado caso isso exceda quantidade máxima permitida em alvo
        if( currentItems.length >= this.maxAttachments[ equipage ] )
          return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'item-over-max-attachments' ), 'red', 'lowered' );

        // Filtra equipamentos outros que trajes
        if( equipage != 'garment' ) break equipageValidation;

        // Validação entre trajes
        if( currentItems.length ) {
          // Captura traje já equipado
          let currentGarment = currentItems[0];

          // Impede que novo traje seja equipado caso seu peso seja igual ao de já equipado
          if( currentGarment.content.typeset.weight == itemWeight )
            return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'garment-weight-must-be-distinct' ), 'red', 'lowered' );
        }
      }

      // Sinaliza início da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentStart.itemIn.emit( eventTarget, { attacher: this, item: item } );

      // Desequipa equipamento de vinculante atual, se existente
      item.attacher?.unequip( item );

      // Vincula equipamento a novo vinculante
      this.attach( item, attachmentType );

      // Se aplicável, adiciona pontuação de peso do equipamento à contagem de peso de seu vinculante
      if( this.weightCount ) this.weightCount.current += weightScore;

      // Para caso equipamento seja um vinculado embutido
      if( attachmentType == 'embedded' ) {
        // Identifica equipamento como um vinculado embutido
        item.isEmbedded = true;

        // Define convocante enquanto ente a que equipamento se vincula
        item.summoner = targetBeing;
      }

      // Sinaliza fim da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentEnd.itemIn.emit( eventTarget, { attacher: this, item: item } );

      // Retorna equipamento vinculado
      return item;
    },
    // Desequipa alvo
    unequip: function ( item ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( item instanceof m.Item );
        m.oAssert( !item.isEmbedded );
        m.oAssert( ( this.deck ?? this.summoner.deck ) == item.deck );
      }

      // Encerra função caso equipamento não esteja em vinculante alvo
      if( item.attacher != this ) return false;

      // Sinaliza início da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentStart.itemOut.emit( eventTarget, { attacher: this, item: item } );

      // Desusa equipamento
      item.disuse();

      // Desvincula equipamento
      this.detach( item );

      // Se aplicável, retira pontuação de peso do equipamento da contagem de peso de seu vinculante
      if( this.weightCount ) this.weightCount.current -= m.Item.getWeightScore( item );

      // Sinaliza fim da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentEnd.itemOut.emit( eventTarget, { attacher: this, item: item } );

      // Retorna equipamento desvinculado
      return item;
    }
  }
};

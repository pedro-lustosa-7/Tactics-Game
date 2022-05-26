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
    equip: function ( equipment, attachmentType = 'embedded' ) {
      // Identificadores
      var [ equipmentSize, equipmentWeight ] = [ equipment.content.typeset.size, equipment.content.typeset.weight ],
          weightModifier = m.Equipment.getWeightScoreModifier( equipment ),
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
        m.oAssert( equipment instanceof m.Equipment );
        m.oAssert( !equipment.isEmbedded );
        m.oAssert( attachmentType in this.attachments );
        m.oAssert( targetBeing );

        // Para vinculados externos
        if( attachmentType == 'external' ) {
          m.oAssert( this.activity == 'active' );
          m.oAssert( ( this.deck ?? this.summoner.deck ) == equipment.deck );
        }

        // Para vinculados embutidos
        else if( attachmentType == 'embedded' ) {
          m.oAssert( equipment.activity == 'unlinked' );
          m.oAssert( !equipment.deck );
        }
      }

      // Apenas equipa vinculante se ele já não estiver com mesmo equipamento
      if( this.attachments[ attachmentType ].includes( equipment ) )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O equipamento não deve já estar vinculado ao vinculante.', 'warning', 'lowered' ) :
          false;

      // Apenas equipa vinculante se seu tamanho corresponder ao do equipamento
      if( equipmentSize && this.content.typeset.size != equipmentSize )
        return m.app.isVerbose ?
          m.noticeBar.show( 'O equipamento deve ter o mesmo tamanho do vinculante, ou não ter tamanho.', 'warning', 'lowered' ) :
          false;

      // Apenas equipa vinculante se sua contagem de peso permitir
      if( this.weightScore && this.weightScore.current + weightModifier > this.weightScore.max )
        return m.app.isVerbose ?
          m.noticeBar.show( 'A pontuação de peso do equipamento não deve fazer com que a contagem de peso do vinculante ultrapasse 5.', 'warning', 'lowered' ) :
          false;

      // Validação segundo equipagem
      equipageValidation: {
        let equipage = equipment.content.typeset.equipage,
            currentEquipments = [];

        // Captura equipamentos de mesma equipagem atualmente em alvo
        for( let attachmentType in this.attachments )
          currentEquipments = currentEquipments.concat(
            this.attachments[ attachmentType ].filter( attachment => attachment.content?.typeset.equipage == equipage
          ) );

        // Impede que equipamento seja equipado caso isso exceda quantidade máxima permitida em alvo
        if( currentEquipments.length >= this.maxAttachments[ equipage ] )
          return m.app.isVerbose ?
            m.noticeBar.show( 'O vinculante já alcançou o limite de vinculados para a equipagem do equipamento.', 'warning', 'lowered' ) :
            false;

        // Filtra equipamentos outros que trajes
        if( equipage != 'garment' ) break equipageValidation;

        // Validação entre trajes
        if( currentEquipments.length ) {
          // Captura traje já equipado
          let currentGarment = currentEquipments[0];

          // Impede que novo traje seja equipado caso seu peso seja igual ao de já equipado
          if( currentGarment.content.typeset.weight == equipmentWeight )
            return m.app.isVerbose ?
              m.noticeBar.show( 'Sendo um traje, o equipamento deve ter um peso distinto do traje já vinculado ao vinculante.', 'warning', 'lowered' ) :
              false;
        }
      }

      // Sinaliza início da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentStart.equipmentIn.emit( eventTarget, { attacher: this, equipment: equipment } );

      // Desequipa equipamento de vinculante atual, se existente
      equipment.attacher?.unequip( equipment );

      // Vincula equipamento a novo vinculante
      this.attach( equipment, attachmentType );

      // Se aplicável, adiciona pontuação de peso do equipamento à contagem de peso de seu vinculante
      if( this.weightScore ) this.weightScore.current += weightModifier;

      // Para caso equipamento seja um vinculado embutido
      if( attachmentType == 'embedded' ) {
        // Identifica equipamento como um vinculado embutido
        equipment.isEmbedded = true;

        // Define convocante enquanto ente a que equipamento se vincula
        equipment.summoner = targetBeing;
      }

      // Sinaliza fim da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentEnd.equipmentIn.emit( eventTarget, { attacher: this, equipment: equipment } );

      // Retorna equipamento vinculado
      return equipment;
    },
    // Desequipa alvo
    unequip: function ( equipment ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( equipment instanceof m.Equipment );
        m.oAssert( !equipment.isEmbedded );
        m.oAssert( ( this.deck ?? this.summoner.deck ) == equipment.deck );
      }

      // Encerra função caso equipamento não esteja em vinculante alvo
      if( equipment.attacher != this ) return false;

      // Sinaliza início da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentStart.equipmentOut.emit( eventTarget, { attacher: this, equipment: equipment } );

      // Desusa equipamento
      equipment.disuse();

      // Desvincula equipamento
      this.detach( equipment );

      // Se aplicável, retira pontuação de peso do equipamento da contagem de peso de seu vinculante
      if( this.weightScore ) this.weightScore.current -= m.Equipment.getWeightScoreModifier( equipment );

      // Sinaliza fim da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentEnd.equipmentOut.emit( eventTarget, { attacher: this, equipment: equipment } );

      // Retorna equipamento desvinculado
      return equipment;
    }
  }
};

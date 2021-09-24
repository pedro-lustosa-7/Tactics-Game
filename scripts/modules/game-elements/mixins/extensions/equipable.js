// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const equipable = {};

/// Propriedades iniciais
Object.defineProperties( equipable, {
  // Equipa alvo
  equip: {
    value: function ( equipment, attachmentType = 'embedded' ) {
      // Identificadores
      var [ equipmentSize, equipmentWeight ] = [ equipment.content.typeset.size, equipment.content.typeset.weight ],
          weightModifier = m.Equipment.getWeightScoreModifier( equipment ),
          targetBeing = ( function () {
            // Identificadores
            var targetBeing = this;

            // Busca ente a que pertence o equipamento
            while( targetBeing && !( targetBeing instanceof m.Being ) ) targetBeing = targetBeing.attacher;

            // Caso ente vinculante atual tenha um convocante, altera seu alvo para esse convocante
            targetBeing &&= targetBeing.caller ?? targetBeing;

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
          m.oAssert( this.deck == equipment.deck );
        }

        // Para vinculados embutidos
        else if( attachmentType == 'embedded' ) {
          m.oAssert( equipment.activity == 'unlinked' );
          m.oAssert( !equipment.deck );
        }
      }

      // Apenas equipa vinculante se ele já não estiver com mesmo equipamento
      if( this.attachments[ attachmentType ].includes( equipment ) ) return false;

      // Apenas equipa vinculante se seu tamanho corresponder ao do equipamento
      if( equipmentSize && this.content.typeset.size != equipmentSize ) return false;

      // Apenas equipa vinculante se sua contagem de peso permitir
      if( this.weightScore && this.weightScore.current + weightModifier > this.weightScore.max ) return false;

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
        if( currentEquipments.length >= this.maxAttachments[ equipage ] ) return false;

        // Filtra equipamentos outros que trajes
        if( equipage != 'garment' ) break equipageValidation;

        // Validação entre trajes
        if( currentEquipments.length ) {
          // Captura traje já equipado
          let currentGarment = currentEquipments[0];

          // Impede que novo traje seja equipado caso seu peso seja igual ao de já equipado
          if( currentGarment.content.typeset.weight == equipmentWeight ) return false;
        }
      }

      // Desequipa equipamento de vinculante atual, se existente
      equipment.attacher?.unequip( equipment );

      // Vincula equipamento a novo vinculante
      this.attach( equipment, attachmentType );

      // Se aplicável, adiciona peso do equipamento à contagem de peso de seu vinculante
      if( this.weightScore ) this.weightScore.current += weightModifier;

      // Para caso equipamento seja um vinculado embutido
      if( attachmentType == 'embedded' ) {
        // Identifica equipamento como um vinculado embutido
        equipment.isEmbedded = true;

        // Define convocante enquanto ente a que equipamento se vincula
        equipment.caller = targetBeing;
      }

      // Sinaliza mudança de equipamento
      m.events.cardChange.equipmentIn.emit( this, equipment );

      // Propaga evento de mudança de equipamento por vinculantes do alvo
      for( let eventTarget = this.attacher; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardChange.equipmentIn.emit( eventTarget, equipment );

      // Retorna equipamento vinculado
      return equipment;
    },
    writable: true, enumerable: true
  },
  // Desequipa alvo
  unequip: {
    value: function ( equipment ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( equipment instanceof m.Equipment );
        m.oAssert( this.deck == equipment.deck );
        m.oAssert( !equipment.isEmbedded );
      }

      // Encerra função caso equipamento não esteja em vinculante alvo
      if( equipment.attacher != this ) return false;

      // Desusa equipamento
      equipment.disuse();

      // Desvincula equipamento
      this.detach( equipment );

      // Se aplicável, retira peso do equipamento da contagem de peso de seu vinculante
      if( this.weightScore ) this.weightScore.current -= m.Equipment.getWeightScoreModifier( equipment );

      // Sinaliza mudança de equipamento
      m.events.cardChange.equipmentOut.emit( this, equipment );

      // Propaga evento de mudança de equipamento por vinculantes do alvo
      for( let eventTarget = this.attacher; eventTarget; eventTarget = eventTarget.attacher ) m.events.cardChange.equipmentOut.emit( eventTarget, equipment );

      // Retorna equipamento desvinculado
      return equipment;
    },
    writable: true, enumerable: true
  }
} );

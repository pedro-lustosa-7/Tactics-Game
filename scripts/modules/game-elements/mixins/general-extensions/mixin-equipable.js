// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const mixinEquipable = function () {
  // Captura carta alvo
  var sourceCard = this;

  // Objeto da mistura
  return {
    // Equipa alvo
    equip: function ( item, attachmentType = 'embedded' ) {
      // Identificadores
      var itemOwner = ( function () {
            // Identificadores
            var itemOwner = this;

            // Busca dono do equipamento
            while( itemOwner && !( itemOwner instanceof m.Being ) ) itemOwner = itemOwner.attacher;

            // Retorna dono do equipamento
            return itemOwner;
          } ).call( this );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( item instanceof m.Item );
        m.oAssert( !item.isEmbedded );
        m.oAssert( [ 'embedded', 'external' ].includes( attachmentType ) );
        m.oAssert( itemOwner );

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

      // Valida vinculante a receber equipamento alvo, e encerra função caso ele tenha sido invalidado
      if( !m.Item.validateAttacher( item, this ) ) return false;

      // Sinaliza início da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentStart.itemIn.emit( eventTarget, { attacher: this, item: item } );

      // Desequipa equipamento de vinculante atual, se existente
      item.attacher?.unequip( item );

      // Vincula equipamento a novo vinculante
      this.attach( item, attachmentType );

      // Adiciona pontuação de peso do equipamento à contagem de peso de seu dono
      itemOwner.weightCount.current += m.Item.getWeightScore( item );

      // Para caso equipamento seja um vinculado embutido
      if( attachmentType == 'embedded' ) {
        // Identifica equipamento como um vinculado embutido
        item.isEmbedded = true;

        // Define convocante enquanto ente a que equipamento se vincula, ou, se aplicável, a seu convocante
        item.summoner = itemOwner.summoner ?? itemOwner;
      }

      // Sinaliza fim da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentEnd.itemIn.emit( eventTarget, { attacher: this, item: item } );

      // Retorna equipamento vinculado
      return item;
    },
    // Desequipa alvo
    unequip: function ( item ) {
      // Identificadores
      var itemOwner = ( function () {
        // Identificadores
        var itemOwner = this;

        // Busca dono do equipamento
        while( itemOwner && !( itemOwner instanceof m.Being ) ) itemOwner = itemOwner.attacher;

        // Retorna dono do equipamento
        return itemOwner;
      } ).call( this );

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( item instanceof m.Item );
        m.oAssert( !item.isEmbedded );
        m.oAssert( ( this.deck ?? this.summoner.deck ) == item.deck );
        m.oAssert( itemOwner );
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

      // Retira pontuação de peso do equipamento da contagem de peso de seu dono
      itemOwner.weightCount.current -= m.Item.getWeightScore( item );

      // Sinaliza fim da mudança de equipamento
      for( let eventTarget = this; eventTarget; eventTarget = eventTarget.attacher )
        m.events.cardContentEnd.itemOut.emit( eventTarget, { attacher: this, item: item } );

      // Retorna equipamento desvinculado
      return item;
    }
  }
};

// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const conductivity = {};

/// Propriedades iniciais
Object.defineProperties( conductivity, {
  // Condutividade original
  base: {
    value: 0, writable: true, enumerable: true
  },
  // Condutividade atual
  current: {
    value: 0, writable: true, enumerable: true
  },
  // Carta detentora da condutividade
  source: {
    value: null, writable: true, enumerable: true
  },
  // Atualiza valor atual de condutividade
  update: {
    value: function () {
      // // Identificadores
      // var formerValue = this.current,
      //     sourceAttachments = Object.values( this.source.attachments ).flat();
      //
      // // Itera por vinculados do alvo
      // for( let attachment of sourceAttachments ) {
      //   // Filtra vinculados que não sejam trajes
      //   if( !( attachment instanceof m.Garment ) ) continue;
      // }
      //
      // // Sinaliza início da mudança da condutividade
      // if( this.source._events ) m.events.cardContentStart.conductivity.emit( this.source, { newValue: newConductivity } );
      //
      // // Sinaliza fim da mudança da condutividade
      // if( this.source._events ) m.events.cardContentEnd.conductivity.emit( this.source, { formerValue: formerValue } );
      //
      // // Retorna condutividade atual
      // return this.current;
    },
    writable: true, enumerable: true
  }
} );

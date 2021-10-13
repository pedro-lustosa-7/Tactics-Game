// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const resistances = function () {
  // Captura carta alvo
  var sourceCard = this;

  // Objeto da mistura
  return {
    // Resistências originais
    base: {},
    // Resistências atuais
    current: {
      // Físicas
      concussion: 0, pierce: 0, slash: 0,
      // Elementais
      fire: 0, shock: 0, mana: 0,
      // Astrais
      ether: 0
    },
    // Modifica valor atual de resistências passadas
    modify: function ( resistances, isReduction = false ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( typeof resistances == 'object' );

      // Sinaliza início da mudança de todas as resistências passadas
      if( sourceCard._events ) m.events.cardContentStart.resistance.emit( sourceCard, { resistance: 'any' } );

      // Itera por resistências passadas
      for( let resistance in resistances ) {
        // Captura quantidade alvo
        let amount = resistances[ resistance ];

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( resistance in this.current );
          m.oAssert( Number.isInteger( amount ) || amount == Infinity );
        }

        // Filtra quantidades nulas
        if( !amount ) continue;

        // Caso seja uma redução de valor, inverte operador da quantidade alvo
        if( isReduction ) amount *= -1;

        // Sinaliza início da mudança da resistência alvo
        if( sourceCard._events ) m.events.cardContentStart.resistance.emit( sourceCard, { resistance: resistance, amount: amount } );

        // Modifica resistência alvo
        this.current[ resistance ] += amount;

        // Sinaliza fim da mudança da resistência alvo
        if( sourceCard._events ) m.events.cardContentEnd.resistance.emit( sourceCard, { resistance: resistance, amount: amount } );
      }

      // Sinaliza fim da mudança de todas as resistências passadas
      if( sourceCard._events ) m.events.cardContentEnd.resistance.emit( sourceCard, { resistance: 'any' } );

      // Retorna resistências atuais
      return this.current;
    }
  }
};

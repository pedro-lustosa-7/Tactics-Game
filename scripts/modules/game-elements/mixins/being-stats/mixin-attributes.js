// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const mixinAttributes = function () {
  // Captura carta alvo
  var sourceCard = this;

  // Objeto da mistura
  return {
    // Atributos originais
    base: {},
    // Atributos atuais
    current: {},
    // Aumenta valor atual de atributo segundo íntegro passado
    increase: function ( number, attribute = 'health' in this.current ? 'health' : 'energy' ) {
      // Identificadores
      var defaultLimit = attribute != 'energy' ? 10 : 20,
          formerValue = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( number >= 0 );
        m.oAssert( Number.isInteger( number ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( attribute != 'health' && formerValue >= defaultLimit ) return formerValue;

      // Não executa função caso valor da mudança seja 0
      if( !number ) return formerValue;

      // Sinaliza início da mudança de atributo
      if( sourceCard._events ) m.events.cardContentStart[ attribute ].emit( sourceCard, { method: 'increase', attribute: attribute, number: number } );

      // Define novo valor do atributo
      this.current[ attribute ] = attribute != 'health' ?
        Math.min( formerValue + number, defaultLimit ) : Math.round( formerValue * ( 1 + ( .05 * number ) ) );

      // Sinaliza fim da mudança de atributo
      if( sourceCard._events ) m.events.cardContentEnd[ attribute ].emit( sourceCard, { method: 'increase', attribute: attribute, formerValue: formerValue } );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 1
    decrease: function ( number, attribute = 'health' in this.current ? 'health' : 'energy' ) {
      // Identificadores
      var defaultLimit = 1,
          formerValue = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( number >= 0 );
        m.oAssert( Number.isInteger( number ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( formerValue <= defaultLimit ) return formerValue;

      // Não executa função caso valor da mudança seja 0
      if( !number ) return formerValue;

      // Sinaliza início da mudança de atributo
      if( sourceCard._events ) m.events.cardContentStart[ attribute ].emit( sourceCard, { method: 'decrease', attribute: attribute, number: number } );

      // Define novo valor do atributo
      this.current[ attribute ] = attribute != 'health' ?
        Math.max( formerValue - number, defaultLimit ) : Math.max( Math.round( formerValue * ( 1 - ( .05 * number ) ) ), defaultLimit );

      // Sinaliza fim da mudança de atributo
      if( sourceCard._events ) m.events.cardContentEnd[ attribute ].emit( sourceCard, { method: 'decrease', attribute: attribute, formerValue: formerValue } );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    // Aumenta valor atual de atributo, mas sem que ele ultrapasse seu valor original
    restore: function ( number, attribute = 'health' in this.current ? 'health' : 'energy' ) {
      // Identificadores
      var defaultLimit = this.base[ attribute ],
          formerValue = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( number >= 0 );
        m.oAssert( Number.isInteger( number ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( formerValue >= defaultLimit ) return formerValue;

      // Não executa função caso valor da mudança seja 0
      if( !number ) return formerValue;

      // Sinaliza início da mudança de atributo
      if( sourceCard._events ) m.events.cardContentStart[ attribute ].emit( sourceCard, { method: 'restore', attribute: attribute, number: number } );

      // Restaura valor do atributo
      this.current[ attribute ] = Math.min( formerValue + number, defaultLimit );

      // Sinaliza fim da mudança de atributo
      if( sourceCard._events ) m.events.cardContentEnd[ attribute ].emit( sourceCard, { method: 'restore', attribute: attribute, formerValue: formerValue } );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 0
    reduce: function ( number, attribute = 'health' in this.current ? 'health' : 'energy' ) {
      // Identificadores
      var defaultLimit = 0,
          formerValue = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( number >= 0 );
        m.oAssert( Number.isInteger( number ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( formerValue <= defaultLimit ) return formerValue;

      // Não executa função caso valor da mudança seja 0
      if( !number ) return formerValue;

      // Sinaliza início da mudança de atributo
      if( sourceCard._events ) m.events.cardContentStart[ attribute ].emit( sourceCard, { method: 'reduce', attribute: attribute, number: number } );

      // Reduz valor do atributo
      this.current[ attribute ] = Math.max( formerValue - number, defaultLimit );

      // Sinaliza fim da mudança de atributo
      if( sourceCard._events ) m.events.cardContentEnd[ attribute ].emit( sourceCard, { method: 'reduce', attribute: attribute, formerValue: formerValue } );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    // Redefine valor atual de atributo para seu valor original
    reset: function ( ...attributes ) {
      // Por padrão, aplica a função a todos os atributos atuais
      if( !attributes.length ) attributes = Object.keys( this.current );

      // Redefinição dos atributos alvos
      for( let attribute of attributes ) {
        // Identificadores
        let defaultLimit = this.base[ attribute ],
            formerValue = this.current[ attribute ];

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( attribute in this.current );

        // Filtra atributos já em seu limite
        if( formerValue == defaultLimit ) continue;

        // Sinaliza início da mudança de atributo
        if( sourceCard._events ) m.events.cardContentStart[ attribute ].emit( sourceCard, { method: 'reset', attribute: attribute } );

        // Redefine atributo alvo
        this.current[ attribute ] = defaultLimit;

        // Sinaliza fim da mudança de atributo
        if( sourceCard._events ) m.events.cardContentEnd[ attribute ].emit( sourceCard, { method: 'reset', attribute: attribute, formerValue: formerValue } );
      }

      // Retorna atributos atuais
      return this.current;
    }
  }
};

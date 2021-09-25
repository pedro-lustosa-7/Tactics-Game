// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const attributes = {};

/// Propriedades iniciais
Object.defineProperties( attributes, {
  // Atributos originais
  base: {
    value: {}, writable: true, enumerable: true
  },
  // Atributos atuais
  current: {
    value: {}, writable: true, enumerable: true
  },
  // Carta detentora dos atributos
  source: {
    value: null, writable: true, enumerable: true
  },
  // Define valores originais dos atributos
  setBaseValues: {
    value: function () {
      // Definição dos valores originais
      Object.oAssign( this.base, this.current );
    },
    writable: true, enumerable: true
  },
  // Aumenta valor atual de atributo segundo íntegro passado
  increase: {
    value: function ( amount, attribute = 'health' in this.current ? 'health' : 'energy' ) {
      // Identificadores
      var defaultLimit = attribute != 'energy' ? 10 : 20,
          formerValue = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( attribute != 'health' && formerValue >= defaultLimit ) return formerValue;

      // Sinaliza início da mudança de atributo
      if( this.source._events ) m.events.cardContentStart[ attribute ].emit( this.source, { method: 'increase', attribute: attribute, newValue: amount } );

      // Define novo valor do atributo
      this.current[ attribute ] = attribute != 'health' ?
        Math.min( formerValue + amount, defaultLimit ) : Math.round( formerValue * ( 1 + ( .05 * amount ) ) );

      // Sinaliza fim da mudança de atributo
      if( this.source._events ) m.events.cardContentEnd[ attribute ].emit( this.source, { method: 'increase', attribute: attribute, formerValue: formerValue } );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    writable: true, enumerable: true
  },
  // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 1
  decrease: {
    value: function ( amount, attribute = 'health' in this.current ? 'health' : 'energy' ) {
      // Identificadores
      var defaultLimit = 1,
          formerValue = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( formerValue <= defaultLimit ) return formerValue;

      // Sinaliza início da mudança de atributo
      if( this.source._events ) m.events.cardContentStart[ attribute ].emit( this.source, { method: 'decrease', attribute: attribute, newValue: amount } );

      // Define novo valor do atributo
      this.current[ attribute ] = attribute != 'health' ?
        Math.max( formerValue - amount, defaultLimit ) : Math.max( Math.round( formerValue * ( 1 - ( .05 * amount ) ) ), defaultLimit );

      // Sinaliza fim da mudança de atributo
      if( this.source._events ) m.events.cardContentEnd[ attribute ].emit( this.source, { method: 'decrease', attribute: attribute, formerValue: formerValue } );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    writable: true, enumerable: true
  },
  // Aumenta valor atual de atributo, mas sem que ele ultrapasse seu valor original
  restore: {
    value: function ( amount, attribute = 'health' in this.current ? 'health' : 'energy' ) {
      // Identificadores
      var defaultLimit = this.base[ attribute ],
          formerValue = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( formerValue >= defaultLimit ) return formerValue;

      // Sinaliza início da mudança de atributo
      if( this.source._events ) m.events.cardContentStart[ attribute ].emit( this.source, { method: 'restore', attribute: attribute, newValue: amount } );

      // Restaura valor do atributo
      this.current[ attribute ] = Math.min( formerValue + amount, defaultLimit );

      // Sinaliza fim da mudança de atributo
      if( this.source._events ) m.events.cardContentEnd[ attribute ].emit( this.source, { method: 'restore', attribute: attribute, formerValue: formerValue } );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    writable: true, enumerable: true
  },
  // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 0
  reduce: {
    value: function ( amount, attribute = 'health' in this.current ? 'health' : 'energy' ) {
      // Identificadores
      var defaultLimit = 0,
          formerValue = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( formerValue <= defaultLimit ) return formerValue;

      // Sinaliza início da mudança de atributo
      if( this.source._events ) m.events.cardContentStart[ attribute ].emit( this.source, { method: 'reduce', attribute: attribute, newValue: amount } );

      // Reduz valor do atributo
      this.current[ attribute ] = Math.max( formerValue - amount, defaultLimit );

      // Sinaliza fim da mudança de atributo
      if( this.source._events ) m.events.cardContentEnd[ attribute ].emit( this.source, { method: 'reduce', attribute: attribute, formerValue: formerValue } );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    writable: true, enumerable: true
  },
  // Redefine valor atual de atributo para seu valor original
  reset: {
    value: function ( ...attributes ) {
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
        if( this.source._events ) m.events.cardContentStart[ attribute ].emit( this.source, { method: 'reset', attribute: attribute } );

        // Redefine atributo alvo
        this.current[ attribute ] = defaultLimit;

        // Sinaliza fim da mudança de atributo
        if( this.source._events ) m.events.cardContentEnd[ attribute ].emit( this.source, { method: 'reset', attribute: attribute, formerValue: formerValue } );
      }

      // Retorna atributos atuais
      return this.current;
    },
    writable: true, enumerable: true
  }
} );

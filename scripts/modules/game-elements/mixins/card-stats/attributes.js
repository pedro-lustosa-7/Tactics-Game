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
    value: function ( amount, attribute = 'health' ) {
      // Identificadores
      var defaultLimit = attribute != 'energy' ? 10 : 20,
          formerAttribute = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Para caso atributo alvo não seja vida
      if( attribute != 'health' ) {
        // Não executa função caso atributo já esteja em seu limite
        if( formerAttribute >= defaultLimit ) return formerAttribute;

        // Define novo valor do atributo
        this.current[ attribute ] = Math.min( formerAttribute + amount, defaultLimit );
      }

      // Para caso atributo alvo seja a vida, define seu novo valor
      else this.current[ attribute ] = Math.round( formerAttribute * ( 1 + ( .05 * amount ) ) );

      // Sinaliza mudança de atributo
      if( this.source._events ) m.events.cardChange[ attribute ].emit( this.source, formerAttribute );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    writable: true, enumerable: true
  },
  // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 1
  decrease: {
    value: function ( amount, attribute = 'health' ) {
      // Identificadores
      var defaultLimit = 1,
          formerAttribute = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( formerAttribute <= defaultLimit ) return formerAttribute;

      // Define novo valor de atributos outros que a vida
      if( attribute != 'health' ) this.current[ attribute ] = Math.max( formerAttribute - amount, defaultLimit )

      // Define novo valor da vida
      else this.current[ attribute ] = Math.max( Math.round( formerAttribute * ( 1 - ( .05 * amount ) ) ), defaultLimit );

      // Sinaliza mudança de atributo
      if( this.source._events ) m.events.cardChange[ attribute ].emit( this.source, formerAttribute );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    writable: true, enumerable: true
  },
  // Aumenta valor atual de atributo, mas sem que ele ultrapasse seu valor original
  restore: {
    value: function ( amount, attribute = 'health' ) {
      // Identificadores
      var defaultLimit = this.base[ attribute ],
          formerAttribute = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( formerAttribute >= defaultLimit ) return formerAttribute;

      // Restaura valor do atributo
      this.current[ attribute ] = Math.min( formerAttribute + amount, defaultLimit );

      // Sinaliza mudança de atributo
      if( this.source._events ) m.events.cardChange[ attribute ].emit( this.source, formerAttribute );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    writable: true, enumerable: true
  },
  // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 0
  reduce: {
    value: function ( amount, attribute = 'health' ) {
      // Identificadores
      var defaultLimit = 0,
          formerAttribute = this.current[ attribute ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Não executa função caso atributo já esteja em seu limite
      if( formerAttribute <= defaultLimit ) return formerAttribute;

      // Reduz valor do atributo
      this.current[ attribute ] = Math.max( formerAttribute - amount, defaultLimit );

      // Sinaliza mudança de atributo
      if( this.source._events ) m.events.cardChange[ attribute ].emit( this.source, formerAttribute );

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
            formerAttribute = this.current[ attribute ];

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( attribute in this.current );

        // Filtra atributos já em seu limite
        if( formerAttribute == defaultLimit ) continue;

        // Redefine atributo alvo
        this.current[ attribute ] = defaultLimit;

        // Sinaliza mudança de atributo
        if( this.source._events ) m.events.cardChange[ attribute ].emit( this.source, formerAttribute );
      }

      // Retorna atributos atuais
      return this.current;
    },
    writable: true, enumerable: true
  }
} );

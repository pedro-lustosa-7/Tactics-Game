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
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Atributos outros que a vida
      if( attribute != 'health' ) this.current[ attribute ] = Math.min( this.current[ attribute ] + amount, 10 )

      // Vida
      else this.current[ attribute ] = Math.round( this.current[ attribute ] * ( 1 + ( .05 * amount ) ) );

      // Sinaliza mudança de atributo
      if( this.source._events ) m.events.cardChange.attribute.emit( this.source );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    writable: true, enumerable: true
  },
  // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 1
  decrease: {
    value: function ( amount, attribute = 'health' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Atributos outros que a vida
      if( attribute != 'health' ) this.current[ attribute ] = Math.max( this.current[ attribute ] - amount, 1 )

      // Vida
      else this.current[ attribute ] = Math.max( Math.round( this.current[ attribute ] * ( 1 - ( .05 * amount ) ) ), 1 );

      // Sinaliza mudança de atributo
      if( this.source._events ) m.events.cardChange.attribute.emit( this.source );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    writable: true, enumerable: true
  },
  // Aumenta valor atual de atributo, mas sem que ele ultrapasse seu valor original
  restore: {
    value: function ( amount, attribute = 'health' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Retorna valor original do atributo caso valor atual seja igual a ele ou maior
      if( this.current[ attribute ] >= this.base[ attribute ] ) return this.base[ attribute ];

      // Restaura valor do atributo
      this.current[ attribute ] = Math.min( this.current[ attribute ] + amount, this.base[ attribute ] );

      // Sinaliza mudança de atributo
      if( this.source._events ) m.events.cardChange.attribute.emit( this.source );

      // Retorna atributo alvo
      return this.current[ attribute ];
    },
    writable: true, enumerable: true
  },
  // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 0
  reduce: {
    value: function ( amount, attribute = 'health' ) {
      // Validação
      if( m.gameWindow.developmentEnv ) {
        m.oAssert( attribute in this.current );
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Reduz valor do atributo
      this.current[ attribute ] = Math.max( this.current[ attribute ] - amount, 0 );

      // Sinaliza mudança de atributo
      if( this.source._events ) m.events.cardChange.attribute.emit( this.source );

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
        if( m.gameWindow.developmentEnv ) m.oAssert( attribute in this.current );
        this.current[ attribute ] = this.base[ attribute ];
      }

      // Sinaliza mudança de atributo
      if( this.source._events ) m.events.cardChange.attribute.emit( this.source );

      // Retorna atributos atuais
      return this.current;
    },
    writable: true, enumerable: true
  }
} );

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
    /// Para registro de mudanças nos atributos
    changes: {},
    // Aumenta valor atual de atributo segundo íntegro passado
    increase: function ( number, attribute, modifierName = '' ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( Number.isInteger( number ) && number >= 0 );
        m.oAssert( attribute in this.current );
        m.oAssert( !modifierName || typeof modifierName == 'string' );
      }

      // Identificadores
      var attributeCeil = attribute == 'health' ? Infinity : attribute == 'energy' ? 20 : 10,
          currentAttribute = this.current[ attribute ],
          effectiveNumber = attribute == 'health' ?
            Math.round( currentAttribute * ( 1 + ( .05 * number ) ) ) - currentAttribute :
            Math.min( attributeCeil - currentAttribute, number );

      // Não executa função caso não haja um valor a ser adicionado
      if( effectiveNumber <= 0 ) return this;

      // Sinaliza início da mudança de atributo
      if( sourceCard._events ) m.events.cardContentStart[ attribute ].emit( sourceCard, { method: 'increase', attribute: attribute, number: effectiveNumber } );

      // Atualiza valor do atributo alvo
      this.current[ attribute ] += effectiveNumber;

      // Caso tenha sido passado um nome de modificador, registra ou atualiza alteração
      if( modifierName ) this.updateModifier( attribute, effectiveNumber, modifierName );

      // Sinaliza fim da mudança de atributo
      if( sourceCard._events ) m.events.cardContentEnd[ attribute ].emit( sourceCard, { method: 'increase', attribute: attribute, number: effectiveNumber } );

      // Retorna atributos
      return this;
    },
    // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 1
    decrease: function ( number, attribute, modifierName = '' ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( Number.isInteger( number ) && number >= 0 );
        m.oAssert( attribute in this.current );
        m.oAssert( !modifierName || typeof modifierName == 'string' );
      }

      // Identificadores
      var attributeFloor = 1,
          currentAttribute = this.current[ attribute ],
          effectiveNumber = attribute == 'health' ?
            currentAttribute - Math.max( Math.round( currentAttribute * ( 1 - ( .05 * number ) ) ), attributeFloor ) :
            Math.min( currentAttribute - attributeFloor, number );

      // Não executa função caso não haja um valor a ser diminuído
      if( effectiveNumber <= 0 ) return this;

      // Sinaliza início da mudança de atributo
      if( sourceCard._events ) m.events.cardContentStart[ attribute ].emit( sourceCard, { method: 'decrease', attribute: attribute, number: effectiveNumber } );

      // Atualiza valor do atributo alvo
      this.current[ attribute ] -= effectiveNumber;

      // Caso tenha sido passado um nome de modificador, registra ou atualiza alteração
      if( modifierName ) this.updateModifier( attribute, -effectiveNumber, modifierName );

      // Sinaliza fim da mudança de atributo
      if( sourceCard._events ) m.events.cardContentEnd[ attribute ].emit( sourceCard, { method: 'decrease', attribute: attribute, number: effectiveNumber } );

      // Retorna atributos
      return this;
    },
    // Aumenta valor atual de atributo, mas sem que ele ultrapasse seu valor original
    restore: function ( number, attribute, modifierName = '' ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( Number.isInteger( number ) && number >= 0 );
        m.oAssert( attribute in this.current );
        m.oAssert( !modifierName || typeof modifierName == 'string' );
      }

      // Identificadores
      var attributeCeil = this.base[ attribute ],
          currentAttribute = this.current[ attribute ],
          effectiveNumber = Math.min( attributeCeil - currentAttribute, number );

      // Não executa função caso não haja um valor a ser restaurado
      if( effectiveNumber <= 0 ) return this;

      // Sinaliza início da mudança de atributo
      if( sourceCard._events ) m.events.cardContentStart[ attribute ].emit( sourceCard, { method: 'restore', attribute: attribute, number: effectiveNumber } );

      // Atualiza valor do atributo alvo
      this.current[ attribute ] += effectiveNumber;

      // Caso tenha sido passado um nome de modificador, registra ou atualiza alteração
      if( modifierName ) this.updateModifier( attribute, effectiveNumber, modifierName );

      // Sinaliza fim da mudança de atributo
      if( sourceCard._events ) m.events.cardContentEnd[ attribute ].emit( sourceCard, { method: 'restore', attribute: attribute, number: effectiveNumber } );

      // Retorna atributos
      return this;
    },
    // Diminui valor atual de atributo segundo íntegro passado, até o valor mínimo de 0
    reduce: function ( number, attribute, modifierName = '' ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( Number.isInteger( number ) && number >= 0 );
        m.oAssert( attribute in this.current );
        m.oAssert( !modifierName || typeof modifierName == 'string' );
      }

      // Identificadores
      var attributeFloor = 0,
          currentAttribute = this.current[ attribute ],
          effectiveNumber = Math.min( currentAttribute - attributeFloor, number );

      // Não executa função caso não haja um valor a ser reduzido
      if( effectiveNumber <= 0 ) return this;

      // Sinaliza início da mudança de atributo
      if( sourceCard._events ) m.events.cardContentStart[ attribute ].emit( sourceCard, { method: 'reduce', attribute: attribute, number: effectiveNumber } );

      // Atualiza valor do atributo alvo
      this.current[ attribute ] -= effectiveNumber;

      // Caso tenha sido passado um nome de modificador, registra ou atualiza alteração
      if( modifierName ) this.updateModifier( attribute, -effectiveNumber, modifierName );

      // Sinaliza fim da mudança de atributo
      if( sourceCard._events ) m.events.cardContentEnd[ attribute ].emit( sourceCard, { method: 'reduce', attribute: attribute, number: effectiveNumber } );

      // Retorna atributos
      return this;
    },
    // Redefine valor atual de atributos para seu valor original
    reset: function ( ...attributes ) {
      // Por padrão, define atributos como todos os atuais
      if( !attributes.length ) attributes = Object.keys( this.current );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( attributes.every( attribute => attribute in this.current ) );

      // Redefinição dos atributos alvo
      for( let attribute of attributes ) {
        // Identificadores
        let baseAttribute = this.base[ attribute ],
            currentAttribute = this.current[ attribute ],
            effectiveNumber = baseAttribute - currentAttribute;

        // Filtra atributos já em seu valor original
        if( !effectiveNumber ) continue;

        // Sinaliza início da mudança de atributo
        if( sourceCard._events ) m.events.cardContentStart[ attribute ].emit( sourceCard, { method: 'reset', attribute: attribute, number: effectiveNumber } );

        // Redefine atributo alvo
        this.current[ attribute ] += effectiveNumber;

        // Limpa modificadores de atributo alvo
        while( this.changes[ attribute ].length ) this.changes[ attribute ].pop();

        // Sinaliza fim da mudança de atributo
        if( sourceCard._events ) m.events.cardContentEnd[ attribute ].emit( sourceCard, { method: 'reset', attribute: attribute, number: effectiveNumber } );
      }

      // Retorna atributos
      return this;
    },
    // Registra ou atualiza modificador passado
    updateModifier: function ( attribute, number, modifierName ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attribute in this.changes );
        m.oAssert( number && Number.isInteger( number ) );
        m.oAssert( modifierName && typeof modifierName == 'string' );
      }

      // Identificadores
      var attributeModifiers = this.changes[ attribute ],
          modifierIndex = attributeModifiers.findIndex( modifierObject => modifierObject.name == modifierName );

      // Caso modificador passado ainda não exista, adiciona-o ao registro de atributos
      if( modifierIndex == -1 ) attributeModifiers.push( { name: modifierName, value: number  } )

      // Do contrário
      else {
        // Atualiza valor do modificador
        attributeModifiers[ modifierIndex ].value += number;

        // Caso valor atual do modificador seja 0, remove-o
        if( !attributeModifiers[ modifierIndex ].value ) attributeModifiers.splice( modifierIndex, 1 );
      }
    }
  }
};

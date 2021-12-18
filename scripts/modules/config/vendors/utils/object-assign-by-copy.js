// Adição de propriedades a 'Object'
Object.defineProperties( Object, {
  // Efetivamente torna objetos e arranjos do alvo cópias, ao invés de referências
  oAssignByCopy: {
    value: function ( child, parent, ...targets ) {
      // Captura nome de propriedades do objeto remetente
      var parentOwnObjects = Object.keys( parent );

      // Filtra propriedades a serem alvo da função
      if( targets.length ) parentOwnObjects = parentOwnObjects.filter( property => targets.includes( property ) );

      // Itera por propriedades do objeto remetente
      for( let property of parentOwnObjects ) {
        // Para caso propriedade alvo seja um objeto literal
        if( parent[ property ]?.constructor == Object ) {
          // Atribui ao objeto destinatário propriedades do remetente
          child[ property ] = Object.assign( {}, parent[ property ] );

          // Realiza recursão por propriedades do remetente
          Object.oAssignByCopy( child[ property ], parent[ property ] );
        }

        // Para caso propriedade alvo seja um arranjo
        else if( Array.isArray( parent[ property ] ) ) {
          // Atribui ao objeto destinatário uma cópia do arranjo
          child[ property ] = parent[ property ].slice();

          // Realiza recursão por propriedades do remetente
          Object.oAssignByCopy( child[ property ], parent[ property ] );
        }

        // Para os demais casos
        else {
          // Atribuição normal de propriedades entre destinatário e remetente
          child[ property ] = parent[ property ];
        }
      }

      // Retorna objeto alvo
      return child;
    }
  }
} );

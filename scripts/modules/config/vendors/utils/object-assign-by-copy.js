// Adição de método 'oAssignByCopy' a 'Object'
Object.defineProperty( Object, 'oAssignByCopy', {
  // Efetivamente torna objetos e arranjos do alvo cópias, em vez de referências
  value: function ( child, parent, ...targets ) {
    // Captura nome de propriedades do objeto remetente
    var parentOwnObjects = Object.keys( parent );

    // Filtra propriedades a serem alvo da função
    if( targets.length ) parentOwnObjects = parentOwnObjects.filter( property => targets.includes( property ) );

    // Itera por propriedades do objeto remetente
    for( let property of parentOwnObjects ) {
      // Para caso propriedade alvo seja um arranjo
      if( Array.isArray( parent[ property ] ) ) {
        // Atribui ao objeto destinatário uma cópia do arranjo
        child[ property ] = parent[ property ].slice();

        // Realiza recursão por propriedades do remetente
        Object.oAssignByCopy( child[ property ], parent[ property ] );
      }

      // Para caso propriedade alvo seja um objeto
      else if( parent[ property ] && typeof parent[ property ] == 'object' ) {
        // Atribui ao objeto destinatário propriedades do remetente
        child[ property ] = Object.assign( Object.create( Object.getPrototypeOf( parent[ property ] ) ), parent[ property ] );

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
} );

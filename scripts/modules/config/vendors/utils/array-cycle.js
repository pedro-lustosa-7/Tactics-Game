// Adição de método 'oCycle' a 'Array.prototype'
Object.defineProperty( Array.prototype, 'oCycle', {
  // Se o argumento for negativo ou [igual a/maior que] o tamanho do arranjo, ajusta-o para retornar o valor de um índice do arranjo
  value: function ( integer ) {
    // Validação
    if( !Number.isInteger( integer ) ) throw new Error( 'Argument "integer" must be an integer.' );

    // Ajuste para caso íntegro seja maior ou igual ao tamanho do arranjo
    if( integer >= this.length )
      integer %= this.length

    // Ajuste para caso íntegro seja negativo
    else
      while( integer < 0 ) integer += this.length;

    // Retorna elemento no arranjo de índice equivalente ao valor ajustado do argumento
    return this[ integer ];
  }
} );

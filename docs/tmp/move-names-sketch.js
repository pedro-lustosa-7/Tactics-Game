configNamings: {
  // Identificadores
  let moveParity = parent.parity;

  // Para caso jogada esteja vinculada a um jogador
  if( source instanceof m.Player ) {
    // Atribuição do nome
    this.name = moveParity + '-' + this.name;

    // Atribuição do nome de exibição
    this.displayName = `${ m.languages.keywords.getFlow( move.flowType ) } ${ m.languages.keywords.getParity( moveParity ) }`;
  }
  // Para caso jogada esteja vinculada a um ente
  else {
    // Dentre um conjunto de cartas de mesmo título, discrimina a carta a que jogada pertence
    let cardId = ( function () {
      // Identificadores
      var sourceRace = source.content.typeset.race,
          sourceDeck = ( source.deck ?? source.summoner.deck ),
          sameTitleBeings = !source.isToken ?
            sourceDeck.cards.beings.filter( being => source.content.title == being.content.title ) :
            sourceDeck.cards.reduce(
              ( accumulator, current ) => accumulator.concat( current.summons?.filter( token => source.content.title == token.content.title ) ?? [] ), []
            );

      // Retorna posição do ente alvo ante os demais de mesmo título
      return sameTitleBeings.indexOf( source ) + 1;
    } )();

    // Atribuição do nome
    this.name = `${ moveParity }-${ source.name }-${ cardId }-${ this.name }`;

    // Atribuição do nome de exibição
  }
}

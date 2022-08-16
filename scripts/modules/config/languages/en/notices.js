// Módulos
import * as m from '../../../../modules.js';

( function () {
  // Apenas executa módulo caso sua língua seja a do jogo
  if( m.languages.current != 'en' ) return;

  // Identificadores
  const notices = m.languages.notices = {};

  // Para textos em modais
  notices.getModalText = function ( textName, config = {} ) {
    // Retorna texto relacionado ao nome passado
    switch( textName ) {
      // Modal para notificação de alcance do limite de conjuntos de baralhos montados
      case 'deck-set-limit-reached':
        return 'You have reached the limit of built decks. To build a new one, you must first remove an old one, through the deck viewing screen.';
      // Modal para atribuir custo de mana de canalizações
      case 'assign-mana-cost': {
        // Identificadores
        let modalText = 'Assign the mana for the magic channeling';

        // Adiciona adendo sobre ônus de polaridade, se aplicável
        if( config.polarityBurden ) modalText += ', disregarding the polarity burden';

        // Ajusta final do texto
        modalText += '.';

        // Retorna texto
        return modalText;
      };
      // Texto do campo de inserção da modal para atribuir custo de mana de canalizações
      case 'assign-mana-cost-placeholder':
        return config.isPersistent ?
          `Multiples of ${ config.minMana } only, up to ${ config.maxMana }` : `Digits only, between ${ config.minMana } and ${ config.maxMana }`;
      // Modal para seleção de um equipamento embutido
      case 'select-embedded-equipment':
        return 'Select the target embedded equipment.';
      // Modal para seleção do vinculante de um equipamento
      case 'select-equipment-attacher':
        return 'Select the attacher for the target equipment.';
      // Modal para confirmação de saída da tela de partidas
      case 'exit-match-screen':
        return 'Do you really want to leave the current match?';
      // Modal para confirmação do [salvamento/edição] de um conjunto de baralhos
      case 'confirm-deck-set-saving': {
        // Identificadores
        let { decksSet, isNewDeck } = config,
            confirmationText = 'You still have ';

        // Itera por conjunto de baralhos
        for( let deck of decksSet ) {
          // Identificadores
          let [ cardsAmount, coinsAmount ] = [ deck.constructor.maxCards - deck.cards.length, deck.coins.max - deck.coins.spent ];

          // Filtra baralhos que não atendem aos critérios de confirmação
          if( deck.cards.length >= deck.constructor.maxCards || coinsAmount < 50 ) continue;

          // Ajusta texto de confirmação
          confirmationText +=
            `${ coinsAmount } coins to spend with ${ ( cardsAmount == 1 ? '' : 'up to ' ) + cardsAmount + ( cardsAmount == 1 ? ' card' : ' cards' ) } in the ` +
            `${ m.languages.keywords.getDeck( deck.type ).toLowerCase() } and `;
        }

        // Ajusta final do texto de confirmação
        confirmationText = confirmationText.replace( / and $/, `. Do you really want to finish ${ isNewDeck ? 'building' : 'editing' } the deck set?` );

        // Retorna texto de confirmação
        return confirmationText;
      };
      // Modal para nomeação de um conjunto de baralhos
      case 'name-deck-set':
        return `Set the name of this ${ config.isDeckSet ? 'deck set' : 'deck' }.`;
      // Texto do campo de inserção da modal para nomeação de um conjunto de baralhos
      case 'name-deck-set-placeholder':
        return `Latin letters and digits only`;
      // Modal notificando [salvamento/edição] de um conjunto de baralhos
      case 'deck-set-saved': {
        // Identificadores
        let modalText = config.isDeckSet ? 'Deck set ' : 'Deck ';

        // Acrescenta corpo do texto a ser retornado
        modalText += config.isNewDeck ?
          'saved. From now on you can find it on the matchmaking screen and on the deck viewing screen.' : 'edited.';

        // Retorna texto
        return modalText;
      };
      // Modal para confirmação de remoção de um conjunto de baralhos
      case 'confirm-deck-set-removal':
        return 'Do you really want to remove from your built decks this deck?';
      default:
        return m.languages.defaultFallback;
    }
  }
} )();

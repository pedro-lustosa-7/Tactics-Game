// Módulos
import * as m from '../../../../modules.js';

( function () {
  // Apenas executa módulo caso sua língua seja a do jogo
  if( m.languages.current != 'pt' ) return;

  // Identificadores
  const notices = m.languages.notices = {};

  // Para textos em modais
  notices.getModalText = function ( textName, config = {} ) {
    // Retorna texto relacionado ao nome passado
    switch( textName ) {
      // Modal para notificação de alcance do limite de conjuntos de baralhos montados
      case 'deck-set-limit-reached':
        return 'Alcançaste o limite de baralhos montados. Para montares um novo, antes deves remover um antigo, através da tela de visualização de baralhos.';
      // Modal para atribuir custo de mana de canalizações
      case 'assign-mana-cost': {
        // Identificadores
        let modalText = 'Atribui o mana para a canalização da magia';

        // Adiciona adendo sobre ônus de polaridade, se aplicável
        if( config.polarityBurden ) modalText += ', desconsiderando o ônus de polaridade';

        // Ajusta final do texto
        modalText += '.';

        // Retorna texto
        return modalText;
      };
      // Texto do campo de inserção da modal para atribuir custo de mana de canalizações
      case 'assign-mana-cost-placeholder':
        return config.isPersistent ?
          `Apenas múltiplos de ${ config.minMana }, até ${ config.maxMana }` : `Apenas dígitos, entre ${ config.minMana } e ${ config.maxMana }`;
      // Modal para seleção de um equipamento embutido
      case 'select-embedded-equipment':
        return 'Seleciona o equipamento embutido alvo.';
      // Modal para seleção do vinculante de um equipamento
      case 'select-equipment-attacher':
        return 'Seleciona o vinculante para o equipamento alvo.';
      // Modal para confirmação de saída da tela de partidas
      case 'exit-match-screen':
        return 'Realmente desejas abandonar a partida atual?';
      // Modal para confirmação do [salvamento/edição] de um conjunto de baralhos
      case 'confirm-deck-set-saving': {
        // Identificadores
        let { decksSet, isNewDeck } = config,
            confirmationText = 'Ainda tens ';

        // Itera por conjunto de baralhos
        for( let deck of decksSet ) {
          // Identificadores
          let [ cardsAmount, coinsAmount ] = [ deck.constructor.maxCards - deck.cards.length, deck.coins.max - deck.coins.spent ];

          // Filtra baralhos que não atendem aos critérios de confirmação
          if( deck.cards.length >= deck.constructor.maxCards || coinsAmount < 50 ) continue;

          // Ajusta texto de confirmação
          confirmationText +=
            `${ coinsAmount } moedas para gastar com ${ ( cardsAmount == 1 ? '' : 'até ' ) + cardsAmount + ( cardsAmount == 1 ? ' carta' : ' cartas' ) } no ` +
            `${ m.languages.keywords.getDeck( deck.type ).toLowerCase() } e `;
        }

        // Ajusta final do texto de confirmação
        confirmationText = confirmationText.replace( / e $/, `. Realmente desejas concluir a ${ isNewDeck ? 'montagem' : 'edição' }?` );

        // Retorna texto de confirmação
        return confirmationText;
      };
      // Modal para nomeação de um conjunto de baralhos
      case 'name-deck-set':
        return `Define o nome deste ${ config.isDeckSet ? 'conjunto de baralhos' : 'baralho' }.`;
      // Texto do campo de inserção da modal para nomeação de um conjunto de baralhos
      case 'name-deck-set-placeholder':
        return `Apenas letras latinas e dígitos`;
      // Modal notificando [salvamento/edição] de um conjunto de baralhos
      case 'deck-set-saved': {
        // Identificadores
        let modalText = config.isDeckSet ? 'Conjunto de baralhos ' : 'Baralho ';

        // Acrescenta corpo do texto a ser retornado
        modalText += config.isNewDeck ?
          'salvo. Doravante podes o encontrar na tela de criação de partidas e na tela de visualização de baralhos.' : 'editado.';

        // Retorna texto
        return modalText;
      };
      // Modal para confirmação de remoção de um conjunto de baralhos
      case 'confirm-deck-set-removal':
        return 'Realmente desejas remover de teus baralhos montados esse baralho?';
      default:
        return m.languages.defaultFallback;
    }
  }
} )();

// Módulos
import * as m from '../../../../modules.js';

( function () {
  // Apenas executa módulo caso sua língua seja a do jogo
  if( m.languages.current != 'en' ) return;

  // Identificadores
  const snippets = m.languages.snippets = {};

  // Propriedades iniciais
  defineProperties: {
    // Baralhos pré-montados
    snippets.prebuiltDecks = function ( deckName ) {
      // Identifica baralho a ser retornado a partir do nome passado
      switch( deckName ) {
        case 'first-sample-main-deck':
          return 'Sample Deck 1';
        case 'second-sample-main-deck':
          return 'Sample Deck 2';
        default:
          return m.languages.defaultFallback;
      }
    }

    // Título de características
    snippets.traitsCaption = ( raceName ) =>
      `${ m.languages.keywords.getRace( raceName ) } ${ m.languages.keywords.getMisc( 'trait', { plural: true } ) }`;

    // Ordem
    snippets.order = () => 'Order';

    // Mínimo
    snippets.min = () => 'Minimum';

    // Máximo
    snippets.max = () => 'Maximum';

    // Usuário de testes
    snippets.testUser = () => 'Test User';

    // Jogadas concluídas
    snippets.finishedMoves = () => 'Finished Moves';

    // Jogadas não concluídas
    snippets.unfinishedMoves = () => 'Unfinished Moves';

    // Pontos transitivos
    snippets.transitivePoints = () => 'Transitive points';

    // Pontos intransitivos
    snippets.intransitivePoints = () => 'Intransitive points';

    // Configurações
    snippets.config = () => 'Configuration';

    // Jogadas de um palco do fluxo
    snippets.rostrumMoves = ( parity ) =>
      m.languages.keywords.getParity( parity ) + ' ' + m.languages.keywords.getFlow( 'move', { plural: true } ).toLowerCase() +
      ' from controllable sources';

    // Cartas de uma atividade
    snippets.cardsFromActivity = ( activity, usage, parity ) =>
      m.languages.keywords.getParity( parity ) + ' cards ' + m.languages.keywords.getActivity( activity ).toLowerCase() + ' ' + usage;

    // Pontos de destino de um jogador
    snippets.playerFatePoints = ( parity ) =>
      m.languages.keywords.getParity( parity ) + ' ' + m.languages.keywords.getMisc( 'fatePoints', { plural: true } ).toLowerCase();
  }
} )();

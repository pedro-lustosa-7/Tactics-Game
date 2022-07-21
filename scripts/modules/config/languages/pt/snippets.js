// Módulos
import * as m from '../../../../modules.js';

( function () {
  // Apenas executa módulo caso sua língua seja a do jogo
  if( m.languages.current != 'pt' ) return;

  // Identificadores
  const snippets = m.languages.snippets = {};

  // Propriedades iniciais
  defineProperties: {
    // Baralhos pré-montados
    snippets.prebuiltDecks = function ( deckName ) {
      // Identifica baralho a ser retornado a partir do nome passado
      switch( deckName ) {
        case 'first-sample-main-deck':
          return 'Baralho de Amostra 1';
        case 'second-sample-main-deck':
          return 'Baralho de Amostra 2';
        default:
          return m.languages.defaultFallback;
      }
    }

    // Título de características
    snippets.traitsCaption = ( raceName ) =>
      `${ m.languages.keywords.getMisc( 'trait', { plural: true } ) } de ${ m.languages.keywords.getRace( raceName, { plural: true } ) }`;

    // Ordem
    snippets.order = () => 'Ordem';

    // Mínimo
    snippets.min = () => 'Mínimo';

    // Máximo
    snippets.max = () => 'Máximo';

    // Jogadas concluídas
    snippets.completedMoves = () => 'Jogadas concluídas';

    // Jogadas não concluídas
    snippets.uncompletedMoves = () => 'Jogadas não concluídas';

    // Pontos transitivos
    snippets.transitivePoints = () => 'Pontos transitivos';

    // Pontos intransitivos
    snippets.intransitivePoints = () => 'Pontos intransitivos';

    // Configurações
    snippets.config = () => 'Configurações';

    // Usuário de testes
    snippets.testUser = () => 'Usuário de Testes';

    // Jogadas de um palco do fluxo
    snippets.rostrumMoves = ( parity ) =>
      m.languages.keywords.getFlow( 'move', { plural: true } ) + ' ' + m.languages.keywords.getParity( parity, { plural: true } ).toLowerCase() +
      ' de fontes controláveis';

    // Cartas de uma atividade
    snippets.cardsFromActivity = ( activity, usage, parity ) =>
      'Cartas ' + m.languages.keywords.getActivity( activity, { plural: true, feminine: true } ).toLowerCase() + ' ' + usage +
      m.languages.keywords.getParity( parity, { plural: true } ).toLowerCase();

    // Pontos de destino de um jogador
    snippets.playerFatePoints = ( parity ) =>
      m.languages.keywords.getMisc( 'fatePoints' )[0] + m.languages.keywords.getMisc( 'fatePoints', { plural: true } ).slice( 1 ).toLowerCase() + ' ' +
      m.languages.keywords.getParity( parity, { plural: true } ).toLowerCase();
  }
} )();

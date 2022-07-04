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
    snippets.min = () => 'Min';

    // Máximo
    snippets.max = () => 'Max';
  }
} )();

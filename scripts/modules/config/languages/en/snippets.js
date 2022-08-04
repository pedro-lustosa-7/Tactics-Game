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

    // Nome de uma jogada
    snippets.moveName = ( moveId, source, cardId ) =>
      m.languages.keywords.getFlow( 'move' ) + ( moveId == 1 ? '' : ' ' + moveId ) + ' of ' +
      ( source.isToken || source.content.stats.command ? '' : source.content.designation.subtitle + ' ' ) + source.content.designation.title +
      ( cardId == 1 ? '' : ' ' + cardId );

    // Tipo de Dano
    snippets.damageType = ( damageType ) => `${ m.languages.keywords.getDamage( damageType ) } Damage`;

    // Tipo de Resistência
    snippets.resistanceType = ( resistanceType ) => `${ m.languages.keywords.getDamage( resistanceType ) } Resistance`;

    // Algo de
    snippets.somethingFrom = ( thing, source ) => `${ thing } from ${ source }`;

    // Ordem
    snippets.order = () => 'Order';

    // Mínimo
    snippets.min = () => 'Minimum';

    // Máximo
    snippets.max = () => 'Maximum';

    // Base
    snippets.base = () => 'Base';

    // Fonte
    snippets.source = () => 'Source';

    // Dinâmico
    snippets.dynamic = () => 'Dynamic';

    // Usuário de testes
    snippets.testUser = () => 'Test User';
  }
} )();

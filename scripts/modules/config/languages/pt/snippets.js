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

    // Nome de uma jogada
    snippets.moveName = ( moveId, source, cardId ) =>
      m.languages.keywords.getFlow( 'move' ) + ( moveId == 1 ? '' : ' ' + moveId ) + ' de ' +
      ( source.isToken || source.content.stats.command ? '' : source.content.designation.subtitle + ' ' ) + source.content.designation.title +
      ( cardId == 1 ? '' : ' ' + cardId );

    // Tipo de Dano
    snippets.damageType = ( damageType ) => `Dano de ${ m.languages.keywords.getDamage( damageType ) }`;

    // Tipo de Resistência
    snippets.resistanceType = ( resistanceType ) => `Resistência contra ${ m.languages.keywords.getDamage( resistanceType ) }`;

    // Algo de
    snippets.somethingFrom = ( thing, source ) => `${ thing } de ${ source }`;

    // Ordem
    snippets.order = () => 'Ordem';

    // Mínimo
    snippets.min = () => 'Mínimo';

    // Máximo
    snippets.max = () => 'Máximo';

    // Base
    snippets.base = () => 'Base';

    // Fonte
    snippets.source = () => 'Fonte';

    // Dinâmico
    snippets.dynamic = () => 'Dinâmico';

    // Usuário de testes
    snippets.testUser = () => 'Usuário de Testes';
  }
} )();

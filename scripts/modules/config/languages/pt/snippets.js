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
    snippets.getPrebuiltDeck = function ( deckName ) {
      // Identifica baralho a ser retornado a partir do nome passado
      switch( deckName ) {
        case 'first-sample':
          return 'Baralho de Amostra 1';
        case 'second-sample':
          return 'Baralho de Amostra 2';
        default:
          return m.languages.defaultFallback;
      }
    }

    // Ações
    snippets.getAction = function ( actionName ) {
      // Identifica ação a ser retornada a partir do nome passado
      switch( actionName ) {
        case 'acknowledge':
          return 'OK';
        case 'agree':
          return 'Sim';
        case 'disagree':
          return 'Não';
        case 'submit':
          return 'Submeter';
        case 'save':
          return 'Salvar';
        case 'edit':
          return 'Editar';
        case 'copy':
          return 'Copiar';
        case 'rename':
          return 'Renomear';
        case 'remove':
          return 'Remover';
        case 'back':
          return 'Voltar';
        default:
          return m.languages.defaultFallback;
      }
    }

    // Ação atual que ente está acionando
    snippets.getBeingCurrentAction = function ( action ) {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( action instanceof m.GameAction );

      // Identifica texto a ser retornado em função do nome da ação passada
      switch( action.name ) {
        case 'action-engage':
          return `Engajando em ${ action.target.name }`;
        case 'action-disengage':
          return `Desengajando para ${ action.target.name.replace( /^.+-/g, '' ) }`;
        case 'action-channel': {
          // Identificadores
          let [ spell, spellTarget ] = [ action.target, action.target.target ];

          return `Canalizando ${ spell.content.designation.title } (Em ${ spell.slot.name.replace( /.+-/, '' ) }` + ( spellTarget ? (
            `; alvo é ${ spellTarget.content?.designation?.title ?? spellTarget.name }` + ( spellTarget.slot ? `, em ${ spellTarget.slot.name }` : '' )
          ) : '' ) + ')';
        }
        case 'action-sustain': {
          // Identificadores
          let [ spell, spellTarget ] = [ action.target, action.target.target ];

          return `Sustentando ${ spell.content.designation.title } (Em ${ spell.slot.name.replace( /.+-/, '' ) }` + ( spellTarget ? (
            `; alvo é ${ spellTarget.content?.designation?.title ?? spellTarget.name }` + ( spellTarget.slot ? `, em ${ spellTarget.slot.name }` : '' )
          ) : '' ) + ')';
        }
        default:
          return '';
      }
    }

    // Nome de uma jogada
    snippets.getMoveName = ( moveId, source, cardId ) =>
      m.languages.keywords.getFlow( 'move' ) + ( moveId == 1 ? '' : ' ' + moveId ) + ' de ' +
      ( source.isToken || source.content.stats.command ? '' : source.content.designation.subtitle + ' ' ) + source.content.designation.title +
      ( cardId == 1 ? '' : ' ' + cardId );

    // Tipo de Dano
    snippets.getDamageType = ( damageType ) => `Dano de ${ m.languages.keywords.getDamage( damageType ) }`;

    // Tipo de Resistência
    snippets.getResistanceType = ( resistanceType ) => `Resistência contra ${ m.languages.keywords.getDamage( resistanceType ) }`;

    // Algo de
    snippets.getSomethingFrom = ( source, thing = '' ) => thing ? `${ thing } de ${ source }` : `De ${ source }`;

    // Algo em
    snippets.getSomethingIn = ( location, thing = '' ) => thing ? `${ thing } em ${ location }` : `Em ${ location }`;

    // Ordem
    snippets.order = 'Ordem';

    // Mínimo
    snippets.min = 'Mínimo';

    // Máximo
    snippets.max = 'Máximo';

    // Base
    snippets.base = 'Base';

    // Fonte
    snippets.source = 'Fonte';

    // Embutido
    snippets.embedded = 'Embutido';

    // Dinâmico
    snippets.dynamic = 'Dinâmico';

    // Usuário de testes
    snippets.testUser = 'Usuário de Testes';
  }
} )();

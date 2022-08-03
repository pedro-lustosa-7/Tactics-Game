// Módulos
import * as m from '../../../../modules.js';

( function () {
  // Apenas executa módulo caso sua língua seja a do jogo
  if( m.languages.current != 'en' ) return;

  // Identificadores
  const components = m.languages.components = {};

  // Propriedades iniciais
  defineProperties: {
    // Para a tela de carregamento
    components.loadingScreen = function () {
      return {
        loading: 'Loading...',
        start: 'Start'
      };
    }

    // Para o menu da tela de abertura
    components.openingMenu = function () {
      return {
        learn: 'Learn',
        manual: 'Manual',
        videos: 'Videos',
        play: 'Play',
        decks: 'Decks',
        view: 'View',
        build: 'Build',
        config: 'Configuration',
        languages: 'Languages',
        shortcuts: 'Shortcuts',
        back: 'Back'
      };
    }

    // Para a tela de partidas
    components.matchScreen = function () {
      return {
        // Texto para ícone do menu de configurações
        configIcon: 'Configuration',
        // Texto para ícone de jogadas
        getRostrumMoves: ( parity ) =>
          m.languages.keywords.getParity( parity ) + ' ' + m.languages.keywords.getFlow( 'move', { plural: true } ).toLowerCase() +
          ' from controllable sources',
        // Texto sobre quantidade de jogadas concluídas
        getFinishedMoves: ( moves ) =>
          'Finished moves:\n' + moves.reduce( ( accumulator, current ) => accumulator += `  ${ current.displayName }\n`, '' ),
        // Texto sobre quantidade de jogadas não concluídas
        getUnfinishedMoves: ( moves ) =>
          'Unfinished moves:\n' + moves.reduce( ( accumulator, current ) => accumulator += `  ${ current.displayName }\n`, '' ),
        // Texto sobre quantidade de cartas por atividade
        getCardsFromActivity: ( activity, usage, parity ) =>
          m.languages.keywords.getParity( parity ) + ' cards ' + m.languages.keywords.getActivity( activity ).toLowerCase() + ' ' + usage,
        // Texto para ícone de pontos de destino
        getFatePointsDescription: ( parity ) =>
          m.languages.keywords.getParity( parity ) + ' ' + m.languages.keywords.getMisc( 'fatePoints', { plural: true } ).toLowerCase(),
        // Texto sobre quantidade de pontos de destino de dado jogador
        getFatePointsValue: ( currentFate ) =>
          `Transitive points: ${ currentFate.transitive }\n` +
          `Intransitive points: ${ currentFate.intransitive }`
      };
    }

    // Para o menu de configurações da tela de partidas
    components.matchConfigMenu = function () {
      return {
        exit: 'Exit'
      };
    }

    // Para a tabela de baralhos montados
    components.builtDecksTable = function () {
      return {
        caption: 'Built Decks Table',
        name: 'Name',
        created: 'Created Date',
        modified: 'Modified Date',
        matches: 'Matches',
        wins: 'Wins',
        draws: 'Draws',
        losses: 'Losses',
        disconnects: 'Disconnects'
      };
    }

    // Para as molduras de cartas
    components.cardFrame = function ( sourceCard ) {
      // Identificadores
      var frameData = {},
          getFrameData = sourceCard instanceof m.Being ? getBeingData :
                         sourceCard instanceof m.Equipment ? getEquipmentData :
                         sourceCard instanceof m.Magic ? getMagicData : null;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( sourceCard instanceof m.Card );

      // Popula dados da moldura em função do tipo primitivo da carta alvo
      getFrameData();

      // Retorna dados da moldura
      return frameData;

      // Retorna dados de entes
      function getBeingData() {
        // Identificadores
        var { typeset: cardTypeset, stats: cardStats } = sourceCard.content,
            [ cardAttributes, cardFighting, cardChanneling ] = [ cardStats.attributes, cardStats.combativeness.fighting, cardStats.combativeness.channeling ],
            cardEffectivity = cardStats.effectivity;

        // Texto suspenso para seção de ambientes
        frameData.environment = sourceCard.summoner ?
          `Summoned by ${ sourceCard.summoner.content.designation.title } at ${ sourceCard.summoner.slot.name }` +
          ( sourceCard.isOwned ? ' (Belonging)' : '' ) : '';

        // Encerra execução da função caso ente não seja um humanoide
        if( !( sourceCard instanceof m.Humanoid ) ) return;

        // Texto suspenso para cabeçalho de raça
        frameData.traitCaption =
          `${ m.languages.keywords.getRace( cardTypeset.race ) } ${ m.languages.keywords.getMisc( 'trait', { plural: true } ) }`;

        // Operação para definição do texto suspenso da seção de contagem de peso
        frameData.getWeightScore = ( weightScore, sourceTitle ) => `${ weightScore } from ${ sourceTitle }\n`;

      }

      // Retorna dados de equipamentos
      function getEquipmentData() {

      }

      // Retorna dados de magias
      function getMagicData() {

      }
    }

    // Tabela de atalhos de uma tela
    components.shortcutsTable = function ( screenName ) {
      return {
        caption: `${ m.languages.keywords.getScreen( screenName ) } Shortcuts`,
        operation: 'Operation',
        trigger: 'Trigger',
        combinations: 'Combinations',
        body: this.screenShortcuts()[ screenName ] ?? []
      };
    }

    // Descrição dos atalhos de telas
    components.screenShortcuts = function () {
      return {
        // Atalhos da tela de partidas
        'match-screen': [
          {
            description: '[Release/Suspend] the flow',
            trigger: '"Enter" key',
            combinations: []
          }, {
            description: 'Move up the stage in the flow display',
            trigger: '"Up Arrow" key',
            combinations: []
          }, {
            description: 'Move down the stage in the flow display',
            trigger: '"Down Arrow" key',
            combinations: []
          }, {
            description: 'Manipulate frame on the odd reserve',
            trigger: '"1" key',
            combinations: [
              { description: 'Toggle visibility' },
              { description: 'Toggle focus', shiftKey: true, altKey: true },
              { description: 'Toggle stats component', ctrlKey: true },
              { description: 'Toggle effects component', shiftKey: true },
              { description: 'Toggle command component', ctrlKey: true, shiftKey: true }
            ]
          }, {
            description: 'Manipulate frame on the even reserve',
            trigger: '"2" key',
            combinations: [
              { description: 'Toggle visibility' },
              { description: 'Toggle focus', shiftKey: true, altKey: true },
              { description: 'Toggle stats component', ctrlKey: true },
              { description: 'Toggle effects component', shiftKey: true },
              { description: 'Toggle command component', ctrlKey: true, shiftKey: true }
            ]
          }, {
            description: 'Manipulate frame on the odd field grid',
            trigger: '"3" key',
            combinations: [
              { description: 'Toggle visibility' },
              { description: 'Toggle focus', shiftKey: true, altKey: true },
              { description: 'Toggle stats component', ctrlKey: true },
              { description: 'Toggle effects component', shiftKey: true },
              { description: 'Toggle command component', ctrlKey: true, shiftKey: true }
            ]
          }, {
            description: 'Manipulate frame on the even field grid',
            trigger: '"4" key',
            combinations: [
              { description: 'Toggle visibility' },
              { description: 'Toggle focus', shiftKey: true, altKey: true },
              { description: 'Toggle stats component', ctrlKey: true },
              { description: 'Toggle effects component', shiftKey: true },
              { description: 'Toggle command component', ctrlKey: true, shiftKey: true }
            ]
          }, {
            description: 'Show only cards in the target activity',
            trigger: '"5" key (While holding down)',
            combinations: [
              { description: 'Suspended' },
              { description: 'Active', ctrlKey: true },
              { description: 'Withdrawn', shiftKey: true },
              { description: 'Ended', ctrlKey: true, shiftKey: true }
            ]
          }, {
            description: 'Show only cards related to the one over which the cursor is',
            trigger: '"6" key (While holding down)',
            combinations: [
              { description: 'Belonged' },
              { description: 'Attached', ctrlKey: true },
              { description: 'In use', shiftKey: true }
            ]
          }, {
            description: 'Toggle card designation visibility',
            trigger: '"9" key',
            combinations: [
              { description: 'In the pools' },
              { description: 'In the field', ctrlKey: true },
              { description: 'In the frames', shiftKey: true },
              { description: 'In all components', ctrlKey: true, shiftKey: true }
            ]
          }, {
            description: 'Manipulate screen settings',
            trigger: '"0" key',
            combinations: [
              { description: 'Show shortcuts' }
            ]
          }, {
            description: 'Exit screen',
            trigger: '"Esc" key',
            combinations: []
          }
        ],
        // Atalhos da tela de montagem de baralhos
        'deck-building-screen': [
          {
            description: 'Manipulate card filters in the visible bar',
            trigger: 'Left click',
            combinations: [
              { description: 'Toggle filter clicked' },
              { description: 'Activate filters from the clicked filter set other than that one', ctrlKey: true }
            ]
          }, {
            description: 'Navigate to previous cards in the visible list',
            trigger: '"Left Arrow" key',
            combinations: [
              { description: 'Move 1 card' },
              { description: 'Move 6 cards', ctrlKey: true }
            ]
          }, {
            description: 'Navigate to next cards in the visible list',
            trigger: '"Right Arrow" key',
            combinations: [
              { description: 'Move 1 card' },
              { description: 'Move 6 cards', ctrlKey: true }
            ]
          }, {
            description: 'Manipulate left card frame',
            trigger: '"1" key',
            combinations: [
              { description: 'Toggle focus', shiftKey: true, altKey: true },
              { description: 'Toggle stats component', ctrlKey: true },
              { description: 'Toggle effects component', shiftKey: true },
              { description: 'Toggle command component', ctrlKey: true, shiftKey: true }
            ]
          }, {
            description: 'Manipulate deck frame',
            trigger: '"2" key',
            combinations: [
              { description: 'Toggle side deck component', ctrlKey: true },
              { description: 'Toggle validation component', shiftKey: true }
            ]
          }, {
            description: 'Manipulate right card frame',
            trigger: '"3" key',
            combinations: [
              { description: 'Toggle focus', shiftKey: true, altKey: true },
              { description: 'Toggle stats component', ctrlKey: true },
              { description: 'Toggle effects component', shiftKey: true },
              { description: 'Toggle command component', ctrlKey: true, shiftKey: true }
            ]
          }, {
            description: 'Clear card filters in the visible bar',
            trigger: '"4" key',
            combinations: [
              { description: 'All' },
              { description: 'First set', ctrlKey: true },
              { description: 'Second set', shiftKey: true },
              { description: 'Third set', altKey: true }
            ]
          }, {
            description: 'Toggle card designation visibility',
            trigger: '"9" key',
            combinations: [
              { description: 'In the lists', ctrlKey: true },
              { description: 'In the frames', shiftKey: true },
              { description: 'In all components', ctrlKey: true, shiftKey: true }
            ]
          }, {
            description: 'Manipulate screen settings',
            trigger: '"0" key',
            combinations: [
              { description: 'Show shortcuts' },
              { description: 'Change layout', ctrlKey: true }
            ]
          }, {
            description: 'Exit screen',
            trigger: '"Esc" key',
            combinations: []
          }
        ],
        // Atalhos da tela de visualização de baralhos
        'deck-viewing-screen': [
          {
            description: 'In the deck table, edit selected deck',
            trigger: '"Enter" key',
            combinations: []
          }, {
            description: 'In the deck table, remove selected deck',
            trigger: '"Delete" key',
            combinations: []
          }, {
            description: 'In the deck table, manipulate row above the one selected',
            trigger: '"Up Arrow" key',
            combinations: [
              { description: 'Select row' },
              { description: 'Move selected row to that position', ctrlKey: true }
            ]
          }, {
            description: 'In the deck table, manipulate row below the one selected',
            trigger: '"Down Arrow" key',
            combinations: [
              { description: 'Select row' },
              { description: 'Move selected row to that position', ctrlKey: true }
            ]
          }, {
            description: 'In the deck table, manipulate first row',
            trigger: '"Home" key',
            combinations: [
              { description: 'Select row' },
              { description: 'Move selected row to that position', ctrlKey: true }
            ]
          }, {
            description: 'In the deck table, manipulate last row',
            trigger: '"End" key',
            combinations: [
              { description: 'Select row' },
              { description: 'Move selected row to that position', ctrlKey: true }
            ]
          }, {
            description: 'Manipulate card frame',
            trigger: '"1" key',
            combinations: [
              { description: 'Toggle stats component', ctrlKey: true },
              { description: 'Toggle effects component', shiftKey: true },
              { description: 'Toggle command component', ctrlKey: true, shiftKey: true }
            ]
          }, {
            description: 'Manipulate deck frame',
            trigger: '"2" key',
            combinations: [
              { description: 'Toggle side deck component', ctrlKey: true }
            ]
          }, {
            description: 'Toggle card designation visibility',
            trigger: '"9" key',
            combinations: [
              { description: 'In the frames', shiftKey: true }
            ]
          }, {
            description: 'Manipulate screen settings',
            trigger: '"0" key',
            combinations: [
              { description: 'Show shortcuts' }
            ]
          }, {
            description: 'Exit screen',
            trigger: '"Esc" key',
            combinations: []
          }
        ]
      };
    }
  }
} )();

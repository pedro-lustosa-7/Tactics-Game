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

    // Para as listas de cartas
    components.cardsList = function () {
      return {
        price: 'Price',
        mainDeckCoins: 'Available coins for the main deck'
      };
    }

    // Para a tela de visualização de baralhos
    components.deckViewingScreen = function () {
      return {
        deckTable: {
          caption: 'Table of Built Decks',
          name: 'Name',
          created: 'Created Date',
          modified: 'Modified Date',
          matches: 'Matches',
          wins: 'Wins',
          draws: 'Draws',
          losses: 'Losses',
          disconnects: 'Disconnects'
        },
        moveUpArrow: 'Move up row.',
        moveDownArrow: 'Move down row.',
        backArrow: 'Go back to the opening screen.'
      };
    }

    // Para as molduras de cartas
    components.cardFrame = function ( sourceCard ) {
      // Identificadores
      var frameData = {},
          getFrameData = sourceCard instanceof m.Being ? getBeingData :
                         sourceCard instanceof m.Item ? getItemData :
                         sourceCard instanceof m.Spell ? getSpellData : null;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( sourceCard instanceof m.Card );

      // Popula dados da moldura em função do tipo primitivo da carta alvo
      getFrameData();

      // Adiciona à moldura operação para popular dados dos textos suspensos na seção de vinculados
      frameData.getAttachment = function ( attachment ) {
        // Identificadores
        var attachmentText = '',
            subAttachments = Object.values( attachment.attachments ).flat().filter( subAttachment => subAttachment instanceof m.Card );

        // Inicia linha de texto suspenso com descritor de obra-prima, se aplicável
        if( attachment.content.typeset.grade == 'masterpiece' ) attachmentText += `${ m.languages.keywords.getItemGrade( 'masterpiece' ) } `;

        // Adiciona título de alvo
        attachmentText += attachment.content.designation.title;

        // Inclui adendo sobre origem de alvo
        attachmentText += attachment.isEmbedded ? ` (Embedded` : ` (In ${ attachment.slot.name.slice( attachment.slot.name.indexOf( '-' ) + 1 ) }`;

        // Inclui vinculados de alvo, se existentes
        if( subAttachments.length ) {
          // Inicia frase sobre vinculados
          attachmentText += '; with ';

          // Acrescenta nome de vinculados
          attachmentText += subAttachments.map( subAttachment =>
            ( subAttachment.isEmbedded ? 'embedded ' : '' ) +
            subAttachment.content.designation.title.toLowerCase() +
            ( subAttachment.isEmbedded ? '' : ` in ${ subAttachment.slot.name.slice( subAttachment.slot.name.indexOf( '-' ) + 1 ) }` )
          ).join( ', ' );
        }

        // Encerra adendo e texto sobre vinculado atual
        return attachmentText += ')\n';
      }

      // Adiciona à moldura trecho que indica autoria da ilustração do componente de temática
      frameData.artist = `Illustration made by ${ m.data.creators.getImageArtist( sourceCard.content.image ) }`;

      // Retorna dados da moldura
      return frameData;

      // Retorna dados de entes
      function getBeingData() {
        // Identificadores
        var cardTypeset = sourceCard.content.typeset;

        // Texto suspenso para seção de ambientes
        frameData.environment = sourceCard.summoner ?
          `Summoned by ${ sourceCard.summoner.content.designation.title } in ${ sourceCard.summoner.slot.name }` +
          ( sourceCard.isOwned ? ' (Belonging)' : '' ) : '';

        // Encerra execução da função caso ente não seja um humanoide
        if( !( sourceCard instanceof m.Humanoid ) ) return;

        // Texto suspenso para cabeçalho de raça
        frameData.traitCaption =
          `${ m.languages.keywords.getRace( cardTypeset.race ) } ${ m.languages.keywords.getMisc( 'trait', { plural: true } ) }`;

        // Texto suspenso para valores do mana de sendas
        frameData.manaAmount = {
          path: 'Path Mana', total: 'Total Mana'
        };
      }

      // Retorna dados de equipamentos
      function getItemData() {
        // Identificadores
        var sourceAttacher = sourceCard.attacher,
            sourceOwner = ( function () {
              // Identificadores
              let sourceOwner = sourceAttacher;

              // Busca ente a que pertence o equipamento
              while( sourceOwner && !( sourceOwner instanceof m.Being ) ) sourceOwner = sourceOwner.attacher;

              // Retorna dono
              return sourceOwner;
            } )();

        // Texto suspenso para seção de alvo
        frameData.target =
          !sourceCard.isToAttach ? 'Unattachable' : !sourceAttacher ? 'Attachable' : sourceAttacher == sourceOwner ?
            `Owned by ${ sourceOwner.content.designation.title } in ${ sourceOwner.slot.name }` : (
              `Owned by ${ sourceOwner.content.designation.title } in ${ sourceOwner.slot.name }\n` +
              `Attached to ${ sourceAttacher.content.designation.title } in ${ sourceAttacher.slot?.name ?? sourceOwner.slot.name }`
            );
      }

      // Retorna dados de magias
      function getSpellData() {
        // Identificadores
        var [ sourceAttacher, sourceOwner ] = [ sourceCard.attacher, sourceCard.channeler ];

        // Texto suspenso para seção de alvo
        frameData.target = (
          ( sourceOwner ? `Owned by ${ sourceOwner.content.designation.title } in ${ sourceOwner.slot.name }` : '' ) +
          ( sourceAttacher ?
              `\nAttached to ${ sourceAttacher.content.designation.title } in ${ sourceAttacher.slot?.name ?? sourceAttacher.summoner.slot.name }` :
              sourceCard.isToAttach ? '\nAttachable' : '\nUnattachable'
          )
        ).trimStart();

        // Texto suspenso para seção de polaridade
        frameData.oppositeSpell = sourceCard.oppositeSpell ? `Opposite spell: ${ new sourceCard.oppositeSpell().content.designation.title }` : '';

        // Textos suspensos para seção do custo de fluxo
        frameData.flowCosts = {
          channeling: 'Segments for channeling', sustaining: 'Segments for sustaining'
        };

        // Textos suspensos para seção do custo de mana
        frameData.manaCosts = {
          minChanneling: 'Minimum channeling cost', maxChanneling: 'Maximum channeling cost',
          sustainingCost: 'Sustaining cost', maxUsageCost: 'Maximum usage cost'
        };
      }
    }

    // Para as molduras de baralhos
    components.deckFrame = function () {
      return {
        getSubtitle: ( minCards, maxCards ) => minCards ? `choose between ${ minCards } and ${ maxCards } cards` : `choose up to ${ maxCards } cards`,
        availableCoins: 'Available coins',
        totalCoins: 'Total coins',
        spentCoins: 'Spent coins',
        invalidDeck: 'Invalid deck',
        validation: {
          getIsValidText: ( isDeckSet ) => 'Valid ' + ( isDeckSet ? 'deck set' : 'deck' ) + '.',
          getMinDeckCards: function ( invalidEntries ) {
            // Identificadores
            var validationText = 'It is required to add at least ';

            // Itera por entradas inválidas
            for( let entry of invalidEntries ) {
              // Identificadores
              let [ deckType, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText += `${ amount } ${ amount == 1 ? 'card' : 'cards' } to the ${ m.languages.keywords.getDeck( deckType ).toLowerCase() } and `;
            }

            // Remove conjunção final, e retorna texto resultante
            return validationText = validationText.replace( / and $/, '.' );
          },
          getMaxDeckCards: function ( invalidEntries ) {
            // Identificadores
            var validationText = 'There ';

            // Itera por entradas inválidas
            for( let entry of invalidEntries ) {
              // Identificadores
              let [ deckType, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText +=
                `${ amount == 1 ? 'is' : 'are' } ${ amount } excess ${ amount == 1 ? 'card' : 'cards' } in the ` +
                `${ m.languages.keywords.getDeck( deckType ).toLowerCase() } and `;
            }

            // Remove conjunção final, e retorna texto resultante
            return validationText = validationText.replace( / and $/, '.' );
          },
          getMaxCoinsSpent: function ( invalidKeys ) {
            // Identificadores
            var validationText = 'The amount of coins spent ';

            // Itera por chaves inválidas
            for( let key of invalidKeys ) {
              // Identificadores
              let deckType = key;

              // Ajusta texto de validação
              validationText += `in the ${ m.languages.keywords.getDeck( deckType ).toLowerCase() } and `;
            }

            // Remove conjunção final, e retorna texto resultante
            return validationText = validationText.replace( / and $/, ' is greater than the maximum allowed.' );
          },
          getMaxSameCards: () => 'One or more cards have exceeded their availability limit.',
          getCommandCards: function ( validationType, invalidData ) {
            // Identificadores
            var validationText = validationType == 'minCommandCards' ? 'It is required to add to the main deck at least: ' : 'It is required to remove: ',
                { race = {}, roleType = {}, experienceLevel = {}, grade = {}, constraints = [] } = invalidData[ validationType ],
                [ raceEntries, roleEntries, experienceEntries, gradeEntries ] = [
                  Object.entries( race ), Object.entries( roleType ), Object.entries( experienceLevel ), Object.entries( grade )
                ];

            // Itera por tipos primitivos inválidos
            for( let primitiveType of [ 'creature', 'item', 'spell' ] ) {
              // Identificadores
              let amount = invalidData[ validationType ][ primitiveType ];

              // Filtra tipos primitivos válidos
              if( !amount ) continue;

              // Ajusta texto de validação
              validationText += `${ amount } ${ m.languages.keywords.getPrimitiveType( primitiveType, { plural: amount != 1 } ).toLowerCase() }; `;
            }

            // Itera por entradas de raças inválidas
            for( let entry of raceEntries ) {
              // Identificadores
              let [ target, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText += `${ amount } ${ m.languages.keywords.getRace( target, { plural: amount != 1 } ).toLowerCase() }; `;
            }

            // Itera por entradas de tipos de atuação inválidas
            for( let entry of roleEntries ) {
              // Identificadores
              let [ target, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText += `${ amount } ${ m.languages.keywords.getRoleType( target, { person: true, plural: amount != 1 } ).toLowerCase() }; `;
            }

            // Itera por entradas de níveis de experiência inválidos
            for( let entry of experienceEntries ) {
              // Identificadores
              let [ target, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText +=
                `${ amount } ${ m.languages.keywords.getExperienceLevel( target ).toLowerCase() } ` +
                `${ m.languages.keywords.getPrimitiveType( 'creature', { plural: amount != 1 } ).toLowerCase() }; `;
            }

            // Itera por entradas de categorias de equipamento inválidas
            for( let entry of gradeEntries ) {
              // Identificadores
              let [ target, amount ] = [ entry[ 0 ], entry[ 1 ] ];

              // Ajusta texto de validação
              validationText += `${ amount } ${ m.languages.keywords.getItemGrade( target, { plural: amount != 1 } ).toLowerCase() }; `;
            }

            // Itera por superescopos com restrições especiais inválidas
            for( let superScope of constraints ) {
              // Ajusta texto de validação
              validationText +=
                `${ m.languages.keywords.getPrimitiveType( superScope ).toLowerCase() } cards that violate special restrictions; `;
            }

            // Remove pontuação final, e retorna texto resultante
            return validationText = validationText.replace( /; $/, '.' );
          }
        }
      };
    }

    // Para a moldura de escolha do comandante
    components.commanderFrame = function () {
      return {
        title: 'Choose the Commander',
        subtitle: 'with a double click'
      };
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

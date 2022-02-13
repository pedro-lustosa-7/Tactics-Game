// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderTheMagnate = function ( config = {} ) {
  // Iniciação de propriedades
  CommanderTheMagnate.init( this );

  // Superconstrutor
  m.Dwarf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let command = this.content.stats.command;

    // De comandante
    command.setScopes( {
      creature: {
        total: { min: 5, max: 10 },
        race: {
          human: { max: 2 },
          dwarf: { max: 4 },
          halfing: { max: 2 },
          gnome: { max: 2 },
          goblin: { max: 2 },
          ogre: { max: 1 }
        },
        roleType: {
          melee: { min: 2, max: 6 },
          ranged: { max: 4 },
          magical: { max: 4 }
        },
        experienceLevel: {
          2: { max: 3 },
          3: { max: 10 },
          4: { max: 10 }
        }
      },
      equipment: {
        total: { min: 6, max: 24 },
        grade: {
          ordinary: { max: 24 },
          masterpiece: { max: 24 },
          artifact: { max: 24 },
          relic: { max: 2 }
        }
      },
      magic: {
        total: { max: 18 }
      }
    } );
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CommanderTheMagnate.init = function ( commander ) {
    // Chama 'init' ascendente
    m.Dwarf.init( commander );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( commander instanceof CommanderTheMagnate );

    // Atribuição de propriedades iniciais

    /// Nome
    commander.name = 'commander-the-magnate';

    // Atribuição de propriedades de 'content'
    let content = commander.content;

    /// Título
    content.title = 'O Magnata';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph =
      'O ditado é que o Magnata foi um dos primeiros a impulsionar relações comerciais entre a superfície e o subterrâneo, e disso fez sua fortuna. ' +
      'Poucos conhecem seu nome, mas ainda menos conhecem outro referido como magnata.\n\n' +
      'Afamado como o anão mais rico que já existiu, o Magnata financia guerras por capricho, e pode contratar levas de mercenários ao estalar dos dedos.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'civilian';

    // Atribuição de propriedades de 'content.typeset.experience'
    let experience = content.typeset.experience;

    /// Categoria
    experience.grade = 'commander';

    // Atribuição de propriedades de 'content.stats'
    let stats = content.stats;

    /// Comando
    stats.command = {};

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Ações
    effects.actions.push( {
      // Efeitos a serem ativados quando carta for adicionada a um baralho
      execute: ( card ) => m.events.deckChangeEnd.add.add( card, function ( eventData ) {
        // Acrescenta moedas ao valor máximo de seu baralho principal
        eventData.deck.coins.max += 1500;

        // Nulifica moedas máximas do baralho coadjuvante, se aplicável
        if( eventData.deck.sideDeck ) eventData.deck.sideDeck.coins.max = 0;
      } ),
      executeOn: 'creation'
    }, {
      // Efeitos a serem ativados quando carta for removida de um baralho
      execute: ( card ) => m.events.deckChangeEnd.remove.add( card, function ( eventData ) {
        // Reduz moedas do valor máximo do baralho principal em que estava
        eventData.deck.coins.max -= 1500;

        // Restaura moedas máximas do baralho coadjuvante para seu valor base
        if( eventData.deck.sideDeck ) eventData.deck.sideDeck.coins.max = eventData.deck.sideDeck.coins.base;
      } ),
      executeOn: 'creation'
    } );

    /// Descrição
    effects.description =
      'Ganhas 1.500 moedas adicionais para a montagem do baralho principal, mas não podes usar um baralho coadjuvante.\n\n' +
      'Ao início de arranjos: este comandante é colocado em tua reserva, irreversivelmente alheado; defines, então, um ente teu como o novo comandante de teu baralho na partida atual.';
  }

  // Ordem inicial das variações desta carta na grade
  CommanderTheMagnate.gridOrder = m.data.cards.commanders.push( CommanderTheMagnate );
}

/// Propriedades do protótipo
CommanderTheMagnate.prototype = Object.create( m.Dwarf.prototype, {
  // Construtor
  constructor: { value: CommanderTheMagnate }
} );

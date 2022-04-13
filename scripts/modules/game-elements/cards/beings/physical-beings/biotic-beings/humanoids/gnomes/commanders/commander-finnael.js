// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderFinnael = function ( config = {} ) {
  // Iniciação de propriedades
  CommanderFinnael.init( this );

  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let command = this.content.stats.command,
        fighting = this.content.stats.combativeness.fighting;

    // De comandante

    /// Escopos do comando
    command.setScopes( {
      creature: {
        total: { min: 7, max: 9 },
        race: {
          dwarf: { min: 4, max: 6 },
          gnome: { min: 3, max: 5 }
        },
        roleType: {
          melee: { min: 2, max: 4 },
          ranged: { min: 0, max: 2 },
          magical: { min: 2, max: 4 }
        },
        experienceLevel: {
          1: { max: 9 },
          2: { max: 9 },
          3: { max: 9 },
          4: { max: 9 }
        }
      },
      equipment: {
        total: { min: 10, max: 12 },
        grade: {
          ordinary: { max: 12 },
          masterpiece: { max: 12 },
          artifact: { max: 12 },
          relic: { min: 0, max: 2 }
        }
      },
      magic: {
        total: { min: 10, max: 12 }
      }
    } );

    /// Moedas disponíveis
    Object.assign( command.availableCoins, {
      mainDeck: 3250, sideDeck: 1080
    } );

    // De lutador

    /// Habilidades
    fighting.increase( 3, 'crossbow' );
    fighting.increase( 1, 'sword' );

    /// Armas
    this.equip( new m.WeaponDefaultCrossbow( { size: 'small' } ) );
    this.equip( new m.WeaponFalchion( { size: 'small' } ) );

    /// Trajes
    this.equip( new m.GarmentGambeson( { size: 'small' } ) );
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CommanderFinnael.init = function ( commander ) {
    // Chama 'init' ascendente
    m.Gnome.init( commander );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( commander instanceof CommanderFinnael );

    // Atribuição de propriedades iniciais

    /// Nome
    commander.name = 'commander-finnael';

    // Atribuição de propriedades de 'content'
    let content = commander.content;

    /// Título
    content.title = 'Finnael';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph =
      'Finnael integra uma próspera civilização, cujos assentamentos ponteiam uma cordilheira com diversas jazidas de minerais preciosos. ' +
      'Lá, anões e gnomos convivem de modo igualitário e simbiótico, em que os primeiros se encarregam de ofícios que demandam rigor, e os últimos, dos que demandam inventividade.\n\n' +
      'No comando de um batalhão fronteiriço, cabe a Finnael repelir invasores que cobiçam as riquezas de assentamentos próximos.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'crossbowman';

    // Atribuição de propriedades de 'content.typeset.experience'
    let experience = content.typeset.experience;

    /// Categoria
    experience.grade = 'commander';

    /// Nível
    experience.level = 2;

    // Atribuição de propriedades de 'content.stats'
    let stats = content.stats;

    /// Comando
    stats.command = {};

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em batalhas, és derrotado caso estejas sem [anões/gnomos] ativos.';
  }

  // Ordem inicial das variações desta carta na grade
  CommanderFinnael.gridOrder = m.data.cards.commanders.push( CommanderFinnael );
}

/// Propriedades do protótipo
CommanderFinnael.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: CommanderFinnael }
} );

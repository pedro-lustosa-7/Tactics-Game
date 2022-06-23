// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderGaspar = function ( config = {} ) {
  // Iniciação de propriedades
  CommanderGaspar.init( this );

  // Superconstrutor
  m.Human.call( this, config );

  // Testes de estatísticas
  stats: {
    let commander = this,
        command = this.content.stats.command,
        fighting = this.content.stats.combativeness.fighting;

    // De comandante

    /// Escopos do comando
    command.setScopes( {
      creature: {
        total: { min: 8, max: 10, constraint: {
          check: ( ...cards ) => cards.every( card =>
            card.content.typeset.experience.level != 4 ||
            ( card.content.typeset.race == 'dwarf' && card.content.typeset.role.type == 'melee' && ( !card.deck || !commander.deck?.cards.some(
              deckCard => deckCard != card && deckCard.content.typeset.race == 'dwarf' && deckCard.content.typeset.experience.level == 4
            ) ) ) ||
            ( card.content.typeset.race == 'elf' && card.content.typeset.role.type == 'magical' && ( !card.deck || !commander.deck?.cards.some(
              deckCard => deckCard != card && deckCard.content.typeset.race == 'elf' && deckCard.content.typeset.experience.level == 4
            ) ) )
          ),
          description:
            'Obrigatórios ' + m.languages.keywords.getRoleType( 'melee', { person: true } ).toLowerCase() + ' ' +
            m.languages.keywords.getRace( 'dwarf' ).toLowerCase() + ' de ' + m.languages.keywords.getExperienceLevel( 4 ).toLowerCase() + ' e ' +
            m.languages.keywords.getRoleType( 'magical', { person: true } ).toLowerCase() + ' ' + m.languages.keywords.getRace( 'elf' ).toLowerCase() + ' de ' +
            m.languages.keywords.getExperienceLevel( 4 ).toLowerCase() + '.'
        } },
        race: {
          human: { min: 1, max: 3 },
          elf: { min: 2, max: 4 },
          dwarf: { min: 2, max: 4 }
        },
        roleType: {
          melee: { min: 2, max: 4 },
          ranged: { min: 1, max: 4 },
          magical: { min: 2, max: 4 }
        },
        experienceLevel: {
          1: { max: 8 },
          2: { max: 8 },
          3: { max: 8 },
          4: { min: 2, max: 2 }
        }
      },
      equipment: {
        total: { min: 4, max: 17 },
        grade: {
          ordinary: { max: 17 },
          masterpiece: { max: 17 },
          artifact: { max: 17 },
          relic: { max: 2 }
        }
      },
      magic: {
        total: { min: 4, max: 17 }
      }
    } );

    /// Moedas disponíveis
    Object.assign( command.availableCoins, {
      mainDeck: 3000, sideDeck: 1000
    } );

    // De lutador

    /// Habilidades
    fighting.increase( 6, 'bow' );
    fighting.increase( 4, 'sword' );

    /// Armas
    this.equip( new m.WeaponLongbow( { grade: 'masterpiece' } ) );
    this.equip( new m.WeaponBastardSword() );

    /// Trajes
    this.equip( new m.GarmentPlateArmor() );
    this.equip( new m.GarmentGambeson() );
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CommanderGaspar.init = function ( commander ) {
    // Chama 'init' ascendente
    m.Human.init( commander );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( commander instanceof CommanderGaspar );

    // Atribuição de propriedades iniciais

    /// Nome
    commander.name = 'commander-gaspar';

    // Atribuição de propriedades de 'content'
    let content = commander.content;

    //// Título
    content.title = 'Gaspar';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph =
      'A serviço de uma civilização humana, Gaspar é um general de ampla experiência que, em conjunto com Baltazar – um campeão de um clã anão – e Mélquier – um sábio canalizador elfo –, foi escolhido para cocomandar um regimento fruto de uma aliança militar entre um amalgamado de nações humanas, anãs e élficas.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'bowman';

    // Atribuição de propriedades de 'content.typeset.experience'
    let experience = content.typeset.experience;

    /// Categoria
    experience.grade = 'commander';

    /// Nível
    experience.level = 4;

    // Atribuição de propriedades de 'content.stats'
    let stats = content.stats;

    /// Comando
    stats.command = {};

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'A remoção deste comandante não te derrota enquanto tiveres ao menos 1 tropa de nível 4.';
  }

  // Ordem inicial das variações desta carta na grade
  CommanderGaspar.gridOrder = m.data.cards.commanders.push( CommanderGaspar );
}

/// Propriedades do protótipo
CommanderGaspar.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: CommanderGaspar }
} );

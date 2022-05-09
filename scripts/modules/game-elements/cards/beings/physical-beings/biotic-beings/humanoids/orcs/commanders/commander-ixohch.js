// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderIxohch = function ( config = {} ) {
  // Iniciação de propriedades
  CommanderIxohch.init( this );

  // Superconstrutor
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let command = this.content.stats.command,
        { fighting, channeling } = this.content.stats.combativeness,
        { paths } = channeling;

    // De comandante

    /// Escopos do comando
    command.setScopes( {
      creature: {
        total: { min: 9, max: 11, constraint: {
          check: ( ...cards ) => cards.every( card => card.content.typeset.experience.level != 4 || card.content.typeset.race == 'orc' ),
          description:
            'Sem criaturas de ' + m.languages.keywords.getExperienceLevel( 4 ).toLowerCase() + ' outras que ' +
            m.languages.keywords.getRace( 'orc', { plural: true } ).toLowerCase() + '.'
        } },
        race: {
          orc: { min: 4, max: 8 },
          goblin: { min: 2, max: 4 },
          ogre: { min: 1, max: 3 }
        },
        roleType: {
          melee: { min: 4, max: 8 },
          ranged: { max: 4 },
          magical: { min: 2, max: 4 }
        },
        experienceLevel: {
          1: { max: 11 },
          2: { max: 11 },
          3: { max: 11 },
          4: { max: 6 }
        }
      },
      equipment: {
        total: { max: 6 },
        grade: {
          ordinary: { max: 6 },
          masterpiece: { max: 6 },
          artifact: { max: 2 },
          relic: { max: 1 }
        }
      },
      magic: {
        total: { min: 12, max: 20 }
      }
    } );

    /// Moedas disponíveis
    Object.assign( command.availableCoins, {
      mainDeck: 3000, sideDeck: 1000
    } );

    // De lutador

    /// Habilidades
    fighting.increase( 4, 'axe' );

    /// Armas
    this.equip( new m.WeaponBattleAxe( { grade: 'masterpiece' } ) );

    // De canalizador
    [ paths.faoth.polarity, paths.faoth.skill ] = [ 'negative', 3 ];

    // Definição de configurações finais de canalização
    channeling.close();
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CommanderIxohch.init = function ( commander ) {
    // Chama 'init' ascendente
    m.Orc.init( commander );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( commander instanceof CommanderIxohch );

    // Atribuição de propriedades iniciais

    /// Nome
    commander.name = 'commander-ixohch';

    // Atribuição de propriedades de 'content'
    let content = commander.content;

    /// Título
    content.title = 'Ixohch';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph =
      'Ao [dormir/meditar], Ixohch, via o que reputa como visões de Mllk – o deus local da purificação –, vê um futuro em que todos os orques, acuados pelo imperialismo de povos citadinos, uniram-se para reivindicar suas terras e vidas. ' +
      'Anos proferindo tais visões a sua tribo o transitaram de guerreiro a profeta.\n\n' +
      'Ele, então, conseguiu alistar tribos vizinhas para uma marcha às terras civilizadas, sob um exército alcunhado de A Grande Horda.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'axeman';

    // Atribuição de propriedades de 'content.typeset.experience'
    let experience = content.typeset.experience;

    /// Categoria
    experience.grade = 'commander';

    /// Nível
    experience.level = 3;

    // Atribuição de propriedades de 'content.stats'
    let stats = content.stats;

    /// Comando
    stats.command = {};

    // Atribuição de propriedades de 'content.stats.combativeness'
    let combativeness = stats.combativeness;

    /// Habilidade de canalização
    combativeness.channeling = {};

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Para cada humanoide do oponente que removeres, ganhas 1 ponto de destino: intransitivo, se esse humanoide for um orque, goblin ou ogro; transitivo, do contrário.\n\n' +
      'Paradas de combate ofensivas tuas têm um modificador de ataque estático igual à diferença entre os pontos de destino atuais teus e do oponente.';
  }

  // Ordem inicial das variações desta carta na grade
  CommanderIxohch.gridOrder = m.data.cards.commanders.push( CommanderIxohch );
}

/// Propriedades do protótipo
CommanderIxohch.prototype = Object.create( m.Orc.prototype, {
  // Construtor
  constructor: { value: CommanderIxohch }
} );

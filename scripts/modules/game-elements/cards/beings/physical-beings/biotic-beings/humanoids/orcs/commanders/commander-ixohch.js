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
    command.setScopes( {
      creature: {
        race: {
          orc: { min: 4 },
          goblin: { min: 2, max: 4 },
          ogre: { min: 1, max: 3 },
          human: { max: 0 },
          elf: { max: 0 },
          dwarf: { max: 0 },
          halfing: { max: 0 },
          gnome: { max: 0 }
        },
        roleType: {
          melee: { min: 5, max: 8 },
          ranged: { max: 4 },
          magical: { min: 2, max: 4 }
        },
        total: { min: 9, max: 12, constraint: {
          check: ( ...cards ) => cards.every( card => card.content.typeset.experience.level != 4 || card.content.typeset.race == 'orc' ),
          description:
            'Sem criaturas de ' + m.displayTexts.getExperienceLevel( 4 ).toLowerCase() + ' outras que ' +
            m.displayTexts.getRace( 'orc', { plural: true } ).toLowerCase() + '.'
        } }
      },
      equipment: {
        grade: {
          artifact: { max: 2 },
          relic: { max: 0 }
        },
        total: { max: 6 }
      }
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
      'Ao [dormir/meditar], Ixohch, via o que reputa como visões de Mllku – o deus local da renovação –, vê um futuro em que todos os orques, acuados pelo imperialismo de povos citadinos, uniram-se para reivindicar suas terras e vidas. ' +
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
      'Magias de Faoth do oponente têm seus efeitos desabilitados enquanto sua potência atual for menor ou igual ao dobro de teus pontos de destino.';
  }

  // Ordem inicial das variações desta carta na grade
  CommanderIxohch.gridOrder = m.data.cards.commanders.push( CommanderIxohch );
}

/// Propriedades do protótipo
CommanderIxohch.prototype = Object.create( m.Orc.prototype, {
  // Construtor
  constructor: { value: CommanderIxohch }
} );

// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderWimis = function ( config = {} ) {
  // Iniciação de propriedades
  CommanderWimis.init( this );

  // Superconstrutor
  m.Goblin.call( this, config );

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
        total: { min: 7, max: 10, constraint: {
          check: ( ...cards ) => cards.every( card =>
            ( card.content.typeset.race == 'orc' ? [ 2, 3 ] : [ 1, 2 ] ).includes( card.content.typeset.experience.level )
          ),
          description:
            'Sem ' + m.languages.keywords.getRace( 'orc', { plural: true } ).toLowerCase() + ' de ' +
            m.languages.keywords.getExperienceLevel( 1 ).toLowerCase() + '; ' +
            'sem criaturas de ' + m.languages.keywords.getExperienceLevel( 3 ).toLowerCase() + ' outras que ' +
            m.languages.keywords.getRace( 'orc', { plural: true } ).toLowerCase() + '.'
        } },
        race: {
          human: { max: 2 },
          orc: { min: 3, max: 4 },
          elf: { max: 2 },
          halfing: { max: 2 },
          ogre: { max: 1 }
        },
        roleType: {
          melee: { min: 3, max: 6 },
          ranged: { max: 3 },
          magical: { max: 3 }
        },
        experienceLevel: {
          1: { min: 3, max: 7 },
          2: { max: 7 },
          3: { max: 4 }
        }
      },
      equipment: {
        total: { max: 18 },
        grade: {
          ordinary: { max: 18 },
          masterpiece: { max: 18 },
          artifact: { max: 6 }
        }
      },
      magic: {
        total: { min: 4, max: 22 }
      }
    } );

    /// Moedas disponíveis
    Object.assign( command.availableCoins, {
      mainDeck: 2500, sideDeck: 840
    } );

    // De lutador

    /// Habilidades
    fighting.increase( 2, 'sword' );

    /// Armas
    this.equip( new m.WeaponGladius( { size: 'small' } ) );

    // De canalizador
    paths.powth.skill = 3;
    [ paths.voth.polarity, paths.voth.skill ] = [ 'negative', 3 ];

    // Definição de configurações finais de canalização
    channeling.close();
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CommanderWimis.init = function ( commander ) {
    // Chama 'init' ascendente
    m.Goblin.init( commander );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( commander instanceof CommanderWimis );

    // Atribuição de propriedades iniciais

    /// Nome
    commander.name = 'commander-wimis';

    // Atribuição de propriedades de 'content'
    let content = commander.content;

    /// Título
    content.title = 'Wimis';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph =
      'Criado na malta de um déspota implacável, lá Wimis sempre simulou subserviência para ser poupado de torturas e execuções. ' +
      'Desejando, porém, uma posição de poder, ele pactuou com um demônio, que, então, prometeu-lhe o comando de um povo mais submisso caso ele, quando oportuno, exterminasse sua malta.\n\n' +
      'Feito isso, Wimis foi levado até uma tribo orque escravista, cujo espírito guia predissera a chegada de um venerável bruxo goblin.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'warlock';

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
      'Humanoides de nível 1 teus a serem afastados pelo oponente são, ao invés disso, suspensos, conjuntamente com seus pertences e restaurando suas estatísticas para o valor base.';
  }

  // Ordem inicial das variações desta carta na grade
  CommanderWimis.gridOrder = m.data.cards.commanders.push( CommanderWimis );
}

/// Propriedades do protótipo
CommanderWimis.prototype = Object.create( m.Goblin.prototype, {
  // Construtor
  constructor: { value: CommanderWimis }
} );

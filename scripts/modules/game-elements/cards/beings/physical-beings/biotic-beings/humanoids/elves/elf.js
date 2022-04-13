// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Elf = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this,
      { attributes } = stats;

  // Superconstrutor
  m.Humanoid.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let [ roleType, fighting ] = [ typeset.role.type, stats.combativeness.fighting ];

    // Atributos

    /// Ajuste por nível de experiência
    if( typeset.experience.level == 2 ) {
      if( roleType == 'melee' ) {
        attributes.increase( 1, 'agility' );
        attributes.decrease( 2, 'will' );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 1, 'agility' );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 2, 'agility' );
      }
    }

    /// Definição dos valores originais dos atributos
    Object.oAssignByCopy( attributes.base, attributes.current );

    // Combatividade

    /// De lutador

    //// Ajuste de habilidades
    for( let weapon of [ 'sword', 'bow' ] ) fighting.increase( 1, weapon );

    //// Definição dos valores originais das habilidades de luta
    fighting.setBaseSkill();
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Elf.init = function ( elf ) {
    // Chama 'init' ascendente
    m.Humanoid.init( elf );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( elf instanceof Elf );

    // Atribuição de propriedades de 'content.typeset'
    let typeset = elf.content.typeset;

    /// Raça
    typeset.race = 'elf';

    /// Tamanho
    typeset.size = 'medium';

    // Atribuição de propriedades de 'content.traits'
    let traits = elf.content.traits;

    /// Inserção de características
    Object.assign( traits, {
      // Maestria Arcana – Implementado via 'triggerArcaneMastery'
      arcaneMastery: {
        // Nome
        name: 'arcane-mastery',
        // Título
        title: 'Maestria Arcana',
        // Descrição
        description: 'Ao montar baralhos, o preço de magias é reduzido em 5 moedas por nível de sua senda detido por elfos no baralho alvo, até uma redução máxima de 60 moedas por senda ou um preço mínimo de 5 moedas.'
      },
      // Empunhadura Exímia
      dexterousWielding: {
        // Nome
        name: 'dexterous-wielding',
        // Título
        title: 'Empunhadura Exímia',
        // Descrição
        description: 'Elfos não sofrem penalidades de empunhadura relativas a equipamentos [multimanuais/em mãos inábeis].'
      }
    } );

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = elf.content.stats.attributes.current;

    /// Vida
    currentAttributes.health = 32;

    /// Iniciativa
    currentAttributes.initiative = 5;

    /// Vigor
    currentAttributes.stamina = 4;

    /// Agilidade
    currentAttributes.agility = 7;

    /// Vontade
    currentAttributes.will = 8;

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
    let currentNaturalManeuvers = elf.content.stats.effectivity.maneuvers.natural.current;

    /// Ataques
    currentNaturalManeuvers.attacks.push( {
      name: 'unarmed',
      staticModifier: 0,
      damage: {
        blunt: 2
      },
      recovery: 3,
      range: 'M2'
    } );

    /// Defesas
    currentNaturalManeuvers.defenses.push( {
      name: 'dodge',
      staticModifier: 0,
      recovery: 0
    } );
  },

  // Ativação do efeito da característica 'arcaneMastery'
  Elf.triggerArcaneMastery = function ( deck, magics = deck.cards.magics ) {
    // Identificadores
    var elfChannelers = deck.cards.beings.filter( being => being.content.typeset.race == 'elf' && being.content.stats.combativeness.channeling ),
        coinsToReduce = {};

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( deck instanceof m.Deck && magics instanceof Array );
      m.oAssert( magics.every( magic => magic instanceof m.Magic ) );
    }

    // Define moedas a serem reduzidas por senda
    for( let path of [ 'metoth', 'enoth', 'powth', 'voth', 'faoth' ] )
      coinsToReduce[ path ] = Math.min(
        elfChannelers.reduce( ( accumulator, current ) => accumulator += current.content.stats.combativeness.channeling.paths[ path ].skill, 0 ) * 5, 60
      );

    // Ajusta valor atual de magias passadas segundo quantidade de elfos atualmente no baralho alvo com nível na senda da magia, até valor mínimo de 5
    for( let magic of magics )
      magic.coins.current = Math.max( magic.coins.base - coinsToReduce[ magic.content.typeset.path ], 5 );
  }
}

/// Propriedades do protótipo
Elf.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Elf }
} );

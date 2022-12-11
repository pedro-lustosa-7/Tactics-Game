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

    /// Inserção inicial das características
    Object.assign( traits, {
      // Maestria Arcana – Implementado via método local 'triggerArcaneMastery'
      arcaneMastery: {
        name: 'arcane-mastery'
      },
      // Empunhadura Exímia
      dexterousWielding: {
       name: 'dexterous-wielding'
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
  Elf.triggerArcaneMastery = function ( deck ) {
    // Identificadores
    var deckSpells = deck.cards.spells,
        elfChannelers = deck.cards.beings.filter( being => being instanceof Elf && being.content.stats.combativeness.channeling ),
        totalCredits = 0,
        creditsByPath = {};

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( deck instanceof m.Deck );

    // Define créditos atuais por senda
    for( let path of [ 'metoth', 'enoth', 'powth', 'voth', 'faoth' ] )
      creditsByPath[ path ] = elfChannelers.reduce(
        ( accumulator, current ) => accumulator += current.content.stats.combativeness.channeling.paths[ path ].skill, 0
      ) * 10;

    // Define créditos totais de magias
    totalCredits = Object.values( creditsByPath ).reduce( ( accumulator, current ) => accumulator += current, 0 );

    // Itera por magias do baralho
    for( let spell of deckSpells ) {
      // Ajusta preço atual da magia alvo, enquanto igual a seu preço base menos a quantidade de créditos restantes, até o valor mínimo de 0
      spell.coins.current = Math.max( spell.coins.base - creditsByPath[ spell.content.typeset.path ], 0 );

      // Ajusta quantidade de créditos restantes, enquanto igual a seu valor atual menos o preço base da magia alvo, até o valor mínimo de 0
      creditsByPath[ spell.content.typeset.path ] = Math.max( creditsByPath[ spell.content.typeset.path ] - spell.coins.base, 0 );
    }

    // Registra quantidade restante de créditos de magias
    Object.assign( deck.credits.spells, creditsByPath );

    // Atualiza quantidade de créditos gastos
    deck.credits.spent += totalCredits - Object.values( creditsByPath ).reduce( ( accumulator, current ) => accumulator += current, 0 );
  }
}

/// Propriedades do protótipo
Elf.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Elf }
} );

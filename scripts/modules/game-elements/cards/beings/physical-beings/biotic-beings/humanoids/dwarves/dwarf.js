// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Dwarf = function ( config = {} ) {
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
        attributes.decrease( 1, 'will' );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 1, 'will' );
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
    for( let weapon of [ 'spear', 'shield' ] ) fighting.increase( 1, weapon );

    //// Definição dos valores originais das habilidades de luta
    fighting.setBaseSkill();
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Dwarf.init = function ( dwarf ) {
    // Chama 'init' ascendente
    m.Humanoid.init( dwarf );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( dwarf instanceof Dwarf );

    // Atribuição de propriedades de 'content.typeset'
    let typeset = dwarf.content.typeset;

    /// Raça
    typeset.race = 'dwarf';

    /// Tamanho
    typeset.size = 'medium';

    // Atribuição de propriedades de 'content.traits'
    let traits = dwarf.content.traits;

    /// Inserção de características
    Object.assign( traits, {
      // Produção Engenhosa – Implementado via 'triggerIngeniousCraftsmanship'
      ingeniousCraftsmanship: {
        // Nome
        name: 'ingenious-craftsmanship',
        // Título
        title: 'Produção Engenhosa',
        // Descrição
        description: 'Ao montar baralhos, o valor de equipamentos é reduzido em 10 moedas por anão no baralho alvo, até uma redução máxima de 60 moedas ou um custo mínimo de 5 moedas.'
      },
      // Essência Antimágica
      antimagicEssence: {
        // Nome
        name: 'antimagic-essence',
        // Título
        title: 'Essência Antimágica',
        // Descrição
        description: 'Anões não podem ser o alvo direto de magias de [Enoth/Voth] com potência menor do que 6.'
      }
    } );

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = dwarf.content.stats.attributes.current;

    /// Vida
    currentAttributes.health = 40;

    /// Iniciativa
    currentAttributes.initiative = 4;

    /// Vigor
    currentAttributes.stamina = 8;

    /// Agilidade
    currentAttributes.agility = 4;

    /// Vontade
    currentAttributes.will = 6;

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
    let currentNaturalManeuvers = dwarf.content.stats.effectivity.maneuvers.natural.current;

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
      recovery: 3
    } );

    // Atribuição de propriedades de 'content.stats.effectivity.resistances.current'
    let currentResistances = dwarf.content.stats.effectivity.resistances.current;

    /// Resistências
    Object.assign( currentResistances, {
      // Elementais
      mana: 3
    } );
  }

  // Ativação do efeito da característica 'ingeniousCraftsmanship'
  Dwarf.triggerIngeniousCraftsmanship = function ( deck, equipments = deck.cards.equipments ) {
    // Identificadores
    var dwarvesAmount = deck.cards.beings.filter( being => being.content.typeset.race == 'dwarf' ).length,
        coinsToReduce = Math.min( dwarvesAmount * 10, 60 );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( deck instanceof m.Deck && equipments instanceof Array );
      m.oAssert( equipments.every( equipment => equipment instanceof m.Equipment ) );
    }

    // Ajusta valor atual de equipamentos segundo quantidade de anões atualmente no baralho, até valor mínimo de 5
    for( let equipment of equipments ) equipment.coins.current = Math.max( equipment.coins.base - coinsToReduce, 5 );
  }
}

/// Propriedades do protótipo
Dwarf.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Dwarf }
} );

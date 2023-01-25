// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Demon = function ( config = {} ) {
  // Iniciação de propriedades
  Demon.init( this );

  // Identificadores
  var { summoner } = config,
      { attributes, combativeness } = this.content.stats;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( summoner?.summons );
    m.oAssert( summoner.content.stats.combativeness?.channeling?.paths.voth.polarity == 'negative' );
    m.oAssert( summoner.content.stats.combativeness?.channeling?.paths.voth.skill >= 2 );
  }

  // Configurações pré-superconstrutor

  /// Ajuste na vontade atual
  attributes.current.will = summoner.content.stats.attributes.base.will;

  // Superconstrutor
  m.AstralBeing.call( this, config );

  // Configurações pós-superconstrutor

  /// Definição dos valores originais dos atributos

  //// Energia
  attributes.base.energy = 20;

  //// Outros atributos
  for( let attribute of [ 'initiative', 'power', 'will' ] ) attributes.base[ attribute ] = attributes.current[ attribute ];

  /// Definição das habilidades de luta
  m.mixinFighting.configAstralBeingManeuvers( this );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Demon.init = function ( astralBeing ) {
    // Chama 'init' ascendente
    m.AstralBeing.init( astralBeing );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( astralBeing instanceof Demon );

    // Atribuição de propriedades iniciais

    /// Nome
    astralBeing.name = 'demon';

    // Atribuição de propriedades de 'content'
    let content = astralBeing.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Raça
    typeset.race = 'demon';

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = content.stats.attributes.current;

    /// Energia
    currentAttributes.energy = 15;

    /// Iniciativa
    currentAttributes.initiative = 6;

    /// Poder
    currentAttributes.power = 5;

    // Atribuição de propriedades de 'content.stats.combativeness.fighting.weapons'
    let fightingWeapons = content.stats.combativeness.fighting.weapons;

    /// Arrebatar
    fightingWeapons.rapture = {
      name: 'rapture', raceSkill: 10, skill: 0, type: 'global'
    };

    /// Reprimir
    fightingWeapons.repress = {
      name: 'repress', raceSkill: 5, skill: 0, type: 'global'
    };

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
    let currentNaturalManeuvers = content.stats.effectivity.maneuvers.natural.current;

    /// Ataques
    currentNaturalManeuvers.attacks.push(
      new m.ManeuverRapture( {
        damage: { ether: 0 },
        range: 'G1'
      } ),
      new m.ManeuverRepress( {
        damage: { ether: 0 },
        range: 'G1'
      } )
    );

    // Atribuição de propriedades de 'content.stats.effectivity.resistances.current'
    let currentResistances = content.stats.effectivity.resistances.current;

    /// Resistências
    Object.assign( currentResistances, {
      // Astrais
      ether: 2
    } );
  }

  // Ordem inicial das variações desta carta na grade
  Demon.gridOrder = m.data.cards.creatures.push( Demon ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
Demon.prototype = Object.create( m.AstralBeing.prototype, {
  // Construtor
  constructor: { value: Demon }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Spirit = function ( config = {} ) {
  // Iniciação de propriedades
  Spirit.init( this, config.summoner );

  // Identificadores
  var { attributes } = this.content.stats;

  // Superconstrutor
  m.AstralBeing.call( this, config );

  // Configurações pós-superconstrutor

  /// Definição dos valores originais dos atributos

  //// Energia
  attributes.base.energy = 20;

  //// Outros atributos
  for( let attribute of [ 'initiative', 'power', 'will' ] ) attributes.base[ attribute ] = attributes.current[ attribute ];

  // Eventos

  /// Para atualizar habilidades e manobras do ente astral conforme variação de sua energia
  m.events.cardContentEnd.energy.add( this, m.AstralBeing.updateManeuvers, { context: m.AstralBeing } );

  /// Para atualizar danos do ente astral conforme variação de seu poder
  m.events.cardContentEnd.power.add( this, m.AstralBeing.updateDamages, { context: m.AstralBeing } );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Spirit.init = function ( astralBeing, summoner ) {
    // Chama 'init' ascendente
    m.AstralBeing.init( astralBeing, summoner );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( astralBeing instanceof Spirit );

    // Atribuição de propriedades iniciais

    /// Nome
    astralBeing.name = 'spirit';

    // Atribuição de propriedades de 'content'
    let content = astralBeing.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Raça
    typeset.race = 'spirit';

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = content.stats.attributes.current;

    /// Energia
    currentAttributes.energy = 10;

    /// Iniciativa
    currentAttributes.initiative = 4;

    /// Poder
    currentAttributes.power = summoner.content.stats.combativeness.channeling.paths.voth.skill;

    /// Vontade
    currentAttributes.will = summoner.content.stats.attributes.base.will;

    // Atribuição de propriedades de 'content.stats.combativeness.fighting.weapons'
    let fightingWeapons = content.stats.combativeness.fighting.weapons;

    /// Arrebatar
    fightingWeapons.rapture = {
      name: 'rapture',
      raceSkill: 10,
      skill: Math.floor( currentAttributes.energy / 2 ),
      type: 'global'
    };

    /// Reprimir
    fightingWeapons.repress = {
      name: 'repress',
      raceSkill: 5,
      skill: Math.ceil( currentAttributes.energy / 4 ),
      type: 'global'
    };

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
    let currentNaturalManeuvers = content.stats.effectivity.maneuvers.natural.current;

    /// Ataques
    currentNaturalManeuvers.attacks.push(
      new m.ManeuverRapture( {
        damage: { ether: currentAttributes.power },
        source: astralBeing
      } ),
      new m.ManeuverRepress( {
        damage: { ether: currentAttributes.power },
        source: astralBeing
      } )
    );
  }

  // Ordem inicial das variações desta carta na grade
  Spirit.gridOrder = m.data.cards.creatures.push( Spirit ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
Spirit.prototype = Object.create( m.AstralBeing.prototype, {
  // Construtor
  constructor: { value: Spirit }
} );

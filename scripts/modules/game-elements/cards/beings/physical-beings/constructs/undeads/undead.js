// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Undead = function ( config = {} ) {
  // Iniciação de propriedades
  Undead.init( this );

  // Identificadores
  var { caller, being } = config,
      { content, content: { typeset }, content: { stats } } = this,
      { attributes, effectivity: { maneuvers } } = stats;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( caller?.deck instanceof m.MainDeck );
    m.oAssert( caller.content.stats.combativeness.channeling.paths.voth.skill );
    m.oAssert( caller.content.stats.combativeness.channeling.paths.enoth.skill );
    m.oAssert( being instanceof m.Being );
    m.oAssert( being.activity == 'withdrawn' );
    m.oAssert( being.content.stats.attributes.base.stamina && !being.isToken );
    m.oAssert( being.deck == caller.deck );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `undead-${ being.content.typeset.race }`;

  /// Indica convocante de ente
  this.caller = caller;

  /// Indica ente moldador do morto-vivo
  this.sourceBeing = being;

  /// Conteúdo

  //// Título
  content.title = `${ m.displayTexts.getRace( being.content.typeset.race ) } ${ m.displayTexts.getRace( 'undead' ) }`;

  //// Tipagem
  typeset: {
    // Tamanho
    typeset.size = being.content.typeset.size;
  }

  //// Estatísticas
  stats: {
    // Ajuste na vida
    attributes.current.health = being.content.stats.attributes.base.health;

    // Atribuição de ataques
    maneuvers.natural.current.attacks = maneuvers.natural.current.attacks.concat( being.content.stats.effectivity.maneuvers.natural.base.attacks );
  }

  // Superconstrutor
  m.Construct.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição dos valores originais dos atributos
    Object.oAssignByCopy( attributes.base, attributes.current );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Undead.init = function ( undead ) {
    // Chama 'init' ascendente
    m.Construct.init( undead );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( undead instanceof Undead );

    // Atribuição de propriedades iniciais

    /// Indica se ente não é controlável por seu jogador
    undead.isUncontrollable = true;

    /// Indica ente moldador do morto-vivo
    undead.sourceBeing = null;

    // Atribuição de propriedades de 'content'
    let content = undead.content;

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Corpos de mortos são animados via o mesmo princípio que rege outras animações. A facilidade para, em batalhas, massificá-los e os empregar em combate os torna uma escolha comum lá.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Raça
    typeset.race = 'undead';

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = content.stats.attributes.current;

    /// Iniciativa
    currentAttributes.initiative = 1;

    /// Agilidade
    currentAttributes.agility = 1;

    // Atribuição de propriedades de 'content.stats.combativeness.fighting.weapons'
    let fightingWeapons = content.stats.combativeness.fighting.weapons;

    /// Desarmado
    fightingWeapons.unarmed = {
      name: 'unarmed', skill: 2, baseSkill: 2, type: 'melee'
    };

    // Atribuição de propriedades de 'content.stats.effectivity.conductivity'
    let conductivity = content.stats.effectivity.conductivity;

    /// Atual
    conductivity.current = 1;

    // Atribuição de propriedades de 'content.stats.effectivity.resistances.current'
    let currentResistances = content.stats.effectivity.resistances.current;

    /// Resistências
    Object.assign( currentResistances, {
      // Físicas
      pierce: 2
    } );
  }

  // Ordem inicial das variações desta carta na grade
  Undead.gridOrder = m.data.cards.creatures.push( Undead ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
Undead.prototype = Object.create( m.Construct.prototype, {
  // Construtor
  constructor: { value: Undead }
} );

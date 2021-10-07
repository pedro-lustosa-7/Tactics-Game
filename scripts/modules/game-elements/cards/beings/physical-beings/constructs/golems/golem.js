// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Golem = function ( config ) {
  // Iniciação de propriedades
  Golem.init( this );

  // Identificadores
  var { caller } = config,
      { content, content: { typeset }, content: { stats } } = this,
      { attributes } = stats;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( caller.deck instanceof m.MainDeck );

  // Atribuição de propriedades pré-superconstrutor

  /// Indica convocante de ente
  this.caller = caller;

  // Superconstrutor
  m.Construct.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição dos valores originais dos atributos
    Object.oAssign( attributes.base, attributes.current );
  }
}

/// Propriedades do construtor
Object.defineProperties( Golem, {
  // Iniciação de propriedades
  init: {
    value: function ( golem ) {
      // Chama 'init' ascendente
      m.Construct.init( golem );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( golem instanceof Golem );

      // Atribuição de propriedades iniciais

      /// Nome
      golem.name = 'golem';

      // Atribuição de propriedades de 'content'
      let content = golem.content;

      /// Título
      content.title = m.displayTexts.getRace( 'golem' );

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Após esculpidos, golens são animados através da transferência da alma de um humanoide para seu corpo. Essa alma, sem mais memórias e volição, é incapaz de outro intento senão o de servir a seu dono.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raça
      typeset.race = 'golem';

      /// Tamanho
      typeset.size = 'large';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 60;

      /// Iniciativa
      currentAttributes.initiative = 6;

      /// Agilidade
      currentAttributes.agility = 2;

      // Atribuição de propriedades de 'content.stats.combativeness.fighting.weapons'
      let fightingWeapons = content.stats.combativeness.fighting.weapons;

      /// Bater
      fightingWeapons.bash = {
        name: 'bash', skill: 5, baseSkill: 5, type: 'melee'
      };

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'bash',
        modifier: 0,
        damage: {
          concussion: 10
        },
        recovery: 3,
        range: 'M3'
      } );

      /// Defesas
      currentNaturalManeuvers.defenses.push( {
        name: 'dodge',
        modifier: 0,
        recovery: 3
      } );

      // Atribuição de propriedades de 'content.stats.effectivity.conductivity'
      let conductivity = content.stats.effectivity.conductivity;

      /// Atual
      conductivity.current = 1;

      // Atribuição de propriedades de 'content.stats.effectivity.resistances.current'
      let currentResistances = content.stats.effectivity.resistances.current;

      /// Resistências
      Object.assign( currentResistances, {
        // Físicas
        concussion: 8, pierce: Infinity, slash: 15,
        // Elementais
        fire: 5
      } );
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
Golem.prototype = Object.create( m.Construct.prototype, {
  // Construtor
  constructor: { value: Golem }
} );

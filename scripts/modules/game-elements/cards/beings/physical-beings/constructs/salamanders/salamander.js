// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Salamander = function ( config ) {
  // Identificadores
  var { summoner } = config,
      { content, content: { typeset }, content: { stats } } = this,
      { attributes, combativeness } = stats;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( summoner.deck instanceof m.MainDeck );
    m.oAssert( summoner.content.stats.combativeness.channeling.paths.voth.skill );
    m.oAssert( summoner.content.stats.combativeness.channeling.paths.powth.skill );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Indica convocante de ente
  this.caller = summoner;

  // Superconstrutor
  m.Construct.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição dos valores originais dos atributos
    Object.oAssign( attributes.base, attributes.current );

    // Ajuste na habilidade de luta
    combativeness.fighting.increase( summoner.content.stats.combativeness.channeling.paths.powth.skill, 'burn' );
  }
}

/// Propriedades do construtor
Object.defineProperties( Salamander, {
  // Iniciação de propriedades
  init: {
    value: function ( salamander ) {
      // Chama 'init' ascendente
      m.Construct.init( salamander );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( salamander instanceof Salamander );

      // Atribuição de propriedades iniciais

      /// Indica se ente é uma conjuração
      salamander.isSummoned = true;

      // Atribuição de propriedades de 'content.typeset'
      let typeset = salamander.content.typeset;

      /// Raça
      typeset.race = 'salamander';

      /// Tamanho
      typeset.size = 'medium';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = salamander.content.stats.attributes.current;

      /// Iniciativa
      currentAttributes.initiative = 5;

      /// Agilidade
      currentAttributes.agility = 7;

      // Atribuição de propriedades de 'content.stats.combativeness.fighting.weapons'
      let fightingWeapons = salamander.content.stats.combativeness.fighting.weapons;

      /// Incendiar
      fightingWeapons.burn = {
        name: 'burn', skill: 3, baseSkill: 3, type: 'melee'
      };

      // Atribuição de propriedades de 'content.stats.effectivity.resistances.current'
      let currentResistances = salamander.content.stats.effectivity.resistances.current;

      /// Resistências
      Object.assign( currentResistances, {
        // Físicas
        concussion: Infinity, pierce: Infinity, slash: Infinity,
        // Elementais
        fire: Infinity
      } );
    }
  }
} );

/// Propriedades do protótipo
Salamander.prototype = Object.create( m.Construct.prototype, {
  // Construtor
  constructor: { value: Salamander }
} );

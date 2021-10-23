// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Bear = function ( config ) {
  // Iniciação de propriedades
  Bear.init( this );

  // Superconstrutor
  m.Beast.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Bear, {
  // Iniciação de propriedades
  init: {
    value: function ( bear ) {
      // Chama 'init' ascendente
      m.Beast.init( bear );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( bear instanceof Bear );

      // Atribuição de propriedades iniciais

      /// Nome
      bear.name = 'bear';

      // Atribuição de propriedades de 'content'
      let content = bear.content;

      /// Título
      content.title = m.displayTexts.getRace( 'bear' );

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Ursos-pardos têm um porte formidável, e, quando em confrontos, lutam com suas garras e presas.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raça
      typeset.race = 'bear';

      /// Tamanho
      typeset.size = 'medium';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 44;

      /// Iniciativa
      currentAttributes.initiative = 5;

      /// Vigor
      currentAttributes.stamina = 6;

      /// Agilidade
      currentAttributes.agility = 4;

      /// Vontade
      currentAttributes.will = 1;

      // Atribuição de propriedades de 'content.stats.combativeness.fighting.weapons'
      let fightingWeapons = content.stats.combativeness.fighting.weapons;

      /// Arranhar
      fightingWeapons.scratch = {
        name: 'scratch', skill: 7, baseSkill: 7, type: 'melee'
      };

      /// Morder
      fightingWeapons.bite = {
        name: 'bite', skill: 5, baseSkill: 5, type: 'melee'
      };

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'scratch',
        modifier: 0,
        damage: {
          slash: 6
        },
        recovery: 3,
        range: 'M2'
      } );

      currentNaturalManeuvers.attacks.push( {
        name: 'bite',
        modifier: 0,
        damage: {
          pierce: 8
        },
        recovery: 3,
        range: 'M0'
      } );

      /// Defesas
      currentNaturalManeuvers.defenses.push( {
        name: 'dodge',
        modifier: 0,
        recovery: 3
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
Bear.prototype = Object.create( m.Beast.prototype, {
  // Construtor
  constructor: { value: Bear }
} );

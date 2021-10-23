// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Wolf = function ( config ) {
  // Iniciação de propriedades
  Wolf.init( this );

  // Superconstrutor
  m.Beast.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Wolf, {
  // Iniciação de propriedades
  init: {
    value: function ( wolf ) {
      // Chama 'init' ascendente
      m.Beast.init( wolf );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( wolf instanceof Wolf );

      // Atribuição de propriedades iniciais

      /// Nome
      wolf.name = 'wolf';

      // Atribuição de propriedades de 'content'
      let content = wolf.content;

      /// Título
      content.title = m.displayTexts.getRace( 'wolf' );

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Um único lobo não costuma ser uma ameaça grande para combatentes armados, mas, em números, matam com facilidade os que estiverem sem proteção.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raça
      typeset.race = 'wolf';

      /// Tamanho
      typeset.size = 'small';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 12;

      /// Iniciativa
      currentAttributes.initiative = 4;

      /// Vigor
      currentAttributes.stamina = 5;

      /// Agilidade
      currentAttributes.agility = 8;

      /// Vontade
      currentAttributes.will = 1;

      // Atribuição de propriedades de 'content.stats.combativeness.fighting.weapons'
      let fightingWeapons = content.stats.combativeness.fighting.weapons;

      /// Morder
      fightingWeapons.bite = {
        name: 'bite', skill: 5, baseSkill: 5, type: 'melee'
      };

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'bite',
        modifier: 0,
        damage: {
          pierce: 6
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
Wolf.prototype = Object.create( m.Beast.prototype, {
  // Construtor
  constructor: { value: Wolf }
} );

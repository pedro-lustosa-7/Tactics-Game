// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Swarm = function ( config ) {
  // Iniciação de propriedades
  Swarm.init( this );

  // Superconstrutor
  m.Beast.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Swarm, {
  // Iniciação de propriedades
  init: {
    value: function ( swarm ) {
      // Chama 'init' ascendente
      m.Beast.init( swarm );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( swarm instanceof Swarm );

      // Atribuição de propriedades iniciais

      /// Nome
      swarm.name = 'swarm';

      /// Indica se ente pode levitar
      swarm.isLevitable = true;

      // Atribuição de propriedades de 'maxAttachments'
      let maxAttachments = swarm.maxAttachments;

      /// Magias
      maxAttachments.magic = 0;

      // Atribuição de propriedades de 'content'
      let content = swarm.content;

      /// Título
      content.title = m.displayTexts.getRace( 'swarm' );

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Um enxame de abelhas não pode ser disperso através de armas tradicionais, e ataca incessantemente seu alvo.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raça
      typeset.race = 'swarm';

      /// Tamanho
      typeset.size = 'small';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 1;

      /// Iniciativa
      currentAttributes.initiative = 9;

      /// Vigor
      currentAttributes.stamina = 1;

      /// Agilidade
      currentAttributes.agility = 0;

      /// Vontade
      currentAttributes.will = 1;

      // Atribuição de propriedades de 'content.stats.combativeness.fighting.weapons'
      let fightingWeapons = content.stats.combativeness.fighting.weapons;

      /// Enxamear
      fightingWeapons.swarm = {
        name: 'swarm', skill: 10, baseSkill: 10, type: 'melee'
      };

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'swarm',
        modifier: 0,
        damage: {
          pierce: 1
        },
        recovery: 3,
        range: 'M0'
      } );

      // Atribuição de propriedades de 'content.stats.effectivity.conductivity'
      let conductivity = content.stats.effectivity.conductivity;

      /// Atual
      conductivity.current = 0;

      // Atribuição de propriedades de 'content.stats.effectivity.resistances.current'
      let currentResistances = content.stats.effectivity.resistances.current;

      /// Resistências
      Object.assign( currentResistances, {
        // Físicas
        concussion: Infinity, pierce: Infinity, slash: Infinity,
        // Astrais
        ether: Infinity
      } );

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Não pode ser o alvo direto de ataques e magias.\n\n' +
        'Seu ataque: não pode ser defendido; é desferido ao longo de segmentos contíguos, 1 ponto por segmento; ocupa alvos disponíveis, enquanto em andamento; atordoa o alvo quando lhe infligir ao menos 5 pontos de dano.\n\n' +
        'Ao fim de seu ataque, esta criatura é afastada.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
Swarm.prototype = Object.create( m.Beast.prototype, {
  // Construtor
  constructor: { value: Swarm }
} );

// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Humanoid = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset, stats } } = this,
      { attributes } = stats;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( Humanoid.raceNames.includes( typeset.race ) );
    m.oAssert( [ 'commander', 'rookie', 'regular', 'veteran', 'elite', 'novice', 'disciple', 'adept', 'master' ].includes( typeset.experience.grade ) );
    m.oAssert( [
      'civilian', 'maceman', 'swordsman', 'axeman', 'spearman', 'slingman', 'bowman', 'crossbowman', 'theurge', 'warlock', 'wizard', 'sorcerer'
    ].includes( typeset.role.name ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Imagem, se ainda não atribuída
  content.image ||= `${ typeset.race }-${ typeset.role.name }`;

  //// Tipagem
  typeset: {
    let { role } = typeset;

    // Disponibilidade
    typeset.availability = ( function () {
      switch( typeset.experience.level ) {
        case 0:
        case 1:
          return 4;
        case 2:
          return 3;
        case 3:
          return 2;
        case 4:
          return 1;
      }
    } )();

    // Tipo de atuação
    role.type = ( function () {
      switch( role.name ) {
        case 'civilian':
        case 'maceman':
        case 'swordsman':
        case 'axeman':
        case 'spearman':
          return 'melee';
        case 'slingman':
        case 'bowman':
        case 'crossbowman':
          return 'ranged';
        case 'theurge':
        case 'warlock':
        case 'wizard':
        case 'sorcerer':
          return 'magical';
      }
    } )();
  }

  //// Estatísticas
  stats: {
    let [ roleType, combativeness ] = [ typeset.role.type, stats.combativeness ];

    // Atributos
    switch( typeset.experience.level ) {
      case 0:
        for( let attribute of [ 'health', 'initiative', 'stamina', 'agility', 'will' ] ) attributes.decrease( 2, attribute );
        break;
      case 1:
        if( roleType == 'melee' ) {
          for( let attribute of [ 'initiative', 'will' ] ) attributes.decrease( 2, attribute );
        }
        else if( roleType == 'ranged' ) {
          for( let attribute of [ 'health', 'initiative', 'stamina', 'agility', 'will' ] ) attributes.decrease( 1, attribute );
        }
        else if( roleType == 'magical' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.decrease( 2, attribute );
        }
        break;
      case 2:
        if( roleType == 'melee' ) {
          attributes.increase( 1, 'health' );
          attributes.decrease( 1, 'initiative' );
        }
        else if( roleType == 'magical' ) {
          attributes.decrease( 1, 'health' );
          attributes.increase( 1, 'initiative' );
        }
        break;
      case 3:
        if( roleType == 'melee' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.increase( 1, attribute );
          attributes.decrease( 1, 'will' );
        }
        else if( roleType == 'ranged' ) {
          attributes.increase( 1, 'initiative' );
        }
        else if( roleType == 'magical' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.decrease( 1, attribute );
          attributes.increase( 2, 'initiative' );
          attributes.increase( 1, 'will' );
        }
        break;
      case 4:
        if( roleType == 'melee' ) {
          for( let attribute of [ 'health', 'stamina', 'agility' ] ) attributes.increase( 2, attribute );
        }
        else if( roleType == 'ranged' ) {
          for( let attribute of [ 'health', 'initiative', 'stamina', 'agility', 'will' ] ) attributes.increase( 1, attribute );
        }
        else if( roleType == 'magical' ) {
          for( let attribute of [ 'initiative', 'will' ] ) attributes.increase( 2, attribute );
        }
        break;
      default:
        throw new Error( 'Invalid value for content.typeset.experience.level' );
    }

    // Combatividade

    /// Para canalizadores, adiciona estatísticas de canalização
    if( combativeness.channeling ) Object.oAssignByCopy( combativeness.channeling, m.channeling.call( this ) );
  }

  /// Características
  for( let trait in content.traits ) Object.assign( content.traits[ trait ], m.languages.cards.getTrait( content.traits[ trait ].name ) );

  /// Ordem da carta em grades para não comandantes
  if( !stats.command ) this.gridOrder = this.constructor.gridOrder + typeset.experience.level - 1;

  // Superconstrutor
  m.BioticBeing.call( this, config );

  // Eventos

  /// Ajusta agilidade do humanoide em função de sua contagem de peso
  m.events.cardContentEnd.item.add( this, this.weightCount.adjustAgility, { context: this.weightCount } );
}

/// Propriedades do construtor
defineProperties: {
  // Nomes das raças
  Humanoid.raceNames = [ 'human', 'orc', 'elf', 'dwarf', 'halfling', 'gnome', 'goblin', 'ogre' ];

  // Iniciação de propriedades
  Humanoid.init = function ( humanoid ) {
    // Chama 'init' ascendente
    m.BioticBeing.init( humanoid );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( humanoid instanceof Humanoid );

    // Atribuição de propriedades iniciais

    /// Mãos
    humanoid.hands = {};

    /// Contagem de peso
    humanoid.weightCount = {};

    /// Trajes
    humanoid.garments = {};

    // Atribuição de propriedades de 'maxAttachments'
    let maxAttachments = humanoid.maxAttachments;

    /// Armas
    maxAttachments.weapon = 3;

    /// Trajes
    maxAttachments.garment = 2;

    /// Apetrechos
    maxAttachments.implement = 2;

    // Atribuição de propriedades de 'hands'
    let hands = humanoid.hands;

    /// Totais
    hands.total = 2;

    /// Disponíveis
    hands.available = hands.total;

    /// Coloca equipamento em mãos
    hands.put = function ( item, rank ) {
      // Identificadores
      var humanoidManeuvers = humanoid.content.stats.effectivity.maneuvers,
          { wielding } = item.content.typeset,
          wieldingModifier = wielding == 'two-handed' ? 2 : wielding == 'non-handed' ? 0 : 1;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( humanoid.activity == 'active' );
        m.oAssert( [ m.Weapon, m.Implement ].some( constructor => item instanceof constructor ) );
        m.oAssert( [ 'primary', 'secondary' ].includes( rank ) );
      }

      // Não coloca equipamento em mãos caso ele já esteja lá
      if( [ humanoidManeuvers.primary.source, humanoidManeuvers.secondary.source ].includes( item ) ) return false;

      // Sinaliza início da mudança de manobra
      m.events.cardContentStart.maneuver.emit( humanoid, { trigger: 'put', maneuverTarget: item } );

      // Libera mão da categoria alvo
      humanoidManeuvers[ rank ].source?.disuse();

      // Libera mão da outra categoria, caso mãos livres atuais ainda não sejam suficientes para colocar em mãos equipamento alvo
      if( this.available - wieldingModifier < 0 ) humanoidManeuvers[ rank == 'primary' ? 'secondary' : 'primary' ].source.disuse();

      // Ajustes para armas
      if( item instanceof m.Weapon ) {
        // Reajusta fonte de manobras alvo para primária caso não exista nenhum equipamento lá
        if( !humanoidManeuvers.primary.source ) rank = 'primary';

        // Reajusta posição de arma ainda usada por humanoide para que ela não seja sobrescrita pela nova
        if( rank == 'primary' && humanoidManeuvers.primary.source ) humanoidManeuvers.change( 'secondary', humanoidManeuvers.primary.source );
      }

      // Altera fonte de manobras alvo para manobras do equipamento passado
      humanoidManeuvers.change( rank, item );

      // Ajuste das manobras naturais de humanoide

      /// Para armas passadas, define-as como manobras secundárias, caso não exista um equipamento lá
      if( item instanceof m.Weapon && !humanoidManeuvers.secondary.source ) humanoidManeuvers.change( 'secondary', 'natural' )

      /// Para apetrechos passados, define-as como manobras primárias, caso não exista um equipamento lá
      else if( item instanceof m.Implement && !humanoidManeuvers.primary.source ) humanoidManeuvers.change( 'primary', 'natural' );

      // Atualiza mãos disponíveis de humanoide
      this.available -= wieldingModifier;

      // Sinaliza fim da mudança de manobra
      m.events.cardContentEnd.maneuver.emit( humanoid, { trigger: 'put', maneuverTarget: item } );

      // Retorna equipamento
      return item;
    }

    /// Remove equipamento de mãos
    hands.release = function ( item ) {
      // Identificadores
      var humanoidManeuvers = humanoid.content.stats.effectivity.maneuvers,
          { wielding } = item.content.typeset,
          wieldingModifier = wielding == 'two-handed' ? 2 : wielding == 'non-handed' ? 0 : 1,
          rank = [ 'primary', 'secondary' ].find( rank => humanoidManeuvers[ rank ].source == item );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( [ m.Weapon, m.Implement ].some( constructor => item instanceof constructor ) );

      // Sinaliza início da mudança de manobra
      m.events.cardContentStart.maneuver.emit( humanoid, { trigger: 'release', maneuverTarget: item } );

      // Remove equipamento de manobras de humanoide, ou encerra função caso ele não esteja em uso
      switch( rank ) {
        case 'primary':
          switch( humanoidManeuvers.secondary.source?.content.typeset.equipage ) {
            case 'weapon':
              humanoidManeuvers.change( 'primary', humanoidManeuvers.secondary.source );
              humanoidManeuvers.change( 'secondary', 'natural' );
              break;
            case 'implement':
              humanoidManeuvers.change( 'primary', 'natural' );
              break;
            default:
              humanoidManeuvers.remove( 'secondary' );
              humanoidManeuvers.change( 'primary', 'natural' );
              humanoidManeuvers.change( 'secondary', 'natural' );
          }
          break;
        case 'secondary':
          if( humanoidManeuvers.primary.source instanceof m.Implement ) {
            humanoidManeuvers.change( 'secondary', humanoidManeuvers.primary.source );
            humanoidManeuvers.change( 'primary', 'natural' );
          }
          else {
            humanoidManeuvers.change( 'secondary', 'natural' );
          }
          break;
        default:
          return false;
      }

      // Atualiza mãos disponíveis de humanoide
      this.available += wieldingModifier;

      // Sinaliza fim da mudança de manobra
      m.events.cardContentEnd.maneuver.emit( humanoid, { trigger: 'release', maneuverTarget: item } );

      // Retorna equipamento
      return item;
    }

    // Atribuição de propriedades de 'weightCount'
    let weightCount = humanoid.weightCount;

    /// Contagem atual
    weightCount.current = 0;

    /// Contagem máxima
    weightCount.max = 5;

    /// Ajusta agilidade de seu humanoide
    weightCount.adjustAgility = function ( eventData ) {
      // Identificadores
      var { eventType, item } = eventData,
          weightScore = m.Item.getWeightScore( item ),
          humanoidAttributes = humanoid.content.stats.attributes,
          baseAgility = humanoidAttributes.base.agility;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( item instanceof m.Item );
        m.oAssert( [ 'item-in', 'item-out' ].includes( eventType ) );
      }

      // Não executa função caso equipamento alvo não tenha pontuação de peso
      if( !weightScore ) return;

      // Caso evento seja um de entrada de equipamento, desconta da agilidade atual peso do novo equipamento, até o valor mínimo de 0
      if( eventType == 'item-in' ) return humanoidAttributes.reduce( weightScore, 'agility' );

      // Não continua função caso contagem de peso atual leve agilidade base para seu valor mínimo
      if( baseAgility - this.current <= 0 ) return;

      // Caso evento seja um de saída de equipamento, aumenta agilidade atual por até toda pontuação de peso retirada, até o valor máximo de 10
      return humanoidAttributes.increase( Math.min( baseAgility - this.current, weightScore ), 'agility' );
    }

    // Atribuição de propriedades de 'garments'
    let garments = humanoid.garments;

    /// Traje primário
    garments.primary = {};

    /// Traje secundário
    garments.secondary = {};

    // Atribuição de propriedades de 'content.typeset'
    let typeset = humanoid.content.typeset;

    /// Atuação
    typeset.role = {};

    /// Experiência
    typeset.experience = {};

    // Atribuição de propriedades de 'content.typeset.role'
    let role = typeset.role;

    /// Nome
    role.name = '';

    /// Tipo
    role.type = '';

    // Atribuição de propriedades de 'content.typeset.experience'
    let experience = typeset.experience;

    /// Categoria
    experience.grade = '';

    /// Nível
    experience.level = 0;

    // Atribuição de propriedades de 'content.stats.combativeness.fighting'
    let fighting = humanoid.content.stats.combativeness.fighting;

    /// Adiciona habilidades de luta de humanoides
    Object.assign( fighting.weapons, {
      unarmed: {
        name: 'unarmed', raceSkill: 5, skill: 5, type: 'melee'
      },
      mace: {
        name: 'mace', raceSkill: 4, skill: 4, type: 'melee'
      },
      sword: {
        name: 'sword', raceSkill: 2, skill: 2, type: 'melee'
      },
      axe: {
        name: 'axe', raceSkill: 3, skill: 3, type: 'melee'
      },
      spear: {
        name: 'spear', raceSkill: 4, skill: 4, type: 'melee'
      },
      shield: {
        name: 'shield', raceSkill: 3, skill: 3, type: 'melee'
      },
      sling: {
        name: 'sling', raceSkill: 1, skill: 1, type: 'ranged'
      },
      bow: {
        name: 'bow', raceSkill: 2, skill: 2, type: 'ranged'
      },
      crossbow: {
        name: 'crossbow', raceSkill: 4, skill: 4, type: 'ranged'
      }
    } );
  }
}

/// Propriedades do protótipo
Humanoid.prototype = Object.create( m.BioticBeing.prototype, {
  // Construtor
  constructor: { value: Humanoid }
} );

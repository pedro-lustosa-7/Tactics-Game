// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Human = function ( config = {} ) {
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
        attributes.increase( 1, 'stamina' );
        attributes.decrease( 2, 'will' );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 1, 'stamina' );
        attributes.decrease( 1, 'agility' );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 2, 'stamina' );
        attributes.decrease( 1, 'agility' );
      }
    }

    /// Definição dos valores originais dos atributos
    Object.oAssignByCopy( attributes.base, attributes.current );

    // Combatividade

    /// De lutador

    //// Ajuste de habilidades
    for( let weapon of [ 'sword', 'shield' ] ) fighting.increase( 1, weapon );

    //// Definição dos valores originais das habilidades de luta
    fighting.setBaseSkill();
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Human.init = function ( human ) {
    // Chama 'init' ascendente
    m.Humanoid.init( human );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( human instanceof Human );

    // Atribuição de propriedades de 'content.typeset'
    let typeset = human.content.typeset;

    /// Raça
    typeset.race = 'human';

    /// Tamanho
    typeset.size = 'medium';

    // Atribuição de propriedades de 'content.traits'
    let traits = human.content.traits;

    /// Inserção de características
    Object.assign( traits, {
      // Integração Social – Implementado via 'triggerSocialIntegration'
      socialIntegration: {
        // Nome
        name: 'social-integration',
        // Título
        title: 'Integração Social',
        // Descrição
        description: 'Em escopos de comando, o máximo de humanos comandáveis, quando não [nulo/infinito], aumenta em 1 para cada outra raça comandável cuja quantidade atual de criaturas no baralho esteja acima da mínima por 1, 3 e 5.'
      },
      // Flexibilidade Tática
      tacticalFlexibility: {
        // Nome
        name: 'tactical-flexibility',
        // Título
        title: 'Flexibilidade Tática',
        // Descrição
        description: 'Em paridades de remobilizações, as 2 primeiras ações dedicadas cometidas via humanos são convertidas para livres.'
      }
    } );

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = human.content.stats.attributes.current;

    /// Vida
    currentAttributes.health = 36;

    /// Iniciativa
    currentAttributes.initiative = 5;

    /// Vigor
    currentAttributes.stamina = 5;

    /// Agilidade
    currentAttributes.agility = 5;

    /// Vontade
    currentAttributes.will = 5;

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
    let currentNaturalManeuvers = human.content.stats.effectivity.maneuvers.natural.current;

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
  }

  // Ativação do efeito da característica 'socialIntegration'
  Human.triggerSocialIntegration = function ( commander, eventData = {} ) {
    // Identificadores
    var { command } = commander.content.stats,
        { race: raceScope } = command.scopes.creature,
        { eventPhase, eventType, cards } = eventData;

    // Não executa função caso quantidade máxima de humanos seja por padrão nula
    if( !raceScope.human.max ) return false;

    // Redefine quantidade máxima de humanos para o valor original caso o comandante esteja para ser removido do baralho atual
    if( eventPhase == 'start' && eventType == 'remove' && cards?.includes( commander ) ) return raceScope.human.max = raceScope.human.baseMax;

    // Captura incremento a ser adicionado à quantidade máxima de humanos
    let increment = ( function () {
      // Identificadores
      var increment = 0,
          targetRaces = Object.keys( raceScope ).filter( race => raceScope[ race ].max && race != 'human' );

      // Itera por raças passíveis de incrementarem a quantidade máxima de humanos
      for( let race of targetRaces ) {
        // Identificadores
        let raceAmount = commander.deck?.cards.creatures.filter( card => card.content.typeset.race == race ).length ?? 0,
            amountAboveMin = raceAmount - raceScope[ race ].min;

        // Ajusta incremento com base na diferença entre quantidade atual da raça alvo e sua quantidade mínima
        increment += amountAboveMin >= 5 ? 3 : amountAboveMin >= 3 ? 2 : amountAboveMin >= 1 ? 1 : 0;
      }

      // Retorna incremento a ser adicionado
      return increment;
    } ).call( command );

    // Retorna valor ajustado da quantidade máxima de humanos no comando
    return raceScope.human.max = raceScope.human.baseMax + increment;
  }
}

/// Propriedades do protótipo
Human.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Human }
} );

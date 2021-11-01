// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Halfing = function ( config ) {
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
        attributes.decrease( 1, 'will' );
      }
      else if( roleType == 'ranged' ) {
        attributes.decrease( 1, 'agility' );
        attributes.decrease( 1, 'will' );
      }
      else if( roleType == 'magical' ) {
        attributes.decrease( 2, 'stamina' );
        attributes.decrease( 1, 'agility' );
      }
    }

    /// Definição dos valores originais dos atributos
    Object.oAssign( attributes.base, attributes.current );

    // Combatividade

    /// De lutador

    //// Ajuste de habilidades
    for( let weapon of [ 'sling', 'crossbow' ] ) fighting.increase( 1, weapon );

    //// Definição dos valores originais das habilidades de luta
    fighting.setBaseSkill();
  }
}

/// Propriedades do construtor
Object.defineProperties( Halfing, {
  // Iniciação de propriedades
  init: {
    value: function ( halfing ) {
      // Chama 'init' ascendente
      m.Humanoid.init( halfing );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( halfing instanceof Halfing );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = halfing.content.typeset;

      /// Raça
      typeset.race = 'halfing';

      /// Tamanho
      typeset.size = 'small';

      // Atribuição de propriedades de 'content.traits'
      let traits = halfing.content.traits;

      /// Inserção de características
      traits.push(
        // Batedores Irrequietos
        {
          // Nome
          name: 'restless-scouting',
          // Título
          title: 'Batedores Irrequietos',
          // Descrição:
          description: 'Em mobilizações, cada halfing ativo do jogador da paridade atual gera e se vincula à ação "posicionar", desde que ainda não tenha a acionado na etapa atual.',
          // Efeito
          effect: function () {}
        },
        // Destino Favorecido
        {
          // Nome
          name: 'fortunate-fate',
          // Título
          title: 'Destino Afortunado',
          // Descrição:
          description: 'Em pré-combates, cada halfing ativo ou suspenso gera e se vincula a 1 ponto de destino intransitivo, usável: apenas via o vinculante; antes dos pontos de destino de jogadores.',
          // Efeito
          effect: function () {}
        }
      );

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = halfing.content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 18;

      /// Iniciativa
      currentAttributes.initiative = 6;

      /// Vigor
      currentAttributes.stamina = 3;

      /// Agilidade
      currentAttributes.agility = 8;

      /// Vontade
      currentAttributes.will = 4;

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = halfing.content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'unarmed',
        modifier: 0,
        damage: {
          concussion: 1
        },
        recovery: 3,
        range: 'M1'
      } );

      /// Defesas
      currentNaturalManeuvers.defenses.push( {
        name: 'dodge',
        modifier: 0,
        recovery: 3
      } );
    }
  }
} );

/// Propriedades do protótipo
Halfing.prototype = Object.create( m.Humanoid.prototype, {
  // Construtor
  constructor: { value: Halfing }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Beast = function ( config ) {
  // Identificadores
  var { caller } = config,
      { content, content: { typeset }, content: { stats } } = this,
      { attributes } = stats;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( caller.deck instanceof m.MainDeck );
    m.oAssert( caller.content.stats.combativeness.channeling.paths.voth.skill );
    m.oAssert( [ 'bear', 'wolf', 'swarm' ].includes( typeset.race ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Indica convocante de ente
  this.caller = caller;

  // Superconstrutor
  m.PhysicalBeing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição dos valores originais dos atributos
    Object.oAssign( attributes.base, attributes.current );
  }
}

/// Propriedades do construtor
Object.defineProperties( Beast, {
  // Iniciação de propriedades
  init: {
    value: function ( beast ) {
      // Chama 'init' ascendente
      m.PhysicalBeing.init( beast );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( beast instanceof Beast );

      // Atribuição de propriedades iniciais

      /// Indica se carta é uma ficha
      beast.isToken = true;

      /// Indica se ente não é controlável por seu jogador
      beast.isUncontrollable = true;

      /// Indica se ente é biótico
      beast.isBiotic = true;

      // Atribuição de propriedades de 'content'
      let content = beast.content;

      /// Subtítulo
      content.subtitle = m.displayTexts.getAttachability( 'Beast' );

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 0;

      /// Iniciativa
      currentAttributes.initiative = 0;

      /// Vigor
      currentAttributes.stamina = 0;

      /// Agilidade
      currentAttributes.agility = 0;

      /// Vontade
      currentAttributes.will = 0;

      // Atribuição de propriedades de 'content.stats.effectivity.conductivity'
      let conductivity = content.stats.effectivity.conductivity;

      /// Atual
      conductivity.current = 1;
    }
  }
} );

/// Propriedades do protótipo
Beast.prototype = Object.create( m.PhysicalBeing.prototype, {
  // Construtor
  constructor: { value: Beast }
} );

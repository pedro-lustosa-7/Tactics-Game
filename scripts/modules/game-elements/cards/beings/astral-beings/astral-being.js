// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const AstralBeing = function ( config ) {
  // Identificadores
  var summoner = config.summoner,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( summoner.deck instanceof m.MainDeck );
    m.oAssert( [ 'tulpa', 'spirit', 'demon', 'angel' ].includes( typeset.race ) );
  }

  // Configurações da carta

  /// Indica convocante de ente
  this.caller = summoner;

  // Superconstrutor
  m.Being.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( AstralBeing, {
  // Iniciação de propriedades
  init: {
    value: function ( astralBeing ) {
      // Chama 'init' ascendente
      m.Being.init( astralBeing );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( astralBeing instanceof AstralBeing );

      // Atribuição de propriedades iniciais

      /// Indica se carta é uma ficha
      astralBeing.isToken = true;

      /// Indica se ente é uma conjuração
      astralBeing.isSummoned = true;

      /// Indica se ente precisa de seu convocante para permanecer ativo
      astralBeing.isBounded = true;

      // Atribuição de propriedades de 'maxAttachments'
      let maxAttachments = astralBeing.maxAttachments;

      /// Magias
      maxAttachments.magic = 3;

      // Atribuição de propriedades de 'content'
      let content = astralBeing.content;

      /// Subtítulo
      content.subtitle = m.displayTexts.getAttachability( 'AstralBeing' );

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Ambiente
      typeset.environment = 'astral';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Energia
      currentAttributes.energy = 0;

      /// Iniciativa
      currentAttributes.initiative = 0;

      /// Poder
      currentAttributes.power = 0;

      /// Vontade
      currentAttributes.will = 0;

      // Atribuição de propriedades de 'content.stats.effectivity.natural.current'
      let currentNaturalEffectivity = content.stats.effectivity.natural.current;

      /// Resistências
      Object.assign( currentNaturalEffectivity.resistances, {
        // Físicas
        concussion: Infinity, pierce: Infinity, slash: Infinity,
        // Elementais
        fire: Infinity, shock: Infinity
      } );
    }
  }
} );

/// Propriedades do protótipo
AstralBeing.prototype = Object.create( m.Being.prototype, {
  // Construtor
  constructor: { value: AstralBeing }
} );

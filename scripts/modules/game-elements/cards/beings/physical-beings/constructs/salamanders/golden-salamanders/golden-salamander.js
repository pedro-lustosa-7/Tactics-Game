// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GoldenSalamander = function ( config ) {
  // Iniciação de propriedades
  GoldenSalamander.init( this );

  // Identificadores
  var { summoner } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( summoner.summonings );
    m.oAssert( summoner.content.stats.combativeness?.channeling?.paths.voth.skill >= 2 );
  }

  // Superconstrutor
  m.Salamander.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( GoldenSalamander, {
  // Iniciação de propriedades
  init: {
    value: function ( salamander ) {
      // Chama 'init' ascendente
      m.Salamander.init( salamander );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( salamander instanceof GoldenSalamander );

      // Atribuição de propriedades iniciais

      /// Nome
      salamander.name = 'golden-salamander';

      // Atribuição de propriedades de 'content'
      let content = salamander.content;

      /// Título
      content.title = 'Salamandra Dourada';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'O fogo mágico, quando imbuído com intento, comumente se afigura como uma salamandra agigantada. Suas chamas são domadas de modo a sempre se direcionarem rumo aos inimigos de seu mestre.';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 24;

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'burn',
        modifier: 0,
        damage: {
          fire: 6
        },
        recovery: 4,
        range: 'M0'
      } );

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Perde 8 pontos de vida em pós-combates.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
GoldenSalamander.prototype = Object.create( m.Salamander.prototype, {
  // Construtor
  constructor: { value: GoldenSalamander }
} );

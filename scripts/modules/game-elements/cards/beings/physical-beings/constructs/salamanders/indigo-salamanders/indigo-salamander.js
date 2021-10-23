// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const IndigoSalamander = function ( config ) {
  // Iniciação de propriedades
  IndigoSalamander.init( this );

  // Identificadores
  var { summoner } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( summoner.summonings );
    m.oAssert( summoner.content.stats.combativeness?.channeling?.paths.voth.polarity == 'negative' );
    m.oAssert( summoner.content.stats.combativeness?.channeling?.paths.voth.skill >= 2 );
  }

  // Superconstrutor
  m.Salamander.call( this, config );

  // Configurações da carta

  /// Adiciona evento que torna salamandra incontrolável caso seu convocante seja inativado
  m.events.cardActivityEnd.inactive.add( summoner, this.uncontrol, { context: this } );
}

/// Propriedades do construtor
Object.defineProperties( IndigoSalamander, {
  // Iniciação de propriedades
  init: {
    value: function ( salamander ) {
      // Chama 'init' ascendente
      m.Salamander.init( salamander );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( salamander instanceof IndigoSalamander );

      // Atribuição de propriedades iniciais

      /// Nome
      salamander.name = 'indigo-salamander';

      // Torna salamandra incontrolável
      salamander.uncontrol = function ( eventData ) {
        // Não executa função caso salamandra não esteja ativa
        if( this.activity != 'active' ) return false;

        // Alteração da propriedade sobre seu controle
        return this.isUncontrollable = true;
      }

      // Atribuição de propriedades de 'content'
      let content = salamander.content;

      /// Título
      content.title = 'Salamandra Anilada';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Um fogo imbuído com perversidade emite mais calor, mas se torna mais bravio. Alcunhado de fogo maldito, fortalece-se ante a agonia de quem consome, e é embevecido pela vontade de extinguir.';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Vida
      currentAttributes.health = 32;

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
      let currentNaturalManeuvers = content.stats.effectivity.maneuvers.natural.current;

      /// Ataques
      currentNaturalManeuvers.attacks.push( {
        name: 'burn',
        modifier: 0,
        damage: {
          fire: 10
        },
        recovery: 4,
        range: 'M0'
      } );

      // Atribuição de propriedades de 'content.stats.effectivity.resistances.current'
      let currentResistances = content.stats.effectivity.resistances.current;

      /// Resistências
      Object.assign( currentResistances, {
        // Elementais
        mana: 1
      } );

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Perde 8 pontos de vida em pós-combates, mas imediatamente restaura 1 ponto de vida para cada 2 pontos de dano que infligir.\n\n' +
        'Torna-se permanentemente incontrolável tão logo o convocante seja inativado, ou no pós-combate de um turno em cujo combate não acionou "atacar".\n\n' +
        'Finda alvos que remover.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
IndigoSalamander.prototype = Object.create( m.Salamander.prototype, {
  // Construtor
  constructor: { value: IndigoSalamander }
} );

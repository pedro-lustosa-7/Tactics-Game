// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Demon = function ( config ) {
  // Iniciação de propriedades
  Demon.init( this );

  // Identificadores
  var summoner = config.summoner,
      [ attributes, combativeness ] = [ this.content.stats.attributes, this.content.stats.combativeness ];

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( summoner.summonings );
    m.oAssert( summoner.content.stats.combativeness?.channeling?.paths.voth.polarity == 'negative' );
    m.oAssert( summoner.content.stats.combativeness?.channeling?.paths.voth.skill >= 2 );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Ajuste nos valores atuais dos atributos

    /// Vontade
    attributes.current.will = summoner.content.stats.attributes.base.will - 1;
  }

  // Superconstrutor
  m.AstralBeing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição dos valores originais dos atributos
    Object.oAssign( attributes.base, attributes.current );

    // Definição das habilidades de luta
    combativeness.fighting.addAstralBeingWeapons();
  }
}

/// Propriedades do construtor
Object.defineProperties( Demon, {
  // Iniciação de propriedades
  init: {
    value: function ( astralBeing ) {
      // Chama 'init' ascendente
      m.AstralBeing.init( astralBeing );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( astralBeing instanceof Demon );

      // Atribuição de propriedades iniciais

      /// Nome
      astralBeing.name = 'demon';

      // Atribuição de propriedades de 'content'
      let content = astralBeing.content;

      /// Título
      content.title = m.displayTexts.getRace( 'demon' );

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Demônios são nativos do Abismo, um plano onde escravizam espíritos para mormente desfrutarem de sua energia e os usarem em operações no plano etéreo ou em conflitos hierárquicos.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raça
      typeset.race = 'demon';

      // Atribuição de propriedades de 'content.stats.attributes.current'
      let currentAttributes = content.stats.attributes.current;

      /// Energia
      currentAttributes.energy = 10;

      /// Iniciativa
      currentAttributes.initiative = 6;

      /// Poder
      currentAttributes.power = 5;

      // Atribuição de propriedades de 'content.stats.effectivity.resistances.current'
      let currentResistances = content.stats.effectivity.resistances.current;

      /// Resistências
      Object.assign( currentResistances, {
        // Elementais
        mana: 1,
        // Astrais
        ether: 2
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
Demon.prototype = Object.create( m.AstralBeing.prototype, {
  // Construtor
  constructor: { value: Demon }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Angel = function ( config = {} ) {
  // Iniciação de propriedades
  Angel.init( this );

  // Identificadores
  var { summoner } = config,
      { attributes } = this.content.stats;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( summoner?.summons );
    m.oAssert( summoner.content.stats.combativeness?.channeling?.paths.voth.polarity == 'positive' );
    m.oAssert( summoner.content.stats.combativeness?.channeling?.paths.voth.skill >= 3 );
  }

  // Superconstrutor
  m.AstralBeing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição dos valores originais dos atributos
    Object.oAssignByCopy( attributes.base, attributes.current );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Angel.init = function ( astralBeing ) {
    // Chama 'init' ascendente
    m.AstralBeing.init( astralBeing );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( astralBeing instanceof Angel );

    // Atribuição de propriedades iniciais

    /// Nome
    astralBeing.name = 'angel';

    /// Indica se ente precisa de seu convocante para permanecer ativo
    astralBeing.isOwned = false;

    // Atribuição de propriedades de 'maxAttachments'
    let maxAttachments = astralBeing.maxAttachments;

    /// Magias
    maxAttachments.magic = 0;

    // Atribuição de propriedades de 'content'
    let content = astralBeing.content;

    /// Título
    content.title = m.languages.keywords.getRace( 'angel' );

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Anjos habitam Celéstia, um plano tão sutil que não se sabe de espíritos para lá atraídos que tenham voltado. Detêm extremo poder e positividade, mas, sempre impassíveis e distantes, são inescrutáveis.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Raça
    typeset.race = 'angel';

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = content.stats.attributes.current;

    /// Energia
    currentAttributes.energy = Infinity;

    /// Iniciativa
    currentAttributes.initiative = 10;

    /// Poder
    currentAttributes.power = Infinity;

    /// Vontade
    currentAttributes.will = 10;

    // Atribuição de propriedades de 'content.stats.effectivity.resistances.current'
    let currentResistances = content.stats.effectivity.resistances.current;

    /// Resistências
    Object.assign( currentResistances, {
      // Elementais
      mana: Infinity,
      // Astrais
      ether: Infinity
    } );

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Não pode ser o alvo direto de ataques e magias.\n\n' +
      'É removido tão logo uses uma magia negativa.';
  }

  // Ordem inicial das variações desta carta na grade
  Angel.gridOrder = m.data.cards.creatures.push( Angel ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
Angel.prototype = Object.create( m.AstralBeing.prototype, {
  // Construtor
  constructor: { value: Angel }
} );

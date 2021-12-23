// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Tulpa = function ( config = {} ) {
  // Iniciação de propriedades
  Tulpa.init( this );

  // Identificadores
  var { summoner } = config,
      { attributes } = this.content.stats;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( summoner?.summonings );
    m.oAssert( summoner.content.stats.combativeness?.channeling?.paths.metoth.skill );
  }

  // Superconstrutor
  m.AstralBeing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição dos valores originais dos atributos

    /// Energia
    attributes.base.energy = summoner.content.stats.combativeness.channeling.mana.base.metoth;

    /// Outros atributos
    for( let attribute of [ 'initiative', 'power', 'will' ] ) attributes.base[ attribute ] = attributes.current[ attribute ];
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Tulpa.init = function ( astralBeing ) {
    // Chama 'init' ascendente
    m.AstralBeing.init( astralBeing );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( astralBeing instanceof Tulpa );

    // Atribuição de propriedades iniciais

    /// Nome
    astralBeing.name = 'tulpa';

    // Atribuição de propriedades de 'content'
    let content = astralBeing.content;

    /// Título
    content.title = m.displayTexts.getRace( 'tulpa' );

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph = 'Tulpas são formas-pensamento com substância suficiente para se manifestarem fora de sua mente criadora. Quando muito fortalecidas ideativamente, costumam servir de alimento mânico a canalizadores.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Raça
    typeset.race = 'tulpa';

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = content.stats.attributes.current;

    /// Energia
    currentAttributes.energy = 2;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Restaura 2 pontos de energia em pós-combates.\n\n' +
      'É afastada tão logo o convocante seja inativado.';
  }

  // Ordem inicial das variações desta carta na grade
  Tulpa.gridOrder = m.data.cards.creatures.push( Tulpa ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
Tulpa.prototype = Object.create( m.AstralBeing.prototype, {
  // Construtor
  constructor: { value: Tulpa }
} );

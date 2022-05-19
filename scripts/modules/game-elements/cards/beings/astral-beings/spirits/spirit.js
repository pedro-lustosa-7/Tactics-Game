// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Spirit = function ( config = {} ) {
  // Iniciação de propriedades
  Spirit.init( this );

  // Identificadores
  var { summoner, power } = config,
      { attributes, combativeness } = this.content.stats;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( summoner?.summons );
    m.oAssert( !power || ( power >= 1 && power <= 5 ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Ajuste nos valores atuais dos atributos

    /// Poder
    attributes.current.power = power ?? 3;

    /// Vontade
    attributes.current.will = summoner.content.stats.attributes.base.will;
  }

  // Superconstrutor
  m.AstralBeing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição dos valores originais dos atributos

    /// Energia
    attributes.base.energy = 20;

    /// Outros atributos
    for( let attribute of [ 'initiative', 'power', 'will' ] ) attributes.base[ attribute ] = attributes.current[ attribute ];

    // Definição das habilidades de luta
    combativeness.fighting.addAstralBeingWeapons();
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Spirit.init = function ( astralBeing ) {
    // Chama 'init' ascendente
    m.AstralBeing.init( astralBeing );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( astralBeing instanceof Spirit );

    // Atribuição de propriedades iniciais

    /// Nome
    astralBeing.name = 'spirit';

    // Atribuição de propriedades de 'content'
    let content = astralBeing.content;

    /// Título
    content.title = m.languages.keywords.getRace( 'spirit' );

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Espíritos são consciências de [desacordados/falecidos], que ambulam o plano etéreo. Ainda que em um corpo de energia não visível à maioria dos entes físicos, interações mentais entre ambos são comuns.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Raça
    typeset.race = 'spirit';

    // Atribuição de propriedades de 'content.stats.attributes.current'
    let currentAttributes = content.stats.attributes.current;

    /// Energia
    currentAttributes.energy = 10;

    /// Iniciativa
    currentAttributes.initiative = 4;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Ataque "arrebatar" apenas mira os com vida atual igual ou menor que metade da base.\n\n' +
      'Na delonga de ataque "arrebatar", o ponto de destino usável pelo oponente reduz o dano desse ataque para 0.';
  }

  // Ordem inicial das variações desta carta na grade
  Spirit.gridOrder = m.data.cards.creatures.push( Spirit ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
Spirit.prototype = Object.create( m.AstralBeing.prototype, {
  // Construtor
  constructor: { value: Spirit }
} );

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
    m.oAssert( summoner?.summonings );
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
    attributes.current.will = summoner.content.stats.attributes.base.will - 1;
  }

  // Superconstrutor
  m.AstralBeing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição dos valores originais dos atributos
    Object.oAssignByCopy( attributes.base, attributes.current );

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
    content.title = m.displayTexts.getRace( 'spirit' );

    /// Imagem
    content.image = 'card-front-circle';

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
      'Ataque "arrebatar" apenas mira os com vida atual igual ou menor que metade – arredondada para cima – da base. Em adição, em sua delonga o oponente pode usar 1 ponto de destino contestável para negá-lo.\n\n' +
      'É afastado tão logo o convocante seja inativado.';
  }

  // Ordem inicial das variações desta carta na grade
  Spirit.gridOrder = m.data.cards.creatures.push( Spirit ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
Spirit.prototype = Object.create( m.AstralBeing.prototype, {
  // Construtor
  constructor: { value: Spirit }
} );

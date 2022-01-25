// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentSublimeRobe = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentSublimeRobe.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-sublime-robe`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.Garment.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GarmentSublimeRobe.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentSublimeRobe );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Manto Sublime';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Este manto muda de cor segundo o humor de quem o veste. Todas, porém, irradiam uma aura intensa de magnificência.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'artifact';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Cobertura
      coverage: 0,
      // Condutividade
      conductivity: 1,
      // Resistências
      resistances: {
        // Físicas
        concussion: 0, pierce: 0, slash: 0,
        // Elementais
        fire: 0, shock: 0, mana: 0,
        // Astrais
        ether: 0
      }
    }

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em pré-combates, vinculante ganha 5 marcadores de admirável.\n\n' +
      'Este traje apenas surte efeito enquanto for o único usado por vinculante.';
  }

  // Ordem inicial das variações desta carta na grade
  GarmentSublimeRobe.gridOrder = m.data.cards.equipments.push( GarmentSublimeRobe ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentSublimeRobe.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentSublimeRobe }
} );

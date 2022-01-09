// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentScaleArmor = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentScaleArmor.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-scale-armor`;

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
  GarmentScaleArmor.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentScaleArmor );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Armadura Escamada';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Armaduras escamadas consistem em pequenas placas metálicas sobrepostas, em um suporte de tecido ou couro. Oferecem tanto uma proteção quanto uma cobertura razoáveis.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'medium';

    /// Categoria
    typeset.grade = 'ordinary';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Cobertura
      coverage: 5,
      // Condutividade
      conductivity: 2,
      // Resistências
      resistances: {
        // Físicas
        concussion: 1, pierce: 3, slash: 4,
        // Elementais
        fire: 1, shock: 0, mana: 0,
        // Astrais
        ether: 0
      }
    }
  }

  // Ordem inicial das variações desta carta na grade
  GarmentScaleArmor.gridOrder = m.data.cards.equipments.push( GarmentScaleArmor ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentScaleArmor.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentScaleArmor }
} );

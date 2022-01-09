// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentBrigandine = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentBrigandine.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-brigandine`;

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
  GarmentBrigandine.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentBrigandine );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Brigantina';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Brigantinas são vestimentas têxteis com placas de metal internas. Usadas, sobretudo, para proteção contra cortes e perfurações, sua maior desvantagem é a cobertura, relativamente pequena.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'medium';

    /// Categoria
    typeset.grade = 'ordinary';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Cobertura
      coverage: 4,
      // Condutividade
      conductivity: 2,
      // Resistências
      resistances: {
        // Físicas
        concussion: 2, pierce: 4, slash: 5,
        // Elementais
        fire: 1, shock: 0, mana: 0,
        // Astrais
        ether: 0
      }
    }
  }

  // Ordem inicial das variações desta carta na grade
  GarmentBrigandine.gridOrder = m.data.cards.equipments.push( GarmentBrigandine ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentBrigandine.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentBrigandine }
} );

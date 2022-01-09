// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentPlateArmor = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentPlateArmor.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-plate-armor`;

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
  GarmentPlateArmor.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentPlateArmor );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Armadura de Placas';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Entre armaduras mundanas, as de placas oferecem a melhor proteção geral, com ótima cobertura. Porém, seu alto custo de produção restringe seu uso apenas aos combatentes mais valiosos.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'heavy';

    /// Categoria
    typeset.grade = 'ordinary';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Cobertura
      coverage: 8,
      // Condutividade
      conductivity: 3,
      // Resistências
      resistances: {
        // Físicas
        concussion: 2, pierce: 5, slash: 6,
        // Elementais
        fire: 2, shock: 2, mana: 0,
        // Astrais
        ether: 0
      }
    }
  }

  // Ordem inicial das variações desta carta na grade
  GarmentPlateArmor.gridOrder = m.data.cards.equipments.push( GarmentPlateArmor ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentPlateArmor.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentPlateArmor }
} );

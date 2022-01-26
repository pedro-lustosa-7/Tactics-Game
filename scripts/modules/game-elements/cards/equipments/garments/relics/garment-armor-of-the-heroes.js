// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentArmorOfTheHeroes = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentArmorOfTheHeroes.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'armor-of-the-heroes';

  // Superconstrutor
  m.Garment.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GarmentArmorOfTheHeroes.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentArmorOfTheHeroes );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Armadura dos Heróis';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Abundam lendas sobre heróis que, em defesa de seu povo, venceram lutas contra monstros primordiais. Atualmente, esta armadura parece ser a única possível reminiscência das trajadas por esses heróis.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Tamanho
    typeset.size = 'medium';

    /// Peso
    typeset.weight = 'heavy';

    /// Categoria
    typeset.grade = 'relic';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Cobertura
      coverage: 10,
      // Condutividade
      conductivity: 0,
      // Resistências
      resistances: {
        // Físicas
        concussion: 4, pierce: 8, slash: 9,
        // Elementais
        fire: 4, shock: 2, mana: 0,
        // Astrais
        ether: 0
      }
    }
  }

  // Ordem inicial das variações desta carta na grade
  GarmentArmorOfTheHeroes.gridOrder = m.data.cards.equipments.push( GarmentArmorOfTheHeroes ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentArmorOfTheHeroes.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentArmorOfTheHeroes }
} );

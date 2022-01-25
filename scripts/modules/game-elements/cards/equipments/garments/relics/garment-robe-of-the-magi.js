// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentRobeOfTheMagi = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentRobeOfTheMagi.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'robe-of-the-magi';

  // Superconstrutor
  m.Garment.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GarmentRobeOfTheMagi.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentRobeOfTheMagi );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Manto dos Arcanistas';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'É dito que, em tempos imemoriais, um ancião transferiu parte de sua alma para este manto, almejando eternizar seus atos. Fato é que, com ele, mesmo a magia de noviços se confunde com a de arquimagos.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Tamanho
    typeset.size = 'medium';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'relic';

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
      'Canalizações de vinculante ganham automática e gratuitamente os efeitos de "Acelerar", "Estender" e "Potencializar", magias cujo uso, pois, torna-se desabilitado a ele.\n\n' +
      'Este traje apenas surte efeito enquanto for o único usado por vinculante.';
  }

  // Ordem inicial das variações desta carta na grade
  GarmentRobeOfTheMagi.gridOrder = m.data.cards.equipments.push( GarmentRobeOfTheMagi ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentRobeOfTheMagi.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentRobeOfTheMagi }
} );

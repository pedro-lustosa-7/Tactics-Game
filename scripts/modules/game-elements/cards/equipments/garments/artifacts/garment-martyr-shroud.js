// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentMartyrShroud = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentMartyrShroud.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-martyr-shroud`;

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
  GarmentMartyrShroud.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentMartyrShroud );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Mortalha do Martírio';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Louvados serão os que com a alma de mártir dedicarem a vida nesta guerra; o sangue a tingir sua mortalha será, pois, um testemunho aos anais de sua fé inquebrantável na nobreza de nossa causa.';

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
      'Tão logo vinculante seja afastado pelo oponente, ganhas 1 ponto de destino transitivo.\n\n' +
      'Este traje apenas surte efeito enquanto for o único usado por vinculante.';
  }

  // Ordem inicial das variações desta carta na grade
  GarmentMartyrShroud.gridOrder = m.data.cards.equipments.push( GarmentMartyrShroud ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentMartyrShroud.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentMartyrShroud }
} );

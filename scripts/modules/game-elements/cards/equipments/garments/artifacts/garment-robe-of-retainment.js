// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentRobeOfRetainment = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentRobeOfRetainment.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-robe-of-retainment`;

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
  GarmentRobeOfRetainment.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentRobeOfRetainment );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Manto da Retenção';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Embutido com propriedades de conservação mânica, este manto é particularmente apropriado para a canalização de magias demandantes.';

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
      'Em suas [canalizações/sustentações], vinculante imediatamente restaura 1/3 – arredondado para baixo – do mana que tributar.\n\n' +
      'Este traje apenas surte efeito enquanto for o único usado por vinculante.';
  }

  // Ordem inicial das variações desta carta na grade
  GarmentRobeOfRetainment.gridOrder = m.data.cards.equipments.push( GarmentRobeOfRetainment ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentRobeOfRetainment.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentRobeOfRetainment }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentGambeson = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentGambeson.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-gambeson`;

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
  GarmentGambeson.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentGambeson );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Jaquetão';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Jaquetões são vestimentas estofadas com muitas camadas de linho, lã e afins. Isso os torna particularmente bons em mitigar a força de impactos concussivos.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'ordinary';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Cobertura
      coverage: 6,
      // Condutividade
      conductivity: 1,
      // Resistências
      resistances: {
        // Físicas
        concussion: 3, pierce: 1, slash: 2,
        // Elementais
        fire: 0, shock: 0, mana: 0,
        // Astrais
        ether: 0
      }
    }
  }

  // Ordem inicial das variações desta carta na grade
  GarmentGambeson.gridOrder = m.data.cards.equipments.push( GarmentGambeson ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentGambeson.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentGambeson }
} );

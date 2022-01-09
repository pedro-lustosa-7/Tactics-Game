// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GarmentChainMail = function ( config = {} ) {
  // Iniciação de propriedades
  GarmentChainMail.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-chain-mail`;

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
  GarmentChainMail.init = function ( garment ) {
    // Chama 'init' ascendente
    m.Garment.init( garment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( garment instanceof GarmentChainMail );

    // Atribuição de propriedades de 'content'
    let content = garment.content;

    /// Título
    content.title = 'Cota de Malhas';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Cotas de malhas são formadas por argolas metálicas entrelaçadas. Eficazes mormente contra cortes, também protegem contra pequenas correntes elétricas quando com elos em um circuito até o chão.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'medium';

    /// Categoria
    typeset.grade = 'ordinary';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Cobertura
      coverage: 6,
      // Condutividade
      conductivity: 3,
      // Resistências
      resistances: {
        // Físicas
        concussion: 0, pierce: 2, slash: 4,
        // Elementais
        fire: 0, shock: 1, mana: 0,
        // Astrais
        ether: 0
      }
    }
  }

  // Ordem inicial das variações desta carta na grade
  GarmentChainMail.gridOrder = m.data.cards.equipments.push( GarmentChainMail ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
GarmentChainMail.prototype = Object.create( m.Garment.prototype, {
  // Construtor
  constructor: { value: GarmentChainMail }
} );

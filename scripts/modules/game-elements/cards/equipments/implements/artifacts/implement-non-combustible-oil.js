// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementNonCombustibleOil = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementNonCombustibleOil.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'non-combustible-oil';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementNonCombustibleOil.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementNonCombustibleOil );

    // Atribuição de propriedades iniciais

    /// Indica se apetrecho é consumível
    implement.isConsumable = true;

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Óleo Anticombustivo';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = '?';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.Humanoid;

    /// Uso
    typeset.usage = 'static';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'artifact';

    /// Empunhadura
    typeset.wielding = 'no-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Este apetrecho é consumido.\n\n' +
      'No combate seguinte a seu uso, por ataque contra alvo apenas é aplicado a ele o primeiro marcador de incendiado.\n\n' +
      'Este apetrecho não surte efeito se alvo estiver vinculado a "Pele Cascosa", "Pele Ferrosa" ou "Pele Rochosa".';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementNonCombustibleOil.gridOrder = m.data.cards.equipments.push( ImplementNonCombustibleOil ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementNonCombustibleOil.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementNonCombustibleOil }
} );

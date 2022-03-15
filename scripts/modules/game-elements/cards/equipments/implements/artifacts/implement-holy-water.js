// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementHolyWater = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementHolyWater.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'holy-water';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementHolyWater.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementHolyWater );

    // Atribuição de propriedades iniciais

    /// Indica se apetrecho é consumível
    implement.isConsumable = true;

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Água Benta';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Não temas o mal extrafísico, soldado. Foste aspergido por uma água abençoada por um sacerdote da Fé, e, enquanto seu efeito durar, nenhuma entidade astral terá poder sobre ti.';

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
      'Este apetrecho é um consumível.\n\n' +
      'No combate seguinte a seu uso, alvo não pode ser diretamente mirado por entes astrais.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementHolyWater.gridOrder = m.data.cards.equipments.push( ImplementHolyWater ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementHolyWater.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementHolyWater }
} );

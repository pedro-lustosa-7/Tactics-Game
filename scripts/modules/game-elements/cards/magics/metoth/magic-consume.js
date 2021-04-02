// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicConsume = function ( config ) {
  // Iniciação de propriedades
  MagicConsume.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicConsume, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicConsume );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-consume';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Consumir';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = '?';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Being;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Alcance
      stats.range = 'R1';

      /// Custo de fluxo
      stats.flowCost = 0;

      // Atribuição de propriedades de 'content.stats.manaCost.current'
      let currentMana = stats.manaCost.current;

      /// Custo Mínimo
      currentMana.min = 0;

      /// Custo Máximo
      currentMana.max = 0;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser um espírito ou tulpa, e seu ectoplasma atual deve ser menor ou igual ao mana base de Metoth do dono.\n\n' +
        'Alvo é afastado, e dono restaura até n de seu mana de Metoth, em que n equivale ao valor do ectoplasma de alvo quando afastado.';
    }
  }
} );

/// Propriedades do protótipo
MagicConsume.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicConsume }
} );

// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicBurn = function ( config ) {
  // Iniciação de propriedades
  MagicBurn.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicBurn, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicBurn );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-burn';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Queimar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Embora alguns canalizadores consigam usar o mana bruto como complemento direto do lapidado, esse é um processo que os mataria por desgaste se repetido frequentemente.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Magic;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R0';

      /// Custo de fluxo
      currentStats.flowCost = 0;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma magia do dono não sustentada, com custo de mana, e de uma senda que não Metoth.\n\n' +
        'Ao canalizar alvo, após o mana de sua senda se exaurir dono pode acrescentar a esse tributo até todo seu mana de Metoth atual.\n\n' +
        'Após seu uso, esta magia é findada.';
    }
  }
} );

/// Propriedades do protótipo
MagicBurn.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicBurn }
} );

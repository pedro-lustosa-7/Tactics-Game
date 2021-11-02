// Módulos
import * as m from '../../../../../../modules.js';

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
      content.epigraph = 'Embora alguns canalizadores consigam usar o mana bruto como complemento direto do lapidado, esse é um processo que os desgastaria fatalmente se repetido com frequência.';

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
      currentStats.range = 'G2';

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 20;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma magia tua suspensa ou de dono, com custo de mana, e de uma senda de dono que não Metoth.\n\n' +
        'Ao definir o custo de mana para canalizar alvo, tendo acabado o mana de sua senda dono pode usar o de Metoth, sob um máximo igual ao mana base da senda original.\n\n' +
        'Após a conversão desse mana em potência, esta magia é findada.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicBurn.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicBurn }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicReflect = function ( config ) {
  // Iniciação de propriedades
  MagicReflect.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicReflect, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicReflect );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-reflect';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Refletir';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Polos de magias são como faces de moedas: ambos podem ser vistos se alternada a perspectiva.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Being;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R3';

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
        'Alvo deve ter lançado uma intermissão de canalização ainda aberta, cuja magia deve: ser de uma senda de dono; ser polar; ter potência igual ou maior que o custo mínimo de sua magia oposta.\n\n' +
        'Dono canaliza a magia oposta à da intermissão de alvo, mas via seu mana de Metoth, sob um custo igual à potência dessa magia.\n\n' +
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
MagicReflect.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicReflect }
} );

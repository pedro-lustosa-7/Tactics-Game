// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheCell = function ( config ) {
  // Iniciação de propriedades
  MagicTheCell.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheCell, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheCell );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-cell';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicTheCastle;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'A Cela';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Todo beligerante é um prisioneiro de sua guerra. Os mais prudentes reconhecem isso, e não abandonam sua cela.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Polaridade
      typeset.polarity = 'negative';

      /// Duração
      typeset.duration = 'permanent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G1';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 4;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 10;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 10;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma casa da grade do oponente.\n\n' +
        'O oponente deve usar 1 ponto de destino contestável como custo adicional para que ocupantes de alvo acionem "recuar" e "mover". Posicionamentos de ajuste ainda os deslocam de lá sem restrições.\n\n' +
        'O custo de mana mínimo desta magia diminui em 2 por combate em que alvo esteve sempre ocupado, até ser igual a 4.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheCell.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheCell }
} );

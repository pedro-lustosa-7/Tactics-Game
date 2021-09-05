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
      content.epigraph = 'A energia espiritual é convertível em mana, à custa da absorção de seu ente pelo canalizador. Este, porém, pode sofrer dissociação da personalidade até que o ser astral seja completamente dissolvido.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.AstralBeing;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R1';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 1;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 0;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 0;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser um espírito ou tulpa, e sua energia atual deve ser menor ou igual ao mana base de Metoth do dono.\n\n' +
        'Alvo é findado, e dono restaura 1 de mana de Metoth para cada ponto da energia atual de alvo. ' +
        'Porém, se alvo for um espírito, o oponente pode usar 1 ponto de destino contestável para redisponibilizar dono, e o controlar até o fim do combate corrente.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicConsume.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicConsume }
} );

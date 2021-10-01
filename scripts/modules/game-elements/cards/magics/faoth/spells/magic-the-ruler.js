// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheRuler = function ( config ) {
  // Iniciação de propriedades
  MagicTheRuler.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheRuler, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheRuler );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-ruler';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'O Regente';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'É mais fácil ser reputado como um líder ao, primeiro, portar-se como tal.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'unique';

      /// Duração
      typeset.duration = 'permanent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G1';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 8;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 8;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma criatura tua.\n\n' +
        'Se alvo estiver ativo, teu comandante: pode ser suspenso; não te derrota se removido. Porém, a remoção de alvo te derrota se teu comandante estiver inativo.\n\n' +
        'O custo de mana mínimo desta magia diminui em 2 por combate durante o que alvo esteve sempre ativo, até ser igual a 2.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheRuler.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheRuler }
} );

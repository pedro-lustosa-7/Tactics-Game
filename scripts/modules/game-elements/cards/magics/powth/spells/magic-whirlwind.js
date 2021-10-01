// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicWhirlwind = function ( config ) {
  // Iniciação de propriedades
  MagicWhirlwind.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicWhirlwind, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicWhirlwind );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-whirlwind';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Redemoinho';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Bem, fiz um redemoinho próximo ao local da batalha, e o conduzi para seu centro. E ele encerrou a luta, conforme me pediram; não tenho culpa de para onde seus ventos também levaram alguns dos nossos.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R3';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 2;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 4;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma zona de engajamento.\n\n' +
        'Os ocupantes de alvo esgotam-se, e dono pode mover cada um para zonas de engajamento criadas ou casas vazias do respectivo jogador, sob alcance máximo igual ao mana tributado menos 1.\n\n' +
        'Para cada um que dono mover, o oponente pode usar 1 ponto de destino incontestável e mover um outro, sob restrições iguais.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicWhirlwind.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicWhirlwind }
} );

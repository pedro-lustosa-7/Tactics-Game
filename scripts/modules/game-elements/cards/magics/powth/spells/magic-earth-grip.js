// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicEarthGrip = function ( config ) {
  // Iniciação de propriedades
  MagicEarthGrip.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicEarthGrip, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicEarthGrip );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-earth-grip';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Aperto da Terra';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'O ogro pensou que o encurralara, mas, ao avançar contra o canalizador, seus pés afundaram na terra. Enquanto ele tentava os libertar, o powthe, sorrindo, desejou-lhe boa sorte antes de ir embora.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'persistent';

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
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 4;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Esta magia não surte efeito caso alvo levite.\n\n' +
        'Alvo não pode: acionar "engajar", "desengajar", "mover", "recuar" e – para ataques próximos – "atacar"; usar pontos de agilidade; levitar.\n\n' +
        'A potência desta magia se reduz em 1 por turno.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicEarthGrip.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicEarthGrip }
} );

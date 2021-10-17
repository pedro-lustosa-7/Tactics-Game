// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicPhysicalTakeover = function ( config ) {
  // Iniciação de propriedades
  MagicPhysicalTakeover.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicPhysicalTakeover, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Voth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicPhysicalTakeover );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-physical-takeover';

      /// Magia Oposta
      magic.oppositeMagic = m.MagicCosmoenergy;

      /// Indica se magia tem custo de persistência dinâmico
      magic.isDynamicPersistence = true;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Usurpação Corporal';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'O corpo físico é um veículo para interação com a densidade de seu plano, e os sem escrúpulos para alijarem motoristas desestimulados a lutar pelo seu dispõem de muitos para conduzir.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'rare';

      /// Polaridade
      typeset.polarity = 'negative';

      /// Duração
      typeset.duration = 'persistent';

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
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 20;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Dono deve estar projetado; alvo deve ser do baralho do oponente. Se a vontade atual deste for a maior, esta magia não surte efeito.\n\n' +
        'Suspende dono – não ativável – e move alvo – agora controlado por ti – para sua casa. Ele apenas pode ativar cartas do oponente.\n\n' +
        'O custo de mana desta magia é igual ao dobro do vigor atual de alvo. Por turno, sua potência se reduz pela vontade base de alvo.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicPhysicalTakeover.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicPhysicalTakeover }
} );

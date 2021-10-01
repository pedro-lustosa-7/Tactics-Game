// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicManaDisruption = function ( config ) {
  // Iniciação de propriedades
  MagicManaDisruption.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicManaDisruption, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicManaDisruption );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-mana-disruption';

      /// Indica se magia é disparada
      magic.isShot = true;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Disrupção Mânica';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'É possível limpar o resíduo mânico de locais o ajuntando em uma esfera de energia. Dificilmente se encontra mana suficiente para um disparo letal, mas isso impede seu uso para outros propósitos.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R4';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 2;

      /// Custo de fluxo para sustentação
      currentFlowCost.toSustain = 2;

      // Atribuição de propriedades de 'content.stats.current.manaCost'
      let currentManaCost = currentStats.manaCost;

      /// Custo de mana para sustentação
      currentManaCost.toSustain = 1;

      /// Custo de mana máximo para uso da magia
      currentManaCost.maxUsage = 5;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentManaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 1;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Ao início de cada custo de fluxo desta magia, dono deve escolher 1 magia afastada, que é findada ao fim do custo de fluxo requerente.\n\n' +
        'Ao ser usada, gera 1 ataque de 1 ponto e 4 pontos de dano de mana. Cada sustentação adiciona ao ataque 1 ponto.\n\n' +
        'Ao ser desusada, o ataque é disparado contra os ocupantes: de alvo, se esta magia foi completada; da casa de dono, do contrário.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicManaDisruption.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicManaDisruption }
} );

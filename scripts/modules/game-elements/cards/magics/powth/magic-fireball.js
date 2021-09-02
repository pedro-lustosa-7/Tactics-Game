// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicFireball = function ( config ) {
  // Iniciação de propriedades
  MagicFireball.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicFireball, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicFireball );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-fireball';

      /// Indica se magia é disparada
      magic.isShot = true;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Bola de Fogo';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'O ar se ignizou em um fogo anatural, que combustava oxigênio, e crescia como uma bola giratória. Difícil de conduzir, ela explodiu antes de acertar o alvo, mas propagou seu calor para todos por perto.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R3';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 4;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 5;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 5;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        '1 ataque de 2 pontos e 5 pontos de dano de fogo é disparado contra os entes físicos em alvo. Enquanto pontos de ataque, ao disparo é adicionado o dígito do alcance requerido para o uso desta magia.\n\n' +
        'O jogador que usar esta magia pode pagar 1 ponto de destino contestável para que ela altere seu alvo para um ente físico e seus pontos de dano para 8.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicFireball.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicFireball }
} );

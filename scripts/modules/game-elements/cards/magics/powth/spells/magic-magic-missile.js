// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicMagicMissile = function ( config ) {
  // Iniciação de propriedades
  MagicMagicMissile.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicMagicMissile, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicMagicMissile );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-magic-missile';

      /// Indica se magia é disparada
      magic.isShot = true;

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Mísseis Mágicos';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Projéteis compridos, estalantes com o mana, tomaram forma em torno do canalizador, e, impulsionados por sua vontade, dispararam acima do campo de batalha até colidirem contra seus alvos.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Being;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R5';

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
        'Para cada mana tributado, gera 1 ataque de 1 ponto e 3 pontos de dano de mana.\n\n' +
        'Dono, então, dispara cada ataque contra um alvo, que pode ser ilimitadamente escolhido.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicMagicMissile.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicMagicMissile }
} );

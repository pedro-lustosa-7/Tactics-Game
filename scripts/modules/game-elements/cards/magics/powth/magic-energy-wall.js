// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicEnergyWall = function ( config ) {
  // Iniciação de propriedades
  MagicEnergyWall.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicEnergyWall, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicEnergyWall );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-energy-wall';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Muralha de Energia';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Vi-o circundar nosso acampamento, e converter sua energia mágica em uma barreira de mana sólido. Ela levou uma tarde para ser tecida, mas garantiu nossa proteção durante a noite.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R0';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 4;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 5;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 20;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Esta magia afeta todas as casas: na fileira de dono, se ela for B; na grade de dono, do contrário.\n\n' +
        'Entre entes nas casas afetadas e não afetadas, são desabilitados: disparos mágicos; as ações "engajar" e "atacar".\n\n' +
        'A potência desta magia se reduz em 5 por turno.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicEnergyWall.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicEnergyWall }
} );

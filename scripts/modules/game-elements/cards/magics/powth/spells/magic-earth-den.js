// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicEarthDen = function ( config ) {
  // Iniciação de propriedades
  MagicEarthDen.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicEarthDen, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicEarthDen );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-earth-den';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Reduto Telúrico';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Abaixo de nossos pés, o inimigo se esconde. O covarde moldou a terra para lhe tunelar um abrigo, mas sua magia não pode sustentar essa estrutura indefinidamente. Em algum momento, ele terá de subir.';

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
      currentStats.range = 'R0';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 4;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 2;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 8;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser o dono e estar na retaguarda. Esta magia é desusada caso ele se desloque da casa em que a usou.\n\n' +
        'Em combates, alvo: inicia o período esgotado; não pode ser o alvo direto de ações; não é afetado por ataques e disparos mágicos.\n\n' +
        'A potência desta magia se reduz em 2 por turno.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicEarthDen.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicEarthDen }
} );

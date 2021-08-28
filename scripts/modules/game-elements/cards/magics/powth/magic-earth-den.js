// Módulos
import * as m from '../../../../../modules.js';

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
      content.epigraph = '?';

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
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 4;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser o dono e estar na retaguarda. Esta magia é desusada caso ele se desloque da casa em que a usou.\n\n' +
        'Alvo se esgota ao início de cada período do combate, mas não pode ser mirado pela ação "disparar", magias ou disparos mágicos.\n\n' +
        'Esta magia persiste por n turnos, sendo n sua potência base.';
    }
  }
} );

/// Propriedades do protótipo
MagicEarthDen.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicEarthDen }
} );

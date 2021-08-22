// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicManaBolt = function ( config ) {
  // Iniciação de propriedades
  MagicManaBolt.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicManaBolt, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicManaBolt );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-mana-bolt';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Raio de Mana';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = '?';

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
      currentStats.range = 'R1';

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 10;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Executa ação "disparar" contra alvo, em que a quantidade de pontos de ataque é igual ao mana tributado, e cada ponto de ataque é convertido em 5 pontos de dano mânico.\n\n' +
        'Modificadores aplicáveis a "disparar" outros que o de distância são ignorados.';
    }
  }
} );

/// Propriedades do protótipo
MagicManaBolt.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicManaBolt }
} );

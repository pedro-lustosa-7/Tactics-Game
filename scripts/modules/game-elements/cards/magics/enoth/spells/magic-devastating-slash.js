// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicDevastatingSlash = function ( config ) {
  // Iniciação de propriedades
  MagicDevastatingSlash.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicDevastatingSlash, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicDevastatingSlash );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-devastating-slash';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Corte Devastador';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'À medida que os minutos passavam, aquela espada concentrava mais energia potencial, e o portador podia sentir que seu próximo impacto liberaria uma quantidade sobrenatural de poder.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Weapon;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R1';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 2;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 2;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 2;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser capaz de atacar com "cortar".\n\n' +
        'O próximo ataque "cortar" que alvo desferir no combate atual ganha, por ponto de ataque, 1 ponto de dano de corte a cada 2 segmentos em que ele ainda não foi desferido desde o uso desta magia, até o máximo de 5 pontos de dano adicionais.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicDevastatingSlash.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicDevastatingSlash }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAccurateShot = function ( config ) {
  // Iniciação de propriedades
  MagicAccurateShot.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicAccurateShot, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Enoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAccurateShot );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-accurate-shot';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Disparo Certeiro';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Após inspecionar minha flecha, o enothe garantiu que meu disparo com ela seria particularmente preciso.';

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
        'Alvo deve ser capaz de atacar com "disparar".\n\n' +
        'O próximo ataque "disparar" que alvo desferir no combate atual ignora penalidades de distância. Em adição, se o alcance efetivo desse ataque for 2 ou menos, ele é automaticamente um crítico.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicAccurateShot.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicAccurateShot }
} );

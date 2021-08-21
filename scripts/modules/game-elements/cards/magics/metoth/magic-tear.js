// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTear = function ( config ) {
  // Iniciação de propriedades
  MagicTear.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTear, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTear );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-tear';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Rasgar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Tudo tecido por magia pode ser rasgado caso se aplique uma força tão potente quanto a que junta os fios.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Magic;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 2;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma magia em uso persistente ou permanente.\n\n' +
        'Após tributado um mana maior ou igual à potência de alvo, alvo é afastado. Se esse mana for maior do que a potência por pelo menos 3 unidades, alvo é, ao invés disso, findado.';
    }
  }
} );

/// Propriedades do protótipo
MagicTear.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicTear }
} );

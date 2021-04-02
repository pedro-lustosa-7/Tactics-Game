// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicWeave = function ( config ) {
  // Iniciação de propriedades
  MagicWeave.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicWeave, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicWeave );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-weave';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Entrelaçar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = '?';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Humanoid;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Alcance
      stats.range = 'R1';

      /// Custo de fluxo
      stats.flowCost = 1;

      // Atribuição de propriedades de 'content.stats.manaCost.current'
      let currentMana = stats.manaCost.current;

      /// Custo Mínimo
      currentMana.min = 1;

      /// Custo Máximo
      currentMana.max = 1;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser um canalizador que não o dono.\n\n' +
        'Sempre que o mana de uma senda do dono ou de alvo estiver para ser restaurado ou reduzido, se o outro puder fazer o processo com seu mana da mesma senda ele pode transferi-lo para si.\n\n' +
        'O alvo original do processo ainda se responsabiliza pelo que mais ele acarretar, como o uso de magias.';
    }
  }
} );

/// Propriedades do protótipo
MagicWeave.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicWeave }
} );

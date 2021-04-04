// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicExpel = function ( config ) {
  // Iniciação de propriedades
  MagicExpel.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicExpel, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicExpel );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-expel';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Expelir';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'As primeiras habilidades aprendidas por metothês comumente abarcam sentir e absorver o mana livre, assim como liberar o seu próprio.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R0';

      /// Custo de fluxo
      currentStats.flowCost = 0;

      // Atribuição de propriedades de 'content.stats.current.manaCost'
      let currentManaCost = currentStats.manaCost;

      /// Custo de mana mínimo
      currentManaCost.min = 1;

      /// Custo de mana máximo
      currentManaCost.max = 10;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Dono transfere para a casa alvo 1 de mana por segmento. Se inafetado, esse mana permanece lá até o fim da rodada.\n\n' +
        'Em períodos da remobilização, metothês nessa casa podem usar a ação “absorver”, que remove n do mana da casa e restaura n do mana de Metoth do acionante.';
    }
  }
} );

/// Propriedades do protótipo
MagicExpel.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicExpel }
} );

// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicShape = function ( config ) {
  // Iniciação de propriedades
  MagicShape.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicShape, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicShape );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-shape';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Esculpir';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'O mana empregado por outras sendas não é mais que uma derivação do usado por metothês, que está em seu estado bruto.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Humanoid;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'sustained';

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Alcance
      stats.range = 'R0';

      /// Custo de fluxo
      stats.flowCost = 0;

      // Atribuição de propriedades de 'content.stats.manaCost.current'
      let currentMana = stats.manaCost.current;

      /// Custo Mínimo
      currentMana.min = 1;

      /// Custo Máximo
      currentMana.max = 10;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser o dono.\n\n' +
        'Dono escolhe uma de suas sendas que não Metoth, e restaura 1 de mana dessa senda para cada mana tributado, sob o limite de 1 por segmento.';
    }
  }
} );

/// Propriedades do protótipo
MagicShape.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicShape }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicTheVision = function ( config ) {
  // Iniciação de propriedades
  MagicTheVision.init( this );

  // Superconstrutor
  m.Faoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicTheVision, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Faoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicTheVision );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-the-vision';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'A Visão';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Às vezes, alguns são abduzidos por uma imaginação tão real que se questiona se o captor foi o tempo.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G0';

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Retrocede o combate atual em 5 segmentos, ou, na falta dessa quantidade, até seu início.\n\n' +
        'Após ser usada, esta magia é findada, e seu uso é desabilitado para ambos os jogadores durante a nova resolução dos segmentos retrocedidos.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicTheVision.prototype = Object.create( m.Faoth.prototype, {
  // Construtor
  constructor: { value: MagicTheVision }
} );

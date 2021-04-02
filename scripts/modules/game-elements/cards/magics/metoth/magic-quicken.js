// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicQuicken = function ( config ) {
  // Iniciação de propriedades
  MagicQuicken.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicQuicken, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicQuicken );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-quicken';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Acelerar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = '?';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Magic;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Alcance
      stats.range = 'R0';

      /// Velocidade
      stats.speed = 0;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma magia do dono com custo de mana, e com velocidade superior a 0.\n\n' +
        'Após tributado metade do mana tributado de alvo – arredondado para cima –, ele é usado 1 segmento mais cedo.';
    }
  }
} );

/// Propriedades do protótipo
MagicQuicken.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicQuicken }
} );

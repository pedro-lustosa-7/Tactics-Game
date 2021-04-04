// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicReflect = function ( config ) {
  // Iniciação de propriedades
  MagicReflect.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicReflect, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicReflect );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-reflect';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Refletir';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Polos de magias são como faces de moedas: ambos podem ser vistos se alternada a perspectiva.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Magic;

      /// Raridade
      typeset.rarity = 'rare';

      /// Duração
      typeset.duration = 'immediate';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R2';

      /// Custo de fluxo
      currentStats.flowCost = 0;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma magia polar de uma senda de que dono tenha mana base.\n\n' +
        'Dono canaliza a magia oposta a alvo, substituindo o mana da senda de alvo por seu mana de Metoth, sob uma quantidade igual à potência de alvo.\n\n' +
        'Após seu uso, esta magia é findada.';
    }
  }
} );

/// Propriedades do protótipo
MagicReflect.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicReflect }
} );

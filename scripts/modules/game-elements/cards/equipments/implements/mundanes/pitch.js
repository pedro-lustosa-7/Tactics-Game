// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Pitch = function ( config ) {
  // Iniciação de propriedades
  Pitch.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'pitch';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Pitch, {
  // Iniciação de propriedades
  init: {
    value: function ( implement ) {
      // Chama 'init' ascendente
      m.Implement.init( implement );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( implement instanceof Pitch );

      // Atribuição de propriedades de 'content'
      let content = implement.content;

      /// Título
      content.title = 'Piche';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Projéteis banhados em piche tornam-se incendiários, trocando precisão por poder de fogo.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Weapon;

      /// Uso
      typeset.usage = 'dynamic';

      /// Peso
      typeset.weight = 'light';

      /// Categoria
      typeset.grade = 'normal';

      /// Empunhadura
      typeset.wielding = 'no-handed';

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Vinculante deve ser capaz de atacar com "disparar", cujo dano principal deve ser de perfuração.\n\n' +
        'Ataques "disparar" de vinculante diminuem em 1 o alcance e dobram a penalidade de distância, mas ganham 2 pontos de dano de fogo por ponto de ataque efetivado.\n\n' +
        'Usar este apetrecho é uma ação parcial.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.equipments + ( m.data.cardsAmount.equipments - 1 ) * 2,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
Pitch.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: Pitch }
} );

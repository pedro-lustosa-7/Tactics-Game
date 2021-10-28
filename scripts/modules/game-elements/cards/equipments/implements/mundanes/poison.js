// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const Poison = function ( config ) {
  // Iniciação de propriedades
  Poison.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'poison';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Poison, {
  // Iniciação de propriedades
  init: {
    value: function ( implement ) {
      // Chama 'init' ascendente
      m.Implement.init( implement );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( implement instanceof Poison );

      // Atribuição de propriedades de 'content'
      let content = implement.content;

      /// Título
      content.title = 'Veneno';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Uma boa dose de qualquer dos venenos mais potentes é suficiente para tombar até as maiores criaturas.';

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
        'Vinculante deve ter um ataque com dano de corte ou de perfuração.\n\n' +
        'Ataques de vinculante com dano de corte ou de perfuração adicionam a seu alvo 1 marcador de enfermo para cada ponto de ataque efetivado.\n\n' +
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
Poison.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: Poison }
} );

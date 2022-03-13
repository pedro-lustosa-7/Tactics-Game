// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementPoison = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementPoison.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'poison';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementPoison.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementPoison );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Veneno';

    /// Imagem
    content.image = 'card-front';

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
    typeset.grade = 'ordinary';

    /// Empunhadura
    typeset.wielding = 'no-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Vinculante deve ter um ataque com dano de corte ou de perfuração.\n\n' +
      'Ataques de vinculante com dano de corte ou de perfuração adicionam a entes bióticos que sejam seu alvo 1 marcador de enfermo por ponto de ataque que infligiu ao menos 1 ponto de um desses tipos de dano.';
  }

  // Ordem inicial das variações desta carta na grade
  ImplementPoison.gridOrder = m.data.cards.equipments.push( ImplementPoison ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementPoison.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementPoison }
} );

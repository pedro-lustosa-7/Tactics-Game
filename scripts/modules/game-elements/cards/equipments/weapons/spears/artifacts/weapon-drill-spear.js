// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponDrillSpear = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponDrillSpear.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-drill-spear`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.WeaponSpear.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponDrillSpear.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponSpear.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponDrillSpear );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'medium';

    /// Categoria
    typeset.grade = 'artifact';

    /// Empunhadura
    typeset.wielding = 'multi-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'thrust',
        staticModifier: 0,
        damage: {
          pierce: 4
        },
        penetration: 3,
        recovery: 3,
        range: 'M4'
      }, {
        name: 'bash',
        staticModifier: 1,
        damage: {
          blunt: 2
        },
        penetration: 0,
        recovery: 3,
        range: 'M4'
      }, {
        name: 'throw',
        staticModifier: -1,
        damage: {
          pierce: 4
        },
        penetration: 3,
        recovery: 0,
        range: 'R0'
      } ],
      // Defesas
      defenses: [ {
        name: 'block',
        staticModifier: 1,
        recovery: 0
      }, {
        name: 'repel',
        staticModifier: 0,
        recovery: 0
      } ]
    }
  }

  // Ordem inicial das variações desta carta na grade
  WeaponDrillSpear.gridOrder = m.data.cards.equipments.push( WeaponDrillSpear ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponDrillSpear.prototype = Object.create( m.WeaponSpear.prototype, {
  // Construtor
  constructor: { value: WeaponDrillSpear }
} );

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
      attacks: [
        new m.ManeuverThrust( {
          recovery: 3,
          damage: { pierce: 4 },
          penetration: 3,
          range: 'M4'
        } ),
        new m.ManeuverBash( {
          staticModifier: 1,
          recovery: 3,
          damage: { blunt: 2 },
          range: 'M4'
        } ),
        new m.ManeuverThrow( {
          staticModifier: -1,
          damage: { pierce: 4 },
          penetration: 3
        } )
      ],
      // Defesas
      defenses: [
        new m.ManeuverBlock( {
          staticModifier: 1
        } ),
        new m.ManeuverRepel()
      ]
    };
  }

  // Ordem inicial das variações desta carta na grade
  WeaponDrillSpear.gridOrder = m.data.cards.items.push( WeaponDrillSpear ) + ( m.data.cards.items.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponDrillSpear.prototype = Object.create( m.WeaponSpear.prototype, {
  // Construtor
  constructor: { value: WeaponDrillSpear }
} );

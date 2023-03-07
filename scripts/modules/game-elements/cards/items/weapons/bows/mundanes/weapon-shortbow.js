// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponShortbow = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponShortbow.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-shortbow`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.WeaponBow.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponShortbow.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponBow.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponShortbow );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'light';

    /// Empunhadura
    typeset.wielding = 'two-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [
        new m.ManeuverShoot( {
          recovery: 5,
          damage: { pierce: 1 },
          range: 'R0',
          source: weapon
        } ),
        new m.ManeuverBash( {
          damage: { blunt: 1 },
          range: 'M0',
          source: weapon
        } )
      ],
      // Defesas
      defenses: [
        new m.ManeuverBlock( {
          modifier: -1,
          source: weapon
        } ),
        new m.ManeuverRepel( {
          modifier: -1,
          source: weapon
        } )
      ]
    };
  }

  // Ordem inicial das variações desta carta na grade
  WeaponShortbow.gridOrder = m.data.cards.items.push( WeaponShortbow ) + ( m.data.cards.items.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponShortbow.prototype = Object.create( m.WeaponBow.prototype, {
  // Construtor
  constructor: { value: WeaponShortbow }
} );

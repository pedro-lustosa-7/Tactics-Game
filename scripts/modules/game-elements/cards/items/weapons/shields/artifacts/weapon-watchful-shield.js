// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponWatchfulShield = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponWatchfulShield.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-watchful-shield`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.WeaponShield.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponWatchfulShield.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponShield.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponWatchfulShield );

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
    typeset.wielding = 'one-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [
        new m.ManeuverBash( {
          staticModifier: -1,
          recovery: 3,
          damage: { blunt: 2 },
          range: 'M0'
        } )
      ],
      // Defesas
      defenses: [
        new m.ManeuverBlock( {
          staticModifier: 3
        } ),
        new m.ManeuverRepel( {
          staticModifier: 3
        } ),
        new m.ManeuverCover()
      ]
    };
  }

  // Ordem inicial das variações desta carta na grade
  WeaponWatchfulShield.gridOrder = m.data.cards.items.push( WeaponWatchfulShield ) + ( m.data.cards.items.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponWatchfulShield.prototype = Object.create( m.WeaponShield.prototype, {
  // Construtor
  constructor: { value: WeaponWatchfulShield }
} );

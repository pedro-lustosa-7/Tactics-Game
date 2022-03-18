// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponFalchion = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponFalchion.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-falchion`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.WeaponSword.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponFalchion.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponSword.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponFalchion );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Alfange';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Em batalhas, alfanges costumam ser usadas como armas de contingência, geralmente por os que preferem não estar em engajamentos próximos se puderem evitar.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'light';

    /// Empunhadura
    typeset.wielding = 'one-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'cut',
        staticModifier: 2,
        damage: {
          slash: 3
        },
        penetration: 0,
        recovery: 5,
        range: 'M1'
      } ],
      // Defesas
      defenses: [ {
        name: 'block',
        staticModifier: 2,
        recovery: 0
      }, {
        name: 'repel',
        staticModifier: 1,
        recovery: 0
      } ]
    }
  }

  // Ordem inicial das variações desta carta na grade
  WeaponFalchion.gridOrder = m.data.cards.equipments.push( WeaponFalchion ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponFalchion.prototype = Object.create( m.WeaponSword.prototype, {
  // Construtor
  constructor: { value: WeaponFalchion }
} );

// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponHalberd = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponHalberd.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-halberd`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.WeaponSpear.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponHalberd.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponSpear.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponHalberd );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Alabarda';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Alabardas costumam ser portadas por lanceiros experientes, e são temidas tanto por sua capacidade de corte quanto por sua capacidade de perfuração.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'medium';

    /// Empunhadura
    typeset.wielding = 'two-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'thrust',
        staticModifier: 0,
        damage: {
          pierce: 4
        },
        penetration: 0,
        recovery: 3,
        range: 'M4'
      }, {
        name: 'cut',
        staticModifier: 1,
        damage: {
          slash: 4
        },
        penetration: 2,
        recovery: 3,
        range: 'M4'
      } ],
      // Defesas
      defenses: [ {
        name: 'block',
        staticModifier: 0,
        recovery: 0
      }, {
        name: 'repel',
        staticModifier: 0,
        recovery: 0
      } ]
    }
  }

  // Ordem inicial das variações desta carta na grade
  WeaponHalberd.gridOrder = m.data.cards.equipments.push( WeaponHalberd ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponHalberd.prototype = Object.create( m.WeaponSpear.prototype, {
  // Construtor
  constructor: { value: WeaponHalberd }
} );

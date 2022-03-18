// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponLongbow = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponLongbow.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-longbow`;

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
  WeaponLongbow.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponBow.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponLongbow );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Arco Longo';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Ainda que sejam os arcos mundanos mais letais já feitos, o uso de arcos longos demanda substancial força física.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'light';

    /// Empunhadura
    typeset.wielding = 'two-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'shoot',
        staticModifier: 0,
        damage: {
          pierce: 2
        },
        penetration: 1,
        recovery: 4,
        range: 'R1'
      }, {
        name: 'bash',
        staticModifier: 0,
        damage: {
          blunt: 1
        },
        penetration: 0,
        recovery: 0,
        range: 'M0'
      } ],
      // Defesas
      defenses: [ {
        name: 'block',
        staticModifier: 0,
        recovery: 0
      }, {
        name: 'repel',
        staticModifier: -1,
        recovery: 0
      } ]
    }
  }

  // Ordem inicial das variações desta carta na grade
  WeaponLongbow.gridOrder = m.data.cards.equipments.push( WeaponLongbow ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponLongbow.prototype = Object.create( m.WeaponBow.prototype, {
  // Construtor
  constructor: { value: WeaponLongbow }
} );

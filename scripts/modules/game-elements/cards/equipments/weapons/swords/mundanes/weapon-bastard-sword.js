// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponBastardSword = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponBastardSword.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-bastard-sword`;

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
  WeaponBastardSword.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponSword.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponBastardSword );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Espada Bastarda';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Chama-se de bastarda qualquer espada pequena o suficiente para o uso com uma mão, mas grande o suficiente para aumentar seu desempenho quando usada com duas mãos.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'light';

    /// Empunhadura
    typeset.wielding = 'multi-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'cut',
        staticModifier: 1,
        damage: {
          slash: 5
        },
        penetration: 0,
        recovery: 3,
        range: 'M2'
      }, {
        name: 'thrust',
        staticModifier: 0,
        damage: {
          pierce: 3
        },
        penetration: 0,
        recovery: 4,
        range: 'M2'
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
  WeaponBastardSword.gridOrder = m.data.cards.equipments.push( WeaponBastardSword ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponBastardSword.prototype = Object.create( m.WeaponSword.prototype, {
  // Construtor
  constructor: { value: WeaponBastardSword }
} );

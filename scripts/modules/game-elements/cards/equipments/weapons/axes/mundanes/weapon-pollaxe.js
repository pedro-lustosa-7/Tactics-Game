// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponPollaxe = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponPollaxe.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-pollaxe`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.WeaponAxe.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponPollaxe.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponAxe.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponPollaxe );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Acha';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Achas costumam ser as armas de haste mais estimadas pela nobreza. Abundam manuais que ensinam seu uso em duelos, e é comum que os campeões destes tenham desde pequenos praticado o manejo de uma.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'medium';

    /// Empunhadura
    typeset.wielding = 'multi-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'cut',
        staticModifier: 0,
        damage: {
          slash: 4
        },
        penetration: 1,
        recovery: 3,
        range: 'M3'
      }, {
        name: 'thrust',
        staticModifier: 0,
        damage: {
          pierce: 3
        },
        penetration: 0,
        recovery: 3,
        range: 'M3'
      }, {
        name: 'bash',
        staticModifier: 0,
        damage: {
          blunt: 3
        },
        penetration: 0,
        recovery: 3,
        range: 'M3'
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
  WeaponPollaxe.gridOrder = m.data.cards.equipments.push( WeaponPollaxe ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponPollaxe.prototype = Object.create( m.WeaponAxe.prototype, {
  // Construtor
  constructor: { value: WeaponPollaxe }
} );

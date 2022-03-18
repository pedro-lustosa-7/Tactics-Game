// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponFlail = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponFlail.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-flail`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.WeaponBludgeon.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponFlail.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponBludgeon.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponFlail );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Mangual';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Manguais não são muito precisos, mas, por desferirem ataques em rápida sucessão, eventualmente acertam alguém.';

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
        name: 'bash',
        staticModifier: -2,
        damage: {
          blunt: 2,
          pierce: 1
        },
        penetration: 0,
        recovery: 5,
        range: 'M4'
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

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Ataque "bater" não pode ser defendido com "bloquear".';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponFlail.gridOrder = m.data.cards.equipments.push( WeaponFlail ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponFlail.prototype = Object.create( m.WeaponBludgeon.prototype, {
  // Construtor
  constructor: { value: WeaponFlail }
} );

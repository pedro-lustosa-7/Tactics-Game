// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponDefaultSling = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponDefaultSling.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-sling`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.WeaponSling.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponDefaultSling.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponSling.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponDefaultSling );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Funda';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Comumente, atiradores precisam praticar o uso da funda durante anos até estarem aptos a usá-la com eficácia no combate. Seus seixos, porém, em muitos casos são mais letais do que flechas.';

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
          blunt: 2
        },
        penetration: 1,
        recovery: 4,
        range: 'R1'
      } ],
      // Defesas
      defenses: []
    }
  }

  // Ordem inicial das variações desta carta na grade
  WeaponDefaultSling.gridOrder = m.data.cards.equipments.push( WeaponDefaultSling ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponDefaultSling.prototype = Object.create( m.WeaponSling.prototype, {
  // Construtor
  constructor: { value: WeaponDefaultSling }
} );

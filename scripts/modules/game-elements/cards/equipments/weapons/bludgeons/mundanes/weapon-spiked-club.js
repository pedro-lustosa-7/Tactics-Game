// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponSpikedClub = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponSpikedClub.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-spiked-club`;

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
  WeaponSpikedClub.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponBludgeon.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponSpikedClub );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Porrete Cravado';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Quando em dúvida se um simples porrete resolverá um engajamento, povos rústicos costumam adicionar cravas a ele.';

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
        name: 'bash',
        staticModifier: 2,
        damage: {
          blunt: 2,
          pierce: 1
        },
        penetration: 0,
        recovery: 2,
        range: 'M1'
      } ],
      // Defesas
      defenses: [ {
        name: 'block',
        staticModifier: 0,
        recovery: 0
      }, {
        name: 'repel',
        staticModifier: 1,
        recovery: 0
      } ]
    }
  }

  // Ordem inicial das variações desta carta na grade
  WeaponSpikedClub.gridOrder = m.data.cards.equipments.push( WeaponSpikedClub ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponSpikedClub.prototype = Object.create( m.WeaponBludgeon.prototype, {
  // Construtor
  constructor: { value: WeaponSpikedClub }
} );

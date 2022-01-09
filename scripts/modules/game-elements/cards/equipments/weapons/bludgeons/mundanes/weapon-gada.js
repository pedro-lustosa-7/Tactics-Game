// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponGada = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponGada.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-gada`;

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
  WeaponGada.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponBludgeon.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponGada );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Gada';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Apenas os mais fortes dos combatentes conseguem manejar gadas com eficácia, mas um golpe com essa arma costuma ser suficiente para atordoar qualquer oponente desprotegido.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'heavy';

    /// Empunhadura
    typeset.wielding = 'two-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'bash',
        modifier: 0,
        damage: {
          concussion: 5
        },
        penetration: 0,
        recovery: 0,
        range: 'M2'
      } ],
      // Defesas
      defenses: [ {
        name: 'block',
        modifier: -1,
        recovery: 0
      }, {
        name: 'repel',
        modifier: -1,
        recovery: 0
      } ]
    }

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Ataque "bater" sempre atordoa alvos aos que aplicar dano.';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponGada.gridOrder = m.data.cards.equipments.push( WeaponGada ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponGada.prototype = Object.create( m.WeaponBludgeon.prototype, {
  // Construtor
  constructor: { value: WeaponGada }
} );

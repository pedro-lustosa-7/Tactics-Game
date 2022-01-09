// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponScutum = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponScutum.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-scutum`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.WeaponShield.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponScutum.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponShield.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponScutum );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Escutum';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Escutuns são escudos retangulares de madeira, capazes de cobrir seu portador por inteiro. Oferecem ótima proteção, mas são frágeis, e tendem a quebrar ante constantes colisões.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'heavy';

    /// Empunhadura
    typeset.wielding = 'one-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'bash',
        modifier: 0,
        damage: {
          concussion: 2
        },
        penetration: 0,
        recovery: 2,
        range: 'M0'
      } ],
      // Defesas
      defenses: [ {
        name: 'block',
        modifier: 3,
        recovery: 0
      }, {
        name: 'repel',
        modifier: 3,
        recovery: 0
      }, {
        name: 'cover',
        modifier: 3,
        recovery: 0
      } ]
    }

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Esta arma é afastada após defesa "bloquear" prevenir, ao longo de um ou mais usos, um total de 50 pontos de dano vezes seu tamanho, enquanto convertido em 1 para pequeno, 2 para médio e 3 para grande.';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponScutum.gridOrder = m.data.cards.equipments.push( WeaponScutum ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponScutum.prototype = Object.create( m.WeaponShield.prototype, {
  // Construtor
  constructor: { value: WeaponScutum }
} );

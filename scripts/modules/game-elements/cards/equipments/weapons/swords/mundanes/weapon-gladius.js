// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponGladius = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponGladius.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-gladius`;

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
  WeaponGladius.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponSword.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponGladius );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Gládio';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Até o conhecimento metalúrgico ter possibilitado a produção de espadas maiores, gládios eram a arma padrão de espadeiros. Na atualidade, eles mormente são uma arma de defesa pessoal.';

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
        recovery: 4,
        range: 'M1'
      }, {
        name: 'thrust',
        staticModifier: 1,
        damage: {
          pierce: 2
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
  WeaponGladius.gridOrder = m.data.cards.equipments.push( WeaponGladius ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponGladius.prototype = Object.create( m.WeaponSword.prototype, {
  // Construtor
  constructor: { value: WeaponGladius }
} );

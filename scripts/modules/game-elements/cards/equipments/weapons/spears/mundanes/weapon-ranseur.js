// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponRanseur = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponRanseur.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-ranseur`;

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
  WeaponRanseur.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponSpear.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponRanseur );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Rawcon';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Rawcones são lanças com projeções laterais laminadas, capazes de melhor interceptar ataques e de possivelmente desarmar o adversário.';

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
        name: 'thrust',
        staticModifier: 0,
        damage: {
          pierce: 4
        },
        penetration: 0,
        recovery: 4,
        range: 'M4'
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

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em paradas de combate de defesa "repelir" contra um ataque de uma arma, esta é afastada se seus pontos de ataque forem menores que os pontos finais de defesa por uma diferença de ao menos 3 pontos.';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponRanseur.gridOrder = m.data.cards.equipments.push( WeaponRanseur ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponRanseur.prototype = Object.create( m.WeaponSpear.prototype, {
  // Construtor
  constructor: { value: WeaponRanseur }
} );

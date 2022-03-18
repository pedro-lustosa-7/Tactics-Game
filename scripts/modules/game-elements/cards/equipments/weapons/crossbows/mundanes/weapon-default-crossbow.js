// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponDefaultCrossbow = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponDefaultCrossbow.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-crossbow`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  ///// Categoria
  typeset.grade = grade;

  // Superconstrutor
  m.WeaponCrossbow.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponDefaultCrossbow.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponCrossbow.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponDefaultCrossbow );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Besta';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Bestas não podem ser disparadas tão rapidamente quanto arcos e fundas, mas seus tiros costumam ser mais potentes, e elas podem ser facilmente usadas por leigos.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'medium';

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
        penetration: 2,
        recovery: 0,
        range: 'R2'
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
        staticModifier: -1,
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
      'Ataque "disparar": tem custo de fluxo, de 1 segmento; não é habilitado em ataques de oportunidade.';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponDefaultCrossbow.gridOrder = m.data.cards.equipments.push( WeaponDefaultCrossbow ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponDefaultCrossbow.prototype = Object.create( m.WeaponCrossbow.prototype, {
  // Construtor
  constructor: { value: WeaponDefaultCrossbow }
} );

// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponWarHammer = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponWarHammer.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-war-hammer`;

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
  WeaponWarHammer.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponBludgeon.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponWarHammer );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Martelo de Guerra';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Martelos de guerra foram projetados para destruir armaduras pesadas – e quem quer que as esteja trajando.';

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
        name: 'bash',
        staticModifier: 1,
        damage: {
          blunt: 4
        },
        penetration: 2,
        recovery: 1,
        range: 'M1'
      }, {
        name: 'thrust',
        staticModifier: 0,
        damage: {
          pierce: 2
        },
        penetration: 5,
        recovery: 0,
        range: 'M1'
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
      'Penetração de ataque "bater" não afeta: resistências de trajes de peso leve; resistências naturais outras que de golens e de "Pele Ferrosa".\n\n' +
      'Esta arma é afastada se ataque "perfurar" infligir a seu alvo ao menos 1 ponto de ataque mas não o remover.';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponWarHammer.gridOrder = m.data.cards.equipments.push( WeaponWarHammer ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponWarHammer.prototype = Object.create( m.WeaponBludgeon.prototype, {
  // Construtor
  constructor: { value: WeaponWarHammer }
} );

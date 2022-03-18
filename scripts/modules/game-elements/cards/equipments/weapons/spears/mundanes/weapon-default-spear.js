// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponDefaultSpear = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponDefaultSpear.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-spear`;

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
  WeaponDefaultSpear.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponSpear.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponDefaultSpear );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Lança';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Fáceis de massificar e de – até por civis – usar, poucos são os povos que nos campos de batalha não fazem de lanceiros seu combatente próximo nuclear.';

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
        name: 'thrust',
        staticModifier: 0,
        damage: {
          pierce: 4
        },
        penetration: 0,
        recovery: 4,
        range: 'M4'
      }, {
        name: 'bash',
        staticModifier: 1,
        damage: {
          blunt: 2
        },
        penetration: 0,
        recovery: 3,
        range: 'M4'
      }, {
        name: 'throw',
        staticModifier: -1,
        damage: {
          pierce: 4
        },
        penetration: 0,
        recovery: 0,
        range: 'R0'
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
      'Ataque "arremessar" afasta esta arma caso não remova seu alvo ou caso a casa em que vinculante estiver seja controlada pelo oponente.';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponDefaultSpear.gridOrder = m.data.cards.equipments.push( WeaponDefaultSpear ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponDefaultSpear.prototype = Object.create( m.WeaponSpear.prototype, {
  // Construtor
  constructor: { value: WeaponDefaultSpear }
} );

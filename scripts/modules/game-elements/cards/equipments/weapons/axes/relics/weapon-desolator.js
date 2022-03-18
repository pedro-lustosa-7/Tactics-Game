// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponDesolator = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponDesolator.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `desolator`;

  // Superconstrutor
  m.WeaponAxe.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponDesolator.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponAxe.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponDesolator );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Desoladora';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Aos montes fogem os inimigos que avistam a Foice que Desola; todos já ouviram histórias sobre como ela ultraja A Morte. Tão cruel, não se contenta só com a carne: também reclama a alma de quem degola.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Tamanho
    typeset.size = 'medium';

    /// Peso
    typeset.weight = 'medium';

    /// Categoria
    typeset.grade = 'relic';

    /// Empunhadura
    typeset.wielding = 'two-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'cut',
        staticModifier: 1,
        damage: {
          slash: 10
        },
        penetration: 2,
        recovery: 2,
        range: 'M3'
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
      'Em pré-combates ou tão logo seja usada, vinculante ganha 5 marcadores de temível.\n\n' +
      'Finda alvos que remover.';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponDesolator.gridOrder = m.data.cards.equipments.push( WeaponDesolator ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponDesolator.prototype = Object.create( m.WeaponAxe.prototype, {
  // Construtor
  constructor: { value: WeaponDesolator }
} );

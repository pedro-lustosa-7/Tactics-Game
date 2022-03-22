// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponRadiance = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponRadiance.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `radiance`;

  // Superconstrutor
  m.WeaponSword.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponRadiance.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponSword.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponRadiance );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Resplendor';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Quando desembainhada, da Espada que Resplandece irradia uma luminância como a de um brilhante sol. De toque suave e ardor penetrante, quem fita essa luz tem o coração aquecido, e a alma iluminada.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Tamanho
    typeset.size = 'medium';

    /// Peso
    typeset.weight = 'light';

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
          slash: 6
        },
        penetration: 0,
        recovery: 3,
        range: 'M3'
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
      'Em pré-combates ou tão logo seja usada, vinculante e outros entes teus em sua casa ganham 3 marcadores de encorajado.\n\n' +
      'Remove de vinculante e dos em sua casa a condição "apossado", e previne que eles a ganhem.\n\n' +
      'Fichas na casa de vinculante: sendo pertences, são removidas; do contrário, tornam-se caótica e permanentemente incontroláveis.';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponRadiance.gridOrder = m.data.cards.equipments.push( WeaponRadiance ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponRadiance.prototype = Object.create( m.WeaponSword.prototype, {
  // Construtor
  constructor: { value: WeaponRadiance }
} );

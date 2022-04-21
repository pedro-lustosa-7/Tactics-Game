// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponSmasherMaul = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponSmasherMaul.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-smasher-maul`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.WeaponBludgeon.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponSmasherMaul.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponBludgeon.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponSmasherMaul );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Malho Esmagador';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Destemido, o anão investiu rumo ao inimigo com seu malho encantado, e com facilidade acertou seu busto. Após o impacto, de seu corpo, de pedra, não restou nada senão ruína e pó.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'heavy';

    /// Categoria
    typeset.grade = 'artifact';

    /// Empunhadura
    typeset.wielding = 'two-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'bash',
        staticModifier: 0,
        damage: {
          blunt: 5
        },
        penetration: 0,
        recovery: 0,
        range: 'M2'
      } ],
      // Defesas
      defenses: [ {
        name: 'block',
        staticModifier: -1,
        recovery: 0
      }, {
        name: 'repel',
        staticModifier: -1,
        recovery: 0
      } ]
    }

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Se ataque "bater" infligir ao menos 1 ponto de dano a seu alvo, ele é atordoado durante o resto do segmento em que se estiver caso seu jogador não gaste 1 ponto de destino contestável.\n\n' +
      'Ataque "bater" afasta alvos vinculados a "Pele Rochosa" ao lhes infligir um dano crítico.';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponSmasherMaul.gridOrder = m.data.cards.equipments.push( WeaponSmasherMaul ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponSmasherMaul.prototype = Object.create( m.WeaponBludgeon.prototype, {
  // Construtor
  constructor: { value: WeaponSmasherMaul }
} );

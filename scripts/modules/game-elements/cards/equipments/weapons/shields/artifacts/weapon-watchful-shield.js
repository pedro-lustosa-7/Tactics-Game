// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponWatchfulShield = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponWatchfulShield.init( this );

  // Identificadores
  var size = config.size ?? 'medium',
      { content, content: { typeset }, content: { stats } } = this;

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${size}-watchful-shield`;

  /// Conteúdo

  //// Tipagem

  ///// Tamanho
  typeset.size = size;

  // Superconstrutor
  m.WeaponShield.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  WeaponWatchfulShield.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponShield.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponWatchfulShield );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Escudo Vigilante';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Com sua lança, ele desferiu contra mim várias estocadas em rápida sucessão, mas meu escudo, magicamente animado, propeliu-se em minha defesa mais rápido do que o que meu instinto pôde acompanhar.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'medium';

    /// Categoria
    typeset.grade = 'artifact';

    /// Empunhadura
    typeset.wielding = 'one-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'bash',
        staticModifier: -1,
        damage: {
          blunt: 2
        },
        penetration: 0,
        recovery: 3,
        range: 'M0'
      } ],
      // Defesas
      defenses: [ {
        name: 'block',
        staticModifier: 4,
        recovery: 0
      }, {
        name: 'repel',
        staticModifier: 4,
        recovery: 0
      }, {
        name: 'cover',
        staticModifier: 0,
        recovery: 0
      } ]
    }
  }

  // Ordem inicial das variações desta carta na grade
  WeaponWatchfulShield.gridOrder = m.data.cards.equipments.push( WeaponWatchfulShield ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponWatchfulShield.prototype = Object.create( m.WeaponShield.prototype, {
  // Construtor
  constructor: { value: WeaponWatchfulShield }
} );

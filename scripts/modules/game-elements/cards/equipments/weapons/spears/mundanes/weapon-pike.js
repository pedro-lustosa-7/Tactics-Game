// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const WeaponPike = function ( config = {} ) {
  // Iniciação de propriedades
  WeaponPike.init( this );

  // Identificadores
  var { size = 'medium', grade = 'ordinary' } = config,
      { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 'ordinary', 'masterpiece' ].includes( grade ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${grade}-${size}-pike`;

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
  WeaponPike.init = function ( weapon ) {
    // Chama 'init' ascendente
    m.WeaponSpear.init( weapon );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( weapon instanceof WeaponPike );

    // Atribuição de propriedades de 'content'
    let content = weapon.content;

    /// Título
    content.title = 'Pique';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'A vantagem dos piques está na formação enfileirada de seus combatentes, em que um piqueiro resguarda de ataques seu ladeado.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Peso
    typeset.weight = 'heavy';

    /// Empunhadura
    typeset.wielding = 'two-handed';

    // Atribuição de propriedades de 'content.stats.effectivity.current'
    content.stats.effectivity.current = {
      // Ataques
      attacks: [ {
        name: 'thrust',
        staticModifier: -1,
        damage: {
          pierce: 5
        },
        penetration: 0,
        recovery: 2,
        range: 'M5'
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
      'Dono ganha 1 ataque reativo para cada ataque próximo do oponente em sua zona de engajamento que mire outro ente teu. ' +
      'Esse ataque reativo usa a manobra "perfurar" desta arma, mira quem o provocou, e é desferido antes do ataque de seu alvo.';
  }

  // Ordem inicial das variações desta carta na grade
  WeaponPike.gridOrder = m.data.cards.equipments.push( WeaponPike ) + ( m.data.cards.equipments.length - 1 ) * 5;
}

/// Propriedades do protótipo
WeaponPike.prototype = Object.create( m.WeaponSpear.prototype, {
  // Construtor
  constructor: { value: WeaponPike }
} );

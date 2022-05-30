// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementPitch = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementPitch.init( this );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = 'pitch';

  // Superconstrutor
  m.Implement.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ImplementPitch.init = function ( implement ) {
    // Chama 'init' ascendente
    m.Implement.init( implement );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( implement instanceof ImplementPitch );

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Título
    content.title = 'Piche';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Projéteis banhados em piche tornam-se incendiários, trocando precisão por poder de fogo.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Weapon;

    /// Uso
    typeset.usage = 'dynamic';

    /// Peso
    typeset.weight = 'light';

    /// Categoria
    typeset.grade = 'ordinary';

    /// Empunhadura
    typeset.wielding = 'no-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Vinculante deve ser capaz de atacar com "disparar", cujo dano principal deve ser de perfuração.\n\n' +
      'Ataques "disparar" de vinculante ganham 2 pontos de dano de fogo, mas dobram a penalidade de ataque por alcance efetivo e diminuem este em 1.';

    /// Valida vinculante
    effects.validateAttacher = function ( attacher ) {
      // Identificadores
      var attacherAttacks = attacher?.content?.stats?.effectivity?.current?.attacks,
          targetType = implement.content.typeset.attachability;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attacher.activity == 'active' );
        m.oAssert( ( attacher.deck ?? attacher.summoner.deck ) == implement.deck );
      }

      // Invalida vinculante caso equipamento não possa ser vinculado a ele
      if( !( attacher instanceof targetType ) )
        return m.noticeBar.show(
          `Esse equipamento apenas pode mirar ${m.languages.keywords.getAttachability( targetType.name, { plural: true } ).toLowerCase()}.`, 'warning','lowered'
        );

      // Invalida vinculante caso não tenha ataque 'disparar'
      if( !attacherAttacks.some( attack => attack.name == 'shoot' ) )
        return m.noticeBar.show( 'Vinculante deve ter o ataque "disparar".', 'warning', 'lowered' );

      // Invalida vinculante caso dano principal de seu ataque 'disparar' não seja de perfuração
      if( Object.keys( attacherAttacks.find( attack => attack.name == 'shoot' ).damage )[0] != 'pierce' )
        return m.noticeBar.show( 'Ataque "disparar" de vinculante deve ter um dano principal de perfuração.', 'warning', 'lowered' );

      // Indica que vinculante é válido
      return true;
    }
  }

  // Ordem inicial das variações desta carta na grade
  ImplementPitch.gridOrder = m.data.cards.equipments.push( ImplementPitch ) + ( m.data.cards.equipments.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementPitch.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementPitch }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ImplementPitch = function ( config = {} ) {
  // Iniciação de propriedades
  ImplementPitch.init( this );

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

    // Atribuição de propriedades iniciais

    /// Nome
    implement.name = 'pitch';

    // Atribuição de propriedades de 'content'
    let content = implement.content;

    /// Imagem
    content.image = 'card-front';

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
    typeset.wielding = 'non-handed';

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Valida vinculante
    effects.validateAttacher = function ( attacher ) {
      // Identificadores
      var attacherAttacks = attacher?.content?.stats?.effectivity?.current?.attacks;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( attacher instanceof typeset.attachability );

      // Invalida vinculante caso não tenha ataque 'disparar'
      if( !attacherAttacks.some( attack => attack instanceof m.ManeuverShoot ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText(
          'attacher-invalid-attack', { attack: m.languages.keywords.getManeuver( 'maneuver-shoot' ).toLowerCase() }
        ) );

      // Invalida vinculante caso dano principal de seu ataque 'disparar' não seja de perfuração
      if( Object.keys( attacherAttacks.find( attack => attack instanceof m.ManeuverShoot ).damage )[0] != 'pierce' )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'shoot-invalid-damage' ) );

      // Indica que vinculante é válido
      return true;
    }
  }

  // Ordem inicial das variações desta carta na grade
  ImplementPitch.gridOrder = m.data.cards.items.push( ImplementPitch ) + ( m.data.cards.items.length - 1 ) * 2;
}

/// Propriedades do protótipo
ImplementPitch.prototype = Object.create( m.Implement.prototype, {
  // Construtor
  constructor: { value: ImplementPitch }
} );

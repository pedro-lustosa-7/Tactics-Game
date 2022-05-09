// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GnomeSlinger = function ( config = {} ) {
  // Iniciação de propriedades
  GnomeSlinger.init( this );

  // Identificadores
  var level = config.level ?? 2,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ],
      grade = ( function() {
        switch( level ) {
          case 1:
            return 'rookie';
          case 2:
            return 'regular';
          case 3:
            return 'veteran';
          case 4:
            return 'elite';
        }
      } )();

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( [ 1, 2, 3, 4 ].includes( level ) );

  // Atribuição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${typeset.race}-${grade}-${typeset.role.name}`;

  /// Conteúdo

  //// Título
  content.title = `${ m.languages.keywords.getRoleName( typeset.role.name ) } ${ m.languages.keywords.getExperienceGrade( grade ) }`;

  //// Tipagem

  ///// Experiência
  experience: {
    let experience = typeset.experience;

    // Categoria
    experience.grade = grade;

    // Nível
    experience.level = level;
  }

  // Superconstrutor
  m.Gnome.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 3, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling( { size: 'small' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 4, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling( { size: 'small' } ) );

        // Apetrechos
        this.equip( new m.ImplementPavise( { size: 'small' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 6, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling( { size: 'small' } ) );

        // Apetrechos
        this.equip( new m.ImplementPavise( { size: 'small' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 8, 'sling' );

        // Armas
        this.equip( new m.WeaponDefaultSling( { size: 'small' } ) );

        // Apetrechos
        this.equip( new m.ImplementPavise( { size: 'small' } ) );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GnomeSlinger.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Gnome.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof GnomeSlinger );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'É comum que em suas sociedades muitos gnomos manejem fundas, embora isso seja derivado de motivações antes culturais do que bélicas.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'slinger';
  }

  // Ordem inicial das variações desta carta na grade
  GnomeSlinger.gridOrder = m.data.cards.creatures.push( GnomeSlinger ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
GnomeSlinger.prototype = Object.create( m.Gnome.prototype, {
  // Construtor
  constructor: { value: GnomeSlinger }
} );

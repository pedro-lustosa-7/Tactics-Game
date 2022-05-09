// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OrcMaceman = function ( config = {} ) {
  // Iniciação de propriedades
  OrcMaceman.init( this );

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
  m.Orc.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 1, 'bludgeon' );

        // Armas
        this.equip( new m.WeaponSpikedClub() );

        // Apetrechos
        this.equip( new m.ImplementHorn() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'bludgeon' );

        // Armas
        this.equip( new m.WeaponGada() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 4, 'bludgeon' );

        // Armas
        this.equip( new m.WeaponGada() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 5, 'bludgeon' );

        // Armas
        this.equip( new m.WeaponGada( { grade: 'masterpiece' } ) );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  OrcMaceman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Orc.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof OrcMaceman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Orques claveiros são reconhecidos pela facilidade com que manuseiam gadas de, geralmente, peso superior a 15 quilos. Os ainda sem musculatura suficiente, porém, costumam ser batedores e sinaleiros.'

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'maceman';
  }

  // Ordem inicial das variações desta carta na grade
  OrcMaceman.gridOrder = m.data.cards.creatures.push( OrcMaceman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
OrcMaceman.prototype = Object.create( m.Orc.prototype, {
  // Construtor
  constructor: { value: OrcMaceman }
} );

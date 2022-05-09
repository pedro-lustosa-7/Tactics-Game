// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GoblinMaceman = function ( config = {} ) {
  // Iniciação de propriedades
  GoblinMaceman.init( this );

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
  m.Goblin.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 2, 'bludgeon' );

        // Armas
        this.equip( new m.WeaponFlail( { size: 'small' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 3, 'bludgeon' );

        // Armas
        this.equip( new m.WeaponFlail( { size: 'small' } ) );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.WeaponFlail ).equip( new m.ImplementPoison() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 4, 'bludgeon' );

        // Armas
        this.equip( new m.WeaponFlail( { size: 'small' } ) );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.WeaponFlail ).equip( new m.ImplementPoison() );

        // Trajes
        this.equip( new m.GarmentBrigandine( { size: 'small' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 5, 'bludgeon' );

        // Armas
        this.equip( new m.WeaponFlail( { size: 'small', grade: 'masterpiece' } ) );

        /// Apetrechos
        this.attachments.embedded.find( attachment => attachment instanceof m.WeaponFlail ).equip( new m.ImplementPoison() );

        // Trajes
        this.equip( new m.GarmentBrigandine( { size: 'small' } ) );
    }
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GoblinMaceman.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Goblin.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof GoblinMaceman );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Goblines buscam lutas em que possam desabilitar rapidamente seus alvos, geralmente muito maiores. Maltas com acesso a venenos paralisantes costumam os untar a armas como manguais.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'maceman';
  }

  // Ordem inicial das variações desta carta na grade
  GoblinMaceman.gridOrder = m.data.cards.creatures.push( GoblinMaceman ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
GoblinMaceman.prototype = Object.create( m.Goblin.prototype, {
  // Construtor
  constructor: { value: GoblinMaceman }
} );

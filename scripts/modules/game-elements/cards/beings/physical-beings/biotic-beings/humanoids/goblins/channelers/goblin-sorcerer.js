// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const GoblinSorcerer = function ( config = {} ) {
  // Iniciação de propriedades
  GoblinSorcerer.init( this );

  // Identificadores
  var level = config.level ?? 2,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ],
      grade = ( function() {
        switch( level ) {
          case 1:
            return 'novice';
          case 2:
            return 'disciple';
          case 3:
            return 'adept';
          case 4:
            return 'master';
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
    let fighting = this.content.stats.combativeness.fighting,
        [ channeling, paths ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.paths ];

    // De lutador e canalizador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 1, 'sword' );

        // Armas
        this.equip( new m.WeaponGladius( { size: 'small' } ) );

        // Canalização
        paths.powth.skill = 2;
        break;
      case 2:
        // Habilidades
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.WeaponGladius( { size: 'small' } ) );

        // Canalização
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'negative', 1 ];
        paths.powth.skill = 3;
        break;
      case 3:
        // Habilidades
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.WeaponGladius( { size: 'small' } ) );

        // Canalização
        paths.metoth.skill = 1;
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'negative', 2 ];
        paths.powth.skill = 3;
        break;
      case 4:
        // Habilidades
        fighting.increase( 3, 'sword' );

        // Armas
        this.equip( new m.WeaponGladius( { size: 'small' } ) );

        // Canalização
        paths.metoth.skill = 2;
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'negative', 3 ];
        paths.powth.skill = 3;
    }

    // Definição de configurações finais de canalização
    channeling.close();
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GoblinSorcerer.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Goblin.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof GoblinSorcerer );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Goblines canalizadores costumam liderar sua malta. A mortalidade entre eles, porém, é elevada, visto que apenas um punhado abosca uma posição de comando.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'sorcerer';

    // Atribuição de propriedades de 'content.stats.combativeness'
    let combativeness = content.stats.combativeness;

    /// Habilidade de canalização
    combativeness.channeling = {};
  }

  // Ordem inicial das variações desta carta na grade
  GoblinSorcerer.gridOrder = m.data.cards.creatures.push( GoblinSorcerer ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
GoblinSorcerer.prototype = Object.create( m.Goblin.prototype, {
  // Construtor
  constructor: { value: GoblinSorcerer }
} );

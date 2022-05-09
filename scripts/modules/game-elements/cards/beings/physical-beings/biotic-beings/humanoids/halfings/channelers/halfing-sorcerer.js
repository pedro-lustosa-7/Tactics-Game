// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingSorcerer = function ( config = {} ) {
  // Iniciação de propriedades
  HalfingSorcerer.init( this );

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
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting,
        [ channeling, paths ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.paths ];

    // De lutador e canalizador
    switch( typeset.experience.level ) {
      case 1:
        // Armas
        this.equip( new m.WeaponDefaultCrossbow( { size: 'small' } ) );

        // Canalização
        paths.powth.skill = 1;
        break;
      case 2:
        // Armas
        this.equip( new m.WeaponDefaultCrossbow( { size: 'small' } ) );

        // Apetrechos
        this.equip( new m.ImplementPavise( { size: 'small' } ) );

        // Canalização
        paths.powth.skill = 2;
        break;
      case 3:
        // Armas
        this.equip( new m.WeaponDefaultCrossbow( { size: 'small' } ) );

        // Apetrechos
        this.equip( new m.ImplementPavise( { size: 'small' } ) );

        // Canalização
        paths.powth.skill = 4;
        break;
      case 4:
        // Armas
        this.equip( new m.WeaponDefaultCrossbow( { size: 'small' } ) );

        // Apetrechos
        this.equip( new m.ImplementPavise( { size: 'small' } ) );

        // Canalização
        paths.powth.skill = 5;
    }

    // Definição de configurações finais de canalização
    channeling.close();
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  HalfingSorcerer.init = function ( creature ) {
    // Chama 'init' ascendente
    m.Halfing.init( creature );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( creature instanceof HalfingSorcerer );

    // Atribuição de propriedades de 'content'
    let content = creature.content;

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'A fragilidade de halfings leva muitas de suas vilas a integrarem seus canalizadores a um pelotão de powthes, prontos para protegê-la em embates arriscados demais para lanças e fundas.';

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
  HalfingSorcerer.gridOrder = m.data.cards.creatures.push( HalfingSorcerer ) + ( m.data.cards.creatures.length - 1 ) * 3;
}

/// Propriedades do protótipo
HalfingSorcerer.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: HalfingSorcerer }
} );

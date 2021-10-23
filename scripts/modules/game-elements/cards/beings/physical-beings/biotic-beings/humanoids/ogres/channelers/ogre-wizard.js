// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const OgreWizard = function ( config ) {
  // Iniciação de propriedades
  OgreWizard.init( this );

  // Identificadores
  var level = config?.level ?? 2,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ],
      status = ( function() {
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
  this.name = `${typeset.race}-${status}-${typeset.role.name}`;

  /// Conteúdo

  //// Título
  content.title = `${ m.displayTexts.getRoleName( typeset.role.name ) } ${ m.displayTexts.getExperienceStatus( status ) }`;

  //// Tipagem

  ///// Experiência
  experience: {
    let experience = typeset.experience;

    // Posição
    experience.status = status;

    // Nível
    experience.level = level;
  }

  // Superconstrutor
  m.Ogre.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting,
        [ channeling, paths ] = [ this.content.stats.combativeness.channeling, this.content.stats.combativeness.channeling.paths ];

    // De lutador e canalizador
    switch( typeset.experience.level ) {
      case 1:
        // Apetrechos
        this.equip( new m.Horn( { size: 'large' } ) );

        // Canalização
        paths.metoth.skill = 1;
        break;
      case 2:
        // Armas
        this.equip( new m.MundaneClub( { size: 'large' } ) );

        // Apetrechos
        this.equip( new m.Horn( { size: 'large' } ) );

        // Canalização
        paths.metoth.skill = 2;
        break;
      case 3:
        // Habilidades
        fighting.increase( 1, 'shield' );

        // Armas
        this.equip( new m.MundaneClub( { size: 'large' } ) );
        this.equip( new m.MundaneBuckler( { size: 'large' } ) );

        // Canalização
        paths.metoth.skill = 3;
        break;
      case 4:
        // Habilidades
        fighting.increase( 1, 'shield' );

        // Armas
        this.equip( new m.MundaneClub( { size: 'large' } ) );
        this.equip( new m.MundaneBuckler( { size: 'large', status: 'masterpiece' } ) );

        // Canalização
        paths.metoth.skill = 4;
    }

    // Definição de configurações finais de canalização
    channeling.close();
  }
};

/// Propriedades do construtor
Object.defineProperties( OgreWizard, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Ogre.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof OgreWizard );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Por superstição, ogros costumam proibir a prática de magia em suas aldeias. Todavia, eles permitem que alguns desenvolvam sua energia mágica para que atuem como um antídoto desse veneno.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'wizard';

      // Atribuição de propriedades de 'content.stats.combativeness'
      let combativeness = content.stats.combativeness;

      /// Habilidade de canalização
      combativeness.channeling = {};
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings + ( m.data.cardsAmount.beings - 1 ) * 3,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
OgreWizard.prototype = Object.create( m.Ogre.prototype, {
  // Construtor
  constructor: { value: OgreWizard }
} );

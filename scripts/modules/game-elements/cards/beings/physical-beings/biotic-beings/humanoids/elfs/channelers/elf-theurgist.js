// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ElfTheurgist = function ( config ) {
  // Iniciação de propriedades
  ElfTheurgist.init( this );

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
  m.Elf.call( this, config );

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
        this.equip( new m.MundaneFalchion() );

        // Canalização
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'positive', 2 ];
        paths.powth.skill = 1;
        break;
      case 2:
        // Habilidades
        fighting.increase( 1, 'sword' );

        // Armas
        this.equip( new m.MundaneFalchion() );

        // Trajes
        this.equip( new m.MundaneGambeson() );

        // Canalização
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'positive', 3 ];
        paths.powth.skill = 2;
        [ paths.voth.polarity, paths.voth.skill ] = [ 'positive', 1 ];
        break;
      case 3:
        // Habilidades
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.MundaneFalchion() );
        this.equip( new m.MundaneFalchion() );

        // Trajes
        this.equip( new m.MundaneGambeson() );

        // Canalização
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'positive', 4 ];
        paths.powth.skill = 3;
        [ paths.voth.polarity, paths.voth.skill ] = [ 'positive', 1 ];
        break;
      case 4:
        // Habilidades
        fighting.increase( 2, 'sword' );

        // Armas
        this.equip( new m.MundaneFalchion( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneFalchion( { status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson() );

        // Canalização
        [ paths.enoth.polarity, paths.enoth.skill ] = [ 'positive', 4 ];
        paths.powth.skill = 4;
        [ paths.voth.polarity, paths.voth.skill ] = [ 'positive', 2 ];
    }

    // Definição de configurações finais de canalização
    channeling.close();
  }
};

/// Propriedades do construtor
Object.defineProperties( ElfTheurgist, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Elf.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof ElfTheurgist );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Elfos teurgos comungam, sobretudo, com a natureza, e zelam por seu ambiente comunitário. Para manterem sua harmonia, tendem a repelir qualquer intrusão, muitas vezes letalmente.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'theurgist';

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
ElfTheurgist.prototype = Object.create( m.Elf.prototype, {
  // Construtor
  constructor: { value: ElfTheurgist }
} );

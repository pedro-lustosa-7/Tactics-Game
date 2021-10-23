// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const DwarfAxeman = function ( config ) {
  // Iniciação de propriedades
  DwarfAxeman.init( this );

  // Identificadores
  var level = config?.level ?? 2,
      [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ],
      status = ( function() {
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
  m.Dwarf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let fighting = this.content.stats.combativeness.fighting;

    // De lutador
    switch( typeset.experience.level ) {
      case 1:
        // Habilidades
        fighting.increase( 2, 'axe' );

        // Armas
        this.equip( new m.MundaneBattleAxe() );
        this.equip( new m.MundaneRondache() );
        break;
      case 2:
        // Habilidades
        fighting.increase( 3, 'axe' );
        fighting.increase( 1, 'shield' );

        // Armas
        this.equip( new m.MundaneBattleAxe( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneRondache() );

        // Trajes
        this.equip( new m.MundaneChainMail() );
        break;
      case 3:
        // Habilidades
        fighting.increase( 4, 'axe' );
        fighting.increase( 2, 'shield' );

        // Armas
        this.equip( new m.MundanePollaxe() );
        this.equip( new m.MundaneBattleAxe( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneRondache( { status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundaneChainMail() );
        break;
      case 4:
        // Habilidades
        fighting.increase( 4, 'axe' );
        fighting.increase( 3, 'shield' );

        // Armas
        this.equip( new m.MundanePollaxe() );
        this.equip( new m.MundaneBattleAxe( { status: 'masterpiece' } ) );
        this.equip( new m.MundaneRondache( { status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundanePlateArmor() );
        this.equip( new m.MundaneChainMail() );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( DwarfAxeman, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Dwarf.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof DwarfAxeman );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Em clãs do subterrâneo, machados são as armas de gladiadores. Anões de baixa casta lutam entre si com machados de guerra, ao passo que achas são usadas em lutas entre campeões de Casas.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'axeman';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings + ( m.data.cardsAmount.beings - 1 ) * 3,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
DwarfAxeman.prototype = Object.create( m.Dwarf.prototype, {
  // Construtor
  constructor: { value: DwarfAxeman }
} );

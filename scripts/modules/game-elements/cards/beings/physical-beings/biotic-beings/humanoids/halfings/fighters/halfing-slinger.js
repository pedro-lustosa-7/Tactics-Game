// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const HalfingSlinger = function ( config ) {
  // Iniciação de propriedades
  HalfingSlinger.init( this );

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
  m.Halfing.call( this, config );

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
        this.equip( new m.MundaneSling( { size: 'small' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
        break;
      case 2:
        // Habilidades
        fighting.increase( 5, 'sling' );

        // Armas
        this.equip( new m.MundaneSling( { size: 'small', status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
        break;
      case 3:
        // Habilidades
        fighting.increase( 6, 'sling' );

        // Armas
        this.equip( new m.MundaneSling( { size: 'small', status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundaneChainMail( { size: 'small' } ) );
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
        break;
      case 4:
        // Habilidades
        fighting.increase( 8, 'sling' );

        // Armas
        this.equip( new m.MundaneSling( { size: 'small', status: 'masterpiece' } ) );

        // Trajes
        this.equip( new m.MundaneChainMail( { size: 'small' } ) );
        this.equip( new m.MundaneGambeson( { size: 'small' } ) );
    }
  }
};

/// Propriedades do construtor
Object.defineProperties( HalfingSlinger, {
  // Iniciação de propriedades
  init: {
    value: function ( creature ) {
      // Chama 'init' ascendente
      m.Halfing.init( creature );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( creature instanceof HalfingSlinger );

      // Atribuição de propriedades de 'content'
      let content = creature.content;

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Geralmente, conflitos ofensivos empregados por halfings enfocam táticas de guerrilha, que evitam engajamentos próximos. Nessas ocasiões, fundeiros costumam ser seus principais lutadores.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'slinger';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.beings + ( m.data.cardsAmount.beings - 1 ) * 3,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
HalfingSlinger.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: HalfingSlinger }
} );

// Módulos
import * as m from '../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderDollo = function ( config ) {
  // Iniciação de propriedades
  CommanderDollo.init( this );

  // Superconstrutor
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  { let fighting = this.content.stats.combativeness.fighting;

    // De lutador

    /// Habilidades
    fighting.increase( 4, 'sword' );
    fighting.increase( 1, 'crossbow' );

    /// Armas
    this.equip( new m.MundaneLongsword( { size: 'small', status: 'masterpiece' } ) );
    this.equip( new m.MundaneCrossbow( { size: 'small' } ) );

    /// Trajes
    this.equip( new m.MundaneBrigandine( { size: 'small' } ) );
    this.equip( new m.MundaneGambeson( { size: 'small' } ) );
  }
};

/// Propriedades do construtor
Object.defineProperties( CommanderDollo, {
  // Iniciação de propriedades
  init: {
    value: function ( commander ) {
      // Chama 'init' ascendente
      m.Halfing.init( commander );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( commander instanceof CommanderDollo );

      // Atribuição de propriedades iniciais

      /// Nome
      commander.name = 'commander-dollo';

      // Atribuição de propriedades de 'content'
      let content = commander.content;

      //// Título
      content.title = 'Dollo';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph =
        'Oriundo de uma vila pouco percebida pelas imediações, Dollo desde pequeno ansiava por explorar o mundo. ' +
        'Na juventude, partiu, pois, para uma vida de desbravamentos, e, com o tempo, conquistou a confiança de outros aventureiros, os quais lidera sob o grupo Irmandade Livre.\n' +
        'A Irmandade Livre escolhe suas causas, motivada por tesouros, justiça, ou simplesmente uma boa história.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'swordman';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'commander';

      /// Nível
      experience.level = 4;

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Comando
      stats.command = {
        race: {
          human: { max: 3 },
          orc: { max: 3 },
          elf: { max: 3 },
          dwarf: { max: 3 },
          halfing: { max: 3 },
          gnome: { max: 3 },
          goblin: { max: 3 },
          ogre: { max: 3 },
          joins: { min: 3 }
        },
        role: {
          type: {
            melee: { min: 3 },
            ranged: { min: 1 },
            magical: { min: 1 }
          }
        },
        experience: {
          level: {
            4: { max: Infinity }
          }
        },
        total: { min: 5, max: 8 }
      }
    }
  }
} );

/// Propriedades do protótipo
CommanderDollo.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: CommanderDollo }
} );

// Módulos
import * as m from '../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderTheMagnate = function ( config ) {
  // Iniciação de propriedades
  CommanderTheMagnate.init( this );

  // Superconstrutor
  m.Dwarf.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let command = this.content.stats.command;

    // De comandante

    /// Criaturas
    command.setScope( 'creature', {
      min: 4, max: 12
    } );

    /// Raças
    command.setScope( 'race', {
      human: { max: Infinity },
      dwarf: { max: Infinity },
      halfing: { max: 2 },
      gnome: { max: 2 },
      goblin: { max: 2 },
      ogre: { max: 1 },
      orc: { max: 0 },
      elf: { max: 0 }
    } );

    /// Tipos de atuação
    command.setScope( 'role.type', {
      magical: { max: 3 }
    } );
  }
};

/// Propriedades do construtor
Object.defineProperties( CommanderTheMagnate, {
  // Iniciação de propriedades
  init: {
    value: function ( commander ) {
      // Chama 'init' ascendente
      m.Dwarf.init( commander );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( commander instanceof CommanderTheMagnate );

      // Atribuição de propriedades iniciais

      /// Nome
      commander.name = 'commander-the-magnate';

      // Atribuição de propriedades de 'content'
      let content = commander.content;

      //// Título
      content.title = 'O Magnata';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph =
        'O ditado é que o Magnata foi um dos primeiros a intercambiar relações comerciais entre a superfície e o subterrâneo, e disso fez sua fortuna. ' +
        'Poucos conhecem seu nome, mas ainda menos conhecem outro referido como magnata.\n\n' +
        'Afamado como o anão mais rico que já existiu, o Magnata compra exércitos de mercenários por capricho, e pode empreender guerras quando e onde lhe aprazer.';

      // Atribuição de propriedades de 'content.typeset.role'
      let role = content.typeset.role;

      /// Nome
      role.name = 'civilian';

      // Atribuição de propriedades de 'content.typeset.experience'
      let experience = content.typeset.experience;

      /// Posição
      experience.status = 'commander';

      // Atribuição de propriedades de 'content.stats'
      let stats = content.stats;

      /// Comando
      stats.command = {};
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.commanders,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
CommanderTheMagnate.prototype = Object.create( m.Dwarf.prototype, {
  // Construtor
  constructor: { value: CommanderTheMagnate }
} );

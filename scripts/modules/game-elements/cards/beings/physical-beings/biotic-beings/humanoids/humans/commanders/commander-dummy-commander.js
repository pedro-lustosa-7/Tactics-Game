// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderDummyCommander = function ( config = {} ) {
  // Iniciação de propriedades
  CommanderDummyCommander.init( this );

  // Superconstrutor
  m.Human.call( this, config );

  // Testes de estatísticas
  stats: {
    let command = this.content.stats.command;

    // De comandante

    /// Criaturas
    command.setScope( 'creature', {
      min: 4, max: 8
    } );

    /// Equipamentos
    command.setScope( 'equipment', {
      min: 2
    } );

    /// Magias
    command.setScope( 'magic', {
      min: 5
    } );

    /// Tipos de raça
    command.setScope( 'race', {
      orc: { max: 0 },
      elf: { min: 2 },
      gnome: { max: 0 },
      ogre: { max: 0 }
    } );

    /// Níveis de experiência
    command.setScope( 'experience.level', {
      1: { min: 2 },
      2: { max: 0 },
      3: { max: 0 },
      3: { min: 3 }
    } );
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CommanderDummyCommander.init = function ( commander ) {
    // Chama 'init' ascendente
    m.Human.init( commander );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( commander instanceof CommanderDummyCommander );

    // Atribuição de propriedades iniciais

    /// Nome
    commander.name = 'commander-dummy-commander';

    // Atribuição de propriedades de 'content'
    let content = commander.content;

    //// Título
    content.title = 'Comandante de Testes';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph =
      'Comandante de testes, a aparecer apenas na versão de desenvolvimento deste jogo.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'civilian';

    // Atribuição de propriedades de 'content.typeset.experience'
    let experience = content.typeset.experience;

    /// Categoria
    experience.grade = 'commander';

    // Atribuição de propriedades de 'content.stats'
    let stats = content.stats;

    /// Comando
    stats.command = {};
  }

  // Ordem inicial das variações desta carta na grade
  CommanderDummyCommander.gridOrder = m.data.cards.commanders.unshift( CommanderDummyCommander );
}

/// Propriedades do protótipo
CommanderDummyCommander.prototype = Object.create( m.Human.prototype, {
  // Construtor
  constructor: { value: CommanderDummyCommander }
} );

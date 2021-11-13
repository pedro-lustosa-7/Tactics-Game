// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderDofro = function ( config ) {
  // Iniciação de propriedades
  CommanderDofro.init( this );

  // Superconstrutor
  m.Halfing.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let command = this.content.stats.command,
        fighting = this.content.stats.combativeness.fighting;

    // De comandante

    /// Criaturas
    command.setScope( 'creature', {
      min: 8, max: 8
    } );

    /// Equipamentos
    command.setScope( 'equipment', {
      min: 1
    } );

    /// Raças
    command.setScope( 'race', {
      human: { max: 1 },
      orc: { max: 1 },
      elf: { max: 1 },
      dwarf: { max: 1 },
      halfing: { min: 3, max: 3 },
      gnome: { max: 1 },
      goblin: { max: 1 },
      ogre: { max: 1 }
    } );

    /// Tipos de atuação
    command.setScope( 'role.type', {
      melee: { min: 2, max: 4 },
      ranged: { min: 1, max: 3 },
      magical: { min: 1, max: 3 }
    } );

    /// Níveis de experiência
    command.setScope( 'experience.level', {
      1: { max: 3 },
      2: { max: 3 },
      3: { max: 3 },
      4: { max: 3 }
    } );

    /// Junções
    command.setScope( 'joins', {
      'race': { min: 2 }
    } );

    // De lutador

    /// Habilidades
    fighting.increase( 2, 'sword' );
    fighting.increase( 1, 'crossbow' );

    /// Armas
    this.equip( new m.MundaneLongsword( { size: 'small' } ) );
    this.equip( new m.MundaneCrossbow( { size: 'small' } ) );

    /// Trajes
    this.equip( new m.MundaneBrigandine( { size: 'small' } ) );
    this.equip( new m.MundaneGambeson( { size: 'small' } ) );
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CommanderDofro.init = function ( commander ) {
    // Chama 'init' ascendente
    m.Halfing.init( commander );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( commander instanceof CommanderDofro );

    // Atribuição de propriedades iniciais

    /// Nome
    commander.name = 'commander-dofro';

    // Atribuição de propriedades de 'content'
    let content = commander.content;

    //// Título
    content.title = 'Dofro';

    /// Imagem
    content.image = 'card-front-circle';

    /// Epígrafe
    content.epigraph =
      'Originalmente um pastor, Dofro foi impelido às armas por um canalizador que, passando-se por um viajante, raptara-o ao visitar sua vila. ' +
      'Segundo ele, os anais cósmicos predestinam Dofro a destruir um artefato que obterá via um combate, ou, do contrário, uma força maligna o usará para conquistar o mundo.\n\n' +
      'Desde então, Dofro conseguiu recrutar alguns combatentes para sua causa, e, alerta, treina para o dia do encontro com o artefato.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'swordman';

    // Atribuição de propriedades de 'content.typeset.experience'
    let experience = content.typeset.experience;

    /// Categoria
    experience.grade = 'commander';

    /// Nível
    experience.level = 1;

    // Atribuição de propriedades de 'content.stats'
    let stats = content.stats;

    /// Comando
    stats.command = {};

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Na montagem de teu baralho principal, deves obrigatória e gratuitamente incluir um artefato, alcunhado de "precioso".\n\n' +
      'Ao fim de arranjos, deves permutar o precioso com uma carta do oponente que não [seu comandante/um artefato].\n\n' +
      'Em batalhas, derrotas o oponente assim que o precioso não estiver ativo.';
  }

  // Ordem inicial das variações desta carta na grade
  CommanderDofro.gridOrder = m.data.cards.commanders.push( CommanderDofro );
}

/// Propriedades do protótipo
CommanderDofro.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: CommanderDofro }
} );

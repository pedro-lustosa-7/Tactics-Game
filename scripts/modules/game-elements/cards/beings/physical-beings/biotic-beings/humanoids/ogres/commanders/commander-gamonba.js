// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderGamonba = function ( config = {} ) {
  // Iniciação de propriedades
  CommanderGamonba.init( this );

  // Superconstrutor
  m.Ogre.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let command = this.content.stats.command,
        fighting = this.content.stats.combativeness.fighting;

    // De comandante
    command.setScopes( {
      creature: {
        race: {
          halfing: { min: 3, max: 6 },
          goblin: { min: 3, max: 6 },
          human: { max: 0 },
          orc: { max: 0 },
          elf: { max: 0 },
          dwarf: { max: 0 },
          gnome: { max: 0 },
          ogre: { max: 0 }
        },
        roleType: {
          melee: { min: 2, max: 6 },
          ranged: { min: 0, max: 3 },
          magical: { min: 0, max: 3 }
        },
        experienceLevel: {
          1: { min: 2 },
          2: { min: 3 }
        },
        total: { min: 6, max: 9 }
      },
      equipment: {
        grade: {
          masterpiece: { max: 0 },
          relic: { max: 0 }
        },
        total: { max: 20 }
      },
      magic: {
        total: { max: 20 }
      }
    } );

    // De lutador

    /// Habilidades
    fighting.increase( 4, 'axe' );

    /// Armas
    this.equip( new m.WeaponBardiche( { size: 'large' } ) );
  }
};

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CommanderGamonba.init = function ( commander ) {
    // Chama 'init' ascendente
    m.Ogre.init( commander );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( commander instanceof CommanderGamonba );

    // Atribuição de propriedades iniciais

    /// Nome
    commander.name = 'commander-gamonba';

    // Atribuição de propriedades de 'content'
    let content = commander.content;

    /// Título
    content.title = 'Gamonba';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph =
      'Marginalizada por seu desejo de se tornar uma guerreira a despeito de seu sexo, ainda jovem Gamonba foi coagida a abandonar sua vila ogra.';

    // Atribuição de propriedades de 'content.typeset.role'
    let role = content.typeset.role;

    /// Nome
    role.name = 'axeman';

    // Atribuição de propriedades de 'content.typeset.experience'
    let experience = content.typeset.experience;

    /// Categoria
    experience.grade = 'commander';

    /// Nível
    experience.level = 3;

    // Atribuição de propriedades de 'content.stats'
    let stats = content.stats;

    /// Comando
    stats.command = {};

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Este comandante desreleva o efeito de "Caminhada Lenta" ao ocupar zonas de engajamento já com ao menos 1 tropa tua.\n\n' +
      'Enquanto este comandante ocupar casas com: halfings teus, atos contra ele para os quais possas usar pontos de destino os usam automática e gratuitamente; goblines teus, sua ação "desengajar" se torna livre, e pode mirar outras zonas de engajamento existentes.';
  }

  // Ordem inicial das variações desta carta na grade
  CommanderGamonba.gridOrder = m.data.cards.commanders.push( CommanderGamonba );
}

/// Propriedades do protótipo
CommanderGamonba.prototype = Object.create( m.Ogre.prototype, {
  // Construtor
  constructor: { value: CommanderGamonba }
} );

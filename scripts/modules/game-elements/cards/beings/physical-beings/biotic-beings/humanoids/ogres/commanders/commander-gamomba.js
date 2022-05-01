// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderGamomba = function ( config = {} ) {
  // Iniciação de propriedades
  CommanderGamomba.init( this );

  // Superconstrutor
  m.Ogre.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    let command = this.content.stats.command,
        fighting = this.content.stats.combativeness.fighting;

    // De comandante

    /// Escopos do comando
    command.setScopes( {
      creature: {
        total: { min: 6, max: 9 },
        race: {
          halfing: { min: 3, max: 6 },
          goblin: { min: 3, max: 6 }
        },
        roleType: {
          melee: { min: 2, max: 6 },
          ranged: { max: 3 },
          magical: { max: 3 }
        },
        experienceLevel: {
          1: { max: 7 },
          2: { min: 2, max: 9 },
          3: { max: 7 },
          4: { max: 7 }
        }
      },
      equipment: {
        total: { max: 20 },
        grade: {
          ordinary: { max: 20 },
          artifact: { max: 20 }
        }
      },
      magic: {
        total: { max: 20 }
      }
    } );

    /// Moedas disponíveis
    Object.assign( command.availableCoins, {
      mainDeck: 3500, sideDeck: 1160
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
  CommanderGamomba.init = function ( commander ) {
    // Chama 'init' ascendente
    m.Ogre.init( commander );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( commander instanceof CommanderGamomba );

    // Atribuição de propriedades iniciais

    /// Nome
    commander.name = 'commander-gamomba';

    // Atribuição de propriedades de 'content'
    let content = commander.content;

    /// Título
    content.title = 'Gamomba';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph =
      'Marginalizada por desejar se tornar uma guerreira a despeito de seu sexo, ainda jovem Gamomba abandonou sua aldeia ogra em busca de maior acolhimento.\n\n' +
      'Seus deambulos acabaram quando encontrou moradia em uma vila halfing já habituada a abrigar goblines desertores de maltas próximas. Com o tempo, Gamomba se tornou a principal protetora e matriarca da vila, sendo lá alcunhada de Grande Mãe.';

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
      'Este comandante desconsidera o efeito de "Caminhada Lenta" ao [entrar/sair] de zonas de engajamento com ao menos 1 tropa tua.\n\n' +
      'Enquanto este comandante ocupar casas com: halfings teus, atos contra ele para os quais possas gastar pontos de destino os usam automática e gratuitamente; goblines teus, sua ação "engajar" se torna livre, e também pode mirar qualquer zona de engajamento ocupada.';
  }

  // Ordem inicial das variações desta carta na grade
  CommanderGamomba.gridOrder = m.data.cards.commanders.push( CommanderGamomba );
}

/// Propriedades do protótipo
CommanderGamomba.prototype = Object.create( m.Ogre.prototype, {
  // Construtor
  constructor: { value: CommanderGamomba }
} );

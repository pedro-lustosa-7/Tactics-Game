// Módulos
import * as m from '../../../../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CommanderDofro = function ( config = {} ) {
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

    /// Escopos do comando
    command.setScopes( {
      creature: {
        total: { min: 8, max: 8, constraint: {
          check: ( ...cards ) => cards.every( card =>
            ( card.content.typeset.race != 'halfing' || card.content.typeset.role.type != 'magical' ) && card.content.typeset.experience.grade != 'elite'
          ),
          description:
            'Sem ' + m.languages.keywords.getRace( 'halfing', { plural: true } ).toLowerCase() + ' ' +
            m.languages.keywords.getRoleType( 'magical', { person: true, plural: true } ).toLowerCase() + '; obrigatório ' +
            m.languages.keywords.getRoleType( 'magical', { person: true } ).toLowerCase() + ' de ' +
            m.languages.keywords.getExperienceLevel( 4 ).toLowerCase() + '.'
        } },
        race: {
          human: { max: 1 },
          orc: { max: 1 },
          elf: { max: 1 },
          dwarf: { max: 1 },
          halfing: { min: 3, max: 3 },
          gnome: { max: 1 },
          goblin: { max: 1 },
          ogre: { max: 1 }
        },
        roleType: {
          melee: { min: 2, max: 4 },
          ranged: { min: 1, max: 3 },
          magical: { min: 1, max: 3 }
        },
        experienceLevel: {
          1: { max: 7 },
          2: { max: 7 },
          3: { max: 3 },
          4: { min: 1, max: 1 }
        }
      },
      equipment: {
        total: { min: 5, max: 21 },
        grade: {
          ordinary: { max: 21 },
          masterpiece: { max: 21 },
          artifact: { max: 21 },
          relic: { min: 1, max: 1 }
        }
      },
      magic: {
        total: { max: 16 }
      }
    } );

    /// Moedas disponíveis
    Object.assign( command.availableCoins, {
      mainDeck: 2750, sideDeck: 920
    } );

    // De lutador

    /// Habilidades
    fighting.increase( 2, 'sword' );
    fighting.increase( 1, 'crossbow' );

    /// Armas
    this.equip( new m.WeaponLongsword( { size: 'small' } ) );
    this.equip( new m.WeaponDefaultCrossbow( { size: 'small' } ) );

    /// Trajes
    this.equip( new m.GarmentBrigandine( { size: 'small' } ) );
    this.equip( new m.GarmentGambeson( { size: 'small' } ) );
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

    /// Título
    content.title = 'Dofro';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph =
      'Originalmente um pastor, Dofro foi impelido às armas por um canalizador que, passando-se por um viajante, raptara-o ao visitar sua vila. ' +
      'Segundo ele, os anais cósmicos predestinam Dofro a destruir uma relíquia que obterá via um combate, ou, do contrário, uma força maligna a usará para conquistar o mundo.\n\n' +
      'Desde então, Dofro conseguiu recrutar alguns combatentes para sua causa, e, alerta, treina para o dia do encontro com a relíquia.';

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
      'Ao fim de arranjos, deves trocar tua relíquia com uma carta do baralho principal do oponente: que não [seu comandante/uma relíquia]; de preço igual ou menor que o da relíquia. ' +
      'Se o tamanho da relíquia trocada não for igual ao de nenhum ente de seu novo baralho, ele muda para o de seu comandante.\n\n' +
      'Em batalhas, derrotas o oponente caso a relíquia trocada não esteja ativa.';
  }

  // Ordem inicial das variações desta carta na grade
  CommanderDofro.gridOrder = m.data.cards.commanders.push( CommanderDofro );
}

/// Propriedades do protótipo
CommanderDofro.prototype = Object.create( m.Halfing.prototype, {
  // Construtor
  constructor: { value: CommanderDofro }
} );

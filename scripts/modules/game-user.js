// Módulos
import * as m from '../modules.js';

// Identificadores

/// Base do módulo
export const GameUser = function ( config = {} ) {
  // Iniciação de propriedades
  GameUser.init( this );

  // Identificadores
  var { userData } = config,
      { account } = this;

  // Configurações gerais

  /// Atribuição do nome
  this.name = userData.name;

  /// Atribuição do nome de exibição
  account.displayName = this.name.oToProperNoun();

  /// Atribuição da imagem
  account.image = '/assets/images/photos/user-placeholder.jpg';

  // Itera por objetos de baralho do usuário
  for( let deck of userData.decks ) this.decks.push( m.Deck.load( deck ) );

  /// Baralhos
  // sampleDecks: {
  //   // Primeiro
  //   firstDeck: {
  //     // Baralho de amostra 1
  //     let firstMainDeck = new m.MainDeck( { displayName: m.languages.snippets.getPrebuiltDeck( 'first-sample' ), owner: this } );

  //     /// Adição das cartas
  //     firstMainDeck.add( [
  //       new m.CommanderGaspar(),
  //       new m.DwarfSwordsman( { level: 4 } ),
  //       new m.DwarfSwordsman( { level: 3 } ),
  //       new m.HumanAxeman( { level: 3 } ),
  //       new m.DwarfMaceman( { level: 3 } ),
  //       new m.ElfBowman( { level: 2 } ),
  //       new m.ElfWarlock( { level: 4 } ),
  //       new m.ElfWarlock( { level: 3 } ),
  //       new m.HumanWarlock( { level: 3 } ),
  //       new m.ElfWizard( { level: 3 } ),
  //       new m.GarmentRobeOfTheMagi(),
  //       new m.ImplementScepterOfCommand(),
  //       new m.ImplementEctoplasmUrn(),
  //       new m.ImplementAwarenessPotion(),
  //       new m.ImplementAwarenessPotion(),
  //       new m.SpellShape(),
  //       new m.SpellFreeze(),
  //       new m.SpellAttract(),
  //       new m.SpellDecay(),
  //       new m.SpellMageArmor(),
  //       new m.SpellFlamingDarts(),
  //       new m.SpellAirCocoon(),
  //       new m.SpellUnliveliness(),
  //       new m.SpellFear(),
  //       new m.SpellSubmission(),
  //       new m.SpellAstralProjection(),
  //       new m.SpellAstralProjection(),
  //       new m.SpellBodyTakeover(),
  //       new m.SpellTheChalice(),
  //       new m.SpellTheEnd()
  //     ], true );

  //     // Baralho coadjuvante
  //     let firstSideDeck = new m.SideDeck( { mainDeck: firstMainDeck } );

  //     /// Adição das cartas
  //     firstSideDeck.add( [
  //       new m.DwarfCrossbowman( { level: 1 } ),
  //       new m.ImplementPitch(),
  //       new m.ImplementStrengthBracelets(),
  //       new m.ImplementResolveDiadem(),
  //       new m.ImplementBlazingStaff(),
  //       new m.SpellConsume(),
  //       new m.SpellMageArmor(),
  //       new m.SpellMagicalMissile(),
  //       new m.SpellTheBeast(),
  //       new m.SpellTheLure()
  //     ], true );

  //     // Inclusão do baralho no arranjo de baralhos do usuário
  //     this.decks.push( firstMainDeck );
  //   }

  //   // Segundo
  //   secondDeck: {
  //     // Baralho de amostra 2
  //     let secondMainDeck = new m.MainDeck( { displayName: m.languages.snippets.getPrebuiltDeck( 'second-sample' ), owner: this } );

  //     /// Adição das cartas
  //     secondMainDeck.add( [
  //       new m.CommanderIxohch(),
  //       new m.OrcMaceman( { level: 2 } ),
  //       new m.OrcSpearman( { level: 2 } ),
  //       new m.OrcSpearman( { level: 2 } ),
  //       new m.OgreAxeman( { level: 3 } ),
  //       new m.OgreAxeman( { level: 3 } ),
  //       new m.GoblinMaceman( { level: 3 } ),
  //       new m.OrcBowman( { level: 2 } ),
  //       new m.OrcWarlock( { level: 4 } ),
  //       new m.OrcSorcerer( { level: 4 } ),
  //       new m.GoblinSorcerer( { level: 2 } ),
  //       new m.OgreWizard( { level: 2 } ),
  //       new m.GarmentArmorOfTheHeroes( { size: 'large' } ),
  //       new m.ImplementVigilAmulet(),
  //       new m.ImplementPoison(),
  //       new m.SpellPoke(),
  //       new m.SpellSuppress(),
  //       new m.SpellConsume(),
  //       new m.SpellAbiosphere(),
  //       new m.SpellWeakness(),
  //       new m.SpellPainTwist(),
  //       new m.SpellBodyCleansing(),
  //       new m.SpellGrowth(),
  //       new m.SpellRegeneration(),
  //       new m.SpellMagicalMissile(),
  //       new m.SpellMiasma(),
  //       new m.SpellUnliveliness(),
  //       new m.SpellRage(),
  //       new m.SpellTheWinter(),
  //       new m.SpellTheTruce()
  //     ], true );

  //     // Baralho coadjuvante
  //     let secondSideDeck = new m.SideDeck( { mainDeck: secondMainDeck } );

  //     /// Adição das cartas
  //     secondSideDeck.add( [
  //       new m.OrcBowman( { level: 3 } ),
  //       new m.GoblinAxeman( { level: 3 } ),
  //       new m.GarmentPlateArmor( { size: 'large' } ),
  //       new m.ImplementPoison(),
  //       new m.ImplementOrichalcumPendant(),
  //       new m.ImplementFrenzyFragrance(),
  //       new m.SpellGrowth(),
  //       new m.SpellRegeneration(),
  //       new m.SpellMageArmor(),
  //       new m.SpellAbyssalEvocation()
  //     ], true );

  //     // Inclusão do baralho no arranjo de baralhos do usuário
  //     this.decks.push( secondMainDeck );
  //   }
  // }
}

/// Propriedades do construtor
defineProperties: {
  // Usuário atual
  GameUser.current = null;

  // Iniciação de propriedades
  GameUser.init = function ( user ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( user instanceof GameUser );

    // Atribuição de propriedades iniciais

    /// Nome
    user.name = '';

    /// Informações da conta
    user.account = {};

    /// Baralhos
    user.decks = [];

    // Propriedades de 'account'
    let account = user.account;

    /// Nome de exibição
    account.displayName = '';

    /// Imagem
    account.image = '';
  }
}

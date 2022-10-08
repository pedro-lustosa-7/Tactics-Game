// Módulos
import * as m from '../modules.js';

// Identificadores

/// Base do módulo
export const GameUser = function ( config = {} ) {
  // Iniciação de propriedades
  GameUser.init( this );

  // Identificadores
  var { account } = this;

  // Atribuição de propriedades

  /// Nome
  this.name = 'user-1';

  /// Conta

  //// Nome de exibição
  account.displayName = m.languages.snippets.testUser;

  //// Imagem
  account.image = '/assets/images/photos/user-placeholder.jpg';

  /// Baralhos
  sampleDecks: {
    // Primeiro
    firstDeck: {
      // Baralho de amostra 1
      let firstMainDeck = new m.MainDeck( { name: 'first-sample', owner: this } );

      /// Adição das cartas
      firstMainDeck.add( [
        new m.CommanderGaspar(),
        new m.HumanAxeman( { level: 3 } ),
        new m.HumanWarlock( { level: 3 } ),
        new m.ElfSlingman( { level: 3 } ),
        new m.ElfWarlock( { level: 3 } ),
        new m.ElfWarlock( { level: 3 } ),
        new m.ElfWizard( { level: 4 } ),
        new m.DwarfMaceman( { level: 3 } ),
        new m.DwarfSwordsman( { level: 3 } ),
        new m.DwarfSwordsman( { level: 4 } ),
        new m.GarmentArmorOfTheHeroes(),
        new m.ImplementScepterOfCommand(),
        new m.ImplementEctoplasmUrn(),
        new m.ImplementAwarenessPotion(),
        new m.ImplementAwarenessPotion(),
        new m.SpellWeave(),
        new m.SpellBurn(),
        new m.SpellPoke(),
        new m.SpellFreeze(),
        new m.SpellMagicalMissile(),
        new m.SpellFireball(),
        new m.SpellUnliveliness(),
        new m.SpellSubmission(),
        new m.SpellAstralProjection(),
        new m.SpellAstralProjection(),
        new m.SpellAkashicBorrowing(),
        new m.SpellAbyssalEvocation(),
        new m.SpellPyroticAnimation(),
        new m.SpellTheWinter(),
        new m.SpellTheDaeva()
      ], true );

      // Baralho coadjuvante
      let firstSideDeck = new m.SideDeck( { name: 'first-sample', mainDeck: firstMainDeck } );

      /// Adição das cartas
      firstSideDeck.add( [
        new m.WeaponDesolator(),
        new m.ImplementBlazingStaff(),
        new m.ImplementRingOfProtection(),
        new m.ImplementAnticombustibleOil(),
        new m.ImplementAnticombustibleOil(),
        new m.SpellMageArmor(),
        new m.SpellMageArmor(),
        new m.SpellEnergyWall(),
        new m.SpellLiveliness(),
        new m.SpellTheEnd()
      ], true );

      // Nome de exibição
      firstMainDeck.displayName = m.languages.snippets.getPrebuiltDeck( firstMainDeck.name );

      // Inclusão do baralho no arranjo de baralhos do usuário
      this.decks.push( firstMainDeck );
    }

    // Segundo
    secondDeck: {
      // Baralho de amostra 2
      let secondMainDeck = new m.MainDeck( { name: 'second-sample', owner: this } );

      /// Adição das cartas
      secondMainDeck.add( [
        new m.CommanderIxohch(),
        new m.OrcMaceman( { level: 1 } ),
        new m.OrcSpearman( { level: 2 } ),
        new m.OrcBowman( { level: 3 } ),
        new m.OrcBowman( { level: 3 } ),
        new m.OrcSorcerer( { level: 3 } ),
        new m.OrcSorcerer( { level: 4 } ),
        new m.GoblinMaceman( { level: 2 } ),
        new m.GoblinSorcerer( { level: 2 } ),
        new m.OgreAxeman( { level: 3 } ),
        new m.OgreAxeman( { level: 3 } ),
        new m.OgreWizard( { level: 3 } ),
        new m.GarmentGambeson( { size: 'large' } ),
        new m.GarmentPlateArmor( { size: 'large' } ),
        new m.GarmentPlateArmor( { size: 'large' } ),
        new m.ImplementOrichalcumPendant(),
        new m.ImplementResolveDiadem(),
        new m.ImplementAnvilOfSouls(),
        new m.SpellPoke(),
        new m.SpellSuppress(),
        new m.SpellConsume(),
        new m.SpellRegeneration(),
        new m.SpellRegeneration(),
        new m.SpellBodyCleansing(),
        new m.SpellBodyCleansing(),
        new m.SpellGrowth(),
        new m.SpellMagicalMissile(),
        new m.SpellMiasma(),
        new m.SpellTheHoard(),
        new m.SpellTheTruce()
      ], true );

      // Baralho coadjuvante
      let secondSideDeck = new m.SideDeck( { name: 'second-sample', mainDeck: secondMainDeck } );

      /// Adição das cartas
      secondSideDeck.add( [
        new m.OrcBowman( { level: 4 } ),
        new m.GarmentBoneMail( { size: 'large' } ),
        new m.ImplementFlyingCarpet(),
        new m.ImplementAwarenessPotion(),
        new m.ImplementAwarenessPotion(),
        new m.SpellBodyCleansing(),
        new m.SpellMageArmor(),
        new m.SpellMageArmor(),
        new m.SpellWhirlwind(),
        new m.SpellTheWinter()
      ], true );

      // Nome de exibição
      secondMainDeck.displayName = m.languages.snippets.getPrebuiltDeck( secondMainDeck.name );

      // Inclusão do baralho no arranjo de baralhos do usuário
      this.decks.push( secondMainDeck );
    }
  }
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

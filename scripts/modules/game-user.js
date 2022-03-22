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
  account.displayName = 'Usuário de Testes';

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
        new m.CommanderIxohch(),
        new m.OrcMaceman( { level: 1 } ),
        new m.OrcAxeman( { level: 4 } ),
        new m.OrcAxeman( { level: 2 } ),
        new m.GoblinMaceman( { level: 2 } ),
        new m.GoblinAxeman( { level: 3 } ),
        new m.OgreMaceman( { level: 3 } ),
        new m.OgreWizard( { level: 1 } ),
        new m.GoblinSorcerer( { level: 3 } ),
        new m.OrcWarlock( { level: 4 } ),
        new m.OrcBowman( { level: 2 } ),
        new m.WeaponGada( { size: 'large' } ),
        new m.WeaponBardiche( { grade: 'masterpiece' } ),
        new m.ImplementWolfmancyFlute(),
        new m.GarmentBoneMail( { size: 'large' } ),
        new m.MagicDecay(),
        new m.MagicShrinkage(),
        new m.MagicRuination(),
        new m.MagicHeartstop(),
        new m.MagicAbiosphere(),
        new m.MagicHypogravity(),
        new m.MagicPoke(),
        new m.MagicTear(),
        new m.MagicAstralProjection(),
        new m.MagicRage(),
        new m.MagicThunderStrike(),
        new m.MagicMacabreCommunion(),
        new m.MagicNatureCall(),
        new m.MagicThePlot(),
        new m.MagicTheHoard()
      ], true );

      // Baralho coadjuvante
      let firstSideDeck = new m.SideDeck( { name: 'first-sample', mainDeck: firstMainDeck } );

      /// Adição das cartas
      firstSideDeck.add( [
        new m.OgreAxeman( { level: 3 } ),
        new m.GoblinCrossbowman( { level: 2 } ),
        new m.WeaponScutum(),
        new m.WeaponBattleAxe(),
        new m.MagicFieryRain(),
        new m.MagicIronskin(),
        new m.MagicTheSpring(),
        new m.MagicTheLure(),
        new m.MagicAbyssalEvocation(),
        new m.MagicFissure()
      ], true );

      // Nome de exibição
      firstMainDeck.displayName = 'Primeiro Baralho de Amostra';

      // Inclusão do baralho no arranjo de baralhos do usuário
      this.decks.push( firstMainDeck );
    }

    // Segundo
    secondDeck: {
      // Baralho de amostra 2
      let secondMainDeck = new m.MainDeck( { name: 'second-sample', owner: this } );

      /// Adição das cartas
      secondMainDeck.add( [
        new m.CommanderDofro(),
        new m.HalfingSpearman( { level: 1 } ),
        new m.GnomeTheurgist( { level: 4 } ),
        new m.DwarfAxeman( { level: 3 } ),
        new m.HalfingSlinger( { level: 3 } ),
        new m.HumanWarlock( { level: 3 } ),
        new m.HalfingCrossbowman( { level: 1 } ),
        new m.ElfSpearman( { level: 2 } ),
        new m.OrcSpearman( { level: 1 } ),
        new m.ImplementHorn( { size: 'small' } ),
        new m.WeaponSpikedClub(),
        new m.WeaponWarHammer(),
        new m.GarmentChainMail( { size: 'small' } ),
        new m.GarmentBrigandine(),
        new m.MagicMageArmor(),
        new m.GarmentMartyrShroud(),
        new m.ImplementMaskOfConcealment(),
        new m.MagicAkashicBorrowing(),
        new m.ImplementPoison(),
        new m.MagicTheSeeker(),
        new m.WeaponSmasherMaul(),
        new m.MagicTelepathy(),
        new m.MagicSubmission(),
        new m.MagicEarthDen(),
        new m.MagicAuspiciousWinds(),
        new m.MagicTheChampion(),
        new m.MagicSuppress(),
        new m.MagicStoneskin(),
        new m.MagicOrchestrate(),
        new m.MagicWeave()
      ], true );

      // Baralho coadjuvante
      let secondSideDeck = new m.SideDeck( { name: 'second-sample', mainDeck: secondMainDeck } );

      /// Adição das cartas
      secondSideDeck.add( [
        new m.HumanMaceman( { level: 3 } ),
        new m.HumanAxeman( { level: 2 } ),
        new m.DwarfCrossbowman( { level: 1 } ),
        new m.GnomeWarlock( { level: 3 } ),
        new m.WeaponFlail(),
        new m.GarmentGambeson(),
        new m.ImplementPoison(),
        new m.WeaponLongbow(),
        new m.MagicBarkskin(),
        new m.MagicConsume()
      ], true );

      // Nome de exibição
      secondMainDeck.displayName = 'Segundo Baralho de Amostra';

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

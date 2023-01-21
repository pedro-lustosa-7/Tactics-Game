// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionAttack = function ( config = {} ) {
  // Iniciação de propriedades
  ActionAttack.init( this );

  // Identificadores
  var { committer } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Being );
    m.oAssert( [ 'primary', 'secondary' ].some( rank => committer.content.stats.effectivity.maneuvers[ rank ].attacks?.length ) );
    m.oAssert( committer.activity == 'active' );
  }

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ActionAttack.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionAttack );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-attack';

    /// Palcos do fluxo
    action.targetStages = [ m.CombatPeriod ];

    /// Ataque a ser acionado
    action.attack = null;

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { committer, attack } = this,
          validDefenses = [],
          defense = null;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attack.constructor instanceof Object );
        m.oAssert( attack.maneuver instanceof m.OffensiveManeuver );
        m.oAssert( [ 'primary', 'secondary' ].some( rank => committer.content.stats.effectivity.maneuvers[ rank ] == attack.maneuverSource ) );
      }

      // Adiciona esta ação ao arranjo de ações em andamento
      m.GameAction.currents.unshift( this );

      // Monta barra sobre notificação de seleção de alvo
      new m.StaticBar( {
        name: this.name,
        barText: m.languages.notices.getChoiceText( 'choose-target-being' ),
        isRemovable: true,
        removeHoverText: m.languages.snippets.getUserInterfaceAction( 'cancel' ),
        removeAction: this.cancel.bind( this )
      } );

      // Interrompe execução da função para seleção de seu alvo
      let defender = this.target = yield;

      // Define defesas válidas
      setValidDefenses: {
        // Identificadores
        let defenderManeuvers = defender.content.stats.effectivity.maneuvers;

        // Itera por fontes de manobras
        for( let rank of [ 'primary', 'secondary' ] ) {
          // Filtra fontes de manobras para as que defensor não tenha mais pontos usáveis
          if( !defenderManeuvers[ rank ].currentPoints ) continue;

          // Itera por defesas da fonte de manobras alvo
          for( let defense of defenderManeuvers[ rank ].defenses ) {
            // Filtra defesa "Equivar"
            if( defense instanceof m.ManeuverDodge ) continue;

            // Filtra defesas inválidas para o ataque de acionante
            if( !attack.maneuver.defenses.includes( defense.constructor ) ) continue;

            // Adiciona defesa alvo ao arranjo de defesas válidas
            validDefenses.push( {
              maneuver: defense, maneuverSource: defenderManeuvers[ rank ]
            } );
          }
        }

        // Caso 'Esquivar' não seja uma defesa válida, encerra bloco
        if( !attack.maneuver.defenses.includes( m.ManeuverDodge ) ) break setValidDefenses;

        // Caso defensor não tenha defesa 'Esquivar', encerra bloco
        if( !defenderManeuvers.natural.current.defenses.find( defense => defense instanceof m.ManeuverDodge ) ) break setValidDefenses;

        // Caso defensor não tenha nenhum ponto de agilidade restante, encerra bloco
        if( !defender.content.stats.attributes.current.agility ) break setValidDefenses;

        // Adiciona 'Esquivar' ao arranjo de defesas válidas
        validDefenses.push( {
          maneuver: defenderManeuvers.natural.current.defenses.find( defense => defense instanceof m.ManeuverDodge ),
          maneuverSource: defenderManeuvers.natural.current
        } );
      }

      // Seleciona defesa para ataque
      selectDefense: {
        // Caso não haja defesas válidas, encerra bloco
        if( !validDefenses.length ) break selectDefense;

        // Para caso haja apenas 1 defesa válida
        if( validDefenses.length == 1 ) {
          // Define defesa válida como a escolhida
          defense = validDefenses[ 0 ];

          // Encerra bloco
          break selectDefense;
        }

        // Seleção da defesa

        /// Geração da modal
        let modal = new m.SelectModal( {
          text: m.languages.notices.getModalText(
            'select-defense-for-attack', { attack: attack.maneuver, maneuverSource: attack.maneuverSource, attacker: committer }
          ),
          inputsArray: validDefenses.map( function ( defense ) {
            return {
              text: m.languages.keywords.getManeuver( defense.maneuver.name ) + ' (' + (
                defense.maneuverSource.source ? `${ defense.maneuverSource.source.content.designation.title } – ` : ''
              ) + ( defense.maneuverSource.currentPoints ?? defender.content.stats.attributes.current.agility ) + 'P)',
              action: () => action.currentExecution.next( defense )
            }
          } ),
          isToKeepAfterAction: true
        } );

        /// Inserção da modal, e captura da defesa escolhida
        defense = yield modal.insert();

        /// Remoção da modal
        modal.remove()
      }

      // Lança parada de combate
      initiateCombatBreak: {
        // Identificadores
        let combatBreakExecution = progressCombatBreak(),
            modal = new m.InteractionModal( {
              name: 'combat-break',
              component: new m.CombatBreakElement( {
                attacker: committer,
                defender: defender,
                attack: attack,
                defense: defense
              } ),
              action: () => combatBreakExecution.next(),
              isToKeepAfterAction: true,
              isValid: true
            } );

        // Inseri modal na tela
        modal.insert();

        // Monta barra sobre notificação da escolha dos pontos de ataque
        yield new m.StaticBar( {
          name: 'combat-break',
          barText: m.languages.notices.getChoiceText( 'choose-attack-points' ),
          isStageChild: true,
          isRemovable: true,
          removeHoverText: m.languages.snippets.getUserInterfaceAction( 'cancel' ),
          removeAction: cancelCombatBreak.bind( this )
        } );

        // Remove modal
        modal.remove();
      }

      // Aciona ação
      return this.commit();

      // Funções

      /// Para progredir parada de combate
      function * progressCombatBreak() {
        // Prossegue com execução da ação
        return action.currentExecution.next();
      }

      /// Para cancelar parada de combate
      function cancelCombatBreak() {
        // Identificadores
        var combatBreakModal = m.app.pixi.stage.children.find( child => child.name.startsWith( 'combat-break' ) && child.name.endsWith( 'modal' ) );

        // Remove modal da parada de combate
        combatBreakModal.remove();

        // Cancela ação
        return this.cancel();
      }
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var [ committerDeck, targetDeck ] = [ this.committer.deck ?? this.committer.summoner.deck, target.deck ?? target.summoner?.deck ],
          [ committerOwner, targetOwner ] = [ committerDeck.owner, targetDeck?.owner ];

      // Validação do componente
      if( target instanceof m.CardSlot )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-card' ) );

      // Validação do tipo primitivo
      if( !( target instanceof m.Being ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-being' ) );

      // Validação da distinção de alvo
      if( this.committer == target )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-not-be-committer' ) );

      // Validação do alcance
      if( !m.GameAction.validateRange( this.committer.slot, target.slot, this.attack.maneuver.range ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'attack-invalid-range' ) );

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    /// Determina ataques habilitados para o acionante
    action.getEnabledAttacks = function () {
      // Identificadores
      var enabledAttacks = {},
          { committer } = this,
          committerManeuvers = committer.content.stats.effectivity.maneuvers,
          { field } = m.GameMatch.current.environments,
          fieldCards = [ ...field.grids.odd.cards, ...field.divider.cards, ...field.grids.even.cards ];

      // Itera por fontes de manobras
      for( let rank of [ 'primary', 'secondary' ] ) {
        // Atribui ao arranjo de ataques habilitados os da fonte de manobras alvo
        enabledAttacks[ rank ] = committerManeuvers[ rank ].attacks;

        // Caso apenas o acionante esteja no campo, filtra manobras cujo alcance não seja 'G2'
        if( fieldCards.length < 2 )
          enabledAttacks[ rank ] = enabledAttacks[ rank ].filter( attack => attack.range == 'G2' )

        // Caso o acionante não esteja em uma casa com outras cartas, filtra manobras próximas
        else if( !committer.slot.cards || committer.slot.cards.length < 2 )
          enabledAttacks[ rank ] = enabledAttacks[ rank ].filter( attack => !attack.range.startsWith( 'M' ) );

        // Registra origem da fonte de manobras alvo
        enabledAttacks[ rank ].source = committerManeuvers[ rank ].source;
      }

      // Retorna ataques habilitados
      return enabledAttacks;
    }

    /// Limpa dados relativos à ação
    action.clearData = function () {
      // Limpa registro de ataque da ação
      this.attack = null;
    }

    // Atribuição de propriedades de 'commitment'
    let commitment = action.commitment;

    /// Tipo de acionamento
    commitment.type = 'dedicated';

    /// Subtipo de acionamento
    commitment.subtype = 'full';
  }

  // Controla disponibilidade de ação para a carta alvo
  ActionAttack.controlAvailability = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: card, eventCategory } = eventData,
        actionIndex = card.actions.findIndex( action => action.name == 'action-attack' ),
        isWithAttacks = [ 'primary', 'secondary' ].some( rank => card.content.stats.effectivity.maneuvers[ rank ].attacks?.length );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Being );
      m.oAssert( !eventCategory || [ 'card-activity', 'card-content' ].includes( eventCategory ) );
    }

    // Para caso carta esteja ativa e tenha 1 ou mais ataques habilitados
    if( card.activity == 'active' && isWithAttacks ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionAttack( { committer: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }
}

/// Propriedades do protótipo
ActionAttack.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionAttack }
} );

// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const ActionAttack = function ( config = {} ) {
  // Iniciação de propriedades
  ActionAttack.init( this );

  // Identificadores
  var { committer, isFree = false } = config,
      committerManeuvers = committer.content.stats.effectivity.maneuvers;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( committer instanceof m.Being );
    m.oAssert( committer.activity == 'active' );
    m.oAssert( !isFree || committer.readiness.status != 'occupied' );
    m.oAssert( [ 'primary', 'secondary' ].some( rank => committerManeuvers[ rank ].attacks.length && committerManeuvers[ rank ].currentPoints ) );
  }

  // Configurações pré-superconstrutor

  /// Caso ataque deva ser livre, ajusta seu acionamento
  if( isFree ) [ this.commitment.type, this.commitment.subtype ] = [ 'free', '' ];

  // Superconstrutor
  m.GameAction.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Execução atual de 'ActionAttack.executeFreeAttack'
  ActionAttack.freeAttackExecution = null;

  // Iniciação de propriedades
  ActionAttack.init = function ( action ) {
    // Chama 'init' ascendente
    m.GameAction.init( action );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( action instanceof ActionAttack );

    // Atribuição de propriedades de propriedades iniciais

    /// Nome
    action.name = 'action-attack';

    /// Estágios em que ação pode ser acionada
    action.targetStages = [ m.CombatPeriod ];

    /// Ataque a ser acionado
    action.attack = null;

    /// Executa operação da ação
    action.execute = function * () {
      // Identificadores
      var { committer, target: defender, attack } = this,
          attackScope = attack.maneuver.range.replace( /\d/g, '' ),
          attackExtension = attack.maneuver.range.replace( /\D/g, '' ),
          isCancelableAttack = true,
          validDefenses = [],
          defense = null;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( attack.constructor instanceof Object );
        m.oAssert( attack.maneuver instanceof m.OffensiveManeuver );
        m.oAssert( [ 'primary', 'secondary' ].some( rank => committer.content.stats.effectivity.maneuvers[ rank ] == attack.maneuverSource ) );
        m.oAssert( !defender || defender instanceof attack.maneuver.targetType );
      }

      // Adiciona esta ação ao arranjo de ações em andamento
      m.GameAction.currents.unshift( this );

      // Escolha do alvo
      targetChoice: {
        // Não executa bloco caso ação já tenha um alvo
        if( defender ) break targetChoice;

        // Monta barra sobre notificação de seleção de alvo
        new m.StaticBar( {
          name: this.name,
          barText: m.languages.notices.getChoiceText( 'choose-target-being' ),
          isRemovable: true,
          removeHoverText: m.languages.snippets.getUserInterfaceAction( 'cancel' ),
          removeAction: this.cancel.bind( this )
        } );

        // Interrompe execução da função para seleção de seu alvo
        defender = this.target = yield;
      }

      // Impedimento de ações atuais do defensor
      preventActions: {
        // Não executa bloco caso escopo do ataque atual não seja o próximo
        if( attackScope != 'M' ) break preventActions;

        // Identificadores
        let defenderAction = m.GameAction.currents.find( action => action.committer == defender && action.flowCost );

        // Não executa bloco caso defensor não esteja acionando uma ação com custo de fluxo
        if( !defenderAction ) break preventActions;

        // Impedi ação do defensor
        defenderAction.complete( 'prevent' );

        // Indica que ataque não pode ser cancelado
        isCancelableAttack = false;
      }

      // Verificação de possibilidade de ataque livre
      checkFreeAttack: {
        // Define função para capturar ataques válidos
        let getValidAttacks = ( function () {
          // Identificadores
          var targetAction;

          // Para caso escopo atual seja o próximo
          if( attackScope == 'M' ) {
            // Atribui ação de validação de ataques
            targetAction = ( attackExtension, attack ) => attack.range.replace( /\d/g, '' ) == 'M' && attack.range.replace( /\D/g, '' ) > attackExtension;

            // Inseri na ação de validação argumentos não passados pela função em que será passada
            targetAction = targetAction.bind( null, attackExtension );
          }

          // Para caso defensor seja mirado por 'Arrebatar'
          else if( attack.maneuver instanceof m.ManeuverRapture ) {
            // Atribui ação de validação de ataques
            targetAction = ( attack ) => attack instanceof m.ManeuverManaBolt;
          }

          // Retorna ação alvo
          return targetAction;
        } )();

        // Encerra bloco caso não haja possibilidade de defensor desferir ataques livres
        if( !getValidAttacks ) break checkFreeAttack;

        // Define argumentos da modal de confirmação do ataque livre
        let confirmModalArguments = [ 'confirm-free-attack-by-melee-range', {
              attacker: committer, defender: defender, attack: attack.maneuver, maneuverSource: attack.maneuverSource
            } ];

        // Caso ataque livre a ser iniciado resulte na parada de destino para impedimento do ataque original, cancela-a caso ele já seria impedido
        m.events.fateBreakChangeStart.begin.add( m.GameMatch.current, validateFateBreakStart );

        // Programa execução do ataque livre, e aguarda seu término
        yield ActionAttack.programFreeAttack( defender, {
          name: 'free-attack-by-melee-range',
          defender: committer,
          getValidAttacks: getValidAttacks,
          finishAction: () => action.currentExecution?.next(),
          confirmModalArguments: confirmModalArguments
        } );

        // Remove evento para cancelamento circunstancial de parada de destino
        m.events.fateBreakChangeStart.begin.remove( m.GameMatch.current, validateFateBreakStart );

        // Aguarda resolução de todas as modais geradas por ataque livre antes de prosseguir com ataque original
        while( m.GameModal.current )
          yield m.events.modalChangeEnd.any.add( m.GameModal.current, () => action.currentExecution?.next(), { context: this, once: true } );

        // Caso ação tenha sido impedida por falta de pontos de ataque, encerra sua execução
        if( preventAttackOnLackOfPoints() ) return;
      }

      // Define defesas válidas
      setValidDefenses: {
        // Não executa bloco caso defensor esteja indefeso
        if( defender.conditions.some( condition => condition instanceof m.ConditionIncapacitated ) ) break setValidDefenses;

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

        /// Geração e inserção da modal
        new m.SelectModal( {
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
          } )
        } ).replace();

        /// Captura da defesa escolhida
        defense = yield;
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
            } ).replace();

        // Inicia execução da parada de combate
        yield combatBreakExecution.next();

        // Remove modal da parada de combate
        modal.remove();
      }

      // Aciona ação
      return this.commit();

      // Funções

      /// Para progredir parada de combate
      function * progressCombatBreak() {
        // Identificadores
        var players = Object.fromEntries( [ 'odd', 'even' ].map( parity => [ parity, m.GameMatch.current.players[ parity ] ] ) ),
            combatBreak = m.app.pixi.stage.getChildByName( 'combat-break-element', 2 ),
            { attack, defense, attacker, defender, damages } = combatBreak,
            [ attackerManeuvers, defenderManeuvers ] = [ attacker.content.stats.effectivity.maneuvers, defender.content.stats.effectivity.maneuvers ],
            [ attackerAttributes, defenderAttributes ] = [ attacker.content.stats.attributes, defender.content.stats.attributes ];

        // Condução da parada de combate
        combatBreakFlow: {
          // Identificadores
          let bodySections = Object.values( combatBreak.body.sections ),
              barTextNames = [ 'choose-attack-points', 'choose-defense-points', 'choose-attack-modifiers-points', 'choose-defense-modifiers-points' ],
              bar;

          // Itera por seções do corpo da parada de combate
          for( let i = 0; i <= bodySections.length; i++ ) {
            // Identificadores
            let [ previousSection, currentSection ] = [ bodySections[ i - 1 ], bodySections[ i ] ?? {} ],
                { availablePoints } = currentSection.body ?? {};

            // Caso exista uma seção anterior, desabilita-a
            if( previousSection ) previousSection.isEnabled = false;

            // Filtra seções que não estejam inseridas, ou não existam
            if( !currentSection.parent ) continue;

            // Filtra seções sem pontos disponíveis
            if( !Number( availablePoints.text ) ) continue;

            // Habilita seção alvo
            currentSection.isEnabled = true;

            // Captura e exibe barra alvo
            yield bar = new m.StaticBar( {
              name: 'combat-break',
              barText: m.languages.notices.getChoiceText( barTextNames[ i ] ),
              isStageChild: true,
              isRemovable: i || !isCancelableAttack ? false : true,
              removeHoverText: i || !isCancelableAttack ? null : m.languages.snippets.getUserInterfaceAction( 'cancel' ),
              removeAction: i || !isCancelableAttack ? null : cancelCombatBreak.bind( action )
            } );

            // Remove barra alvo
            bar.remove();
          }
        }

        // Redução de pontos atribuídos
        assignedPointsReduction: {
          // Identificadores
          let assignedPoints = {};

          // Não executa bloco caso ataque da parada seja 'Reprimir'
          if( attack.maneuver instanceof m.ManeuverRepress ) break assignedPointsReduction;

          // Captura pontos atribuídos à parada de combate por jogadores
          Object.assign( assignedPoints, combatBreak.getPlayerAssignedPoints() );

          // Para caso ataque da parada seja 'Arrebatar'
          if( attack.maneuver instanceof m.ManeuverRapture ) {
            // Programa aplicação do dano colateral do ataque
            attack.maneuver.applyCollateralDamage( assignedPoints.attack );

            // Encerra bloco
            break assignedPointsReduction;
          }

          // Reduz pontos de ataque atribuídos dos pontos da fonte de manobras do atacante
          attackerManeuvers.spendPoints( attack.maneuver, assignedPoints.attack );

          // Caso exista uma defesa, reduz pontos de defesa atribuídos dos pontos da fonte de manobras do defensor, ou de sua agilidade
          if( defense )
            defense.maneuver instanceof m.ManeuverDodge ?
              defenderAttributes.reduce( assignedPoints.defense, 'agility' ) : defenderManeuvers.spendPoints( defense.maneuver, assignedPoints.defense );

          // Reduz pontos de agilidade usados nos modificadores de ataque, se aplicável
          if( 'agility' in attackerAttributes.current ) attackerAttributes.reduce( assignedPoints.attackAgilityModifiers, 'agility' );

          // Reduz pontos de agilidade usados nos modificadores de defesa, se aplicável
          if( 'agility' in defenderAttributes.current ) defenderAttributes.reduce( assignedPoints.defenseAgilityModifiers, 'agility' );

          // Caso ataque da parada tenha sido 'Raio de Mana', reduz pontos de mana de Powth de seu canalizador
          if( attack.maneuver instanceof m.ManeuverManaBolt ) attack.maneuver.reduceManaPoints( assignedPoints.attack );
        }

        // Caso não haja pontos de ataque a serem infligidos, encerra parada de combate
        if( !combatBreak.gaugeInflictedAttack() ) return action.currentExecution.next();

        // Caso não haja pontos de dano a serem infligidos, encerra parada de combate
        if( !damages.filter( damage => damage.totalPoints ).length ) return action.currentExecution.next();

        // Fase da delonga
        overtime: {
          // Identificadores
          let { fateIcons } = combatBreak.footer,
              attackerParity = ( attacker.deck ?? attacker.summoner.deck ).owner.parity,
              opponentParity = attackerParity == 'odd' ? 'even' : 'odd',
              embeddedFatePoints = {
                attacker: attacker.content.stats.fatePoints ?? 0, defender: defender.content.stats.fatePoints ?? 0
              },
              fateResult = 0,
              bar;

          // Encerra bloco caso nenhum dos jogadores possa usar pontos de destino
          if( Object.values( players ).every( player => !player.fatePoints.current.get() ) && Object.values( embeddedFatePoints ).every( value => !value ) )
            break overtime;

          // Para caso ataque da parada seja 'Arrebatar'
          if( attack.maneuver instanceof m.ManeuverRapture ) {
            // Identificadores
            let etherDamage = damages.find( damage => damage instanceof m.DamageEther ),
                { totalPoints } = etherDamage,
                isSpirit = attacker instanceof m.Spirit,
                isWithFatePoints = Boolean( players[ attackerParity ].fatePoints.current.get() );

            // Encerra bloco caso dano não possa ser infligido
            if( !etherDamage.validateInfliction(defender) && ( isSpirit || !etherDamage.validateInfliction( defender, totalPoints * 2 ) || !isWithFatePoints ) )
              break overtime;
          }

          // Indica que rodapé pode ser modificado no momento
          combatBreak.footer.isEnabled = true;

          // Revela e captura barra sobre atribuição de pontos de destino
          yield bar = new m.StaticBar( {
              name: 'combat-break',
              barText: m.languages.notices.getChoiceText( 'choose-fate-point-assignment' ),
              isStageChild: true
          } );

          // Indica que rodapé não pode mais ser modificado no momento
          combatBreak.footer.isEnabled = false;

          // Remove barra sobre atribuição de pontos de destino
          bar.remove();

          // Para o uso do ponto de destino pelo atacante
          attakerFatePoint: {
            // Não executa bloco caso jogador do atacante não tenha atribuído um ponto de destino
            if( !fateIcons[ attackerParity ].isToUseFatePoint ) break attakerFatePoint;

            // Remove 1 ponto de destino do jogador do atacante, ou do atacante
            embeddedFatePoints.attacker ? attacker.content.stats.fatePoints-- : players[ attackerParity ].fatePoints.decrease( 1 );

            // Incrementa resultado da parada de destino
            fateResult++;
          }

          // Para o uso do ponto de destino pelo oponente
          opponentFatePoint: {
            // Não executa bloco caso oponente não tenha atribuído um ponto de destino
            if( !fateIcons[ opponentParity ].isToUseFatePoint ) break opponentFatePoint;

            // Remove 1 ponto de destino do oponente do atacante, ou do defensor
            embeddedFatePoints.defender ? defender.content.stats.fatePoints-- : players[ opponentParity ].fatePoints.decrease( 1 );

            // Decrementa resultado da parada de destino
            fateResult--;
          }

          // Operações resultantes da parada de destino
          fateResult: {
            // Encerra bloco caso resultado da parada de destino tenha sido neutro
            if( !fateResult ) break fateResult;

            // Para caso atacante seja um espírito e manobra seja 'Arrebatar'
            if( attacker instanceof m.Spirit && attack.maneuver instanceof m.ManeuverRapture ) {
              // Caso oponente tenha gasto pontos de destino, zera dano de éter a ser infligido
              if( fateResult < 0 ) damages.find( damage => damage instanceof m.DamageEther ).totalPoints = 0;

              // Encerra bloco
              break fateResult;
            }

            // Para caso jogador do atacante tenha gasto pontos de destino
            if( fateResult > 0 ) {
              // Itera por danos
              for( let damage of damages ) {
                // Dobra dano a ser infligido
                damage.totalPoints *= 2;

                // Indica que dano a ser infligido é um crítico
                damage.isCritical = true;
              }
            }

            // Para caso oponente tenha gasto pontos de destino
            else {
              // Itera por danos
              for( let damage of damages ) {
                // Reduz pela metade dano a ser infligido
                damage.totalPoints = Math.round( damage.totalPoints * .5 );

                // Indica que dano a ser infligido é uma escoriação
                damage.isGraze = true;
              }
            }
          }
        }

        // Adiciona evento para aplicar dano do ataque após conclusão de sua ação
        m.events.actionChangeEnd.finish.add( action, applyDamage, { once: true } );

        // Prossegue com execução da ação
        return action.currentExecution.next();

        // Aplica dano da parada de combate
        function applyDamage() {
          // Identificadores
          var mainDamage = damages[ 0 ];

          // Registra no dano principal eventuais danos colaterais
          mainDamage.collateralDamages.push( ...damages.slice( 1 ) );

          // Inflige dano principal, infligindo também seus danos colaterais, quando existentes
          mainDamage.inflictPoints( defender );
        }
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

      /// Verifica pontos de manobra atuais, impedindo ação caso ataque não possa mais ser desferido
      function preventAttackOnLackOfPoints() {
        if( !attack.maneuverSource.currentPoints ) {
          // Notifica usuário sobre impedimento do ataque
          m.noticeBar.show( m.languages.notices.getInvalidationText( 'attack-prevented-by-lack-of-points', { attacker: committer } ) );

          // Aciona ação, enquanto impedindo prosseguimento do ataque
          return action.commit( 'prevent' );
        }
      }

      /// Valida início de eventual parada de destino sobre impedimento de ações, quando iniciada por força de um ataque livre
      function validateFateBreakStart() {
        // Apenas executa função caso parada de destino a ser iniciada seja a sobre impedimento de ações
        if( m.GameMatch.fateBreakExecution?.name != 'prevent-actions-on-damage' ) return;

        // Nulifica parada de destino caso ataque original tenha sido impedido por falta de pontos
        if( preventAttackOnLackOfPoints() ) m.GameMatch.fateBreakExecution = null;
      }
    }

    /// Valida alvo da ação
    action.validateTarget = function ( target ) {
      // Identificadores
      var { committer, attack: { maneuver, maneuver: { targetType } } } = this,
          [ committerDeck, targetDeck ] = [ committer.deck ?? committer.summoner.deck, target.deck ?? target.summoner?.deck ],
          [ committerOwner, targetOwner ] = [ committerDeck.owner, targetDeck?.owner ];

      // Validação do componente
      if( target instanceof m.CardSlot )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-card' ) );

      // Validação do tipo do alvo
      if( !( target instanceof targetType ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText(
          'attack-invalid-target-type', { targetType: m.languages.keywords.getAttachability( targetType.name, { plural: true } ).toLowerCase() }
        ) );

      // Validação da distinção de alvo
      if( committer == target )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-not-be-committer' ) );

      // Validação do alcance
      if( !m.GameAction.validateRange( committer.slot, target.slot, maneuver.range ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'attack-invalid-range' ) );

      // Validação da manobra, se aplicável
      if( maneuver.validateTarget && !maneuver.validateTarget( target ) ) return false;

      // Prossegue com execução da ação
      return this.currentExecution.next( target );
    }

    /// Revalida ação, para a ratificar ante eventuais mudanças durante seu progresso
    action.revalidate = function () {
      // Identificadores
      var { committer, attack: { maneuver } } = this,
          committerOwner = ( committer.deck ?? committer.summoner.deck ).owner;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( m.GameAction.currents.some( action => action == this ) );
        m.oAssert( committer.readiness.status == 'occupied' );
      }

      // Se escopo do ataque não for próximo, invalida ação caso acionante não esteja em uma casa controlada por seu jogador
      if( !maneuver.range.startsWith( 'M' ) && committer.slot.getController() != committerOwner ) return false;

      // Indica que ação foi revalidada com sucesso
      return true;
    }

    /// Limpa dados relativos à ação
    action.clearData = function () {
      // Limpa registro de ataque da ação
      this.attack = null;
    }

    /// Determina ataques habilitados para o acionante
    action.getEnabledAttacks = function () {
      // Identificadores
      var enabledAttacks = {},
          { committer } = this,
          committerManeuvers = committer.content.stats.effectivity.maneuvers,
          committerOwner = ( committer.deck ?? committer.summoner.deck ).owner,
          { field } = m.GameMatch.current.environments,
          fieldCards = [ ...field.grids.odd.cards, ...field.divider.cards, ...field.grids.even.cards ];

      // Itera por fontes de manobras
      for( let rank of [ 'primary', 'secondary' ] ) {
        // Filtra fontes de manobras sem pontos
        if( !committerManeuvers[ rank ].currentPoints ) continue;

        // Atribui ao arranjo de ataques habilitados os da fonte de manobras alvo
        enabledAttacks[ rank ] = committerManeuvers[ rank ].attacks;

        // Caso apenas o acionante esteja no campo, filtra manobras cujo alcance não seja 'G2'
        if( fieldCards.length < 2 )
          enabledAttacks[ rank ] = enabledAttacks[ rank ].filter( attack => attack.range == 'G2' )

        // Caso o acionante não esteja em uma casa com outras cartas, filtra manobras próximas e as de alcance 'R0'
        else if( !committer.slot.cards || committer.slot.cards.length < 2 )
          enabledAttacks[ rank ] = enabledAttacks[ rank ].filter( attack => !attack.range.startsWith( 'M' ) && attack.range != 'R0' )

        // Caso o acionante esteja em uma casa não controlada por seu jogador, filtra manobras não próximas
        else if( committer.slot.getController() != committerOwner )
          enabledAttacks[ rank ] = enabledAttacks[ rank ].filter( attack => attack.range.startsWith( 'M' ) );

        // Registra origem da fonte de manobras alvo
        enabledAttacks[ rank ].source = committerManeuvers[ rank ].source;
      }

      // Retorna ataques habilitados
      return enabledAttacks;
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
        cardManeuvers = card.content.stats.effectivity.maneuvers,
        isWithUsableAttacks = [ 'primary', 'secondary' ].some( rank => cardManeuvers[ rank ].attacks.length && cardManeuvers[ rank ].currentPoints );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( card instanceof m.Being );
      m.oAssert( !eventCategory || [ 'card-activity', 'card-content' ].includes( eventCategory ) );
    }

    // Para caso carta esteja ativa e tenha 1 ou mais ataques habilitados em uma fonte de manobras com pontos
    if( card.activity == 'active' && isWithUsableAttacks ) {
      // Adiciona ação, caso ela ainda não exista no arranjo de ações da carta
      if( actionIndex == -1 ) card.actions.push( new ActionAttack( { committer: card } ) );
    }
    // Do contrário
    else {
      // Remove ação, caso ela exista no arranjo de ações da carta
      if( actionIndex != -1 ) card.actions.splice( actionIndex, 1 );
    }
  }

  // Executa eventual ataque livre
  ActionAttack.executeFreeAttack = function * ( committer, config = {} ) {
    // Identificadores pré-validação
    var { name = '', defender = null, getValidAttacks = () => true, finishAction = () => true, confirmModalArguments } = config,
        freeAttackModal;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( this.freeAttackExecution );
      m.oAssert( committer instanceof m.Being );
      m.oAssert( Object.keys( config ).every( key => [
        'name', 'defender', 'getValidAttacks', 'finishAction', 'confirmModalArguments'
      ].includes( key ) ) );
      m.oAssert( typeof name == 'string' );
      m.oAssert( !defender || defender instanceof m.Being );
      m.oAssert( [ getValidAttacks, finishAction ].every( value => typeof value == 'function' ) );
      m.oAssert( Array.isArray( confirmModalArguments ) );
      m.oAssert( confirmModalArguments[ 0 ] && typeof confirmModalArguments[ 0 ] == 'string' );
      m.oAssert( !confirmModalArguments[ 1 ] || confirmModalArguments[ 1 ].constructor == Object );
    }

    // Registra nome do ataque livre
    this.freeAttackExecution.name = name;

    // Não aciona ataque livre caso acionante não esteja ativo
    if( committer.activity != 'active' ) return finishAttack();

    // Não aciona ataque livre caso acionante esteja ocupado
    if( committer.readiness.status == 'occupied' ) return finishAttack();

    // Não aciona ataque livre caso acionante já esteja cometendo alguma ação
    if( m.GameAction.currents.some( action => action.committer == committer ) ) return finishAttack();

    // Identificadores pós-validação
    var decidingPlayer = m.GameMatch.current.players[ ( committer.deck ?? committer.summoner.deck ).owner.parity ],
        isDecidingPlayer = m.GameMatch.current.isSimulation || m.GamePlayer.current == decidingPlayer,
        committerManeuvers = committer.content.stats.effectivity.maneuvers,
        validRanks = [ 'primary', 'secondary' ].filter( rank => committerManeuvers[ rank ].attacks.length && committerManeuvers[ rank ].currentPoints ),
        validAttacks = validRanks.flatMap( rank => committerManeuvers[ rank ].attacks.filter( getValidAttacks ).map( function ( attack ) {
          return { maneuver: attack, maneuverSource: committerManeuvers[ rank ] }
        } ) );

    // Não aciona ataque livre caso acionante não tenha ataques válidos
    if( !validAttacks.length ) return finishAttack();

    // Gera ataque livre, e captura ataques lhe habilitados
    let committerAttack = new ActionAttack( {
          committer: committer, target: defender, isFree: true
        } ),
        enabledAttacks = Object.values( committerAttack.getEnabledAttacks() ).flat();

    // Submete ataques válidos ao filtro padrão de ataques habilitados
    validAttacks = validAttacks.filter( attackObject => enabledAttacks.some( attack => attack == attackObject.maneuver ) );

    // Não aciona ataque livre caso acionante não tenha mais ataques válidos
    if( !validAttacks.length ) return finishAttack();

    // Para caso usuário seja o a desferir ataque livre
    if( isDecidingPlayer ) {
      // Gera modal para decisão sobre ataque livre
      freeAttackModal = new m.ConfirmationModal( {
        text: m.languages.notices.getModalText( ...confirmModalArguments ),
        acceptAction: () => chooseExecution( true ),
        declineAction: () => chooseExecution( false )
      } ).insert();
    }

    // Do contrário
    else {
      // Gera modal avisando sobre decisão sobre o ataque livre
      freeAttackModal = new m.AlertModal( {
        text: m.languages.notices.getModalText( 'free-attack-decision', { decidingPlayer: decidingPlayer, committer: committer, defender: defender } ),
        isToHideButton: true
      } ).insert();
    }

    // Captura decisão sobre desferimento do ataque livre
    let isToMakeFreeAttack = yield;

    // Caso acionante tenha optado por não desferir ataque livre, encerra função
    if( !isToMakeFreeAttack ) return finishAttack();

    // Caso haja apenas 1 forma válida de desferir o ataque livre, registra-a em si
    if( validAttacks.length == 1 ) committerAttack.attack = validAttacks[ 0 ]
    // Do contrário
    else {
      // Caso usuário seja o a receber modal sobre ataque livre, gera e inseri modal de escolha do ataque
      if( isDecidingPlayer )
        freeAttackModal = new m.SelectModal( {
          text: m.languages.notices.getModalText( 'select-maneuver-for-free-attack' ),
          inputsArray: validAttacks.map( function ( attack ) {
            return {
              text: m.languages.keywords.getManeuver( attack.maneuver.name ) + ' (' + (
                attack.maneuverSource.source ? `${ attack.maneuverSource.source.content.designation.title } – ` : ''
              ) + attack.maneuverSource.currentPoints + 'P)',
              action: () => chooseAttack( attack )
            }
          } )
        } ).replace();

      // Captura do ataque escolhido
      committerAttack.attack = yield;
    }

    // Adiciona eventos para executar função de conclusão do ataque após seu fim
    for( let eventName of [ 'complete', 'cancel' ] )
      m.events.actionChangeEnd[ eventName ].add( committerAttack, eventData => finishAttack( eventData.eventType == 'finish' ) );

    // Inicia execução do ataque livre
    yield ( committerAttack.currentExecution = committerAttack.execute() ).next();

    // Funções

    /// Escolhe entre execução ou não do ataque livre atual
    function chooseExecution( isToMakeFreeAttack ) {
      // Caso partida não seja uma simulação, propaga decisão sobre acionar ou não o ataque livre
      if( !m.GameMatch.current.isSimulation )
        m.sockets.current.emit( 'progress-free-attack', { matchName: m.GameMatch.current.name, argumentsArray: [ isToMakeFreeAttack ] } );

      // Prossegue execução da função principal
      ActionAttack.freeAttackExecution.next( isToMakeFreeAttack );
    }

    /// Escolhe ataque para o ataque livre
    function chooseAttack( attack ) {
      // Caso partida não seja uma simulação, propaga ataque escolhido
      if( !m.GameMatch.current.isSimulation )
        m.sockets.current.emit( 'progress-free-attack', { matchName: m.GameMatch.current.name, argumentsArray: [ attack ] } );

      // Prossegue execução da função principal
      ActionAttack.freeAttackExecution.next( attack );
    }

    /// Encerra execução do ataque livre atual
    function finishAttack( wasCommited = false ) {
      // Nulifica iterador do ataque
      ActionAttack.freeAttackExecution = null;

      // Quando existente, remove da tela modal sobre o ataque livre
      freeAttackModal?.remove();

      // Programa para ser executada função de conclusão passada, com indicação de se ataque livre foi acionado ou não
      setTimeout( finishAction, 0, wasCommited );
    }
  }

  // Programa iniciação de um ataque livre
  ActionAttack.programFreeAttack = function ( committer, config = {} ) {
    // Caso um ataque livre não esteja atualmente em andamento, executa ataque livre desejado
    if( !this.freeAttackExecution ) return ( this.freeAttackExecution = this.executeFreeAttack( committer, config ) ).next();

    // Do contrário, executa função de finalização do ataque livre desejado, caso exista
    if( config.finishAction ) setTimeout( config.finishAction, 0, false );
  }
}

/// Propriedades do protótipo
ActionAttack.prototype = Object.create( m.GameAction.prototype, {
  // Construtor
  constructor: { value: ActionAttack }
} );

/// Inclusão de ação no arranjo de ações
m.data.actions.push( ActionAttack );

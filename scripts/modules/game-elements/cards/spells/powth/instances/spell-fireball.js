// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellFireball = function ( config = {} ) {
  // Iniciação de propriedades
  SpellFireball.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellFireball.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Powth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellFireball );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-fireball';

    /// Indica se magia é disparada
    spell.isShot = true;

    /// Limpa dados próprios da magia
    spell.clearCustomData = function () {
      // Redefine indicador de se alvo do ataque da magia pode ser alterado para um ente
      this.content.effects.isChangeableTarget = false;
    }

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.CardSlot;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R3';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 4;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 4;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 4;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Execução atual do efeito da magia
    effects.currentExecution = null;

    /// Indica se alvo do ataque da magia pode ser alterado para um ente
    effects.isChangeableTarget = false;

    /// Valida o alvo da magia
    effects.validateTarget = function ( target, action ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( target instanceof typeset.attachability );
        m.oAssert( action instanceof m.ActionChannel );
        m.oAssert( action.target == spell );
      }

      // Identificadores
      var beingInTarget = target instanceof m.EngagementZone ? target.cards.find( card => card instanceof m.PhysicalBeing ) : target.card,
          formerIsQuiet = m.app.isQuiet;

      // Invalida magia caso alvo não esteja sendo ocupado por um ente físico
      if( !( beingInTarget instanceof m.PhysicalBeing ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-have-a-physical-being' ) );

      // Força para ativada configuração 'isQuiet'
      m.app.isQuiet = true;

      // Captura indicação de se alvo do ataque da magia pode ser alterado para um ente, segundo validação da magia 'Atrair'
      this.isChangeableTarget = Boolean( m.SpellAttract.validateMagicalShot( beingInTarget, action ) );

      // Restaura configuração 'isQuiet' para seu valor original
      m.app.isQuiet = formerIsQuiet;

      // Indica que alvo é válido
      return true;
    }

    /// Provoca efeito relativo ao uso da magia
    effects.useEffect = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, eventTarget } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( eventCategory == 'card-use' && eventType == 'use-in' && eventTarget == spell );
        m.oAssert( !this.currentExecution );
      }

      // Captura e inicia execução da magia
      ( this.currentExecution = executeEffect() ).next();

      // Função para início da execução da magia
      function * executeEffect() {
        // Identificadores
        var cardSlot = spell.target,
            attackTargets = cardSlot.cards?.filter( card => card instanceof m.PhysicalBeing ) ?? [ cardSlot.card ],
            fireDamage = new m.DamageFire( { singlePoints: 5, source: spell } ),
            attackPoints = 2 + m.FieldSlot.getDistanceFrom( spell.owner.slot, cardSlot );

        // Executa lógica relativa à troca do alvo do ataque
        changeAttackTarget: {
          // Não executa bloco caso magia não possa alterar o alvo
          if( !effects.isChangeableTarget ) break changeAttackTarget;

          // Identificadores
          let decidingPlayer = spell.getRelationships().controller,
              isDecidingPlayer = m.GameMatch.current.isSimulation || m.GamePlayer.current == decidingPlayer,
              opponentBeings = attackTargets.filter( target => target.getRelationships().controller != decidingPlayer ),
              eventTargets = attackTargets.slice();

          // Inicia parada de destino sobre mudança do alvo
          m.GameMatch.programFateBreak( decidingPlayer, {
            name: `${ spell.name }-fate-break-${ spell.getMatchId() }`,
            playerBeing: spell.owner,
            opponentBeing: attackTargets.length == 1 ? attackTargets[ 0 ] : opponentBeings.length == 1 ? opponentBeings[ 0 ] : null,
            isContestable: true,
            successAction: () => effects.currentExecution.next( true ),
            failureAction: () => effects.currentExecution.next( false ),
            playerModalArguments: [ `fate-break-${ spell.name }`, { spell: spell } ]
          } );

          // Aguarda resolução da parada de destino
          let wasUsedFatePoint = yield;

          // Encerra bloco caso parada de destino não tenha sido bem-sucedida
          if( !wasUsedFatePoint ) break changeAttackTarget;

          // Altera pontos de dano do ataque para 8
          fireDamage.singlePoints = 8;

          // Caso haja apenas 1 ente físico em alvo, encerra bloco
          if( attackTargets.length == 1 ) break changeAttackTarget;

          // Inicia uma parada de efeito
          m.Card.startEffectBreak( spell );

          // Caso usuário seja o jogador a escolher o alvo do ataque, atribui aos ocupantes em alvo evento para essa escolha
          if( isDecidingPlayer )
            for( let eventTarget of eventTargets ) eventTarget.addListener( 'dblclick', chooseAttackTarget );

          // Gera e inseri barra sobre escolha do alvo do ataque da magia
          let bar = new m.StaticBar( {
            name: `${ spell.name }-attack-target-static-bar`,
            text: m.languages.notices.getChoiceText( isDecidingPlayer ? 'choose-attack-target' : 'choosing-attack-target', {
              playerParity: decidingPlayer.parity,
              sourceCard: spell
            } )
          } ).insert();

          // Aguarda escolha do alvo
          attackTargets = [ attackTargets[ yield ] ];

          // Remove barra sobre escolha do alvo do ataque da magia
          bar.remove();

          // Caso usuário seja o jogador a escolher o alvo do ataque, remove dos ocupantes em alvo evento para essa escolha
          if( isDecidingPlayer )
            for( let eventTarget of eventTargets ) eventTarget.removeListener( 'dblclick', chooseAttackTarget );

          // Finaliza parada de efeito
          m.Card.endEffectBreak();
        }

        // Itera por entes alvos do ataque
        for( let attackTarget of attackTargets ) {
          // Inflige dano a alvo atual
          fireDamage.setTotalPoints( attackTarget, attackPoints ).inflictPoints( attackTarget );

          // Caso haja paradas na tela, aguarda suas conclusões antes de prosseguir execução da função
          while( m.GameMatch.getActiveBreaks().length )
            yield m.events.breakEnd.any.add( m.GameMatch.current, () => setTimeout( () => effects.currentExecution.next() ), { once: true } );
        }

        // Funções

        /// Escolhe alvo do ataque da magia
        function chooseAttackTarget( event ) {
          // Identificadores
          var targetIndex = attackTargets.indexOf( event.currentTarget );

          // Caso partida não seja uma simulação, propaga escolha do alvo
          if( !m.GameMatch.current.isSimulation )
            m.sockets.current.emit( 'progress-effect-break', {
              matchName: m.GameMatch.current.name,
              data: {
                effectBreakName: m.Card.effectBreakExecution.name,
                value: targetIndex
              }
            } );

          // Emite som de alvo escolhido
          m.assets.audios.soundEffects[ 'click-next' ].play();

          // Avança execução do efeito, retornando índice do alvo escolhido no arranjo de alvos
          return effects.currentExecution.next( targetIndex );
        }
      }
    }

    // Atribuição de propriedades de 'coins'
    let coins = spell.coins;

    /// Atual
    coins.current = 20;
  }

  // Ordem inicial das variações desta carta na grade
  SpellFireball.gridOrder = m.data.cards.spells.push( SpellFireball );
}

/// Propriedades do protótipo
SpellFireball.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: SpellFireball }
} );

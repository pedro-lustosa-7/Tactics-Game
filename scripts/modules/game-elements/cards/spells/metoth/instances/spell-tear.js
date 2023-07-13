// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellTear = function ( config = {} ) {
  // Iniciação de propriedades
  SpellTear.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellTear.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Metoth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellTear );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-tear';

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Spell;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G2';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 2;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 20;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Execução atual do efeito da magia
    effects.currentExecution = null;

    /// Valida o alvo da magia
    effects.validateTarget = function ( target, action ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( target instanceof typeset.attachability );
        m.oAssert( action instanceof m.ActionChannel );
      }

      // Identificadores
      var channeler = action.committer,
          targetDuration = target.content.typeset.duration,
          allowedMana = action.manaToAssign || channeler.content.stats.combativeness.channeling.mana.getAvailable( 'metoth' );

      // Invalida magia caso alvo não seja uma magia persistente ou permanente
      if( ![ 'persistent', 'permanent' ].includes( targetDuration ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-persistent-or-permanent-spell' ) );

      // Invalida magia caso alvo não esteja em uso
      if( !target.isInUse )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-in-use' ) );

      // Invalida magia caso potência de alvo seja maior que potência prevista para esta magia, ou a que ela poderia alcançar
      if( target.content.stats.current.potency > spell.gaugePotency( allowedMana, channeler ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'spell-must-be-able-to-have-no-less-potency-than-target' ) );

      // Indica que alvo é válido
      return true;
    }

    /// Define o mana a ser usado pela magia
    effects.setManaToChannel = function ( action ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( action instanceof m.ActionChannel );
        m.oAssert( action.target == spell );
      }

      // Identificadores
      var { committer: channeler } = action,
          { target } = spell,
          targetPotency = target.content.stats.current.potency,
          manaToAssign = 1;

      // Enquanto mana a ser atribuído for menor que a potência de alvo, incrementa-o em 1
      while( spell.gaugePotency( manaToAssign, channeler ) < targetPotency ) manaToAssign++;

      // Informa usuário sobre mana previsto para uso, e aguarda seu consentimento
      return new m.ConfirmationModal( {
        text: m.languages.notices.getModalText( 'confirm-spell-mana-cost', { manaPoints: manaToAssign } ),
        acceptAction: () => action.currentExecution.next( manaToAssign ),
        declineAction: () => action.cancel()
      } ).replace();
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
        var { owner, target } = spell;

        // Desusa alvo
        target.disuse();

        // Caso haja paradas na tela, aguarda suas conclusões antes de prosseguir execução da função
        while( m.GameMatch.getActiveBreaks().length )
          yield m.events.breakEnd.any.add( m.GameMatch.current, () => setTimeout( () => effects.currentExecution.next() ), { once: true } );

        // Para caso alvo não tenha sido removido
        if( [ 'active', 'suspended' ].includes( target.activity ) ) {
          // Lança parada de destino sobre afastamento do alvo
          m.GameMatch.programFateBreak( owner.getRelationships().controller, {
            name: `spell-tear-fate-break-${ owner.getMatchId() }`,
            playerBeing: owner,
            opponentBeing: target.owner,
            isContestable: true,
            successAction: () => effects.currentExecution.next( true ),
            failureAction: () => effects.currentExecution.next( false ),
            playerModalArguments: [ 'fate-break-spell-tear', { spell: target } ]
          } );

          // Aguarda resolução da parada de destino
          let wasUsedFatePoint = yield;

          // Caso parada de destino tenha sido bem-sucedida, afasta alvo da magia
          if( wasUsedFatePoint ) target.inactivate( 'withdrawn' );
        }

        // Nulifica execução atual do efeito da magia
        effects.currentExecution = null;
      }
    }

    // Atribuição de propriedades de 'coins'
    let coins = spell.coins;

    /// Atual
    coins.current = 40;
  }

  // Ordem inicial das variações desta carta na grade
  SpellTear.gridOrder = m.data.cards.spells.push( SpellTear );
}

/// Propriedades do protótipo
SpellTear.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: SpellTear }
} );

// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const durationable = function () {
  // Validação
  if( m.app.isInDevelopment ) m.oAssert( this instanceof m.Spell );

  // Atribui propriedades segundo duração da magia alvo
  switch( this.content.typeset.duration ) {
    case 'sustained':
      return getSustainedProperties.call( this );
    case 'persistent':
      return getPersistentProperties.call( this );
    default:
      return {};
  }

  // Retorna propriedades de magias sustentadas
  function getSustainedProperties() {
    // Atribuição de propriedades iniciais

    /// Sustenta magia
    this.sustain = function () {
      // Não executa função caso magia não esteja sendo usada
      if( !this.isInUse ) return false;

      // Identificadores
      var { path, durationSubtype } = this.content.typeset,
          spellMana = this.content.stats.current.manaCost,
          channelerMana = this.channeler.content.stats.combativeness.channeling.mana;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( m.GameAction.currents.some( action => action.committer == this.channeler && action instanceof m.ActionSustain ) );

      // Para caso magia tenha custo de mana para sustentação
      if( spellMana.toSustain ) {
        // Para magias constantes, conclui ação de sustentação caso custo de uso da magia exceda seu limite após a adição do custo de mana desta sustentação
        if( durationSubtype == 'constant' && spellMana.usage + spellMana.toSustain > spellMana.maxUsage ) return false;
      }

      // Sinaliza início da sustentação
      for( let eventTarget of [ this, this.channeler ] ) m.events.cardUseStart.sustain.emit( eventTarget, { sustainTarget: this } );

      // Gasta o mana para a sustentação da magia
      channelerMana.reduce( this.applyPolarityBurden( spellMana.toSustain ), path );

      // Incrementa custo de uso da magia
      spellMana.usage += spellMana.toSustain;

      // Sinaliza fim da sustentação
      for( let eventTarget of [ this, this.channeler ] ) m.events.cardUseEnd.sustain.emit( eventTarget, { sustainTarget: this } );

      // Para caso magia tenha custo de mana para sustentação
      if( spellMana.toSustain ) {
        // Para magias de pico, conclui ação de sustentação caso custo de uso da magia exceda seu limite após a adição do custo de mana da próxima sustentação
        if( durationSubtype == 'spiking' && spellMana.usage + spellMana.toSustain > spellMana.maxUsage ) return false;
      }

      // Indica que próxima sustentação é prevista para ocorrer
      return true;
    }

    // Atribuição de propriedades de 'content.typeset'
    let typeset = this.content.typeset;

    /// Subtipo de duração da magia
    typeset.durationSubtype ||= 'spiking';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = this.content.stats.current.flowCost;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain ||= 0;

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = this.content.stats.current.manaCost;

    /// Custo de mana para sustentação
    currentManaCost.toSustain ||= 0;
  }

  // Retorna propriedades de magias persistentes
  function getPersistentProperties() {
    // Atribuição de propriedades iniciais

    /// Indica se magia tem custo de persistência dinâmico
    this.isDynamicPersistence ||= false;

    /// Indica segmento de uso da magia
    this.usageSegment = null;

    /// Aplica custo de persistência da magia
    this.applyToPersistCost = function ( eventData = {} ) {
      // Apenas executa função ao fim de estágios
      if( eventData.method != 'end' ) return;

      // Apenas executa função caso segmento alvo seja o de uso da magia
      if( this.usageSegment != eventData.stage ) return;

      // Identificadores
      var gameFlow = m.GameMatch.current.flow,
          { usageSegment } = this,
          spellStats = this.content.stats,
          { flowEvent } = usageSegment,
          { eventCategory, eventType, stage: endedSegment } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( eventCategory == 'flow-change' );
        m.oAssert( eventType.endsWith( 'segment' ) );
        m.oAssert( endedSegment instanceof m.FlowSegment );
      }

      // Ajusta potência da magia para que de seu valor atual seja reduzido seu custo de persistência
      this.setPotency( spellStats.current.potency - spellStats.current.manaCost.toPersist );

      // Caso potência atual da magia ainda não tenha chegado a 0
      if( spellStats.current.potency ) {
        // Caso segmento de uso seja um de um período intersticial, atualiza-o ao fim do turno da batalha atual
        if( flowEvent == 'breakSegment' )
          m.events.flowChangeEnd.postCombatBreakPeriod.add( m.GameMatch.current, updateUsageSegment, { context: this, once: true } );

        // Encerra função
        return;
      }

      // Desusa magia
      this.disuse();

      // Remove evento de redução da potência da magia
      m.events.flowChangeEnd[ flowEvent ].remove( m.GameMatch.current, this.applyToPersistCost, { context: this } );

      // Atualiza segmento de uso de um período intersticial
      function updateUsageSegment( eventData ) {
        // Apenas executa função caso um segmento de uso ainda exista
        if( !this.usageSegment ) return;

        // Identificadores
        var framesWithCard = m.GameScreen.current.frames.filter( frame => frame.content.container?.source == this );

        // Atualização do segmento de uso
        this.usageSegment = m.GameMatch.current.flow.round.getChild( 'post-combat-break-period' ).getChild( 'spell-block' ).children.find(
          segment => segment.name.endsWith( '-' + this.content.stats.current.potency )
        );

        // Atualização do segmento de uso nas molduras que atualmente exibem a carta
        framesWithCard.forEach( frame => frame.content.updateCard( { targetComponents: [ 'cardData' ] } ) );
      }
    }

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = this.content.stats.current.manaCost;

    /// Custo de mana para persistência
    currentManaCost.toPersist ||= 0;
  }
};

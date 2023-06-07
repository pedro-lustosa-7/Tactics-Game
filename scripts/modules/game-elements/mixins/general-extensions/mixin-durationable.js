// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const mixinDurationable = function () {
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
    this.sustain = function ( actionSustain ) {
      // Não executa função caso magia não esteja sendo usada
      if( !this.isInUse ) return false;

      // Identificadores
      var { path, durationSubtype } = this.content.typeset,
          spellMana = this.content.stats.current.manaCost;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( actionSustain instanceof m.ActionSustain );
        m.oAssert( m.GameAction.currents.some( action => action == actionSustain && action.committer == this.owner ) );
      }

      // Para caso magia tenha custo de mana para sustentação
      if( actionSustain.manaToAssign ) {
        // Para magias constantes, conclui ação de sustentação caso custo de uso da magia exceda seu limite após a adição do custo de mana desta sustentação
        if( durationSubtype == 'constant' && spellMana.usage + actionSustain.manaToAssign > spellMana.maxUsage ) return false;
      }

      // Sinaliza início da sustentação
      for( let eventTarget of [ this, this.owner ] ) m.events.cardUseStart.sustain.emit( eventTarget, { sustainTarget: this } );

      // Gasta o mana para a sustentação da magia
      this.owner.content.stats.combativeness.channeling.mana.reduce( this.applyPolarityBurden( actionSustain.manaToAssign ), path );

      // Incrementa custo de uso da magia
      spellMana.usage += actionSustain.manaToAssign;

      // Sinaliza fim da sustentação
      for( let eventTarget of [ this, this.owner ] ) m.events.cardUseEnd.sustain.emit( eventTarget, { sustainTarget: this } );

      // Para caso magia tenha custo de mana para sustentação
      if( actionSustain.manaToAssign ) {
        // Para magias de pico, conclui ação de sustentação caso custo de uso da magia exceda seu limite após a adição do custo de mana da próxima sustentação
        if( durationSubtype == 'spiking' && spellMana.usage + actionSustain.manaToAssign > spellMana.maxUsage ) return false;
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
      // Apenas executa função caso um segmento de uso ainda exista
      if( !this.usageSegment ) return;

      // Identificadores
      var { usageSegment } = this,
          spellStats = this.content.stats,
          { eventCategory, eventType, eventTarget } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'flow-change' && eventType == 'finish' && eventTarget == usageSegment );

      // Ajusta potência da magia para que de seu valor atual seja reduzido seu custo de persistência
      this.setPotency( spellStats.current.potency - spellStats.current.manaCost.toPersist );

      // Caso potência atual da magia ainda não tenha chegado a 0
      if( spellStats.current.potency ) {
        // Caso período atual seja um intersticial, atualiza segmento de uso ao seu fim
        if( m.GameMatch.current.flow.period instanceof m.BreakPeriod )
          return m.events.flowChangeEnd.finish.add( m.GameMatch.current.flow.period, updateUsageSegment, { context: this, once: true } );

        // Do contrário, apenas programa novo evento para redução da potência da magia via seu custo de persistência
        return m.events.flowChangeEnd.finish.add( this.usageSegment, this.applyToPersistCost, { context: this, once: true } );
      }

      // Desusa magia
      this.disuse();

      // Atualiza segmento de uso de um período intersticial
      function updateUsageSegment( eventData = {} ) {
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

        // Atualização do evento para redução da potência da magia via seu custo de persistência
        m.events.flowChangeEnd.finish.add( this.usageSegment, this.applyToPersistCost, { context: this, once: true } );
      }
    }

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = this.content.stats.current.manaCost;

    /// Custo de mana para persistência
    currentManaCost.toPersist ||= 0;
  }
};

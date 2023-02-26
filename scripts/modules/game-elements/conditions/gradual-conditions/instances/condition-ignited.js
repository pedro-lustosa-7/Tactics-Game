// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const ConditionIgnited = function ( config = {} ) {
  // Iniciação de propriedades
  ConditionIgnited.init( this );

  // Superconstrutor
  m.GradualCondition.call( this, config );

  // Eventos

  /// Para infligir dano rateado de fogo após remoção de 1 marcador
  m.events.conditionChangeEnd.decrease.add( this, this.inflictDamage );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  ConditionIgnited.init = function ( condition ) {
    // Chama 'init' ascendente
    m.GradualCondition.init( condition );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof ConditionIgnited );

    // Atribuição de propriedades iniciais

    /// Nome
    condition.name = 'condition-ignited';

    /// Quantidade máxima de marcadores
    condition.maxMarkers = 3;

    /// Dano total a ser infligido
    condition.damageToInflict = 0;

    /// Inicia efeitos da condição
    condition.begin = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, conditionTarget: target } = eventData,
          matchFlow = m.GameMatch.current.flow;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( eventCategory == 'condition-change' && eventType == 'apply' && target instanceof m.PhysicalBeing );
        m.oAssert( matchFlow.period instanceof m.CombatPeriod );
      }

      // Para entes bióticos, adiciona a ente condição de indefeso
      if( target instanceof m.BioticBeing ) new m.ConditionIncapacitated().apply( target, this.expireStage );

      // Adiciona evento para remoção padrão da condição
      m.events.flowChangeEnd.finish.add( matchFlow.period, this.drop, { context: this, once: true } );

      // Adiciona evento para diminuir 1 marcador da condição ao fim do segmento atual
      m.events.flowChangeStart.finish.add( matchFlow.segment, () => this.target ? this.decrease() : null, { context: this, once: true } );

      // Retorna condição
      return this;
    }

    /// Encerra efeitos da condição
    condition.finish = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, conditionTarget: target } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'condition-change' && eventType == 'drop' && target instanceof m.PhysicalBeing );

      // Zera dano total a ser infligido
      this.damageToInflict = 0;

      // Retorna condição
      return this;
    }

    /// Define ou redefine quantidade de marcadores da condição
    condition.increase = function () {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( this.target instanceof m.Being );

      // Identificadores
      var beingSize = this.target.content.typeset.size,
          sizeScore = beingSize == 'large' ? 3 : beingSize == 'medium' ? 2 : 1,
          eventTargets = [ this, this.target ];

      // Sinaliza aos alvos pertinentes início da atualização de marcadores da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeStart.increase.emit( eventTarget, { condition: this, markers: sizeScore } );

      // Atualiza quantidade de marcadores da condição
      this.markers = sizeScore;

      // Sinaliza aos alvos pertinentes fim da atualização de marcadores da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeEnd.increase.emit( eventTarget, { condition: this } );

      // Retorna condição
      return this;
    }

    /// Atualiza estágio de término da condição
    condition.updateStage = function () {
      // Identificadores
      var matchFlow = m.GameMatch.current.flow,
          flowSegments = matchFlow.period.children.flatMap( block => block.children ),
          currentSegmentIndex = flowSegments.indexOf( matchFlow.segment ),
          newExpireStage = flowSegments[ currentSegmentIndex + ( this.markers - 1 ) ];

      // Caso haja um estágio de término atual, remove evento para remoção da condição nesse estágio
      if( this.expireStage ) m.events.flowChangeEnd.finish.remove( this.expireStage, this.drop, { context: this } );

      // Registra novo estágio de término
      this.expireStage = newExpireStage ?? null;

      // Programa remoção da condição para o fim do novo estágio de término, caso exista
      if( newExpireStage ) m.events.flowChangeEnd.finish.add( newExpireStage, this.drop, { context: this, once: true } );

      // Atualiza estágio de término da condição de indefeso
      updateIncapacitatedStage: {
        // Identificadores
        let incapacitatedCondition = this.target.conditions.find( condition => condition instanceof m.ConditionIncapacitated ),
            incapacitatedStage = incapacitatedCondition?.expireStage;

        // Encerra bloco caso alvo da condição de incendiado não seja um ente biótico
        if( !( this.target instanceof m.BioticBeing ) ) break updateIncapacitatedStage;

        // Encerra bloco caso condição de indefeso ainda não exista ou não tenha um estágio de término
        if( !incapacitatedStage ) break updateIncapacitatedStage;

        // Para caso exista um estágio de término atual
        if( newExpireStage ) {
          // Encerra bloco caso estágio de término atual de incendiado não seja posterior ao atual da condição de indefeso
          if( incapacitatedStage.getChild( newExpireStage.name ) == newExpireStage || !newExpireStage.checkIfIsAfter( incapacitatedStage ) )
            break updateIncapacitatedStage;
        }

        // Remove evento para remoção da condição de indefeso em seu estágio de término atual
        m.events.flowChangeEnd.finish.remove( incapacitatedStage, incapacitatedCondition.drop, { context: incapacitatedCondition } );

        // Atualiza novo estágio de término da condição de indefeso
        incapacitatedCondition.expireStage = newExpireStage ?? null;

        // Programa remoção da condição de indefeso para o fim do novo estágio de término de incendiado, caso exista
        if( newExpireStage ) m.events.flowChangeEnd.finish.add( newExpireStage, incapacitatedCondition.drop, { context: incapacitatedCondition, once: true } );
      }

      // Retorna condição
      return this;
    }

    /// Inflige dano rateado de fogo após remoção de 1 marcador
    condition.inflictDamage = function ( eventData = {} ) {
      // Identificadores
      var matchFlow = m.GameMatch.current.flow,
          flowSegments = matchFlow.period.children.flatMap( block => block.children ),
          currentSegmentIndex = flowSegments.indexOf( matchFlow.segment ),
          nextSegment = flowSegments[ currentSegmentIndex + 1 ],
          damageSum = nextSegment ? Math.round( this.damageToInflict / ( this.markers + 1 ) ) : this.damageToInflict,
          { eventCategory, eventType } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'condition-change' && eventType == 'decrease' );

      // Não executa função caso não haja dano a ser infligido
      if( !damageSum ) return false;

      // Inflige parte do dano de fogo total
      inflictDamage: {
        // Identificadores
        let beingAttributes = this.target.content.stats.attributes,
            fireDamage = new m.DamageFire( { singlePoints: damageSum, totalPoints: damageSum } ),
            eventTargets = [ fireDamage, this.target ];

        // Sinaliza início do infligimento do dano
        for( let eventTarget of eventTargets ) m.events.damageChangeStart.inflict.emit( eventTarget, { damage: fireDamage, damageTarget: this.target } );

        // Reduz pontos de vida do alvo da condição
        beingAttributes.reduce( fireDamage.totalPoints, 'health' );

        // Caso vida do alvo tenha sido zerada, remove-o
        if( !beingAttributes.current.health ) this.target.inactivate( 'withdrawn' );

        // Sinaliza fim do infligimento do dano
        for( let eventTarget of eventTargets ) m.events.damageChangeEnd.inflict.emit( eventTarget, { damage: fireDamage, damageTarget: this.target } );
      }

      // Subtrai dano infligido de dano de fogo total a ser infligido
      this.damageToInflict = Math.max( 0, this.damageToInflict - damageSum );

      // Caso haja um próximo segmento, programa próxima remoção de marcador para fim desse segmento
      if( nextSegment ) m.events.flowChangeStart.finish.add( nextSegment, () => this.target ? this.decrease() : null, { context: this, once: true } );
    }
  }
}

/// Propriedades do protótipo
ConditionIgnited.prototype = Object.create( m.GradualCondition.prototype, {
  // Construtor
  constructor: { value: ConditionIgnited }
} );

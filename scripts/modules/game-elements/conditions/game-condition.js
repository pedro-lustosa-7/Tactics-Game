// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const GameCondition = function ( config = {} ) {
  // Validação
  if( m.app.isInDevelopment ) m.oAssert( this.name && typeof this.name == 'string' && this.name.startsWith( 'condition-' ) );

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );

  // Eventos

  /// Se aplicável, para executar efeitos de entrada da condição
  if( this.begin ) m.events.conditionChangeEnd.apply.add( this, this.begin );

  /// Se aplicável, para executar efeitos de saída da condição
  if( this.finish ) m.events.conditionChangeEnd.drop.add( this, this.finish );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GameCondition.init = function ( condition ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof GameCondition );

    // Atribuição de propriedades iniciais

    /// Nome
    condition.name = '';

    /// Ente alvo da condição
    condition.target = null;

    /// Estágio em que condição é antecipadamente removida
    condition.expireStage = null;

    // Aplica condição a um ente
    condition.apply = function ( target, expireStage ) {
      // Identificadores
      var eventTargets = [ this, target ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( m.GameMatch.current.flow.phase instanceof m.BattlePhase );
        m.oAssert( !this.target );
        m.oAssert( target instanceof m.Being );
        m.oAssert( !expireStage || expireStage instanceof m.FlowUnit && [ 'period', 'block', 'segment', 'parity' ].includes( expireStage.flowType ) );
      }

      // Não executa função caso ente alvo não esteja ativo
      if( target.activity != 'active' ) return false;

      // Sinaliza aos alvos pertinentes início da aplicação da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeStart.apply.emit( eventTarget, { condition: this, conditionTarget: target } );

      // Inseri condição no arranjo de condições do alvo passado
      target.conditions.push( this );

      // Registra alvo da condição
      this.target = target;

      // Para caso exista um estágio para expiração antecipada da condição
      if( expireStage ) {
        // Registra estágio
        this.expireStage = expireStage;

        // Programa remoção da condição para o fim desse estágio
        m.events.flowChangeEnd.finish.add( expireStage, this.drop, { context: this, once: true } );
      }

      // Sinaliza aos alvos pertinentes fim da aplicação da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeEnd.apply.emit( eventTarget, { condition: this, conditionTarget: target } );

      // Retorna condição
      return this;
    }

    // Remove condição de seu alvo
    condition.drop = function () {
      // Identificadores
      var { target } = this,
          conditionIndex = target?.conditions.indexOf( this ),
          eventTargets = [ this, target ];

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( !target || conditionIndex > -1 );

      // Não executa função caso condição não tenha um alvo
      if( !target ) return this;

      // Sinaliza aos alvos pertinentes início da remoção da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeStart.drop.emit( eventTarget, { condition: this, conditionTarget: target } );

      // Remove condição do arranjo de condições de seu alvo
      target.conditions.splice( conditionIndex, 1 );

      // Nulifica alvo da condição e estágio de expiração
      this.expireStage = this.target = null;

      // Sinaliza aos alvos pertinentes fim da remoção da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeEnd.drop.emit( eventTarget, { condition: this, conditionTarget: target } );

      // Retorna condição
      return this;
    }
  }
}

/// Propriedades do protótipo
GameCondition.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: GameCondition }
} );

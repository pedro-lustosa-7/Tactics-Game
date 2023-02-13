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
  if( this.end ) m.events.conditionChangeEnd.drop.add( this, this.end );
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

    // Aplica condição a um ente
    condition.apply = function ( target ) {
      // Identificadores
      var eventTargets = [ this, target ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( target instanceof m.Being );
        m.oAssert( !this.target );
        m.oAssert( m.GameMatch.current.flow.phase instanceof m.BattlePhase );
      }

      // Sinaliza aos alvos pertinentes início da aplicação da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeStart.apply.emit( eventTarget, { condition: this, conditionTarget: target } );

      // Inseri condição no arranjo de condições do alvo passado
      target.conditions.push( this );

      // Registra alvo da condição
      this.target = target;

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

      // Nulifica alvo da condição
      this.target = null;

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

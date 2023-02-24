// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const GradualCondition = function ( config = {} ) {
  // Validação
  if( m.app.isInDevelopment ) m.oAssert( Number.isInteger( this.maxMarkers ) && this.maxMarkers >= 1 && this.maxMarkers <= 10 );

  // Superconstrutor
  m.GameCondition.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  GradualCondition.init = function ( condition ) {
    // Chama 'init' ascendente
    m.GameCondition.init( condition );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( condition instanceof GradualCondition );

    // Atribuição de propriedades iniciais

    /// Quantidade atual de marcadores
    condition.markers = 0;

    /// Quantidade máxima de marcadores
    condition.maxMarkers = 0;

    /// Aumenta marcadores atuais da condição
    condition.increase = function ( number = 1 ) {
      // Identificadores
      var eventTargets = [ this, this.target ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.target instanceof m.Being );
        m.oAssert( Number.isInteger( number ) && number >= 0 );
      }

      // Não executa função caso não tenha sido passada uma quantidade a ser manipulada
      if( !number ) return this;

      // Não executa função caso número de marcadores atuais já esteja em seu limite
      if( this.markers >= this.maxMarkers ) return this;

      // Sinaliza aos alvos pertinentes início da atualização de marcadores da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeStart.increase.emit( eventTarget, { condition: this, markers: number } );

      // Atualiza quantidade de marcadores da condição
      this.markers = Math.min( this.maxMarkers, this.markers + number );

      // Sinaliza aos alvos pertinentes fim da atualização de marcadores da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeEnd.increase.emit( eventTarget, { condition: this } );

      // Retorna condição
      return this;
    };

    /// Diminui marcadores atuais da condição
    condition.decrease = function ( number = 1 ) {
      // Identificadores
      var eventTargets = [ this, this.target ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.target instanceof m.Being );
        m.oAssert( Number.isInteger( number ) && number >= 0 );
      }

      // Não executa função caso não tenha sido passada uma quantidade a ser manipulada
      if( !number ) return this;

      // Não executa função caso condição já esteja sem nenhum marcador
      if( !this.markers ) return this;

      // Sinaliza aos alvos pertinentes início da atualização de marcadores da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeStart.decrease.emit( eventTarget, { condition: this, markers: number } );

      // Atualiza quantidade de marcadores da condição
      this.markers = Math.max( 0, this.markers - number );

      // Sinaliza aos alvos pertinentes fim da atualização de marcadores da condição
      for( let eventTarget of eventTargets ) m.events.conditionChangeEnd.decrease.emit( eventTarget, { condition: this } );

      // Caso condição tenha ficado sem nenhum marcador, remove-a do ente alvo
      if( !this.markers ) this.drop();

      // Retorna condição
      return this;
    };
  }
}

/// Propriedades do protótipo
GradualCondition.prototype = Object.create( m.GameCondition.prototype, {
  // Construtor
  constructor: { value: GradualCondition }
} );

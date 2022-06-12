// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const BreakPeriod = function ( config = {} ) {
  // Iniciação de propriedades
  BreakPeriod.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( config.name );
    m.oAssert( config.parent instanceof m.BattleTurn );
  }

  // Definição de propriedades pré-superconstrutor

  /// Nome
  this.name = `${ config.name }-${ this.name }`;

  /// Nome de exibição
  this.displayName = m.languages.keywords.getFlow( this.name );

  /// Evento relacionado
  this.flowEvent = config.name + 'BreakPeriod';

  // Superconstrutor
  m.FlowPeriod.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  BreakPeriod.init = function ( period ) {
    // Chama 'init' ascendente
    m.FlowPeriod.init( period );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( period instanceof BreakPeriod );

    // Atribuição de propriedades iniciais

    /// Nome
    period.name = 'break-period';

    /// Estágios descendentes
    period.children.push(
      new m.FlowBlock( { name: 'beings-block', parent: period, segments: 10 } ),
      new m.FlowBlock( { name: 'equipments-block', parent: period, segments: 10 } ),
      new m.FlowBlock( { name: 'magics-block', parent: period, segments: 20 } )
    );

    /// Gera as jogadas do palco
    period.setMoves = function () {};

    /// Remove as jogadas do palco, quando concluído
    period.unsetMoves = function () {};
  }
}

/// Propriedades do protótipo
BreakPeriod.prototype = Object.create( m.FlowPeriod.prototype, {
  // Construtor
  constructor: { value: BreakPeriod }
} );

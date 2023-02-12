// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowRound = function ( config = {} ) {
  // Iniciação de propriedades
  FlowRound.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( !config.parent );

  // Superconstrutor
  m.FlowUnit.call( this, config );

  // Eventos

  /// Para limpeza dos pontos de destino
  m.events.flowChangeEnd.finish.add( this, eventData => m.GameMatch.current.players.clearFatePoints( eventData ) );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  FlowRound.init = function ( round ) {
    // Chama 'init' ascendente
    m.FlowUnit.init( round );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( round instanceof FlowRound );

    // Atribuição de propriedades iniciais

    /// Nome
    round.name = 'round';

    /// Nome de exibição
    round.displayName = m.languages.keywords.getFlow( round.name );

    /// Tipo de fluxo
    round.flowType = 'round';

    /// Contador de rodadas
    round.counter = 0;

    /// Estágios descendentes
    round.children.push(
      new m.SetupPhase( { parent: round } ),
      new m.BattlePhase( { parent: round } )
    );

    /// Atualiza contagem da rodada
    round.incrementCounter = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType } = eventData;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( eventCategory == 'flow-change' && eventType == 'begin' );

      // Incremento do contador, e atualização do nome
      return this.displayName = `${ m.languages.keywords.getFlow( this.flowType ) } ${ ++this.counter }`;
    }
  }
}

/// Propriedades do protótipo
FlowRound.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowRound }
} );

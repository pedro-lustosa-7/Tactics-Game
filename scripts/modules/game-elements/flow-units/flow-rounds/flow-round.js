// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowRound = function ( config = {} ) {
  // Iniciação de propriedades
  FlowRound.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( !config.parent );

  // Definição de propriedades pré-superconstrutor

  /// Nome
  this.name = config.name || this.name;

  // Superconstrutor
  m.FlowUnit.call( this, config );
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
    round.displayName = 'Rodada';

    /// Tipo de fluxo
    round.flowType = 'round';

    /// Evento relacionado
    round.flowEvent = 'round';

    /// Contador de rodadas
    round.counter = 0;

    /// Estágios descendentes
    round.children.push(
      new m.SetupPhase( { parent: round } ),
      new m.BattlePhase( { parent: round } )
    );

    /// Prepara nova rodada
    round.setNewRound = function () {
      // Apenas executa função se rodada tiver sido iniciada com sucesso
      if( !this.start() ) return false;

      // Incrementa contador da rodada e atualiza seu nome de exibição
      this.displayName = `Rodada ${ ++this.counter }`;

      // Retorna rodada
      return this;
    }
  }
}

/// Propriedades do protótipo
FlowRound.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowRound }
} );

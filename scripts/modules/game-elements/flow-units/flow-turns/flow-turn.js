// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowTurn = function ( config = {} ) {
  // Superconstrutor
  m.FlowUnit.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  FlowTurn.init = function ( turn ) {
    // Chama 'init' ascendente
    m.FlowUnit.init( turn );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( turn instanceof FlowTurn );

    // Atribuição de propriedades iniciais

    /// Nome de exibição
    turn.displayName = 'Turno 1';

    /// Tipo de fluxo
    turn.flowType = 'turn';

    /// Contador de turnos
    turn.counter = 1;

    /// Prepara novo turno
    turn.setNewTurn = function () {
      // Apenas executa função se turno estiver ativo
      if( !this.isActive ) return false;

      // Incrementa contador do turno e atualiza seu nome de exibição
      this.displayName = `Turno ${ ++this.counter }`;

      // Para caso turno seja um da batalha
      if( this instanceof m.BattleTurn ) {
        // Captura paridades do turno
        var paritiesArray = this.getParities();

        // Alterna posição de todas as paridades do turno
        for( let parities of paritiesArray ) parities.push( parities.shift() );
      }

      // Redefine estágio descendente ativo do turno
      this.children.active = this.children[0];

      // Se turno for um palco do fluxo, controla suas jogadas
      if( this.isFlowStaging ) this.unsetMoves().setMoves();

      // Retorna turno
      return this;
    }

    /// Redefine contador do turno
    turn.reset = function () {
      // Se turno for um palco do fluxo, remove suas jogadas
      if( this.isFlowStaging ) this.unsetMoves();

      // Se turno for um da batalha e contador for um número par, redefine ordem das paridades
      if( this instanceof m.BattleTurn && this.counter % 2 == 0 ) {
        // Captura paridades do turno
        let paritiesArray = this.getParities();

        // Alterna posição de todas as paridades do turno
        for( let parities of paritiesArray ) parities.push( parities.shift() );
      }

      // Redefine contador para 1
      this.counter = 1;

      // Ajusta nome de exibição
      this.displayName = `Turno ${ this.counter }`;

      // Retorna turno
      return this;
    }
  }
}

/// Propriedades do protótipo
FlowTurn.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowTurn }
} );

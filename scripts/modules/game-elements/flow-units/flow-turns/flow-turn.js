// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowTurn = function ( config ) {
  // Superconstrutor
  m.FlowUnit.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( FlowTurn, {
  // Iniciação de propriedades
  init: {
    value: function ( turn ) {
      // Chama 'init' ascendente
      m.FlowUnit.init( turn );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( turn instanceof FlowTurn );

      // Atribuição de propriedades iniciais

      /// Nome para renderização
      turn.displayName = 'Turno 1';

      /// Tipo de fluxo
      turn.flowType = 'turn';

      /// Contador de turnos
      turn.counter = 1;

      /// Prepara novo turno
      turn.setNewTurn = function () {
        // Apenas executa função se turno estiver ativo
        if( !this.isActive ) return false;

        // Incrementa contador do turno e atualiza seu nome para renderização
        this.displayName = `Turno ${ ++this.counter }`;

        // Captura paridades do turno
        var paritiesArray = this.getParities();

        // Alterna posição de todas as paridades do turno
        for( let parities of paritiesArray ) parities.push( parities.shift() );

        // Redefine estágio descendente ativo do turno
        this.children.active = this.children[0];

        // Se turno for um palco do fluxo, controla suas jogadas
        if( this.isFlowStaging ) {
          this.unsetMoves();
          this.setMoves();
        }

        // Retorna turno
        return this;
      }

      /// Redefine contador do turno
      turn.reset = function () {
        // Se turno for um palco do fluxo, remove suas jogadas
        if( this.isFlowStaging ) this.unsetMoves();

        // Se contador for um número par, redefine ordem das paridades
        if( this.counter % 2 == 0 ) {
          // Captura paridades do turno
          let paritiesArray = this.getParities();

          // Alterna posição de todas as paridades do turno
          for( let parities of paritiesArray ) parities.push( parities.shift() );
        }

        // Redefine contador para 1
        this.counter = 1;

        // Ajusta nome para renderização
        this.displayName = `Turno ${ this.counter }`;

        // Retorna turno
        return this;
      }
    }
  }
} );

/// Propriedades do protótipo
FlowTurn.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowTurn }
} );

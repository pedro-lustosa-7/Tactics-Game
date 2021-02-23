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

      /// Contador de turnos
      turn.counter = 1;

      /// Nome para renderização
      turn.displayName = 'Turno 1';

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
      }
    }
  }
} );

/// Propriedades do protótipo
FlowTurn.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowTurn }
} );

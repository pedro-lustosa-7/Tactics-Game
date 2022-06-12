// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowTurn = function ( config = {} ) {
  // Definição de propriedades pré-superconstrutor

  /// Nome de exibição
  this.displayName = `${ m.languages.keywords.getFlow( this.flowType ) } ${ this.counter }`;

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

    /// Tipo de fluxo
    turn.flowType = 'turn';

    /// Contador de turnos
    turn.counter = 1;

    /// Prepara novo turno
    turn.setNewTurn = function () {
      // Apenas executa função se turno estiver ativo
      if( !this.isActive ) return false;

      // Sinaliza início da mudança de fluxo
      m.events.flowChangeStart[ this.flowEvent ].emit( m.GameMatch.current, { stage: this, method: 'end' } );

      // Se turno for um palco do fluxo, remove suas jogadas
      if( this.isFlowStaging ) this.unsetMoves();

      // Sinaliza fim da mudança de fluxo
      m.events.flowChangeEnd[ this.flowEvent ].emit( m.GameMatch.current, { stage: this, method: 'end' } );

      // Encerra função caso turno não esteja mais ativo
      if( !this.isActive ) return this;

      // Sinaliza início da mudança de fluxo
      m.events.flowChangeStart[ this.flowEvent ].emit( m.GameMatch.current, { stage: this, method: 'start' } );

      // Incrementa contador do turno, e atualiza seu nome de exibição
      this.displayName = `${ m.languages.keywords.getFlow( this.flowType ) } ${ ++this.counter }`;

      // Para caso turno seja um da batalha
      if( this instanceof m.BattleTurn ) {
        // Captura paridades do turno
        var paritiesArray = this.getParities();

        // Alterna posição de todas as paridades do turno
        for( let parities of paritiesArray ) parities.push( parities.shift() );
      }

      // Redefine estágio descendente ativo do turno
      this.children.active = this.children[0];

      // Se turno for um palco do fluxo, gera suas jogadas
      if( this.isFlowStaging ) this.setMoves();

      // Sinaliza fim da mudança de fluxo
      m.events.flowChangeEnd[ this.flowEvent ].emit( m.GameMatch.current, { stage: this, method: 'start' } );

      // Retorna turno
      return this;
    }

    /// Redefine contador do turno
    turn.resetCounter = function () {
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
      this.displayName = `${ m.languages.keywords.getFlow( this.flowType ) } ${ this.counter }`;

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

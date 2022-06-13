// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowMove = function ( config = {} ) {
  // Iniciação de propriedades
  FlowMove.init( this );

  // Identificadores
  var { parent, source } = config;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( parent instanceof m.FlowParity );
    m.oAssert( [ m.Player, m.Being ].some( constructor => source instanceof constructor ) );
    m.oAssert( !this.children.length );
  }

  // Definição de propriedades pré-superconstrutor

  /// Nome e nome de exibição
  assignNames: {
    // Identificadores
    let moveParity = parent.parity;

    // Atribuição do nome
    this.name = moveParity + '-' + this.name;

    // Atribuição do nome de exibição
    this.displayName = `${ m.languages.keywords.getFlow( this.flowType ) } ${ m.languages.keywords.getParity( moveParity ) }`;
  }

  /// Origem, obrigatoriedade
  for( let property of [ 'source', 'isRequired' ] ) this[ property ] = config[ property ] || this[ property ];

  // Superconstrutor
  m.FlowUnit.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  FlowMove.init = function ( move ) {
    // Chama 'init' ascendente
    m.FlowUnit.init( move );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( move instanceof FlowMove );

    // Atribuição de propriedades iniciais

    /// Nome
    move.name = 'move';

    /// Tipo de fluxo
    move.flowType = 'move';

    /// Evento relacionado
    move.flowEvent = 'move';

    /// Origem
    move.source = null;

    /// Indica se jogada está aberta
    move.isOpen = false;

    /// Indica grau de desenvolvimento da jogada
    move.development = 0;

    /// Indica se jogada é obrigatória
    move.isRequired = false;

    /// Desenvolve jogada
    move.develop = function ( action ) {
      // Identificadores
      var gameMatch = m.GameMatch.current;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( action instanceof m.GameAction );
        m.oAssert( action.commitment.type == 'proactive' );
        m.oAssert( [ action.trigger, ( action.trigger.deck?.owner ?? action.trigger.summoner.deck.owner ) ].includes( move.source ) );
      }

      // Sinaliza início da mudança de fluxo
      m.events.flowChangeStart.move.emit( gameMatch, { stage: this } );

      // Desenvolve jogada
      this.development += Math.min( this.development + action.commitment.degree, 1 );

      // Caso desenvolvimento da jogada seja [igual a/maior que] 1, indica que ela está fechada
      if( this.development >= 1 ) this.isOpen = false;

      // Sinaliza fim da mudança de fluxo
      m.events.flowChangeEnd.move.emit( gameMatch, { stage: this } );

      // Caso não haja mais jogadas abertas do jogador da paridade alvo, avança fluxo
      if( gameMatch.flow.moves[ gameMatch.flow.parity.parity ].every( move => !move.isOpen ) ) gameMatch.flow.progress();

      // Retorna jogada
      return this;
    }
  }
}

/// Propriedades do protótipo
FlowMove.prototype = Object.create( m.FlowUnit.prototype, {
  // Construtor
  constructor: { value: FlowMove }
} );

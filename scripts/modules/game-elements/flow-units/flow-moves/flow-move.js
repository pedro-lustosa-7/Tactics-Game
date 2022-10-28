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
    m.oAssert( !config.requiredMessage || config.isRequired );
    m.oAssert( !this.children.length );
  }

  // Definição de propriedades pré-superconstrutor

  /// Nome e nome de exibição
  assignNames: {
    // Identificadores
    let moveParity = parent.parity;

    // Para caso jogada esteja vinculada a um jogador
    if( source instanceof m.Player ) {
      // Atribuição do nome
      this.name = moveParity + '-' + this.name;

      // Atribuição do nome de exibição
      this.displayName = m.languages.keywords.getFlow( this.flowType );
    }
    // Para caso jogada esteja vinculada a um ente
    else {
      // Identificadores
      let gameFlow = m.GameMatch.current.flow,
          [ sourceTitle, sourceRace ] = [ source.content.designation.title, source.content.typeset.race ],
          moveId = gameFlow.moves[ moveParity ].filter( move => move.source == source ).length + 1,
          cardId = ( function () {
            // Identificadores
            var sourceDeck = ( source.deck ?? source.summoner.deck ),
                sameDesignationBeings = !source.isToken ?
                  sourceDeck.cards.beings.filter( being => source.content.designation.full == being.content.designation.full ) :
                  sourceDeck.cards.reduce( ( accumulator, current ) =>
                    accumulator.concat( current.summons?.[ sourceRace ]?.filter( token => sourceTitle == token.content.designation.title ) ?? [] ), []
                  );

            // Retorna posição do ente a que jogada pertence ante os demais de mesma designação
            return sameDesignationBeings.indexOf( source ) + 1;
          } )();

      // Atribuição do nome
      this.name = `${ moveParity }-${ this.name }-${ moveId }-${ source.name }-${ cardId }`;

      // Atribuição do nome de exibição
      this.displayName = m.languages.snippets.getMoveName( moveId, source, cardId );
    }
  }

  /// Origem, obrigatoriedade, mensagem de obrigatoriedade
  for( let property of [ 'source', 'isRequired', 'requiredMessage' ] ) this[ property ] = config[ property ] || this[ property ];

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

    /// Para uma jogada obrigatória, indica mensagem a ser emitida caso se tente avançar o fluxo sem a concluir
    move.requiredMessage = '';

    /// Desenvolve jogada
    move.develop = function ( action ) {
      // Identificadores
      var gameMatch = m.GameMatch.current,
          gameFlow = gameMatch.flow;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.isOpen );
        m.oAssert( action instanceof m.GameAction );
        m.oAssert( action.commitment.type == 'dedicated' );
        m.oAssert( [ action.committer, ( action.committer.deck ?? action.committer.summoner.deck ).owner ].includes( move.source ) );
      }

      // Sinaliza início da mudança de fluxo
      m.events.flowChangeStart.move.emit( gameMatch, { stage: this } );

      // Desenvolve jogada
      this.development += Math.min( this.development + action.commitment.degree, 1 );

      // Caso desenvolvimento da jogada seja [igual a/maior que] 1, indica que ela está fechada
      if( this.development >= 1 ) this.isOpen = false;

      // Caso período atual seja o do combate e acionante não esteja ocupado, altera sua disponibilidade em função de se ele ainda tem jogadas abertas ou não
      if( gameFlow.period instanceof m.CombatPeriod && action.committer.readiness.status != 'occupied' )
        action.committer.readiness.change( gameFlow.moves.some( move => move.source == action.committer && move.isOpen ) ? 'prepared' : 'exhausted' );

      // Sinaliza fim da mudança de fluxo
      m.events.flowChangeEnd.move.emit( gameMatch, { stage: this } );

      // Caso não haja mais jogadas abertas do jogador da paridade alvo, avança fluxo
      if( gameFlow.moves[ gameFlow.parity.parity ].every( move => !move.isOpen ) ) gameFlow.progress();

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

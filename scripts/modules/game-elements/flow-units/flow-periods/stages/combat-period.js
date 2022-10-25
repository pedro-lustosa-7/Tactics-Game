// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const CombatPeriod = function ( config = {} ) {
  // Iniciação de propriedades
  CombatPeriod.init( this );

  // Validação
  if( m.app.isInDevelopment ) m.oAssert( config.parent instanceof m.BattleTurn );

  // Superconstrutor
  m.FlowPeriod.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  CombatPeriod.init = function ( period ) {
    // Chama 'init' ascendente
    m.FlowPeriod.init( period );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( period instanceof CombatPeriod );

    // Atribuição de propriedades iniciais

    /// Nome
    period.name = 'combat-period';

    /// Nome de exibição
    period.displayName = m.languages.keywords.getFlow( period.name );

    /// Evento relacionado
    period.flowEvent = 'combatPeriod';

    /// Estágios descendentes
    period.children.push(
      new m.FlowBlock( { name: 'block-3', parent: period, segments: 10 } ),
      new m.FlowBlock( { name: 'block-2', parent: period, segments: 10 } ),
      new m.FlowBlock( { name: 'block-1', parent: period, segments: 10 } )
    );

    /// Gera as jogadas do palco
    period.setMoves = function () {
      // Identificadores
      var { decks: gameDecks, flow: gameFlow } = m.GameMatch.current,
          beings = {};

      // Captura entes a receberem jogadas
      for( let parity of [ 'odd', 'even' ] )
        beings[ parity ] = gameDecks[ parity ].cards.beings.concat( gameDecks[ parity ].cards.flatMap( card => card.summons ?? [] ) ).filter(
          card => card.activity == 'active' || card instanceof m.Goblin && card.activity == 'suspended'
        );

      // Itera por blocos do período
      for( let block of this.children ) {
        // Encerra iteração ao chegar ao bloco 1
        if( block.name == 'block-1' ) break;

        // Itera por segmentos do bloco alvo
        for( let segment of block.children ) {
          // Captura número do segmento alvo
          let segmentNumber = segment.name.replace( /\D/g, '' );

          // Itera por paridades do segmento alvo
          for( let parityStage of segment.children ) {
            // Captura entes da paridade alvo cuja iniciativa corresponda ao número do segmento
            let segmentBeings = beings[ parityStage.parity ].filter( being => being.content.stats.attributes.current.initiative == segmentNumber );

            // Apenas avança caso haja entes para a paridade alvo
            if( !segmentBeings.length ) continue;

            // Afunila entes alvo segundo bloco atual
            switch( block.name ) {
              case 'block-3':
                segmentBeings = segmentBeings.filter( being => being.content.stats?.command || being.readiness.isForwarded );
                break;
              case 'block-2':
                segmentBeings = segmentBeings.filter( being => !being.content.stats?.command && !being.readiness.isForwarded );
            }

            // Gera jogada por ente válido
            for( let being of segmentBeings ) {
              // Gera jogada
              let move = new m.FlowMove( { parent: parityStage, source: being } );

              // Inseri jogada em arranjos pertinentes
              for( let movesArray of [ parityStage.children, gameFlow.moves, gameFlow.moves[ parityStage.parity ] ] ) movesArray.push( move );
            }
          }
        }
      }

      // Retorna período
      return this;
    }

    /// Remove as jogadas do palco, quando concluído
    period.unsetMoves = function () {
      // Identificadores
      var gameFlow = m.GameMatch.current.flow;

      // Remoção das jogadas capturadas pela partida
      while( gameFlow.moves.length ) {
        // Remove jogada da lista de jogadas do palco, e captura a paridade de seu dono
        let move = gameFlow.moves.shift(),
            moveParity = move.source.deck?.owner.parity ?? move.source.summoner.deck.owner.parity;

        // Remove jogada da lista de jogadas de seu jogador
        gameFlow.moves[ moveParity ].splice( gameFlow.moves[ moveParity ].indexOf( move ), 1 );
      }

      // Itera por blocos do período
      for( let block of this.children ) {
        // Itera por segmentos do bloco alvo
        for( let segment of block.children ) {
          // Itera por paridades do segmento alvo, e remove suas jogadas
          for( let parityStage of segment.children )
            while( parityStage.children.length ) parityStage.children.shift();
        }
      }

      // Retorna período
      return this;
    }
  }
}

/// Propriedades do protótipo
CombatPeriod.prototype = Object.create( m.FlowPeriod.prototype, {
  // Construtor
  constructor: { value: CombatPeriod }
} );

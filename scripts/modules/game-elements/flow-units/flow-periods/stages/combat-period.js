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

            // Gera jogada por ente válido, e a adiciona ao palco atual
            for( let being of segmentBeings ) new m.FlowMove( { parent: parityStage, source: being } ).add();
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

      // Remoção das jogadas
      while( gameFlow.moves.length ) gameFlow.moves[0].remove();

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

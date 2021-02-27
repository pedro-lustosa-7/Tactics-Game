// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const CombatPeriod = function ( config ) {
  // Iniciação de propriedades
  CombatPeriod.init( this );

  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( config.parent instanceof m.BattleTurn );

  // Superconstrutor
  m.FlowPeriod.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( CombatPeriod, {
  // Iniciação de propriedades
  init: {
    value: function ( period ) {
      // Chama 'init' ascendente
      m.FlowPeriod.init( period );

      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( period instanceof CombatPeriod );

      // Atribuição de propriedades iniciais

      /// Nome
      period.name = 'combat-period';

      /// Nome para renderização
      period.displayName = 'Período do Combate';

      /// Estágios descendentes
      period.children.push(
        new m.FlowBlock( { name: 'block-3', displayName: 'Bloco 3', parent: period, segments: 10 } ),
        new m.FlowBlock( { name: 'block-2', displayName: 'Bloco 2', parent: period, segments: 10 } ),
        new m.FlowBlock( { name: 'block-1', displayName: 'Bloco 1', parent: period, segments: 10 } )
      )

      /// Gera as jogadas do palco
      period.setMoves = function () {
        // Identificadores
        var gameFlow = m.gameWindow.currentMatch.flow;

        // Geração e captura das jogadas
        for( let block of this.children ) {
          // Encerra iteração ao chegar ao bloco 1
          if( block.name == 'block-1' ) break;

          for( let segment of block.children ) {
            // Captura número do segmento alvo
            let segmentNumber = segment.name.replace( /\D/g, '' );

            for( let parity of segment.children ) {
              // Captura entes da grade alvo cuja iniciativa corresponda ao número do segmento
              let fieldBeings = m.gameWindow.currentMatch.environments.field.grids[ parity.parity ].cards.filter(
                being => being.content.stats.attributes.current.initiative == segmentNumber
              );

              // Apenas avança caso haja entes para a paridade alvo
              if( !fieldBeings.length ) continue;

              // Trata entes segundo bloco atual
              switch( block.name ) {
                case 'block-3':
                  fieldBeings = fieldBeings.filter( being => being.content.stats?.command );
                  break;
                case 'block-2':
                  fieldBeings = fieldBeings.filter( being => !being.content.stats?.command );
              }

              // Gera jogada por ente válido
              for( let being of fieldBeings ) {
                // Gera jogada
                let move = new m.FlowMove( { parent: parity, owner: m.gameWindow.currentMatch.players[ parity.parity ], isPostponable: true } );

                // Vincula jogada a ente
                being.attach( move );

                // Inseri jogada em arranjos pertinentes
                for( let movesArray of [ parity.children, gameFlow.moves, gameFlow.moves[ parity.parity ] ] ) movesArray.push( move );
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
        var gameFlow = m.gameWindow.currentMatch.flow;

        // Remoção das jogadas capturadas pela partida e, quando aplicável, vinculadas a entes
        while( gameFlow.moves.length ) {
          // Remove jogada da lista de jogadas do palco, e a captura
          let move = gameFlow.moves.shift();

          // Remove jogada da lista de jogadas de seu jogador
          gameFlow.moves[ move.owner.parity ].splice( gameFlow.moves[ move.owner.parity ].indexOf( move ), 1 );

          // Desvincula jogada de seu vinculante, se aplicável
          move.attacher?.detach( move );
        }

        // Remoção das jogadas inseridas no fluxo
        for( let block of this.children ) {
          for( let segment of block.children ) {
            for( let parity of segment.children ) {
              while( parity.children.length ) parity.children.shift();
            }
          }
        }

        // Retorna período
        return this;
      }
    }
  }
} );

/// Propriedades do protótipo
CombatPeriod.prototype = Object.create( m.FlowPeriod.prototype, {
  // Construtor
  constructor: { value: CombatPeriod }
} );

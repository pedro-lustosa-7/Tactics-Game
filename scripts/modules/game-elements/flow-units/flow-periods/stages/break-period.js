// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const BreakPeriod = function ( config = {} ) {
  // Iniciação de propriedades
  BreakPeriod.init( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( config.name );
    m.oAssert( config.parent instanceof m.BattleTurn );
  }

  // Configurações pré-superconstrutor

  /// Atribuição do nome
  this.name = `${ config.name }-${ this.name }`;

  /// Atribuição do nome de exibição
  this.displayName = m.languages.keywords.getFlow( this.name );

  // Superconstrutor
  m.FlowPeriod.call( this, config );

  // Eventos

  /// Para o pré-combate
  if( this.name.startsWith( 'pre-combat' ) ) {
    // Restauração de estatísticas de entes
    m.events.flowChangeEnd.begin.add( this, m.Being.restoreStats, { context: m.Being } );

    // Aplicação do efeito da característica 'inbredVoth', de gnomos
    m.events.flowChangeEnd.begin.add( this, m.Gnome.triggerInbredVoth, { context: m.Gnome } );

    // Adição dos pontos de destino intransitivos pré-definidos
    m.events.flowChangeEnd.begin.add( this, eventData => m.GameMatch.current.players.addDefaultFatePoints( eventData ) );

    // Adição dos pontos de destino dos metadílios
    m.events.flowChangeEnd.begin.add( this, m.Halfling.controlFatePoints, { context: m.Halfling } );

    // Aplicação dos posicionamentos de ajuste
    m.events.flowChangeEnd.finish.add( this, () => m.GameMatch.current.environments.field.applyAdjustmentPlacements() );
  }

  /// Para o pós-combate
  else if( this.name.startsWith( 'post-combat' ) ) {
    // Verificação das condições para o fim da etapa atual
    m.events.flowChangeStart.finish.add( this, eventData => m.GameMatch.current.flow.step.checkEndConditions( eventData ) );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  BreakPeriod.init = function ( period ) {
    // Chama 'init' ascendente
    m.FlowPeriod.init( period );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( period instanceof BreakPeriod );

    // Atribuição de propriedades iniciais

    /// Nome
    period.name = 'break-period';

    /// Estágios descendentes
    period.children.push(
      new m.FlowBlock( { name: 'being-block', parent: period, segments: 10 } ),
      new m.FlowBlock( { name: 'item-block', parent: period, segments: 10 } ),
      new m.FlowBlock( { name: 'spell-block', parent: period, segments: 20 } )
    );

    /// Retorna paridades do período
    period.getParities = function () {
      // Identificadores
      var paritiesArray = [];

      // Itera por blocos do período
      for( let block of this.children ) {
        // Itera por segmentos do período, e captura suas paridades
        for( let segment of block.children ) paritiesArray.push( segment.children );
      }

      // Retorna arranjo de paridades
      return paritiesArray;
    }
  }
}

/// Propriedades do protótipo
BreakPeriod.prototype = Object.create( m.FlowPeriod.prototype, {
  // Construtor
  constructor: { value: BreakPeriod }
} );

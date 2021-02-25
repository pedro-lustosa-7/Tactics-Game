// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowUnit = function ( config ) {
  // Validação
  if( m.gameWindow.developmentEnv ) m.oAssert( this.name && this.displayName && this.flowType );

  // Definição de propriedades pré-superconstrutor

  /// Estágio ascendente
  this.parent = config?.parent || this.parent;

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );
}

/// Propriedades do construtor
Object.defineProperties( FlowUnit, {
  // Iniciação de propriedades
  init: {
    value: function ( flowUnit ) {
      // Validação
      if( m.gameWindow.developmentEnv ) m.oAssert( flowUnit instanceof FlowUnit );

      // Atribuição de propriedades iniciais

      /// Nome
      flowUnit.name = '';

      /// Nome para renderização
      flowUnit.displayName = '';

      /// Tipo de fluxo
      flowUnit.flowType = '';

      /// Estágio ascendente
      flowUnit.parent = null;

      /// Estágios descendentes
      flowUnit.children = [];

      /// Indica se estágio está atualmente ativo
      flowUnit.isActive = false;

      /// Indica se estágio é um palco do fluxo
      flowUnit.isFlowStaging = false;

      /// Ativa estágio
      flowUnit.start = function () {
        // Não executa função se estágio já estiver ativo
        if( this.isActive ) return false;

        // Apenas executa função se estágio não tiver ascendente, ou se este estiver ativo
        if( this.parent && !this.parent.isActive ) return false;

        // Apenas executa função se estágio pertencer à partida atual
        if( ![ this, this.getParentStage( m.FlowRound ) ].includes( m.gameWindow.currentMatch?.flow.round ) ) return false;

        // Ativa estágio
        this.isActive = true;

        // Sinaliza que estágio foi iniciado
        this.emit( `stage-start` );

        // Se estágio for um palco do fluxo, gera suas jogadas
        if( this.isFlowStaging ) this.setMoves();

        // Na partida, atualiza unidade de fluxo correspondente ao estágio
        m.gameWindow.currentMatch.flow[ this.flowType ] = this;

        // Se estágio for uma jogada, indica que já é jogável
        if( this instanceof m.FlowMove ) this.isDoable = true;

        // Ativa primeiro de seus estágios descendentes, se aplicável
        if( this.children.length ) this.children.active = this.children[0].start();

        // Retorna estágio
        return this;
      }

      /// Avança estágio no fluxo, ativando seu próximo descendente
      flowUnit.progress = function () {
        // Apenas executa função se estágio estiver ativo
        if( !this.isActive ) return false;

        // Apenas executa função se estágio tiver estágios descendentes
        if( !this.children.length ) return false;

        // Encerra estágio descendente atualmente ativo
        this.children.active.end();

        // Atualiza estágio descendente atualmente ativo
        this.children.active = this.children[ this.children.indexOf( this.children.active ) + 1 ] || null;

        // Se estágio for um turno e não houver mais um estágio descendente ativo, prepara novo turno
        if( this instanceof m.FlowTurn && !this.children.active ) this.setNewTurn();

        // Para caso não exista mais um estágio descendente ativo
        if( !this.children.active ) {
          // Desativa a si mesmo
          this.end();

          // Progride estágio ascendente, ou, caso ele não exista, retorna si mesmo
          return this.parent?.progress() || this;
        }

        // Inicia novo estágio descendente ativo
        this.children.active.start();

        // Sinaliza que estágio progrediu
        this.emit( `stage-progress` );

        // Retorna estágio
        return this;
      }

      /// Desativa estágio
      flowUnit.end = function () {
        // Apenas executa função se estágio estiver ativo
        if( !this.isActive ) return false;

        // Desativa seu estágio descendente ativo, se aplicável
        if( this.children.active ) {
          this.children.active.end();
          this.children.active = null;
        }

        // Desativa estágio
        this.isActive = false;

        // Sinaliza que estágio foi finalizado
        this.emit( `stage-end` );

        // Se estágio for um turno, redefine-o
        if( this instanceof m.FlowTurn ) this.reset()

        // Se estágio for uma jogada não feita, indica que está adiada
        else if( this instanceof m.FlowMove && !this.isDone ) this.isPostponed = true;

        // Retorna estágio
        return this;
      }

      /// Retorna estágio ascendente
      flowUnit.getParentStage = function ( stageConstructor ) {
        // Validação
        if( m.gameWindow.developmentEnv )
          m.oAssert( [ m.FlowRound, m.FlowPhase, m.FlowStep, m.FlowPeriod, m.FlowTurn, m.FlowBlock, m.FlowSegment, m.FlowParity ].includes( stageConstructor ) );

        // Captura ascendente direto de alvo
        var parent = this.parent;

        // Itera por ascendentes de alvo até encontrar um que seja o estágio passado
        do {
          if( parent instanceof stageConstructor ) return parent;
          parent = parent?.parent;
        }
        while( parent );

        // Se o estágio não for um ascendente de alvo, retorna falso
        return false;
      }

      // Atribuição de propriedades de 'children'
      let children = flowUnit.children;

      /// Estágio descendente ativo
      children.active = null;
    }
  }
} );

/// Propriedades do protótipo
FlowUnit.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: FlowUnit }
} );

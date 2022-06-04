// Módulos
import * as m from '../../../modules.js';

// Identificadores

/// Base do módulo
export const FlowUnit = function ( config = {} ) {
  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( this.name && this.displayName && this.flowType );
    m.oAssert( this.flowEvent || this instanceof m.FlowMove );
  }

  // Superconstrutor
  PIXI.utils.EventEmitter.call( this );

  // Atribuição de propriedades pós-superconstrutor

  /// Estágio ascendente
  if( config.parent ) this.parent = config.parent;
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  FlowUnit.init = function ( flowUnit ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( flowUnit instanceof FlowUnit );

    // Atribuição de propriedades iniciais

    /// Nome
    flowUnit.name = '';

    /// Nome de exibição
    flowUnit.displayName = '';

    /// Tipo de fluxo
    flowUnit.flowType = '';

    /// Evento relacionado
    flowUnit.flowEvent = '';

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
      if( ![ this, this.getParentStage( m.FlowRound ) ].includes( m.GameMatch.current?.flow.round ) ) return false;

      // Apenas executa função caso não exista uma mesma unidade de fluxo ativa
      if( m.GameMatch.current.flow[ this.flowType ]?.isActive ) return false;

      // Sinaliza início da mudança de fluxo
      if( this.flowEvent ) m.events.flowChangeStart[ this.flowEvent ].emit( m.GameMatch.current, { stage: this, method: 'start' } );

      // Ativa estágio
      this.isActive = true;

      // Se estágio for um palco do fluxo, gera suas jogadas
      if( this.isFlowStaging ) this.setMoves();

      // Na partida, atualiza unidade de fluxo correspondente ao estágio
      m.GameMatch.current.flow[ this.flowType ] = this;

      // Ativa primeiro de seus estágios descendentes, se aplicável
      if( this.children.length ) this.children.active = this.children[0].start();

      // Caso estágio seja uma rodada, incrementa seu contador e atualiza seu nome de exibição
      if( this instanceof m.FlowRound ) this.displayName = `Rodada ${ ++this.counter }`;

      // Sinaliza fim da mudança de fluxo
      if( this.flowEvent ) m.events.flowChangeEnd[ this.flowEvent ].emit( m.GameMatch.current, { stage: this, method: 'start' } );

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

        // Se existente, progride estágio ascendente
        this.parent?.progress();
      }
      // Para caso exista um estágio descendente ativo
      else {
        // Inicia novo estágio descendente ativo
        this.children.active.start();
      }

      // Retorna estágio
      return this;
    }

    /// Desativa estágio
    flowUnit.end = function () {
      // Apenas executa função se estágio estiver ativo
      if( !this.isActive ) return false;

      // Sinaliza início da mudança de fluxo
      if( this.flowEvent ) m.events.flowChangeStart[ this.flowEvent ].emit( m.GameMatch.current, { stage: this, method: 'end' } );

      // Para caso haja um estágio descendente ativo
      if( this.children.active ) {
        // Finaliza esse estágio
        this.children.active.end();

        // Nulifica estágio ativo
        this.children.active = null;
      }

      // Desativa estágio
      this.isActive = false;

      // Na partida, caso estágio não seja uma rodada, deixa de o apontar como o ativo de sua unidade de fluxo
      if( !( this instanceof m.FlowRound ) ) m.GameMatch.current.flow[ this.flowType ] = null;

      // Se estágio for um palco do fluxo, remove suas jogadas
      if( this.isFlowStaging ) this.unsetMoves();

      // Sinaliza fim da mudança de fluxo
      if( this.flowEvent ) m.events.flowChangeEnd[ this.flowEvent ].emit( m.GameMatch.current, { stage: this, method: 'end' } );

      // Se estágio for um turno, redefine seu contador
      if( this instanceof m.FlowTurn ) this.resetCounter();

      // Retorna estágio
      return this;
    }

    /// Retorna estágio ascendente
    flowUnit.getParentStage = function ( stageConstructor ) {
      // Validação
      if( m.app.isInDevelopment )
        m.oAssert( [ m.FlowRound, m.FlowPhase, m.FlowStep, m.FlowPeriod, m.FlowTurn, m.FlowBlock, m.FlowSegment, m.FlowParity ].includes( stageConstructor ) );

      // Captura ascendente direto de alvo
      var parent = this.parent;

      // Itera por ascendentes de alvo até encontrar um que seja o estágio passado
      do {
        if( parent instanceof stageConstructor ) return parent;
        parent = parent?.parent;
      }
      while( parent );

      // Se o estágio passado não for um ascendente de alvo, retorna falso
      return false;
    }

    /// Retorna estágio descendente
    flowUnit.getChild = function ( childName ) {
      // Identificadores
      var targetChild = null;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( childName && typeof childName == 'string' );

      // Itera por descendentes diretos
      for( let child of this.children ) {
        // Caso descendente tenha sido encontrado, retorna-o
        if( childName == child.name ) return child;

        // Tenta encontrar estágio alvo de modo recursivo
        targetChild = child.getChild( childName ) || targetChild;

        // Caso estágio alvo tenha sido encontrado, encerra iteração
        if( targetChild ) break;
      }

      // Retorna estágio alvo
      return targetChild;
    }

    // Atribuição de propriedades de 'children'
    let children = flowUnit.children;

    /// Estágio descendente ativo
    children.active = null;
  }
}

/// Propriedades do protótipo
FlowUnit.prototype = Object.create( PIXI.utils.EventEmitter.prototype, {
  // Construtor
  constructor: { value: FlowUnit }
} );

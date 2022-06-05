// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Magic = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( !this.isToAttach || typeset.attachability );
    m.oAssert( !this.isToAttach || typeset.duration != 'immediate' );
    m.oAssert( !this.isDynamicPersistence || !stats.current.manaCost.toPersist );
    m.oAssert( [ 'metoth', 'enoth', 'powth', 'voth', 'faoth' ].includes( typeset.path ) );
    m.oAssert( [ 'positive', 'apolar', 'negative' ].includes( typeset.polarity ) );
    m.oAssert( [ 'immediate', 'sustained', 'persistent', 'permanent' ].includes( typeset.duration ) );
    m.oAssert( [ 'R0', 'R1', 'R2', 'R3', 'R4', 'R5', 'G0', 'G1', 'G2' ].includes( stats.current.range ) );
    m.oAssert( stats.current.flowCost.toChannel >= 0 && stats.current.flowCost.toChannel <= stats.current.flowCost.maxChanneling );
    m.oAssert( stats.current.manaCost.maxUsage >= 0 && stats.current.manaCost.maxUsage <= 20 );
    m.oAssert( [ 'min', 'max' ].every( value => stats.current.manaCost.toChannel[ value ] >= 0 ) );
    m.oAssert( stats.current.manaCost.toChannel.min <= stats.current.manaCost.toChannel.max );

    // Para magias polares
    typeset.polarity != 'apolar' ? m.oAssert( this.oppositeMagic ) : m.oAssert( !this.oppositeMagic );

    // Para magias sustentadas
    typeset.duration == 'sustained' ?
      m.oAssert( stats.current.flowCost.toSustain > 0 ) : m.oAssert( [ 'flowCost', 'manaCost' ].every( value => !stats.current[ value ].toSustain ) );

    // Para magias persistentes
    typeset.duration == 'persistent' ?
      m.oAssert( stats.current.manaCost.toPersist >= 0 ) : m.oAssert( !this.isDynamicPersistence && !stats.current.manaCost.toPersist );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Para magias persistentes e permanentes com alvo direto, sempre as define como vinculáveis
  if( typeset.attachability && [ 'persistent', 'permanent' ].includes( typeset.duration ) ) this.isToAttach = true;

  /// Conteúdo

  //// Subtítulo
  content.subtitle = m.languages.keywords.getPath( typeset.path );

  //// Estatísticas
  stats: {
    let currentManaCost = stats.current.manaCost;

    // Custo padrão de mana para persistência
    if( typeset.duration == 'persistent' && !this.isDynamicPersistence ) currentManaCost.toPersist ||= currentManaCost.toChannel.min;

    // Definição das estatísticas originais
    Object.oAssignByCopy( stats.base, stats.current );
  }

  /// Ordem da carta em grades
  this.gridOrder = this.constructor.gridOrder;

  // Superconstrutor
  m.Card.call( this, config );

  // Eventos

  /// Para inativar magias que entrem em desuso e cujo dono tenha sido removido
  m.events.cardUseEnd.useOut.add( this, function () {
    if( [ 'withdrawn', 'ended' ].includes( this.channeler.activity ) ) this.inactivate( this.channeler.activity );
  }, { context: this } );

  /// Para limpar dados de magias cuja execução foi encerrada antes do uso
  m.events.actionChangeEnd.cancel.add( this, this.clearExecution, { context: this } );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Magic.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Card.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof Magic );

    // Atribuição de propriedades iniciais

    /// Indica canalizador dono da magia
    magic.channeler = null;

    /// Indica alvos da magia
    magic.targets = [];

    /// Indica magia que se opõe a atual
    magic.oppositeMagic = null;

    /// Indica se magia deve ser vinculada ao alvo
    magic.isToAttach = false;

    /// Indica se magia tem custo de persistência dinâmico
    magic.isDynamicPersistence = false;

    /// Indica se magia é disparada
    magic.isShot = false;

    /// Ativa magia
    magic.activate = function ( channeler ) {
      // Identificadores
      var match = m.GameMatch.current,
          [ formerActivity, deck ] = [ this.activity, this.deck ?? this.summoner.deck ],
          channelerMagics = channeler.content.stats.combativeness.channeling.paths[ this.content.typeset.path ].magics;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( deck instanceof m.MainDeck );
        m.oAssert( this.activity == 'suspended' );
        m.oAssert( !this.channeler );
        m.oAssert( !channelerMagics.includes( this ) );
      }

      // Sinaliza início da mudança de atividade
      m.events.cardActivityStart.active.emit( this );

      // Identifica que canalizador passado é o dono da magia
      this.channeler = channeler;

      // Adiciona magia alvo à lista de magias de seu canalizador
      channelerMagics.push( this );

      // Altera atividade
      this.activity = 'active';

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd.active.emit( this, { formerActivity: formerActivity } );

      // Retorna magia
      return this;
    }

    /// Inativa magia
    magic.inactivate = function ( newActivity ) {
      // Identificadores
      var match = m.GameMatch.current,
          [ formerActivity, deck ] = [ this.activity, this.deck ?? this.summoner.deck ],
          channelerMagics = this.channeler?.content.stats.combativeness.channeling.paths[ this.content.typeset.path ].magics;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( deck instanceof m.MainDeck );
        m.oAssert( [ 'suspended', 'withdrawn', 'ended' ].includes( newActivity ) );
        m.oAssert( !channelerMagics || channelerMagics.includes( this ) );
      }

      // Encerra função caso magia já esteja com atividade alvo
      if( formerActivity == newActivity ) return this;

      // Sinaliza início da mudança de atividade
      m.events.cardActivityStart[ newActivity ].emit( this, { newActivity: newActivity } );

      // Para caso magia seja do baralho
      if( this.deck ) {
        // Quando fora da banca, coloca magia na banca, ou encerra função caso isso não tenha sido possível
        if( !( this.slot?.environment instanceof m.Table ) && !deck.owner.pool.put( this ) ) return false;
      }

      // Procedimentos para magias com um dono
      if( this.channeler ) {
        // Desrelaciona canalizador de magia
        this.channeler = null;

        // Remove magia alvo da lista de magias do canalizador
        channelerMagics.splice( channelerMagics.indexOf( this ), 1 );
      }

      // Altera atividade
      this.activity = newActivity;

      // Atualiza estado de vinculados da magia
      this.updateAttachments();

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd[ newActivity ].emit( this, { formerActivity: formerActivity } );

      // Retorna magia
      return this;
    }

    /// Usa magia
    magic.use = function () {
      // Identificadores
      var magicPath = this.content.typeset.path,
          channelerMana = this.channeler.content.stats.combativeness.channeling.mana;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.activity == 'active' );
        m.oAssert( this.channeler );
        m.oAssert( !this.isToAttach || this.targets.length == 1 );
      }

      // Encerra função caso magia já esteja sendo usada
      if( this.isInUse ) return false;

      // Sinaliza início da mudança de uso
      for( let eventTarget of [ this, this.channeler ] ) m.events.cardUseStart.useIn.emit( eventTarget, { useTarget: this } );

      // Identifica que magia está sendo usada
      this.isInUse = true;

      // Para caso haja mana atribuído para a magia
      if( channelerMana.assigned ) {
        // Gasta o mana para a canalização da magia
        channelerMana.reduce( this.applyPolarityTax( channelerMana.assigned ), magicPath );

        // Define custo de uso inicial da magia
        this.content.stats.current.manaCost.usage = channelerMana.assigned;

        // Define potência da magia
        this.setPotency();

        // Limpa registro de mana atribuído para a magia
        channelerMana.assigned = 0;
      }

      // Caso magia deva ser vinculada ao alvo, realiza esse processo
      if( this.isToAttach ) this.targets[0].attach( this );

      // Sinaliza fim da mudança de uso
      for( let eventTarget of [ this, this.channeler ] ) m.events.cardUseEnd.useIn.emit( eventTarget, { useTarget: this } );

      // Caso magia seja imediata, desusa-a
      if( this.content.typeset.duration == 'immediate' ) return this.disuse();

      // Para caso magia seja persistente
      if( this.content.typeset.duration == 'persistent' ) {
        // Captura estágio alvo
        let gameFlow = m.GameMatch.current.flow,
            stageOfUse = gameFlow.step instanceof m.BattleStep ?
              gameFlow.segment : gameFlow.round.getChild( 'postcombat-break-period' ).getChild( 'magics-block' ).children.find(
                segment => segment.name.endsWith( '-' + this.content.stats.current.potency )
              ),
            { flowEvent } = stageOfUse,
            lastCounter = flowEvent == 'combatSegment' ? gameFlow.turn.counter : 0;

        // Adiciona evento para redução da potência da magia via seu custo de persistência
        m.events.flowChangeEnd[ flowEvent ].add( m.GameMatch.current, this.applyToPersistCost.bind( this, stageOfUse, lastCounter ), { once: true } );
      }

      // Retorna magia
      return this;
    }

    /// Desusa magia
    magic.disuse = function () {
      // Encerra função caso magia não esteja sendo usada
      if( !this.isInUse ) return false;

      // Sinaliza início da mudança de uso
      for( let eventTarget of [ this, this.channeler ] )
        if( eventTarget ) m.events.cardUseStart.useOut.emit( eventTarget, { useTarget: this } );

      // Identifica que magia não está mais sendo usada
      this.isInUse = false;

      // Para magias persistentes, redefine seu custo de persistência
      if( this.content.typeset.duration == 'persistent' ) this.content.stats.current.manaCost.toPersist = this.content.stats.base.manaCost.toPersist;

      // Zera custo de uso da magia
      this.content.stats.current.manaCost.usage = 0;

      // Zera potência da magia
      this.setPotency( 0 );

      // Desvincula magia de vinculante, quando existente
      this.attacher?.detach( this );

      // Limpa alvos da magia
      while( this.targets.length ) this.targets.shift();

      // Sinaliza fim da mudança de uso
      for( let eventTarget of [ this, this.channeler ] )
        if( eventTarget ) m.events.cardUseEnd.useOut.emit( eventTarget, { useTarget: this } );

      // Retorna magia
      return this;
    }

    /// Retorna cópia da carta de magia
    magic.copy = function () {
      // Retorna cópia da carta
      return new this.constructor();
    }

    /// Define potência da magia
    magic.setPotency = function ( amount = this.channeler.content.stats.combativeness.channeling.mana.assigned ) {
      // Identificadores
      var formerPotency = this.content.stats.current.potency;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( amount <= this.content.stats.current.manaCost.maxUsage );
        m.oAssert( Number.isInteger( amount ) );
      }

      // Caso seja menor que este valor, ajusta potência a ser atribuída para 0
      amount = Math.max( amount, 0 );

      // Encerra função caso potência atual da magia já seja igual à nova
      if( formerPotency == amount ) return this;

      // Sinaliza início da mudança de potência
      m.events.cardContentStart.potency.emit( this, { newPotency: amount } );

      // Define potência atual da magia
      this.content.stats.current.potency = amount;

      // Caso potência base ou atual da magia seja 0, ajusta potência base para a atual
      if( !this.content.stats.base.potency || !this.content.stats.current.potency ) this.content.stats.base.potency = this.content.stats.current.potency;

      // Sinaliza fim da mudança de potência
      m.events.cardContentEnd.potency.emit( this, { formerPotency: formerPotency } );

      // Retorna magia
      return this;
    }

    /// Aplica custo de persistência a magias persistentes
    magic.applyToPersistCost = function ( stageOfUse, lastCounter, eventData = {} ) {
      // Identificadores
      var [ gameFlow, magicStats ] = [ m.GameMatch.current.flow, this.content.stats ],
          { flowEvent } = stageOfUse,
          { eventCategory, eventType, stage: endedSegment } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.content.typeset.duration == 'persistent' );
        m.oAssert( eventCategory == 'flow-change' );
        m.oAssert( eventType.endsWith( 'segment' ) );
        m.oAssert( endedSegment instanceof m.FlowSegment );
      }

      // Encerra função caso segmento alvo não seja o de uso da magia, e renova evento
      if( endedSegment != stageOfUse )
        return m.events.flowChangeEnd[ flowEvent ].add( m.GameMatch.current, this.applyToPersistCost.bind( this, stageOfUse, lastCounter ), { once: true } );

      // Encerra função caso segmento alvo esteja em seu início, e renova evento
      if( eventData.method != 'end' )
        return m.events.flowChangeEnd[ flowEvent ].add( m.GameMatch.current, this.applyToPersistCost.bind( this, stageOfUse, lastCounter ), { once: true } );

      // Encerra função caso turno alvo seja o em que evento foi gerado, e renova evento
      if( gameFlow.turn.counter == lastCounter )
        return m.events.flowChangeEnd[ flowEvent ].add( m.GameMatch.current, this.applyToPersistCost.bind( this, stageOfUse, lastCounter ), { once: true } );

      // Ajusta potência da magia para que de seu valor atual seja reduzido seu custo de persistência
      this.setPotency( magicStats.current.potency - magicStats.current.manaCost.toPersist );

      // Caso potência atual da magia tenha chegado a 0, desusa-a
      if( !magicStats.current.potency ) this.disuse()

      // Para caso potência da magia ainda não tenha chegado a 0
      else {
        // Captura novo estágio do evento
        let newStageOfUse = flowEvent == 'combatSegment' ?
              stageOfUse : gameFlow.block.children.find( segment => segment.name.endsWith( '-' + magicStats.current.potency ) );

        // Renova evento de redução da potência
        return m.events.flowChangeEnd[ flowEvent ].add(
          m.GameMatch.current, this.applyToPersistCost.bind( this, newStageOfUse, gameFlow.turn.counter ), { once: true }
        );
      }
    }

    /// Retorna mana passado com ônus de polaridade, quando aplicável
    magic.applyPolarityTax = function ( amount, channeler = this.channeler ) {
      // Identificadores
      var magicPolarity = this.content.typeset.polarity,
          channelerPath = channeler.content.stats.combativeness.channeling.paths[ this.content.typeset.path ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( amount >= 0 );
        m.oAssert( Number.isInteger( amount ) );
        m.oAssert( !this.channeler || this.channeler == channeler );
      }

      // Não altera o mana se magia for apolar
      if( magicPolarity == 'apolar' ) return amount;

      // Quando necessário, ajusta o mana para que considere o ônus de polaridade
      if( magicPolarity != channelerPath.polarity ) amount = Math.round( amount * ( 1 + .2 * channelerPath.skill ) );

      // Retorna mana ajustado
      return amount;
    }

    /// Limpa informações sobre execução da magia
    magic.clearExecution = function ( eventData = {} ) {
      // Identificadores
      var { eventCategory, eventType, action } = eventData,
          channelerMana = this.channeler?.content.stats.combativeness.channeling.mana;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( eventCategory == 'action-change' );
        m.oAssert( eventType == 'cancel' );
        m.oAssert( action instanceof m.GameAction );
      }

      // Apenas executa função caso ação alvo seja 'canalizar'
      if( action.name != 'action-channel' ) return;

      // Limpa alvos da magia
      while( this.targets.length ) this.targets.shift();

      // Limpa mana atribuído para magia, quando aplicável
      if( channelerMana ) channelerMana.assigned = 0;

      // Para magias persistentes, redefine seu custo de persistência
      if( this.content.typeset.duration == 'persistent' ) this.content.stats.current.manaCost.toPersist = this.content.stats.base.manaCost.toPersist;
    }

    // Atribuição de propriedades de 'maxAttachments'
    let maxAttachments = magic.maxAttachments;

    /// Magias
    maxAttachments.magic = 1;

    // Atribuição de propriedades de 'content.typeset'
    let typeset = magic.content.typeset;

    /// Uso
    typeset.usage = 'dynamic';

    /// Senda
    typeset.path = '';

    /// Polaridade
    typeset.polarity = 'apolar';

    /// Duração
    typeset.duration = '';

    // Atribuição de propriedades de 'content.stats'
    let stats = magic.content.stats;

    /// Original
    stats.base = {};

    /// Atual
    stats.current = {};

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = stats.current;

    /// Alcance
    currentStats.range = '';

    /// Custo de fluxo
    currentStats.flowCost = {};

    /// Custo de mana
    currentStats.manaCost = {};

    /// Potência
    currentStats.potency = 0;

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 0;

    /// Custo de fluxo para sustentação
    currentFlowCost.toSustain = 0;

    /// Custo de fluxo máximo para canalização
    currentFlowCost.maxChanneling = 5;

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = currentStats.manaCost;

    /// Custo de mana para canalização
    currentManaCost.toChannel = {};

    /// Custo de mana para sustentação
    currentManaCost.toSustain = 0;

    /// Custo de mana para persistência
    currentManaCost.toPersist = 0;

    // Custo de mana durante um uso da magia
    currentManaCost.usage = 0;

    /// Custo de mana máximo por uso da magia
    currentManaCost.maxUsage = 20;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentManaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 0;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 0;
  }
}

/// Propriedades do protótipo
Magic.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Magic }
} );

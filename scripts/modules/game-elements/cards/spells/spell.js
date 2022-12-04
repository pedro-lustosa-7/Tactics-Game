// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Spell = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this;

  // Adiciona propriedades dependentes da duração da magia
  m.durationable.call( this );

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( !this.isToAttach || typeset.attachability && typeset.duration != 'immediate' );
    m.oAssert( [ 'metoth', 'enoth', 'powth', 'voth', 'faoth' ].includes( typeset.path ) );
    m.oAssert( [ 'positive', 'apolar', 'negative' ].includes( typeset.polarity ) );
    m.oAssert( typeset.polarity == 'apolar' && !this.oppositeSpell || typeset.polarity != 'apolar' && this.oppositeSpell );
    m.oAssert( [ 'immediate', 'sustained', 'persistent', 'permanent' ].includes( typeset.duration ) );
    m.oAssert( [ /^R[0-5]$/, /^G[0-2]$/ ].some( regex => regex.test( stats.current.range ) ) );
    m.oAssert( stats.current.flowCost.toChannel >= 0 && stats.current.flowCost.toChannel <= stats.current.flowCost.maxChanneling );
    m.oAssert( stats.current.manaCost.maxUsage >= 0 && stats.current.manaCost.maxUsage <= 20 );
    m.oAssert( [ 'min', 'max' ].every( value => stats.current.manaCost.toChannel[ value ] >= 0 ) );
    m.oAssert( stats.current.manaCost.toChannel.min <= stats.current.manaCost.toChannel.max );

    // Para magias sustentadas
    if( typeset.duration == 'sustained' ) {
      m.oAssert( [ 'spiking', 'constant' ].includes( typeset.durationSubtype ) );
      m.oAssert( stats.current.flowCost.toSustain > 0 );
    }

    // Para magias persistentes
    else if( typeset.duration == 'persistent' ) {
      m.oAssert( !this.isDynamicPersistence || !stats.current.manaCost.toPersist );
      m.oAssert( stats.current.manaCost.toPersist >= 0 );
    }
  }

  // Configurações pré-superconstrutor

  /// Define como vinculáveis magias persistentes e permanentes com alvo direto
  if( typeset.attachability && [ 'persistent', 'permanent' ].includes( typeset.duration ) ) this.isToAttach = true;

  /// Configurações de estatísticas
  stats: {
    // Identificadores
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

  /// Para controlar atividade de magias que entrarem em desuso
  m.events.cardUseEnd.useOut.add( this, this.adjustDisuseActivity );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Spell.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Card.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof Spell );

    // Atribuição de propriedades iniciais

    /// Indica canalizador dono da magia
    spell.channeler = null;

    /// Indica alvo direto da magia
    spell.target = null;

    /// Indica magia que se opõe a atual
    spell.oppositeSpell = null;

    /// Indica se magia deve ser vinculada ao alvo
    spell.isToAttach = false;

    /// Indica se magia é disparada
    spell.isShot = false;

    /// Ativa magia
    spell.activate = function ( channeler ) {
      // Identificadores
      var match = m.GameMatch.current,
          [ formerActivity, deck ] = [ this.activity, this.deck ?? this.summoner.deck ],
          channelerSpells = channeler.content.stats.combativeness.channeling.paths[ this.content.typeset.path ].spells;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( deck instanceof m.MainDeck );
        m.oAssert( this.activity == 'suspended' );
        m.oAssert( !this.channeler );
        m.oAssert( !channelerSpells.includes( this ) );
      }

      // Sinaliza início da mudança de atividade
      m.events.cardActivityStart.active.emit( this );

      // Identifica que canalizador passado é o dono da magia
      this.channeler = channeler;

      // Adiciona magia alvo à lista de magias de seu canalizador
      channelerSpells.push( this );

      // Altera atividade
      this.activity = 'active';

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd.active.emit( this, { formerActivity: formerActivity } );

      // Retorna magia
      return this;
    }

    /// Inativa magia
    spell.inactivate = function ( newActivity ) {
      // Identificadores
      var match = m.GameMatch.current,
          [ formerActivity, deck ] = [ this.activity, this.deck ?? this.summoner.deck ],
          channelerSpells = this.channeler?.content.stats.combativeness.channeling.paths[ this.content.typeset.path ].spells;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( deck instanceof m.MainDeck );
        m.oAssert( [ 'suspended', 'withdrawn', 'ended' ].includes( newActivity ) );
        m.oAssert( !channelerSpells || channelerSpells.includes( this ) );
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

      // Desusa magias em uso
      if( this.isInUse ) this.disuse();

      // Procedimentos para magias com um dono
      if( this.channeler ) {
        // Desrelaciona canalizador de magia
        this.channeler = null;

        // Remove magia alvo da lista de magias do canalizador
        channelerSpells.splice( channelerSpells.indexOf( this ), 1 );
      }

      // Altera atividade
      this.activity = newActivity;

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd[ newActivity ].emit( this, { formerActivity: formerActivity } );

      // Retorna magia
      return this;
    }

    /// Usa magia
    spell.use = function () {
      // Identificadores
      var spellPath = this.content.typeset.path,
          spellStats = this.content.stats,
          channelerMana = this.channeler.content.stats.combativeness.channeling.mana;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.activity == 'active' );
        m.oAssert( this.channeler );
        m.oAssert( !this.content.typeset.attachability || this.target );
        m.oAssert( !this.isToAttach || this.target.maxAttachments?.spell );
      }

      // Encerra função caso magia já esteja sendo usada
      if( this.isInUse ) return m.noticeBar.show( m.languages.notices.getInvalidationText( 'spell-already-in-use' ) );

      // Valida custo de mana para canalização, e encerra função caso ele tenha sido invalidado
      if( !Spell.validateManaCost( this, this.channeler, 'assigned' ) ) return false;

      // Caso magia tenha um alvo, valida-o, e encerra função caso ele tenha sido invalidado
      if( this.target && !Spell.validateTarget( this, this.target ) ) return false;

      // Sinaliza início da mudança de uso
      for( let eventTarget of [ this, this.channeler ] ) m.events.cardUseStart.useIn.emit( eventTarget, { useTarget: this } );

      // Identifica que magia está sendo usada
      this.isInUse = true;

      // Para caso haja mana atribuído para a magia
      if( channelerMana.assigned ) {
        // Gasta o mana para a canalização da magia
        channelerMana.reduce( this.applyPolarityBurden( channelerMana.assigned ), spellPath );

        // Define custo de uso inicial da magia
        spellStats.current.manaCost.usage = channelerMana.assigned;

        // Define potência da magia
        this.setPotency( this.gaugePotency( channelerMana.assigned ) );

        // Limpa registro de mana atribuído para a magia
        channelerMana.assigned = 0;
      }

      // Caso magia deva ser vinculada ao alvo, realiza esse processo
      if( this.isToAttach ) this.target.attach( this );

      // Sinaliza fim da mudança de uso
      for( let eventTarget of [ this, this.channeler ] ) m.events.cardUseEnd.useIn.emit( eventTarget, { useTarget: this } );

      // Caso magia seja imediata, desusa-a
      if( this.content.typeset.duration == 'immediate' ) return this.disuse();

      // Para caso magia seja sustentada
      if( this.content.typeset.duration == 'sustained' ) {
        // Gera ação 'sustentar'
        let actionSustain = new m.ActionSustain( { committer: this.channeler, target: this } );

        // Executa ação 'sustentar'
        ( actionSustain.currentExecution = actionSustain.execute() ).next();

        // Atualiza texto suspenso sobre preparo do canalizador, quando aplicável
        m.Being.updateReadinessText( { currentTarget: this.channeler } );
      }

      // Para caso magia seja persistente
      else if( this.content.typeset.duration == 'persistent' ) {
        // Identificadores
        let matchFlow = m.GameMatch.current.flow,
            framesWithCard = m.GameScreen.current.frames.filter( frame => frame.content.container?.source == this );

        // Ajusta custo de persistência da magia, tendo como referência mesmos ajustes feitos à sua potência
        spellStats.current.manaCost.toPersist = this.gaugePotency( spellStats.current.manaCost.toPersist );

        // Registra segmento de uso
        this.usageSegment = matchFlow.step instanceof m.BattleStep ?
          matchFlow.segment : matchFlow.round.getChild( 'post-combat-break-period' ).getChild( 'spell-block' ).children.find(
            segment => segment.name.endsWith( '-' + this.content.stats.current.potency )
          );

        // Atualiza segmento de uso nas molduras que atualmente exibem a carta
        framesWithCard.forEach( frame => frame.content.updateCard( { targetComponents: [ 'cardData' ] } ) );

        // Programa evento de redução da potência da magia via seu custo de persistência
        m.events.flowChangeEnd.battleTurn.add( m.GameMatch.current,
          () => m.events.flowChangeEnd[ this.usageSegment.flowEvent ].add( m.GameMatch.current, this.applyToPersistCost, { context: this } ),
        { context: this, once: true } );
      }

      // Retorna magia
      return this;
    }

    /// Desusa magia
    spell.disuse = function () {
      // Não executa função caso magia não esteja sendo usada
      if( !this.isInUse ) return false;

      // Sinaliza início da mudança de uso
      for( let eventTarget of [ this, this.channeler ] )
        if( eventTarget ) m.events.cardUseStart.useOut.emit( eventTarget, { useTarget: this } );

      // Identifica que magia não está mais sendo usada
      this.isInUse = false;

      // Limpa dados diversos da magia
      this.clearData();

      // Sinaliza fim da mudança de uso
      for( let eventTarget of [ this, this.channeler ] )
        if( eventTarget ) m.events.cardUseEnd.useOut.emit( eventTarget, { useTarget: this } );

      // Retorna magia
      return this;
    }

    /// Retorna cópia da carta de magia
    spell.copy = function () {
      // Retorna cópia da carta
      return new this.constructor();
    }

    /// Ajusta atividade de magias em desuso segundo seu canalizador
    spell.adjustDisuseActivity = function ( eventData = {} ) {
      // Identificadores
      var { eventType } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( !this.isInUse );
        m.oAssert( this.channeler );
        m.oAssert( !eventType || eventType == 'use-out' );
      }

      // Caso canalizador da magia seja um gnomo, suspende-a
      if( this.channeler instanceof m.Gnome ) return this.inactivate( 'suspended' );

      // Caso canalizador da magia tenha sido removido, altera atividade da magia para a de seu canalizador
      if( [ 'withdrawn', 'ended', 'unlinked' ].includes( this.channeler.activity ) ) return this.inactivate( this.channeler.activity );
    }

    /// Define potência da magia
    spell.setPotency = function ( number = 0 ) {
      // Identificadores
      var formerPotency = this.content.stats.current.potency;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( number <= this.content.stats.current.manaCost.maxUsage );
        m.oAssert( Number.isInteger( number ) );
      }

      // Caso seja menor que 0, ajusta potência a ser atribuída para esse valor
      number = Math.max( number, 0 );

      // Encerra função caso potência atual da magia já seja igual à nova
      if( formerPotency == number ) return this;

      // Sinaliza início da mudança de potência
      m.events.cardContentStart.potency.emit( this, { newPotency: number } );

      // Define potência atual da magia
      this.content.stats.current.potency = number;

      // Caso potência base ou atual da magia seja 0, ajusta potência base para a atual
      if( !this.content.stats.base.potency || !this.content.stats.current.potency ) this.content.stats.base.potency = this.content.stats.current.potency;

      // Sinaliza fim da mudança de potência
      m.events.cardContentEnd.potency.emit( this, { formerPotency: formerPotency } );

      // Retorna magia
      return this;
    }

    /// Aplica ônus de polaridade a mana passado, quando aplicável
    spell.applyPolarityBurden = function ( manaPoints, channeler = this.channeler ) {
      // Identificadores
      var spellPolarity = this.content.typeset.polarity,
          channelerPath = channeler.content.stats.combativeness.channeling.paths[ this.content.typeset.path ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( manaPoints >= 0 );
        m.oAssert( Number.isInteger( manaPoints ) )
        m.oAssert( !this.channeler || this.channeler == channeler );
      }

      // Não altera o mana se magia for apolar
      if( spellPolarity == 'apolar' ) return manaPoints;

      // Quando necessário, ajusta o mana para que considere o ônus de polaridade
      if( spellPolarity != channelerPath.polarity ) manaPoints = Math.round( manaPoints * ( 1 + .2 * channelerPath.skill ) );

      // Retorna mana ajustado
      return manaPoints;
    }

    /// Calcula potência da magia tendo como referência mana passado
    spell.gaugePotency = function ( manaPoints, channeler = this.channeler ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( manaPoints >= 0 );
        m.oAssert( Number.isInteger( manaPoints ) );
        m.oAssert( !this.channeler || this.channeler == channeler );
      }

      // Caso canalizador seja um gnomo e magia seja de Voth, dobra mana passado
      if( channeler instanceof m.Gnome && this.content.typeset.path == 'voth' ) manaPoints *= 2;

      // Retorna mana ajustado
      return manaPoints;
    }

    /// Limpa dados de magias que já interagiram com a partida
    spell.clearData = function () {
      // Validação
      if( m.app.isInDevelopment ) m.oAssert( !this.isInUse );

      // Nulifica alvo da magia
      this.target = null;

      // Zera custo de uso da magia
      this.content.stats.current.manaCost.usage = 0;

      // Zera potência da magia
      this.setPotency();

      // Desvincula magia de vinculante, quando existente
      this.attacher?.detach( this );

      // Para magias persistentes
      if( this.content.typeset.duration == 'persistent' ) {
        // Nulifica segmento de uso
        this.usageSegment = null;

        // Redefine custo de persistência
        this.content.stats.current.manaCost.toPersist = this.content.stats.base.manaCost.toPersist;
      }
    }

    // Atribuição de propriedades de 'maxAttachments'
    let maxAttachments = spell.maxAttachments;

    /// Magias
    maxAttachments.spell = 1;

    // Atribuição de propriedades de 'content.typeset'
    let typeset = spell.content.typeset;

    /// Uso
    typeset.usage = 'dynamic';

    /// Senda
    typeset.path = '';

    /// Polaridade
    typeset.polarity = 'apolar';

    /// Duração
    typeset.duration = '';

    // Atribuição de propriedades de 'content.stats'
    let stats = spell.content.stats;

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

    /// Custo de fluxo máximo para canalização
    currentFlowCost.maxChanneling = 5;

    // Atribuição de propriedades de 'content.stats.current.manaCost'
    let currentManaCost = currentStats.manaCost;

    /// Custo de mana para canalização
    currentManaCost.toChannel = {};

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

  // Valida alvo da magia alvo
  Spell.validateTarget = function ( spell, target ) {
    // Identificadores
    var { path: spellPath, attachability: spellAttachability } = spell.content.typeset,
        spellRange = spell.content.stats.current.range,
        channelerMana = spell.channeler.content.stats.combativeness.channeling.mana;

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( spell instanceof Spell );
      m.oAssert( !spell.target || spell.target == target );
    }

    // Invalida magia caso seu alvo não seja de um tipo válido
    if( !( target instanceof spellAttachability ) )
      return m.noticeBar.show( m.languages.notices.getInvalidationText(
         'spell-invalid-target-type', { targetType: m.languages.keywords.getAttachability( spellAttachability.name, { plural: true } ).toLowerCase() }
      ) );

    // Validação do alcance
    if( !m.GameAction.validateRange( spell.channeler.slot, target instanceof m.CardSlot ? target : target.slot, spellRange ) )
      return m.noticeBar.show( m.languages.notices.getInvalidationText( 'spell-invalid-range' ) );

    // Para magias vinculáveis
    if( spell.isToAttach && !Object.values( target.attachments ?? {} ).flat().some( attachment => attachment == spell ) ) {
      // Invalida magia caso seu alvo não possa ser vinculado a magias
      if( !target.maxAttachments?.spell )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'spell-target-must-be-an-attacher' ) );

      // Encerra função caso alvo tenha atingido seu limite de magias vinculadas
      if( Object.values( target.attachments ).flat().filter( attachment => attachment instanceof Spell ).length >= target.maxAttachments.spell )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'spell-over-max-attachments' ) );
    }

    // Para caso etapa atual seja a da alocação
    if( m.GameMatch.current?.flow.step instanceof m.AllocationStep ) {
      // Validação do jogador
      if( spell.channeler.deck.owner != ( target.owner ?? target.deck?.owner ?? target.summoner?.deck.owner ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-player-component' ) );
    }

    // Para caso magia tenha mana atribuído
    if( channelerMana.assigned ) {
      // Caso alvo seja um anão, valida-o ante a característica 'antimagicEssence'
      if( target instanceof m.Dwarf && !m.Dwarf.validateWithAntimagicEssence( spell, spell.gaugePotency( channelerMana.assigned ) ) ) return false;
    }

    // Validação do alvo da magia segundo seu efeito, se aplicável
    if( spell.content.effects.validateTarget && !spell.content.effects.validateTarget( target ) ) return false;

    // Indica que alvo da magia foi validado com sucesso
    return true;
  }

  // Valida custo de mana da magia alvo
  Spell.validateManaCost = function ( spell, channeler, manaType = 'toChannel' ) {
    // Identificadores
    var channelerMana = channeler.content.stats.combativeness.channeling.mana,
        pathMana = channelerMana.current[ spell.content.typeset.path ],
        spellMana = spell.content.stats.current.manaCost,
        manaCost = manaType == 'toChannel' ? spellMana.toChannel.min : manaType == 'toSustain' ? spellMana.toSustain : channelerMana.assigned,
        adjustedManaCost = spell.applyPolarityBurden( manaCost, channeler );

    // Validação
    if( m.app.isInDevelopment ) {
      m.oAssert( spell instanceof m.Spell );
      m.oAssert( channeler.content.stats.combativeness.channeling );
      m.oAssert( [ 'toChannel', 'toSustain', 'assigned' ].includes( manaType ) );
      m.oAssert( manaType != 'toSustain' || spell.content.typeset.duration == 'sustained' );
    }

    // Validação do custo de mana
    if( pathMana < adjustedManaCost )
      return manaType == 'toChannel' ?
        m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-mana-cost-must-be-paid', { polarityBurden: manaCost != adjustedManaCost } ) ) :
        false;

    // Indica que custo de mana foi validado com sucesso
    return true;
  }
}

/// Propriedades do protótipo
Spell.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Spell }
} );

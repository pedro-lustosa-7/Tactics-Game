// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Being = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( !this.isOwned || this.isToken );
    m.oAssert( !typeset.attachability );
    m.oAssert( [ 'physical', 'astral' ].includes( typeset.environment ) );
    m.oAssert( Object.values( this.content.traits ).every( trait => trait.name && trait.title && trait.description ) );
    m.oAssert( stats.effectivity.maneuvers.natural.current.attacks.every( attack => attack instanceof m.OffensiveManeuver ) );
    m.oAssert( stats.effectivity.maneuvers.natural.current.defenses.every( defense => defense instanceof m.DefensiveManeuver ) );
    m.oAssert( stats.effectivity.conductivity.current >= 0 && stats.effectivity.conductivity.current <= 3 );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Tipagem

  ///// Disponibilidade
  if( stats.command ) typeset.availability = 1;

  //// Estatísticas
  stats: {
    let effectivity = stats.effectivity;

    // Comando
    if( stats.command ) Object.oAssignByCopy( stats.command, m.command.call( this ) );

    // Efetividade

    /// Manobras primárias
    Object.assign( effectivity.maneuvers.primary, effectivity.maneuvers.natural.current );

    /// Manobras originais
    Object.oAssignByCopy( effectivity.maneuvers.natural.base, effectivity.maneuvers.natural.current );

    /// Condutividade natural
    for( let origin of [ 'base', 'current' ] ) effectivity.conductivity.natural[ origin ] = effectivity.conductivity.current;

    /// Resistências naturais
    for( let origin of [ 'base', 'current' ] ) Object.oAssignByCopy( effectivity.resistances.natural[ origin ], effectivity.resistances.current );
  }

  // Para comandantes, ajusta ordem da carta em grades
  if( stats.command ) this.gridOrder = this.constructor.gridOrder;

  // Superconstrutor
  m.Card.call( this, config );

  // Eventos

  /// Para definir texto suspenso a ser exibido sobre estado de preparo atual do ente
  this.addListener( 'mouseover', Being.updateReadinessText, Being );

  /// Para exibir texto suspenso sobre estado de preparo atual do ente
  this.addListener( 'mouseover', m.app.showHoverText );

  /// Para atualizar eventual conteúdo em molduras de vinculados e pertences de um ente quando ele alterar sua posição no campo
  m.events.fieldSlotCardChangeEnd.enter.add( this, Being.updateRelatedCardsInFrames, { context: Being } );

  /// Para comandantes, adiciona eventos para definir e redefinir quantidade máxima de moedas de seu conjunto de baralhos
  if( stats.command )
    for( let eventType of [ 'add', 'remove' ] ) m.events.deckChangeEnd[ eventType ].add( this, ( eventData ) => eventData.deck.setMaxCoins() );

  /// Para limpar dados relacionados à agência do ente
  for( let eventType of [ 'inactive', 'unlinked' ] ) m.events.cardActivityEnd[ eventType ].add( this, this.clearAgencyData );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Being.init = function ( being ) {
    // Chama 'init' ascendente
    m.Card.init( being );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( being instanceof Being );

    // Atribuição de propriedades iniciais

    /// Indica se ente precisa de seu convocante para permanecer ativo
    being.isOwned = false;

    /// Indica se ente não é controlável por seu jogador
    being.isUncontrollable = false;

    /// Indica preparo de ente para acionar ações
    being.readiness = {};

    /// Texto suspenso a exibir estado atual do preparo do ente
    being.hoverText = '';

    /// Nome do texto suspenso sobre estado atual do preparo do ente
    being.hoverTextName = 'being-readiness-hover-text';

    /// Ativa ente
    being.activate = function ( slotName ) {
      // Identificadores
      var match = m.GameMatch.current,
          [ formerActivity, formerUsage, deck ] = [ this.activity, this.isInUse, this.deck ?? this.summoner.deck ];

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( deck instanceof m.MainDeck );

      // Sinaliza início da mudança de atividade, se aplicável
      if( formerActivity != 'active' ) m.events.cardActivityStart.active.emit( this );

      // Sinaliza início da mudança de uso, se aplicável
      if( !formerUsage ) m.events.cardUseStart.useIn.emit( this, { useTarget: this } );

      // Coloca ente no campo, ou encerra função caso isso não tenha sido possível
      if( !match.environments.field.put( this, slotName ) ) return false;

      // Encerra função caso ente já esteja ativo
      if( formerActivity == 'active' ) return this;

      // Altera atividade
      this.activity = 'active';

      // Identifica que ente está sendo usado
      this.isInUse = true;

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd.active.emit( this, { formerActivity: formerActivity } );

      // Sinaliza fim da mudança de uso, se aplicável
      if( !formerUsage ) m.events.cardUseEnd.useIn.emit( this, { useTarget: this } );

      // Retorna ente
      return this;
    }

    /// Inativa ente
    being.inactivate = function ( newActivity ) {
      // Identificadores
      var [ formerActivity, formerUsage, deck ] = [ this.activity, this.isInUse, this.deck ?? this.summoner.deck ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( deck instanceof m.MainDeck );
        m.oAssert( [ 'suspended', 'withdrawn', 'ended', 'unlinked' ].includes( newActivity ) );
      }

      // Caso atividade passada seja a alheia ou ente não seja um de baralho, alheia-o
      if( newActivity == 'unlinked' || !this.deck ) return this.unlink();

      // Encerra função caso ente já esteja com atividade alvo
      if( formerActivity == newActivity ) return this;

      // Sinaliza início da mudança de uso, se aplicável
      if( formerUsage ) m.events.cardUseStart.useOut.emit( this, { useTarget: this } );

      // Sinaliza início da mudança de atividade
      m.events.cardActivityStart[ newActivity ].emit( this, { newActivity: newActivity } );

      // Quando fora da banca, coloca ente na banca
      if( !( this.slot?.environment instanceof m.Table ) ) deck.owner.pool.put( this );

      // Altera atividade
      this.activity = newActivity;

      // Identifica que ente não está sendo usado
      this.isInUse = false;

      // Sinaliza fim da mudança de uso, se aplicável
      if( formerUsage ) m.events.cardUseEnd.useOut.emit( this, { useTarget: this } );

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd[ newActivity ].emit( this, { formerActivity: formerActivity } );

      // Retorna ente
      return this;
    }

    /// Retorna cópia da carta de ente
    being.copy = function () {
      // Para comandantes
      if( this.content.stats.command ) return new this.constructor();

      // Para humanoides
      if( this instanceof m.Humanoid ) return new this.constructor( { level: this.content.typeset.experience.level } );

      // Para espíritos
      if( this instanceof m.Spirit ) return new this.constructor( { summoner: this.summoner, power: this.content.stats.attributes.base.power } );

      // Para mortos-vivos
      if( this instanceof m.Undead ) return new this.constructor( { summoner: this.summoner, being: this.sourceBeing } );

      // Para outros entes convocáveis
      if( this.isToken ) return new this.constructor( { summoner: this.summoner } );

      // Lança erro, para casos não previstos
      throw new Error( 'Unpredicted being to copy.' );
    }

    /// Para entes inativados ou alheados, limpa dados relacionados à agência do ente
    being.clearAgencyData = function ( eventData = {} ) {
      // Identificadores
      var matchFlow = m.GameMatch.current.flow,
          { eventCategory } = eventData;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( this.activity != 'active' );
        m.oAssert( eventCategory == 'card-activity' );
      }

      // Impede eventuais ações em andamento em que ente seja o acionante
      m.GameAction.currents.filter( action => action.committer == this ).forEach( action => action.complete( 'prevent' ) );

      // Para caso se esteja no período do combate
      if( matchFlow.period instanceof m.CombatPeriod ) {
        // Para caso ente não seja um goblin, ou não esteja suspenso
        if( !( this instanceof m.Goblin ) || this.activity != 'suspended' ) {
          // Desprepara ente
          this.readiness.change( 'unprepared' );

          // Remove jogadas vinculadas ao ente
          matchFlow.moves.filter( move => move.source == this ).forEach( move => move.remove() );
        }
      }

      // Para entes removidos
      if( this.activity != 'suspended' ) {
        // Para canalizadores, ajusta atividade de magias em desuso
        this.content.stats?.combativeness?.channeling?.getOwnedSpells().filter( spell => !spell.isInUse ).forEach( spell => spell.adjustDisuseActivity() );
      }
    }

    // Atribuição de propriedades de 'maxAttachments'
    let maxAttachments = being.maxAttachments;

    /// Magias
    maxAttachments.spell = 3;

    // Atribuição de propriedades de 'body'
    let body = being.body;

    /// Símbolo do ente, para sua visualização em zonas de engajamento
    body.symbol = new PIXI.Container();

    /// Montagem do símbolo do ente
    body.buildSymbol = function () {
      // Apenas executa função caso símbolo do ente ainda não tenha conteúdo
      if( this.symbol.children.length ) return this.symbol;

      // Identificadores
      var { symbol } = this;

      // Montagem do símbolo, em função de se seu ente é ou não um humanoide
      being instanceof m.Humanoid ? buildHumanoidSymbol() : buildNonHumanoidSymbol();

      // Por padrão, oculta símbolo
      symbol.visible = false;

      // Inseri símbolo em sua carta
      being.addChild( symbol );

      // Retorna símbolo
      return symbol;

      // Ajusta símbolo de humanoides
      function buildHumanoidSymbol() {
        // Identificadores
        var [ contentContainer, textContainer ] = [ new PIXI.Container(), new PIXI.Container() ],
            background = new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.engagementZones[ being.content.typeset.race ] ] ),
            roleIcon = new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.engagementZones[ being.content.typeset.role.type ] ] ),
            textStyle = {
              fontName: m.assets.fonts.sourceSansPro.default.name, fontSize: -13
            },
            levelText = textContainer.addChild( new PIXI.BitmapText( being.content.typeset.experience.level.toString(), textStyle ) ),
            experienceIcon = textContainer.addChild( new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.misc.star ] ) );

        // Redimensionamentos

        /// Do plano de fundo
        background.oScaleByGreaterSize( m.Card.sizes.engagementZone.width );

        /// Do ícone de cargo
        roleIcon.oScaleByGreaterSize( 26 );

        /// Do ícone de experiência
        experienceIcon.oScaleByGreaterSize( Math.abs( textStyle.fontSize ) );

        // Inserções

        /// De conteúdo em seu contedor
        contentContainer.addChild( roleIcon, textContainer );

        /// Do plano de fundo e do conteúdo no símbolo
        symbol.addChild( background, contentContainer );

        // Posicionamentos

        /// Do nível de experiência
        levelText.position.set( 0, textContainer.height * .5 - levelText.height * .5 );

        /// Do ícone de experiência
        experienceIcon.position.set( levelText.x + levelText.width + 1, textContainer.height * .5 - experienceIcon.height * .5 );

        /// Do ícone de cargo
        roleIcon.position.set( contentContainer.width * .5 - roleIcon.width * .5, 0 );

        /// Do contedor do texto
        textContainer.position.set( contentContainer.width * .5 - textContainer.width * .5, roleIcon.y + roleIcon.height + 2 );

        /// Do contedor do conteúdo
        contentContainer.position.set( symbol.width * .5 - contentContainer.width * .5, symbol.height * .5 - contentContainer.height * .5 );
      }

      // Ajusta símbolo de não humanoides
      function buildNonHumanoidSymbol() {
        // Captura o ícone relativo à raça do ente alvo
        var raceIcon = new PIXI.Sprite( PIXI.utils.TextureCache[ m.assets.images.icons.races[ being.content.typeset.race ] ] );

        // Redimensiona tamanho do ícone para o do símbolo
        raceIcon.oScaleByGreaterSize( m.Card.sizes.engagementZone.width );

        // Inseri ícone no símbolo
        symbol.addChild( raceIcon );
      }
    }

    // Atribuição de propriedades de 'content'
    let content = being.content;

    /// Indica características do ente
    content.traits = {};

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Uso
    typeset.usage = 'static';

    /// Raça
    typeset.race = '';

    /// Ambiente
    typeset.environment = '';

    // Atribuição de propriedades de 'content.stats'
    let stats = content.stats;

    /// Atributos
    stats.attributes = {};

    /// Combatividade
    stats.combativeness = {};

    /// Efetividade
    stats.effectivity = {};

    // Atribuição de propriedades de 'content.stats.attributes'
    Object.oAssignByCopy( stats.attributes, m.attributes.call( being ) );

    // Atribuição de propriedades de 'content.stats.combativeness'
    let combativeness = content.stats.combativeness;

    /// Habilidade de luta
    combativeness.fighting = {};

    // Atribuição de propriedades de 'content.stats.effectivity'
    let effectivity = content.stats.effectivity;

    /// Manobras
    effectivity.maneuvers = {};

    /// Condutividade
    effectivity.conductivity = {};

    /// Resistências
    effectivity.resistances = {};

    // Atribuição de propriedades de 'content.stats.combativeness.fighting'
    Object.oAssignByCopy( combativeness.fighting, m.fighting.call( being ) );

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers'
    let maneuvers = effectivity.maneuvers;

    /// Primária
    maneuvers.primary = {};

    /// Secundária
    maneuvers.secondary = {};

    /// Natural
    maneuvers.natural = {};

    // Atribuição de propriedades de 'content.stats.effectivity.conductivity'
    Object.oAssignByCopy( effectivity.conductivity, m.conductivity.call( being ) );

    // Atribuição de propriedades de 'content.stats.effectivity.resistances'
    Object.oAssignByCopy( effectivity.resistances, m.resistances.call( being ) );

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural'
    let naturalManeuvers = maneuvers.natural;

    /// Original
    naturalManeuvers.base = {};

    /// Atual
    naturalManeuvers.current = {};

    // Atribuição de propriedades de 'content.stats.effectivity.maneuvers.natural.current'
    let currentNaturalManeuvers = naturalManeuvers.current;

    /// Ataques
    currentNaturalManeuvers.attacks = [];

    /// Defesas
    currentNaturalManeuvers.defenses = [];

    // Atribuição de propriedades de 'actions'
    let actions = being.actions;

    /// Custo de fluxo gasto com o acionamento de ações
    actions.spentFlowCost = 0;

    // Atribuição de propriedades de 'readiness'
    let readiness = being.readiness;

    /// Indica estado de preparo do ente
    readiness.status = 'unprepared';

    /// Indica se ente está adiantado
    readiness.isForwarded = false;

    /// Altera estado de preparo do ente
    readiness.change = function ( newReadiness ) {
      // Identificadores
      var matchFlow = m.GameMatch.current.flow,
          formerReadiness = this.status;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( [ 'unprepared', 'prepared', 'occupied', 'exhausted' ].includes( newReadiness ) );
        m.oAssert( matchFlow.period instanceof m.CombatPeriod );
        m.oAssert( newReadiness != 'prepared' || matchFlow.moves.some( move => move.source == being && move.isOpen ) );
        m.oAssert( newReadiness != 'exhausted' || !matchFlow.moves.some( move => move.source == being && move.isOpen ) );
      }

      // Encerra função caso ente já esteja com preparo alvo
      if( formerReadiness == newReadiness ) return being;

      // Sinaliza início da mudança de preparo
      m.events.beingReadinessStart[ newReadiness ].emit( being, { newReadiness: newReadiness } );

      // Altera preparo
      this.status = newReadiness;

      // Sinaliza fim da mudança de preparo
      m.events.beingReadinessEnd[ newReadiness ].emit( being, { formerReadiness: formerReadiness } );

      // Retorna ente
      return being;
    }
  }

  // Atualiza texto sobre estado de preparo atual do ente passado
  Being.updateReadinessText = function ( eventData = {} ) {
    // Identificadores
    var { currentTarget: being } = eventData;

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( being instanceof m.Being );

    // Não executa função caso cursor não esteja sobre ente alvo
    if( !being.oCheckCursorOver() ) return;

    // Caso não se esteja no período do combate, não exibe nenhum texto suspenso
    if( !( m.GameMatch.current?.flow.period instanceof m.CombatPeriod ) ) return being.hoverText = '';

    // Caso ente esteja atualmente despreparado e esteja no rol, não exibe nenhum texto suspenso
    if( being.readiness.status == 'unprepared' && being.slot instanceof m.PoolSlot ) return being.hoverText = '';

    // Define texto sobre o estado de preparo do ente
    being.hoverText = m.languages.keywords.getReadiness( being.readiness.status );

    // Caso ente esteja ocupado, ajusta seu texto suspenso em função da eventual ação que esteja acionando
    if( being.readiness.status == 'occupied' )
      being.hoverText = m.languages.snippets.getBeingCurrentAction( m.GameAction.currents.find( action => action.committer == being ) ) || being.hoverText;

    // Encerra função caso texto suspenso do ente alvo ainda não esteja sendo exibido
    if( !m.GameScreen.current.children.some( child => child.name == 'being-readiness-hover-text' ) ) return;

    // Remove texto suspenso atual sobre preparo do ente
    m.app.removeHoverText( m.GameScreen.current.children.find( child => child.name == 'being-readiness-hover-text' ) );

    // Exibe texto sobre estado de preparo atual do ente
    m.app.showHoverText.call( being );
  }

  // Atualiza eventual conteúdo em molduras de vinculados e pertences de um ente quando ele altera sua posição no campo
  Being.updateRelatedCardsInFrames = function ( eventData = {} ) {
    // Identificadores
    var { eventTarget: being } = eventData,
        relatedCards = being.getAllCardAttachments().concat( being.content.stats.combativeness?.channeling?.getOwnedSpells() ?? [] );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( being instanceof m.Being );

    // Itera por cartas relacionadas ao ente alvo
    for( let card of relatedCards ) {
      // Captura molduras atualmente exibindo carta alvo
      let framesWithCard = m.GameScreen.current.frames.filter( frame => frame.content.container?.source == card );

      // Atualiza seção de dados da carta alvo em suas molduras
      framesWithCard.forEach( frame => frame.content.updateCard( { targetComponents: [ 'cardData' ] } ) );
    }
  }
}

/// Propriedades do protótipo
Being.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Being }
} );

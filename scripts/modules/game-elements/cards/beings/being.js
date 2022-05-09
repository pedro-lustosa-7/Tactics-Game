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
    m.oAssert( typeset.attachability );
    m.oAssert( [ 'physical', 'astral' ].includes( typeset.environment ) );
    m.oAssert( Object.values( this.content.traits ).every( trait => trait.name && trait.title && trait.description ) );
    m.oAssert( stats.effectivity.conductivity.current >= 0 && stats.effectivity.conductivity.current <= 3 );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle ||= m.languages.keywords.getRace( typeset.race );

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
    for( let origin of [ 'base', 'current' ] ) Object.oAssignByCopy( effectivity.resistances.natural[origin], effectivity.resistances.current );
  }

  // Para comandantes, ajusta ordem da carta em grades
  if( stats.command ) this.gridOrder = this.constructor.gridOrder;

  // Superconstrutor
  m.Card.call( this, config );

  // Para comandantes, adiciona eventos para definir e redefinir quantidade máxima de moedas de seu conjunto de baralhos
  if( stats.command )
    for( let eventType of [ 'add', 'remove' ] ) m.events.deckChangeEnd[ eventType ].add( this, ( eventData ) => eventData.deck.setMaxCoins() );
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

    /// Indica prontidão de ente para cometer ações
    being.readiness = {};

    /// Ativa ente
    being.activate = function ( slotName ) {
      // Identificadores
      var match = m.GameMatch.current,
          [ formerActivity, formerUsage, deck ] = [ this.activity, this.isInUse, this.deck ?? this.caller.deck ];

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

      // Ativa vinculados embutidos do ente
      for( let attachment of this.attachments.embedded ) attachment.activate( this );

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
      var match = m.GameMatch.current,
          [ formerActivity, formerUsage, deck ] = [ this.activity, this.isInUse, this.deck ?? this.caller.deck ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( deck instanceof m.MainDeck );
        m.oAssert( [ 'suspended', 'withdrawn', 'ended' ].includes( newActivity ) );
      }

      // Caso ente não seja um de baralho e nova atividade seja suspensa, ajusta-a para afastada
      if( !this.deck && newActivity == 'suspended' ) newActivity = 'withdrawn';

      // Encerra função caso ente já esteja com atividade alvo
      if( formerActivity == newActivity ) return false;

      // Sinaliza início da mudança de uso, se aplicável
      if( formerUsage ) m.events.cardUseStart.useOut.emit( this, { useTarget: this } );

      // Sinaliza início da mudança de atividade
      m.events.cardActivityStart[ newActivity ].emit( this, { newActivity: newActivity } );

      // Para caso ente seja do baralho
      if( this.deck ) {
        // Se ativo, coloca ente no rol, ou encerra função caso isso não tenha sido possível
        if( this.activity == 'active' && !deck.owner.pool.put( this ) ) return false;
      }
      // Do contrário
      else {
        // Se ativo, retira ente do campo, ou encerra função caso isso não tenha sido possível
        if( this.activity == 'active' && !m.GameMatch.current.environments.field.remove( this ) ) return false;
      }

      // Altera atividade
      this.activity = newActivity;

      // Identifica que ente não está mais sendo usado
      this.isInUse = false;

      // Itera por tipos de vinculação do ente
      for( let attachmentType in this.attachments ) {
        // Cria arranjo de cartas atualmente vinculadas a ente
        let attachments = this.attachments[ attachmentType ].slice();

        // Itera por vinculados
        for( let attachment of attachments ) {
          // Inativação de equipamentos
          if( attachment instanceof m.Equipment ) attachment.inactivate( newActivity );
        }
      }

      // Sinaliza fim da mudança de uso, se aplicável
      if( formerUsage ) m.events.cardUseEnd.useOut.emit( this, { useTarget: this } );

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd[ newActivity ].emit( this, { formerActivity: formerActivity } );

      // Caso ente não seja de baralho, alheia-o
      if( !this.deck ) this.unlink();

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
      if( this instanceof m.Spirit ) return new this.constructor( { caller: this.caller, power: this.content.stats.attributes.base.power } );

      // Para mortos-vivos
      if( this instanceof m.Undead ) return new this.constructor( { caller: this.caller, being: this.sourceBeing } );

      // Para outros entes convocáveis
      if( this.isToken ) return new this.constructor( { caller: this.caller } );

      // Lança erro, para casos não previstos
      throw new Error( 'Unpredicted being to copy.' );
    }

    // Atribuição de propriedades de 'maxAttachments'
    let maxAttachments = being.maxAttachments;

    /// Magias
    maxAttachments.magic = 3;

    // Atribuição de propriedades de 'content'
    let content = being.content;

    /// Indica características do ente
    content.traits = {};

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.CardSlot;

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

    // Atribuição de propriedades de 'readiness'
    let readiness = being.readiness;

    /// Indica estado de prontidão do ente
    readiness.status = '';

    /// Indica o quanto ente ainda pode cometer ações
    readiness.degree = 0;

    /// Indica se ente pode ou não cometer ações
    readiness.isReady = false;
  }
}

/// Propriedades do protótipo
Being.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Being }
} );

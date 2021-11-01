// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Being = function ( config ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( ( !this.isSummoned && !this.isBounded ) || this.isToken );
    m.oAssert( typeset.attachability );
    m.oAssert( [ 'physical', 'astral' ].includes( typeset.environment ) );
    m.oAssert( this.content.traits.every( trait => trait.name && trait.title && trait.description && trait.effect ) );
    m.oAssert( stats.effectivity.conductivity.current >= 0 && stats.effectivity.conductivity.current <= 3 );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle ||= m.displayTexts.getRace( typeset.race );

  //// Tipagem

  ///// Raridade
  if( stats.command ) typeset.rarity = 'unique';

  //// Estatísticas
  stats: {
    let effectivity = stats.effectivity;

    // Comando
    if( stats.command ) Object.oAssign( stats.command, m.command.call( this ) );

    // Efetividade

    /// Manobras primárias
    Object.assign( effectivity.maneuvers.primary, effectivity.maneuvers.natural.current );

    /// Manobras originais
    Object.oAssign( effectivity.maneuvers.natural.base, effectivity.maneuvers.natural.current );

    /// Condutividade natural
    for( let origin of [ 'base', 'current' ] ) effectivity.conductivity.natural[ origin ] = effectivity.conductivity.current;

    /// Resistências naturais
    for( let origin of [ 'base', 'current' ] ) Object.oAssign( effectivity.resistances.natural[origin], effectivity.resistances.current );
  }

  /// Para comandantes, ordem da carta em grades
  if( stats.command ) this.gridOrder = this.constructor.gridOrder;

  // Superconstrutor
  m.Card.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( Being, {
  // Iniciação de propriedades
  init: {
    value: function ( being ) {
      // Chama 'init' ascendente
      m.Card.init( being );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( being instanceof Being );

      // Atribuição de propriedades iniciais

      /// Indica se ente é uma conjuração
      being.isSummoned = false;

      /// Indica se ente precisa de seu convocante para permanecer ativo
      being.isBounded = false;

      /// Indica se ente não é controlável por seu jogador
      being.isUncontrollable = false;

      /// Ativa ente
      being.activate = function ( slotName ) {
        // Identificadores
        var match = m.GameMatch.current,
            [ formerActivity, deck ] = [ this.activity, this.deck ?? this.caller.deck ];

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( deck instanceof m.MainDeck );

        // Sinaliza início da mudança de atividade
        m.events.cardActivityStart.active.emit( this );

        // Coloca carta no campo, ou encerra função caso isso não tenha sido possível
        if( !match.environments.field.put( this, slotName ) ) return false;

        // Encerra função caso carta já esteja ativa
        if( formerActivity == 'active' ) return this;

        // Altera atividade
        this.activity = 'active';

        // Ativa vinculados embutidos da carta
        for( let attachment of this.attachments.embedded ) attachment.activate( this );

        // Sinaliza fim da mudança de atividade
        m.events.cardActivityEnd.active.emit( this, { formerActivity: formerActivity } );

        // Retorna carta
        return this;
      }

      /// Inativa ente
      being.inactivate = function ( newActivity ) {
        // Identificadores
        var match = m.GameMatch.current,
            [ formerActivity, deck ] = [ this.activity, this.deck ?? this.caller.deck ];

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( deck instanceof m.MainDeck );
          m.oAssert( [ 'suspended', 'withdrawn', 'ended' ].includes( newActivity ) );
        }

        // Encerra função caso carta já esteja com atividade alvo
        if( formerActivity == newActivity ) return false;

        // Sinaliza início da mudança de atividade
        m.events.cardActivityStart[ newActivity ].emit( this, { newActivity: newActivity } );

        // Para caso carta seja do baralho
        if( this.deck ) {
          // Se ativa, coloca carta no rol, ou encerra função caso isso não tenha sido possível
          if( this.activity == 'active' && !deck.owner.pool.put( this ) ) return false;
        }
        // Do contrário
        else {
          // Se ativa, retira carta do campo, ou encerra função caso isso não tenha sido possível
          if( this.activity == 'active' && !m.GameMatch.current.environments.field.remove( this ) ) return false;
        }

        // Altera atividade
        this.activity = newActivity;

        // Inativa vinculados da carta
        for( let attachmentType in this.attachments ) {
          for( let attachment of this.attachments[attachmentType] ) {
            // Inativação de equipamentos
            if( attachment instanceof m.Equipment ) attachment.inactivate( newActivity );
          }
        }

        // Sinaliza fim da mudança de atividade
        m.events.cardActivityEnd[ newActivity ].emit( this, { formerActivity: formerActivity } );

        // Caso carta não seja de baralho, alheia-a
        if( !this.deck ) this.unlink();

        // Retorna carta
        return this;
      }

      // Atribuição de propriedades de 'maxAttachments'
      let maxAttachments = being.maxAttachments;

      /// Magias
      maxAttachments.magic = 3;

      // Atribuição de propriedades de 'content'
      let content = being.content;

      /// Indica características do ente
      content.traits = [];

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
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
      Object.oAssign( stats.attributes, m.attributes.call( being ) );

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
      Object.oAssign( combativeness.fighting, m.fighting.call( being ) );

      // Atribuição de propriedades de 'content.stats.effectivity.maneuvers'
      let maneuvers = effectivity.maneuvers;

      /// Primária
      maneuvers.primary = {};

      /// Secundária
      maneuvers.secondary = {};

      /// Natural
      maneuvers.natural = {};

      // Atribuição de propriedades de 'content.stats.effectivity.conductivity'
      Object.oAssign( effectivity.conductivity, m.conductivity.call( being ) );

      // Atribuição de propriedades de 'content.stats.effectivity.resistances'
      Object.oAssign( effectivity.resistances, m.resistances.call( being ) );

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
    }
  }
} );

/// Propriedades do protótipo
Being.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Being }
} );

// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Being = function ( config ) {
  // Identificadores
  var [ content, typeset, stats ] = [ this.content, this.content.typeset, this.content.stats ];

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( typeset.attachability );
    m.oAssert( [
      'human', 'orc', 'elf', 'dwarf', 'halfing', 'gnome', 'goblin', 'ogre', 'beast', 'construct', 'undead', 'elemental', 'spirit', 'demon', 'angel', 'tulpa'
    ].includes( typeset.race ) );
    m.oAssert( [ 'physical', 'astral' ].includes( typeset.environment ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = m.displayTexts.getRace( typeset.race );

  //// Tipagem

  ///// Raridade
  typeset.rarity = ( function () {
    // Para comandantes
    if( stats.command ) return 'unique';

    // Para criaturas astrais
    if( typeset.environment == 'astral' )
      switch( typeset.race ) {
        case 'tulpa':
          return 'common';
        case 'spirit':
          return 'uncommon';
        case 'demon':
          return 'rare';
        case 'angel':
          return 'unique';
      }

    // Para humanoides
    if( this instanceof m.Humanoid )
      switch( typeset.experience.level ) {
        case 1:
          return 'common';
        case 2:
          return 'uncommon';
        case 3:
          return 'rare';
        case 4:
          return 'unique';
      }
  } ).call( this );

  //// Estatísticas
  { let effectivity = stats.effectivity;

    // Comando
    if( stats.command ) Object.oAssign( stats.command, m.command );

    // Efetividade

    /// Primária
    Object.assign( effectivity.primary, effectivity.natural.current );

    /// Natural
    Object.oAssign( effectivity.natural.base, effectivity.natural.current );
  }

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

      /// Indica se ente é biótico
      being.isBiotic = being instanceof m.Humanoid;

      /// Ativa ente
      being.activate = function ( slotName ) {
        // Identificadores
        var formerActivity = this.activity,
            [ match, deck ] = [ m.GameMatch.current, this.deck ];

        // Validação
        if( m.app.isInDevelopment ) m.oAssert( deck instanceof m.MainDeck );

        // Coloca carta no campo, ou encerra função caso isso não tenha sido possível
        if( !match.environments.field.put( this, slotName ) ) return false;

        // Encerra função caso carta já esteja ativa
        if( formerActivity == 'active' ) return this;

        // Altera atividade
        this.activity = 'active';

        // Ativa vinculados embutidos da carta
        for( let attachment of this.attachments.embedded ) attachment.activate( this );

        // Sinaliza mudança de atividade
        m.events.cardChange.active.emit( this, formerActivity );

        // Retorna carta
        return this;
      }

      /// Inativa ente
      being.inactivate = function ( newActivity ) {
        // Identificadores
        var formerActivity = this.activity,
            [ match, deck ] = [ m.GameMatch.current, this.deck ];

        // Validação
        if( m.app.isInDevelopment ) {
          m.oAssert( deck instanceof m.MainDeck );
          m.oAssert( [ 'suspended', 'withdrawn', 'ended' ].includes( newActivity ) );
        }

        // Encerra função caso carta já esteja com atividade alvo
        if( formerActivity == newActivity ) return false;

        // Coloca carta no rol, ou encerra função caso isso não tenha sido possível
        if( this.activity == 'active' && !deck.owner.pool.put( this ) ) return false;

        // Altera atividade
        this.activity = newActivity;

        // Inativa vinculados da carta
        for( let attachmentType in this.attachments ) {
          for( let attachment of this.attachments[attachmentType] ) {
            // Inativação de equipamentos
            if( attachment instanceof m.Equipment ) attachment.inactivate( newActivity );
          }
        }

        // Sinaliza mudança de atividade
        m.events.cardChange[ newActivity ].emit( this, formerActivity );

        // Retorna carta
        return this;
      }

      // Atribuição de propriedades de 'content.typeset'
      let typeset = being.content.typeset;

      /// Vinculamento
      typeset.attachability = m.CardSlot;

      /// Uso
      typeset.usage = 'static';

      /// Raça
      typeset.race = '';

      /// Tamanho
      typeset.size = null;

      /// Ambiente
      typeset.environment = 'physical';

      // Atribuição de propriedades de 'content.stats'
      let stats = being.content.stats;

      /// Atributos
      stats.attributes = {};

      /// Combatividade
      stats.combativeness = {};

      /// Efetividade
      stats.effectivity = {};

      // Atribuição de propriedades de 'content.stats.attributes'
      Object.oAssign( stats.attributes, m.attributes );

      /// Carta detentora dos atributos
      stats.attributes.source = being;

      // Atribuição de propriedades de 'content.stats.effectivity'
      let effectivity = stats.effectivity;

      /// Primária
      effectivity.primary = {};

      /// Secundária
      effectivity.secondary = {};

      /// Natural
      effectivity.natural = {};

      // Atribuição de propriedades de 'content.stats.effectivity.natural'
      let natural = effectivity.natural;

      /// Original
      natural.base = {};

      /// Atual
      natural.current = {};
    }
  }
} );

/// Propriedades do protótipo
Being.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Being }
} );

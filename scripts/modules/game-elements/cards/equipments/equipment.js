// Módulos
import * as m from '../../../../modules.js';

// Identificadores

/// Base do módulo
export const Equipment = function ( config = {} ) {
  // Identificadores
  var { content, content: { typeset }, content: { stats } } = this,
      { effectivity } = stats;

  // Validação
  if( m.app.isInDevelopment ) {
    m.oAssert( typeset.attachability );
    m.oAssert( [ 'weapon', 'garment', 'implement' ].includes( typeset.equipage ) );
    m.oAssert( [ 'light', 'medium', 'heavy' ].includes( typeset.weight ) );
    m.oAssert( [ 'ordinary', 'masterpiece', 'artifact', 'relic' ].includes( typeset.grade ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = m.displayTexts.getEquipage( typeset.equipage );

  //// Tipagem

  ///// Raridade
  typeset.rarity = ( function () {
    switch( typeset.grade ) {
      case 'ordinary':
        return 'common';
      case 'masterpiece':
        return 'uncommon';
      case 'artifact':
        return 'rare';
      case 'relic':
        return 'unique';
    }
  } )();

  // Superconstrutor
  m.Card.call( this, config );

  // Atribuição de propriedades pós-superconstrutor

  /// Conteúdo

  //// Estatísticas
  stats: {
    // Definição da efetividade original da carta
    if( effectivity ) Object.oAssignByCopy( effectivity.base, effectivity.current );
  }
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  Equipment.init = function ( equipment ) {
    // Chama 'init' ascendente
    m.Card.init( equipment );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( equipment instanceof Equipment );

    // Atribuição de propriedades iniciais

    /// Indica se equipamento é um vinculado embutido
    equipment.isEmbedded = false;

    /// Indica se equipamento está sendo usado
    equipment.isInUse = false;

    /// Ativa equipamento
    equipment.activate = function ( attacher ) {
      // Identificadores
      var match = m.GameMatch.current,
          [ formerActivity, deck ] = [ this.activity, this.deck ?? this.caller.deck ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( deck instanceof m.MainDeck );

        // Para vinculados embutidos
        if( this.isEmbedded ) m.oAssert( this.attacher.activity == 'active' );
      }

      // Sinaliza início da mudança de atividade
      m.events.cardActivityStart.active.emit( this );

      // Equipa vinculados externos, ou encerra função caso isso não tenha sido possível
      if( !this.isEmbedded && !attacher.equip( this, 'external' ) ) return false;

      // Procedimentos para caso carta ainda não esteja ativa
      if( formerActivity != 'active' ) {
        // Altera atividade
        this.activity = 'active';

        // Ativa vinculados embutidos da carta
        for( let attachment of this.attachments.embedded ) attachment.activate( this );
      }

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd.active.emit( this, { formerActivity: formerActivity } );

      // Usa carta, se estática
      if( this.content.typeset.usage == 'static' ) this.use()

      // Usa carta, se seu vinculante for um equipamento ativo
      else if( this.attacher instanceof Equipment && this.attacher.activity == 'active' ) this.use();

      // Validação de uso automático para armas
      useWeapons: if( this instanceof m.Weapon ) {
        if( !attacher.hands.available ) break useWeapons;
        if( attacher.hands.available == 1 && this.content.typeset.wielding == 'two-handed' ) break useWeapons;

        this.use( !attacher.content.stats.effectivity.maneuvers.primary.source ? 'primary' : 'secondary' );
      }

      // Retorna carta
      return this;
    }

    /// Inativa equipamento
    equipment.inactivate = function ( newActivity ) {
      // Identificadores
      var match = m.GameMatch.current,
          [ formerActivity, deck ] = [ this.activity, this.deck ?? this.caller.deck ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( deck instanceof m.MainDeck );
        m.oAssert( [ 'suspended', 'withdrawn', 'ended' ].includes( newActivity ) );

        // Para vinculados embutidos
        if( this.isEmbedded ) m.oAssert( this.attacher.activity != 'active' || this.content.typeset.usage == 'dynamic' );
      }

      // Encerra função caso carta já esteja com atividade alvo
      if( this.activity == newActivity ) return false;

      // Sinaliza início da mudança de atividade
      m.events.cardActivityStart[ newActivity ].emit( this, { newActivity: newActivity } );

      // Para equipamentos ativos: desequipa equipamento, ou, se ele for um vinculado embutido, apenas o desusa
      if( this.activity == 'active' ) this.isEmbedded ? this.disuse() : this.attacher.unequip( this );

      // Altera atividade
      this.activity = newActivity;

      // Inativa vinculados de carta
      for( let attachmentType in this.attachments ) {
        for( let attachment of this.attachments[attachmentType] ) {
          // Inativação de equipamentos
          if( attachment instanceof m.Equipment ) attachment.inactivate( newActivity );
        }
      }

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd[ newActivity ].emit( this, { formerActivity: formerActivity } );

      // Retorna carta
      return this;
    }

    /// Retorna cópia da carta de equipamento
    equipment.copy = function () {
      // Para armas mundanas
      if( this.content.typeset.equipage == 'weapon' && [ 'ordinary', 'masterpiece' ].includes( this.content.typeset.grade ) )
        return new this.constructor( { size: this.content.typeset.size, grade: this.content.typeset.grade } );

      // Para equipamentos com tamanho
      if( this.content.typeset.size ) return new this.constructor( { size: this.content.typeset.size } );

      // Para outros casos
      return new this.constructor();
    }

    // Atribuição de propriedades de 'maxAttachments'
    let maxAttachments = equipment.maxAttachments;

    /// Magias
    maxAttachments.magic = 1;

    // Atribuição de propriedades de 'content.typeset'
    let typeset = equipment.content.typeset;

    /// Equipagem
    typeset.equipage = '';

    /// Tamanho
    typeset.size = null;

    /// Peso
    typeset.weight = '';

    /// Categoria
    typeset.grade = '';

    // Atribuição de propriedades de 'content.stats'
    let stats = equipment.content.stats;

    /// Efetividade
    if( [ m.Weapon, m.Garment ].some( constructor => equipment instanceof constructor ) ) stats.effectivity = {};

    // Atribuição de propriedades de 'content.stats.effectivity'
    if( stats.effectivity ) {
      let effectivity = stats.effectivity;

      /// Original
      effectivity.base = {};

      /// Atual
      effectivity.current = {};
    }
  }

  // Retorna modificador para contagem de peso
  Equipment.getWeightScoreModifier = function ( equipment ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( equipment instanceof Equipment );

    // Identificação do modificador de peso
    switch( equipment.content.typeset.weight ) {
      case 'light':
        return 0;
      case 'medium':
        return 1;
      case 'heavy':
        return 2;
      default:
        return null;
    }
  }
}

/// Propriedades do protótipo
Equipment.prototype = Object.create( m.Card.prototype, {
  // Construtor
  constructor: { value: Equipment }
} );

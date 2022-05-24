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
    m.oAssert( [ m.Humanoid, m.Weapon ].includes( typeset.attachability ) );
    m.oAssert( [ 'weapon', 'garment', 'implement' ].includes( typeset.equipage ) );
    m.oAssert( [ 'light', 'medium', 'heavy' ].includes( typeset.weight ) );
    m.oAssert( [ 'ordinary', 'masterpiece', 'artifact', 'relic' ].includes( typeset.grade ) );
  }

  // Atribuição de propriedades pré-superconstrutor

  /// Conteúdo

  //// Subtítulo
  content.subtitle = m.languages.keywords.getEquipage( typeset.equipage );

  //// Tipagem

  ///// Disponibilidade
  typeset.availability = ( function () {
    switch( typeset.grade ) {
      case 'ordinary':
        return 4;
      case 'masterpiece':
        return 3;
      case 'artifact':
        return 2;
      case 'relic':
        return 1;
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

    /// Ativa equipamento
    equipment.activate = function ( attacher ) {
      // Identificadores
      var match = m.GameMatch.current,
          [ formerActivity, deck ] = [ this.activity, this.deck ?? this.summoner.deck ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( deck instanceof m.MainDeck );

        // Para vinculados embutidos
        if( this.isEmbedded ) m.oAssert( this.attacher.activity == 'active' );
      }

      // Sinaliza início da mudança de atividade, se aplicável
      if( formerActivity != 'active' ) m.events.cardActivityStart.active.emit( this );

      // Equipa vinculados externos, ou encerra função caso isso não tenha sido possível
      if( !this.isEmbedded && !attacher.equip( this, 'external' ) ) return false;

      // Procedimentos para caso equipamento ainda não esteja ativo
      if( formerActivity != 'active' ) {
        // Altera atividade
        this.activity = 'active';

        // Ativa vinculados embutidos do equipamento
        for( let attachment of this.attachments.embedded ) attachment.activate( this );
      }

      // Sinaliza fim da mudança de atividade, se aplicável
      if( formerActivity != 'active' ) m.events.cardActivityEnd.active.emit( this, { formerActivity: formerActivity } );

      // Usa equipamento, se estático
      if( this.content.typeset.usage == 'static' ) this.use()

      // Usa equipamento, se seu vinculante for um equipamento ativo
      else if( attacher instanceof Equipment && attacher.activity == 'active' ) this.use()

      // Do contrário, avalia se equipamento deve ser usado automaticamente
      else {
        // Encerra função caso seu vinculante não tenha mãos disponíveis para o uso do equipamento
        if( !attacher.hands?.available ) return this;

        // Encerra função caso caso haja apenas 1 mão disponível e o equipamento seja bimanual
        if( attacher.hands.available == 1 && this.content.typeset.wielding == 'two-handed' ) return this;

        // Usa equipamento
        this.use();
      }

      // Retorna equipamento
      return this;
    }

    /// Inativa equipamento
    equipment.inactivate = function ( newActivity ) {
      // Identificadores
      var match = m.GameMatch.current,
          [ formerActivity, deck ] = [ this.activity, this.deck ?? this.summoner.deck ];

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( deck instanceof m.MainDeck );
        m.oAssert( [ 'suspended', 'withdrawn', 'ended' ].includes( newActivity ) );

        // Para vinculados embutidos
        if( this.isEmbedded ) m.oAssert( this.attacher.activity != 'active' || this.content.typeset.usage == 'dynamic' );
      }

      // Encerra função caso equipamento já esteja com atividade alvo
      if( this.activity == newActivity ) return this;

      // Sinaliza início da mudança de atividade
      m.events.cardActivityStart[ newActivity ].emit( this, { newActivity: newActivity } );

      // Para caso equipamento seja do baralho
      if( this.deck ) {
        // Quando fora da banca, coloca equipamento na banca, ou encerra função caso isso não tenha sido possível
        if( !( this.slot?.environment instanceof m.Table ) && !deck.owner.pool.put( this ) ) return false;
      }

      // Para equipamentos ativos: desequipa equipamento, ou, se ele for um vinculado embutido, apenas o desusa
      if( this.activity == 'active' ) this.isEmbedded ? this.disuse() : this.attacher.unequip( this );

      // Altera atividade
      this.activity = newActivity;

      // Itera por tipos de vinculação do equipamento
      for( let attachmentType in this.attachments ) {
        // Cria arranjo de cartas atualmente vinculadas a equipamento
        let attachments = this.attachments[ attachmentType ].slice();

        // Itera por vinculados
        for( let attachment of attachments ) {
          // Inativação de equipamentos
          if( attachment instanceof m.Equipment ) attachment.inactivate( newActivity )

          // Desuso de magias, se nova atividade não for a suspensa ou se não permanentes
          else if( attachment instanceof m.Magic && ( newActivity != 'suspended' || attachment.content.typeset.duration != 'permanent' ) ) attachment.disuse();
        }
      }

      // Sinaliza fim da mudança de atividade
      m.events.cardActivityEnd[ newActivity ].emit( this, { formerActivity: formerActivity } );

      // Retorna equipamento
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

  // Retorna pontuação de peso do equipamento passado
  Equipment.getWeightScoreModifier = function ( equipment ) {
    // Validação
    if( m.app.isInDevelopment ) m.oAssert( equipment instanceof Equipment );

    // Identificação da pontuação de peso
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

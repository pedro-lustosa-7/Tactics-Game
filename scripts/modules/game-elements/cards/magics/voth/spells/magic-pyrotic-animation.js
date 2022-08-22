// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicPyroticAnimation = function ( config = {} ) {
  // Iniciação de propriedades
  MagicPyroticAnimation.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicPyroticAnimation.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicPyroticAnimation );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-pyrotic-animation';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 1;

    /// Duração
    typeset.duration = 'permanent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 4;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 10;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 10;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Valida dono
    effects.validateOwner = function ( owner ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( !magic.isInUse );
        m.oAssert( owner instanceof m.Being );
        m.oAssert( owner.content.stats.combativeness?.channeling );
        m.oAssert( !magic.channeler || magic.channeler == owner );
      }

      // Validação do nível em Powth
      if( !owner.content.stats.combativeness.channeling.paths.powth.skill )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'must-be-powthe-owner' ), 'red', 'lowered' );

      // Indica que dono é válido
      return true;
    }

    /// Valida convocante
    effects.validateSummoner = function ( summoner, salamanderName ) {
      // Identificadores
      var summonerPaths = summoner?.content?.stats?.combativeness?.channeling?.paths;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( magic.isInUse );
        m.oAssert( summoner instanceof m.Being );
        m.oAssert( summonerPaths );
        m.oAssert( summoner.deck == magic.deck );
        m.oAssert( summoner.activity == 'active' );
        m.oAssert( [ 'golden', 'indigo' ].includes( salamanderName ) );
      }

      // Invalida convocante caso não se esteja no período da remobilização
      if( m.GameMatch.current?.flow.period?.name != 'redeployment-period' )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'flow-must-be-redeployment' ), 'red', 'lowered' );

      // Invalida convocante caso não tenha algum nível em Powth
      if( !summonerPaths.powth.skill )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'must-be-powthe-summoner' ), 'red', 'lowered' );

      // Invalida convocante caso tenha um nível em Voth menor que 2
      if( summonerPaths.voth.skill < 2 )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'voth-greater-min-level-summoner', { level: 2 } ), 'red', 'lowered' );

      // Invalida convocante caso não tenha polaridade negativa em Voth e salamandra alvo seja a anilada
      if( salamanderName == 'indigo' && summonerPaths.voth.polarity != 'negative' )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText(
          'magic-wrong-voth-polarity-summoner', { polarity: m.languages.keywords.getPolarity( 'negative', { feminine: true } ).toLowerCase() }
        ), 'red', 'lowered' );

      // Invalida convocante caso já tenha 1 salamandra ativa por 2 níveis seus em Voth
      if( summonerPaths.voth.skill - 2 < ( summoner.summons.salamander?.length ?? 0 ) * 2 )
        return m.noticeBar.show( m.languages.notices.getNoticeBarText( 'salamanders-above-summoner-max-amount' ), 'red', 'lowered' );

      // Indica que convocante é válido
      return true;
    }
  }

  // Ordem inicial das variações desta carta na grade
  MagicPyroticAnimation.gridOrder = m.data.cards.magics.push( MagicPyroticAnimation );
}

/// Propriedades do protótipo
MagicPyroticAnimation.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicPyroticAnimation }
} );

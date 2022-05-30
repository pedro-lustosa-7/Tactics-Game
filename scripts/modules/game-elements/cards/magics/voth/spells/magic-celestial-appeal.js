// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicCelestialAppeal = function ( config = {} ) {
  // Iniciação de propriedades
  MagicCelestialAppeal.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicCelestialAppeal.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicCelestialAppeal );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-celestial-appeal';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicAbyssalEvocation;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Apelo Celestial';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Muitos rogam por amparo celestial, mas apenas são atendidos os cuja causa é pura, e o poder mágico, notável.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 1;

    /// Polaridade
    typeset.polarity = 'positive';

    /// Duração
    typeset.duration = 'permanent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'G0';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 5;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 12;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 12;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição – Efeito implementado via 'Action.Summon'
    effects.description =
      'Dono deve ter polaridade positiva em Voth.\n\n' +
      'Em remobilizações, a teus canalizadores com ao menos 3 níveis positivos em Voth e sem 1 anjo ativo é habilitada a opção "anjo" na ação "convocar".\n\n' +
      'Esta magia, quer esteja em uso ou não, é findada após usares uma magia negativa.';

    /// Valida dono
    effects.validateOwner = function ( owner ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( !magic.isInUse );
        m.oAssert( owner instanceof m.Being );
        m.oAssert( owner.content.stats.combativeness?.channeling );
        m.oAssert( !magic.channeler || magic.channeler == owner );
      }

      // Validação da polaridade
      if( owner.content.stats.combativeness.channeling.paths[ magic.content.typeset.path ].polarity != 'positive' )
        return m.noticeBar.show( 'Dono deve ter polaridade positiva em Voth.', 'warning', 'lowered' );

      // Indica que dono é válido
      return true;
    }

    /// Valida convocante
    effects.validateSummoner = function ( summoner ) {
      // Identificadores
      var summonerPaths = summoner?.content?.stats?.combativeness?.channeling?.paths;

      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( magic.isInUse );
        m.oAssert( summoner instanceof m.Being );
        m.oAssert( summonerPaths );
        m.oAssert( summoner.deck == magic.deck );
        m.oAssert( summoner.activity == 'active' );
      }

      // Invalida convocante caso não se esteja no período da remobilização
      if( m.GameMatch.current?.flow.period?.name != 'redeployment-period' )
        return m.noticeBar.show( 'O fluxo deve estar no período da remobilização.', 'warning', 'lowered' );

      // Invalida convocante caso tenha um nível em Voth menor que 3
      if( summonerPaths.voth.skill < 3 )
        return m.noticeBar.show( 'O nível em Voth de convocante deve ser [igual a/maior que] 3.', 'warning', 'lowered' );

      // Invalida convocante caso não tenha polaridade positiva em Voth
      if( summonerPaths.voth.polarity != 'positive' )
        return m.noticeBar.show( 'Convocante deve ter polaridade positiva em Voth.', 'warning', 'lowered' );

      // Invalida convocante caso já tenha 1 anjo ativo
      if( summoner.summons.angel?.length )
        return m.noticeBar.show( 'Convocante não deve exceder o limite de seus anjos atualmente ativos.', 'warning', 'lowered' );

      // Indica que convocante é válido
      return true;
    }
  }

  // Ordem inicial das variações desta carta na grade
  MagicCelestialAppeal.gridOrder = m.data.cards.magics.push( MagicCelestialAppeal );
}

/// Propriedades do protótipo
MagicCelestialAppeal.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicCelestialAppeal }
} );

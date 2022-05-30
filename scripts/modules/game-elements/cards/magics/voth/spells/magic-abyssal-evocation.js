// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicAbyssalEvocation = function ( config = {} ) {
  // Iniciação de propriedades
  MagicAbyssalEvocation.init( this );

  // Superconstrutor
  m.Voth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicAbyssalEvocation.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Voth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicAbyssalEvocation );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-abyssal-evocation';

    /// Magia Oposta
    magic.oppositeMagic = m.MagicCelestialAppeal;

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Evocação Abissal';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Após atraídos via rituais sombrios, demônios costumam atender aos vivos com solicitude, pois tal subordinação por interesse mútuo se mantém no pós-vida, embora então tenham poder para invertê-la.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Disponibilidade
    typeset.availability = 1;

    /// Polaridade
    typeset.polarity = 'negative';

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
    currentManaCostToChannel.min = 8;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 8;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição – Efeito implementado via 'Action.Summon'
    effects.description =
      'Dono deve ter polaridade negativa em Voth.\n\n' +
      'Em remobilizações, a teus canalizadores com ao menos 2 níveis negativos em Voth é habilitada a opção "demônio" na ação "convocar". Essa opção é desabilitada a um enquanto ele tiver 1 demônio ativo por 2 níveis em Voth.';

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
      if( owner.content.stats.combativeness.channeling.paths[ magic.content.typeset.path ].polarity != 'negative' )
        return m.noticeBar.show( 'Dono deve ter polaridade negativa em Voth.', 'warning', 'lowered' );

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

      // Invalida convocante caso tenha um nível em Voth menor que 2
      if( summonerPaths.voth.skill < 2 )
        return m.noticeBar.show( 'O nível em Voth de convocante deve ser [igual a/maior que] 2.', 'warning', 'lowered' );

      // Invalida convocante caso não tenha polaridade negativa em Voth
      if( summonerPaths.voth.polarity != 'negative' )
        return m.noticeBar.show( 'Convocante deve ter polaridade negativa em Voth.', 'warning', 'lowered' );

      // Invalida convocante caso já tenha 1 demônio ativo por 2 níveis seus em Voth
      if( summonerPaths.voth.skill - 2 < ( summoner.summons.demon?.length ?? 0 ) * 2 )
        return m.noticeBar.show( 'Convocante não deve exceder o limite de seus demônios atualmente ativos.', 'warning', 'lowered' );

      // Indica que convocante é válido
      return true;
    }
  }

  // Ordem inicial das variações desta carta na grade
  MagicAbyssalEvocation.gridOrder = m.data.cards.magics.push( MagicAbyssalEvocation );
}

/// Propriedades do protótipo
MagicAbyssalEvocation.prototype = Object.create( m.Voth.prototype, {
  // Construtor
  constructor: { value: MagicAbyssalEvocation }
} );

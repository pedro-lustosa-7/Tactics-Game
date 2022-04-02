// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicWither = function ( config = {} ) {
  // Iniciação de propriedades
  MagicWither.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicWither.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicWither );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-wither';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Murchar';

    /// Imagem
    content.image = 'card-front';

    content.epigraph = 'Lugares podem ser magicamente esterelizados a ponto de canalizadores lá não conseguirem sentir seu próprio mana.';
    /// Epígrafe

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.CardSlot;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'persistent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R2';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 3;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 2;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 8;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Em alvo: ações “canalizar” e "sustentar” são desabilitadas e, se em andamento, impedidas; todo mana vinculado a si é removido.\n\n' +
      'Em adição, esta magia desabilita o efeito de magias que atendam todas estas condições: não sejam disparos; não tenham uma potência atual maior que o dobro da desta magia; mirem alvo ou seus vinculados, diretos ou não.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicWither.gridOrder = m.data.cards.magics.push( MagicWither );
}

/// Propriedades do protótipo
MagicWither.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicWither }
} );

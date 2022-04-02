// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicConsume = function ( config = {} ) {
  // Iniciação de propriedades
  MagicConsume.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicConsume.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Metoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicConsume );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-consume';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Consumir';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'A energia espiritual é convertível em mana, à custa da absorção de seu ente pelo canalizador. Este, porém, pode sofrer dissociação da personalidade até que o ser astral seja completamente dissolvido.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculamento
    typeset.attachability = m.AstralBeing;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R1';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 1;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve ser um espírito ou tulpa, e sua energia atual deve ser [menor que/igual ao] mana base de Metoth de dono.\n\n' +
      'Dono restaura 1 ponto de mana de Metoth para cada ponto da energia atual de alvo, que é então findado.\n\n' +
      'Sendo alvo um espírito, o oponente então pode gastar 1 ponto de destino contestável para repreparar dono e o deixar apossado.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicConsume.gridOrder = m.data.cards.magics.push( MagicConsume );
}

/// Propriedades do protótipo
MagicConsume.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicConsume }
} );

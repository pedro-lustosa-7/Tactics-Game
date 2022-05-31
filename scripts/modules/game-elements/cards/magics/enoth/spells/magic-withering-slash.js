// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicWitheringSlash = function ( config = {} ) {
  // Iniciação de propriedades
  MagicWitheringSlash.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicWitheringSlash.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Enoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicWitheringSlash );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-withering-slash';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Corte Fulminante';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'Após o enothe me devolver a espada, senti que emanava uma energia sinistra. Ao encostar seu gume em uma tora, a região tocada se corroeu até, em poucos segundos, formar um profundo sulco.';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Weapon;

    /// Disponibilidade
    typeset.availability = 2;

    /// Duração
    typeset.duration = 'persistent';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R1';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 2;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 2;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 2;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Descrição
    effects.description =
      'Alvo deve ser capaz de atacar com "cortar".\n\n' +
      'Tendo alvo infligido dano com "cortar": o defensor é afastado ou, se esse ataque já o removeria, findado; esta magia é desusada.\n\n' +
      'O oponente pode gastar 1 ponto de destino incontestável para que, ao invés de remover seu defensor, o ataque "cortar" de alvo seja automaticamente um crítico.';
  }

  // Ordem inicial das variações desta carta na grade
  MagicWitheringSlash.gridOrder = m.data.cards.magics.push( MagicWitheringSlash );
}

/// Propriedades do protótipo
MagicWitheringSlash.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicWitheringSlash }
} );

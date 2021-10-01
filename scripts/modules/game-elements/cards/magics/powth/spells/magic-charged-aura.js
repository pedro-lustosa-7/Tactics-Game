// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicChargedAura = function ( config ) {
  // Iniciação de propriedades
  MagicChargedAura.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicChargedAura, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicChargedAura );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-charged-aura';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Aura Eletrificante';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Os companheiros do feiticeiro sabiam que não era uma boa ideia se aproximar demais dele enquanto combatia na vanguarda. Os inimigos que ele matou também descobriram isso, de forma um tanto chocante.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.PhysicalBeing;

      /// Raridade
      typeset.rarity = 'common';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'R1';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 3;

      // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
      let currentManaCostToChannel = currentStats.manaCost.toChannel;

      /// Custo de mana mínimo para canalização
      currentManaCostToChannel.min = 1;

      /// Custo de mana máximo para canalização
      currentManaCostToChannel.max = 4;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Em paradas de combate com alvo lançadas por armas de alcance superior a M3, seu outro participante sofre 1 ponto de dano de choque por ponto de ataque da parada, após a definição destes.\n\n' +
        'Caso esse dano o atordoe, a parada: se ele tiver a iniciado, é encerrada; do contrário, prossegue, com ele sem reagir.\n\n' +
        'A potência desta magia se reduz em 1 por turno.';
    }
  },
  // Ordem inicial das variações desta carta na grade
  gridOrder: {
    value: ++m.data.cardsAmount.magics,
    enumerable: true, writable: true
  }
} );

/// Propriedades do protótipo
MagicChargedAura.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicChargedAura }
} );

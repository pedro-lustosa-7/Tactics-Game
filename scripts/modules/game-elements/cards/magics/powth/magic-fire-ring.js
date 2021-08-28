// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicFireRing = function ( config ) {
  // Iniciação de propriedades
  MagicFireRing.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicFireRing, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Powth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicFireRing );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-fire-ring';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Anel de Fogo';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = '?';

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
      currentStats.range = 'R2';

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
        'Por padrão, desabilita as ações: “engajar” e “atacar”, entre alvo e entes físicos; "desengajar" e "suspender", apenas para alvo.\n\n' +
        'Entes avolitivos ou com resistência contra fogo ainda podem as acionar, após, na primeira vez, 1 ataque de 4 pontos e 4 pontos de dano de fogo. Se esse acionante for alvo, esta magia é desusada.\n\n' +
        'Esta magia persiste por n turnos, sendo n sua potência base.';
    }
  }
} );

/// Propriedades do protótipo
MagicFireRing.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: MagicFireRing }
} );

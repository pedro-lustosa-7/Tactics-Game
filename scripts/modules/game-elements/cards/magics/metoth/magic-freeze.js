// Módulos
import * as m from '../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicFreeze = function ( config ) {
  // Iniciação de propriedades
  MagicFreeze.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
Object.defineProperties( MagicFreeze, {
  // Iniciação de propriedades
  init: {
    value: function ( magic ) {
      // Chama 'init' ascendente
      m.Metoth.init( magic );

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicFreeze );

      // Atribuição de propriedades iniciais

      /// Nome
      magic.name = 'magic-freeze';

      // Atribuição de propriedades de 'content'
      let content = magic.content;

      /// Título
      content.title = 'Congelar';

      /// Imagem
      content.image = 'card-front-circle';

      /// Epígrafe
      content.epigraph = 'Mesmo quando um canalizador tem poder suficiente para confrontar grandes magias, às vezes do que ele realmente precisa é apenas que elas se silenciem por certo tempo.';

      // Atribuição de propriedades de 'content.typeset'
      let typeset = content.typeset;

      /// Vinculamento
      typeset.attachability = m.Magic;

      /// Raridade
      typeset.rarity = 'uncommon';

      /// Duração
      typeset.duration = 'persistent';

      // Atribuição de propriedades de 'content.stats.current'
      let currentStats = content.stats.current;

      /// Alcance
      currentStats.range = 'G2';

      // Atribuição de propriedades de 'content.stats.current.flowCost'
      let currentFlowCost = currentStats.flowCost;

      /// Custo de fluxo para canalização
      currentFlowCost.toChannel = 2;

      // Atribuição de propriedades de 'content.effects'
      let effects = content.effects;

      /// Descrição
      effects.description =
        'Alvo deve ser uma magia em uso, e persistente ou permanente.\n\n' +
        'Os efeitos de alvo são desabilitados por n turnos, sendo n a divisão – arredondada para baixo – da potência base desta magia por um terço da potência atual de alvo – arredondado para cima.\n\n' +
        'A duração de alvo desconsidera o tempo durante o que ele estiver vinculado a esta magia.';
    }
  }
} );

/// Propriedades do protótipo
MagicFreeze.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: MagicFreeze }
} );

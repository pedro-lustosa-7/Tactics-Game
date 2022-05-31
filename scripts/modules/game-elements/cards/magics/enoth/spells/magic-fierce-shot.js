// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const MagicFierceShot = function ( config = {} ) {
  // Iniciação de propriedades
  MagicFierceShot.init( this );

  // Superconstrutor
  m.Enoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  MagicFierceShot.init = function ( magic ) {
    // Chama 'init' ascendente
    m.Enoth.init( magic );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( magic instanceof MagicFierceShot );

    // Atribuição de propriedades iniciais

    /// Nome
    magic.name = 'magic-fierce-shot';

    // Atribuição de propriedades de 'content'
    let content = magic.content;

    /// Título
    content.title = 'Disparo Penetrante';

    /// Imagem
    content.image = 'card-front';

    /// Epígrafe
    content.epigraph = 'À medida que percorria o ar, a flecha ganhava velocidade, ao invés de perder. Quando atingiu o soldado, atravessou sua armadura, seu corpo, e apenas perdeu força centenas de metros depois.';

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
      'Alvo deve ser capaz de atacar com "disparar".\n\n' +
      'O próximo ataque "disparar" de alvo: adiciona a seus pontos de penetração a extensão de seu alcance efetivo; é automaticamente um crítico se seu alcance efetivo for maior que R2.\n\n' +
      'Esta magia é desusada após alvo ter atacado com "disparar".';
  }

  // Ordem inicial das variações desta carta na grade
  MagicFierceShot.gridOrder = m.data.cards.magics.push( MagicFierceShot );
}

/// Propriedades do protótipo
MagicFierceShot.prototype = Object.create( m.Enoth.prototype, {
  // Construtor
  constructor: { value: MagicFierceShot }
} );

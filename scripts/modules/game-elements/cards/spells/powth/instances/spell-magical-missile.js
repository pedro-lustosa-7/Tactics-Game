// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellMagicalMissile = function ( config = {} ) {
  // Iniciação de propriedades
  SpellMagicalMissile.init( this );

  // Superconstrutor
  m.Powth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellMagicalMissile.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Powth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellMagicalMissile );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-magical-missile';

    /// Indica se magia é disparada
    spell.isShot = true;

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Being;

    /// Disponibilidade
    typeset.availability = 3;

    /// Duração
    typeset.duration = 'immediate';

    // Atribuição de propriedades de 'content.stats.current'
    let currentStats = content.stats.current;

    /// Alcance
    currentStats.range = 'R5';

    // Atribuição de propriedades de 'content.stats.current.flowCost'
    let currentFlowCost = currentStats.flowCost;

    /// Custo de fluxo para canalização
    currentFlowCost.toChannel = 2;

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 4;

    // Atribuição de propriedades de 'content.effects'
    let effects = content.effects;

    /// Valida o alvo da magia
    effects.validateTarget = function ( target, action ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( target instanceof typeset.attachability );
        m.oAssert( action instanceof m.ActionChannel );
        m.oAssert( action.target == spell );
      }

      // Invalida magia caso alvo não possa ser mirado devido à validação de 'Atrair'
      if( !m.SpellAttract.validateMagicalShot( target, action, true ) ) return false;

      // Indica que alvo é válido
      return true;
    }
  }

  // Ordem inicial das variações desta carta na grade
  SpellMagicalMissile.gridOrder = m.data.cards.spells.push( SpellMagicalMissile );
}

/// Propriedades do protótipo
SpellMagicalMissile.prototype = Object.create( m.Powth.prototype, {
  // Construtor
  constructor: { value: SpellMagicalMissile }
} );

// Módulos
import * as m from '../../../../../../modules.js';

// Identificadores

/// Base do módulo
export const SpellFreeze = function ( config = {} ) {
  // Iniciação de propriedades
  SpellFreeze.init( this );

  // Superconstrutor
  m.Metoth.call( this, config );
}

/// Propriedades do construtor
defineProperties: {
  // Iniciação de propriedades
  SpellFreeze.init = function ( spell ) {
    // Chama 'init' ascendente
    m.Metoth.init( spell );

    // Validação
    if( m.app.isInDevelopment ) m.oAssert( spell instanceof SpellFreeze );

    // Atribuição de propriedades iniciais

    /// Nome
    spell.name = 'spell-freeze';

    /// Indica se magia tem custo de persistência dinâmico
    spell.isDynamicPersistence = true;

    // Atribuição de propriedades de 'content'
    let content = spell.content;

    /// Imagem
    content.image = 'card-front';

    // Atribuição de propriedades de 'content.typeset'
    let typeset = content.typeset;

    /// Vinculação
    typeset.attachability = m.Spell;

    /// Disponibilidade
    typeset.availability = 2;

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

    // Atribuição de propriedades de 'content.stats.current.manaCost.toChannel'
    let currentManaCostToChannel = currentStats.manaCost.toChannel;

    /// Custo de mana mínimo para canalização
    currentManaCostToChannel.min = 1;

    /// Custo de mana máximo para canalização
    currentManaCostToChannel.max = 20;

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

      // Identificadores
      var channeler = action.committer,
          targetDuration = target.content.typeset.duration,
          allowedMana = action.manaToAssign || action.getMaxAssignableMana();

      // Invalida magia caso alvo não seja uma magia persistente ou permanente
      if( ![ 'persistent', 'permanent' ].includes( targetDuration ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-persistent-or-permanent-spell' ) );

      // Invalida magia caso alvo não esteja em uso
      if( !target.isInUse )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'target-must-be-in-use' ) );

      // Invalida magia caso metade da potência de alvo seja maior que potência prevista para esta magia, ou a que ela poderia alcançar
      if( Math.round( target.content.stats.current.potency * .5 ) > spell.gaugePotency( allowedMana, channeler ) )
        return m.noticeBar.show( m.languages.notices.getInvalidationText( 'spell-must-be-able-to-have-no-less-potency-than-half-target' ) );

      // Indica que alvo é válido
      return true;
    }

    /// Define o mana a ser usado pela magia
    effects.setManaToChannel = function ( action ) {
      // Validação
      if( m.app.isInDevelopment ) {
        m.oAssert( action instanceof m.ActionChannel );
        m.oAssert( action.target == spell );
      }

      // Identificadores
      var { committer: channeler } = action,
          { target } = spell,
          targetHalfPotency = Math.round( target.content.stats.current.potency * .5 ),
          manaToAssign = 1;

      // Enquanto mana a ser atribuído for menor que a potência de alvo, incrementa-o em 1
      while( spell.gaugePotency( manaToAssign, channeler ) < targetHalfPotency ) manaToAssign++;

      // Define custo de persistência da magia como igual ao mana a ser atribuído
      spell.content.stats.current.manaCost.toPersist = manaToAssign;

      // Informa usuário sobre mana previsto para uso, e aguarda seu consentimento
      return new m.ConfirmationModal( {
        text: m.languages.notices.getModalText( 'confirm-spell-mana-cost', { manaPoints: manaToAssign } ),
        acceptAction: () => action.currentExecution.next( manaToAssign ),
        declineAction: () => action.cancel()
      } ).replace();
    }

    /// Ativa efeito da magia
    effects.enable = function () {
      // Não executa função caso magia não esteja em uso
      if( !spell.isInUse ) return false;

      // Identificadores
      var { target } = spell;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( target instanceof typeset.attachability );

      // Caso magia alvo tenha uma função própria para desativação do efeito, executa-a; do contrário, indica que seu efeito está inativo
      target.content.effects.isEnabled = !( target.content.effects.disable?.() ?? true );

      // Retorna magia
      return spell;
    }

    /// Desativa efeito da magia
    effects.disable = function () {
      // Não executa função caso magia não esteja em uso
      if( !spell.isInUse ) return this;

      // Identificadores
      var { target } = spell;

      // Validação
      if( m.app.isInDevelopment ) m.oAssert( target instanceof typeset.attachability );

      // Caso magia alvo tenha uma função própria para ativação do efeito, executa-a; do contrário, indica que seu efeito está ativo
      target.content.effects.isEnabled = Boolean( target.content.effects.enable?.() ?? true );

      // Retorna magia
      return spell;
    }

    // Atribuição de propriedades de 'coins'
    let coins = spell.coins;

    /// Atual
    coins.current = 60;
  }

  // Ordem inicial das variações desta carta na grade
  SpellFreeze.gridOrder = m.data.cards.spells.push( SpellFreeze );
}

/// Propriedades do protótipo
SpellFreeze.prototype = Object.create( m.Metoth.prototype, {
  // Construtor
  constructor: { value: SpellFreeze }
} );
